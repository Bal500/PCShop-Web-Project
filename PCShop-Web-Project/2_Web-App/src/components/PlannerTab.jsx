import React, { useMemo, useState } from "react";
import { addDoc, collection, deleteDoc, doc, updateDoc } from "firebase/firestore";
import {
  Plus,
  X,
  Cpu,
  Trash2,
  Pencil,
  ArrowRightCircle,
  Clock,
  EyeOff,
  Eye,
  Sparkles
} from "lucide-react";
import { db } from "../firebase";

const SLOT_CATEGORIES = [
  { key: "cpu", label: "Processzor", category: "Processzor", multi: false },
  { key: "gpu", label: "Videókártya", category: "Videókártya", multi: false },
  { key: "motherboard", label: "Alaplap", category: "Alaplap", multi: false },
  { key: "ram", label: "Memória (RAM)", category: "Memória", multi: true },
  { key: "storage", label: "Háttértár (SSD/HDD)", category: "Háttértár", multi: true },
  { key: "psu", label: "Tápegység", category: "Tápegység", multi: false },
  { key: "case", label: "Ház", category: "Ház", multi: false },
  { key: "cooler", label: "Hűtő", category: "Hűtő", multi: false }
];

const EMPTY_SINGLE = {
  cpu: "",
  gpu: "",
  motherboard: "",
  psu: "",
  case: "",
  cooler: ""
};

const EMPTY_MULTI = {
  ram: [""],
  storage: [""]
};

function formatSn(sn) {
  if (!sn || sn === "-" || sn === "Úton" || sn === "Nincs") return null;
  return sn;
}

function isPartOnTheWay(part) {
  return (
    part?.status === "Úton" ||
    part?.arrived === false ||
    part?.isArrived === false
  );
}

function isPartAvailableForPlanning(part, allowedIds = new Set()) {
  if (!part) return false;
  if (allowedIds.has(part.id)) return true;
  if (part.status === "Eladva") return false;
  return true;
}

function createTheoSlotMap() {
  return {
    cpu: "",
    gpu: "",
    motherboard: "",
    ram: [""],
    storage: [""],
    psu: "",
    case: "",
    cooler: ""
  };
}

export default function PlannerTab({ parts = [], plans = [], onPromoteToBuilder }) {
  const [demoMode, setDemoMode] = useState(false);

  // Készlet / Úton alapú tervező állapota
  const [showPlanner, setShowPlanner] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [planName, setPlanName] = useState("");
  const [targetSellPrice, setTargetSellPrice] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingPlanId, setDeletingPlanId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Teoretikus gép (rendszerben nem lévő alkatrészekkel) állapota
  const [showTheoretical, setShowTheoretical] = useState(false);
  const [editingTheoPlan, setEditingTheoPlan] = useState(null);
  const [theoName, setTheoName] = useState("");
  const [theoTargetSellPrice, setTheoTargetSellPrice] = useState("");
  const [theoNote, setTheoNote] = useState("");
  const [theoSlots, setTheoSlots] = useState(createTheoSlotMap);
  const [theoPriceSlots, setTheoPriceSlots] = useState({
    cpu: "",
    gpu: "",
    motherboard: "",
    ram: [""],
    storage: [""],
    psu: "",
    case: "",
    cooler: ""
  });
  const [extraCustomParts, setExtraCustomParts] = useState([]);
  const [extraName, setExtraName] = useState("");
  const [extraCategory, setExtraCategory] = useState("Egyéb");
  const [extraPrice, setExtraPrice] = useState("");
  const [savingTheo, setSavingTheo] = useState(false);
  const [theoErrorMsg, setTheoErrorMsg] = useState("");

  const [deleteTargetPlan, setDeleteTargetPlan] = useState(null);

  const [singleSelection, setSingleSelection] = useState(EMPTY_SINGLE);
  const [multiSelection, setMultiSelection] = useState(EMPTY_MULTI);

  const partByIdMap = useMemo(() => new Map((parts || []).map((p) => [p.id, p])), [parts]);

  const candidateParts = useMemo(() => {
    const editingIds = new Set(editingPlan?.partIds || []);
    return (parts || []).filter((p) => isPartAvailableForPlanning(p, editingIds));
  }, [parts, editingPlan]);

  const selectedIds = useMemo(() => {
    const ids = Object.values(singleSelection).filter(Boolean);
    Object.values(multiSelection).forEach((arr) => {
      (arr || []).forEach((id) => {
        if (id) ids.push(id);
      });
    });
    return ids;
  }, [singleSelection, multiSelection]);

  const selectedParts = useMemo(() => {
    const map = new Map(candidateParts.map((p) => [p.id, p]));
    return selectedIds.map((id) => map.get(id)).filter(Boolean);
  }, [candidateParts, selectedIds]);

  const totalCost = useMemo(
    () => selectedParts.reduce((sum, p) => sum + Number(p.purchasePrice || 0), 0),
    [selectedParts]
  );

  const onTheWaySelectedCount = useMemo(
    () => selectedParts.filter((p) => isPartOnTheWay(p)).length,
    [selectedParts]
  );

  // Teoretikus alkatrészek összegyűjtése
  const theoCollectedParts = useMemo(() => {
    const list = [];
    SLOT_CATEGORIES.forEach((slot) => {
      if (!slot.multi) {
        const val = (theoSlots[slot.key] || "").trim();
        if (val) {
          list.push({
            id: `theo-${slot.key}`,
            name: val,
            category: slot.category,
            serialNumber: "Teoretikus",
            purchasePrice: Number(theoPriceSlots[slot.key] || 0),
            isTheoretical: true,
            isOnTheWay: false
          });
        }
      } else {
        const names = theoSlots[slot.key] || [];
        const prices = theoPriceSlots[slot.key] || [];
        names.forEach((rawName, idx) => {
          const cleanName = (rawName || "").trim();
          if (cleanName) {
            list.push({
              id: `theo-${slot.key}-${idx}`,
              name: cleanName,
              category: slot.category,
              serialNumber: "Teoretikus",
              purchasePrice: Number(prices[idx] || 0),
              isTheoretical: true,
              isOnTheWay: false
            });
          }
        });
      }
    });

    extraCustomParts.forEach((ex, idx) => {
      list.push({
        id: ex.id || `theo-extra-${idx}`,
        name: ex.name,
        category: ex.category || "Egyéb",
        serialNumber: "Teoretikus",
        purchasePrice: Number(ex.purchasePrice || 0),
        isTheoretical: true,
        isOnTheWay: false
      });
    });

    return list;
  }, [theoSlots, theoPriceSlots, extraCustomParts]);

  const theoTotalCost = useMemo(
    () => theoCollectedParts.reduce((sum, p) => sum + Number(p.purchasePrice || 0), 0),
    [theoCollectedParts]
  );

  function resetPlanner() {
    setEditingPlan(null);
    setPlanName("");
    setTargetSellPrice("");
    setNote("");
    setErrorMsg("");
    setSingleSelection(EMPTY_SINGLE);
    setMultiSelection(EMPTY_MULTI);
  }

  function resetTheoretical() {
    setEditingTheoPlan(null);
    setTheoName("");
    setTheoTargetSellPrice("");
    setTheoNote("");
    setTheoSlots(createTheoSlotMap());
    setTheoPriceSlots({
      cpu: "",
      gpu: "",
      motherboard: "",
      ram: [""],
      storage: [""],
      psu: "",
      case: "",
      cooler: ""
    });
    setExtraCustomParts([]);
    setExtraName("");
    setExtraCategory("Egyéb");
    setExtraPrice("");
    setTheoErrorMsg("");
  }

  function openNewPlan() {
    resetPlanner();
    setShowTheoretical(false);
    setShowPlanner(true);
  }

  function openNewTheoretical() {
    resetTheoretical();
    setShowPlanner(false);
    setShowTheoretical(true);
  }

  function openEditPlan(plan) {
    if (plan.isTheoretical) {
      openEditTheoretical(plan);
      return;
    }

    const planPartIdSet = new Set(plan.partIds || []);
    const matchedParts = (parts || []).filter((p) => planPartIdSet.has(p.id));

    const nextSingle = { ...EMPTY_SINGLE };
    const nextMulti = { ram: [], storage: [] };
    const usedIds = new Set();

    SLOT_CATEGORIES.forEach((slot) => {
      const catMatches = matchedParts.filter(
        (p) => (p.category || "").toLowerCase() === slot.category.toLowerCase()
      );
      if (!slot.multi) {
        if (catMatches[0]) {
          nextSingle[slot.key] = catMatches[0].id;
          usedIds.add(catMatches[0].id);
        }
      } else {
        catMatches.forEach((p) => {
          nextMulti[slot.key].push(p.id);
          usedIds.add(p.id);
        });
        if (nextMulti[slot.key].length === 0) {
          nextMulti[slot.key].push("");
        }
      }
    });

    const leftover = matchedParts.filter((p) => !usedIds.has(p.id));
    if (leftover.length > 0) {
      const existingStorage = nextMulti.storage.filter(Boolean);
      nextMulti.storage = [...existingStorage, ...leftover.map((p) => p.id)];
    }

    setShowTheoretical(false);
    setEditingPlan(plan);
    setPlanName(plan.name || "");
    setTargetSellPrice(
      plan.targetSellPrice !== null && plan.targetSellPrice !== undefined
        ? String(plan.targetSellPrice)
        : ""
    );
    setNote(plan.note || "");
    setSingleSelection(nextSingle);
    setMultiSelection(nextMulti);
    setErrorMsg("");
    setShowPlanner(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openEditTheoretical(plan) {
    const items = Array.isArray(plan.partsSummary) ? plan.partsSummary : [];
    const nextSlots = createTheoSlotMap();
    const nextPrices = {
      cpu: "",
      gpu: "",
      motherboard: "",
      ram: [],
      storage: [],
      psu: "",
      case: "",
      cooler: ""
    };
    const nextExtras = [];

    items.forEach((item, idx) => {
      const matchedSlot = SLOT_CATEGORIES.find(
        (s) => s.category.toLowerCase() === (item.category || "").toLowerCase()
      );
      if (!matchedSlot) {
        nextExtras.push({
          id: item.id || `ex-${idx}`,
          name: item.name,
          category: item.category || "Egyéb",
          purchasePrice: Number(item.purchasePrice || 0)
        });
        return;
      }

      if (!matchedSlot.multi) {
        if (!nextSlots[matchedSlot.key]) {
          nextSlots[matchedSlot.key] = item.name;
          nextPrices[matchedSlot.key] =
            item.purchasePrice !== undefined && item.purchasePrice !== null
              ? String(item.purchasePrice)
              : "";
        } else {
          nextExtras.push({
            id: item.id || `ex-${idx}`,
            name: item.name,
            category: item.category || matchedSlot.category,
            purchasePrice: Number(item.purchasePrice || 0)
          });
        }
      } else {
        nextSlots[matchedSlot.key].push(item.name);
        nextPrices[matchedSlot.key].push(
          item.purchasePrice !== undefined && item.purchasePrice !== null
            ? String(item.purchasePrice)
            : ""
        );
      }
    });

    if (nextPrices.ram.length === 0) {
      nextSlots.ram = [""];
      nextPrices.ram = [""];
    }
    if (nextPrices.storage.length === 0) {
      nextSlots.storage = [""];
      nextPrices.storage = [""];
    }

    setShowPlanner(false);
    setEditingTheoPlan(plan);
    setTheoName(plan.name || "");
    setTheoTargetSellPrice(
      plan.targetSellPrice !== null && plan.targetSellPrice !== undefined
        ? String(plan.targetSellPrice)
        : ""
    );
    setTheoNote(plan.note || "");
    setTheoSlots(nextSlots);
    setTheoPriceSlots(nextPrices);
    setExtraCustomParts(nextExtras);
    setTheoErrorMsg("");
    setShowTheoretical(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSingleChange(slotKey, partId) {
    setSingleSelection((prev) => ({ ...prev, [slotKey]: partId }));
  }

  function handleMultiChange(slotKey, index, partId) {
    setMultiSelection((prev) => {
      const nextArr = [...(prev[slotKey] || [""])];
      nextArr[index] = partId;
      return { ...prev, [slotKey]: nextArr };
    });
  }

  function addMultiSlot(slotKey) {
    setMultiSelection((prev) => ({
      ...prev,
      [slotKey]: [...(prev[slotKey] || [""]), ""]
    }));
  }

  function removeMultiSlot(slotKey, index) {
    setMultiSelection((prev) => {
      const nextArr = (prev[slotKey] || [""]).filter((_, i) => i !== index);
      return { ...prev, [slotKey]: nextArr.length ? nextArr : [""] };
    });
  }

  function handleTheoSingleName(slotKey, value) {
    setTheoSlots((prev) => ({ ...prev, [slotKey]: value }));
  }

  function handleTheoSinglePrice(slotKey, value) {
    setTheoPriceSlots((prev) => ({ ...prev, [slotKey]: value }));
  }

  function handleTheoMultiName(slotKey, index, value) {
    setTheoSlots((prev) => {
      const next = [...(prev[slotKey] || [""])];
      next[index] = value;
      return { ...prev, [slotKey]: next };
    });
  }

  function handleTheoMultiPrice(slotKey, index, value) {
    setTheoPriceSlots((prev) => {
      const next = [...(prev[slotKey] || [""])];
      next[index] = value;
      return { ...prev, [slotKey]: next };
    });
  }

  function addTheoMultiSlot(slotKey) {
    setTheoSlots((prev) => ({
      ...prev,
      [slotKey]: [...(prev[slotKey] || [""]), ""]
    }));
    setTheoPriceSlots((prev) => ({
      ...prev,
      [slotKey]: [...(prev[slotKey] || [""]), ""]
    }));
  }

  function removeTheoMultiSlot(slotKey, index) {
    setTheoSlots((prev) => {
      const next = (prev[slotKey] || [""]).filter((_, i) => i !== index);
      return { ...prev, [slotKey]: next.length ? next : [""] };
    });
    setTheoPriceSlots((prev) => {
      const next = (prev[slotKey] || [""]).filter((_, i) => i !== index);
      return { ...prev, [slotKey]: next.length ? next : [""] };
    });
  }

  function handleAddExtraCustomPart() {
    if (!extraName.trim()) return;
    const priceNum = extraPrice.trim() === "" ? 0 : Number(extraPrice);
    if (Number.isNaN(priceNum) || priceNum < 0) {
      setTheoErrorMsg("Az egyedi tétel ára nem lehet negatív.");
      return;
    }
    setTheoErrorMsg("");
    setExtraCustomParts((prev) => [
      ...prev,
      {
        id: `ex-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: extraName.trim(),
        category: extraCategory.trim() || "Egyéb",
        purchasePrice: priceNum
      }
    ]);
    setExtraName("");
    setExtraPrice("");
  }

  function handleRemoveExtraCustomPart(id) {
    setExtraCustomParts((prev) => prev.filter((item) => item.id !== id));
  }

  function getOptionsForSlot(categoryName, currentSelectedId) {
    return candidateParts.filter((p) => {
      const matchesCat = (p.category || "").toLowerCase() === categoryName.toLowerCase();
      if (!matchesCat) return false;
      if (p.id === currentSelectedId) return true;
      return !selectedIds.includes(p.id);
    });
  }

  function formatOptionLabel(p) {
    const sn = formatSn(p.serialNumber);
    const snSuffix = sn ? ` • SN: ${sn}` : "";
    const statusSuffix = isPartOnTheWay(p)
      ? " • ÚTON (érkezik)"
      : p.status === "Beépítve"
        ? " • Beépítve"
        : "";
    if (demoMode) {
      return `${p.name}${snSuffix}${statusSuffix}`;
    }
    const priceText = `${Number(p.purchasePrice || 0).toLocaleString("hu-HU")} Ft`;
    return `${p.name} (${priceText}${snSuffix}${statusSuffix})`;
  }

  async function handleSavePlan(e) {
    e.preventDefault();
    setErrorMsg("");

    if (!planName.trim()) {
      setErrorMsg("Add meg a tervezett gép nevét.");
      return;
    }
    if (selectedParts.length === 0) {
      setErrorMsg("Válassz ki legalább egy alkatrészt a tervezethez.");
      return;
    }

    const numericTarget = targetSellPrice.trim() === "" ? null : Number(targetSellPrice);
    if (numericTarget !== null && (Number.isNaN(numericTarget) || numericTarget < 0)) {
      setErrorMsg("A cél eladási ár nem lehet negatív.");
      return;
    }

    setSaving(true);
    try {
      const now = Date.now();
      const payload = {
        name: planName.trim(),
        isTheoretical: false,
        partIds: selectedParts.map((p) => p.id),
        partsSummary: selectedParts.map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category || "",
          serialNumber: p.serialNumber || "",
          purchasePrice: Number(p.purchasePrice || 0),
          isOnTheWay: isPartOnTheWay(p),
          isTheoretical: false
        })),
        totalCost,
        targetSellPrice: numericTarget,
        note: note.trim(),
        updatedAt: now
      };

      if (editingPlan) {
        await updateDoc(doc(db, "build_plans", editingPlan.id), payload);
      } else {
        await addDoc(collection(db, "build_plans"), {
          ...payload,
          createdAt: now
        });
      }

      resetPlanner();
      setShowPlanner(false);
    } catch (err) {
      console.error("Gépterv mentési hiba:", err);
      setErrorMsg(`Hiba mentés közben: ${err?.message || "Ismeretlen hiba"}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveTheoretical(e) {
    e.preventDefault();
    setTheoErrorMsg("");

    if (!theoName.trim()) {
      setTheoErrorMsg("Add meg a teoretikus gép nevét.");
      return;
    }
    if (theoCollectedParts.length === 0) {
      setTheoErrorMsg("Írj be legalább egy alkatrészt (nincs a rendszerben lévő tételt).");
      return;
    }

    const numericTarget = theoTargetSellPrice.trim() === "" ? null : Number(theoTargetSellPrice);
    if (numericTarget !== null && (Number.isNaN(numericTarget) || numericTarget < 0)) {
      setTheoErrorMsg("A cél eladási ár nem lehet negatív.");
      return;
    }

    setSavingTheo(true);
    try {
      const now = Date.now();
      const payload = {
        name: theoName.trim(),
        isTheoretical: true,
        partIds: [],
        partsSummary: theoCollectedParts.map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category || "Egyéb",
          serialNumber: "Teoretikus",
          purchasePrice: Number(p.purchasePrice || 0),
          isOnTheWay: false,
          isTheoretical: true
        })),
        totalCost: theoTotalCost,
        targetSellPrice: numericTarget,
        note: theoNote.trim(),
        updatedAt: now
      };

      if (editingTheoPlan) {
        await updateDoc(doc(db, "build_plans", editingTheoPlan.id), payload);
      } else {
        await addDoc(collection(db, "build_plans"), {
          ...payload,
          createdAt: now
        });
      }

      resetTheoretical();
      setShowTheoretical(false);
    } catch (err) {
      console.error("Teoretikus gép mentési hiba:", err);
      setTheoErrorMsg(`Hiba mentés közben: ${err?.message || "Ismeretlen hiba"}`);
    } finally {
      setSavingTheo(false);
    }
  }

  async function handleConfirmDeletePlan() {
    if (!deleteTargetPlan) return;
    const target = deleteTargetPlan;
    setDeleteTargetPlan(null);
    setDeletingPlanId(target.id);

    try {
      await deleteDoc(doc(db, "build_plans", target.id));
      if (editingPlan?.id === target.id) {
        resetPlanner();
        setShowPlanner(false);
      }
      if (editingTheoPlan?.id === target.id) {
        resetTheoretical();
        setShowTheoretical(false);
      }
    } finally {
      setDeletingPlanId(null);
    }
  }

  return (
    <div>
      <div className="row" style={{ marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 style={{ margin: 0 }}>Géptervező</h2>
          <div className="muted" style={{ fontSize: 12 }}>
            Készletbeli / Úton lévő tételek mellett szabadon beírt teoretikus gépek tervezése is
          </div>
        </div>
        <div className="row" style={{ flexWrap: "wrap" }}>
          <button
            type="button"
            className={`btn ${demoMode ? "btn-orange" : "btn-ghost"}`}
            onClick={() => setDemoMode((v) => !v)}
            title="Elrejti a beszerzési árakat és a profitot, a cél eladási ár látható marad"
          >
            {demoMode ? <Eye size={16} /> : <EyeOff size={16} />}
            {demoMode ? "Demo mód: BE" : "Demo mód"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              if (showTheoretical) {
                resetTheoretical();
                setShowTheoretical(false);
              } else {
                openNewTheoretical();
              }
            }}
          >
            {showTheoretical ? <X size={16} /> : <Sparkles size={16} />}
            {showTheoretical ? "Bezárás" : "Teoretikus gép"}
          </button>
          <button
            type="button"
            className="btn btn-green"
            onClick={() => {
              if (showPlanner) {
                resetPlanner();
                setShowPlanner(false);
              } else {
                openNewPlan();
              }
            }}
          >
            {showPlanner ? <X size={16} /> : <Plus size={16} />}
            {showPlanner ? "Bezárás" : "Új gépterv"}
          </button>
        </div>
      </div>

      {/* Meglévő rendszer-alkatrészes géptervező űrlap */}
      {showPlanner && (
        <form className="card" onSubmit={handleSavePlan} style={{ marginBottom: 16 }}>
          <div className="row" style={{ marginBottom: 10 }}>
            <h3 style={{ margin: 0 }}>
              {editingPlan ? `Gépterv szerkesztése: ${editingPlan.name}` : "Új gép tervezése"}
            </h3>
            {onTheWaySelectedCount > 0 && (
              <span className="badge badge-orange">
                {onTheWaySelectedCount} még érkező tétel kiválasztva
              </span>
            )}
          </div>

          <div className="grid-2" style={{ marginBottom: 14 }}>
            <input
              placeholder="Tervezett gép neve (pl. Ryzen 7500F + RX 7700 XT)"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              required
            />
            <input
              type="number"
              min="0"
              placeholder="Cél eladási ár (Ft, opcionális)"
              value={targetSellPrice}
              onChange={(e) => setTargetSellPrice(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <input
              placeholder="Megjegyzés a tervhez (pl. mikor érkezik a hiányzó alkatrész...)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            {SLOT_CATEGORIES.map((slot) => {
              if (!slot.multi) {
                const currentId = singleSelection[slot.key] || "";
                const options = getOptionsForSlot(slot.category, currentId);
                const chosenPart = currentId ? partByIdMap.get(currentId) : null;
                const chosenSn = formatSn(chosenPart?.serialNumber);

                return (
                  <div
                    key={slot.key}
                    style={{
                      padding: 10,
                      borderRadius: 8,
                      border: "1px solid var(--border)",
                      background: "rgba(255,255,255,0.02)"
                    }}
                  >
                    <div className="row" style={{ marginBottom: 6 }}>
                      <strong>{slot.label}</strong>
                      <span className="muted" style={{ fontSize: 12 }}>
                        {options.length} elérhető
                      </span>
                    </div>
                    <select
                      value={currentId}
                      onChange={(e) => handleSingleChange(slot.key, e.target.value)}
                    >
                      <option value="">-- Nincs kiválasztva --</option>
                      {options.map((p) => (
                        <option key={p.id} value={p.id}>
                          {formatOptionLabel(p)}
                        </option>
                      ))}
                    </select>
                    {chosenSn && (
                      <div className="muted" style={{ fontSize: 11, marginTop: 4 }}>
                        SN: <strong>{chosenSn}</strong>
                      </div>
                    )}
                  </div>
                );
              }

              const slotIds = multiSelection[slot.key] || [""];
              return (
                <div
                  key={slot.key}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    background: "rgba(255,255,255,0.02)"
                  }}
                >
                  <div className="row" style={{ marginBottom: 6 }}>
                    <strong>{slot.label}</strong>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ padding: "3px 8px", fontSize: 12 }}
                      onClick={() => addMultiSlot(slot.key)}
                    >
                      <Plus size={12} /> Modul / meghajtó
                    </button>
                  </div>

                  {slotIds.map((partId, idx) => {
                    const options = getOptionsForSlot(slot.category, partId);
                    const chosenPart = partId ? partByIdMap.get(partId) : null;
                    const chosenSn = formatSn(chosenPart?.serialNumber);

                    return (
                      <div key={`${slot.key}-${idx}`} style={{ marginBottom: 8 }}>
                        <div className="row" style={{ gap: 6 }}>
                          <select
                            value={partId}
                            onChange={(e) => handleMultiChange(slot.key, idx, e.target.value)}
                          >
                            <option value="">-- Válassz {slot.label.toLowerCase()} --</option>
                            {options.map((p) => (
                              <option key={p.id} value={p.id}>
                                {formatOptionLabel(p)}
                              </option>
                            ))}
                          </select>
                          {slotIds.length > 1 && (
                            <button
                              type="button"
                              className="btn btn-red"
                              style={{ padding: "6px 8px" }}
                              onClick={() => removeMultiSlot(slot.key, idx)}
                              title="Slot törlése"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                        {chosenSn && (
                          <div className="muted" style={{ fontSize: 11, marginTop: 3 }}>
                            SN: <strong>{chosenSn}</strong>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {!demoMode && (
            <div
              style={{
                marginTop: 14,
                padding: 12,
                borderRadius: 8,
                border: "1px solid var(--border)",
                background: "rgba(255,255,255,0.03)"
              }}
            >
              <div className="row">
                <strong>Tervezett bekerülési ár:</strong>
                <strong style={{ fontSize: 16, color: "#60a5fa" }}>
                  {totalCost.toLocaleString("hu-HU")} Ft
                </strong>
              </div>

              {targetSellPrice.trim() !== "" && !Number.isNaN(Number(targetSellPrice)) && (
                <div className="row" style={{ marginTop: 6, fontSize: 13 }}>
                  <span className="muted">Tervezett profit:</span>
                  <strong
                    className={Number(targetSellPrice) - totalCost >= 0 ? "green" : "red"}
                  >
                    {Number(targetSellPrice) - totalCost >= 0 ? "+" : ""}
                    {(Number(targetSellPrice) - totalCost).toLocaleString("hu-HU")} Ft
                  </strong>
                </div>
              )}
            </div>
          )}

          {errorMsg && (
            <div className="red" style={{ marginTop: 8, fontSize: 13 }}>
              {errorMsg}
            </div>
          )}

          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn btn-green" type="submit" disabled={saving}>
              {saving ? "Mentés..." : editingPlan ? "Terv módosítása" : "Terv mentése"}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                resetPlanner();
                setShowPlanner(false);
              }}
            >
              Mégse
            </button>
          </div>
        </form>
      )}

      {/* Teoretikus gép űrlap: teljesen szabadon beírt (rendszerben nem lévő) alkatrészekhez */}
      {showTheoretical && (
        <form className="card" onSubmit={handleSaveTheoretical} style={{ marginBottom: 16 }}>
          <div className="row" style={{ marginBottom: 10 }}>
            <h3 style={{ margin: 0 }}>
              {editingTheoPlan
                ? `Teoretikus gép szerkesztése: ${editingTheoPlan.name}`
                : "Teoretikus gép (rendszerben még nem lévő alkatrészekkel)"}
            </h3>
            <span className="badge badge-purple">Teoretikus</span>
          </div>

          <div className="grid-2" style={{ marginBottom: 14 }}>
            <input
              placeholder="Teoretikus gép neve (pl. RX 9070 XT teszt build)"
              value={theoName}
              onChange={(e) => setTheoName(e.target.value)}
              required
            />
            <input
              type="number"
              min="0"
              placeholder="Cél eladási ár (Ft, opcionális)"
              value={theoTargetSellPrice}
              onChange={(e) => setTheoTargetSellPrice(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <input
              placeholder="Megjegyzés (pl. becsült piaci árak, várható megjelenés...)"
              value={theoNote}
              onChange={(e) => setTheoNote(e.target.value)}
            />
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            {SLOT_CATEGORIES.map((slot) => {
              if (!slot.multi) {
                return (
                  <div
                    key={slot.key}
                    style={{
                      padding: 10,
                      borderRadius: 8,
                      border: "1px solid var(--border)",
                      background: "rgba(255,255,255,0.02)"
                    }}
                  >
                    <div className="row" style={{ marginBottom: 6 }}>
                      <strong>{slot.label}</strong>
                      <span className="muted" style={{ fontSize: 11 }}>Szabadon beírható</span>
                    </div>
                    <input
                      placeholder={`${slot.label} neve (pl. Ryzen 7 9800X3D)`}
                      value={theoSlots[slot.key] || ""}
                      onChange={(e) => handleTheoSingleName(slot.key, e.target.value)}
                      style={{ marginBottom: demoMode ? 0 : 6 }}
                    />
                    {!demoMode && (
                      <input
                        type="number"
                        min="0"
                        placeholder="Becsült ár (Ft, opcionális)"
                        value={theoPriceSlots[slot.key] || ""}
                        onChange={(e) => handleTheoSinglePrice(slot.key, e.target.value)}
                      />
                    )}
                  </div>
                );
              }

              const names = theoSlots[slot.key] || [""];
              const prices = theoPriceSlots[slot.key] || [""];

              return (
                <div
                  key={slot.key}
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    background: "rgba(255,255,255,0.02)"
                  }}
                >
                  <div className="row" style={{ marginBottom: 6 }}>
                    <strong>{slot.label}</strong>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ padding: "3px 8px", fontSize: 12 }}
                      onClick={() => addTheoMultiSlot(slot.key)}
                    >
                      <Plus size={12} /> Modul / meghajtó
                    </button>
                  </div>

                  {names.map((itemName, idx) => (
                    <div key={`${slot.key}-${idx}`} style={{ marginBottom: 8 }}>
                      <div className="row" style={{ gap: 6, marginBottom: demoMode ? 0 : 4 }}>
                        <input
                          placeholder={`${slot.label} #${idx + 1} neve`}
                          value={itemName}
                          onChange={(e) => handleTheoMultiName(slot.key, idx, e.target.value)}
                        />
                        {names.length > 1 && (
                          <button
                            type="button"
                            className="btn btn-red"
                            style={{ padding: "6px 8px" }}
                            onClick={() => removeTheoMultiSlot(slot.key, idx)}
                            title="Slot törlése"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                      {!demoMode && (
                        <input
                          type="number"
                          min="0"
                          placeholder="Becsült ár (Ft, opcionális)"
                          value={prices[idx] || ""}
                          onChange={(e) => handleTheoMultiPrice(slot.key, idx, e.target.value)}
                        />
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* További szabadon beírható tétel bármilyen kategóriával */}
          <div
            style={{
              marginTop: 12,
              padding: 12,
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "rgba(255,255,255,0.02)"
            }}
          >
            <div className="muted" style={{ fontSize: 12, marginBottom: 8 }}>
              További egyedi / teoretikus tétel hozzáadása
            </div>
            <div className="grid-2" style={{ gap: 8 }}>
              <input
                placeholder="Tétel neve (pl. egyedi kábel, ventilátor)"
                value={extraName}
                onChange={(e) => setExtraName(e.target.value)}
              />
              <input
                placeholder="Kategória (pl. Egyéb, Hűtő)"
                value={extraCategory}
                onChange={(e) => setExtraCategory(e.target.value)}
              />
              {!demoMode && (
                <input
                  type="number"
                  min="0"
                  placeholder="Becsült ár (Ft, opcionális)"
                  value={extraPrice}
                  onChange={(e) => setExtraPrice(e.target.value)}
                />
              )}
              <div style={{ display: "flex", alignItems: "center" }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={handleAddExtraCustomPart}
                  disabled={!extraName.trim()}
                >
                  <Plus size={14} /> Tétel felvétele
                </button>
              </div>
            </div>

            {extraCustomParts.length > 0 && (
              <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                {extraCustomParts.map((ex) => (
                  <div
                    key={ex.id}
                    className="row"
                    style={{
                      padding: "6px 10px",
                      borderRadius: 6,
                      border: "1px solid var(--border)",
                      fontSize: 13
                    }}
                  >
                    <span>
                      <strong>{ex.name}</strong>{" "}
                      <span className="muted">({ex.category})</span>
                    </span>
                    <div className="row" style={{ gap: 8 }}>
                      {!demoMode && (
                        <span>{Number(ex.purchasePrice || 0).toLocaleString("hu-HU")} Ft</span>
                      )}
                      <button
                        type="button"
                        className="btn btn-red"
                        style={{ padding: "4px 7px" }}
                        onClick={() => handleRemoveExtraCustomPart(ex.id)}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {!demoMode && (
            <div
              style={{
                marginTop: 14,
                padding: 12,
                borderRadius: 8,
                border: "1px solid var(--border)",
                background: "rgba(255,255,255,0.03)"
              }}
            >
              <div className="row">
                <strong>Teoretikus bekerülési ár:</strong>
                <strong style={{ fontSize: 16, color: "#c084fc" }}>
                  {theoTotalCost.toLocaleString("hu-HU")} Ft
                </strong>
              </div>

              {theoTargetSellPrice.trim() !== "" && !Number.isNaN(Number(theoTargetSellPrice)) && (
                <div className="row" style={{ marginTop: 6, fontSize: 13 }}>
                  <span className="muted">Tervezett profit:</span>
                  <strong
                    className={
                      Number(theoTargetSellPrice) - theoTotalCost >= 0 ? "green" : "red"
                    }
                  >
                    {Number(theoTargetSellPrice) - theoTotalCost >= 0 ? "+" : ""}
                    {(Number(theoTargetSellPrice) - theoTotalCost).toLocaleString("hu-HU")} Ft
                  </strong>
                </div>
              )}
            </div>
          )}

          {theoErrorMsg && (
            <div className="red" style={{ marginTop: 8, fontSize: 13 }}>
              {theoErrorMsg}
            </div>
          )}

          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn btn-green" type="submit" disabled={savingTheo}>
              {savingTheo
                ? "Mentés..."
                : editingTheoPlan
                  ? "Teoretikus gép módosítása"
                  : "Teoretikus gép mentése"}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                resetTheoretical();
                setShowTheoretical(false);
              }}
            >
              Mégse
            </button>
          </div>
        </form>
      )}

      {(plans || []).length === 0 ? (
        <div className="card">
          <div className="muted">
            Még nincs elmentett gépterv. Kattints az „Új gépterv” vagy a „Teoretikus gép” gombra!
          </div>
        </div>
      ) : (
        <div className="grid-2">
          {(plans || []).map((plan) => {
            const items = Array.isArray(plan.partsSummary) ? plan.partsSummary : [];
            const cost = Number(plan.totalCost || 0);
            const target =
              plan.targetSellPrice !== null && plan.targetSellPrice !== undefined
                ? Number(plan.targetSellPrice)
                : null;
            const estProfit = target !== null ? target - cost : null;
            const isTheo = Boolean(plan.isTheoretical);

            const waitingCount = isTheo
              ? 0
              : items.filter((item) => {
                  const live = partByIdMap.get(item.id);
                  return live ? isPartOnTheWay(live) : Boolean(item.isOnTheWay);
                }).length;

            const visibleCardCols = !demoMode
              ? estProfit !== null
                ? 3
                : target !== null
                  ? 2
                  : 1
              : 1;

            return (
              <div
                className="card"
                key={plan.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                  borderRadius: 12
                }}
              >
                <div>
                  <div className="row" style={{ marginBottom: 10 }}>
                    <div className="row" style={{ gap: 8 }}>
                      <Cpu size={18} color={isTheo ? "#c084fc" : "#60a5fa"} />
                      <strong style={{ fontSize: 16 }}>{plan.name}</strong>
                    </div>
                    <div className="row">
                      {isTheo ? (
                        <span className="badge badge-purple">Teoretikus</span>
                      ) : waitingCount > 0 ? (
                        <span className="badge badge-orange">
                          <Clock size={11} style={{ marginRight: 3, verticalAlign: "middle" }} />
                          {waitingCount} még érkező
                        </span>
                      ) : (
                        <span className="badge badge-green">Mind készleten / beépíthető</span>
                      )}
                    </div>
                  </div>

                  {(!demoMode || target !== null) && (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          visibleCardCols > 1 ? `repeat(${visibleCardCols}, 1fr)` : "1fr",
                        gap: 8,
                        padding: 10,
                        borderRadius: 8,
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid var(--border)",
                        marginBottom: 12
                      }}
                    >
                      {!demoMode && (
                        <div>
                          <div className="muted" style={{ fontSize: 11 }}>
                            {isTheo ? "Teoretikus bekerülés" : "Tervezett bekerülés"}
                          </div>
                          <strong style={{ fontSize: 13 }}>{cost.toLocaleString("hu-HU")} Ft</strong>
                        </div>
                      )}
                      {target !== null && (
                        <div>
                          <div className="muted" style={{ fontSize: 11 }}>Cél eladási ár</div>
                          <strong style={{ fontSize: 13, color: "#60a5fa" }}>
                            {target.toLocaleString("hu-HU")} Ft
                          </strong>
                        </div>
                      )}
                      {!demoMode && estProfit !== null && (
                        <div>
                          <div className="muted" style={{ fontSize: 11 }}>Tervezett profit</div>
                          <strong
                            style={{ fontSize: 13 }}
                            className={estProfit >= 0 ? "green" : "red"}
                          >
                            {estProfit >= 0 ? "+" : ""}
                            {estProfit.toLocaleString("hu-HU")} Ft
                          </strong>
                        </div>
                      )}
                    </div>
                  )}

                  {plan.note && (
                    <div className="muted" style={{ fontSize: 12, marginBottom: 8 }}>
                      {plan.note}
                    </div>
                  )}

                  {items.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      {items.map((item, idx) => {
                        const live = partByIdMap.get(item.id);
                        const stillOnWay = !isTheo && (live ? isPartOnTheWay(live) : Boolean(item.isOnTheWay));
                        const sn = isTheo ? null : formatSn(live?.serialNumber || item.serialNumber);

                        return (
                          <div
                            key={`${item.id || idx}-${idx}`}
                            className="row"
                            style={{
                              padding: "6px 0",
                              borderBottom:
                                idx < items.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                              gap: 8
                            }}
                          >
                            <div style={{ minWidth: 0 }}>
                              <div className="row" style={{ gap: 8, justifyContent: "flex-start" }}>
                                {item.category && (
                                  <span
                                    className="badge badge-indigo"
                                    style={{ fontSize: 11, padding: "2px 7px", flexShrink: 0 }}
                                  >
                                    {item.category}
                                  </span>
                                )}
                                <span
                                  style={{
                                    fontSize: 13,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis"
                                  }}
                                >
                                  {item.name}
                                </span>
                                {stillOnWay && (
                                  <span className="badge badge-orange" style={{ fontSize: 10 }}>
                                    Úton
                                  </span>
                                )}
                              </div>
                              {sn && (
                                <div className="muted" style={{ fontSize: 11, marginTop: 2 }}>
                                  SN: <strong>{sn}</strong>
                                </div>
                              )}
                            </div>

                            {!demoMode && (
                              <span
                                className="muted"
                                style={{
                                  fontSize: 13,
                                  whiteSpace: "nowrap",
                                  fontVariantNumeric: "tabular-nums"
                                }}
                              >
                                {Number(item.purchasePrice || 0).toLocaleString("hu-HU")} Ft
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div
                  className="row"
                  style={{ paddingTop: 6, borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <button className="btn btn-ghost" onClick={() => openEditPlan(plan)}>
                    <Pencil size={14} /> Szerkesztés
                  </button>
                  {!isTheo && typeof onPromoteToBuilder === "function" && (
                    <button
                      type="button"
                      className="btn btn-green"
                      onClick={() => onPromoteToBuilder(plan)}
                    >
                      <ArrowRightCircle size={14} /> Gépépítőbe
                    </button>
                  )}
                  <button
                    className="btn btn-red"
                    disabled={deletingPlanId === plan.id}
                    onClick={() => setDeleteTargetPlan(plan)}
                    title="Terv törlése"
                  >
                    <Trash2 size={14} /> {deletingPlanId === plan.id ? "Törlés..." : "Törlés"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Törlés megerősítő modál */}
      {deleteTargetPlan && (
        <div
          onClick={() => setDeleteTargetPlan(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(3px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            zIndex: 1000
          }}
        >
          <div
            className="card"
            onClick={(e) => e.stopPropagation()}
            style={{ width: "100%", maxWidth: 420, margin: 0, borderRadius: 12 }}
          >
            <div className="row" style={{ marginBottom: 10 }}>
              <h3 style={{ margin: 0 }}>Gépterv törlése</h3>
              <button
                className="btn btn-ghost"
                style={{ padding: 6 }}
                onClick={() => setDeleteTargetPlan(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div style={{ fontSize: 13 }}>
              Biztosan törlöd ezt a tervet: <strong>{deleteTargetPlan.name}</strong>?
              <div className="muted" style={{ marginTop: 6, fontSize: 12 }}>
                A készletben lévő alkatrészek nem változnak.
              </div>
            </div>
            <div className="row" style={{ marginTop: 14, justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setDeleteTargetPlan(null)}>
                Mégse
              </button>
              <button className="btn btn-red" onClick={handleConfirmDeletePlan}>
                <Trash2 size={14} /> Törlés
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
