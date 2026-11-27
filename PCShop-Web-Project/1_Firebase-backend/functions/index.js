const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const admin = require("firebase-admin");
const axios = require("axios");
const cheerio = require("cheerio");

if (!admin.apps.length) {
    admin.initializeApp();
}

const db = admin.firestore();

const ALLOWED_EMAILS = [
    "fabianbal500@gmail.com",
    "beastmaster0626@gmail.com"
];

const USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";

async function searchHardveraproInternal(query) {
    const encodedQuery = encodeURIComponent(query.trim());
    const searchUrl = `https://hardverapro.hu/aprok/hardver/keres.php?stext=${encodedQuery}`;

    const response = await axios.get(searchUrl, {
        headers: { "User-Agent": USER_AGENT },
        timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const validListings = [];

    $("li.media").each((_, element) => {
        const titleElement = $(element).find(".uad-title h1 a");
        const title = titleElement.text().trim();
        const url = titleElement.attr("href");

        const priceText = $(element).find(".uad-price").text().trim();
        const isIced = priceText.toLowerCase().includes("jegelve") ||
                      $(element).find(".uad-info").text().toLowerCase().includes("jegelve");

        if (isIced || !title || !url) return;

        const numericPrice = parseInt(priceText.replace(/[^0-9]/g, ""), 10);
        if (isNaN(numericPrice) || numericPrice <= 0) return;

        const ratingText = $(element).find(".uad-rating, .uad-user").text().trim();
        const positiveMatch = ratingText.match(/\+?\s*(\d+)/);
        const positiveRatings = positiveMatch ? parseInt(positiveMatch[1], 10) : 0;

        if (positiveRatings >= 0) {
            validListings.push({
                title: `[HA] ${title}`,
                price: numericPrice,
                sellerPositiveRating: positiveRatings,
                url: url.startsWith("http") ? url : `https://hardverapro.hu${url}`
            });
        }
    });

    validListings.sort((a, b) => a.price - b.price);
    return validListings.slice(0, 10);
}

exports.getHardveraproPrice = onCall({ region: "europe-west1" }, async (request) => {
    const userEmail = (request.auth?.token?.email || "").toLowerCase();
    if (!request.auth || !ALLOWED_EMAILS.includes(userEmail)) {
        throw new HttpsError("permission-denied", "Nincs jogosultságod.");
    }
    const query = request.data.query;
    if (!query || !query.trim()) {
        throw new HttpsError("invalid-argument", "Hiányzó keresési kifejezés.");
    }
    try {
        const top3 = await searchHardveraproInternal(query);
        return { found: top3.length > 0, top3: top3.slice(0, 3) };
    } catch (e) {
        console.error("getHardveraproPrice hiba:", e);
        throw new HttpsError("internal", "HardverApró lekérdezési hiba.");
    }
});

exports.dealHunterCron = onSchedule(
    {
        schedule: "every 60 minutes",
        region: "europe-west1",
        timeZone: "Europe/Budapest"
    },
    async () => {
        const watchesSnap = await db.collection("deal_watches").get();
        if (watchesSnap.empty) return;

        const activeWatches = watchesSnap.docs.filter((d) => {
            const data = d.data();
            return data.enabled !== false && data.active !== false;
        });
        if (activeWatches.length === 0) return;

        const tokensSnap = await db.collection("device_tokens").get();
        const uniqueTokens = [...new Set(
            tokensSnap.docs
                .map(d => d.data())
                .filter(d => ALLOWED_EMAILS.includes((d.email || "").toLowerCase()) && d.token)
                .map(d => d.token)
        )];

        for (const watchDoc of activeWatches) {
            const watch = watchDoc.data();
            const query = (watch.query || "").trim();
            const hasMaxPrice = watch.maxPrice !== null && watch.maxPrice !== undefined && String(watch.maxPrice).trim() !== "";
            const maxPrice = hasMaxPrice ? Number(watch.maxPrice) : Infinity;

            if (!query || (hasMaxPrice && (Number.isNaN(maxPrice) || maxPrice <= 0))) continue;

            const alreadyNotified = new Set(Array.isArray(watch.notifiedUrls) ? watch.notifiedUrls : []);
            if (watch.lastNotifiedUrl) alreadyNotified.add(watch.lastNotifiedUrl);

            let candidates = [];
            try {
                candidates = await searchHardveraproInternal(query);
            } catch (e) {
                console.warn("HA keresési hiba:", query, e?.message);
            }

            const newDealsBelowTarget = candidates
                .filter(item => item.url && item.price <= maxPrice && !alreadyNotified.has(item.url))
                .sort((a, b) => a.price - b.price);

            if (newDealsBelowTarget.length === 0) continue;

            for (const deal of newDealsBelowTarget) {
                if (uniqueTokens.length > 0) {
                    try {
                        await admin.messaging().sendEachForMulticast({
                            notification: {
                                title: `Deal Hunter: ${query} — ${deal.price.toLocaleString("hu-HU")} Ft`,
                                body: hasMaxPrice
                                    ? `${deal.title} (+${deal.sellerPositiveRating}) • Célár: ${maxPrice.toLocaleString("hu-HU")} Ft`
                                    : `${deal.title} (+${deal.sellerPositiveRating})`
                            },
                            data: { url: deal.url, query, price: String(deal.price) },
                            tokens: uniqueTokens
                        });
                    } catch (e) {
                        console.warn("FCM küldési hiba:", e?.message);
                    }
                }

                alreadyNotified.add(deal.url);
                const dealDocId = Buffer.from(deal.url).toString("base64url").slice(0, 120);
                await db.collection("found_deals").doc(dealDocId).set({
                    watchId: watchDoc.id,
                    query,
                    title: deal.title,
                    price: deal.price,
                    maxPrice: hasMaxPrice ? maxPrice : null,
                    sellerPositiveRating: deal.sellerPositiveRating,
                    url: deal.url,
                    foundAt: admin.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
            }

            await watchDoc.ref.update({
                notifiedUrls: Array.from(alreadyNotified).slice(-100),
                lastNotifiedUrl: newDealsBelowTarget[0].url,
                lastNotifiedPrice: newDealsBelowTarget[0].price,
                lastCheckedAt: admin.firestore.FieldValue.serverTimestamp()
            });
        }
    }
);
