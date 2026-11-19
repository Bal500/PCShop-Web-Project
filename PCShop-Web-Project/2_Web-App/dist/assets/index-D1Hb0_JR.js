(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();function fS(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var SE={exports:{}},be={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vl=Symbol.for("react.element"),mS=Symbol.for("react.portal"),pS=Symbol.for("react.fragment"),gS=Symbol.for("react.strict_mode"),yS=Symbol.for("react.profiler"),vS=Symbol.for("react.provider"),_S=Symbol.for("react.context"),ES=Symbol.for("react.forward_ref"),wS=Symbol.for("react.suspense"),TS=Symbol.for("react.memo"),IS=Symbol.for("react.lazy"),qg=Symbol.iterator;function SS(t){return t===null||typeof t!="object"?null:(t=qg&&t[qg]||t["@@iterator"],typeof t=="function"?t:null)}var kE={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},AE=Object.assign,bE={};function la(t,e,n){this.props=t,this.context=e,this.refs=bE,this.updater=n||kE}la.prototype.isReactComponent={};la.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};la.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function CE(){}CE.prototype=la.prototype;function _m(t,e,n){this.props=t,this.context=e,this.refs=bE,this.updater=n||kE}var Em=_m.prototype=new CE;Em.constructor=_m;AE(Em,la.prototype);Em.isPureReactComponent=!0;var Kg=Array.isArray,NE=Object.prototype.hasOwnProperty,wm={current:null},RE={key:!0,ref:!0,__self:!0,__source:!0};function PE(t,e,n){var r,i={},s=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)NE.call(e,r)&&!RE.hasOwnProperty(r)&&(i[r]=e[r]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var u=Array(l),d=0;d<l;d++)u[d]=arguments[d+2];i.children=u}if(t&&t.defaultProps)for(r in l=t.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return{$$typeof:Vl,type:t,key:s,ref:o,props:i,_owner:wm.current}}function kS(t,e){return{$$typeof:Vl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Tm(t){return typeof t=="object"&&t!==null&&t.$$typeof===Vl}function AS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Gg=/\/+/g;function Qd(t,e){return typeof t=="object"&&t!==null&&t.key!=null?AS(""+t.key):e.toString(36)}function Mu(t,e,n,r,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Vl:case mS:o=!0}}if(o)return o=t,i=i(o),t=r===""?"."+Qd(o,0):r,Kg(i)?(n="",t!=null&&(n=t.replace(Gg,"$&/")+"/"),Mu(i,e,n,"",function(d){return d})):i!=null&&(Tm(i)&&(i=kS(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Gg,"$&/")+"/")+t)),e.push(i)),1;if(o=0,r=r===""?".":r+":",Kg(t))for(var l=0;l<t.length;l++){s=t[l];var u=r+Qd(s,l);o+=Mu(s,e,n,u,i)}else if(u=SS(t),typeof u=="function")for(t=u.call(t),l=0;!(s=t.next()).done;)s=s.value,u=r+Qd(s,l++),o+=Mu(s,e,n,u,i);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function lu(t,e,n){if(t==null)return t;var r=[],i=0;return Mu(t,r,"","",function(s){return e.call(n,s,i++)}),r}function bS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var In={current:null},Lu={transition:null},CS={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:Lu,ReactCurrentOwner:wm};function DE(){throw Error("act(...) is not supported in production builds of React.")}be.Children={map:lu,forEach:function(t,e,n){lu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return lu(t,function(){e++}),e},toArray:function(t){return lu(t,function(e){return e})||[]},only:function(t){if(!Tm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};be.Component=la;be.Fragment=pS;be.Profiler=yS;be.PureComponent=_m;be.StrictMode=gS;be.Suspense=wS;be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=CS;be.act=DE;be.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=AE({},t.props),i=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=wm.current),e.key!==void 0&&(i=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(u in e)NE.call(e,u)&&!RE.hasOwnProperty(u)&&(r[u]=e[u]===void 0&&l!==void 0?l[u]:e[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){l=Array(u);for(var d=0;d<u;d++)l[d]=arguments[d+2];r.children=l}return{$$typeof:Vl,type:t.type,key:i,ref:s,props:r,_owner:o}};be.createContext=function(t){return t={$$typeof:_S,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:vS,_context:t},t.Consumer=t};be.createElement=PE;be.createFactory=function(t){var e=PE.bind(null,t);return e.type=t,e};be.createRef=function(){return{current:null}};be.forwardRef=function(t){return{$$typeof:ES,render:t}};be.isValidElement=Tm;be.lazy=function(t){return{$$typeof:IS,_payload:{_status:-1,_result:t},_init:bS}};be.memo=function(t,e){return{$$typeof:TS,type:t,compare:e===void 0?null:e}};be.startTransition=function(t){var e=Lu.transition;Lu.transition={};try{t()}finally{Lu.transition=e}};be.unstable_act=DE;be.useCallback=function(t,e){return In.current.useCallback(t,e)};be.useContext=function(t){return In.current.useContext(t)};be.useDebugValue=function(){};be.useDeferredValue=function(t){return In.current.useDeferredValue(t)};be.useEffect=function(t,e){return In.current.useEffect(t,e)};be.useId=function(){return In.current.useId()};be.useImperativeHandle=function(t,e,n){return In.current.useImperativeHandle(t,e,n)};be.useInsertionEffect=function(t,e){return In.current.useInsertionEffect(t,e)};be.useLayoutEffect=function(t,e){return In.current.useLayoutEffect(t,e)};be.useMemo=function(t,e){return In.current.useMemo(t,e)};be.useReducer=function(t,e,n){return In.current.useReducer(t,e,n)};be.useRef=function(t){return In.current.useRef(t)};be.useState=function(t){return In.current.useState(t)};be.useSyncExternalStore=function(t,e,n){return In.current.useSyncExternalStore(t,e,n)};be.useTransition=function(){return In.current.useTransition()};be.version="18.3.1";SE.exports=be;var M=SE.exports;const c=fS(M);var Kh={},xE={exports:{}},Jn={},OE={exports:{}},ME={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(q,Z){var ae=q.length;q.push(Z);e:for(;0<ae;){var Ie=ae-1>>>1,pe=q[Ie];if(0<i(pe,Z))q[Ie]=Z,q[ae]=pe,ae=Ie;else break e}}function n(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var Z=q[0],ae=q.pop();if(ae!==Z){q[0]=ae;e:for(var Ie=0,pe=q.length,ue=pe>>>1;Ie<ue;){var ce=2*(Ie+1)-1,Mt=q[ce],ct=ce+1,Rt=q[ct];if(0>i(Mt,ae))ct<pe&&0>i(Rt,Mt)?(q[Ie]=Rt,q[ct]=ae,Ie=ct):(q[Ie]=Mt,q[ce]=ae,Ie=ce);else if(ct<pe&&0>i(Rt,ae))q[Ie]=Rt,q[ct]=ae,Ie=ct;else break e}}return Z}function i(q,Z){var ae=q.sortIndex-Z.sortIndex;return ae!==0?ae:q.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var u=[],d=[],f=1,p=null,g=3,T=!1,N=!1,D=!1,F=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(q){for(var Z=n(d);Z!==null;){if(Z.callback===null)r(d);else if(Z.startTime<=q)r(d),Z.sortIndex=Z.expirationTime,e(u,Z);else break;Z=n(d)}}function L(q){if(D=!1,b(q),!N)if(n(u)!==null)N=!0,de(V);else{var Z=n(d);Z!==null&&Oe(L,Z.startTime-q)}}function V(q,Z){N=!1,D&&(D=!1,A(v),v=-1),T=!0;var ae=g;try{for(b(Z),p=n(u);p!==null&&(!(p.expirationTime>Z)||q&&!C());){var Ie=p.callback;if(typeof Ie=="function"){p.callback=null,g=p.priorityLevel;var pe=Ie(p.expirationTime<=Z);Z=t.unstable_now(),typeof pe=="function"?p.callback=pe:p===n(u)&&r(u),b(Z)}else r(u);p=n(u)}if(p!==null)var ue=!0;else{var ce=n(d);ce!==null&&Oe(L,ce.startTime-Z),ue=!1}return ue}finally{p=null,g=ae,T=!1}}var j=!1,E=null,v=-1,w=5,I=-1;function C(){return!(t.unstable_now()-I<w)}function P(){if(E!==null){var q=t.unstable_now();I=q;var Z=!0;try{Z=E(!0,q)}finally{Z?k():(j=!1,E=null)}}else j=!1}var k;if(typeof _=="function")k=function(){_(P)};else if(typeof MessageChannel<"u"){var Be=new MessageChannel,he=Be.port2;Be.port1.onmessage=P,k=function(){he.postMessage(null)}}else k=function(){F(P,0)};function de(q){E=q,j||(j=!0,k())}function Oe(q,Z){v=F(function(){q(t.unstable_now())},Z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(q){q.callback=null},t.unstable_continueExecution=function(){N||T||(N=!0,de(V))},t.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<q?Math.floor(1e3/q):5},t.unstable_getCurrentPriorityLevel=function(){return g},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function(q){switch(g){case 1:case 2:case 3:var Z=3;break;default:Z=g}var ae=g;g=Z;try{return q()}finally{g=ae}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(q,Z){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ae=g;g=q;try{return Z()}finally{g=ae}},t.unstable_scheduleCallback=function(q,Z,ae){var Ie=t.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?Ie+ae:Ie):ae=Ie,q){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=ae+pe,q={id:f++,callback:Z,priorityLevel:q,startTime:ae,expirationTime:pe,sortIndex:-1},ae>Ie?(q.sortIndex=ae,e(d,q),n(u)===null&&q===n(d)&&(D?(A(v),v=-1):D=!0,Oe(L,ae-Ie))):(q.sortIndex=pe,e(u,q),N||T||(N=!0,de(V))),q},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(q){var Z=g;return function(){var ae=g;g=Z;try{return q.apply(this,arguments)}finally{g=ae}}}})(ME);OE.exports=ME;var NS=OE.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var RS=M,Yn=NS;function W(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var LE=new Set,ol={};function ro(t,e){Go(t,e),Go(t+"Capture",e)}function Go(t,e){for(ol[t]=e,t=0;t<e.length;t++)LE.add(e[t])}var mi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gh=Object.prototype.hasOwnProperty,PS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Qg={},Xg={};function DS(t){return Gh.call(Xg,t)?!0:Gh.call(Qg,t)?!1:PS.test(t)?Xg[t]=!0:(Qg[t]=!0,!1)}function xS(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function OS(t,e,n,r){if(e===null||typeof e>"u"||xS(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Sn(t,e,n,r,i,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Gt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Gt[t]=new Sn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Gt[e]=new Sn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Gt[t]=new Sn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Gt[t]=new Sn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Gt[t]=new Sn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Gt[t]=new Sn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Gt[t]=new Sn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Gt[t]=new Sn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Gt[t]=new Sn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Im=/[\-:]([a-z])/g;function Sm(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Im,Sm);Gt[e]=new Sn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Im,Sm);Gt[e]=new Sn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Im,Sm);Gt[e]=new Sn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Gt[t]=new Sn(t,1,!1,t.toLowerCase(),null,!1,!1)});Gt.xlinkHref=new Sn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Gt[t]=new Sn(t,1,!1,t.toLowerCase(),null,!0,!0)});function km(t,e,n,r){var i=Gt.hasOwnProperty(e)?Gt[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(OS(e,n,i,r)&&(n=null),r||i===null?DS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):i.mustUseProperty?t[i.propertyName]=n===null?i.type===3?!1:"":n:(e=i.attributeName,r=i.attributeNamespace,n===null?t.removeAttribute(e):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var Ti=RS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,uu=Symbol.for("react.element"),So=Symbol.for("react.portal"),ko=Symbol.for("react.fragment"),Am=Symbol.for("react.strict_mode"),Qh=Symbol.for("react.profiler"),VE=Symbol.for("react.provider"),FE=Symbol.for("react.context"),bm=Symbol.for("react.forward_ref"),Xh=Symbol.for("react.suspense"),Yh=Symbol.for("react.suspense_list"),Cm=Symbol.for("react.memo"),Li=Symbol.for("react.lazy"),zE=Symbol.for("react.offscreen"),Yg=Symbol.iterator;function Ia(t){return t===null||typeof t!="object"?null:(t=Yg&&t[Yg]||t["@@iterator"],typeof t=="function"?t:null)}var lt=Object.assign,Xd;function xa(t){if(Xd===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Xd=e&&e[1]||""}return`
`+Xd+t}var Yd=!1;function Jd(t,e){if(!t||Yd)return"";Yd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var i=d.stack.split(`
`),s=r.stack.split(`
`),o=i.length-1,l=s.length-1;1<=o&&0<=l&&i[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(i[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||i[o]!==s[l]){var u=`
`+i[o].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=o&&0<=l);break}}}finally{Yd=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?xa(t):""}function MS(t){switch(t.tag){case 5:return xa(t.type);case 16:return xa("Lazy");case 13:return xa("Suspense");case 19:return xa("SuspenseList");case 0:case 2:case 15:return t=Jd(t.type,!1),t;case 11:return t=Jd(t.type.render,!1),t;case 1:return t=Jd(t.type,!0),t;default:return""}}function Jh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ko:return"Fragment";case So:return"Portal";case Qh:return"Profiler";case Am:return"StrictMode";case Xh:return"Suspense";case Yh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case FE:return(t.displayName||"Context")+".Consumer";case VE:return(t._context.displayName||"Context")+".Provider";case bm:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Cm:return e=t.displayName||null,e!==null?e:Jh(t.type)||"Memo";case Li:e=t._payload,t=t._init;try{return Jh(t(e))}catch{}}return null}function LS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Jh(e);case 8:return e===Am?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function as(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function UE(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function VS(t){var e=UE(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function cu(t){t._valueTracker||(t._valueTracker=VS(t))}function BE(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=UE(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function rc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Zh(t,e){var n=e.checked;return lt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Jg(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=as(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function jE(t,e){e=e.checked,e!=null&&km(t,"checked",e,!1)}function ef(t,e){jE(t,e);var n=as(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?tf(t,e.type,n):e.hasOwnProperty("defaultValue")&&tf(t,e.type,as(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Zg(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function tf(t,e,n){(e!=="number"||rc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Oa=Array.isArray;function Vo(t,e,n,r){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&r&&(t[n].defaultSelected=!0)}else{for(n=""+as(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,r&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function nf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(W(91));return lt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ey(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(W(92));if(Oa(n)){if(1<n.length)throw Error(W(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:as(n)}}function $E(t,e){var n=as(e.value),r=as(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function ty(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function HE(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function rf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?HE(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var du,WE=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,i){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,i)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(du=du||document.createElement("div"),du.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=du.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function al(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var $a={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},FS=["Webkit","ms","Moz","O"];Object.keys($a).forEach(function(t){FS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),$a[e]=$a[t]})});function qE(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||$a.hasOwnProperty(t)&&$a[t]?(""+e).trim():e+"px"}function KE(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=qE(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,i):t[n]=i}}var zS=lt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function sf(t,e){if(e){if(zS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(W(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(W(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(W(61))}if(e.style!=null&&typeof e.style!="object")throw Error(W(62))}}function of(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var af=null;function Nm(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var lf=null,Fo=null,zo=null;function ny(t){if(t=Ul(t)){if(typeof lf!="function")throw Error(W(280));var e=t.stateNode;e&&(e=Jc(e),lf(t.stateNode,t.type,e))}}function GE(t){Fo?zo?zo.push(t):zo=[t]:Fo=t}function QE(){if(Fo){var t=Fo,e=zo;if(zo=Fo=null,ny(t),e)for(t=0;t<e.length;t++)ny(e[t])}}function XE(t,e){return t(e)}function YE(){}var Zd=!1;function JE(t,e,n){if(Zd)return t(e,n);Zd=!0;try{return XE(t,e,n)}finally{Zd=!1,(Fo!==null||zo!==null)&&(YE(),QE())}}function ll(t,e){var n=t.stateNode;if(n===null)return null;var r=Jc(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(W(231,e,typeof n));return n}var uf=!1;if(mi)try{var Sa={};Object.defineProperty(Sa,"passive",{get:function(){uf=!0}}),window.addEventListener("test",Sa,Sa),window.removeEventListener("test",Sa,Sa)}catch{uf=!1}function US(t,e,n,r,i,s,o,l,u){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(f){this.onError(f)}}var Ha=!1,ic=null,sc=!1,cf=null,BS={onError:function(t){Ha=!0,ic=t}};function jS(t,e,n,r,i,s,o,l,u){Ha=!1,ic=null,US.apply(BS,arguments)}function $S(t,e,n,r,i,s,o,l,u){if(jS.apply(this,arguments),Ha){if(Ha){var d=ic;Ha=!1,ic=null}else throw Error(W(198));sc||(sc=!0,cf=d)}}function io(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function ZE(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function ry(t){if(io(t)!==t)throw Error(W(188))}function HS(t){var e=t.alternate;if(!e){if(e=io(t),e===null)throw Error(W(188));return e!==t?null:t}for(var n=t,r=e;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return ry(i),t;if(s===r)return ry(i),e;s=s.sibling}throw Error(W(188))}if(n.return!==r.return)n=i,r=s;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=s;break}if(l===r){o=!0,r=i,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,r=i;break}if(l===r){o=!0,r=s,n=i;break}l=l.sibling}if(!o)throw Error(W(189))}}if(n.alternate!==r)throw Error(W(190))}if(n.tag!==3)throw Error(W(188));return n.stateNode.current===n?t:e}function ew(t){return t=HS(t),t!==null?tw(t):null}function tw(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=tw(t);if(e!==null)return e;t=t.sibling}return null}var nw=Yn.unstable_scheduleCallback,iy=Yn.unstable_cancelCallback,WS=Yn.unstable_shouldYield,qS=Yn.unstable_requestPaint,Et=Yn.unstable_now,KS=Yn.unstable_getCurrentPriorityLevel,Rm=Yn.unstable_ImmediatePriority,rw=Yn.unstable_UserBlockingPriority,oc=Yn.unstable_NormalPriority,GS=Yn.unstable_LowPriority,iw=Yn.unstable_IdlePriority,Gc=null,Hr=null;function QS(t){if(Hr&&typeof Hr.onCommitFiberRoot=="function")try{Hr.onCommitFiberRoot(Gc,t,void 0,(t.current.flags&128)===128)}catch{}}var br=Math.clz32?Math.clz32:JS,XS=Math.log,YS=Math.LN2;function JS(t){return t>>>=0,t===0?32:31-(XS(t)/YS|0)|0}var hu=64,fu=4194304;function Ma(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function ac(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~i;l!==0?r=Ma(l):(s&=o,s!==0&&(r=Ma(s)))}else o=n&~i,o!==0?r=Ma(o):s!==0&&(r=Ma(s));if(r===0)return 0;if(e!==0&&e!==r&&!(e&i)&&(i=r&-r,s=e&-e,i>=s||i===16&&(s&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-br(e),i=1<<n,r|=t[n],e&=~i;return r}function ZS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ek(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-br(s),l=1<<o,u=i[o];u===-1?(!(l&n)||l&r)&&(i[o]=ZS(l,e)):u<=e&&(t.expiredLanes|=l),s&=~l}}function df(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function sw(){var t=hu;return hu<<=1,!(hu&4194240)&&(hu=64),t}function eh(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Fl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-br(e),t[e]=n}function tk(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var i=31-br(n),s=1<<i;e[i]=0,r[i]=-1,t[i]=-1,n&=~s}}function Pm(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-br(n),i=1<<r;i&e|t[r]&e&&(t[r]|=e),n&=~i}}var je=0;function ow(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var aw,Dm,lw,uw,cw,hf=!1,mu=[],Gi=null,Qi=null,Xi=null,ul=new Map,cl=new Map,Fi=[],nk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sy(t,e){switch(t){case"focusin":case"focusout":Gi=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":Xi=null;break;case"pointerover":case"pointerout":ul.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(e.pointerId)}}function ka(t,e,n,r,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Ul(e),e!==null&&Dm(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function rk(t,e,n,r,i){switch(e){case"focusin":return Gi=ka(Gi,t,e,n,r,i),!0;case"dragenter":return Qi=ka(Qi,t,e,n,r,i),!0;case"mouseover":return Xi=ka(Xi,t,e,n,r,i),!0;case"pointerover":var s=i.pointerId;return ul.set(s,ka(ul.get(s)||null,t,e,n,r,i)),!0;case"gotpointercapture":return s=i.pointerId,cl.set(s,ka(cl.get(s)||null,t,e,n,r,i)),!0}return!1}function dw(t){var e=xs(t.target);if(e!==null){var n=io(e);if(n!==null){if(e=n.tag,e===13){if(e=ZE(n),e!==null){t.blockedOn=e,cw(t.priority,function(){lw(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Vu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ff(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);af=r,n.target.dispatchEvent(r),af=null}else return e=Ul(n),e!==null&&Dm(e),t.blockedOn=n,!1;e.shift()}return!0}function oy(t,e,n){Vu(t)&&n.delete(e)}function ik(){hf=!1,Gi!==null&&Vu(Gi)&&(Gi=null),Qi!==null&&Vu(Qi)&&(Qi=null),Xi!==null&&Vu(Xi)&&(Xi=null),ul.forEach(oy),cl.forEach(oy)}function Aa(t,e){t.blockedOn===e&&(t.blockedOn=null,hf||(hf=!0,Yn.unstable_scheduleCallback(Yn.unstable_NormalPriority,ik)))}function dl(t){function e(i){return Aa(i,t)}if(0<mu.length){Aa(mu[0],t);for(var n=1;n<mu.length;n++){var r=mu[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Gi!==null&&Aa(Gi,t),Qi!==null&&Aa(Qi,t),Xi!==null&&Aa(Xi,t),ul.forEach(e),cl.forEach(e),n=0;n<Fi.length;n++)r=Fi[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Fi.length&&(n=Fi[0],n.blockedOn===null);)dw(n),n.blockedOn===null&&Fi.shift()}var Uo=Ti.ReactCurrentBatchConfig,lc=!0;function sk(t,e,n,r){var i=je,s=Uo.transition;Uo.transition=null;try{je=1,xm(t,e,n,r)}finally{je=i,Uo.transition=s}}function ok(t,e,n,r){var i=je,s=Uo.transition;Uo.transition=null;try{je=4,xm(t,e,n,r)}finally{je=i,Uo.transition=s}}function xm(t,e,n,r){if(lc){var i=ff(t,e,n,r);if(i===null)ch(t,e,r,uc,n),sy(t,r);else if(rk(i,t,e,n,r))r.stopPropagation();else if(sy(t,r),e&4&&-1<nk.indexOf(t)){for(;i!==null;){var s=Ul(i);if(s!==null&&aw(s),s=ff(t,e,n,r),s===null&&ch(t,e,r,uc,n),s===i)break;i=s}i!==null&&r.stopPropagation()}else ch(t,e,r,null,n)}}var uc=null;function ff(t,e,n,r){if(uc=null,t=Nm(r),t=xs(t),t!==null)if(e=io(t),e===null)t=null;else if(n=e.tag,n===13){if(t=ZE(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return uc=t,null}function hw(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(KS()){case Rm:return 1;case rw:return 4;case oc:case GS:return 16;case iw:return 536870912;default:return 16}default:return 16}}var Wi=null,Om=null,Fu=null;function fw(){if(Fu)return Fu;var t,e=Om,n=e.length,r,i="value"in Wi?Wi.value:Wi.textContent,s=i.length;for(t=0;t<n&&e[t]===i[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===i[s-r];r++);return Fu=i.slice(t,1<r?1-r:void 0)}function zu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function pu(){return!0}function ay(){return!1}function Zn(t){function e(n,r,i,s,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?pu:ay,this.isPropagationStopped=ay,this}return lt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=pu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=pu)},persist:function(){},isPersistent:pu}),e}var ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mm=Zn(ua),zl=lt({},ua,{view:0,detail:0}),ak=Zn(zl),th,nh,ba,Qc=lt({},zl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ba&&(ba&&t.type==="mousemove"?(th=t.screenX-ba.screenX,nh=t.screenY-ba.screenY):nh=th=0,ba=t),th)},movementY:function(t){return"movementY"in t?t.movementY:nh}}),ly=Zn(Qc),lk=lt({},Qc,{dataTransfer:0}),uk=Zn(lk),ck=lt({},zl,{relatedTarget:0}),rh=Zn(ck),dk=lt({},ua,{animationName:0,elapsedTime:0,pseudoElement:0}),hk=Zn(dk),fk=lt({},ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mk=Zn(fk),pk=lt({},ua,{data:0}),uy=Zn(pk),gk={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yk={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vk={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _k(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=vk[t])?!!e[t]:!1}function Lm(){return _k}var Ek=lt({},zl,{key:function(t){if(t.key){var e=gk[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=zu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yk[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lm,charCode:function(t){return t.type==="keypress"?zu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),wk=Zn(Ek),Tk=lt({},Qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cy=Zn(Tk),Ik=lt({},zl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lm}),Sk=Zn(Ik),kk=lt({},ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ak=Zn(kk),bk=lt({},Qc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ck=Zn(bk),Nk=[9,13,27,32],Vm=mi&&"CompositionEvent"in window,Wa=null;mi&&"documentMode"in document&&(Wa=document.documentMode);var Rk=mi&&"TextEvent"in window&&!Wa,mw=mi&&(!Vm||Wa&&8<Wa&&11>=Wa),dy=" ",hy=!1;function pw(t,e){switch(t){case"keyup":return Nk.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gw(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ao=!1;function Pk(t,e){switch(t){case"compositionend":return gw(e);case"keypress":return e.which!==32?null:(hy=!0,dy);case"textInput":return t=e.data,t===dy&&hy?null:t;default:return null}}function Dk(t,e){if(Ao)return t==="compositionend"||!Vm&&pw(t,e)?(t=fw(),Fu=Om=Wi=null,Ao=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return mw&&e.locale!=="ko"?null:e.data;default:return null}}var xk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fy(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!xk[t.type]:e==="textarea"}function yw(t,e,n,r){GE(r),e=cc(e,"onChange"),0<e.length&&(n=new Mm("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var qa=null,hl=null;function Ok(t){Cw(t,0)}function Xc(t){var e=No(t);if(BE(e))return t}function Mk(t,e){if(t==="change")return e}var vw=!1;if(mi){var ih;if(mi){var sh="oninput"in document;if(!sh){var my=document.createElement("div");my.setAttribute("oninput","return;"),sh=typeof my.oninput=="function"}ih=sh}else ih=!1;vw=ih&&(!document.documentMode||9<document.documentMode)}function py(){qa&&(qa.detachEvent("onpropertychange",_w),hl=qa=null)}function _w(t){if(t.propertyName==="value"&&Xc(hl)){var e=[];yw(e,hl,t,Nm(t)),JE(Ok,e)}}function Lk(t,e,n){t==="focusin"?(py(),qa=e,hl=n,qa.attachEvent("onpropertychange",_w)):t==="focusout"&&py()}function Vk(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xc(hl)}function Fk(t,e){if(t==="click")return Xc(e)}function zk(t,e){if(t==="input"||t==="change")return Xc(e)}function Uk(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Nr=typeof Object.is=="function"?Object.is:Uk;function fl(t,e){if(Nr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Gh.call(e,i)||!Nr(t[i],e[i]))return!1}return!0}function gy(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function yy(t,e){var n=gy(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=gy(n)}}function Ew(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Ew(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ww(){for(var t=window,e=rc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=rc(t.document)}return e}function Fm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Bk(t){var e=ww(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Ew(n.ownerDocument.documentElement,n)){if(r!==null&&Fm(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var i=n.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!t.extend&&s>r&&(i=r,r=s,s=i),i=yy(n,s);var o=yy(n,r);i&&o&&(t.rangeCount!==1||t.anchorNode!==i.node||t.anchorOffset!==i.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),t.removeAllRanges(),s>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var jk=mi&&"documentMode"in document&&11>=document.documentMode,bo=null,mf=null,Ka=null,pf=!1;function vy(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;pf||bo==null||bo!==rc(r)||(r=bo,"selectionStart"in r&&Fm(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ka&&fl(Ka,r)||(Ka=r,r=cc(mf,"onSelect"),0<r.length&&(e=new Mm("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=bo)))}function gu(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Co={animationend:gu("Animation","AnimationEnd"),animationiteration:gu("Animation","AnimationIteration"),animationstart:gu("Animation","AnimationStart"),transitionend:gu("Transition","TransitionEnd")},oh={},Tw={};mi&&(Tw=document.createElement("div").style,"AnimationEvent"in window||(delete Co.animationend.animation,delete Co.animationiteration.animation,delete Co.animationstart.animation),"TransitionEvent"in window||delete Co.transitionend.transition);function Yc(t){if(oh[t])return oh[t];if(!Co[t])return t;var e=Co[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Tw)return oh[t]=e[n];return t}var Iw=Yc("animationend"),Sw=Yc("animationiteration"),kw=Yc("animationstart"),Aw=Yc("transitionend"),bw=new Map,_y="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function gs(t,e){bw.set(t,e),ro(e,[t])}for(var ah=0;ah<_y.length;ah++){var lh=_y[ah],$k=lh.toLowerCase(),Hk=lh[0].toUpperCase()+lh.slice(1);gs($k,"on"+Hk)}gs(Iw,"onAnimationEnd");gs(Sw,"onAnimationIteration");gs(kw,"onAnimationStart");gs("dblclick","onDoubleClick");gs("focusin","onFocus");gs("focusout","onBlur");gs(Aw,"onTransitionEnd");Go("onMouseEnter",["mouseout","mouseover"]);Go("onMouseLeave",["mouseout","mouseover"]);Go("onPointerEnter",["pointerout","pointerover"]);Go("onPointerLeave",["pointerout","pointerover"]);ro("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ro("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ro("onBeforeInput",["compositionend","keypress","textInput","paste"]);ro("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ro("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ro("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var La="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wk=new Set("cancel close invalid load scroll toggle".split(" ").concat(La));function Ey(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,$S(r,e,void 0,t),t.currentTarget=null}function Cw(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],i=r.event;r=r.listeners;e:{var s=void 0;if(e)for(var o=r.length-1;0<=o;o--){var l=r[o],u=l.instance,d=l.currentTarget;if(l=l.listener,u!==s&&i.isPropagationStopped())break e;Ey(i,l,d),s=u}else for(o=0;o<r.length;o++){if(l=r[o],u=l.instance,d=l.currentTarget,l=l.listener,u!==s&&i.isPropagationStopped())break e;Ey(i,l,d),s=u}}}if(sc)throw t=cf,sc=!1,cf=null,t}function et(t,e){var n=e[Ef];n===void 0&&(n=e[Ef]=new Set);var r=t+"__bubble";n.has(r)||(Nw(e,t,2,!1),n.add(r))}function uh(t,e,n){var r=0;e&&(r|=4),Nw(n,t,r,e)}var yu="_reactListening"+Math.random().toString(36).slice(2);function ml(t){if(!t[yu]){t[yu]=!0,LE.forEach(function(n){n!=="selectionchange"&&(Wk.has(n)||uh(n,!1,t),uh(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[yu]||(e[yu]=!0,uh("selectionchange",!1,e))}}function Nw(t,e,n,r){switch(hw(e)){case 1:var i=sk;break;case 4:i=ok;break;default:i=xm}n=i.bind(null,e,n,t),i=void 0,!uf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function ch(t,e,n,r,i){var s=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;o=o.return}for(;l!==null;){if(o=xs(l),o===null)return;if(u=o.tag,u===5||u===6){r=s=o;continue e}l=l.parentNode}}r=r.return}JE(function(){var d=s,f=Nm(n),p=[];e:{var g=bw.get(t);if(g!==void 0){var T=Mm,N=t;switch(t){case"keypress":if(zu(n)===0)break e;case"keydown":case"keyup":T=wk;break;case"focusin":N="focus",T=rh;break;case"focusout":N="blur",T=rh;break;case"beforeblur":case"afterblur":T=rh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=ly;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=uk;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=Sk;break;case Iw:case Sw:case kw:T=hk;break;case Aw:T=Ak;break;case"scroll":T=ak;break;case"wheel":T=Ck;break;case"copy":case"cut":case"paste":T=mk;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=cy}var D=(e&4)!==0,F=!D&&t==="scroll",A=D?g!==null?g+"Capture":null:g;D=[];for(var _=d,b;_!==null;){b=_;var L=b.stateNode;if(b.tag===5&&L!==null&&(b=L,A!==null&&(L=ll(_,A),L!=null&&D.push(pl(_,L,b)))),F)break;_=_.return}0<D.length&&(g=new T(g,N,null,n,f),p.push({event:g,listeners:D}))}}if(!(e&7)){e:{if(g=t==="mouseover"||t==="pointerover",T=t==="mouseout"||t==="pointerout",g&&n!==af&&(N=n.relatedTarget||n.fromElement)&&(xs(N)||N[pi]))break e;if((T||g)&&(g=f.window===f?f:(g=f.ownerDocument)?g.defaultView||g.parentWindow:window,T?(N=n.relatedTarget||n.toElement,T=d,N=N?xs(N):null,N!==null&&(F=io(N),N!==F||N.tag!==5&&N.tag!==6)&&(N=null)):(T=null,N=d),T!==N)){if(D=ly,L="onMouseLeave",A="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(D=cy,L="onPointerLeave",A="onPointerEnter",_="pointer"),F=T==null?g:No(T),b=N==null?g:No(N),g=new D(L,_+"leave",T,n,f),g.target=F,g.relatedTarget=b,L=null,xs(f)===d&&(D=new D(A,_+"enter",N,n,f),D.target=b,D.relatedTarget=F,L=D),F=L,T&&N)t:{for(D=T,A=N,_=0,b=D;b;b=vo(b))_++;for(b=0,L=A;L;L=vo(L))b++;for(;0<_-b;)D=vo(D),_--;for(;0<b-_;)A=vo(A),b--;for(;_--;){if(D===A||A!==null&&D===A.alternate)break t;D=vo(D),A=vo(A)}D=null}else D=null;T!==null&&wy(p,g,T,D,!1),N!==null&&F!==null&&wy(p,F,N,D,!0)}}e:{if(g=d?No(d):window,T=g.nodeName&&g.nodeName.toLowerCase(),T==="select"||T==="input"&&g.type==="file")var V=Mk;else if(fy(g))if(vw)V=zk;else{V=Vk;var j=Lk}else(T=g.nodeName)&&T.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(V=Fk);if(V&&(V=V(t,d))){yw(p,V,n,f);break e}j&&j(t,g,d),t==="focusout"&&(j=g._wrapperState)&&j.controlled&&g.type==="number"&&tf(g,"number",g.value)}switch(j=d?No(d):window,t){case"focusin":(fy(j)||j.contentEditable==="true")&&(bo=j,mf=d,Ka=null);break;case"focusout":Ka=mf=bo=null;break;case"mousedown":pf=!0;break;case"contextmenu":case"mouseup":case"dragend":pf=!1,vy(p,n,f);break;case"selectionchange":if(jk)break;case"keydown":case"keyup":vy(p,n,f)}var E;if(Vm)e:{switch(t){case"compositionstart":var v="onCompositionStart";break e;case"compositionend":v="onCompositionEnd";break e;case"compositionupdate":v="onCompositionUpdate";break e}v=void 0}else Ao?pw(t,n)&&(v="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(v="onCompositionStart");v&&(mw&&n.locale!=="ko"&&(Ao||v!=="onCompositionStart"?v==="onCompositionEnd"&&Ao&&(E=fw()):(Wi=f,Om="value"in Wi?Wi.value:Wi.textContent,Ao=!0)),j=cc(d,v),0<j.length&&(v=new uy(v,t,null,n,f),p.push({event:v,listeners:j}),E?v.data=E:(E=gw(n),E!==null&&(v.data=E)))),(E=Rk?Pk(t,n):Dk(t,n))&&(d=cc(d,"onBeforeInput"),0<d.length&&(f=new uy("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:d}),f.data=E))}Cw(p,e)})}function pl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function cc(t,e){for(var n=e+"Capture",r=[];t!==null;){var i=t,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=ll(t,n),s!=null&&r.unshift(pl(t,s,i)),s=ll(t,e),s!=null&&r.push(pl(t,s,i))),t=t.return}return r}function vo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function wy(t,e,n,r,i){for(var s=e._reactName,o=[];n!==null&&n!==r;){var l=n,u=l.alternate,d=l.stateNode;if(u!==null&&u===r)break;l.tag===5&&d!==null&&(l=d,i?(u=ll(n,s),u!=null&&o.unshift(pl(n,u,l))):i||(u=ll(n,s),u!=null&&o.push(pl(n,u,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var qk=/\r\n?/g,Kk=/\u0000|\uFFFD/g;function Ty(t){return(typeof t=="string"?t:""+t).replace(qk,`
`).replace(Kk,"")}function vu(t,e,n){if(e=Ty(e),Ty(t)!==e&&n)throw Error(W(425))}function dc(){}var gf=null,yf=null;function vf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var _f=typeof setTimeout=="function"?setTimeout:void 0,Gk=typeof clearTimeout=="function"?clearTimeout:void 0,Iy=typeof Promise=="function"?Promise:void 0,Qk=typeof queueMicrotask=="function"?queueMicrotask:typeof Iy<"u"?function(t){return Iy.resolve(null).then(t).catch(Xk)}:_f;function Xk(t){setTimeout(function(){throw t})}function dh(t,e){var n=e,r=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){t.removeChild(i),dl(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);dl(e)}function Yi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Sy(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ca=Math.random().toString(36).slice(2),jr="__reactFiber$"+ca,gl="__reactProps$"+ca,pi="__reactContainer$"+ca,Ef="__reactEvents$"+ca,Yk="__reactListeners$"+ca,Jk="__reactHandles$"+ca;function xs(t){var e=t[jr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[pi]||n[jr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Sy(t);t!==null;){if(n=t[jr])return n;t=Sy(t)}return e}t=n,n=t.parentNode}return null}function Ul(t){return t=t[jr]||t[pi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function No(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(W(33))}function Jc(t){return t[gl]||null}var wf=[],Ro=-1;function ys(t){return{current:t}}function nt(t){0>Ro||(t.current=wf[Ro],wf[Ro]=null,Ro--)}function Ye(t,e){Ro++,wf[Ro]=t.current,t.current=e}var ls={},cn=ys(ls),Mn=ys(!1),$s=ls;function Qo(t,e){var n=t.type.contextTypes;if(!n)return ls;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in n)i[s]=e[s];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=i),i}function Ln(t){return t=t.childContextTypes,t!=null}function hc(){nt(Mn),nt(cn)}function ky(t,e,n){if(cn.current!==ls)throw Error(W(168));Ye(cn,e),Ye(Mn,n)}function Rw(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(W(108,LS(t)||"Unknown",i));return lt({},n,r)}function fc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ls,$s=cn.current,Ye(cn,t),Ye(Mn,Mn.current),!0}function Ay(t,e,n){var r=t.stateNode;if(!r)throw Error(W(169));n?(t=Rw(t,e,$s),r.__reactInternalMemoizedMergedChildContext=t,nt(Mn),nt(cn),Ye(cn,t)):nt(Mn),Ye(Mn,n)}var ai=null,Zc=!1,hh=!1;function Pw(t){ai===null?ai=[t]:ai.push(t)}function Zk(t){Zc=!0,Pw(t)}function vs(){if(!hh&&ai!==null){hh=!0;var t=0,e=je;try{var n=ai;for(je=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}ai=null,Zc=!1}catch(i){throw ai!==null&&(ai=ai.slice(t+1)),nw(Rm,vs),i}finally{je=e,hh=!1}}return null}var Po=[],Do=0,mc=null,pc=0,ir=[],sr=0,Hs=null,li=1,ui="";function Rs(t,e){Po[Do++]=pc,Po[Do++]=mc,mc=t,pc=e}function Dw(t,e,n){ir[sr++]=li,ir[sr++]=ui,ir[sr++]=Hs,Hs=t;var r=li;t=ui;var i=32-br(r)-1;r&=~(1<<i),n+=1;var s=32-br(e)+i;if(30<s){var o=i-i%5;s=(r&(1<<o)-1).toString(32),r>>=o,i-=o,li=1<<32-br(e)+i|n<<i|r,ui=s+t}else li=1<<s|n<<i|r,ui=t}function zm(t){t.return!==null&&(Rs(t,1),Dw(t,1,0))}function Um(t){for(;t===mc;)mc=Po[--Do],Po[Do]=null,pc=Po[--Do],Po[Do]=null;for(;t===Hs;)Hs=ir[--sr],ir[sr]=null,ui=ir[--sr],ir[sr]=null,li=ir[--sr],ir[sr]=null}var Xn=null,Kn=null,it=!1,kr=null;function xw(t,e){var n=ar(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function by(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Xn=t,Kn=Yi(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Xn=t,Kn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Hs!==null?{id:li,overflow:ui}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ar(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Xn=t,Kn=null,!0):!1;default:return!1}}function Tf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function If(t){if(it){var e=Kn;if(e){var n=e;if(!by(t,e)){if(Tf(t))throw Error(W(418));e=Yi(n.nextSibling);var r=Xn;e&&by(t,e)?xw(r,n):(t.flags=t.flags&-4097|2,it=!1,Xn=t)}}else{if(Tf(t))throw Error(W(418));t.flags=t.flags&-4097|2,it=!1,Xn=t}}}function Cy(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Xn=t}function _u(t){if(t!==Xn)return!1;if(!it)return Cy(t),it=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!vf(t.type,t.memoizedProps)),e&&(e=Kn)){if(Tf(t))throw Ow(),Error(W(418));for(;e;)xw(t,e),e=Yi(e.nextSibling)}if(Cy(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(W(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Kn=Yi(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Kn=null}}else Kn=Xn?Yi(t.stateNode.nextSibling):null;return!0}function Ow(){for(var t=Kn;t;)t=Yi(t.nextSibling)}function Xo(){Kn=Xn=null,it=!1}function Bm(t){kr===null?kr=[t]:kr.push(t)}var eA=Ti.ReactCurrentBatchConfig;function Ca(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(W(309));var r=n.stateNode}if(!r)throw Error(W(147,t));var i=r,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var l=i.refs;o===null?delete l[s]:l[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(W(284));if(!n._owner)throw Error(W(290,t))}return t}function Eu(t,e){throw t=Object.prototype.toString.call(e),Error(W(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Ny(t){var e=t._init;return e(t._payload)}function Mw(t){function e(A,_){if(t){var b=A.deletions;b===null?(A.deletions=[_],A.flags|=16):b.push(_)}}function n(A,_){if(!t)return null;for(;_!==null;)e(A,_),_=_.sibling;return null}function r(A,_){for(A=new Map;_!==null;)_.key!==null?A.set(_.key,_):A.set(_.index,_),_=_.sibling;return A}function i(A,_){return A=ts(A,_),A.index=0,A.sibling=null,A}function s(A,_,b){return A.index=b,t?(b=A.alternate,b!==null?(b=b.index,b<_?(A.flags|=2,_):b):(A.flags|=2,_)):(A.flags|=1048576,_)}function o(A){return t&&A.alternate===null&&(A.flags|=2),A}function l(A,_,b,L){return _===null||_.tag!==6?(_=_h(b,A.mode,L),_.return=A,_):(_=i(_,b),_.return=A,_)}function u(A,_,b,L){var V=b.type;return V===ko?f(A,_,b.props.children,L,b.key):_!==null&&(_.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Li&&Ny(V)===_.type)?(L=i(_,b.props),L.ref=Ca(A,_,b),L.return=A,L):(L=qu(b.type,b.key,b.props,null,A.mode,L),L.ref=Ca(A,_,b),L.return=A,L)}function d(A,_,b,L){return _===null||_.tag!==4||_.stateNode.containerInfo!==b.containerInfo||_.stateNode.implementation!==b.implementation?(_=Eh(b,A.mode,L),_.return=A,_):(_=i(_,b.children||[]),_.return=A,_)}function f(A,_,b,L,V){return _===null||_.tag!==7?(_=zs(b,A.mode,L,V),_.return=A,_):(_=i(_,b),_.return=A,_)}function p(A,_,b){if(typeof _=="string"&&_!==""||typeof _=="number")return _=_h(""+_,A.mode,b),_.return=A,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case uu:return b=qu(_.type,_.key,_.props,null,A.mode,b),b.ref=Ca(A,null,_),b.return=A,b;case So:return _=Eh(_,A.mode,b),_.return=A,_;case Li:var L=_._init;return p(A,L(_._payload),b)}if(Oa(_)||Ia(_))return _=zs(_,A.mode,b,null),_.return=A,_;Eu(A,_)}return null}function g(A,_,b,L){var V=_!==null?_.key:null;if(typeof b=="string"&&b!==""||typeof b=="number")return V!==null?null:l(A,_,""+b,L);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case uu:return b.key===V?u(A,_,b,L):null;case So:return b.key===V?d(A,_,b,L):null;case Li:return V=b._init,g(A,_,V(b._payload),L)}if(Oa(b)||Ia(b))return V!==null?null:f(A,_,b,L,null);Eu(A,b)}return null}function T(A,_,b,L,V){if(typeof L=="string"&&L!==""||typeof L=="number")return A=A.get(b)||null,l(_,A,""+L,V);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case uu:return A=A.get(L.key===null?b:L.key)||null,u(_,A,L,V);case So:return A=A.get(L.key===null?b:L.key)||null,d(_,A,L,V);case Li:var j=L._init;return T(A,_,b,j(L._payload),V)}if(Oa(L)||Ia(L))return A=A.get(b)||null,f(_,A,L,V,null);Eu(_,L)}return null}function N(A,_,b,L){for(var V=null,j=null,E=_,v=_=0,w=null;E!==null&&v<b.length;v++){E.index>v?(w=E,E=null):w=E.sibling;var I=g(A,E,b[v],L);if(I===null){E===null&&(E=w);break}t&&E&&I.alternate===null&&e(A,E),_=s(I,_,v),j===null?V=I:j.sibling=I,j=I,E=w}if(v===b.length)return n(A,E),it&&Rs(A,v),V;if(E===null){for(;v<b.length;v++)E=p(A,b[v],L),E!==null&&(_=s(E,_,v),j===null?V=E:j.sibling=E,j=E);return it&&Rs(A,v),V}for(E=r(A,E);v<b.length;v++)w=T(E,A,v,b[v],L),w!==null&&(t&&w.alternate!==null&&E.delete(w.key===null?v:w.key),_=s(w,_,v),j===null?V=w:j.sibling=w,j=w);return t&&E.forEach(function(C){return e(A,C)}),it&&Rs(A,v),V}function D(A,_,b,L){var V=Ia(b);if(typeof V!="function")throw Error(W(150));if(b=V.call(b),b==null)throw Error(W(151));for(var j=V=null,E=_,v=_=0,w=null,I=b.next();E!==null&&!I.done;v++,I=b.next()){E.index>v?(w=E,E=null):w=E.sibling;var C=g(A,E,I.value,L);if(C===null){E===null&&(E=w);break}t&&E&&C.alternate===null&&e(A,E),_=s(C,_,v),j===null?V=C:j.sibling=C,j=C,E=w}if(I.done)return n(A,E),it&&Rs(A,v),V;if(E===null){for(;!I.done;v++,I=b.next())I=p(A,I.value,L),I!==null&&(_=s(I,_,v),j===null?V=I:j.sibling=I,j=I);return it&&Rs(A,v),V}for(E=r(A,E);!I.done;v++,I=b.next())I=T(E,A,v,I.value,L),I!==null&&(t&&I.alternate!==null&&E.delete(I.key===null?v:I.key),_=s(I,_,v),j===null?V=I:j.sibling=I,j=I);return t&&E.forEach(function(P){return e(A,P)}),it&&Rs(A,v),V}function F(A,_,b,L){if(typeof b=="object"&&b!==null&&b.type===ko&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case uu:e:{for(var V=b.key,j=_;j!==null;){if(j.key===V){if(V=b.type,V===ko){if(j.tag===7){n(A,j.sibling),_=i(j,b.props.children),_.return=A,A=_;break e}}else if(j.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Li&&Ny(V)===j.type){n(A,j.sibling),_=i(j,b.props),_.ref=Ca(A,j,b),_.return=A,A=_;break e}n(A,j);break}else e(A,j);j=j.sibling}b.type===ko?(_=zs(b.props.children,A.mode,L,b.key),_.return=A,A=_):(L=qu(b.type,b.key,b.props,null,A.mode,L),L.ref=Ca(A,_,b),L.return=A,A=L)}return o(A);case So:e:{for(j=b.key;_!==null;){if(_.key===j)if(_.tag===4&&_.stateNode.containerInfo===b.containerInfo&&_.stateNode.implementation===b.implementation){n(A,_.sibling),_=i(_,b.children||[]),_.return=A,A=_;break e}else{n(A,_);break}else e(A,_);_=_.sibling}_=Eh(b,A.mode,L),_.return=A,A=_}return o(A);case Li:return j=b._init,F(A,_,j(b._payload),L)}if(Oa(b))return N(A,_,b,L);if(Ia(b))return D(A,_,b,L);Eu(A,b)}return typeof b=="string"&&b!==""||typeof b=="number"?(b=""+b,_!==null&&_.tag===6?(n(A,_.sibling),_=i(_,b),_.return=A,A=_):(n(A,_),_=_h(b,A.mode,L),_.return=A,A=_),o(A)):n(A,_)}return F}var Yo=Mw(!0),Lw=Mw(!1),gc=ys(null),yc=null,xo=null,jm=null;function $m(){jm=xo=yc=null}function Hm(t){var e=gc.current;nt(gc),t._currentValue=e}function Sf(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function Bo(t,e){yc=t,jm=xo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(xn=!0),t.firstContext=null)}function hr(t){var e=t._currentValue;if(jm!==t)if(t={context:t,memoizedValue:e,next:null},xo===null){if(yc===null)throw Error(W(308));xo=t,yc.dependencies={lanes:0,firstContext:t}}else xo=xo.next=t;return e}var Os=null;function Wm(t){Os===null?Os=[t]:Os.push(t)}function Vw(t,e,n,r){var i=e.interleaved;return i===null?(n.next=n,Wm(e)):(n.next=i.next,i.next=n),e.interleaved=n,gi(t,r)}function gi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Vi=!1;function qm(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Fw(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function hi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ji(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,xe&2){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,gi(t,n)}return i=r.interleaved,i===null?(e.next=e,Wm(r)):(e.next=i.next,i.next=e),r.interleaved=e,gi(t,n)}function Uu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,Pm(t,n)}}function Ry(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=e:s=s.next=e}else i=s=e;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function vc(t,e,n,r){var i=t.updateQueue;Vi=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var u=l,d=u.next;u.next=null,o===null?s=d:o.next=d,o=u;var f=t.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==o&&(l===null?f.firstBaseUpdate=d:l.next=d,f.lastBaseUpdate=u))}if(s!==null){var p=i.baseState;o=0,f=d=u=null,l=s;do{var g=l.lane,T=l.eventTime;if((r&g)===g){f!==null&&(f=f.next={eventTime:T,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var N=t,D=l;switch(g=e,T=n,D.tag){case 1:if(N=D.payload,typeof N=="function"){p=N.call(T,p,g);break e}p=N;break e;case 3:N.flags=N.flags&-65537|128;case 0:if(N=D.payload,g=typeof N=="function"?N.call(T,p,g):N,g==null)break e;p=lt({},p,g);break e;case 2:Vi=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,g=i.effects,g===null?i.effects=[l]:g.push(l))}else T={eventTime:T,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(d=f=T,u=p):f=f.next=T,o|=g;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;g=l,l=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(f===null&&(u=p),i.baseState=u,i.firstBaseUpdate=d,i.lastBaseUpdate=f,e=i.shared.interleaved,e!==null){i=e;do o|=i.lane,i=i.next;while(i!==e)}else s===null&&(i.shared.lanes=0);qs|=o,t.lanes=o,t.memoizedState=p}}function Py(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(W(191,i));i.call(r)}}}var Bl={},Wr=ys(Bl),yl=ys(Bl),vl=ys(Bl);function Ms(t){if(t===Bl)throw Error(W(174));return t}function Km(t,e){switch(Ye(vl,e),Ye(yl,t),Ye(Wr,Bl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:rf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=rf(e,t)}nt(Wr),Ye(Wr,e)}function Jo(){nt(Wr),nt(yl),nt(vl)}function zw(t){Ms(vl.current);var e=Ms(Wr.current),n=rf(e,t.type);e!==n&&(Ye(yl,t),Ye(Wr,n))}function Gm(t){yl.current===t&&(nt(Wr),nt(yl))}var ot=ys(0);function _c(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var fh=[];function Qm(){for(var t=0;t<fh.length;t++)fh[t]._workInProgressVersionPrimary=null;fh.length=0}var Bu=Ti.ReactCurrentDispatcher,mh=Ti.ReactCurrentBatchConfig,Ws=0,at=null,Pt=null,Vt=null,Ec=!1,Ga=!1,_l=0,tA=0;function nn(){throw Error(W(321))}function Xm(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Nr(t[n],e[n]))return!1;return!0}function Ym(t,e,n,r,i,s){if(Ws=s,at=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Bu.current=t===null||t.memoizedState===null?sA:oA,t=n(r,i),Ga){s=0;do{if(Ga=!1,_l=0,25<=s)throw Error(W(301));s+=1,Vt=Pt=null,e.updateQueue=null,Bu.current=aA,t=n(r,i)}while(Ga)}if(Bu.current=wc,e=Pt!==null&&Pt.next!==null,Ws=0,Vt=Pt=at=null,Ec=!1,e)throw Error(W(300));return t}function Jm(){var t=_l!==0;return _l=0,t}function Ur(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?at.memoizedState=Vt=t:Vt=Vt.next=t,Vt}function fr(){if(Pt===null){var t=at.alternate;t=t!==null?t.memoizedState:null}else t=Pt.next;var e=Vt===null?at.memoizedState:Vt.next;if(e!==null)Vt=e,Pt=t;else{if(t===null)throw Error(W(310));Pt=t,t={memoizedState:Pt.memoizedState,baseState:Pt.baseState,baseQueue:Pt.baseQueue,queue:Pt.queue,next:null},Vt===null?at.memoizedState=Vt=t:Vt=Vt.next=t}return Vt}function El(t,e){return typeof e=="function"?e(t):e}function ph(t){var e=fr(),n=e.queue;if(n===null)throw Error(W(311));n.lastRenderedReducer=t;var r=Pt,i=r.baseQueue,s=n.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}r.baseQueue=i=s,n.pending=null}if(i!==null){s=i.next,r=r.baseState;var l=o=null,u=null,d=s;do{var f=d.lane;if((Ws&f)===f)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var p={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(l=u=p,o=r):u=u.next=p,at.lanes|=f,qs|=f}d=d.next}while(d!==null&&d!==s);u===null?o=r:u.next=l,Nr(r,e.memoizedState)||(xn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=u,n.lastRenderedState=r}if(t=n.interleaved,t!==null){i=t;do s=i.lane,at.lanes|=s,qs|=s,i=i.next;while(i!==t)}else i===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function gh(t){var e=fr(),n=e.queue;if(n===null)throw Error(W(311));n.lastRenderedReducer=t;var r=n.dispatch,i=n.pending,s=e.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=t(s,o.action),o=o.next;while(o!==i);Nr(s,e.memoizedState)||(xn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,r]}function Uw(){}function Bw(t,e){var n=at,r=fr(),i=e(),s=!Nr(r.memoizedState,i);if(s&&(r.memoizedState=i,xn=!0),r=r.queue,Zm(Hw.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||Vt!==null&&Vt.memoizedState.tag&1){if(n.flags|=2048,wl(9,$w.bind(null,n,r,i,e),void 0,null),Ft===null)throw Error(W(349));Ws&30||jw(n,e,i)}return i}function jw(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=at.updateQueue,e===null?(e={lastEffect:null,stores:null},at.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function $w(t,e,n,r){e.value=n,e.getSnapshot=r,Ww(e)&&qw(t)}function Hw(t,e,n){return n(function(){Ww(e)&&qw(t)})}function Ww(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Nr(t,n)}catch{return!0}}function qw(t){var e=gi(t,1);e!==null&&Cr(e,t,1,-1)}function Dy(t){var e=Ur();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:El,lastRenderedState:t},e.queue=t,t=t.dispatch=iA.bind(null,at,t),[e.memoizedState,t]}function wl(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=at.updateQueue,e===null?(e={lastEffect:null,stores:null},at.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function Kw(){return fr().memoizedState}function ju(t,e,n,r){var i=Ur();at.flags|=t,i.memoizedState=wl(1|e,n,void 0,r===void 0?null:r)}function ed(t,e,n,r){var i=fr();r=r===void 0?null:r;var s=void 0;if(Pt!==null){var o=Pt.memoizedState;if(s=o.destroy,r!==null&&Xm(r,o.deps)){i.memoizedState=wl(e,n,s,r);return}}at.flags|=t,i.memoizedState=wl(1|e,n,s,r)}function xy(t,e){return ju(8390656,8,t,e)}function Zm(t,e){return ed(2048,8,t,e)}function Gw(t,e){return ed(4,2,t,e)}function Qw(t,e){return ed(4,4,t,e)}function Xw(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Yw(t,e,n){return n=n!=null?n.concat([t]):null,ed(4,4,Xw.bind(null,e,t),n)}function ep(){}function Jw(t,e){var n=fr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Xm(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function Zw(t,e){var n=fr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Xm(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function e0(t,e,n){return Ws&21?(Nr(n,e)||(n=sw(),at.lanes|=n,qs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,xn=!0),t.memoizedState=n)}function nA(t,e){var n=je;je=n!==0&&4>n?n:4,t(!0);var r=mh.transition;mh.transition={};try{t(!1),e()}finally{je=n,mh.transition=r}}function t0(){return fr().memoizedState}function rA(t,e,n){var r=es(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},n0(t))r0(e,n);else if(n=Vw(t,e,n,r),n!==null){var i=En();Cr(n,t,r,i),i0(n,e,r)}}function iA(t,e,n){var r=es(t),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(n0(t))r0(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,l=s(o,n);if(i.hasEagerState=!0,i.eagerState=l,Nr(l,o)){var u=e.interleaved;u===null?(i.next=i,Wm(e)):(i.next=u.next,u.next=i),e.interleaved=i;return}}catch{}finally{}n=Vw(t,e,i,r),n!==null&&(i=En(),Cr(n,t,r,i),i0(n,e,r))}}function n0(t){var e=t.alternate;return t===at||e!==null&&e===at}function r0(t,e){Ga=Ec=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function i0(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,Pm(t,n)}}var wc={readContext:hr,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useInsertionEffect:nn,useLayoutEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useMutableSource:nn,useSyncExternalStore:nn,useId:nn,unstable_isNewReconciler:!1},sA={readContext:hr,useCallback:function(t,e){return Ur().memoizedState=[t,e===void 0?null:e],t},useContext:hr,useEffect:xy,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ju(4194308,4,Xw.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ju(4194308,4,t,e)},useInsertionEffect:function(t,e){return ju(4,2,t,e)},useMemo:function(t,e){var n=Ur();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Ur();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=rA.bind(null,at,t),[r.memoizedState,t]},useRef:function(t){var e=Ur();return t={current:t},e.memoizedState=t},useState:Dy,useDebugValue:ep,useDeferredValue:function(t){return Ur().memoizedState=t},useTransition:function(){var t=Dy(!1),e=t[0];return t=nA.bind(null,t[1]),Ur().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=at,i=Ur();if(it){if(n===void 0)throw Error(W(407));n=n()}else{if(n=e(),Ft===null)throw Error(W(349));Ws&30||jw(r,e,n)}i.memoizedState=n;var s={value:n,getSnapshot:e};return i.queue=s,xy(Hw.bind(null,r,s,t),[t]),r.flags|=2048,wl(9,$w.bind(null,r,s,n,e),void 0,null),n},useId:function(){var t=Ur(),e=Ft.identifierPrefix;if(it){var n=ui,r=li;n=(r&~(1<<32-br(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=_l++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=tA++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},oA={readContext:hr,useCallback:Jw,useContext:hr,useEffect:Zm,useImperativeHandle:Yw,useInsertionEffect:Gw,useLayoutEffect:Qw,useMemo:Zw,useReducer:ph,useRef:Kw,useState:function(){return ph(El)},useDebugValue:ep,useDeferredValue:function(t){var e=fr();return e0(e,Pt.memoizedState,t)},useTransition:function(){var t=ph(El)[0],e=fr().memoizedState;return[t,e]},useMutableSource:Uw,useSyncExternalStore:Bw,useId:t0,unstable_isNewReconciler:!1},aA={readContext:hr,useCallback:Jw,useContext:hr,useEffect:Zm,useImperativeHandle:Yw,useInsertionEffect:Gw,useLayoutEffect:Qw,useMemo:Zw,useReducer:gh,useRef:Kw,useState:function(){return gh(El)},useDebugValue:ep,useDeferredValue:function(t){var e=fr();return Pt===null?e.memoizedState=t:e0(e,Pt.memoizedState,t)},useTransition:function(){var t=gh(El)[0],e=fr().memoizedState;return[t,e]},useMutableSource:Uw,useSyncExternalStore:Bw,useId:t0,unstable_isNewReconciler:!1};function Ir(t,e){if(t&&t.defaultProps){e=lt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function kf(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:lt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var td={isMounted:function(t){return(t=t._reactInternals)?io(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=En(),i=es(t),s=hi(r,i);s.payload=e,n!=null&&(s.callback=n),e=Ji(t,s,i),e!==null&&(Cr(e,t,i,r),Uu(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=En(),i=es(t),s=hi(r,i);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ji(t,s,i),e!==null&&(Cr(e,t,i,r),Uu(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=En(),r=es(t),i=hi(n,r);i.tag=2,e!=null&&(i.callback=e),e=Ji(t,i,r),e!==null&&(Cr(e,t,r,n),Uu(e,t,r))}};function Oy(t,e,n,r,i,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,s,o):e.prototype&&e.prototype.isPureReactComponent?!fl(n,r)||!fl(i,s):!0}function s0(t,e,n){var r=!1,i=ls,s=e.contextType;return typeof s=="object"&&s!==null?s=hr(s):(i=Ln(e)?$s:cn.current,r=e.contextTypes,s=(r=r!=null)?Qo(t,i):ls),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=td,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=s),e}function My(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&td.enqueueReplaceState(e,e.state,null)}function Af(t,e,n,r){var i=t.stateNode;i.props=n,i.state=t.memoizedState,i.refs={},qm(t);var s=e.contextType;typeof s=="object"&&s!==null?i.context=hr(s):(s=Ln(e)?$s:cn.current,i.context=Qo(t,s)),i.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(kf(t,e,s,n),i.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&td.enqueueReplaceState(i,i.state,null),vc(t,n,i,r),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308)}function Zo(t,e){try{var n="",r=e;do n+=MS(r),r=r.return;while(r);var i=n}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:i,digest:null}}function yh(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function bf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var lA=typeof WeakMap=="function"?WeakMap:Map;function o0(t,e,n){n=hi(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Ic||(Ic=!0,Vf=r),bf(t,e)},n}function a0(t,e,n){n=hi(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;n.payload=function(){return r(i)},n.callback=function(){bf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){bf(t,e),typeof r!="function"&&(Zi===null?Zi=new Set([this]):Zi.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Ly(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new lA;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(n)||(i.add(n),t=TA.bind(null,t,e,n),e.then(t,t))}function Vy(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Fy(t,e,n,r,i){return t.mode&1?(t.flags|=65536,t.lanes=i,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=hi(-1,1),e.tag=2,Ji(n,e,1))),n.lanes|=1),t)}var uA=Ti.ReactCurrentOwner,xn=!1;function _n(t,e,n,r){e.child=t===null?Lw(e,null,n,r):Yo(e,t.child,n,r)}function zy(t,e,n,r,i){n=n.render;var s=e.ref;return Bo(e,i),r=Ym(t,e,n,r,s,i),n=Jm(),t!==null&&!xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,yi(t,e,i)):(it&&n&&zm(e),e.flags|=1,_n(t,e,r,i),e.child)}function Uy(t,e,n,r,i){if(t===null){var s=n.type;return typeof s=="function"&&!lp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,l0(t,e,s,r,i)):(t=qu(n.type,null,r,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:fl,n(o,r)&&t.ref===e.ref)return yi(t,e,i)}return e.flags|=1,t=ts(s,r),t.ref=e.ref,t.return=e,e.child=t}function l0(t,e,n,r,i){if(t!==null){var s=t.memoizedProps;if(fl(s,r)&&t.ref===e.ref)if(xn=!1,e.pendingProps=r=s,(t.lanes&i)!==0)t.flags&131072&&(xn=!0);else return e.lanes=t.lanes,yi(t,e,i)}return Cf(t,e,n,r,i)}function u0(t,e,n){var r=e.pendingProps,i=r.children,s=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ye(Mo,Wn),Wn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ye(Mo,Wn),Wn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,Ye(Mo,Wn),Wn|=r}else s!==null?(r=s.baseLanes|n,e.memoizedState=null):r=n,Ye(Mo,Wn),Wn|=r;return _n(t,e,i,n),e.child}function c0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Cf(t,e,n,r,i){var s=Ln(n)?$s:cn.current;return s=Qo(e,s),Bo(e,i),n=Ym(t,e,n,r,s,i),r=Jm(),t!==null&&!xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,yi(t,e,i)):(it&&r&&zm(e),e.flags|=1,_n(t,e,n,i),e.child)}function By(t,e,n,r,i){if(Ln(n)){var s=!0;fc(e)}else s=!1;if(Bo(e,i),e.stateNode===null)$u(t,e),s0(e,n,r),Af(e,n,r,i),r=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var u=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=hr(d):(d=Ln(n)?$s:cn.current,d=Qo(e,d));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||u!==d)&&My(e,o,r,d),Vi=!1;var g=e.memoizedState;o.state=g,vc(e,r,o,i),u=e.memoizedState,l!==r||g!==u||Mn.current||Vi?(typeof f=="function"&&(kf(e,n,f,r),u=e.memoizedState),(l=Vi||Oy(e,n,l,r,g,u,d))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),o.props=r,o.state=u,o.context=d,r=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,Fw(t,e),l=e.memoizedProps,d=e.type===e.elementType?l:Ir(e.type,l),o.props=d,p=e.pendingProps,g=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=hr(u):(u=Ln(n)?$s:cn.current,u=Qo(e,u));var T=n.getDerivedStateFromProps;(f=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==p||g!==u)&&My(e,o,r,u),Vi=!1,g=e.memoizedState,o.state=g,vc(e,r,o,i);var N=e.memoizedState;l!==p||g!==N||Mn.current||Vi?(typeof T=="function"&&(kf(e,n,T,r),N=e.memoizedState),(d=Vi||Oy(e,n,d,r,g,N,u)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,N,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,N,u)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=N),o.props=r,o.state=N,o.context=u,r=d):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),r=!1)}return Nf(t,e,n,r,s,i)}function Nf(t,e,n,r,i,s){c0(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return i&&Ay(e,n,!1),yi(t,e,s);r=e.stateNode,uA.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Yo(e,t.child,null,s),e.child=Yo(e,null,l,s)):_n(t,e,l,s),e.memoizedState=r.state,i&&Ay(e,n,!0),e.child}function d0(t){var e=t.stateNode;e.pendingContext?ky(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ky(t,e.context,!1),Km(t,e.containerInfo)}function jy(t,e,n,r,i){return Xo(),Bm(i),e.flags|=256,_n(t,e,n,r),e.child}var Rf={dehydrated:null,treeContext:null,retryLane:0};function Pf(t){return{baseLanes:t,cachePool:null,transitions:null}}function h0(t,e,n){var r=e.pendingProps,i=ot.current,s=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(i&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(i|=1),Ye(ot,i&1),t===null)return If(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,s?(r=e.mode,s=e.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=id(o,r,0,null),t=zs(t,r,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Pf(n),e.memoizedState=Rf,t):tp(e,o));if(i=t.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return cA(t,e,o,r,l,i,n);if(s){s=r.fallback,o=e.mode,i=t.child,l=i.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=ts(i,u),r.subtreeFlags=i.subtreeFlags&14680064),l!==null?s=ts(l,s):(s=zs(s,o,n,null),s.flags|=2),s.return=e,r.return=e,r.sibling=s,e.child=r,r=s,s=e.child,o=t.child.memoizedState,o=o===null?Pf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Rf,r}return s=t.child,t=s.sibling,r=ts(s,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function tp(t,e){return e=id({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function wu(t,e,n,r){return r!==null&&Bm(r),Yo(e,t.child,null,n),t=tp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cA(t,e,n,r,i,s,o){if(n)return e.flags&256?(e.flags&=-257,r=yh(Error(W(422))),wu(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=r.fallback,i=e.mode,r=id({mode:"visible",children:r.children},i,0,null),s=zs(s,i,o,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,e.mode&1&&Yo(e,t.child,null,o),e.child.memoizedState=Pf(o),e.memoizedState=Rf,s);if(!(e.mode&1))return wu(t,e,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var l=r.dgst;return r=l,s=Error(W(419)),r=yh(s,r,void 0),wu(t,e,o,r)}if(l=(o&t.childLanes)!==0,xn||l){if(r=Ft,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,gi(t,i),Cr(r,t,i,-1))}return ap(),r=yh(Error(W(421))),wu(t,e,o,r)}return i.data==="$?"?(e.flags|=128,e.child=t.child,e=IA.bind(null,t),i._reactRetry=e,null):(t=s.treeContext,Kn=Yi(i.nextSibling),Xn=e,it=!0,kr=null,t!==null&&(ir[sr++]=li,ir[sr++]=ui,ir[sr++]=Hs,li=t.id,ui=t.overflow,Hs=e),e=tp(e,r.children),e.flags|=4096,e)}function $y(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Sf(t.return,e,n)}function vh(t,e,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=i)}function f0(t,e,n){var r=e.pendingProps,i=r.revealOrder,s=r.tail;if(_n(t,e,r.children,n),r=ot.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$y(t,n,e);else if(t.tag===19)$y(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Ye(ot,r),!(e.mode&1))e.memoizedState=null;else switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&_c(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),vh(e,!1,i,n,s);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&_c(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}vh(e,!0,n,null,s);break;case"together":vh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function $u(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function yi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),qs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(W(153));if(e.child!==null){for(t=e.child,n=ts(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ts(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function dA(t,e,n){switch(e.tag){case 3:d0(e),Xo();break;case 5:zw(e);break;case 1:Ln(e.type)&&fc(e);break;case 4:Km(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;Ye(gc,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Ye(ot,ot.current&1),e.flags|=128,null):n&e.child.childLanes?h0(t,e,n):(Ye(ot,ot.current&1),t=yi(t,e,n),t!==null?t.sibling:null);Ye(ot,ot.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return f0(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ye(ot,ot.current),r)break;return null;case 22:case 23:return e.lanes=0,u0(t,e,n)}return yi(t,e,n)}var m0,Df,p0,g0;m0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Df=function(){};p0=function(t,e,n,r){var i=t.memoizedProps;if(i!==r){t=e.stateNode,Ms(Wr.current);var s=null;switch(n){case"input":i=Zh(t,i),r=Zh(t,r),s=[];break;case"select":i=lt({},i,{value:void 0}),r=lt({},r,{value:void 0}),s=[];break;case"textarea":i=nf(t,i),r=nf(t,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=dc)}sf(n,r);var o;n=null;for(d in i)if(!r.hasOwnProperty(d)&&i.hasOwnProperty(d)&&i[d]!=null)if(d==="style"){var l=i[d];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(ol.hasOwnProperty(d)?s||(s=[]):(s=s||[]).push(d,null));for(d in r){var u=r[d];if(l=i!=null?i[d]:void 0,r.hasOwnProperty(d)&&u!==l&&(u!=null||l!=null))if(d==="style")if(l){for(o in l)!l.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&l[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(s||(s=[]),s.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(s=s||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(s=s||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(ol.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&et("scroll",t),s||l===u||(s=[])):(s=s||[]).push(d,u))}n&&(s=s||[]).push("style",n);var d=s;(e.updateQueue=d)&&(e.flags|=4)}};g0=function(t,e,n,r){n!==r&&(e.flags|=4)};function Na(t,e){if(!it)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function rn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function hA(t,e,n){var r=e.pendingProps;switch(Um(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(e),null;case 1:return Ln(e.type)&&hc(),rn(e),null;case 3:return r=e.stateNode,Jo(),nt(Mn),nt(cn),Qm(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(_u(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,kr!==null&&(Uf(kr),kr=null))),Df(t,e),rn(e),null;case 5:Gm(e);var i=Ms(vl.current);if(n=e.type,t!==null&&e.stateNode!=null)p0(t,e,n,r,i),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(W(166));return rn(e),null}if(t=Ms(Wr.current),_u(e)){r=e.stateNode,n=e.type;var s=e.memoizedProps;switch(r[jr]=e,r[gl]=s,t=(e.mode&1)!==0,n){case"dialog":et("cancel",r),et("close",r);break;case"iframe":case"object":case"embed":et("load",r);break;case"video":case"audio":for(i=0;i<La.length;i++)et(La[i],r);break;case"source":et("error",r);break;case"img":case"image":case"link":et("error",r),et("load",r);break;case"details":et("toggle",r);break;case"input":Jg(r,s),et("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},et("invalid",r);break;case"textarea":ey(r,s),et("invalid",r)}sf(n,s),i=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?r.textContent!==l&&(s.suppressHydrationWarning!==!0&&vu(r.textContent,l,t),i=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&vu(r.textContent,l,t),i=["children",""+l]):ol.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&et("scroll",r)}switch(n){case"input":cu(r),Zg(r,s,!0);break;case"textarea":cu(r),ty(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=dc)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=HE(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[jr]=e,t[gl]=r,m0(t,e,!1,!1),e.stateNode=t;e:{switch(o=of(n,r),n){case"dialog":et("cancel",t),et("close",t),i=r;break;case"iframe":case"object":case"embed":et("load",t),i=r;break;case"video":case"audio":for(i=0;i<La.length;i++)et(La[i],t);i=r;break;case"source":et("error",t),i=r;break;case"img":case"image":case"link":et("error",t),et("load",t),i=r;break;case"details":et("toggle",t),i=r;break;case"input":Jg(t,r),i=Zh(t,r),et("invalid",t);break;case"option":i=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},i=lt({},r,{value:void 0}),et("invalid",t);break;case"textarea":ey(t,r),i=nf(t,r),et("invalid",t);break;default:i=r}sf(n,i),l=i;for(s in l)if(l.hasOwnProperty(s)){var u=l[s];s==="style"?KE(t,u):s==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&WE(t,u)):s==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&al(t,u):typeof u=="number"&&al(t,""+u):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ol.hasOwnProperty(s)?u!=null&&s==="onScroll"&&et("scroll",t):u!=null&&km(t,s,u,o))}switch(n){case"input":cu(t),Zg(t,r,!1);break;case"textarea":cu(t),ty(t);break;case"option":r.value!=null&&t.setAttribute("value",""+as(r.value));break;case"select":t.multiple=!!r.multiple,s=r.value,s!=null?Vo(t,!!r.multiple,s,!1):r.defaultValue!=null&&Vo(t,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(t.onclick=dc)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return rn(e),null;case 6:if(t&&e.stateNode!=null)g0(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(W(166));if(n=Ms(vl.current),Ms(Wr.current),_u(e)){if(r=e.stateNode,n=e.memoizedProps,r[jr]=e,(s=r.nodeValue!==n)&&(t=Xn,t!==null))switch(t.tag){case 3:vu(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&vu(r.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[jr]=e,e.stateNode=r}return rn(e),null;case 13:if(nt(ot),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(it&&Kn!==null&&e.mode&1&&!(e.flags&128))Ow(),Xo(),e.flags|=98560,s=!1;else if(s=_u(e),r!==null&&r.dehydrated!==null){if(t===null){if(!s)throw Error(W(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(W(317));s[jr]=e}else Xo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;rn(e),s=!1}else kr!==null&&(Uf(kr),kr=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||ot.current&1?xt===0&&(xt=3):ap())),e.updateQueue!==null&&(e.flags|=4),rn(e),null);case 4:return Jo(),Df(t,e),t===null&&ml(e.stateNode.containerInfo),rn(e),null;case 10:return Hm(e.type._context),rn(e),null;case 17:return Ln(e.type)&&hc(),rn(e),null;case 19:if(nt(ot),s=e.memoizedState,s===null)return rn(e),null;if(r=(e.flags&128)!==0,o=s.rendering,o===null)if(r)Na(s,!1);else{if(xt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=_c(t),o!==null){for(e.flags|=128,Na(s,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)s=n,t=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ye(ot,ot.current&1|2),e.child}t=t.sibling}s.tail!==null&&Et()>ea&&(e.flags|=128,r=!0,Na(s,!1),e.lanes=4194304)}else{if(!r)if(t=_c(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Na(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!it)return rn(e),null}else 2*Et()-s.renderingStartTime>ea&&n!==1073741824&&(e.flags|=128,r=!0,Na(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Et(),e.sibling=null,n=ot.current,Ye(ot,r?n&1|2:n&1),e):(rn(e),null);case 22:case 23:return op(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Wn&1073741824&&(rn(e),e.subtreeFlags&6&&(e.flags|=8192)):rn(e),null;case 24:return null;case 25:return null}throw Error(W(156,e.tag))}function fA(t,e){switch(Um(e),e.tag){case 1:return Ln(e.type)&&hc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Jo(),nt(Mn),nt(cn),Qm(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Gm(e),null;case 13:if(nt(ot),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(W(340));Xo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return nt(ot),null;case 4:return Jo(),null;case 10:return Hm(e.type._context),null;case 22:case 23:return op(),null;case 24:return null;default:return null}}var Tu=!1,ln=!1,mA=typeof WeakSet=="function"?WeakSet:Set,ee=null;function Oo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){pt(t,e,r)}else n.current=null}function xf(t,e,n){try{n()}catch(r){pt(t,e,r)}}var Hy=!1;function pA(t,e){if(gf=lc,t=ww(),Fm(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,d=0,f=0,p=t,g=null;t:for(;;){for(var T;p!==n||i!==0&&p.nodeType!==3||(l=o+i),p!==s||r!==0&&p.nodeType!==3||(u=o+r),p.nodeType===3&&(o+=p.nodeValue.length),(T=p.firstChild)!==null;)g=p,p=T;for(;;){if(p===t)break t;if(g===n&&++d===i&&(l=o),g===s&&++f===r&&(u=o),(T=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=T}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(yf={focusedElem:t,selectionRange:n},lc=!1,ee=e;ee!==null;)if(e=ee,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ee=t;else for(;ee!==null;){e=ee;try{var N=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(N!==null){var D=N.memoizedProps,F=N.memoizedState,A=e.stateNode,_=A.getSnapshotBeforeUpdate(e.elementType===e.type?D:Ir(e.type,D),F);A.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var b=e.stateNode.containerInfo;b.nodeType===1?b.textContent="":b.nodeType===9&&b.documentElement&&b.removeChild(b.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(W(163))}}catch(L){pt(e,e.return,L)}if(t=e.sibling,t!==null){t.return=e.return,ee=t;break}ee=e.return}return N=Hy,Hy=!1,N}function Qa(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&t)===t){var s=i.destroy;i.destroy=void 0,s!==void 0&&xf(e,n,s)}i=i.next}while(i!==r)}}function nd(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Of(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function y0(t){var e=t.alternate;e!==null&&(t.alternate=null,y0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[jr],delete e[gl],delete e[Ef],delete e[Yk],delete e[Jk])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function v0(t){return t.tag===5||t.tag===3||t.tag===4}function Wy(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||v0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mf(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=dc));else if(r!==4&&(t=t.child,t!==null))for(Mf(t,e,n),t=t.sibling;t!==null;)Mf(t,e,n),t=t.sibling}function Lf(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(Lf(t,e,n),t=t.sibling;t!==null;)Lf(t,e,n),t=t.sibling}var $t=null,Sr=!1;function Ri(t,e,n){for(n=n.child;n!==null;)_0(t,e,n),n=n.sibling}function _0(t,e,n){if(Hr&&typeof Hr.onCommitFiberUnmount=="function")try{Hr.onCommitFiberUnmount(Gc,n)}catch{}switch(n.tag){case 5:ln||Oo(n,e);case 6:var r=$t,i=Sr;$t=null,Ri(t,e,n),$t=r,Sr=i,$t!==null&&(Sr?(t=$t,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):$t.removeChild(n.stateNode));break;case 18:$t!==null&&(Sr?(t=$t,n=n.stateNode,t.nodeType===8?dh(t.parentNode,n):t.nodeType===1&&dh(t,n),dl(t)):dh($t,n.stateNode));break;case 4:r=$t,i=Sr,$t=n.stateNode.containerInfo,Sr=!0,Ri(t,e,n),$t=r,Sr=i;break;case 0:case 11:case 14:case 15:if(!ln&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&xf(n,e,o),i=i.next}while(i!==r)}Ri(t,e,n);break;case 1:if(!ln&&(Oo(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){pt(n,e,l)}Ri(t,e,n);break;case 21:Ri(t,e,n);break;case 22:n.mode&1?(ln=(r=ln)||n.memoizedState!==null,Ri(t,e,n),ln=r):Ri(t,e,n);break;default:Ri(t,e,n)}}function qy(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new mA),e.forEach(function(r){var i=SA.bind(null,t,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Tr(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:$t=l.stateNode,Sr=!1;break e;case 3:$t=l.stateNode.containerInfo,Sr=!0;break e;case 4:$t=l.stateNode.containerInfo,Sr=!0;break e}l=l.return}if($t===null)throw Error(W(160));_0(s,o,i),$t=null,Sr=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(d){pt(i,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)E0(e,t),e=e.sibling}function E0(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Tr(e,t),zr(t),r&4){try{Qa(3,t,t.return),nd(3,t)}catch(D){pt(t,t.return,D)}try{Qa(5,t,t.return)}catch(D){pt(t,t.return,D)}}break;case 1:Tr(e,t),zr(t),r&512&&n!==null&&Oo(n,n.return);break;case 5:if(Tr(e,t),zr(t),r&512&&n!==null&&Oo(n,n.return),t.flags&32){var i=t.stateNode;try{al(i,"")}catch(D){pt(t,t.return,D)}}if(r&4&&(i=t.stateNode,i!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,l=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&jE(i,s),of(l,o);var d=of(l,s);for(o=0;o<u.length;o+=2){var f=u[o],p=u[o+1];f==="style"?KE(i,p):f==="dangerouslySetInnerHTML"?WE(i,p):f==="children"?al(i,p):km(i,f,p,d)}switch(l){case"input":ef(i,s);break;case"textarea":$E(i,s);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var T=s.value;T!=null?Vo(i,!!s.multiple,T,!1):g!==!!s.multiple&&(s.defaultValue!=null?Vo(i,!!s.multiple,s.defaultValue,!0):Vo(i,!!s.multiple,s.multiple?[]:"",!1))}i[gl]=s}catch(D){pt(t,t.return,D)}}break;case 6:if(Tr(e,t),zr(t),r&4){if(t.stateNode===null)throw Error(W(162));i=t.stateNode,s=t.memoizedProps;try{i.nodeValue=s}catch(D){pt(t,t.return,D)}}break;case 3:if(Tr(e,t),zr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{dl(e.containerInfo)}catch(D){pt(t,t.return,D)}break;case 4:Tr(e,t),zr(t);break;case 13:Tr(e,t),zr(t),i=t.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(ip=Et())),r&4&&qy(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(ln=(d=ln)||f,Tr(e,t),ln=d):Tr(e,t),zr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!f&&t.mode&1)for(ee=t,f=t.child;f!==null;){for(p=ee=f;ee!==null;){switch(g=ee,T=g.child,g.tag){case 0:case 11:case 14:case 15:Qa(4,g,g.return);break;case 1:Oo(g,g.return);var N=g.stateNode;if(typeof N.componentWillUnmount=="function"){r=g,n=g.return;try{e=r,N.props=e.memoizedProps,N.state=e.memoizedState,N.componentWillUnmount()}catch(D){pt(r,n,D)}}break;case 5:Oo(g,g.return);break;case 22:if(g.memoizedState!==null){Gy(p);continue}}T!==null?(T.return=g,ee=T):Gy(p)}f=f.sibling}e:for(f=null,p=t;;){if(p.tag===5){if(f===null){f=p;try{i=p.stateNode,d?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=p.stateNode,u=p.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=qE("display",o))}catch(D){pt(t,t.return,D)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=d?"":p.memoizedProps}catch(D){pt(t,t.return,D)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Tr(e,t),zr(t),r&4&&qy(t);break;case 21:break;default:Tr(e,t),zr(t)}}function zr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(v0(n)){var r=n;break e}n=n.return}throw Error(W(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(al(i,""),r.flags&=-33);var s=Wy(t);Lf(t,s,i);break;case 3:case 4:var o=r.stateNode.containerInfo,l=Wy(t);Mf(t,l,o);break;default:throw Error(W(161))}}catch(u){pt(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function gA(t,e,n){ee=t,w0(t)}function w0(t,e,n){for(var r=(t.mode&1)!==0;ee!==null;){var i=ee,s=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Tu;if(!o){var l=i.alternate,u=l!==null&&l.memoizedState!==null||ln;l=Tu;var d=ln;if(Tu=o,(ln=u)&&!d)for(ee=i;ee!==null;)o=ee,u=o.child,o.tag===22&&o.memoizedState!==null?Qy(i):u!==null?(u.return=o,ee=u):Qy(i);for(;s!==null;)ee=s,w0(s),s=s.sibling;ee=i,Tu=l,ln=d}Ky(t)}else i.subtreeFlags&8772&&s!==null?(s.return=i,ee=s):Ky(t)}}function Ky(t){for(;ee!==null;){var e=ee;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:ln||nd(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!ln)if(n===null)r.componentDidMount();else{var i=e.elementType===e.type?n.memoizedProps:Ir(e.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Py(e,s,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Py(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&dl(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(W(163))}ln||e.flags&512&&Of(e)}catch(g){pt(e,e.return,g)}}if(e===t){ee=null;break}if(n=e.sibling,n!==null){n.return=e.return,ee=n;break}ee=e.return}}function Gy(t){for(;ee!==null;){var e=ee;if(e===t){ee=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ee=n;break}ee=e.return}}function Qy(t){for(;ee!==null;){var e=ee;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{nd(4,e)}catch(u){pt(e,n,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(u){pt(e,i,u)}}var s=e.return;try{Of(e)}catch(u){pt(e,s,u)}break;case 5:var o=e.return;try{Of(e)}catch(u){pt(e,o,u)}}}catch(u){pt(e,e.return,u)}if(e===t){ee=null;break}var l=e.sibling;if(l!==null){l.return=e.return,ee=l;break}ee=e.return}}var yA=Math.ceil,Tc=Ti.ReactCurrentDispatcher,np=Ti.ReactCurrentOwner,lr=Ti.ReactCurrentBatchConfig,xe=0,Ft=null,bt=null,Kt=0,Wn=0,Mo=ys(0),xt=0,Tl=null,qs=0,rd=0,rp=0,Xa=null,Pn=null,ip=0,ea=1/0,si=null,Ic=!1,Vf=null,Zi=null,Iu=!1,qi=null,Sc=0,Ya=0,Ff=null,Hu=-1,Wu=0;function En(){return xe&6?Et():Hu!==-1?Hu:Hu=Et()}function es(t){return t.mode&1?xe&2&&Kt!==0?Kt&-Kt:eA.transition!==null?(Wu===0&&(Wu=sw()),Wu):(t=je,t!==0||(t=window.event,t=t===void 0?16:hw(t.type)),t):1}function Cr(t,e,n,r){if(50<Ya)throw Ya=0,Ff=null,Error(W(185));Fl(t,n,r),(!(xe&2)||t!==Ft)&&(t===Ft&&(!(xe&2)&&(rd|=n),xt===4&&zi(t,Kt)),Vn(t,r),n===1&&xe===0&&!(e.mode&1)&&(ea=Et()+500,Zc&&vs()))}function Vn(t,e){var n=t.callbackNode;ek(t,e);var r=ac(t,t===Ft?Kt:0);if(r===0)n!==null&&iy(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&iy(n),e===1)t.tag===0?Zk(Xy.bind(null,t)):Pw(Xy.bind(null,t)),Qk(function(){!(xe&6)&&vs()}),n=null;else{switch(ow(r)){case 1:n=Rm;break;case 4:n=rw;break;case 16:n=oc;break;case 536870912:n=iw;break;default:n=oc}n=N0(n,T0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function T0(t,e){if(Hu=-1,Wu=0,xe&6)throw Error(W(327));var n=t.callbackNode;if(jo()&&t.callbackNode!==n)return null;var r=ac(t,t===Ft?Kt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=kc(t,r);else{e=r;var i=xe;xe|=2;var s=S0();(Ft!==t||Kt!==e)&&(si=null,ea=Et()+500,Fs(t,e));do try{EA();break}catch(l){I0(t,l)}while(!0);$m(),Tc.current=s,xe=i,bt!==null?e=0:(Ft=null,Kt=0,e=xt)}if(e!==0){if(e===2&&(i=df(t),i!==0&&(r=i,e=zf(t,i))),e===1)throw n=Tl,Fs(t,0),zi(t,r),Vn(t,Et()),n;if(e===6)zi(t,r);else{if(i=t.current.alternate,!(r&30)&&!vA(i)&&(e=kc(t,r),e===2&&(s=df(t),s!==0&&(r=s,e=zf(t,s))),e===1))throw n=Tl,Fs(t,0),zi(t,r),Vn(t,Et()),n;switch(t.finishedWork=i,t.finishedLanes=r,e){case 0:case 1:throw Error(W(345));case 2:Ps(t,Pn,si);break;case 3:if(zi(t,r),(r&130023424)===r&&(e=ip+500-Et(),10<e)){if(ac(t,0)!==0)break;if(i=t.suspendedLanes,(i&r)!==r){En(),t.pingedLanes|=t.suspendedLanes&i;break}t.timeoutHandle=_f(Ps.bind(null,t,Pn,si),e);break}Ps(t,Pn,si);break;case 4:if(zi(t,r),(r&4194240)===r)break;for(e=t.eventTimes,i=-1;0<r;){var o=31-br(r);s=1<<o,o=e[o],o>i&&(i=o),r&=~s}if(r=i,r=Et()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*yA(r/1960))-r,10<r){t.timeoutHandle=_f(Ps.bind(null,t,Pn,si),r);break}Ps(t,Pn,si);break;case 5:Ps(t,Pn,si);break;default:throw Error(W(329))}}}return Vn(t,Et()),t.callbackNode===n?T0.bind(null,t):null}function zf(t,e){var n=Xa;return t.current.memoizedState.isDehydrated&&(Fs(t,e).flags|=256),t=kc(t,e),t!==2&&(e=Pn,Pn=n,e!==null&&Uf(e)),t}function Uf(t){Pn===null?Pn=t:Pn.push.apply(Pn,t)}function vA(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],s=i.getSnapshot;i=i.value;try{if(!Nr(s(),i))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zi(t,e){for(e&=~rp,e&=~rd,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-br(e),r=1<<n;t[n]=-1,e&=~r}}function Xy(t){if(xe&6)throw Error(W(327));jo();var e=ac(t,0);if(!(e&1))return Vn(t,Et()),null;var n=kc(t,e);if(t.tag!==0&&n===2){var r=df(t);r!==0&&(e=r,n=zf(t,r))}if(n===1)throw n=Tl,Fs(t,0),zi(t,e),Vn(t,Et()),n;if(n===6)throw Error(W(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ps(t,Pn,si),Vn(t,Et()),null}function sp(t,e){var n=xe;xe|=1;try{return t(e)}finally{xe=n,xe===0&&(ea=Et()+500,Zc&&vs())}}function Ks(t){qi!==null&&qi.tag===0&&!(xe&6)&&jo();var e=xe;xe|=1;var n=lr.transition,r=je;try{if(lr.transition=null,je=1,t)return t()}finally{je=r,lr.transition=n,xe=e,!(xe&6)&&vs()}}function op(){Wn=Mo.current,nt(Mo)}function Fs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Gk(n)),bt!==null)for(n=bt.return;n!==null;){var r=n;switch(Um(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&hc();break;case 3:Jo(),nt(Mn),nt(cn),Qm();break;case 5:Gm(r);break;case 4:Jo();break;case 13:nt(ot);break;case 19:nt(ot);break;case 10:Hm(r.type._context);break;case 22:case 23:op()}n=n.return}if(Ft=t,bt=t=ts(t.current,null),Kt=Wn=e,xt=0,Tl=null,rp=rd=qs=0,Pn=Xa=null,Os!==null){for(e=0;e<Os.length;e++)if(n=Os[e],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=i,r.next=o}n.pending=r}Os=null}return t}function I0(t,e){do{var n=bt;try{if($m(),Bu.current=wc,Ec){for(var r=at.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Ec=!1}if(Ws=0,Vt=Pt=at=null,Ga=!1,_l=0,np.current=null,n===null||n.return===null){xt=1,Tl=e,bt=null;break}e:{var s=t,o=n.return,l=n,u=e;if(e=Kt,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,f=l,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var g=f.alternate;g?(f.updateQueue=g.updateQueue,f.memoizedState=g.memoizedState,f.lanes=g.lanes):(f.updateQueue=null,f.memoizedState=null)}var T=Vy(o);if(T!==null){T.flags&=-257,Fy(T,o,l,s,e),T.mode&1&&Ly(s,d,e),e=T,u=d;var N=e.updateQueue;if(N===null){var D=new Set;D.add(u),e.updateQueue=D}else N.add(u);break e}else{if(!(e&1)){Ly(s,d,e),ap();break e}u=Error(W(426))}}else if(it&&l.mode&1){var F=Vy(o);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Fy(F,o,l,s,e),Bm(Zo(u,l));break e}}s=u=Zo(u,l),xt!==4&&(xt=2),Xa===null?Xa=[s]:Xa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var A=o0(s,u,e);Ry(s,A);break e;case 1:l=u;var _=s.type,b=s.stateNode;if(!(s.flags&128)&&(typeof _.getDerivedStateFromError=="function"||b!==null&&typeof b.componentDidCatch=="function"&&(Zi===null||!Zi.has(b)))){s.flags|=65536,e&=-e,s.lanes|=e;var L=a0(s,l,e);Ry(s,L);break e}}s=s.return}while(s!==null)}A0(n)}catch(V){e=V,bt===n&&n!==null&&(bt=n=n.return);continue}break}while(!0)}function S0(){var t=Tc.current;return Tc.current=wc,t===null?wc:t}function ap(){(xt===0||xt===3||xt===2)&&(xt=4),Ft===null||!(qs&268435455)&&!(rd&268435455)||zi(Ft,Kt)}function kc(t,e){var n=xe;xe|=2;var r=S0();(Ft!==t||Kt!==e)&&(si=null,Fs(t,e));do try{_A();break}catch(i){I0(t,i)}while(!0);if($m(),xe=n,Tc.current=r,bt!==null)throw Error(W(261));return Ft=null,Kt=0,xt}function _A(){for(;bt!==null;)k0(bt)}function EA(){for(;bt!==null&&!WS();)k0(bt)}function k0(t){var e=C0(t.alternate,t,Wn);t.memoizedProps=t.pendingProps,e===null?A0(t):bt=e,np.current=null}function A0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=fA(n,e),n!==null){n.flags&=32767,bt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{xt=6,bt=null;return}}else if(n=hA(n,e,Wn),n!==null){bt=n;return}if(e=e.sibling,e!==null){bt=e;return}bt=e=t}while(e!==null);xt===0&&(xt=5)}function Ps(t,e,n){var r=je,i=lr.transition;try{lr.transition=null,je=1,wA(t,e,n,r)}finally{lr.transition=i,je=r}return null}function wA(t,e,n,r){do jo();while(qi!==null);if(xe&6)throw Error(W(327));n=t.finishedWork;var i=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(W(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(tk(t,s),t===Ft&&(bt=Ft=null,Kt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Iu||(Iu=!0,N0(oc,function(){return jo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=lr.transition,lr.transition=null;var o=je;je=1;var l=xe;xe|=4,np.current=null,pA(t,n),E0(n,t),Bk(yf),lc=!!gf,yf=gf=null,t.current=n,gA(n),qS(),xe=l,je=o,lr.transition=s}else t.current=n;if(Iu&&(Iu=!1,qi=t,Sc=i),s=t.pendingLanes,s===0&&(Zi=null),QS(n.stateNode),Vn(t,Et()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)i=e[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(Ic)throw Ic=!1,t=Vf,Vf=null,t;return Sc&1&&t.tag!==0&&jo(),s=t.pendingLanes,s&1?t===Ff?Ya++:(Ya=0,Ff=t):Ya=0,vs(),null}function jo(){if(qi!==null){var t=ow(Sc),e=lr.transition,n=je;try{if(lr.transition=null,je=16>t?16:t,qi===null)var r=!1;else{if(t=qi,qi=null,Sc=0,xe&6)throw Error(W(331));var i=xe;for(xe|=4,ee=t.current;ee!==null;){var s=ee,o=s.child;if(ee.flags&16){var l=s.deletions;if(l!==null){for(var u=0;u<l.length;u++){var d=l[u];for(ee=d;ee!==null;){var f=ee;switch(f.tag){case 0:case 11:case 15:Qa(8,f,s)}var p=f.child;if(p!==null)p.return=f,ee=p;else for(;ee!==null;){f=ee;var g=f.sibling,T=f.return;if(y0(f),f===d){ee=null;break}if(g!==null){g.return=T,ee=g;break}ee=T}}}var N=s.alternate;if(N!==null){var D=N.child;if(D!==null){N.child=null;do{var F=D.sibling;D.sibling=null,D=F}while(D!==null)}}ee=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ee=o;else e:for(;ee!==null;){if(s=ee,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Qa(9,s,s.return)}var A=s.sibling;if(A!==null){A.return=s.return,ee=A;break e}ee=s.return}}var _=t.current;for(ee=_;ee!==null;){o=ee;var b=o.child;if(o.subtreeFlags&2064&&b!==null)b.return=o,ee=b;else e:for(o=_;ee!==null;){if(l=ee,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:nd(9,l)}}catch(V){pt(l,l.return,V)}if(l===o){ee=null;break e}var L=l.sibling;if(L!==null){L.return=l.return,ee=L;break e}ee=l.return}}if(xe=i,vs(),Hr&&typeof Hr.onPostCommitFiberRoot=="function")try{Hr.onPostCommitFiberRoot(Gc,t)}catch{}r=!0}return r}finally{je=n,lr.transition=e}}return!1}function Yy(t,e,n){e=Zo(n,e),e=o0(t,e,1),t=Ji(t,e,1),e=En(),t!==null&&(Fl(t,1,e),Vn(t,e))}function pt(t,e,n){if(t.tag===3)Yy(t,t,n);else for(;e!==null;){if(e.tag===3){Yy(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Zi===null||!Zi.has(r))){t=Zo(n,t),t=a0(e,t,1),e=Ji(e,t,1),t=En(),e!==null&&(Fl(e,1,t),Vn(e,t));break}}e=e.return}}function TA(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=En(),t.pingedLanes|=t.suspendedLanes&n,Ft===t&&(Kt&n)===n&&(xt===4||xt===3&&(Kt&130023424)===Kt&&500>Et()-ip?Fs(t,0):rp|=n),Vn(t,e)}function b0(t,e){e===0&&(t.mode&1?(e=fu,fu<<=1,!(fu&130023424)&&(fu=4194304)):e=1);var n=En();t=gi(t,e),t!==null&&(Fl(t,e,n),Vn(t,n))}function IA(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),b0(t,n)}function SA(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(W(314))}r!==null&&r.delete(e),b0(t,n)}var C0;C0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Mn.current)xn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return xn=!1,dA(t,e,n);xn=!!(t.flags&131072)}else xn=!1,it&&e.flags&1048576&&Dw(e,pc,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;$u(t,e),t=e.pendingProps;var i=Qo(e,cn.current);Bo(e,n),i=Ym(null,e,r,t,i,n);var s=Jm();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Ln(r)?(s=!0,fc(e)):s=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,qm(e),i.updater=td,e.stateNode=i,i._reactInternals=e,Af(e,r,t,n),e=Nf(null,e,r,!0,s,n)):(e.tag=0,it&&s&&zm(e),_n(null,e,i,n),e=e.child),e;case 16:r=e.elementType;e:{switch($u(t,e),t=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=AA(r),t=Ir(r,t),i){case 0:e=Cf(null,e,r,t,n);break e;case 1:e=By(null,e,r,t,n);break e;case 11:e=zy(null,e,r,t,n);break e;case 14:e=Uy(null,e,r,Ir(r.type,t),n);break e}throw Error(W(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Ir(r,i),Cf(t,e,r,i,n);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Ir(r,i),By(t,e,r,i,n);case 3:e:{if(d0(e),t===null)throw Error(W(387));r=e.pendingProps,s=e.memoizedState,i=s.element,Fw(t,e),vc(e,r,null,n);var o=e.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){i=Zo(Error(W(423)),e),e=jy(t,e,r,n,i);break e}else if(r!==i){i=Zo(Error(W(424)),e),e=jy(t,e,r,n,i);break e}else for(Kn=Yi(e.stateNode.containerInfo.firstChild),Xn=e,it=!0,kr=null,n=Lw(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Xo(),r===i){e=yi(t,e,n);break e}_n(t,e,r,n)}e=e.child}return e;case 5:return zw(e),t===null&&If(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,o=i.children,vf(r,i)?o=null:s!==null&&vf(r,s)&&(e.flags|=32),c0(t,e),_n(t,e,o,n),e.child;case 6:return t===null&&If(e),null;case 13:return h0(t,e,n);case 4:return Km(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Yo(e,null,r,n):_n(t,e,r,n),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Ir(r,i),zy(t,e,r,i,n);case 7:return _n(t,e,e.pendingProps,n),e.child;case 8:return _n(t,e,e.pendingProps.children,n),e.child;case 12:return _n(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,i=e.pendingProps,s=e.memoizedProps,o=i.value,Ye(gc,r._currentValue),r._currentValue=o,s!==null)if(Nr(s.value,o)){if(s.children===i.children&&!Mn.current){e=yi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var u=l.firstContext;u!==null;){if(u.context===r){if(s.tag===1){u=hi(-1,n&-n),u.tag=2;var d=s.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?u.next=u:(u.next=f.next,f.next=u),d.pending=u}}s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),Sf(s.return,n,e),l.lanes|=n;break}u=u.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(W(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Sf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}_n(t,e,i.children,n),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,Bo(e,n),i=hr(i),r=r(i),e.flags|=1,_n(t,e,r,n),e.child;case 14:return r=e.type,i=Ir(r,e.pendingProps),i=Ir(r.type,i),Uy(t,e,r,i,n);case 15:return l0(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Ir(r,i),$u(t,e),e.tag=1,Ln(r)?(t=!0,fc(e)):t=!1,Bo(e,n),s0(e,r,i),Af(e,r,i,n),Nf(null,e,r,!0,t,n);case 19:return f0(t,e,n);case 22:return u0(t,e,n)}throw Error(W(156,e.tag))};function N0(t,e){return nw(t,e)}function kA(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ar(t,e,n,r){return new kA(t,e,n,r)}function lp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function AA(t){if(typeof t=="function")return lp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===bm)return 11;if(t===Cm)return 14}return 2}function ts(t,e){var n=t.alternate;return n===null?(n=ar(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function qu(t,e,n,r,i,s){var o=2;if(r=t,typeof t=="function")lp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ko:return zs(n.children,i,s,e);case Am:o=8,i|=8;break;case Qh:return t=ar(12,n,e,i|2),t.elementType=Qh,t.lanes=s,t;case Xh:return t=ar(13,n,e,i),t.elementType=Xh,t.lanes=s,t;case Yh:return t=ar(19,n,e,i),t.elementType=Yh,t.lanes=s,t;case zE:return id(n,i,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case VE:o=10;break e;case FE:o=9;break e;case bm:o=11;break e;case Cm:o=14;break e;case Li:o=16,r=null;break e}throw Error(W(130,t==null?t:typeof t,""))}return e=ar(o,n,e,i),e.elementType=t,e.type=r,e.lanes=s,e}function zs(t,e,n,r){return t=ar(7,t,r,e),t.lanes=n,t}function id(t,e,n,r){return t=ar(22,t,r,e),t.elementType=zE,t.lanes=n,t.stateNode={isHidden:!1},t}function _h(t,e,n){return t=ar(6,t,null,e),t.lanes=n,t}function Eh(t,e,n){return e=ar(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function bA(t,e,n,r,i){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=eh(0),this.expirationTimes=eh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=eh(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function up(t,e,n,r,i,s,o,l,u){return t=new bA(t,e,n,l,u),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ar(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},qm(s),t}function CA(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:So,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function R0(t){if(!t)return ls;t=t._reactInternals;e:{if(io(t)!==t||t.tag!==1)throw Error(W(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Ln(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(W(171))}if(t.tag===1){var n=t.type;if(Ln(n))return Rw(t,n,e)}return e}function P0(t,e,n,r,i,s,o,l,u){return t=up(n,r,!0,t,i,s,o,l,u),t.context=R0(null),n=t.current,r=En(),i=es(n),s=hi(r,i),s.callback=e??null,Ji(n,s,i),t.current.lanes=i,Fl(t,i,r),Vn(t,r),t}function sd(t,e,n,r){var i=e.current,s=En(),o=es(i);return n=R0(n),e.context===null?e.context=n:e.pendingContext=n,e=hi(s,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Ji(i,e,o),t!==null&&(Cr(t,i,o,s),Uu(t,i,o)),o}function Ac(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Jy(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function cp(t,e){Jy(t,e),(t=t.alternate)&&Jy(t,e)}function NA(){return null}var D0=typeof reportError=="function"?reportError:function(t){console.error(t)};function dp(t){this._internalRoot=t}od.prototype.render=dp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(W(409));sd(t,e,null,null)};od.prototype.unmount=dp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ks(function(){sd(null,t,null,null)}),e[pi]=null}};function od(t){this._internalRoot=t}od.prototype.unstable_scheduleHydration=function(t){if(t){var e=uw();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Fi.length&&e!==0&&e<Fi[n].priority;n++);Fi.splice(n,0,t),n===0&&dw(t)}};function hp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ad(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Zy(){}function RA(t,e,n,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var d=Ac(o);s.call(d)}}var o=P0(e,r,t,0,null,!1,!1,"",Zy);return t._reactRootContainer=o,t[pi]=o.current,ml(t.nodeType===8?t.parentNode:t),Ks(),o}for(;i=t.lastChild;)t.removeChild(i);if(typeof r=="function"){var l=r;r=function(){var d=Ac(u);l.call(d)}}var u=up(t,0,!1,null,null,!1,!1,"",Zy);return t._reactRootContainer=u,t[pi]=u.current,ml(t.nodeType===8?t.parentNode:t),Ks(function(){sd(e,u,n,r)}),u}function ld(t,e,n,r,i){var s=n._reactRootContainer;if(s){var o=s;if(typeof i=="function"){var l=i;i=function(){var u=Ac(o);l.call(u)}}sd(e,o,t,i)}else o=RA(n,e,t,i,r);return Ac(o)}aw=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ma(e.pendingLanes);n!==0&&(Pm(e,n|1),Vn(e,Et()),!(xe&6)&&(ea=Et()+500,vs()))}break;case 13:Ks(function(){var r=gi(t,1);if(r!==null){var i=En();Cr(r,t,1,i)}}),cp(t,1)}};Dm=function(t){if(t.tag===13){var e=gi(t,134217728);if(e!==null){var n=En();Cr(e,t,134217728,n)}cp(t,134217728)}};lw=function(t){if(t.tag===13){var e=es(t),n=gi(t,e);if(n!==null){var r=En();Cr(n,t,e,r)}cp(t,e)}};uw=function(){return je};cw=function(t,e){var n=je;try{return je=t,e()}finally{je=n}};lf=function(t,e,n){switch(e){case"input":if(ef(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var i=Jc(r);if(!i)throw Error(W(90));BE(r),ef(r,i)}}}break;case"textarea":$E(t,n);break;case"select":e=n.value,e!=null&&Vo(t,!!n.multiple,e,!1)}};XE=sp;YE=Ks;var PA={usingClientEntryPoint:!1,Events:[Ul,No,Jc,GE,QE,sp]},Ra={findFiberByHostInstance:xs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},DA={bundleType:Ra.bundleType,version:Ra.version,rendererPackageName:Ra.rendererPackageName,rendererConfig:Ra.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ti.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ew(t),t===null?null:t.stateNode},findFiberByHostInstance:Ra.findFiberByHostInstance||NA,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Su=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Su.isDisabled&&Su.supportsFiber)try{Gc=Su.inject(DA),Hr=Su}catch{}}Jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=PA;Jn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!hp(e))throw Error(W(200));return CA(t,e,null,n)};Jn.createRoot=function(t,e){if(!hp(t))throw Error(W(299));var n=!1,r="",i=D0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=up(t,1,!1,null,null,n,!1,r,i),t[pi]=e.current,ml(t.nodeType===8?t.parentNode:t),new dp(e)};Jn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(W(188)):(t=Object.keys(t).join(","),Error(W(268,t)));return t=ew(e),t=t===null?null:t.stateNode,t};Jn.flushSync=function(t){return Ks(t)};Jn.hydrate=function(t,e,n){if(!ad(e))throw Error(W(200));return ld(null,t,e,!0,n)};Jn.hydrateRoot=function(t,e,n){if(!hp(t))throw Error(W(405));var r=n!=null&&n.hydratedSources||null,i=!1,s="",o=D0;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=P0(e,null,t,1,n??null,i,!1,s,o),t[pi]=e.current,ml(t),r)for(t=0;t<r.length;t++)n=r[t],i=n._getVersion,i=i(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,i]:e.mutableSourceEagerHydrationData.push(n,i);return new od(e)};Jn.render=function(t,e,n){if(!ad(e))throw Error(W(200));return ld(null,t,e,!1,n)};Jn.unmountComponentAtNode=function(t){if(!ad(t))throw Error(W(40));return t._reactRootContainer?(Ks(function(){ld(null,null,t,!1,function(){t._reactRootContainer=null,t[pi]=null})}),!0):!1};Jn.unstable_batchedUpdates=sp;Jn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!ad(n))throw Error(W(200));if(t==null||t._reactInternals===void 0)throw Error(W(38));return ld(t,e,n,!1,r)};Jn.version="18.3.1-next-f1338f8080-20240426";function x0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x0)}catch(t){console.error(t)}}x0(),xE.exports=Jn;var xA=xE.exports,ev=xA;Kh.createRoot=ev.createRoot,Kh.hydrateRoot=ev.hydrateRoot;const OA=()=>{};var tv={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O0=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},MA=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=t[n++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=t[n++],o=t[n++],l=t[n++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{const s=t[n++],o=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},M0={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){const s=t[i],o=i+1<t.length,l=o?t[i+1]:0,u=i+2<t.length,d=u?t[i+2]:0,f=s>>2,p=(s&3)<<4|l>>4;let g=(l&15)<<2|d>>6,T=d&63;u||(T=64,o||(g=64)),r.push(n[f],n[p],n[g],n[T])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(O0(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):MA(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){const s=n[t.charAt(i++)],l=i<t.length?n[t.charAt(i)]:0;++i;const d=i<t.length?n[t.charAt(i)]:64;++i;const p=i<t.length?n[t.charAt(i)]:64;if(++i,s==null||l==null||d==null||p==null)throw new LA;const g=s<<2|l>>4;if(r.push(g),d!==64){const T=l<<4&240|d>>2;if(r.push(T),p!==64){const N=d<<6&192|p;r.push(N)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class LA extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const VA=function(t){const e=O0(t);return M0.encodeByteArray(e,!0)},bc=function(t){return VA(t).replace(/\./g,"")},L0=function(t){try{return M0.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FA(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zA=()=>FA().__FIREBASE_DEFAULTS__,UA=()=>{if(typeof process>"u"||typeof tv>"u")return;const t=tv.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},BA=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&L0(t[1]);return e&&JSON.parse(e)},ud=()=>{try{return OA()||zA()||UA()||BA()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},V0=t=>{var e,n;return(n=(e=ud())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},fp=t=>{const e=V0(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},F0=()=>{var t;return(t=ud())===null||t===void 0?void 0:t.config},z0=t=>{var e;return(e=ud())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jA{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ii(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function cd(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U0(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",i=t.iat||0,s=t.sub||t.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},t);return[bc(JSON.stringify(n)),bc(JSON.stringify(o)),""].join(".")}const Ja={};function $A(){const t={prod:[],emulator:[]};for(const e of Object.keys(Ja))Ja[e]?t.emulator.push(e):t.prod.push(e);return t}function HA(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let nv=!1;function dd(t,e){if(typeof window>"u"||typeof document>"u"||!Ii(window.location.host)||Ja[t]===e||Ja[t]||nv)return;Ja[t]=e;function n(g){return`__firebase__banner__${g}`}const r="__firebase__banner",s=$A().prod.length>0;function o(){const g=document.getElementById(r);g&&g.remove()}function l(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function u(g,T){g.setAttribute("width","24"),g.setAttribute("id",T),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function d(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{nv=!0,o()},g}function f(g,T){g.setAttribute("id",T),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function p(){const g=HA(r),T=n("text"),N=document.getElementById(T)||document.createElement("span"),D=n("learnmore"),F=document.getElementById(D)||document.createElement("a"),A=n("preprendIcon"),_=document.getElementById(A)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const b=g.element;l(b),f(F,D);const L=d();u(_,A),b.append(_,N,F,L),document.body.appendChild(b)}s?(N.innerText="Preview backend disconnected.",_.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(_.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",T)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",p):p()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function WA(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(dn())}function qA(){var t;const e=(t=ud())===null||t===void 0?void 0:t.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function KA(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function B0(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function GA(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function QA(){const t=dn();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function XA(){return!qA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function mp(){try{return typeof indexedDB=="object"}catch{return!1}}function pp(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(n){e(n)}})}function j0(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YA="FirebaseError";class er extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=YA,Object.setPrototypeOf(this,er.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,_s.prototype.create)}}class _s{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?JA(s,r):"Error",l=`${this.serviceName}: ${o} (${i}).`;return new er(i,l,r)}}function JA(t,e){return t.replace(ZA,(n,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const ZA=/\{\$([^}]+)}/g;function eb(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Gs(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const i of n){if(!r.includes(i))return!1;const s=t[i],o=e[i];if(rv(s)&&rv(o)){if(!Gs(s,o))return!1}else if(s!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function rv(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jl(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Va(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Fa(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function tb(t,e){const n=new nb(t,e);return n.subscribe.bind(n)}class nb{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let i;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");rb(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:r},i.next===void 0&&(i.next=wh),i.error===void 0&&(i.error=wh),i.complete===void 0&&(i.complete=wh);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function rb(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function wh(){}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ib=1e3,sb=2,ob=4*60*60*1e3,ab=.5;function iv(t,e=ib,n=sb){const r=e*Math.pow(n,t),i=Math.round(ab*r*(Math.random()-.5)*2);return Math.min(ob,r+i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $e(t){return t&&t._delegate?t._delegate:t}class Tn{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ds="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lb{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new jA;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(cb(e))try{this.getOrInitializeService({instanceIdentifier:Ds})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Ds){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ds){return this.instances.has(e)}getOptions(e=Ds){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&o.resolve(i)}return i}onInit(e,n){var r;const i=this.normalizeInstanceIdentifier(n),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ub(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Ds){return this.component?this.component.multipleInstances?e:Ds:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ub(t){return t===Ds?void 0:t}function cb(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class db{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new lb(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ne;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ne||(Ne={}));const hb={debug:Ne.DEBUG,verbose:Ne.VERBOSE,info:Ne.INFO,warn:Ne.WARN,error:Ne.ERROR,silent:Ne.SILENT},fb=Ne.INFO,mb={[Ne.DEBUG]:"log",[Ne.VERBOSE]:"log",[Ne.INFO]:"info",[Ne.WARN]:"warn",[Ne.ERROR]:"error"},pb=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),i=mb[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class hd{constructor(e){this.name=e,this._logLevel=fb,this._logHandler=pb,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ne))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?hb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ne.DEBUG,...e),this._logHandler(this,Ne.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ne.VERBOSE,...e),this._logHandler(this,Ne.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ne.INFO,...e),this._logHandler(this,Ne.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ne.WARN,...e),this._logHandler(this,Ne.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ne.ERROR,...e),this._logHandler(this,Ne.ERROR,...e)}}const gb=(t,e)=>e.some(n=>t instanceof n);let sv,ov;function yb(){return sv||(sv=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function vb(){return ov||(ov=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const $0=new WeakMap,Bf=new WeakMap,H0=new WeakMap,Th=new WeakMap,gp=new WeakMap;function _b(t){const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("success",s),t.removeEventListener("error",o)},s=()=>{n(fi(t.result)),i()},o=()=>{r(t.error),i()};t.addEventListener("success",s),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&$0.set(n,t)}).catch(()=>{}),gp.set(e,t),e}function Eb(t){if(Bf.has(t))return;const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("complete",s),t.removeEventListener("error",o),t.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",s),t.addEventListener("error",o),t.addEventListener("abort",o)});Bf.set(t,e)}let jf={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Bf.get(t);if(e==="objectStoreNames")return t.objectStoreNames||H0.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return fi(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function wb(t){jf=t(jf)}function Tb(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Ih(this),e,...n);return H0.set(r,e.sort?e.sort():[e]),fi(r)}:vb().includes(t)?function(...e){return t.apply(Ih(this),e),fi($0.get(this))}:function(...e){return fi(t.apply(Ih(this),e))}}function Ib(t){return typeof t=="function"?Tb(t):(t instanceof IDBTransaction&&Eb(t),gb(t,yb())?new Proxy(t,jf):t)}function fi(t){if(t instanceof IDBRequest)return _b(t);if(Th.has(t))return Th.get(t);const e=Ib(t);return e!==t&&(Th.set(t,e),gp.set(e,t)),e}const Ih=t=>gp.get(t);function fd(t,e,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(t,e),l=fi(o);return r&&o.addEventListener("upgradeneeded",u=>{r(fi(o.result),u.oldVersion,u.newVersion,fi(o.transaction),u)}),n&&o.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),l.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}function Sh(t,{blocked:e}={}){const n=indexedDB.deleteDatabase(t);return e&&n.addEventListener("blocked",r=>e(r.oldVersion,r)),fi(n).then(()=>{})}const Sb=["get","getKey","getAll","getAllKeys","count"],kb=["put","add","delete","clear"],kh=new Map;function av(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(kh.get(e))return kh.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,i=kb.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Sb.includes(n)))return;const s=async function(o,...l){const u=this.transaction(o,i?"readwrite":"readonly");let d=u.store;return r&&(d=d.index(l.shift())),(await Promise.all([d[n](...l),i&&u.done]))[0]};return kh.set(e,s),s}wb(t=>({...t,get:(e,n,r)=>av(e,n)||t.get(e,n,r),has:(e,n)=>!!av(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ab{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(bb(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function bb(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const $f="@firebase/app",lv="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vi=new hd("@firebase/app"),Cb="@firebase/app-compat",Nb="@firebase/analytics-compat",Rb="@firebase/analytics",Pb="@firebase/app-check-compat",Db="@firebase/app-check",xb="@firebase/auth",Ob="@firebase/auth-compat",Mb="@firebase/database",Lb="@firebase/data-connect",Vb="@firebase/database-compat",Fb="@firebase/functions",zb="@firebase/functions-compat",Ub="@firebase/installations",Bb="@firebase/installations-compat",jb="@firebase/messaging",$b="@firebase/messaging-compat",Hb="@firebase/performance",Wb="@firebase/performance-compat",qb="@firebase/remote-config",Kb="@firebase/remote-config-compat",Gb="@firebase/storage",Qb="@firebase/storage-compat",Xb="@firebase/firestore",Yb="@firebase/ai",Jb="@firebase/firestore-compat",Zb="firebase",eC="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hf="[DEFAULT]",tC={[$f]:"fire-core",[Cb]:"fire-core-compat",[Rb]:"fire-analytics",[Nb]:"fire-analytics-compat",[Db]:"fire-app-check",[Pb]:"fire-app-check-compat",[xb]:"fire-auth",[Ob]:"fire-auth-compat",[Mb]:"fire-rtdb",[Lb]:"fire-data-connect",[Vb]:"fire-rtdb-compat",[Fb]:"fire-fn",[zb]:"fire-fn-compat",[Ub]:"fire-iid",[Bb]:"fire-iid-compat",[jb]:"fire-fcm",[$b]:"fire-fcm-compat",[Hb]:"fire-perf",[Wb]:"fire-perf-compat",[qb]:"fire-rc",[Kb]:"fire-rc-compat",[Gb]:"fire-gcs",[Qb]:"fire-gcs-compat",[Xb]:"fire-fst",[Jb]:"fire-fst-compat",[Yb]:"fire-vertex","fire-js":"fire-js",[Zb]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cc=new Map,nC=new Map,Wf=new Map;function uv(t,e){try{t.container.addComponent(e)}catch(n){vi.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function zn(t){const e=t.name;if(Wf.has(e))return vi.debug(`There were multiple attempts to register component ${e}.`),!1;Wf.set(e,t);for(const n of Cc.values())uv(n,t);for(const n of nC.values())uv(n,t);return!0}function Es(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function qn(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rC={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ns=new _s("app","Firebase",rC);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iC{constructor(e,n,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Tn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ns.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const so=eC;function W0(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Hf,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw ns.create("bad-app-name",{appName:String(i)});if(n||(n=F0()),!n)throw ns.create("no-options");const s=Cc.get(i);if(s){if(Gs(n,s.options)&&Gs(r,s.config))return s;throw ns.create("duplicate-app",{appName:i})}const o=new db(i);for(const u of Wf.values())o.addComponent(u);const l=new iC(n,r,o);return Cc.set(i,l),l}function $l(t=Hf){const e=Cc.get(t);if(!e&&t===Hf&&F0())return W0();if(!e)throw ns.create("no-app",{appName:t});return e}function zt(t,e,n){var r;let i=(r=tC[t])!==null&&r!==void 0?r:t;n&&(i+=`-${n}`);const s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){const l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),vi.warn(l.join(" "));return}zn(new Tn(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sC="firebase-heartbeat-database",oC=1,Il="firebase-heartbeat-store";let Ah=null;function q0(){return Ah||(Ah=fd(sC,oC,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Il)}catch(n){console.warn(n)}}}}).catch(t=>{throw ns.create("idb-open",{originalErrorMessage:t.message})})),Ah}async function aC(t){try{const n=(await q0()).transaction(Il),r=await n.objectStore(Il).get(K0(t));return await n.done,r}catch(e){if(e instanceof er)vi.warn(e.message);else{const n=ns.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});vi.warn(n.message)}}}async function cv(t,e){try{const r=(await q0()).transaction(Il,"readwrite");await r.objectStore(Il).put(e,K0(t)),await r.done}catch(n){if(n instanceof er)vi.warn(n.message);else{const r=ns.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});vi.warn(r.message)}}}function K0(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lC=1024,uC=30;class cC{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new hC(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=dv();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>uC){const o=fC(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){vi.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=dv(),{heartbeatsToSend:r,unsentEntries:i}=dC(this._heartbeatsCache.heartbeats),s=bc(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return vi.warn(n),""}}}function dv(){return new Date().toISOString().substring(0,10)}function dC(t,e=lC){const n=[];let r=t.slice();for(const i of t){const s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),hv(n)>e){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),hv(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class hC{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return mp()?pp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await aC(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return cv(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return cv(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function hv(t){return bc(JSON.stringify({version:2,heartbeats:t})).length}function fC(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mC(t){zn(new Tn("platform-logger",e=>new Ab(e),"PRIVATE")),zn(new Tn("heartbeat",e=>new cC(e),"PRIVATE")),zt($f,lv,t),zt($f,lv,"esm2017"),zt("fire-js","")}mC("");function yp(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(t);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(t,r[i])&&(n[r[i]]=t[r[i]]);return n}function G0(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const pC=G0,Q0=new _s("auth","Firebase",G0());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nc=new hd("@firebase/auth");function gC(t,...e){Nc.logLevel<=Ne.WARN&&Nc.warn(`Auth (${so}): ${t}`,...e)}function Ku(t,...e){Nc.logLevel<=Ne.ERROR&&Nc.error(`Auth (${so}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rr(t,...e){throw vp(t,...e)}function qr(t,...e){return vp(t,...e)}function X0(t,e,n){const r=Object.assign(Object.assign({},pC()),{[e]:n});return new _s("auth","Firebase",r).create(e,{appName:t.name})}function rs(t){return X0(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function vp(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return Q0.create(t,...e)}function fe(t,e,...n){if(!t)throw vp(e,...n)}function ci(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Ku(e),new Error(e)}function _i(t,e){t||ci(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qf(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function yC(){return fv()==="http:"||fv()==="https:"}function fv(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(yC()||B0()||"connection"in navigator)?navigator.onLine:!0}function _C(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hl{constructor(e,n){this.shortDelay=e,this.longDelay=n,_i(n>e,"Short delay should be less than long delay!"),this.isMobile=WA()||GA()}get(){return vC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _p(t,e){_i(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Y0{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ci("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ci("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ci("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const EC={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wC=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],TC=new Hl(3e4,6e4);function oo(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function ws(t,e,n,r,i={}){return J0(t,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});const l=jl(Object.assign({key:t.config.apiKey},o)).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);const d=Object.assign({method:e,headers:u},s);return KA()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&Ii(t.emulatorConfig.host)&&(d.credentials="include"),Y0.fetch()(await Z0(t,t.config.apiHost,n,l),d)})}async function J0(t,e,n){t._canInitEmulator=!1;const r=Object.assign(Object.assign({},EC),e);try{const i=new SC(t),s=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await s.json();if("needConfirmation"in o)throw ku(t,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{const l=s.ok?o.errorMessage:o.error.message,[u,d]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw ku(t,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw ku(t,"email-already-in-use",o);if(u==="USER_DISABLED")throw ku(t,"user-disabled",o);const f=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw X0(t,f,d);Rr(t,f)}}catch(i){if(i instanceof er)throw i;Rr(t,"network-request-failed",{message:String(i)})}}async function md(t,e,n,r,i={}){const s=await ws(t,e,n,r,i);return"mfaPendingCredential"in s&&Rr(t,"multi-factor-auth-required",{_serverResponse:s}),s}async function Z0(t,e,n,r){const i=`${e}${n}?${r}`,s=t,o=s.config.emulator?_p(t.config,i):`${t.config.apiScheme}://${i}`;return wC.includes(n)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function IC(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class SC{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(qr(this.auth,"network-request-failed")),TC.get())})}}function ku(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=qr(t,e,r);return i.customData._tokenResponse=n,i}function mv(t){return t!==void 0&&t.enterprise!==void 0}class kC{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return IC(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function AC(t,e){return ws(t,"GET","/v2/recaptchaConfig",oo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bC(t,e){return ws(t,"POST","/v1/accounts:delete",e)}async function Rc(t,e){return ws(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Za(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function CC(t,e=!1){const n=$e(t),r=await n.getIdToken(e),i=Ep(r);fe(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:Za(bh(i.auth_time)),issuedAtTime:Za(bh(i.iat)),expirationTime:Za(bh(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function bh(t){return Number(t)*1e3}function Ep(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Ku("JWT malformed, contained fewer than 3 sections"),null;try{const i=L0(n);return i?JSON.parse(i):(Ku("Failed to decode base64 JWT payload"),null)}catch(i){return Ku("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function pv(t){const e=Ep(t);return fe(e,"internal-error"),fe(typeof e.exp<"u","internal-error"),fe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sl(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof er&&NC(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function NC({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RC{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kf{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Za(this.lastLoginAt),this.creationTime=Za(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Pc(t){var e;const n=t.auth,r=await t.getIdToken(),i=await Sl(t,Rc(n,{idToken:r}));fe(i==null?void 0:i.users.length,n,"internal-error");const s=i.users[0];t._notifyReloadListener(s);const o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?eT(s.providerUserInfo):[],l=DC(t.providerData,o),u=t.isAnonymous,d=!(t.email&&s.passwordHash)&&!(l!=null&&l.length),f=u?d:!1,p={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new Kf(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(t,p)}async function PC(t){const e=$e(t);await Pc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function DC(t,e){return[...t.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function eT(t){return t.map(e=>{var{providerId:n}=e,r=yp(e,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xC(t,e){const n=await J0(t,{},async()=>{const r=jl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=t.config,o=await Z0(t,i,"/v1/token",`key=${s}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:r};return t.emulatorConfig&&Ii(t.emulatorConfig.host)&&(u.credentials="include"),Y0.fetch()(o,u)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function OC(t,e){return ws(t,"POST","/v2/accounts:revokeToken",oo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $o{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){fe(e.idToken,"internal-error"),fe(typeof e.idToken<"u","internal-error"),fe(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):pv(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){fe(e.length!==0,"internal-error");const n=pv(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(fe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:i,expiresIn:s}=await xC(e,n);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:i,expirationTime:s}=n,o=new $o;return r&&(fe(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(fe(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(fe(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new $o,this.toJSON())}_performRefresh(){return ci("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pi(t,e){fe(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Ar{constructor(e){var{uid:n,auth:r,stsTokenManager:i}=e,s=yp(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new RC(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Kf(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Sl(this,this.stsTokenManager.getToken(this.auth,e));return fe(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return CC(this,e)}reload(){return PC(this)}_assign(e){this!==e&&(fe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Ar(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){fe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Pc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(qn(this.auth.app))return Promise.reject(rs(this.auth));const e=await this.getIdToken();return await Sl(this,bC(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var r,i,s,o,l,u,d,f;const p=(r=n.displayName)!==null&&r!==void 0?r:void 0,g=(i=n.email)!==null&&i!==void 0?i:void 0,T=(s=n.phoneNumber)!==null&&s!==void 0?s:void 0,N=(o=n.photoURL)!==null&&o!==void 0?o:void 0,D=(l=n.tenantId)!==null&&l!==void 0?l:void 0,F=(u=n._redirectEventId)!==null&&u!==void 0?u:void 0,A=(d=n.createdAt)!==null&&d!==void 0?d:void 0,_=(f=n.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:b,emailVerified:L,isAnonymous:V,providerData:j,stsTokenManager:E}=n;fe(b&&E,e,"internal-error");const v=$o.fromJSON(this.name,E);fe(typeof b=="string",e,"internal-error"),Pi(p,e.name),Pi(g,e.name),fe(typeof L=="boolean",e,"internal-error"),fe(typeof V=="boolean",e,"internal-error"),Pi(T,e.name),Pi(N,e.name),Pi(D,e.name),Pi(F,e.name),Pi(A,e.name),Pi(_,e.name);const w=new Ar({uid:b,auth:e,email:g,emailVerified:L,displayName:p,isAnonymous:V,photoURL:N,phoneNumber:T,tenantId:D,stsTokenManager:v,createdAt:A,lastLoginAt:_});return j&&Array.isArray(j)&&(w.providerData=j.map(I=>Object.assign({},I))),F&&(w._redirectEventId=F),w}static async _fromIdTokenResponse(e,n,r=!1){const i=new $o;i.updateFromServerResponse(n);const s=new Ar({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Pc(s),s}static async _fromGetAccountInfoResponse(e,n,r){const i=n.users[0];fe(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?eT(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),l=new $o;l.updateFromIdToken(r);const u=new Ar({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Kf(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,d),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gv=new Map;function di(t){_i(t instanceof Function,"Expected a class definition");let e=gv.get(t);return e?(_i(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,gv.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tT{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}tT.type="NONE";const yv=tT;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gu(t,e,n){return`firebase:${t}:${e}:${n}`}class Ho{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=Gu(this.userKey,i.apiKey,s),this.fullPersistenceKey=Gu("persistence",i.apiKey,s),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Rc(this.auth,{idToken:e}).catch(()=>{});return n?Ar._fromGetAccountInfoResponse(this.auth,n,e):null}return Ar._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Ho(di(yv),e,r);const i=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let s=i[0]||di(yv);const o=Gu(r,e.config.apiKey,e.name);let l=null;for(const d of n)try{const f=await d._get(o);if(f){let p;if(typeof f=="string"){const g=await Rc(e,{idToken:f}).catch(()=>{});if(!g)break;p=await Ar._fromGetAccountInfoResponse(e,g,f)}else p=Ar._fromJSON(e,f);d!==s&&(l=p),s=d;break}}catch{}const u=i.filter(d=>d._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new Ho(s,e,r):(s=u[0],l&&await s._set(o,l.toJSON()),await Promise.all(n.map(async d=>{if(d!==s)try{await d._remove(o)}catch{}})),new Ho(s,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vv(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(sT(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(nT(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(aT(e))return"Blackberry";if(lT(e))return"Webos";if(rT(e))return"Safari";if((e.includes("chrome/")||iT(e))&&!e.includes("edge/"))return"Chrome";if(oT(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function nT(t=dn()){return/firefox\//i.test(t)}function rT(t=dn()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function iT(t=dn()){return/crios\//i.test(t)}function sT(t=dn()){return/iemobile/i.test(t)}function oT(t=dn()){return/android/i.test(t)}function aT(t=dn()){return/blackberry/i.test(t)}function lT(t=dn()){return/webos/i.test(t)}function wp(t=dn()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function MC(t=dn()){var e;return wp(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function LC(){return QA()&&document.documentMode===10}function uT(t=dn()){return wp(t)||oT(t)||lT(t)||aT(t)||/windows phone/i.test(t)||sT(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cT(t,e=[]){let n;switch(t){case"Browser":n=vv(dn());break;case"Worker":n=`${vv(dn())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${so}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VC{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=s=>new Promise((o,l)=>{try{const u=e(s);o(u)}catch(u){l(u)}});r.onAbort=n,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function FC(t,e={}){return ws(t,"GET","/v2/passwordPolicy",oo(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zC=6;class UC{constructor(e){var n,r,i,s;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:zC,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,r,i,s,o,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(n=u.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BC{constructor(e,n,r,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new _v(this),this.idTokenSubscription=new _v(this),this.beforeStateQueue=new VC(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Q0,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=di(n)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await Ho.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Rc(this,{idToken:e}),r=await Ar._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(qn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,l=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return fe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Pc(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=_C()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(qn(this.app))return Promise.reject(rs(this));const n=e?$e(e):null;return n&&fe(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&fe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return qn(this.app)?Promise.reject(rs(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return qn(this.app)?Promise.reject(rs(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(di(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await FC(this),n=new UC(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new _s("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await OC(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&di(e)||this._popupRedirectResolver;fe(n,this,"argument-error"),this.redirectPersistenceManager=await Ho.create(this,[di(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,i){if(this._deleted)return()=>{};const s=typeof n=="function"?n:n.next.bind(n);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(fe(l,this,"internal-error"),l.then(()=>{o||s(this.currentUser)}),typeof n=="function"){const u=e.addObserver(n,r,i);return()=>{o=!0,u()}}else{const u=e.addObserver(n);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return fe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cT(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;if(qn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&gC(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function da(t){return $e(t)}class _v{constructor(e){this.auth=e,this.observer=null,this.addObserver=tb(n=>this.observer=n)}get next(){return fe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pd={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function jC(t){pd=t}function dT(t){return pd.loadJS(t)}function $C(){return pd.recaptchaEnterpriseScript}function HC(){return pd.gapiScript}function WC(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class qC{constructor(){this.enterprise=new KC}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class KC{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const GC="recaptcha-enterprise",hT="NO_RECAPTCHA";class QC{constructor(e){this.type=GC,this.auth=da(e)}async verify(e="verify",n=!1){async function r(s){if(!n){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,l)=>{AC(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new kC(u);return s.tenantId==null?s._agentRecaptchaConfig=d:s._tenantRecaptchaConfigs[s.tenantId]=d,o(d.siteKey)}}).catch(u=>{l(u)})})}function i(s,o,l){const u=window.grecaptcha;mv(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(d=>{o(d)}).catch(()=>{o(hT)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new qC().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{r(this.auth).then(l=>{if(!n&&mv(window.grecaptcha))i(l,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=$C();u.length!==0&&(u+=l),dT(u).then(()=>{i(l,s,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function Ev(t,e,n,r=!1,i=!1){const s=new QC(t);let o;if(i)o=hT;else try{o=await s.verify(n)}catch{o=await s.verify(n,!0)}const l=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const u=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function wv(t,e,n,r,i){var s;if(!((s=t._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await Ev(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await Ev(t,e,n,n==="getOobCode");return r(t,l)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XC(t,e){const n=Es(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),s=n.getOptions();if(Gs(s,e??{}))return i;Rr(i,"already-initialized")}return n.initialize({options:e})}function YC(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(di);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function JC(t,e,n){const r=da(t);fe(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=fT(e),{host:o,port:l}=ZC(e),u=l===null?"":`:${l}`,d={url:`${s}//${o}${u}/`},f=Object.freeze({host:o,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){fe(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),fe(Gs(d,r.config.emulator)&&Gs(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,Ii(o)?(cd(`${s}//${o}${u}`),dd("Auth",!0)):eN()}function fT(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function ZC(t){const e=fT(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:Tv(r.substr(s.length+1))}}else{const[s,o]=r.split(":");return{host:s,port:Tv(o)}}}function Tv(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function eN(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return ci("not implemented")}_getIdTokenResponse(e){return ci("not implemented")}_linkToIdToken(e,n){return ci("not implemented")}_getReauthenticationResolver(e){return ci("not implemented")}}async function tN(t,e){return ws(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nN(t,e){return md(t,"POST","/v1/accounts:signInWithPassword",oo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rN(t,e){return md(t,"POST","/v1/accounts:signInWithEmailLink",oo(t,e))}async function iN(t,e){return md(t,"POST","/v1/accounts:signInWithEmailLink",oo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl extends Tp{constructor(e,n,r,i=null){super("password",r),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new kl(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new kl(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return wv(e,n,"signInWithPassword",nN);case"emailLink":return rN(e,{email:this._email,oobCode:this._password});default:Rr(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return wv(e,r,"signUpPassword",tN);case"emailLink":return iN(e,{idToken:n,email:this._email,oobCode:this._password});default:Rr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wo(t,e){return md(t,"POST","/v1/accounts:signInWithIdp",oo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sN="http://localhost";class Qs extends Tp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Qs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Rr("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=n,s=yp(n,["providerId","signInMethod"]);if(!r||!i)return null;const o=new Qs(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Wo(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,Wo(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Wo(e,n)}buildRequest(){const e={requestUri:sN,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=jl(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oN(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function aN(t){const e=Va(Fa(t)).link,n=e?Va(Fa(e)).deep_link_id:null,r=Va(Fa(t)).deep_link_id;return(r?Va(Fa(r)).link:null)||r||n||e||t}class Ip{constructor(e){var n,r,i,s,o,l;const u=Va(Fa(e)),d=(n=u.apiKey)!==null&&n!==void 0?n:null,f=(r=u.oobCode)!==null&&r!==void 0?r:null,p=oN((i=u.mode)!==null&&i!==void 0?i:null);fe(d&&f&&p,"argument-error"),this.apiKey=d,this.operation=p,this.code=f,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(l=u.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const n=aN(e);try{return new Ip(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ha{constructor(){this.providerId=ha.PROVIDER_ID}static credential(e,n){return kl._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=Ip.parseLink(n);return fe(r,"argument-error"),kl._fromEmailAndCode(e,r.code,r.tenantId)}}ha.PROVIDER_ID="password";ha.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ha.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mT{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl extends mT{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ui extends Wl{constructor(){super("facebook.com")}static credential(e){return Qs._fromParams({providerId:Ui.PROVIDER_ID,signInMethod:Ui.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ui.credentialFromTaggedObject(e)}static credentialFromError(e){return Ui.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ui.credential(e.oauthAccessToken)}catch{return null}}}Ui.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ui.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bi extends Wl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Qs._fromParams({providerId:Bi.PROVIDER_ID,signInMethod:Bi.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Bi.credentialFromTaggedObject(e)}static credentialFromError(e){return Bi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Bi.credential(n,r)}catch{return null}}}Bi.GOOGLE_SIGN_IN_METHOD="google.com";Bi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ji extends Wl{constructor(){super("github.com")}static credential(e){return Qs._fromParams({providerId:ji.PROVIDER_ID,signInMethod:ji.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return ji.credentialFromTaggedObject(e)}static credentialFromError(e){return ji.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return ji.credential(e.oauthAccessToken)}catch{return null}}}ji.GITHUB_SIGN_IN_METHOD="github.com";ji.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $i extends Wl{constructor(){super("twitter.com")}static credential(e,n){return Qs._fromParams({providerId:$i.PROVIDER_ID,signInMethod:$i.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return $i.credentialFromTaggedObject(e)}static credentialFromError(e){return $i.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return $i.credential(n,r)}catch{return null}}}$i.TWITTER_SIGN_IN_METHOD="twitter.com";$i.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ta{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,i=!1){const s=await Ar._fromIdTokenResponse(e,r,i),o=Iv(r);return new ta({user:s,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const i=Iv(r);return new ta({user:e,providerId:i,_tokenResponse:r,operationType:n})}}function Iv(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dc extends er{constructor(e,n,r,i){var s;super(n.code,n.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,Dc.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,i){return new Dc(e,n,r,i)}}function pT(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Dc._fromErrorAndOperation(t,s,e,r):s})}async function lN(t,e,n=!1){const r=await Sl(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return ta._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uN(t,e,n=!1){const{auth:r}=t;if(qn(r.app))return Promise.reject(rs(r));const i="reauthenticate";try{const s=await Sl(t,pT(r,i,e,t),n);fe(s.idToken,r,"internal-error");const o=Ep(s.idToken);fe(o,r,"internal-error");const{sub:l}=o;return fe(t.uid===l,r,"user-mismatch"),ta._forOperation(t,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Rr(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gT(t,e,n=!1){if(qn(t.app))return Promise.reject(rs(t));const r="signIn",i=await pT(t,r,e),s=await ta._fromIdTokenResponse(t,r,i);return n||await t._updateCurrentUser(s.user),s}async function cN(t,e){return gT(da(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dN(t){const e=da(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function hN(t,e,n){return qn(t.app)?Promise.reject(rs(t)):cN($e(t),ha.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&dN(t),r})}function fN(t,e,n,r){return $e(t).onIdTokenChanged(e,n,r)}function mN(t,e,n){return $e(t).beforeAuthStateChanged(e,n)}function pN(t,e,n,r){return $e(t).onAuthStateChanged(e,n,r)}function gN(t){return $e(t).signOut()}const xc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yT{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(xc,"1"),this.storage.removeItem(xc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yN=1e3,vN=10;class vT extends yT{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=uT(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),i=this.localCache[n];r!==i&&e(n,i,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const r=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);LC()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,vN):i()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},yN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}vT.type="LOCAL";const _N=vT;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _T extends yT{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}_T.type="SESSION";const ET=_T;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EN(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gd{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const r=new gd(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:i,data:s}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(o).map(async d=>d(n.origin,s)),u=await EN(l);n.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}gd.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sp(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wN{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((l,u)=>{const d=Sp("",20);i.port1.start();const f=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(p){const g=p;if(g.data.eventId===d)switch(g.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(g.data.response);break;default:clearTimeout(f),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kr(){return window}function TN(t){Kr().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wT(){return typeof Kr().WorkerGlobalScope<"u"&&typeof Kr().importScripts=="function"}async function IN(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function SN(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function kN(){return wT()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TT="firebaseLocalStorageDb",AN=1,Oc="firebaseLocalStorage",IT="fbase_key";class ql{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function yd(t,e){return t.transaction([Oc],e?"readwrite":"readonly").objectStore(Oc)}function bN(){const t=indexedDB.deleteDatabase(TT);return new ql(t).toPromise()}function Gf(){const t=indexedDB.open(TT,AN);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Oc,{keyPath:IT})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Oc)?e(r):(r.close(),await bN(),e(await Gf()))})})}async function Sv(t,e,n){const r=yd(t,!0).put({[IT]:e,value:n});return new ql(r).toPromise()}async function CN(t,e){const n=yd(t,!1).get(e),r=await new ql(n).toPromise();return r===void 0?null:r.value}function kv(t,e){const n=yd(t,!0).delete(e);return new ql(n).toPromise()}const NN=800,RN=3;class ST{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Gf(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>RN)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return wT()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=gd._getInstance(kN()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await IN(),!this.activeServiceWorker)return;this.sender=new wN(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||SN()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Gf();return await Sv(e,xc,"1"),await kv(e,xc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Sv(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>CN(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>kv(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=yd(i,!1).getAll();return new ql(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),NN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}ST.type="LOCAL";const PN=ST;new Hl(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DN(t,e){return e?di(e):(fe(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kp extends Tp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Wo(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Wo(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Wo(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function xN(t){return gT(t.auth,new kp(t),t.bypassAuthState)}function ON(t){const{auth:e,user:n}=t;return fe(n,e,"internal-error"),uN(n,new kp(t),t.bypassAuthState)}async function MN(t){const{auth:e,user:n}=t;return fe(n,e,"internal-error"),lN(n,new kp(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kT{constructor(e,n,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:i,tenantId:s,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:n,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return xN;case"linkViaPopup":case"linkViaRedirect":return MN;case"reauthViaPopup":case"reauthViaRedirect":return ON;default:Rr(this.auth,"internal-error")}}resolve(e){_i(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){_i(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LN=new Hl(2e3,1e4);class Lo extends kT{constructor(e,n,r,i,s){super(e,n,i,s),this.provider=r,this.authWindow=null,this.pollId=null,Lo.currentPopupAction&&Lo.currentPopupAction.cancel(),Lo.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return fe(e,this.auth,"internal-error"),e}async onExecution(){_i(this.filter.length===1,"Popup operations only handle one event");const e=Sp();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(qr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(qr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Lo.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(qr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,LN.get())};e()}}Lo.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VN="pendingRedirect",Qu=new Map;class FN extends kT{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Qu.get(this.auth._key());if(!e){try{const r=await zN(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Qu.set(this.auth._key(),e)}return this.bypassAuthState||Qu.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function zN(t,e){const n=jN(e),r=BN(t);if(!await r._isAvailable())return!1;const i=await r._get(n)==="true";return await r._remove(n),i}function UN(t,e){Qu.set(t._key(),e)}function BN(t){return di(t._redirectPersistence)}function jN(t){return Gu(VN,t.config.apiKey,t.name)}async function $N(t,e,n=!1){if(qn(t.app))return Promise.reject(rs(t));const r=da(t),i=DN(r,e),o=await new FN(r,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HN=10*60*1e3;class WN{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!qN(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!AT(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(qr(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=HN&&this.cachedEventUids.clear(),this.cachedEventUids.has(Av(e))}saveEventToCache(e){this.cachedEventUids.add(Av(e)),this.lastProcessedEventTime=Date.now()}}function Av(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function AT({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function qN(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return AT(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function KN(t,e={}){return ws(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GN=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,QN=/^https?/;async function XN(t){if(t.config.emulator)return;const{authorizedDomains:e}=await KN(t);for(const n of e)try{if(YN(n))return}catch{}Rr(t,"unauthorized-domain")}function YN(t){const e=qf(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!QN.test(n))return!1;if(GN.test(t))return r===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JN=new Hl(3e4,6e4);function bv(){const t=Kr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function ZN(t){return new Promise((e,n)=>{var r,i,s;function o(){bv(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{bv(),n(qr(t,"network-request-failed"))},timeout:JN.get()})}if(!((i=(r=Kr().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=Kr().gapi)===null||s===void 0)&&s.load)o();else{const l=WC("iframefcb");return Kr()[l]=()=>{gapi.load?o():n(qr(t,"network-request-failed"))},dT(`${HC()}?onload=${l}`).catch(u=>n(u))}}).catch(e=>{throw Xu=null,e})}let Xu=null;function eR(t){return Xu=Xu||ZN(t),Xu}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tR=new Hl(5e3,15e3),nR="__/auth/iframe",rR="emulator/auth/iframe",iR={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},sR=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function oR(t){const e=t.config;fe(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?_p(e,rR):`https://${t.config.authDomain}/${nR}`,r={apiKey:e.apiKey,appName:t.name,v:so},i=sR.get(t.config.apiHost);i&&(r.eid=i);const s=t._getFrameworks();return s.length&&(r.fw=s.join(",")),`${n}?${jl(r).slice(1)}`}async function aR(t){const e=await eR(t),n=Kr().gapi;return fe(n,t,"internal-error"),e.open({where:document.body,url:oR(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:iR,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const o=qr(t,"network-request-failed"),l=Kr().setTimeout(()=>{s(o)},tR.get());function u(){Kr().clearTimeout(l),i(r)}r.ping(u).then(u,()=>{s(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lR={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},uR=500,cR=600,dR="_blank",hR="http://localhost";class Cv{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function fR(t,e,n,r=uR,i=cR){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const u=Object.assign(Object.assign({},lR),{width:r.toString(),height:i.toString(),top:s,left:o}),d=dn().toLowerCase();n&&(l=iT(d)?dR:n),nT(d)&&(e=e||hR,u.scrollbars="yes");const f=Object.entries(u).reduce((g,[T,N])=>`${g}${T}=${N},`,"");if(MC(d)&&l!=="_self")return mR(e||"",l),new Cv(null);const p=window.open(e||"",l,f);fe(p,t,"popup-blocked");try{p.focus()}catch{}return new Cv(p)}function mR(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pR="__/auth/handler",gR="emulator/auth/handler",yR=encodeURIComponent("fac");async function Nv(t,e,n,r,i,s){fe(t.config.authDomain,t,"auth-domain-config-required"),fe(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:so,eventId:i};if(e instanceof mT){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",eb(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,p]of Object.entries({}))o[f]=p}if(e instanceof Wl){const f=e.getScopes().filter(p=>p!=="");f.length>0&&(o.scopes=f.join(","))}t.tenantId&&(o.tid=t.tenantId);const l=o;for(const f of Object.keys(l))l[f]===void 0&&delete l[f];const u=await t._getAppCheckToken(),d=u?`#${yR}=${encodeURIComponent(u)}`:"";return`${vR(t)}?${jl(l).slice(1)}${d}`}function vR({config:t}){return t.emulator?_p(t,gR):`https://${t.authDomain}/${pR}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ch="webStorageSupport";class _R{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ET,this._completeRedirectFn=$N,this._overrideRedirectResult=UN}async _openPopup(e,n,r,i){var s;_i((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const o=await Nv(e,n,r,qf(),i);return fR(e,o,Sp())}async _openRedirect(e,n,r,i){await this._originValidation(e);const s=await Nv(e,n,r,qf(),i);return TN(s),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:s}=this.eventManagers[n];return i?Promise.resolve(i):(_i(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await aR(e),r=new WN(e);return n.register("authEvent",i=>(fe(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Ch,{type:Ch},i=>{var s;const o=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[Ch];o!==void 0&&n(!!o),Rr(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=XN(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return uT()||rT()||wp()}}const ER=_R;var Rv="@firebase/auth",Pv="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wR{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){fe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function TR(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function IR(t){zn(new Tn("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=r.options;fe(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const u={apiKey:o,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cT(t)},d=new BC(r,i,s,u);return YC(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),zn(new Tn("auth-internal",e=>{const n=da(e.getProvider("auth").getImmediate());return(r=>new wR(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),zt(Rv,Pv,TR(t)),zt(Rv,Pv,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SR=5*60,kR=z0("authIdTokenMaxAge")||SR;let Dv=null;const AR=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>kR)return;const i=n==null?void 0:n.token;Dv!==i&&(Dv=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function bR(t=$l()){const e=Es(t,"auth");if(e.isInitialized())return e.getImmediate();const n=XC(t,{popupRedirectResolver:ER,persistence:[PN,_N,ET]}),r=z0("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const o=AR(s.toString());mN(n,o,()=>o(n.currentUser)),fN(n,l=>o(l))}}const i=V0("auth");return i&&JC(n,`http://${i}`),n}function CR(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}jC({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=i=>{const s=qr("internal-error");s.customData=i,n(s)},r.type="text/javascript",r.charset="UTF-8",CR().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});IR("Browser");var xv=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var is,bT;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,v){function w(){}w.prototype=v.prototype,E.D=v.prototype,E.prototype=new w,E.prototype.constructor=E,E.C=function(I,C,P){for(var k=Array(arguments.length-2),Be=2;Be<arguments.length;Be++)k[Be-2]=arguments[Be];return v.prototype[C].apply(I,k)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,n),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(E,v,w){w||(w=0);var I=Array(16);if(typeof v=="string")for(var C=0;16>C;++C)I[C]=v.charCodeAt(w++)|v.charCodeAt(w++)<<8|v.charCodeAt(w++)<<16|v.charCodeAt(w++)<<24;else for(C=0;16>C;++C)I[C]=v[w++]|v[w++]<<8|v[w++]<<16|v[w++]<<24;v=E.g[0],w=E.g[1],C=E.g[2];var P=E.g[3],k=v+(P^w&(C^P))+I[0]+3614090360&4294967295;v=w+(k<<7&4294967295|k>>>25),k=P+(C^v&(w^C))+I[1]+3905402710&4294967295,P=v+(k<<12&4294967295|k>>>20),k=C+(w^P&(v^w))+I[2]+606105819&4294967295,C=P+(k<<17&4294967295|k>>>15),k=w+(v^C&(P^v))+I[3]+3250441966&4294967295,w=C+(k<<22&4294967295|k>>>10),k=v+(P^w&(C^P))+I[4]+4118548399&4294967295,v=w+(k<<7&4294967295|k>>>25),k=P+(C^v&(w^C))+I[5]+1200080426&4294967295,P=v+(k<<12&4294967295|k>>>20),k=C+(w^P&(v^w))+I[6]+2821735955&4294967295,C=P+(k<<17&4294967295|k>>>15),k=w+(v^C&(P^v))+I[7]+4249261313&4294967295,w=C+(k<<22&4294967295|k>>>10),k=v+(P^w&(C^P))+I[8]+1770035416&4294967295,v=w+(k<<7&4294967295|k>>>25),k=P+(C^v&(w^C))+I[9]+2336552879&4294967295,P=v+(k<<12&4294967295|k>>>20),k=C+(w^P&(v^w))+I[10]+4294925233&4294967295,C=P+(k<<17&4294967295|k>>>15),k=w+(v^C&(P^v))+I[11]+2304563134&4294967295,w=C+(k<<22&4294967295|k>>>10),k=v+(P^w&(C^P))+I[12]+1804603682&4294967295,v=w+(k<<7&4294967295|k>>>25),k=P+(C^v&(w^C))+I[13]+4254626195&4294967295,P=v+(k<<12&4294967295|k>>>20),k=C+(w^P&(v^w))+I[14]+2792965006&4294967295,C=P+(k<<17&4294967295|k>>>15),k=w+(v^C&(P^v))+I[15]+1236535329&4294967295,w=C+(k<<22&4294967295|k>>>10),k=v+(C^P&(w^C))+I[1]+4129170786&4294967295,v=w+(k<<5&4294967295|k>>>27),k=P+(w^C&(v^w))+I[6]+3225465664&4294967295,P=v+(k<<9&4294967295|k>>>23),k=C+(v^w&(P^v))+I[11]+643717713&4294967295,C=P+(k<<14&4294967295|k>>>18),k=w+(P^v&(C^P))+I[0]+3921069994&4294967295,w=C+(k<<20&4294967295|k>>>12),k=v+(C^P&(w^C))+I[5]+3593408605&4294967295,v=w+(k<<5&4294967295|k>>>27),k=P+(w^C&(v^w))+I[10]+38016083&4294967295,P=v+(k<<9&4294967295|k>>>23),k=C+(v^w&(P^v))+I[15]+3634488961&4294967295,C=P+(k<<14&4294967295|k>>>18),k=w+(P^v&(C^P))+I[4]+3889429448&4294967295,w=C+(k<<20&4294967295|k>>>12),k=v+(C^P&(w^C))+I[9]+568446438&4294967295,v=w+(k<<5&4294967295|k>>>27),k=P+(w^C&(v^w))+I[14]+3275163606&4294967295,P=v+(k<<9&4294967295|k>>>23),k=C+(v^w&(P^v))+I[3]+4107603335&4294967295,C=P+(k<<14&4294967295|k>>>18),k=w+(P^v&(C^P))+I[8]+1163531501&4294967295,w=C+(k<<20&4294967295|k>>>12),k=v+(C^P&(w^C))+I[13]+2850285829&4294967295,v=w+(k<<5&4294967295|k>>>27),k=P+(w^C&(v^w))+I[2]+4243563512&4294967295,P=v+(k<<9&4294967295|k>>>23),k=C+(v^w&(P^v))+I[7]+1735328473&4294967295,C=P+(k<<14&4294967295|k>>>18),k=w+(P^v&(C^P))+I[12]+2368359562&4294967295,w=C+(k<<20&4294967295|k>>>12),k=v+(w^C^P)+I[5]+4294588738&4294967295,v=w+(k<<4&4294967295|k>>>28),k=P+(v^w^C)+I[8]+2272392833&4294967295,P=v+(k<<11&4294967295|k>>>21),k=C+(P^v^w)+I[11]+1839030562&4294967295,C=P+(k<<16&4294967295|k>>>16),k=w+(C^P^v)+I[14]+4259657740&4294967295,w=C+(k<<23&4294967295|k>>>9),k=v+(w^C^P)+I[1]+2763975236&4294967295,v=w+(k<<4&4294967295|k>>>28),k=P+(v^w^C)+I[4]+1272893353&4294967295,P=v+(k<<11&4294967295|k>>>21),k=C+(P^v^w)+I[7]+4139469664&4294967295,C=P+(k<<16&4294967295|k>>>16),k=w+(C^P^v)+I[10]+3200236656&4294967295,w=C+(k<<23&4294967295|k>>>9),k=v+(w^C^P)+I[13]+681279174&4294967295,v=w+(k<<4&4294967295|k>>>28),k=P+(v^w^C)+I[0]+3936430074&4294967295,P=v+(k<<11&4294967295|k>>>21),k=C+(P^v^w)+I[3]+3572445317&4294967295,C=P+(k<<16&4294967295|k>>>16),k=w+(C^P^v)+I[6]+76029189&4294967295,w=C+(k<<23&4294967295|k>>>9),k=v+(w^C^P)+I[9]+3654602809&4294967295,v=w+(k<<4&4294967295|k>>>28),k=P+(v^w^C)+I[12]+3873151461&4294967295,P=v+(k<<11&4294967295|k>>>21),k=C+(P^v^w)+I[15]+530742520&4294967295,C=P+(k<<16&4294967295|k>>>16),k=w+(C^P^v)+I[2]+3299628645&4294967295,w=C+(k<<23&4294967295|k>>>9),k=v+(C^(w|~P))+I[0]+4096336452&4294967295,v=w+(k<<6&4294967295|k>>>26),k=P+(w^(v|~C))+I[7]+1126891415&4294967295,P=v+(k<<10&4294967295|k>>>22),k=C+(v^(P|~w))+I[14]+2878612391&4294967295,C=P+(k<<15&4294967295|k>>>17),k=w+(P^(C|~v))+I[5]+4237533241&4294967295,w=C+(k<<21&4294967295|k>>>11),k=v+(C^(w|~P))+I[12]+1700485571&4294967295,v=w+(k<<6&4294967295|k>>>26),k=P+(w^(v|~C))+I[3]+2399980690&4294967295,P=v+(k<<10&4294967295|k>>>22),k=C+(v^(P|~w))+I[10]+4293915773&4294967295,C=P+(k<<15&4294967295|k>>>17),k=w+(P^(C|~v))+I[1]+2240044497&4294967295,w=C+(k<<21&4294967295|k>>>11),k=v+(C^(w|~P))+I[8]+1873313359&4294967295,v=w+(k<<6&4294967295|k>>>26),k=P+(w^(v|~C))+I[15]+4264355552&4294967295,P=v+(k<<10&4294967295|k>>>22),k=C+(v^(P|~w))+I[6]+2734768916&4294967295,C=P+(k<<15&4294967295|k>>>17),k=w+(P^(C|~v))+I[13]+1309151649&4294967295,w=C+(k<<21&4294967295|k>>>11),k=v+(C^(w|~P))+I[4]+4149444226&4294967295,v=w+(k<<6&4294967295|k>>>26),k=P+(w^(v|~C))+I[11]+3174756917&4294967295,P=v+(k<<10&4294967295|k>>>22),k=C+(v^(P|~w))+I[2]+718787259&4294967295,C=P+(k<<15&4294967295|k>>>17),k=w+(P^(C|~v))+I[9]+3951481745&4294967295,E.g[0]=E.g[0]+v&4294967295,E.g[1]=E.g[1]+(C+(k<<21&4294967295|k>>>11))&4294967295,E.g[2]=E.g[2]+C&4294967295,E.g[3]=E.g[3]+P&4294967295}r.prototype.u=function(E,v){v===void 0&&(v=E.length);for(var w=v-this.blockSize,I=this.B,C=this.h,P=0;P<v;){if(C==0)for(;P<=w;)i(this,E,P),P+=this.blockSize;if(typeof E=="string"){for(;P<v;)if(I[C++]=E.charCodeAt(P++),C==this.blockSize){i(this,I),C=0;break}}else for(;P<v;)if(I[C++]=E[P++],C==this.blockSize){i(this,I),C=0;break}}this.h=C,this.o+=v},r.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var v=1;v<E.length-8;++v)E[v]=0;var w=8*this.o;for(v=E.length-8;v<E.length;++v)E[v]=w&255,w/=256;for(this.u(E),E=Array(16),v=w=0;4>v;++v)for(var I=0;32>I;I+=8)E[w++]=this.g[v]>>>I&255;return E};function s(E,v){var w=l;return Object.prototype.hasOwnProperty.call(w,E)?w[E]:w[E]=v(E)}function o(E,v){this.h=v;for(var w=[],I=!0,C=E.length-1;0<=C;C--){var P=E[C]|0;I&&P==v||(w[C]=P,I=!1)}this.g=w}var l={};function u(E){return-128<=E&&128>E?s(E,function(v){return new o([v|0],0>v?-1:0)}):new o([E|0],0>E?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return p;if(0>E)return F(d(-E));for(var v=[],w=1,I=0;E>=w;I++)v[I]=E/w|0,w*=4294967296;return new o(v,0)}function f(E,v){if(E.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(E.charAt(0)=="-")return F(f(E.substring(1),v));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=d(Math.pow(v,8)),I=p,C=0;C<E.length;C+=8){var P=Math.min(8,E.length-C),k=parseInt(E.substring(C,C+P),v);8>P?(P=d(Math.pow(v,P)),I=I.j(P).add(d(k))):(I=I.j(w),I=I.add(d(k)))}return I}var p=u(0),g=u(1),T=u(16777216);t=o.prototype,t.m=function(){if(D(this))return-F(this).m();for(var E=0,v=1,w=0;w<this.g.length;w++){var I=this.i(w);E+=(0<=I?I:4294967296+I)*v,v*=4294967296}return E},t.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(N(this))return"0";if(D(this))return"-"+F(this).toString(E);for(var v=d(Math.pow(E,6)),w=this,I="";;){var C=L(w,v).g;w=A(w,C.j(v));var P=((0<w.g.length?w.g[0]:w.h)>>>0).toString(E);if(w=C,N(w))return P+I;for(;6>P.length;)P="0"+P;I=P+I}},t.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function N(E){if(E.h!=0)return!1;for(var v=0;v<E.g.length;v++)if(E.g[v]!=0)return!1;return!0}function D(E){return E.h==-1}t.l=function(E){return E=A(this,E),D(E)?-1:N(E)?0:1};function F(E){for(var v=E.g.length,w=[],I=0;I<v;I++)w[I]=~E.g[I];return new o(w,~E.h).add(g)}t.abs=function(){return D(this)?F(this):this},t.add=function(E){for(var v=Math.max(this.g.length,E.g.length),w=[],I=0,C=0;C<=v;C++){var P=I+(this.i(C)&65535)+(E.i(C)&65535),k=(P>>>16)+(this.i(C)>>>16)+(E.i(C)>>>16);I=k>>>16,P&=65535,k&=65535,w[C]=k<<16|P}return new o(w,w[w.length-1]&-2147483648?-1:0)};function A(E,v){return E.add(F(v))}t.j=function(E){if(N(this)||N(E))return p;if(D(this))return D(E)?F(this).j(F(E)):F(F(this).j(E));if(D(E))return F(this.j(F(E)));if(0>this.l(T)&&0>E.l(T))return d(this.m()*E.m());for(var v=this.g.length+E.g.length,w=[],I=0;I<2*v;I++)w[I]=0;for(I=0;I<this.g.length;I++)for(var C=0;C<E.g.length;C++){var P=this.i(I)>>>16,k=this.i(I)&65535,Be=E.i(C)>>>16,he=E.i(C)&65535;w[2*I+2*C]+=k*he,_(w,2*I+2*C),w[2*I+2*C+1]+=P*he,_(w,2*I+2*C+1),w[2*I+2*C+1]+=k*Be,_(w,2*I+2*C+1),w[2*I+2*C+2]+=P*Be,_(w,2*I+2*C+2)}for(I=0;I<v;I++)w[I]=w[2*I+1]<<16|w[2*I];for(I=v;I<2*v;I++)w[I]=0;return new o(w,0)};function _(E,v){for(;(E[v]&65535)!=E[v];)E[v+1]+=E[v]>>>16,E[v]&=65535,v++}function b(E,v){this.g=E,this.h=v}function L(E,v){if(N(v))throw Error("division by zero");if(N(E))return new b(p,p);if(D(E))return v=L(F(E),v),new b(F(v.g),F(v.h));if(D(v))return v=L(E,F(v)),new b(F(v.g),v.h);if(30<E.g.length){if(D(E)||D(v))throw Error("slowDivide_ only works with positive integers.");for(var w=g,I=v;0>=I.l(E);)w=V(w),I=V(I);var C=j(w,1),P=j(I,1);for(I=j(I,2),w=j(w,2);!N(I);){var k=P.add(I);0>=k.l(E)&&(C=C.add(w),P=k),I=j(I,1),w=j(w,1)}return v=A(E,C.j(v)),new b(C,v)}for(C=p;0<=E.l(v);){for(w=Math.max(1,Math.floor(E.m()/v.m())),I=Math.ceil(Math.log(w)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),P=d(w),k=P.j(v);D(k)||0<k.l(E);)w-=I,P=d(w),k=P.j(v);N(P)&&(P=g),C=C.add(P),E=A(E,k)}return new b(C,E)}t.A=function(E){return L(this,E).h},t.and=function(E){for(var v=Math.max(this.g.length,E.g.length),w=[],I=0;I<v;I++)w[I]=this.i(I)&E.i(I);return new o(w,this.h&E.h)},t.or=function(E){for(var v=Math.max(this.g.length,E.g.length),w=[],I=0;I<v;I++)w[I]=this.i(I)|E.i(I);return new o(w,this.h|E.h)},t.xor=function(E){for(var v=Math.max(this.g.length,E.g.length),w=[],I=0;I<v;I++)w[I]=this.i(I)^E.i(I);return new o(w,this.h^E.h)};function V(E){for(var v=E.g.length+1,w=[],I=0;I<v;I++)w[I]=E.i(I)<<1|E.i(I-1)>>>31;return new o(w,E.h)}function j(E,v){var w=v>>5;v%=32;for(var I=E.g.length-w,C=[],P=0;P<I;P++)C[P]=0<v?E.i(P+w)>>>v|E.i(P+w+1)<<32-v:E.i(P+w);return new o(C,E.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,bT=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=f,is=o}).apply(typeof xv<"u"?xv:typeof self<"u"?self:typeof window<"u"?window:{});var Au=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var CT,za,NT,Yu,Qf,RT,PT,DT;(function(){var t,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,m){return a==Array.prototype||a==Object.prototype||(a[h]=m.value),a};function n(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Au=="object"&&Au];for(var h=0;h<a.length;++h){var m=a[h];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var r=n(this);function i(a,h){if(h)e:{var m=r;a=a.split(".");for(var y=0;y<a.length-1;y++){var O=a[y];if(!(O in m))break e;m=m[O]}a=a[a.length-1],y=m[a],h=h(y),h!=y&&h!=null&&e(m,a,{configurable:!0,writable:!0,value:h})}}function s(a,h){a instanceof String&&(a+="");var m=0,y=!1,O={next:function(){if(!y&&m<a.length){var z=m++;return{value:h(z,a[z]),done:!1}}return y=!0,{done:!0,value:void 0}}};return O[Symbol.iterator]=function(){return O},O}i("Array.prototype.values",function(a){return a||function(){return s(this,function(h,m){return m})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function u(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function d(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function f(a,h,m){return a.call.apply(a.bind,arguments)}function p(a,h,m){if(!a)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var O=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(O,y),a.apply(h,O)}}return function(){return a.apply(h,arguments)}}function g(a,h,m){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:p,g.apply(null,arguments)}function T(a,h){var m=Array.prototype.slice.call(arguments,1);return function(){var y=m.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function N(a,h){function m(){}m.prototype=h.prototype,a.aa=h.prototype,a.prototype=new m,a.prototype.constructor=a,a.Qb=function(y,O,z){for(var G=Array(arguments.length-2),Ke=2;Ke<arguments.length;Ke++)G[Ke-2]=arguments[Ke];return h.prototype[O].apply(y,G)}}function D(a){const h=a.length;if(0<h){const m=Array(h);for(let y=0;y<h;y++)m[y]=a[y];return m}return[]}function F(a,h){for(let m=1;m<arguments.length;m++){const y=arguments[m];if(u(y)){const O=a.length||0,z=y.length||0;a.length=O+z;for(let G=0;G<z;G++)a[O+G]=y[G]}else a.push(y)}}class A{constructor(h,m){this.i=h,this.j=m,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function _(a){return/^[\s\xa0]*$/.test(a)}function b(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function L(a){return L[" "](a),a}L[" "]=function(){};var V=b().indexOf("Gecko")!=-1&&!(b().toLowerCase().indexOf("webkit")!=-1&&b().indexOf("Edge")==-1)&&!(b().indexOf("Trident")!=-1||b().indexOf("MSIE")!=-1)&&b().indexOf("Edge")==-1;function j(a,h,m){for(const y in a)h.call(m,a[y],y,a)}function E(a,h){for(const m in a)h.call(void 0,a[m],m,a)}function v(a){const h={};for(const m in a)h[m]=a[m];return h}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(a,h){let m,y;for(let O=1;O<arguments.length;O++){y=arguments[O];for(m in y)a[m]=y[m];for(let z=0;z<w.length;z++)m=w[z],Object.prototype.hasOwnProperty.call(y,m)&&(a[m]=y[m])}}function C(a){var h=1;a=a.split(":");const m=[];for(;0<h&&a.length;)m.push(a.shift()),h--;return a.length&&m.push(a.join(":")),m}function P(a){l.setTimeout(()=>{throw a},0)}function k(){var a=Z;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class Be{constructor(){this.h=this.g=null}add(h,m){const y=he.get();y.set(h,m),this.h?this.h.next=y:this.g=y,this.h=y}}var he=new A(()=>new de,a=>a.reset());class de{constructor(){this.next=this.g=this.h=null}set(h,m){this.h=h,this.g=m,this.next=null}reset(){this.next=this.g=this.h=null}}let Oe,q=!1,Z=new Be,ae=()=>{const a=l.Promise.resolve(void 0);Oe=()=>{a.then(Ie)}};var Ie=()=>{for(var a;a=k();){try{a.h.call(a.g)}catch(m){P(m)}var h=he;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}q=!1};function pe(){this.s=this.s,this.C=this.C}pe.prototype.s=!1,pe.prototype.ma=function(){this.s||(this.s=!0,this.N())},pe.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ue(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}ue.prototype.h=function(){this.defaultPrevented=!0};var ce=function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const m=()=>{};l.addEventListener("test",m,h),l.removeEventListener("test",m,h)}catch{}return a}();function Mt(a,h){if(ue.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var m=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(V){e:{try{L(h.nodeName);var O=!0;break e}catch{}O=!1}O||(h=null)}}else m=="mouseover"?h=a.fromElement:m=="mouseout"&&(h=a.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:ct[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Mt.aa.h.call(this)}}N(Mt,ue);var ct={2:"touch",3:"pen",4:"mouse"};Mt.prototype.h=function(){Mt.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Rt="closure_listenable_"+(1e6*Math.random()|0),Un=0;function Dr(a,h,m,y,O){this.listener=a,this.proxy=null,this.src=h,this.type=m,this.capture=!!y,this.ha=O,this.key=++Un,this.da=this.fa=!1}function Tt(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ut(a){this.src=a,this.g={},this.h=0}Ut.prototype.add=function(a,h,m,y,O){var z=a.toString();a=this.g[z],a||(a=this.g[z]=[],this.h++);var G=fn(a,h,y,O);return-1<G?(h=a[G],m||(h.fa=!1)):(h=new Dr(h,this.src,z,!!y,O),h.fa=m,a.push(h)),h};function hn(a,h){var m=h.type;if(m in a.g){var y=a.g[m],O=Array.prototype.indexOf.call(y,h,void 0),z;(z=0<=O)&&Array.prototype.splice.call(y,O,1),z&&(Tt(h),a.g[m].length==0&&(delete a.g[m],a.h--))}}function fn(a,h,m,y){for(var O=0;O<a.length;++O){var z=a[O];if(!z.da&&z.listener==h&&z.capture==!!m&&z.ha==y)return O}return-1}var dt="closure_lm_"+(1e6*Math.random()|0),mn={};function kn(a,h,m,y,O){if(Array.isArray(h)){for(var z=0;z<h.length;z++)kn(a,h[z],m,y,O);return null}return m=Ee(m),a&&a[Rt]?a.K(h,m,d(y)?!!y.capture:!1,O):pn(a,h,m,!1,y,O)}function pn(a,h,m,y,O,z){if(!h)throw Error("Invalid event type");var G=d(O)?!!O.capture:!!O,Ke=te(a);if(Ke||(a[dt]=Ke=new Ut(a)),m=Ke.add(h,m,y,G,z),m.proxy)return m;if(y=gn(),m.proxy=y,y.src=a,y.listener=m,a.addEventListener)ce||(O=G),O===void 0&&(O=!1),a.addEventListener(h.toString(),y,O);else if(a.attachEvent)a.attachEvent(ye(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return m}function gn(){function a(m){return h.call(a.src,a.listener,m)}const h=U;return a}function Xt(a,h,m,y,O){if(Array.isArray(h))for(var z=0;z<h.length;z++)Xt(a,h[z],m,y,O);else y=d(y)?!!y.capture:!!y,m=Ee(m),a&&a[Rt]?(a=a.i,h=String(h).toString(),h in a.g&&(z=a.g[h],m=fn(z,m,y,O),-1<m&&(Tt(z[m]),Array.prototype.splice.call(z,m,1),z.length==0&&(delete a.g[h],a.h--)))):a&&(a=te(a))&&(h=a.g[h.toString()],a=-1,h&&(a=fn(h,m,y,O)),(m=-1<a?h[a]:null)&&ht(m))}function ht(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[Rt])hn(h.i,a);else{var m=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(m,y,a.capture):h.detachEvent?h.detachEvent(ye(m),y):h.addListener&&h.removeListener&&h.removeListener(y),(m=te(h))?(hn(m,a),m.h==0&&(m.src=null,h[dt]=null)):Tt(a)}}}function ye(a){return a in mn?mn[a]:mn[a]="on"+a}function U(a,h){if(a.da)a=!0;else{h=new Mt(h,this);var m=a.listener,y=a.ha||a.src;a.fa&&ht(a),a=m.call(y,h)}return a}function te(a){return a=a[dt],a instanceof Ut?a:null}var ne="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ee(a){return typeof a=="function"?a:(a[ne]||(a[ne]=function(h){return a.handleEvent(h)}),a[ne])}function ie(){pe.call(this),this.i=new Ut(this),this.M=this,this.F=null}N(ie,pe),ie.prototype[Rt]=!0,ie.prototype.removeEventListener=function(a,h,m,y){Xt(this,a,h,m,y)};function se(a,h){var m,y=a.F;if(y)for(m=[];y;y=y.F)m.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new ue(h,a);else if(h instanceof ue)h.target=h.target||a;else{var O=h;h=new ue(y,a),I(h,O)}if(O=!0,m)for(var z=m.length-1;0<=z;z--){var G=h.g=m[z];O=He(G,y,!0,h)&&O}if(G=h.g=a,O=He(G,y,!0,h)&&O,O=He(G,y,!1,h)&&O,m)for(z=0;z<m.length;z++)G=h.g=m[z],O=He(G,y,!1,h)&&O}ie.prototype.N=function(){if(ie.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var m=a.g[h],y=0;y<m.length;y++)Tt(m[y]);delete a.g[h],a.h--}}this.F=null},ie.prototype.K=function(a,h,m,y){return this.i.add(String(a),h,!1,m,y)},ie.prototype.L=function(a,h,m,y){return this.i.add(String(a),h,!0,m,y)};function He(a,h,m,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var O=!0,z=0;z<h.length;++z){var G=h[z];if(G&&!G.da&&G.capture==m){var Ke=G.listener,jt=G.ha||G.src;G.fa&&hn(a.i,G),O=Ke.call(jt,y)!==!1&&O}}return O&&!y.defaultPrevented}function Ve(a,h,m){if(typeof a=="function")m&&(a=g(a,m));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:l.setTimeout(a,h||0)}function R(a){a.g=Ve(()=>{a.g=null,a.i&&(a.i=!1,R(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class oe extends pe{constructor(h,m){super(),this.m=h,this.l=m,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:R(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ae(a){pe.call(this),this.h=a,this.g={}}N(Ae,pe);var rt=[];function Ce(a){j(a.g,function(h,m){this.g.hasOwnProperty(m)&&ht(h)},a),a.g={}}Ae.prototype.N=function(){Ae.aa.N.call(this),Ce(this)},Ae.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Bn=l.JSON.stringify,xr=l.JSON.parse,It=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function An(){}An.prototype.h=null;function Or(a){return a.h||(a.h=a.i())}function mr(){}var yn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function bn(){ue.call(this,"d")}N(bn,ue);function ei(){ue.call(this,"c")}N(ei,ue);var Yt={},pr=null;function Mr(){return pr=pr||new ie}Yt.La="serverreachability";function Si(a){ue.call(this,Yt.La,a)}N(Si,ue);function Cn(a){const h=Mr();se(h,new Si(h))}Yt.STAT_EVENT="statevent";function gr(a,h){ue.call(this,Yt.STAT_EVENT,a),this.stat=h}N(gr,ue);function st(a){const h=Mr();se(h,new gr(h,a))}Yt.Ma="timingevent";function yr(a,h){ue.call(this,Yt.Ma,a),this.size=h}N(yr,ue);function jn(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},h)}function $n(){this.g=!0}$n.prototype.xa=function(){this.g=!1};function vr(a,h,m,y,O,z){a.info(function(){if(a.g)if(z)for(var G="",Ke=z.split("&"),jt=0;jt<Ke.length;jt++){var Me=Ke[jt].split("=");if(1<Me.length){var en=Me[0];Me=Me[1];var tn=en.split("_");G=2<=tn.length&&tn[1]=="type"?G+(en+"="+Me+"&"):G+(en+"=redacted&")}}else G=null;else G=z;return"XMLHTTP REQ ("+y+") [attempt "+O+"]: "+h+`
`+m+`
`+G})}function ki(a,h,m,y,O,z,G){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+O+"]: "+h+`
`+m+`
`+z+" "+G})}function Lr(a,h,m,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+co(a,m)+(y?" "+y:"")})}function va(a,h){a.info(function(){return"TIMEOUT: "+h})}$n.prototype.info=function(){};function co(a,h){if(!a.g)return h;if(!h)return null;try{var m=JSON.parse(h);if(m){for(a=0;a<m.length;a++)if(Array.isArray(m[a])){var y=m[a];if(!(2>y.length)){var O=y[1];if(Array.isArray(O)&&!(1>O.length)){var z=O[0];if(z!="noop"&&z!="stop"&&z!="close")for(var G=1;G<O.length;G++)O[G]=""}}}}return Bn(m)}catch{return h}}var Ai={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Vr={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},_r;function tr(){}N(tr,An),tr.prototype.g=function(){return new XMLHttpRequest},tr.prototype.i=function(){return{}},_r=new tr;function nr(a,h,m,y){this.j=a,this.i=h,this.l=m,this.R=y||1,this.U=new Ae(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ho}function ho(){this.i=null,this.g="",this.h=!1}var fo={},ti={};function bi(a,h,m){a.L=1,a.v=mo(Bt(h)),a.m=m,a.P=!0,ni(a,null)}function ni(a,h){a.F=Date.now(),X(a),a.A=Bt(a.v);var m=a.A,y=a.R;Array.isArray(y)||(y=[String(y)]),Sg(m.i,"t",y),a.C=0,m=a.j.J,a.h=new ho,a.g=jg(a.j,m?h:null,!a.m),0<a.O&&(a.M=new oe(g(a.Y,a,a.g),a.O)),h=a.U,m=a.g,y=a.ca;var O="readystatechange";Array.isArray(O)||(O&&(rt[0]=O.toString()),O=rt);for(var z=0;z<O.length;z++){var G=kn(m,O[z],y||h.handleEvent,!1,h.h||h);if(!G)break;h.g[G.key]=G}h=a.H?v(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),Cn(),vr(a.i,a.u,a.A,a.l,a.R,a.m)}nr.prototype.ca=function(a){a=a.target;const h=this.M;h&&ii(a)==3?h.j():this.Y(a)},nr.prototype.Y=function(a){try{if(a==this.g)e:{const tn=ii(this.g);var h=this.g.Ba();const yo=this.g.Z();if(!(3>tn)&&(tn!=3||this.g&&(this.h.h||this.g.oa()||Pg(this.g)))){this.J||tn!=4||h==7||(h==8||0>=yo?Cn(3):Cn(2)),ke(this);var m=this.g.Z();this.X=m;t:if(Fr(this)){var y=Pg(this.g);a="";var O=y.length,z=ii(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){St(this),Jt(this);var G="";break t}this.h.i=new l.TextDecoder}for(h=0;h<O;h++)this.h.h=!0,a+=this.h.i.decode(y[h],{stream:!(z&&h==O-1)});y.length=0,this.h.g+=a,this.C=0,G=this.h.g}else G=this.g.oa();if(this.o=m==200,ki(this.i,this.u,this.A,this.l,this.R,tn,m),this.o){if(this.T&&!this.K){t:{if(this.g){var Ke,jt=this.g;if((Ke=jt.g?jt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!_(Ke)){var Me=Ke;break t}}Me=null}if(m=Me)Lr(this.i,this.l,m,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Nn(this,m);else{this.o=!1,this.s=3,st(12),St(this),Jt(this);break e}}if(this.P){m=!0;let wr;for(;!this.J&&this.C<G.length;)if(wr=x(this,G),wr==ti){tn==4&&(this.s=4,st(14),m=!1),Lr(this.i,this.l,null,"[Incomplete Response]");break}else if(wr==fo){this.s=4,st(15),Lr(this.i,this.l,G,"[Invalid Chunk]"),m=!1;break}else Lr(this.i,this.l,wr,null),Nn(this,wr);if(Fr(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),tn!=4||G.length!=0||this.h.h||(this.s=1,st(16),m=!1),this.o=this.o&&m,!m)Lr(this.i,this.l,G,"[Invalid Chunked Response]"),St(this),Jt(this);else if(0<G.length&&!this.W){this.W=!0;var en=this.j;en.g==this&&en.ba&&!en.M&&(en.j.info("Great, no buffering proxy detected. Bytes received: "+G.length),Kd(en),en.M=!0,st(11))}}else Lr(this.i,this.l,G,null),Nn(this,G);tn==4&&St(this),this.o&&!this.J&&(tn==4?Fg(this.j,this):(this.o=!1,X(this)))}else dS(this.g),m==400&&0<G.indexOf("Unknown SID")?(this.s=3,st(12)):(this.s=0,st(13)),St(this),Jt(this)}}}catch{}finally{}};function Fr(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function x(a,h){var m=a.C,y=h.indexOf(`
`,m);return y==-1?ti:(m=Number(h.substring(m,y)),isNaN(m)?fo:(y+=1,y+m>h.length?ti:(h=h.slice(y,y+m),a.C=y+m,h)))}nr.prototype.cancel=function(){this.J=!0,St(this)};function X(a){a.S=Date.now()+a.I,Te(a,a.I)}function Te(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=jn(g(a.ba,a),h)}function ke(a){a.B&&(l.clearTimeout(a.B),a.B=null)}nr.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(va(this.i,this.A),this.L!=2&&(Cn(),st(17)),St(this),this.s=2,Jt(this)):Te(this,this.S-a)};function Jt(a){a.j.G==0||a.J||Fg(a.j,a)}function St(a){ke(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,Ce(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function Nn(a,h){try{var m=a.j;if(m.G!=0&&(m.g==a||ge(m.h,a))){if(!a.K&&ge(m.h,a)&&m.G==3){try{var y=m.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var O=y;if(O[0]==0){e:if(!m.u){if(m.g)if(m.g.F+3e3<a.F)su(m),ru(m);else break e;qd(m),st(18)}}else m.za=O[1],0<m.za-m.T&&37500>O[2]&&m.F&&m.v==0&&!m.C&&(m.C=jn(g(m.Za,m),6e3));if(1>=Q(m.h)&&m.ca){try{m.ca()}catch{}m.ca=void 0}}else Ns(m,11)}else if((a.K||m.g==a)&&su(m),!_(h))for(O=m.Da.g.parse(h),h=0;h<O.length;h++){let Me=O[h];if(m.T=Me[0],Me=Me[1],m.G==2)if(Me[0]=="c"){m.K=Me[1],m.ia=Me[2];const en=Me[3];en!=null&&(m.la=en,m.j.info("VER="+m.la));const tn=Me[4];tn!=null&&(m.Aa=tn,m.j.info("SVER="+m.Aa));const yo=Me[5];yo!=null&&typeof yo=="number"&&0<yo&&(y=1.5*yo,m.L=y,m.j.info("backChannelRequestTimeoutMs_="+y)),y=m;const wr=a.g;if(wr){const au=wr.g?wr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(au){var z=y.h;z.g||au.indexOf("spdy")==-1&&au.indexOf("quic")==-1&&au.indexOf("h2")==-1||(z.j=z.l,z.g=new Set,z.h&&(Fe(z,z.h),z.h=null))}if(y.D){const Gd=wr.g?wr.g.getResponseHeader("X-HTTP-Session-Id"):null;Gd&&(y.ya=Gd,qe(y.I,y.D,Gd))}}m.G=3,m.l&&m.l.ua(),m.ba&&(m.R=Date.now()-a.F,m.j.info("Handshake RTT: "+m.R+"ms")),y=m;var G=a;if(y.qa=Bg(y,y.J?y.ia:null,y.W),G.K){K(y.h,G);var Ke=G,jt=y.L;jt&&(Ke.I=jt),Ke.B&&(ke(Ke),X(Ke)),y.g=G}else Lg(y);0<m.i.length&&iu(m)}else Me[0]!="stop"&&Me[0]!="close"||Ns(m,7);else m.G==3&&(Me[0]=="stop"||Me[0]=="close"?Me[0]=="stop"?Ns(m,7):Wd(m):Me[0]!="noop"&&m.l&&m.l.ta(Me),m.v=0)}}Cn(4)}catch{}}var rr=class{constructor(a,h){this.g=a,this.map=h}};function S(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function H(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Q(a){return a.h?1:a.g?a.g.size:0}function ge(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function Fe(a,h){a.g?a.g.add(h):a.h=h}function K(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}S.prototype.cancel=function(){if(this.i=We(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function We(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const m of a.g.values())h=h.concat(m.D);return h}return D(a.i)}function ft(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var h=[],m=a.length,y=0;y<m;y++)h.push(a[y]);return h}h=[],m=0;for(y in a)h[m++]=a[y];return h}function re(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var h=[];a=a.length;for(var m=0;m<a;m++)h.push(m);return h}h=[],m=0;for(const y in a)h[m++]=y;return h}}}function kt(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var m=re(a),y=ft(a),O=y.length,z=0;z<O;z++)h.call(void 0,y[z],m&&m[z],a)}var Er=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ri(a,h){if(a){a=a.split("&");for(var m=0;m<a.length;m++){var y=a[m].indexOf("="),O=null;if(0<=y){var z=a[m].substring(0,y);O=a[m].substring(y+1)}else z=a[m];h(z,O?decodeURIComponent(O.replace(/\+/g," ")):"")}}}function Zt(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Zt){this.h=a.h,Ze(this,a.j),this.o=a.o,this.g=a.g,Le(this,a.s),this.l=a.l;var h=a.i,m=new Cs;m.i=h.i,h.g&&(m.g=new Map(h.g),m.h=h.h),Ss(this,m),this.m=a.m}else a&&(h=String(a).match(Er))?(this.h=!1,Ze(this,h[1]||"",!0),this.o=ks(h[2]||""),this.g=ks(h[3]||"",!0),Le(this,h[4]),this.l=ks(h[5]||"",!0),Ss(this,h[6]||"",!0),this.m=ks(h[7]||"")):(this.h=!1,this.i=new Cs(null,this.h))}Zt.prototype.toString=function(){var a=[],h=this.j;h&&a.push(As(h,Qe,!0),":");var m=this.g;return(m||h=="file")&&(a.push("//"),(h=this.o)&&a.push(As(h,Qe,!0),"@"),a.push(encodeURIComponent(String(m)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),m=this.s,m!=null&&a.push(":",String(m))),(m=this.l)&&(this.g&&m.charAt(0)!="/"&&a.push("/"),a.push(As(m,m.charAt(0)=="/"?bs:vt,!0))),(m=this.i.toString())&&a.push("?",m),(m=this.m)&&a.push("#",As(m,$d)),a.join("")};function Bt(a){return new Zt(a)}function Ze(a,h,m){a.j=m?ks(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Le(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function Ss(a,h,m){h instanceof Cs?(a.i=h,iS(a.i,a.h)):(m||(h=As(h,jd)),a.i=new Cs(h,a.h))}function qe(a,h,m){a.i.set(h,m)}function mo(a){return qe(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function ks(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function As(a,h,m){return typeof a=="string"?(a=encodeURI(a).replace(h,Pe),m&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Pe(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Qe=/[#\/\?@]/g,vt=/[#\?:]/g,bs=/[#\?]/g,jd=/[#\?@]/g,$d=/#/g;function Cs(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function Ci(a){a.g||(a.g=new Map,a.h=0,a.i&&ri(a.i,function(h,m){a.add(decodeURIComponent(h.replace(/\+/g," ")),m)}))}t=Cs.prototype,t.add=function(a,h){Ci(this),this.i=null,a=po(this,a);var m=this.g.get(a);return m||this.g.set(a,m=[]),m.push(h),this.h+=1,this};function Tg(a,h){Ci(a),h=po(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function Ig(a,h){return Ci(a),h=po(a,h),a.g.has(h)}t.forEach=function(a,h){Ci(this),this.g.forEach(function(m,y){m.forEach(function(O){a.call(h,O,y,this)},this)},this)},t.na=function(){Ci(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),m=[];for(let y=0;y<h.length;y++){const O=a[y];for(let z=0;z<O.length;z++)m.push(h[y])}return m},t.V=function(a){Ci(this);let h=[];if(typeof a=="string")Ig(this,a)&&(h=h.concat(this.g.get(po(this,a))));else{a=Array.from(this.g.values());for(let m=0;m<a.length;m++)h=h.concat(a[m])}return h},t.set=function(a,h){return Ci(this),this.i=null,a=po(this,a),Ig(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},t.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function Sg(a,h,m){Tg(a,h),0<m.length&&(a.i=null,a.g.set(po(a,h),D(m)),a.h+=m.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var m=0;m<h.length;m++){var y=h[m];const z=encodeURIComponent(String(y)),G=this.V(y);for(y=0;y<G.length;y++){var O=z;G[y]!==""&&(O+="="+encodeURIComponent(String(G[y]))),a.push(O)}}return this.i=a.join("&")};function po(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function iS(a,h){h&&!a.j&&(Ci(a),a.i=null,a.g.forEach(function(m,y){var O=y.toLowerCase();y!=O&&(Tg(this,y),Sg(this,O,m))},a)),a.j=h}function sS(a,h){const m=new $n;if(l.Image){const y=new Image;y.onload=T(Ni,m,"TestLoadImage: loaded",!0,h,y),y.onerror=T(Ni,m,"TestLoadImage: error",!1,h,y),y.onabort=T(Ni,m,"TestLoadImage: abort",!1,h,y),y.ontimeout=T(Ni,m,"TestLoadImage: timeout",!1,h,y),l.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function oS(a,h){const m=new $n,y=new AbortController,O=setTimeout(()=>{y.abort(),Ni(m,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(z=>{clearTimeout(O),z.ok?Ni(m,"TestPingServer: ok",!0,h):Ni(m,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(O),Ni(m,"TestPingServer: error",!1,h)})}function Ni(a,h,m,y,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),y(m)}catch{}}function aS(){this.g=new It}function lS(a,h,m){const y=m||"";try{kt(a,function(O,z){let G=O;d(O)&&(G=Bn(O)),h.push(y+z+"="+encodeURIComponent(G))})}catch(O){throw h.push(y+"type="+encodeURIComponent("_badmap")),O}}function eu(a){this.l=a.Ub||null,this.j=a.eb||!1}N(eu,An),eu.prototype.g=function(){return new tu(this.l,this.j)},eu.prototype.i=function(a){return function(){return a}}({});function tu(a,h){ie.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(tu,ie),t=tu.prototype,t.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,Ea(this)},t.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||l).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,_a(this)),this.readyState=0},t.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Ea(this)),this.g&&(this.readyState=3,Ea(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;kg(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function kg(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}t.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?_a(this):Ea(this),this.readyState==3&&kg(this)}},t.Ra=function(a){this.g&&(this.response=this.responseText=a,_a(this))},t.Qa=function(a){this.g&&(this.response=a,_a(this))},t.ga=function(){this.g&&_a(this)};function _a(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Ea(a)}t.setRequestHeader=function(a,h){this.u.append(a,h)},t.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var m=h.next();!m.done;)m=m.value,a.push(m[0]+": "+m[1]),m=h.next();return a.join(`\r
`)};function Ea(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(tu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Ag(a){let h="";return j(a,function(m,y){h+=y,h+=":",h+=m,h+=`\r
`}),h}function Hd(a,h,m){e:{for(y in m){var y=!1;break e}y=!0}y||(m=Ag(m),typeof a=="string"?m!=null&&encodeURIComponent(String(m)):qe(a,h,m))}function mt(a){ie.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(mt,ie);var uS=/^https?$/i,cS=["POST","PUT"];t=mt.prototype,t.Ha=function(a){this.J=a},t.ea=function(a,h,m,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():_r.g(),this.v=this.o?Or(this.o):Or(_r),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(z){bg(this,z);return}if(a=m||"",m=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var O in y)m.set(O,y[O]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const z of y.keys())m.set(z,y.get(z));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(m.keys()).find(z=>z.toLowerCase()=="content-type"),O=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call(cS,h,void 0))||y||O||m.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[z,G]of m)this.g.setRequestHeader(z,G);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Rg(this),this.u=!0,this.g.send(a),this.u=!1}catch(z){bg(this,z)}};function bg(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,Cg(a),nu(a)}function Cg(a){a.A||(a.A=!0,se(a,"complete"),se(a,"error"))}t.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,se(this,"complete"),se(this,"abort"),nu(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),nu(this,!0)),mt.aa.N.call(this)},t.Ea=function(){this.s||(this.B||this.u||this.j?Ng(this):this.bb())},t.bb=function(){Ng(this)};function Ng(a){if(a.h&&typeof o<"u"&&(!a.v[1]||ii(a)!=4||a.Z()!=2)){if(a.u&&ii(a)==4)Ve(a.Ea,0,a);else if(se(a,"readystatechange"),ii(a)==4){a.h=!1;try{const G=a.Z();e:switch(G){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var m;if(!(m=h)){var y;if(y=G===0){var O=String(a.D).match(Er)[1]||null;!O&&l.self&&l.self.location&&(O=l.self.location.protocol.slice(0,-1)),y=!uS.test(O?O.toLowerCase():"")}m=y}if(m)se(a,"complete"),se(a,"success");else{a.m=6;try{var z=2<ii(a)?a.g.statusText:""}catch{z=""}a.l=z+" ["+a.Z()+"]",Cg(a)}}finally{nu(a)}}}}function nu(a,h){if(a.g){Rg(a);const m=a.g,y=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||se(a,"ready");try{m.onreadystatechange=y}catch{}}}function Rg(a){a.I&&(l.clearTimeout(a.I),a.I=null)}t.isActive=function(){return!!this.g};function ii(a){return a.g?a.g.readyState:0}t.Z=function(){try{return 2<ii(this)?this.g.status:-1}catch{return-1}},t.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),xr(h)}};function Pg(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function dS(a){const h={};a=(a.g&&2<=ii(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(_(a[y]))continue;var m=C(a[y]);const O=m[0];if(m=m[1],typeof m!="string")continue;m=m.trim();const z=h[O]||[];h[O]=z,z.push(m)}E(h,function(y){return y.join(", ")})}t.Ba=function(){return this.m},t.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function wa(a,h,m){return m&&m.internalChannelParams&&m.internalChannelParams[a]||h}function Dg(a){this.Aa=0,this.i=[],this.j=new $n,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=wa("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=wa("baseRetryDelayMs",5e3,a),this.cb=wa("retryDelaySeedMs",1e4,a),this.Wa=wa("forwardChannelMaxRetries",2,a),this.wa=wa("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new S(a&&a.concurrentRequestLimit),this.Da=new aS,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}t=Dg.prototype,t.la=8,t.G=1,t.connect=function(a,h,m,y){st(0),this.W=a,this.H=h||{},m&&y!==void 0&&(this.H.OSID=m,this.H.OAID=y),this.F=this.X,this.I=Bg(this,null,this.W),iu(this)};function Wd(a){if(xg(a),a.G==3){var h=a.U++,m=Bt(a.I);if(qe(m,"SID",a.K),qe(m,"RID",h),qe(m,"TYPE","terminate"),Ta(a,m),h=new nr(a,a.j,h),h.L=2,h.v=mo(Bt(m)),m=!1,l.navigator&&l.navigator.sendBeacon)try{m=l.navigator.sendBeacon(h.v.toString(),"")}catch{}!m&&l.Image&&(new Image().src=h.v,m=!0),m||(h.g=jg(h.j,null),h.g.ea(h.v)),h.F=Date.now(),X(h)}Ug(a)}function ru(a){a.g&&(Kd(a),a.g.cancel(),a.g=null)}function xg(a){ru(a),a.u&&(l.clearTimeout(a.u),a.u=null),su(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function iu(a){if(!H(a.h)&&!a.s){a.s=!0;var h=a.Ga;Oe||ae(),q||(Oe(),q=!0),Z.add(h,a),a.B=0}}function hS(a,h){return Q(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=jn(g(a.Ga,a,h),zg(a,a.B)),a.B++,!0)}t.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const O=new nr(this,this.j,a);let z=this.o;if(this.S&&(z?(z=v(z),I(z,this.S)):z=this.S),this.m!==null||this.O||(O.H=z,z=null),this.P)e:{for(var h=0,m=0;m<this.i.length;m++){t:{var y=this.i[m];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=m;break e}if(h===4096||m===this.i.length-1){h=m+1;break e}}h=1e3}else h=1e3;h=Mg(this,O,h),m=Bt(this.I),qe(m,"RID",a),qe(m,"CVER",22),this.D&&qe(m,"X-HTTP-Session-Id",this.D),Ta(this,m),z&&(this.O?h="headers="+encodeURIComponent(String(Ag(z)))+"&"+h:this.m&&Hd(m,this.m,z)),Fe(this.h,O),this.Ua&&qe(m,"TYPE","init"),this.P?(qe(m,"$req",h),qe(m,"SID","null"),O.T=!0,bi(O,m,null)):bi(O,m,h),this.G=2}}else this.G==3&&(a?Og(this,a):this.i.length==0||H(this.h)||Og(this))};function Og(a,h){var m;h?m=h.l:m=a.U++;const y=Bt(a.I);qe(y,"SID",a.K),qe(y,"RID",m),qe(y,"AID",a.T),Ta(a,y),a.m&&a.o&&Hd(y,a.m,a.o),m=new nr(a,a.j,m,a.B+1),a.m===null&&(m.H=a.o),h&&(a.i=h.D.concat(a.i)),h=Mg(a,m,1e3),m.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Fe(a.h,m),bi(m,y,h)}function Ta(a,h){a.H&&j(a.H,function(m,y){qe(h,y,m)}),a.l&&kt({},function(m,y){qe(h,y,m)})}function Mg(a,h,m){m=Math.min(a.i.length,m);var y=a.l?g(a.l.Na,a.l,a):null;e:{var O=a.i;let z=-1;for(;;){const G=["count="+m];z==-1?0<m?(z=O[0].g,G.push("ofs="+z)):z=0:G.push("ofs="+z);let Ke=!0;for(let jt=0;jt<m;jt++){let Me=O[jt].g;const en=O[jt].map;if(Me-=z,0>Me)z=Math.max(0,O[jt].g-100),Ke=!1;else try{lS(en,G,"req"+Me+"_")}catch{y&&y(en)}}if(Ke){y=G.join("&");break e}}}return a=a.i.splice(0,m),h.D=a,y}function Lg(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;Oe||ae(),q||(Oe(),q=!0),Z.add(h,a),a.v=0}}function qd(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=jn(g(a.Fa,a),zg(a,a.v)),a.v++,!0)}t.Fa=function(){if(this.u=null,Vg(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=jn(g(this.ab,this),a)}},t.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,st(10),ru(this),Vg(this))};function Kd(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function Vg(a){a.g=new nr(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=Bt(a.qa);qe(h,"RID","rpc"),qe(h,"SID",a.K),qe(h,"AID",a.T),qe(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&qe(h,"TO",a.ja),qe(h,"TYPE","xmlhttp"),Ta(a,h),a.m&&a.o&&Hd(h,a.m,a.o),a.L&&(a.g.I=a.L);var m=a.g;a=a.ia,m.L=1,m.v=mo(Bt(h)),m.m=null,m.P=!0,ni(m,a)}t.Za=function(){this.C!=null&&(this.C=null,ru(this),qd(this),st(19))};function su(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function Fg(a,h){var m=null;if(a.g==h){su(a),Kd(a),a.g=null;var y=2}else if(ge(a.h,h))m=h.D,K(a.h,h),y=1;else return;if(a.G!=0){if(h.o)if(y==1){m=h.m?h.m.length:0,h=Date.now()-h.F;var O=a.B;y=Mr(),se(y,new yr(y,m)),iu(a)}else Lg(a);else if(O=h.s,O==3||O==0&&0<h.X||!(y==1&&hS(a,h)||y==2&&qd(a)))switch(m&&0<m.length&&(h=a.h,h.i=h.i.concat(m)),O){case 1:Ns(a,5);break;case 4:Ns(a,10);break;case 3:Ns(a,6);break;default:Ns(a,2)}}}function zg(a,h){let m=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(m*=2),m*h}function Ns(a,h){if(a.j.info("Error code "+h),h==2){var m=g(a.fb,a),y=a.Xa;const O=!y;y=new Zt(y||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Ze(y,"https"),mo(y),O?sS(y.toString(),m):oS(y.toString(),m)}else st(2);a.G=0,a.l&&a.l.sa(h),Ug(a),xg(a)}t.fb=function(a){a?(this.j.info("Successfully pinged google.com"),st(2)):(this.j.info("Failed to ping google.com"),st(1))};function Ug(a){if(a.G=0,a.ka=[],a.l){const h=We(a.h);(h.length!=0||a.i.length!=0)&&(F(a.ka,h),F(a.ka,a.i),a.h.i.length=0,D(a.i),a.i.length=0),a.l.ra()}}function Bg(a,h,m){var y=m instanceof Zt?Bt(m):new Zt(m);if(y.g!="")h&&(y.g=h+"."+y.g),Le(y,y.s);else{var O=l.location;y=O.protocol,h=h?h+"."+O.hostname:O.hostname,O=+O.port;var z=new Zt(null);y&&Ze(z,y),h&&(z.g=h),O&&Le(z,O),m&&(z.l=m),y=z}return m=a.D,h=a.ya,m&&h&&qe(y,m,h),qe(y,"VER",a.la),Ta(a,y),y}function jg(a,h,m){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new mt(new eu({eb:m})):new mt(a.pa),h.Ha(a.J),h}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function $g(){}t=$g.prototype,t.ua=function(){},t.ta=function(){},t.sa=function(){},t.ra=function(){},t.isActive=function(){return!0},t.Na=function(){};function ou(){}ou.prototype.g=function(a,h){return new Hn(a,h)};function Hn(a,h){ie.call(this),this.g=new Dg(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!_(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!_(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new go(this)}N(Hn,ie),Hn.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Hn.prototype.close=function(){Wd(this.g)},Hn.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var m={};m.__data__=a,a=m}else this.u&&(m={},m.__data__=Bn(a),a=m);h.i.push(new rr(h.Ya++,a)),h.G==3&&iu(h)},Hn.prototype.N=function(){this.g.l=null,delete this.j,Wd(this.g),delete this.g,Hn.aa.N.call(this)};function Hg(a){bn.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const m in h){a=m;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}N(Hg,bn);function Wg(){ei.call(this),this.status=1}N(Wg,ei);function go(a){this.g=a}N(go,$g),go.prototype.ua=function(){se(this.g,"a")},go.prototype.ta=function(a){se(this.g,new Hg(a))},go.prototype.sa=function(a){se(this.g,new Wg)},go.prototype.ra=function(){se(this.g,"b")},ou.prototype.createWebChannel=ou.prototype.g,Hn.prototype.send=Hn.prototype.o,Hn.prototype.open=Hn.prototype.m,Hn.prototype.close=Hn.prototype.close,DT=function(){return new ou},PT=function(){return Mr()},RT=Yt,Qf={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Ai.NO_ERROR=0,Ai.TIMEOUT=8,Ai.HTTP_ERROR=6,Yu=Ai,Vr.COMPLETE="complete",NT=Vr,mr.EventType=yn,yn.OPEN="a",yn.CLOSE="b",yn.ERROR="c",yn.MESSAGE="d",ie.prototype.listen=ie.prototype.K,za=mr,mt.prototype.listenOnce=mt.prototype.L,mt.prototype.getLastError=mt.prototype.Ka,mt.prototype.getLastErrorCode=mt.prototype.Ba,mt.prototype.getStatus=mt.prototype.Z,mt.prototype.getResponseJson=mt.prototype.Oa,mt.prototype.getResponseText=mt.prototype.oa,mt.prototype.send=mt.prototype.ea,mt.prototype.setWithCredentials=mt.prototype.Ha,CT=mt}).apply(typeof Au<"u"?Au:typeof self<"u"?self:typeof window<"u"?window:{});const Ov="@firebase/firestore",Mv="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let on=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};on.UNAUTHENTICATED=new on(null),on.GOOGLE_CREDENTIALS=new on("google-credentials-uid"),on.FIRST_PARTY=new on("first-party-uid"),on.MOCK_USER=new on("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let fa="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xs=new hd("@firebase/firestore");function Eo(){return Xs.logLevel}function J(t,...e){if(Xs.logLevel<=Ne.DEBUG){const n=e.map(Ap);Xs.debug(`Firestore (${fa}): ${t}`,...n)}}function Ei(t,...e){if(Xs.logLevel<=Ne.ERROR){const n=e.map(Ap);Xs.error(`Firestore (${fa}): ${t}`,...n)}}function us(t,...e){if(Xs.logLevel<=Ne.WARN){const n=e.map(Ap);Xs.warn(`Firestore (${fa}): ${t}`,...n)}}function Ap(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function me(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,xT(t,r,n)}function xT(t,e,n){let r=`FIRESTORE (${fa}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw Ei(r),new Error(r)}function Ue(t,e,n,r){let i="Unexpected state";typeof n=="string"?i=n:r=n,t||xT(e,i,r)}function we(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Y extends er{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Us{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OT{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class NR{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(on.UNAUTHENTICATED))}shutdown(){}}class RR{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class PR{constructor(e){this.t=e,this.currentUser=on.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){Ue(this.o===void 0,42304);let r=this.i;const i=u=>this.i!==r?(r=this.i,n(u)):Promise.resolve();let s=new Us;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Us,e.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},l=u=>{J("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>l(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(J("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Us)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(J("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Ue(typeof r.accessToken=="string",31837,{l:r}),new OT(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return Ue(e===null||typeof e=="string",2055,{h:e}),new on(e)}}class DR{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=on.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class xR{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new DR(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(on.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Lv{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class OR{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,qn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){Ue(this.o===void 0,3512);const r=s=>{s.error!=null&&J("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const o=s.token!==this.m;return this.m=s.token,J("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};const i=s=>{J("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):J("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Lv(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(Ue(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new Lv(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function MR(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function MT(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bp{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=MR(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<n&&(r+=e.charAt(i[s]%62))}return r}}function Se(t,e){return t<e?-1:t>e?1:0}function Xf(t,e){let n=0;for(;n<t.length&&n<e.length;){const r=t.codePointAt(n),i=e.codePointAt(n);if(r!==i){if(r<128&&i<128)return Se(r,i);{const s=MT(),o=LR(s.encode(Vv(t,n)),s.encode(Vv(e,n)));return o!==0?o:Se(r,i)}}n+=r>65535?2:1}return Se(t.length,e.length)}function Vv(t,e){return t.codePointAt(e)>65535?t.substring(e,e+2):t.substring(e,e+1)}function LR(t,e){for(let n=0;n<t.length&&n<e.length;++n)if(t[n]!==e[n])return Se(t[n],e[n]);return Se(t.length,e.length)}function na(t,e,n){return t.length===e.length&&t.every((r,i)=>n(r,e[i]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fv="__name__";class Br{constructor(e,n,r){n===void 0?n=0:n>e.length&&me(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&me(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Br.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Br?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let i=0;i<r;i++){const s=Br.compareSegments(e.get(i),n.get(i));if(s!==0)return s}return Se(e.length,n.length)}static compareSegments(e,n){const r=Br.isNumericId(e),i=Br.isNumericId(n);return r&&!i?-1:!r&&i?1:r&&i?Br.extractNumericId(e).compare(Br.extractNumericId(n)):Xf(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return is.fromString(e.substring(4,e.length-2))}}class Xe extends Br{construct(e,n,r){return new Xe(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new Y(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(i=>i.length>0))}return new Xe(n)}static emptyPath(){return new Xe([])}}const VR=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Wt extends Br{construct(e,n,r){return new Wt(e,n,r)}static isValidIdentifier(e){return VR.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Wt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Fv}static keyField(){return new Wt([Fv])}static fromServerFormat(e){const n=[];let r="",i=0;const s=()=>{if(r.length===0)throw new Y(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new Y(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Y(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else l==="`"?(o=!o,i++):l!=="."||o?(r+=l,i++):(s(),i++)}if(s(),o)throw new Y(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Wt(n)}static emptyPath(){return new Wt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class le{constructor(e){this.path=e}static fromPath(e){return new le(Xe.fromString(e))}static fromName(e){return new le(Xe.fromString(e).popFirst(5))}static empty(){return new le(Xe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Xe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Xe.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new le(new Xe(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LT(t,e,n){if(!n)throw new Y(B.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function FR(t,e,n,r){if(e===!0&&r===!0)throw new Y(B.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function zv(t){if(!le.isDocumentKey(t))throw new Y(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Uv(t){if(le.isDocumentKey(t))throw new Y(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function VT(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function vd(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":me(12329,{type:typeof t})}function Gr(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Y(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=vd(t);throw new Y(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nt(t,e){const n={typeString:t};return e&&(n.value=e),n}function Kl(t,e){if(!VT(t))throw new Y(B.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(i&&typeof o!==i){n=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){n=`Expected '${r}' field to equal '${s.value}'`;break}}if(n)throw new Y(B.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bv=-62135596800,jv=1e6;class tt{static now(){return tt.fromMillis(Date.now())}static fromDate(e){return tt.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*jv);return new tt(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new Y(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new Y(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<Bv)throw new Y(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Y(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/jv}_compareTo(e){return this.seconds===e.seconds?Se(this.nanoseconds,e.nanoseconds):Se(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:tt._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Kl(e,tt._jsonSchema))return new tt(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Bv;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}tt._jsonSchemaVersion="firestore/timestamp/1.0",tt._jsonSchema={type:Nt("string",tt._jsonSchemaVersion),seconds:Nt("number"),nanoseconds:Nt("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _e{static fromTimestamp(e){return new _e(e)}static min(){return new _e(new tt(0,0))}static max(){return new _e(new tt(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Al=-1;function zR(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,i=_e.fromTimestamp(r===1e9?new tt(n+1,0):new tt(n,r));return new cs(i,le.empty(),e)}function UR(t){return new cs(t.readTime,t.key,Al)}class cs{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new cs(_e.min(),le.empty(),Al)}static max(){return new cs(_e.max(),le.empty(),Al)}}function BR(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=le.comparator(t.documentKey,e.documentKey),n!==0?n:Se(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jR="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class $R{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ma(t){if(t.code!==B.FAILED_PRECONDITION||t.message!==jR)throw t;J("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ${constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&me(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new $((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(n,s).next(r,i)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof $?n:$.resolve(n)}catch(n){return $.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):$.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):$.reject(n)}static resolve(e){return new $((n,r)=>{n(e)})}static reject(e){return new $((n,r)=>{r(e)})}static waitFor(e){return new $((n,r)=>{let i=0,s=0,o=!1;e.forEach(l=>{++i,l.next(()=>{++s,o&&s===i&&n()},u=>r(u))}),o=!0,s===i&&n()})}static or(e){let n=$.resolve(!1);for(const r of e)n=n.next(i=>i?$.resolve(i):r());return n}static forEach(e,n){const r=[];return e.forEach((i,s)=>{r.push(n.call(this,i,s))}),this.waitFor(r)}static mapArray(e,n){return new $((r,i)=>{const s=e.length,o=new Array(s);let l=0;for(let u=0;u<s;u++){const d=u;n(e[d]).next(f=>{o[d]=f,++l,l===s&&r(o)},f=>i(f))}})}static doWhile(e,n){return new $((r,i)=>{const s=()=>{e()===!0?n().next(()=>{s()},i):r()};s()})}}function HR(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function pa(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _d{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this._e(r),this.ae=r=>n.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}_d.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cp=-1;function Ed(t){return t==null}function Mc(t){return t===0&&1/t==-1/0}function WR(t){return typeof t=="number"&&Number.isInteger(t)&&!Mc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FT="";function qR(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=$v(e)),e=KR(t.get(n),e);return $v(e)}function KR(t,e){let n=e;const r=t.length;for(let i=0;i<r;i++){const s=t.charAt(i);switch(s){case"\0":n+="";break;case FT:n+="";break;default:n+=s}}return n}function $v(t){return t+FT+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hv(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Ts(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function zT(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ut{constructor(e,n){this.comparator=e,this.root=n||Ht.EMPTY}insert(e,n){return new ut(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Ht.BLACK,null,null))}remove(e){return new ut(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ht.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return n+r.left.size;i<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new bu(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new bu(this.root,e,this.comparator,!1)}getReverseIterator(){return new bu(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new bu(this.root,e,this.comparator,!0)}}class bu{constructor(e,n,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=n?r(e.key,n):1,n&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ht{constructor(e,n,r,i,s){this.key=e,this.value=n,this.color=r??Ht.RED,this.left=i??Ht.EMPTY,this.right=s??Ht.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,i,s){return new Ht(e??this.key,n??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,n,r),null):s===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(e,n,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Ht.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,i=this;if(n(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(e,i.key)===0){if(i.right.isEmpty())return Ht.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ht.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ht.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw me(43730,{key:this.key,value:this.value});if(this.right.isRed())throw me(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw me(27949);return e+(this.isRed()?0:1)}}Ht.EMPTY=null,Ht.RED=!0,Ht.BLACK=!1;Ht.EMPTY=new class{constructor(){this.size=0}get key(){throw me(57766)}get value(){throw me(16141)}get color(){throw me(16727)}get left(){throw me(29726)}get right(){throw me(36894)}copy(e,n,r,i,s){return this}insert(e,n,r){return new Ht(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot{constructor(e){this.comparator=e,this.data=new ut(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;n(i.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Wv(this.data.getIterator())}getIteratorFrom(e){return new Wv(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof Ot)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Ot(this.comparator);return n.data=e,n}}class Wv{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gn{constructor(e){this.fields=e,e.sort(Wt.comparator)}static empty(){return new Gn([])}unionWith(e){let n=new Ot(Wt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new Gn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return na(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UT extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new UT("Invalid base64 string: "+s):s}}(e);return new Qt(n)}static fromUint8Array(e){const n=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new Qt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Se(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Qt.EMPTY_BYTE_STRING=new Qt("");const GR=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ds(t){if(Ue(!!t,39018),typeof t=="string"){let e=0;const n=GR.exec(t);if(Ue(!!n,46558,{timestamp:t}),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:_t(t.seconds),nanos:_t(t.nanos)}}function _t(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function hs(t){return typeof t=="string"?Qt.fromBase64String(t):Qt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BT="server_timestamp",jT="__type__",$T="__previous_value__",HT="__local_write_time__";function Np(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[jT])===null||n===void 0?void 0:n.stringValue)===BT}function wd(t){const e=t.mapValue.fields[$T];return Np(e)?wd(e):e}function bl(t){const e=ds(t.mapValue.fields[HT].timestampValue);return new tt(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QR{constructor(e,n,r,i,s,o,l,u,d,f){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=f}}const Lc="(default)";class Cl{constructor(e,n){this.projectId=e,this.database=n||Lc}static empty(){return new Cl("","")}get isDefaultDatabase(){return this.database===Lc}isEqual(e){return e instanceof Cl&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WT="__type__",XR="__max__",Cu={mapValue:{}},qT="__vector__",Vc="value";function fs(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Np(t)?4:JR(t)?9007199254740991:YR(t)?10:11:me(28295,{value:t})}function Zr(t,e){if(t===e)return!0;const n=fs(t);if(n!==fs(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return bl(t).isEqual(bl(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const o=ds(i.timestampValue),l=ds(s.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(i,s){return hs(i.bytesValue).isEqual(hs(s.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(i,s){return _t(i.geoPointValue.latitude)===_t(s.geoPointValue.latitude)&&_t(i.geoPointValue.longitude)===_t(s.geoPointValue.longitude)}(t,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return _t(i.integerValue)===_t(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const o=_t(i.doubleValue),l=_t(s.doubleValue);return o===l?Mc(o)===Mc(l):isNaN(o)&&isNaN(l)}return!1}(t,e);case 9:return na(t.arrayValue.values||[],e.arrayValue.values||[],Zr);case 10:case 11:return function(i,s){const o=i.mapValue.fields||{},l=s.mapValue.fields||{};if(Hv(o)!==Hv(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!Zr(o[u],l[u])))return!1;return!0}(t,e);default:return me(52216,{left:t})}}function Nl(t,e){return(t.values||[]).find(n=>Zr(n,e))!==void 0}function ra(t,e){if(t===e)return 0;const n=fs(t),r=fs(e);if(n!==r)return Se(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return Se(t.booleanValue,e.booleanValue);case 2:return function(s,o){const l=_t(s.integerValue||s.doubleValue),u=_t(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1}(t,e);case 3:return qv(t.timestampValue,e.timestampValue);case 4:return qv(bl(t),bl(e));case 5:return Xf(t.stringValue,e.stringValue);case 6:return function(s,o){const l=hs(s),u=hs(o);return l.compareTo(u)}(t.bytesValue,e.bytesValue);case 7:return function(s,o){const l=s.split("/"),u=o.split("/");for(let d=0;d<l.length&&d<u.length;d++){const f=Se(l[d],u[d]);if(f!==0)return f}return Se(l.length,u.length)}(t.referenceValue,e.referenceValue);case 8:return function(s,o){const l=Se(_t(s.latitude),_t(o.latitude));return l!==0?l:Se(_t(s.longitude),_t(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Kv(t.arrayValue,e.arrayValue);case 10:return function(s,o){var l,u,d,f;const p=s.fields||{},g=o.fields||{},T=(l=p[Vc])===null||l===void 0?void 0:l.arrayValue,N=(u=g[Vc])===null||u===void 0?void 0:u.arrayValue,D=Se(((d=T==null?void 0:T.values)===null||d===void 0?void 0:d.length)||0,((f=N==null?void 0:N.values)===null||f===void 0?void 0:f.length)||0);return D!==0?D:Kv(T,N)}(t.mapValue,e.mapValue);case 11:return function(s,o){if(s===Cu.mapValue&&o===Cu.mapValue)return 0;if(s===Cu.mapValue)return 1;if(o===Cu.mapValue)return-1;const l=s.fields||{},u=Object.keys(l),d=o.fields||{},f=Object.keys(d);u.sort(),f.sort();for(let p=0;p<u.length&&p<f.length;++p){const g=Xf(u[p],f[p]);if(g!==0)return g;const T=ra(l[u[p]],d[f[p]]);if(T!==0)return T}return Se(u.length,f.length)}(t.mapValue,e.mapValue);default:throw me(23264,{le:n})}}function qv(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return Se(t,e);const n=ds(t),r=ds(e),i=Se(n.seconds,r.seconds);return i!==0?i:Se(n.nanos,r.nanos)}function Kv(t,e){const n=t.values||[],r=e.values||[];for(let i=0;i<n.length&&i<r.length;++i){const s=ra(n[i],r[i]);if(s)return s}return Se(n.length,r.length)}function ia(t){return Yf(t)}function Yf(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=ds(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return hs(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return le.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",i=!0;for(const s of n.values||[])i?i=!1:r+=",",r+=Yf(s);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let i="{",s=!0;for(const o of r)s?s=!1:i+=",",i+=`${o}:${Yf(n.fields[o])}`;return i+"}"}(t.mapValue):me(61005,{value:t})}function Ju(t){switch(fs(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=wd(t);return e?16+Ju(e):16;case 5:return 2*t.stringValue.length;case 6:return hs(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,s)=>i+Ju(s),0)}(t.arrayValue);case 10:case 11:return function(r){let i=0;return Ts(r.fields,(s,o)=>{i+=s.length+Ju(o)}),i}(t.mapValue);default:throw me(13486,{value:t})}}function Gv(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Jf(t){return!!t&&"integerValue"in t}function Rp(t){return!!t&&"arrayValue"in t}function Qv(t){return!!t&&"nullValue"in t}function Xv(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Zu(t){return!!t&&"mapValue"in t}function YR(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[WT])===null||n===void 0?void 0:n.stringValue)===qT}function el(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return Ts(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=el(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=el(t.arrayValue.values[n]);return e}return Object.assign({},t)}function JR(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===XR}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dn{constructor(e){this.value=e}static empty(){return new Dn({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Zu(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=el(n)}setAll(e){let n=Wt.emptyPath(),r={},i=[];e.forEach((o,l)=>{if(!n.isImmediateParentOf(l)){const u=this.getFieldsMap(n);this.applyChanges(u,r,i),r={},i=[],n=l.popLast()}o?r[l.lastSegment()]=el(o):i.push(l.lastSegment())});const s=this.getFieldsMap(n);this.applyChanges(s,r,i)}delete(e){const n=this.field(e.popLast());Zu(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Zr(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=n.mapValue.fields[e.get(r)];Zu(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=i),n=i}return n.mapValue.fields}applyChanges(e,n,r){Ts(n,(i,s)=>e[i]=s);for(const i of r)delete e[i]}clone(){return new Dn(el(this.value))}}function KT(t){const e=[];return Ts(t.fields,(n,r)=>{const i=new Wt([n]);if(Zu(r)){const s=KT(r.mapValue).fields;if(s.length===0)e.push(i);else for(const o of s)e.push(i.child(o))}else e.push(i)}),new Gn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class un{constructor(e,n,r,i,s,o,l){this.key=e,this.documentType=n,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=l}static newInvalidDocument(e){return new un(e,0,_e.min(),_e.min(),_e.min(),Dn.empty(),0)}static newFoundDocument(e,n,r,i){return new un(e,1,n,_e.min(),r,i,0)}static newNoDocument(e,n){return new un(e,2,n,_e.min(),_e.min(),Dn.empty(),0)}static newUnknownDocument(e,n){return new un(e,3,n,_e.min(),_e.min(),Dn.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(_e.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Dn.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Dn.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=_e.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof un&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new un(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fc{constructor(e,n){this.position=e,this.inclusive=n}}function Yv(t,e,n){let r=0;for(let i=0;i<t.position.length;i++){const s=e[i],o=t.position[i];if(s.field.isKeyField()?r=le.comparator(le.fromName(o.referenceValue),n.key):r=ra(o,n.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Jv(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Zr(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rl{constructor(e,n="asc"){this.field=e,this.dir=n}}function ZR(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GT{}class Ct extends GT{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new tP(e,n,r):n==="array-contains"?new iP(e,r):n==="in"?new sP(e,r):n==="not-in"?new oP(e,r):n==="array-contains-any"?new aP(e,r):new Ct(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new nP(e,r):new rP(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(ra(n,this.value)):n!==null&&fs(this.value)===fs(n)&&this.matchesComparison(ra(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return me(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Pr extends GT{constructor(e,n){super(),this.filters=e,this.op=n,this.he=null}static create(e,n){return new Pr(e,n)}matches(e){return QT(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function QT(t){return t.op==="and"}function XT(t){return eP(t)&&QT(t)}function eP(t){for(const e of t.filters)if(e instanceof Pr)return!1;return!0}function Zf(t){if(t instanceof Ct)return t.field.canonicalString()+t.op.toString()+ia(t.value);if(XT(t))return t.filters.map(e=>Zf(e)).join(",");{const e=t.filters.map(n=>Zf(n)).join(",");return`${t.op}(${e})`}}function YT(t,e){return t instanceof Ct?function(r,i){return i instanceof Ct&&r.op===i.op&&r.field.isEqual(i.field)&&Zr(r.value,i.value)}(t,e):t instanceof Pr?function(r,i){return i instanceof Pr&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,l)=>s&&YT(o,i.filters[l]),!0):!1}(t,e):void me(19439)}function JT(t){return t instanceof Ct?function(n){return`${n.field.canonicalString()} ${n.op} ${ia(n.value)}`}(t):t instanceof Pr?function(n){return n.op.toString()+" {"+n.getFilters().map(JT).join(" ,")+"}"}(t):"Filter"}class tP extends Ct{constructor(e,n,r){super(e,n,r),this.key=le.fromName(r.referenceValue)}matches(e){const n=le.comparator(e.key,this.key);return this.matchesComparison(n)}}class nP extends Ct{constructor(e,n){super(e,"in",n),this.keys=ZT("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class rP extends Ct{constructor(e,n){super(e,"not-in",n),this.keys=ZT("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function ZT(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(r=>le.fromName(r.referenceValue))}class iP extends Ct{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Rp(n)&&Nl(n.arrayValue,this.value)}}class sP extends Ct{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Nl(this.value.arrayValue,n)}}class oP extends Ct{constructor(e,n){super(e,"not-in",n)}matches(e){if(Nl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!Nl(this.value.arrayValue,n)}}class aP extends Ct{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Rp(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>Nl(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lP{constructor(e,n=null,r=[],i=[],s=null,o=null,l=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=l,this.Pe=null}}function Zv(t,e=null,n=[],r=[],i=null,s=null,o=null){return new lP(t,e,n,r,i,s,o)}function Pp(t){const e=we(t);if(e.Pe===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Zf(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),Ed(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>ia(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>ia(r)).join(",")),e.Pe=n}return e.Pe}function Dp(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!ZR(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!YT(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Jv(t.startAt,e.startAt)&&Jv(t.endAt,e.endAt)}function em(t){return le.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ga{constructor(e,n=null,r=[],i=[],s=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=l,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function uP(t,e,n,r,i,s,o,l){return new ga(t,e,n,r,i,s,o,l)}function xp(t){return new ga(t)}function e_(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function eI(t){return t.collectionGroup!==null}function tl(t){const e=we(t);if(e.Te===null){e.Te=[];const n=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),n.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new Ot(Wt.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(d=>{d.isInequality()&&(l=l.add(d.field))})}),l})(e).forEach(s=>{n.has(s.canonicalString())||s.isKeyField()||e.Te.push(new Rl(s,r))}),n.has(Wt.keyField().canonicalString())||e.Te.push(new Rl(Wt.keyField(),r))}return e.Te}function Qr(t){const e=we(t);return e.Ie||(e.Ie=cP(e,tl(t))),e.Ie}function cP(t,e){if(t.limitType==="F")return Zv(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(i=>{const s=i.dir==="desc"?"asc":"desc";return new Rl(i.field,s)});const n=t.endAt?new Fc(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Fc(t.startAt.position,t.startAt.inclusive):null;return Zv(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function tm(t,e){const n=t.filters.concat([e]);return new ga(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function nm(t,e,n){return new ga(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Td(t,e){return Dp(Qr(t),Qr(e))&&t.limitType===e.limitType}function tI(t){return`${Pp(Qr(t))}|lt:${t.limitType}`}function wo(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(i=>JT(i)).join(", ")}]`),Ed(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(i=>ia(i)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(i=>ia(i)).join(",")),`Target(${r})`}(Qr(t))}; limitType=${t.limitType})`}function Id(t,e){return e.isFoundDocument()&&function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):le.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(t,e)&&function(r,i){for(const s of tl(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(t,e)&&function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0}(t,e)&&function(r,i){return!(r.startAt&&!function(o,l,u){const d=Yv(o,l,u);return o.inclusive?d<=0:d<0}(r.startAt,tl(r),i)||r.endAt&&!function(o,l,u){const d=Yv(o,l,u);return o.inclusive?d>=0:d>0}(r.endAt,tl(r),i))}(t,e)}function dP(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function nI(t){return(e,n)=>{let r=!1;for(const i of tl(t)){const s=hP(i,e,n);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function hP(t,e,n){const r=t.field.isKeyField()?le.comparator(e.key,n.key):function(s,o,l){const u=o.data.field(s),d=l.data.field(s);return u!==null&&d!==null?ra(u,d):me(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return me(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ao{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,n]);i.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[n]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Ts(this.inner,(n,r)=>{for(const[i,s]of r)e(i,s)})}isEmpty(){return zT(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fP=new ut(le.comparator);function wi(){return fP}const rI=new ut(le.comparator);function Ua(...t){let e=rI;for(const n of t)e=e.insert(n.key,n);return e}function iI(t){let e=rI;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Ls(){return nl()}function sI(){return nl()}function nl(){return new ao(t=>t.toString(),(t,e)=>t.isEqual(e))}const mP=new ut(le.comparator),pP=new Ot(le.comparator);function Re(...t){let e=pP;for(const n of t)e=e.add(n);return e}const gP=new Ot(Se);function yP(){return gP}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Op(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Mc(e)?"-0":e}}function oI(t){return{integerValue:""+t}}function vP(t,e){return WR(e)?oI(e):Op(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sd{constructor(){this._=void 0}}function _P(t,e,n){return t instanceof Pl?function(i,s){const o={fields:{[jT]:{stringValue:BT},[HT]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Np(s)&&(s=wd(s)),s&&(o.fields[$T]=s),{mapValue:o}}(n,e):t instanceof Dl?lI(t,e):t instanceof xl?uI(t,e):function(i,s){const o=aI(i,s),l=t_(o)+t_(i.Ee);return Jf(o)&&Jf(i.Ee)?oI(l):Op(i.serializer,l)}(t,e)}function EP(t,e,n){return t instanceof Dl?lI(t,e):t instanceof xl?uI(t,e):n}function aI(t,e){return t instanceof zc?function(r){return Jf(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}class Pl extends Sd{}class Dl extends Sd{constructor(e){super(),this.elements=e}}function lI(t,e){const n=cI(e);for(const r of t.elements)n.some(i=>Zr(i,r))||n.push(r);return{arrayValue:{values:n}}}class xl extends Sd{constructor(e){super(),this.elements=e}}function uI(t,e){let n=cI(e);for(const r of t.elements)n=n.filter(i=>!Zr(i,r));return{arrayValue:{values:n}}}class zc extends Sd{constructor(e,n){super(),this.serializer=e,this.Ee=n}}function t_(t){return _t(t.integerValue||t.doubleValue)}function cI(t){return Rp(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wP{constructor(e,n){this.field=e,this.transform=n}}function TP(t,e){return t.field.isEqual(e.field)&&function(r,i){return r instanceof Dl&&i instanceof Dl||r instanceof xl&&i instanceof xl?na(r.elements,i.elements,Zr):r instanceof zc&&i instanceof zc?Zr(r.Ee,i.Ee):r instanceof Pl&&i instanceof Pl}(t.transform,e.transform)}class IP{constructor(e,n){this.version=e,this.transformResults=n}}class ur{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new ur}static exists(e){return new ur(void 0,e)}static updateTime(e){return new ur(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function ec(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class kd{}function dI(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Mp(t.key,ur.none()):new Gl(t.key,t.data,ur.none());{const n=t.data,r=Dn.empty();let i=new Ot(Wt.comparator);for(let s of e.fields)if(!i.has(s)){let o=n.field(s);o===null&&s.length>1&&(s=s.popLast(),o=n.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new Is(t.key,r,new Gn(i.toArray()),ur.none())}}function SP(t,e,n){t instanceof Gl?function(i,s,o){const l=i.value.clone(),u=r_(i.fieldTransforms,s,o.transformResults);l.setAll(u),s.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):t instanceof Is?function(i,s,o){if(!ec(i.precondition,s))return void s.convertToUnknownDocument(o.version);const l=r_(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(hI(i)),u.setAll(l),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(t,e,n):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function rl(t,e,n,r){return t instanceof Gl?function(s,o,l,u){if(!ec(s.precondition,o))return l;const d=s.value.clone(),f=i_(s.fieldTransforms,u,o);return d.setAll(f),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof Is?function(s,o,l,u){if(!ec(s.precondition,o))return l;const d=i_(s.fieldTransforms,u,o),f=o.data;return f.setAll(hI(s)),f.setAll(d),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(p=>p.field))}(t,e,n,r):function(s,o,l){return ec(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l}(t,e,n)}function kP(t,e){let n=null;for(const r of t.fieldTransforms){const i=e.data.field(r.field),s=aI(r.transform,i||null);s!=null&&(n===null&&(n=Dn.empty()),n.set(r.field,s))}return n||null}function n_(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&na(r,i,(s,o)=>TP(s,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Gl extends kd{constructor(e,n,r,i=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Is extends kd{constructor(e,n,r,i,s=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function hI(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function r_(t,e,n){const r=new Map;Ue(t.length===n.length,32656,{Ae:n.length,Re:t.length});for(let i=0;i<n.length;i++){const s=t[i],o=s.transform,l=e.data.field(s.field);r.set(s.field,EP(o,l,n[i]))}return r}function i_(t,e,n){const r=new Map;for(const i of t){const s=i.transform,o=n.data.field(i.field);r.set(i.field,_P(s,o,e))}return r}class Mp extends kd{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class AP extends kd{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bP{constructor(e,n,r,i){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&SP(s,e,r[i])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=rl(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=rl(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=sI();return this.mutations.forEach(i=>{const s=e.get(i.key),o=s.overlayedDocument;let l=this.applyToLocalView(o,s.mutatedFields);l=n.has(i.key)?null:l;const u=dI(o,l);u!==null&&r.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(_e.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Re())}isEqual(e){return this.batchId===e.batchId&&na(this.mutations,e.mutations,(n,r)=>n_(n,r))&&na(this.baseMutations,e.baseMutations,(n,r)=>n_(n,r))}}class Lp{constructor(e,n,r,i){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=i}static from(e,n,r){Ue(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=function(){return mP}();const s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new Lp(e,n,r,i)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CP{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NP{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var At,De;function RP(t){switch(t){case B.OK:return me(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return me(15467,{code:t})}}function fI(t){if(t===void 0)return Ei("GRPC error has no .code"),B.UNKNOWN;switch(t){case At.OK:return B.OK;case At.CANCELLED:return B.CANCELLED;case At.UNKNOWN:return B.UNKNOWN;case At.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case At.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case At.INTERNAL:return B.INTERNAL;case At.UNAVAILABLE:return B.UNAVAILABLE;case At.UNAUTHENTICATED:return B.UNAUTHENTICATED;case At.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case At.NOT_FOUND:return B.NOT_FOUND;case At.ALREADY_EXISTS:return B.ALREADY_EXISTS;case At.PERMISSION_DENIED:return B.PERMISSION_DENIED;case At.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case At.ABORTED:return B.ABORTED;case At.OUT_OF_RANGE:return B.OUT_OF_RANGE;case At.UNIMPLEMENTED:return B.UNIMPLEMENTED;case At.DATA_LOSS:return B.DATA_LOSS;default:return me(39323,{code:t})}}(De=At||(At={}))[De.OK=0]="OK",De[De.CANCELLED=1]="CANCELLED",De[De.UNKNOWN=2]="UNKNOWN",De[De.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",De[De.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",De[De.NOT_FOUND=5]="NOT_FOUND",De[De.ALREADY_EXISTS=6]="ALREADY_EXISTS",De[De.PERMISSION_DENIED=7]="PERMISSION_DENIED",De[De.UNAUTHENTICATED=16]="UNAUTHENTICATED",De[De.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",De[De.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",De[De.ABORTED=10]="ABORTED",De[De.OUT_OF_RANGE=11]="OUT_OF_RANGE",De[De.UNIMPLEMENTED=12]="UNIMPLEMENTED",De[De.INTERNAL=13]="INTERNAL",De[De.UNAVAILABLE=14]="UNAVAILABLE",De[De.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PP=new is([4294967295,4294967295],0);function s_(t){const e=MT().encode(t),n=new bT;return n.update(e),new Uint8Array(n.digest())}function o_(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new is([n,r],0),new is([i,s],0)]}class Vp{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new Ba(`Invalid padding: ${n}`);if(r<0)throw new Ba(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Ba(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new Ba(`Invalid padding when bitmap length is 0: ${n}`);this.fe=8*e.length-n,this.ge=is.fromNumber(this.fe)}pe(e,n,r){let i=e.add(n.multiply(is.fromNumber(r)));return i.compare(PP)===1&&(i=new is([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const n=s_(e),[r,i]=o_(n);for(let s=0;s<this.hashCount;s++){const o=this.pe(r,i,s);if(!this.ye(o))return!1}return!0}static create(e,n,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new Vp(s,i,n);return r.forEach(l=>o.insert(l)),o}insert(e){if(this.fe===0)return;const n=s_(e),[r,i]=o_(n);for(let s=0;s<this.hashCount;s++){const o=this.pe(r,i,s);this.we(o)}}we(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class Ba extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ad{constructor(e,n,r,i,s){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const i=new Map;return i.set(e,Ql.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Ad(_e.min(),i,new ut(Se),wi(),Re())}}class Ql{constructor(e,n,r,i,s){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Ql(r,n,Re(),Re(),Re())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tc{constructor(e,n,r,i){this.Se=e,this.removedTargetIds=n,this.key=r,this.be=i}}class mI{constructor(e,n){this.targetId=e,this.De=n}}class pI{constructor(e,n,r=Qt.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=i}}class a_{constructor(){this.ve=0,this.Ce=l_(),this.Fe=Qt.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Re(),n=Re(),r=Re();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:n=n.add(i);break;case 1:r=r.add(i);break;default:me(38017,{changeType:s})}}),new Ql(this.Fe,this.Me,e,n,r)}ke(){this.xe=!1,this.Ce=l_()}qe(e,n){this.xe=!0,this.Ce=this.Ce.insert(e,n)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,Ue(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class DP{constructor(e){this.We=e,this.Ge=new Map,this.ze=wi(),this.je=Nu(),this.Je=Nu(),this.He=new ut(Se)}Ye(e){for(const n of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(n,e.be):this.Xe(n,e.key,e.be);for(const n of e.removedTargetIds)this.Xe(n,e.key,e.be)}et(e){this.forEachTarget(e,n=>{const r=this.tt(n);switch(e.state){case 0:this.nt(n)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(n);break;case 3:this.nt(n)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(n)&&(this.rt(n),r.Be(e.resumeToken));break;default:me(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.Ge.forEach((r,i)=>{this.nt(i)&&n(i)})}it(e){const n=e.targetId,r=e.De.count,i=this.st(n);if(i){const s=i.target;if(em(s))if(r===0){const o=new le(s.path);this.Xe(n,o,un.newNoDocument(o,_e.min()))}else Ue(r===1,20013,{expectedCount:r});else{const o=this.ot(n);if(o!==r){const l=this._t(e),u=l?this.ut(l,e,o):1;if(u!==0){this.rt(n);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(n,d)}}}}}_t(e){const n=e.De.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=n;let o,l;try{o=hs(r).toUint8Array()}catch(u){if(u instanceof UT)return us("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new Vp(o,i,s)}catch(u){return us(u instanceof Ba?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.fe===0?null:l}ut(e,n,r){return n.De.count===r-this.ht(e,n.targetId)?0:2}ht(e,n){const r=this.We.getRemoteKeysForTarget(n);let i=0;return r.forEach(s=>{const o=this.We.lt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(n,s,null),i++)}),i}Pt(e){const n=new Map;this.Ge.forEach((s,o)=>{const l=this.st(o);if(l){if(s.current&&em(l.target)){const u=new le(l.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,un.newNoDocument(u,e))}s.Ne&&(n.set(o,s.Le()),s.ke())}});let r=Re();this.Je.forEach((s,o)=>{let l=!0;o.forEachWhile(u=>{const d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(s))}),this.ze.forEach((s,o)=>o.setReadTime(e));const i=new Ad(e,n,this.He,this.ze,r);return this.ze=wi(),this.je=Nu(),this.Je=Nu(),this.He=new ut(Se),i}Ze(e,n){if(!this.nt(e))return;const r=this.It(e,n.key)?2:0;this.tt(e).qe(n.key,r),this.ze=this.ze.insert(n.key,n),this.je=this.je.insert(n.key,this.Tt(n.key).add(e)),this.Je=this.Je.insert(n.key,this.dt(n.key).add(e))}Xe(e,n,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,n)?i.qe(n,1):i.Qe(n),this.Je=this.Je.insert(n,this.dt(n).delete(e)),this.Je=this.Je.insert(n,this.dt(n).add(e)),r&&(this.ze=this.ze.insert(n,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const n=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let n=this.Ge.get(e);return n||(n=new a_,this.Ge.set(e,n)),n}dt(e){let n=this.Je.get(e);return n||(n=new Ot(Se),this.Je=this.Je.insert(e,n)),n}Tt(e){let n=this.je.get(e);return n||(n=new Ot(Se),this.je=this.je.insert(e,n)),n}nt(e){const n=this.st(e)!==null;return n||J("WatchChangeAggregator","Detected inactive target",e),n}st(e){const n=this.Ge.get(e);return n&&n.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new a_),this.We.getRemoteKeysForTarget(e).forEach(n=>{this.Xe(e,n,null)})}It(e,n){return this.We.getRemoteKeysForTarget(e).has(n)}}function Nu(){return new ut(le.comparator)}function l_(){return new ut(le.comparator)}const xP={asc:"ASCENDING",desc:"DESCENDING"},OP={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},MP={and:"AND",or:"OR"};class LP{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function rm(t,e){return t.useProto3Json||Ed(e)?e:{value:e}}function Uc(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function gI(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function VP(t,e){return Uc(t,e.toTimestamp())}function Xr(t){return Ue(!!t,49232),_e.fromTimestamp(function(n){const r=ds(n);return new tt(r.seconds,r.nanos)}(t))}function Fp(t,e){return im(t,e).canonicalString()}function im(t,e){const n=function(i){return new Xe(["projects",i.projectId,"databases",i.database])}(t).child("documents");return e===void 0?n:n.child(e)}function yI(t){const e=Xe.fromString(t);return Ue(TI(e),10190,{key:e.toString()}),e}function sm(t,e){return Fp(t.databaseId,e.path)}function Nh(t,e){const n=yI(e);if(n.get(1)!==t.databaseId.projectId)throw new Y(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new Y(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new le(_I(n))}function vI(t,e){return Fp(t.databaseId,e)}function FP(t){const e=yI(t);return e.length===4?Xe.emptyPath():_I(e)}function om(t){return new Xe(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function _I(t){return Ue(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function u_(t,e,n){return{name:sm(t,e),fields:n.value.mapValue.fields}}function zP(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:me(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(d,f){return d.useProto3Json?(Ue(f===void 0||typeof f=="string",58123),Qt.fromBase64String(f||"")):(Ue(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Qt.fromUint8Array(f||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&function(d){const f=d.code===void 0?B.UNKNOWN:fI(d.code);return new Y(f,d.message||"")}(o);n=new pI(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=Nh(t,r.document.name),s=Xr(r.document.updateTime),o=r.document.createTime?Xr(r.document.createTime):_e.min(),l=new Dn({mapValue:{fields:r.document.fields}}),u=un.newFoundDocument(i,s,o,l),d=r.targetIds||[],f=r.removedTargetIds||[];n=new tc(d,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=Nh(t,r.document),s=r.readTime?Xr(r.readTime):_e.min(),o=un.newNoDocument(i,s),l=r.removedTargetIds||[];n=new tc([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=Nh(t,r.document),s=r.removedTargetIds||[];n=new tc([],s,i,null)}else{if(!("filter"in e))return me(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,o=new NP(i,s),l=r.targetId;n=new mI(l,o)}}return n}function UP(t,e){let n;if(e instanceof Gl)n={update:u_(t,e.key,e.value)};else if(e instanceof Mp)n={delete:sm(t,e.key)};else if(e instanceof Is)n={update:u_(t,e.key,e.data),updateMask:QP(e.fieldMask)};else{if(!(e instanceof AP))return me(16599,{Rt:e.type});n={verify:sm(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(s,o){const l=o.transform;if(l instanceof Pl)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Dl)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof xl)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof zc)return{fieldPath:o.field.canonicalString(),increment:l.Ee};throw me(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:VP(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:me(27497)}(t,e.precondition)),n}function BP(t,e){return t&&t.length>0?(Ue(e!==void 0,14353),t.map(n=>function(i,s){let o=i.updateTime?Xr(i.updateTime):Xr(s);return o.isEqual(_e.min())&&(o=Xr(s)),new IP(o,i.transformResults||[])}(n,e))):[]}function jP(t,e){return{documents:[vI(t,e.path)]}}function $P(t,e){const n={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=vI(t,i);const s=function(d){if(d.length!==0)return wI(Pr.create(d,"and"))}(e.filters);s&&(n.structuredQuery.where=s);const o=function(d){if(d.length!==0)return d.map(f=>function(g){return{field:To(g.field),direction:qP(g.dir)}}(f))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const l=rm(t,e.limit);return l!==null&&(n.structuredQuery.limit=l),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{Vt:n,parent:i}}function HP(t){let e=FP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let i=null;if(r>0){Ue(r===1,65062);const f=n.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];n.where&&(s=function(p){const g=EI(p);return g instanceof Pr&&XT(g)?g.getFilters():[g]}(n.where));let o=[];n.orderBy&&(o=function(p){return p.map(g=>function(N){return new Rl(Io(N.field),function(F){switch(F){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(N.direction))}(g))}(n.orderBy));let l=null;n.limit&&(l=function(p){let g;return g=typeof p=="object"?p.value:p,Ed(g)?null:g}(n.limit));let u=null;n.startAt&&(u=function(p){const g=!!p.before,T=p.values||[];return new Fc(T,g)}(n.startAt));let d=null;return n.endAt&&(d=function(p){const g=!p.before,T=p.values||[];return new Fc(T,g)}(n.endAt)),uP(e,i,o,s,l,"F",u,d)}function WP(t,e){const n=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return me(28987,{purpose:i})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function EI(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Io(n.unaryFilter.field);return Ct.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Io(n.unaryFilter.field);return Ct.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Io(n.unaryFilter.field);return Ct.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Io(n.unaryFilter.field);return Ct.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return me(61313);default:return me(60726)}}(t):t.fieldFilter!==void 0?function(n){return Ct.create(Io(n.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return me(58110);default:return me(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Pr.create(n.compositeFilter.filters.map(r=>EI(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return me(1026)}}(n.compositeFilter.op))}(t):me(30097,{filter:t})}function qP(t){return xP[t]}function KP(t){return OP[t]}function GP(t){return MP[t]}function To(t){return{fieldPath:t.canonicalString()}}function Io(t){return Wt.fromServerFormat(t.fieldPath)}function wI(t){return t instanceof Ct?function(n){if(n.op==="=="){if(Xv(n.value))return{unaryFilter:{field:To(n.field),op:"IS_NAN"}};if(Qv(n.value))return{unaryFilter:{field:To(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Xv(n.value))return{unaryFilter:{field:To(n.field),op:"IS_NOT_NAN"}};if(Qv(n.value))return{unaryFilter:{field:To(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:To(n.field),op:KP(n.op),value:n.value}}}(t):t instanceof Pr?function(n){const r=n.getFilters().map(i=>wI(i));return r.length===1?r[0]:{compositeFilter:{op:GP(n.op),filters:r}}}(t):me(54877,{filter:t})}function QP(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function TI(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ki{constructor(e,n,r,i,s=_e.min(),o=_e.min(),l=Qt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new Ki(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Ki(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Ki(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Ki(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XP{constructor(e){this.gt=e}}function YP(t){const e=HP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?nm(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JP{constructor(){this.Dn=new ZP}addToCollectionParentIndex(e,n){return this.Dn.add(n),$.resolve()}getCollectionParents(e,n){return $.resolve(this.Dn.getEntries(n))}addFieldIndex(e,n){return $.resolve()}deleteFieldIndex(e,n){return $.resolve()}deleteAllFieldIndexes(e){return $.resolve()}createTargetIndexes(e,n){return $.resolve()}getDocumentsMatchingTarget(e,n){return $.resolve(null)}getIndexType(e,n){return $.resolve(0)}getFieldIndexes(e,n){return $.resolve([])}getNextCollectionGroupToUpdate(e){return $.resolve(null)}getMinOffset(e,n){return $.resolve(cs.min())}getMinOffsetFromCollectionGroup(e,n){return $.resolve(cs.min())}updateCollectionGroup(e,n,r){return $.resolve()}updateIndexEntries(e,n){return $.resolve()}}class ZP{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n]||new Ot(Xe.comparator),s=!i.has(r);return this.index[n]=i.add(r),s}has(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Ot(Xe.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const c_={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},II=41943040;class Rn{static withCacheSize(e){return new Rn(e,Rn.DEFAULT_COLLECTION_PERCENTILE,Rn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Rn.DEFAULT_COLLECTION_PERCENTILE=10,Rn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Rn.DEFAULT=new Rn(II,Rn.DEFAULT_COLLECTION_PERCENTILE,Rn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Rn.DISABLED=new Rn(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sa{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new sa(0)}static ur(){return new sa(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d_="LruGarbageCollector",e2=1048576;function h_([t,e],[n,r]){const i=Se(t,n);return i===0?Se(e,r):i}class t2{constructor(e){this.Tr=e,this.buffer=new Ot(h_),this.Ir=0}dr(){return++this.Ir}Er(e){const n=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();h_(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class n2{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){J(d_,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){pa(n)?J(d_,"Ignoring IndexedDB error during garbage collection: ",n):await ma(n)}await this.Rr(3e5)})}}class r2{constructor(e,n){this.Vr=e,this.params=n}calculateTargetCount(e,n){return this.Vr.mr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return $.resolve(_d.ue);const r=new t2(n);return this.Vr.forEachTarget(e,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.Vr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.Vr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(J("LruGarbageCollector","Garbage collection skipped; disabled"),$.resolve(c_)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(J("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),c_):this.pr(e,n))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,n){let r,i,s,o,l,u,d;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(p=>(p>this.params.maximumSequenceNumbersToCollect?(J("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),i=this.params.maximumSequenceNumbersToCollect):i=p,o=Date.now(),this.nthSequenceNumber(e,i))).next(p=>(r=p,l=Date.now(),this.removeTargets(e,r,n))).next(p=>(s=p,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(p=>(d=Date.now(),Eo()<=Ne.DEBUG&&J("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(l-o)+`ms
	Removed ${s} targets in `+(u-l)+`ms
	Removed ${p} documents in `+(d-u)+`ms
Total Duration: ${d-f}ms`),$.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:p})))}}function i2(t,e){return new r2(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s2{constructor(){this.changes=new ao(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,un.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?$.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o2{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a2{constructor(e,n,r,i){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,n))).next(i=>(r!==null&&rl(r.mutation,i,Gn.empty(),tt.now()),i))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Re()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Re()){const i=Ls();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,r).next(s=>{let o=Ua();return s.forEach((l,u)=>{o=o.insert(l,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Ls();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Re()))}populateOverlays(e,n,r){const i=[];return r.forEach(s=>{n.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,l)=>{n.set(o,l)})})}computeViews(e,n,r,i){let s=wi();const o=nl(),l=function(){return nl()}();return n.forEach((u,d)=>{const f=r.get(d.key);i.has(d.key)&&(f===void 0||f.mutation instanceof Is)?s=s.insert(d.key,d):f!==void 0?(o.set(d.key,f.mutation.getFieldMask()),rl(f.mutation,d,f.mutation.getFieldMask(),tt.now())):o.set(d.key,Gn.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((d,f)=>o.set(d,f)),n.forEach((d,f)=>{var p;return l.set(d,new o2(f,(p=o.get(d))!==null&&p!==void 0?p:null))}),l))}recalculateAndSaveOverlays(e,n){const r=nl();let i=new ut((o,l)=>o-l),s=Re();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const l of o)l.keys().forEach(u=>{const d=n.get(u);if(d===null)return;let f=r.get(u)||Gn.empty();f=l.applyToLocalView(d,f),r.set(u,f);const p=(i.get(l.batchId)||Re()).add(u);i=i.insert(l.batchId,p)})}).next(()=>{const o=[],l=i.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),d=u.key,f=u.value,p=sI();f.forEach(g=>{if(!s.has(g)){const T=dI(n.get(g),r.get(g));T!==null&&p.set(g,T),s=s.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,p))}return $.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,i){return function(o){return le.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):eI(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,i):this.getDocumentsMatchingCollectionQuery(e,n,r,i)}getNextDocuments(e,n,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,i).next(s=>{const o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,i-s.size):$.resolve(Ls());let l=Al,u=s;return o.next(d=>$.forEach(d,(f,p)=>(l<p.largestBatchId&&(l=p.largestBatchId),s.get(f)?$.resolve():this.remoteDocumentCache.getEntry(e,f).next(g=>{u=u.insert(f,g)}))).next(()=>this.populateOverlays(e,d,s)).next(()=>this.computeViews(e,u,d,Re())).next(f=>({batchId:l,changes:iI(f)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new le(n)).next(r=>{let i=Ua();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,n,r,i){const s=n.collectionGroup;let o=Ua();return this.indexManager.getCollectionParents(e,s).next(l=>$.forEach(l,u=>{const d=function(p,g){return new ga(g,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)}(n,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,d,r,i).next(f=>{f.forEach((p,g)=>{o=o.insert(p,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,s,i))).next(o=>{s.forEach((u,d)=>{const f=d.getKey();o.get(f)===null&&(o=o.insert(f,un.newInvalidDocument(f)))});let l=Ua();return o.forEach((u,d)=>{const f=s.get(u);f!==void 0&&rl(f.mutation,d,Gn.empty(),tt.now()),Id(n,d)&&(l=l.insert(u,d))}),l})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l2{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,n){return $.resolve(this.Br.get(n))}saveBundleMetadata(e,n){return this.Br.set(n.id,function(i){return{id:i.id,version:i.version,createTime:Xr(i.createTime)}}(n)),$.resolve()}getNamedQuery(e,n){return $.resolve(this.Lr.get(n))}saveNamedQuery(e,n){return this.Lr.set(n.name,function(i){return{name:i.name,query:YP(i.bundledQuery),readTime:Xr(i.readTime)}}(n)),$.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u2{constructor(){this.overlays=new ut(le.comparator),this.kr=new Map}getOverlay(e,n){return $.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Ls();return $.forEach(n,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((i,s)=>{this.wt(e,n,s)}),$.resolve()}removeOverlaysForBatchId(e,n,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(r)),$.resolve()}getOverlaysForCollection(e,n,r){const i=Ls(),s=n.length+1,o=new le(n.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,d=u.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return $.resolve(i)}getOverlaysForCollectionGroup(e,n,r,i){let s=new ut((d,f)=>d-f);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let f=s.get(d.largestBatchId);f===null&&(f=Ls(),s=s.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const l=Ls(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((d,f)=>l.set(d,f)),!(l.size()>=i)););return $.resolve(l)}wt(e,n,r){const i=this.overlays.get(r.key);if(i!==null){const o=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new CP(n,r));let s=this.kr.get(n);s===void 0&&(s=Re(),this.kr.set(n,s)),this.kr.set(n,s.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c2{constructor(){this.sessionToken=Qt.EMPTY_BYTE_STRING}getSessionToken(e){return $.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,$.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zp{constructor(){this.qr=new Ot(Lt.Qr),this.$r=new Ot(Lt.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,n){const r=new Lt(e,n);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Wr(new Lt(e,n))}Gr(e,n){e.forEach(r=>this.removeReference(r,n))}zr(e){const n=new le(new Xe([])),r=new Lt(n,e),i=new Lt(n,e+1),s=[];return this.$r.forEachInRange([r,i],o=>{this.Wr(o),s.push(o.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const n=new le(new Xe([])),r=new Lt(n,e),i=new Lt(n,e+1);let s=Re();return this.$r.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){const n=new Lt(e,0),r=this.qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class Lt{constructor(e,n){this.key=e,this.Hr=n}static Qr(e,n){return le.comparator(e.key,n.key)||Se(e.Hr,n.Hr)}static Ur(e,n){return Se(e.Hr,n.Hr)||le.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d2{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.er=1,this.Yr=new Ot(Lt.Qr)}checkEmpty(e){return $.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new bP(s,n,r,i);this.mutationQueue.push(o);for(const l of i)this.Yr=this.Yr.add(new Lt(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return $.resolve(o)}lookupMutationBatch(e,n){return $.resolve(this.Zr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,i=this.Xr(r),s=i<0?0:i;return $.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return $.resolve(this.mutationQueue.length===0?Cp:this.er-1)}getAllMutationBatches(e){return $.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new Lt(n,0),i=new Lt(n,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],o=>{const l=this.Zr(o.Hr);s.push(l)}),$.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Ot(Se);return n.forEach(i=>{const s=new Lt(i,0),o=new Lt(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,o],l=>{r=r.add(l.Hr)})}),$.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,i=r.length+1;let s=r;le.isDocumentKey(s)||(s=s.child(""));const o=new Lt(new le(s),0);let l=new Ot(Se);return this.Yr.forEachWhile(u=>{const d=u.key.path;return!!r.isPrefixOf(d)&&(d.length===i&&(l=l.add(u.Hr)),!0)},o),$.resolve(this.ei(l))}ei(e){const n=[];return e.forEach(r=>{const i=this.Zr(r);i!==null&&n.push(i)}),n}removeMutationBatch(e,n){Ue(this.ti(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return $.forEach(n.mutations,i=>{const s=new Lt(i.key,n.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=r})}rr(e){}containsKey(e,n){const r=new Lt(n,0),i=this.Yr.firstAfterOrEqual(r);return $.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,$.resolve()}ti(e,n){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const n=this.Xr(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h2{constructor(e){this.ni=e,this.docs=function(){return new ut(le.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,i=this.docs.get(r),s=i?i.size:0,o=this.ni(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return $.resolve(r?r.document.mutableCopy():un.newInvalidDocument(n))}getEntries(e,n){let r=wi();return n.forEach(i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():un.newInvalidDocument(i))}),$.resolve(r)}getDocumentsMatchingQuery(e,n,r,i){let s=wi();const o=n.path,l=new le(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:d,value:{document:f}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||BR(UR(f),r)<=0||(i.has(f.key)||Id(n,f))&&(s=s.insert(f.key,f.mutableCopy()))}return $.resolve(s)}getAllFromCollectionGroup(e,n,r,i){me(9500)}ri(e,n){return $.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new f2(this)}getSize(e){return $.resolve(this.size)}}class f2 extends s2{constructor(e){super(),this.Or=e}applyChanges(e){const n=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?n.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)}),$.waitFor(n)}getFromCache(e,n){return this.Or.getEntry(e,n)}getAllFromCache(e,n){return this.Or.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m2{constructor(e){this.persistence=e,this.ii=new ao(n=>Pp(n),Dp),this.lastRemoteSnapshotVersion=_e.min(),this.highestTargetId=0,this.si=0,this.oi=new zp,this.targetCount=0,this._i=sa.ar()}forEachTarget(e,n){return this.ii.forEach((r,i)=>n(i)),$.resolve()}getLastRemoteSnapshotVersion(e){return $.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return $.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),$.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.si&&(this.si=n),$.resolve()}hr(e){this.ii.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this._i=new sa(n),this.highestTargetId=n),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,n){return this.hr(n),this.targetCount+=1,$.resolve()}updateTargetData(e,n){return this.hr(n),$.resolve()}removeTargetData(e,n){return this.ii.delete(n.target),this.oi.zr(n.targetId),this.targetCount-=1,$.resolve()}removeTargets(e,n,r){let i=0;const s=[];return this.ii.forEach((o,l)=>{l.sequenceNumber<=n&&r.get(l.targetId)===null&&(this.ii.delete(o),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)}),$.waitFor(s).next(()=>i)}getTargetCount(e){return $.resolve(this.targetCount)}getTargetData(e,n){const r=this.ii.get(n)||null;return $.resolve(r)}addMatchingKeys(e,n,r){return this.oi.Kr(n,r),$.resolve()}removeMatchingKeys(e,n,r){this.oi.Gr(n,r);const i=this.persistence.referenceDelegate,s=[];return i&&n.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),$.waitFor(s)}removeMatchingKeysForTargetId(e,n){return this.oi.zr(n),$.resolve()}getMatchingKeysForTargetId(e,n){const r=this.oi.Jr(n);return $.resolve(r)}containsKey(e,n){return $.resolve(this.oi.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SI{constructor(e,n){this.ai={},this.overlays={},this.ui=new _d(0),this.ci=!1,this.ci=!0,this.li=new c2,this.referenceDelegate=e(this),this.hi=new m2(this),this.indexManager=new JP,this.remoteDocumentCache=function(i){return new h2(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new XP(n),this.Ti=new l2(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new u2,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ai[e.toKey()];return r||(r=new d2(n,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,n,r){J("MemoryPersistence","Starting transaction:",e);const i=new p2(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,n){return $.or(Object.values(this.ai).map(r=>()=>r.containsKey(e,n)))}}class p2 extends $R{constructor(e){super(),this.currentSequenceNumber=e}}class Up{constructor(e){this.persistence=e,this.Ai=new zp,this.Ri=null}static Vi(e){return new Up(e)}get mi(){if(this.Ri)return this.Ri;throw me(60996)}addReference(e,n,r){return this.Ai.addReference(r,n),this.mi.delete(r.toString()),$.resolve()}removeReference(e,n,r){return this.Ai.removeReference(r,n),this.mi.add(r.toString()),$.resolve()}markPotentiallyOrphaned(e,n){return this.mi.add(n.toString()),$.resolve()}removeTarget(e,n){this.Ai.zr(n.targetId).forEach(i=>this.mi.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>r.removeTargetData(e,n))}Ii(){this.Ri=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return $.forEach(this.mi,r=>{const i=le.fromPath(r);return this.fi(e,i).next(s=>{s||n.removeEntry(i,_e.min())})}).next(()=>(this.Ri=null,n.apply(e)))}updateLimboDocument(e,n){return this.fi(e,n).next(r=>{r?this.mi.delete(n.toString()):this.mi.add(n.toString())})}Pi(e){return 0}fi(e,n){return $.or([()=>$.resolve(this.Ai.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ei(e,n)])}}class Bc{constructor(e,n){this.persistence=e,this.gi=new ao(r=>qR(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=i2(this,n)}static Vi(e,n){return new Bc(e,n)}Ii(){}di(e){return $.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}mr(e){const n=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(i=>r+i))}yr(e){let n=0;return this.gr(e,r=>{n++}).next(()=>n)}gr(e,n){return $.forEach(this.gi,(r,i)=>this.Sr(e,r,i).next(s=>s?$.resolve():n(i)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,o=>this.Sr(e,o,n).next(l=>{l||(r++,s.removeEntry(o,_e.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.gi.set(n,e.currentSequenceNumber),$.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.gi.set(r,e.currentSequenceNumber),$.resolve()}removeReference(e,n,r){return this.gi.set(r,e.currentSequenceNumber),$.resolve()}updateLimboDocument(e,n){return this.gi.set(n,e.currentSequenceNumber),$.resolve()}Pi(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=Ju(e.data.value)),n}Sr(e,n,r){return $.or([()=>this.persistence.Ei(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const i=this.gi.get(n);return $.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bp{constructor(e,n,r,i){this.targetId=e,this.fromCache=n,this.Is=r,this.ds=i}static Es(e,n){let r=Re(),i=Re();for(const s of n.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new Bp(e,n.fromCache,r,i)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class g2{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y2{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return XA()?8:HR(dn())>0?6:4}()}initialize(e,n){this.gs=e,this.indexManager=n,this.As=!0}getDocumentsMatchingQuery(e,n,r,i){const s={result:null};return this.ps(e,n).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.ys(e,n,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;const o=new g2;return this.ws(e,n,o).next(l=>{if(s.result=l,this.Rs)return this.Ss(e,n,o,l.size)})}).next(()=>s.result)}Ss(e,n,r,i){return r.documentReadCount<this.Vs?(Eo()<=Ne.DEBUG&&J("QueryEngine","SDK will not create cache indexes for query:",wo(n),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),$.resolve()):(Eo()<=Ne.DEBUG&&J("QueryEngine","Query:",wo(n),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Eo()<=Ne.DEBUG&&J("QueryEngine","The SDK decides to create cache indexes for query:",wo(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Qr(n))):$.resolve())}ps(e,n){if(e_(n))return $.resolve(null);let r=Qr(n);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=nm(n,null,"F"),r=Qr(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{const o=Re(...s);return this.gs.getDocuments(e,o).next(l=>this.indexManager.getMinOffset(e,r).next(u=>{const d=this.bs(n,l);return this.Ds(n,d,o,u.readTime)?this.ps(e,nm(n,null,"F")):this.vs(e,d,n,u)}))})))}ys(e,n,r,i){return e_(n)||i.isEqual(_e.min())?$.resolve(null):this.gs.getDocuments(e,r).next(s=>{const o=this.bs(n,s);return this.Ds(n,o,r,i)?$.resolve(null):(Eo()<=Ne.DEBUG&&J("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),wo(n)),this.vs(e,o,n,zR(i,Al)).next(l=>l))})}bs(e,n){let r=new Ot(nI(e));return n.forEach((i,s)=>{Id(e,s)&&(r=r.add(s))}),r}Ds(e,n,r,i){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const s=e.limitType==="F"?n.last():n.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,n,r){return Eo()<=Ne.DEBUG&&J("QueryEngine","Using full collection scan to execute query:",wo(n)),this.gs.getDocumentsMatchingQuery(e,n,cs.min(),r)}vs(e,n,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next(s=>(n.forEach(o=>{s=s.insert(o.key,o)}),s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jp="LocalStore",v2=3e8;class _2{constructor(e,n,r,i){this.persistence=e,this.Cs=n,this.serializer=i,this.Fs=new ut(Se),this.Ms=new ao(s=>Pp(s),Dp),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new a2(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Fs))}}function E2(t,e,n,r){return new _2(t,e,n,r)}async function kI(t,e){const n=we(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let i;return n.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,n.Ns(e),n.mutationQueue.getAllMutationBatches(r))).next(s=>{const o=[],l=[];let u=Re();for(const d of i){o.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}for(const d of s){l.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}return n.localDocuments.getDocuments(r,u).next(d=>({Bs:d,removedBatchIds:o,addedBatchIds:l}))})})}function w2(t,e){const n=we(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=e.batch.keys(),s=n.Os.newChangeBuffer({trackRemovals:!0});return function(l,u,d,f){const p=d.batch,g=p.keys();let T=$.resolve();return g.forEach(N=>{T=T.next(()=>f.getEntry(u,N)).next(D=>{const F=d.docVersions.get(N);Ue(F!==null,48541),D.version.compareTo(F)<0&&(p.applyToRemoteDocument(D,d),D.isValidDocument()&&(D.setReadTime(d.commitVersion),f.addEntry(D)))})}),T.next(()=>l.mutationQueue.removeMutationBatch(u,p))}(n,r,e,s).next(()=>s.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(l){let u=Re();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(u=u.add(l.batch.mutations[d].key));return u}(e))).next(()=>n.localDocuments.getDocuments(r,i))})}function AI(t){const e=we(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.hi.getLastRemoteSnapshotVersion(n))}function T2(t,e){const n=we(t),r=e.snapshotVersion;let i=n.Fs;return n.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{const o=n.Os.newChangeBuffer({trackRemovals:!0});i=n.Fs;const l=[];e.targetChanges.forEach((f,p)=>{const g=i.get(p);if(!g)return;l.push(n.hi.removeMatchingKeys(s,f.removedDocuments,p).next(()=>n.hi.addMatchingKeys(s,f.addedDocuments,p)));let T=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(p)!==null?T=T.withResumeToken(Qt.EMPTY_BYTE_STRING,_e.min()).withLastLimboFreeSnapshotVersion(_e.min()):f.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(f.resumeToken,r)),i=i.insert(p,T),function(D,F,A){return D.resumeToken.approximateByteSize()===0||F.snapshotVersion.toMicroseconds()-D.snapshotVersion.toMicroseconds()>=v2?!0:A.addedDocuments.size+A.modifiedDocuments.size+A.removedDocuments.size>0}(g,T,f)&&l.push(n.hi.updateTargetData(s,T))});let u=wi(),d=Re();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&l.push(n.persistence.referenceDelegate.updateLimboDocument(s,f))}),l.push(I2(s,o,e.documentUpdates).next(f=>{u=f.Ls,d=f.ks})),!r.isEqual(_e.min())){const f=n.hi.getLastRemoteSnapshotVersion(s).next(p=>n.hi.setTargetsMetadata(s,s.currentSequenceNumber,r));l.push(f)}return $.waitFor(l).next(()=>o.apply(s)).next(()=>n.localDocuments.getLocalViewOfDocuments(s,u,d)).next(()=>u)}).then(s=>(n.Fs=i,s))}function I2(t,e,n){let r=Re(),i=Re();return n.forEach(s=>r=r.add(s)),e.getEntries(t,r).next(s=>{let o=wi();return n.forEach((l,u)=>{const d=s.get(l);u.isFoundDocument()!==d.isFoundDocument()&&(i=i.add(l)),u.isNoDocument()&&u.version.isEqual(_e.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):J(jp,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",u.version)}),{Ls:o,ks:i}})}function S2(t,e){const n=we(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Cp),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function k2(t,e){const n=we(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return n.hi.getTargetData(r,e).next(s=>s?(i=s,$.resolve(i)):n.hi.allocateTargetId(r).next(o=>(i=new Ki(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{const i=n.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(n.Fs=n.Fs.insert(r.targetId,r),n.Ms.set(e,r.targetId)),r})}async function am(t,e,n){const r=we(t),i=r.Fs.get(e),s=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!pa(o))throw o;J(jp,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function f_(t,e,n){const r=we(t);let i=_e.min(),s=Re();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,d,f){const p=we(u),g=p.Ms.get(f);return g!==void 0?$.resolve(p.Fs.get(g)):p.hi.getTargetData(d,f)}(r,o,Qr(e)).next(l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(o,l.targetId).next(u=>{s=u})}).next(()=>r.Cs.getDocumentsMatchingQuery(o,e,n?i:_e.min(),n?s:Re())).next(l=>(A2(r,dP(e),l),{documents:l,qs:s})))}function A2(t,e,n){let r=t.xs.get(e)||_e.min();n.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),t.xs.set(e,r)}class m_{constructor(){this.activeTargetIds=yP()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class b2{constructor(){this.Fo=new m_,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,n,r){this.Mo[e]=n}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new m_,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class C2{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p_="ConnectivityMonitor";class g_{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){J(p_,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){J(p_,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ru=null;function lm(){return Ru===null?Ru=function(){return 268435456+Math.round(2147483648*Math.random())}():Ru++,"0x"+Ru.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rh="RestConnection",N2={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class R2{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=n+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Lc?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,n,r,i,s){const o=lm(),l=this.Go(e,n.toUriEncodedString());J(Rh,`Sending RPC '${e}' ${o}:`,l,r);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,s);const{host:d}=new URL(l),f=Ii(d);return this.jo(e,l,u,r,f).then(p=>(J(Rh,`Received RPC '${e}' ${o}: `,p),p),p=>{throw us(Rh,`RPC '${e}' ${o} failed with error: `,p,"url: ",l,"request:",r),p})}Jo(e,n,r,i,s,o){return this.Wo(e,n,r,i,s)}zo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+fa}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i)}Go(e,n){const r=N2[e];return`${this.$o}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P2{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sn="WebChannelConnection";class D2 extends R2{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,n,r,i,s){const o=lm();return new Promise((l,u)=>{const d=new CT;d.setWithCredentials(!0),d.listenOnce(NT.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Yu.NO_ERROR:const p=d.getResponseJson();J(sn,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(p)),l(p);break;case Yu.TIMEOUT:J(sn,`RPC '${e}' ${o} timed out`),u(new Y(B.DEADLINE_EXCEEDED,"Request time out"));break;case Yu.HTTP_ERROR:const g=d.getStatus();if(J(sn,`RPC '${e}' ${o} failed with status:`,g,"response text:",d.getResponseText()),g>0){let T=d.getResponseJson();Array.isArray(T)&&(T=T[0]);const N=T==null?void 0:T.error;if(N&&N.status&&N.message){const D=function(A){const _=A.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(_)>=0?_:B.UNKNOWN}(N.status);u(new Y(D,N.message))}else u(new Y(B.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new Y(B.UNAVAILABLE,"Connection failed."));break;default:me(9055,{c_:e,streamId:o,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{J(sn,`RPC '${e}' ${o} completed.`)}});const f=JSON.stringify(i);J(sn,`RPC '${e}' ${o} sending request:`,i),d.send(n,"POST",f,r,15)})}P_(e,n,r){const i=lm(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=DT(),l=PT(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,n,r),u.encodeInitMessageHeaders=!0;const f=s.join("");J(sn,`Creating RPC '${e}' stream ${i}: ${f}`,u);const p=o.createWebChannel(f,u);this.T_(p);let g=!1,T=!1;const N=new P2({Ho:F=>{T?J(sn,`Not sending because RPC '${e}' stream ${i} is closed:`,F):(g||(J(sn,`Opening RPC '${e}' stream ${i} transport.`),p.open(),g=!0),J(sn,`RPC '${e}' stream ${i} sending:`,F),p.send(F))},Yo:()=>p.close()}),D=(F,A,_)=>{F.listen(A,b=>{try{_(b)}catch(L){setTimeout(()=>{throw L},0)}})};return D(p,za.EventType.OPEN,()=>{T||(J(sn,`RPC '${e}' stream ${i} transport opened.`),N.s_())}),D(p,za.EventType.CLOSE,()=>{T||(T=!0,J(sn,`RPC '${e}' stream ${i} transport closed`),N.__(),this.I_(p))}),D(p,za.EventType.ERROR,F=>{T||(T=!0,us(sn,`RPC '${e}' stream ${i} transport errored. Name:`,F.name,"Message:",F.message),N.__(new Y(B.UNAVAILABLE,"The operation could not be completed")))}),D(p,za.EventType.MESSAGE,F=>{var A;if(!T){const _=F.data[0];Ue(!!_,16349);const b=_,L=(b==null?void 0:b.error)||((A=b[0])===null||A===void 0?void 0:A.error);if(L){J(sn,`RPC '${e}' stream ${i} received error:`,L);const V=L.status;let j=function(w){const I=At[w];if(I!==void 0)return fI(I)}(V),E=L.message;j===void 0&&(j=B.INTERNAL,E="Unknown error status: "+V+" with message "+L.message),T=!0,N.__(new Y(j,E)),p.close()}else J(sn,`RPC '${e}' stream ${i} received:`,_),N.a_(_)}}),D(l,RT.STAT_EVENT,F=>{F.stat===Qf.PROXY?J(sn,`RPC '${e}' stream ${i} detected buffering proxy`):F.stat===Qf.NOPROXY&&J(sn,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{N.o_()},0),N}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(n=>n===e)}}function Ph(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bd(t){return new LP(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bI{constructor(e,n,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=n,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const n=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,n-r);i>0&&J("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y_="PersistentStream";class CI{constructor(e,n,r,i,s,o,l,u){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new bI(e,n)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():n&&n.code===B.RESOURCE_EXHAUSTED?(Ei(n.toString()),Ei("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):n&&n.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(n)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),n=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===n&&this.W_(r,i)},r=>{e(()=>{const i=new Y(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(e,n){const r=this.K_(this.b_);this.stream=this.z_(e,n),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return J(y_,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return n=>{this.Fi.enqueueAndForget(()=>this.b_===e?n():(J(y_,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class x2 extends CI{constructor(e,n,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}z_(e,n){return this.connection.P_("Listen",e,n)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const n=zP(this.serializer,e),r=function(s){if(!("targetChange"in s))return _e.min();const o=s.targetChange;return o.targetIds&&o.targetIds.length?_e.min():o.readTime?Xr(o.readTime):_e.min()}(e);return this.listener.J_(n,r)}H_(e){const n={};n.database=om(this.serializer),n.addTarget=function(s,o){let l;const u=o.target;if(l=em(u)?{documents:jP(s,u)}:{query:$P(s,u).Vt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=gI(s,o.resumeToken);const d=rm(s,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(_e.min())>0){l.readTime=Uc(s,o.snapshotVersion.toTimestamp());const d=rm(s,o.expectedCount);d!==null&&(l.expectedCount=d)}return l}(this.serializer,e);const r=WP(this.serializer,e);r&&(n.labels=r),this.k_(n)}Y_(e){const n={};n.database=om(this.serializer),n.removeTarget=e,this.k_(n)}}class O2 extends CI{constructor(e,n,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,n){return this.connection.P_("Write",e,n)}j_(e){return Ue(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Ue(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){Ue(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const n=BP(e.writeResults,e.commitTime),r=Xr(e.commitTime);return this.listener.ta(r,n)}na(){const e={};e.database=om(this.serializer),this.k_(e)}X_(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>UP(this.serializer,r))};this.k_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M2{}class L2 extends M2{constructor(e,n,r,i){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new Y(B.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,n,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Wo(e,im(n,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Y(B.UNKNOWN,s.toString())})}Jo(e,n,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection.Jo(e,im(n,r),i,o,l,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Y(B.UNKNOWN,o.toString())})}terminate(){this.ra=!0,this.connection.terminate()}}class V2{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Ei(n),this._a=!1):J("OnlineStateTracker",n)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ys="RemoteStore";class F2{constructor(e,n,r,i,s){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(o=>{r.enqueueAndForget(async()=>{lo(this)&&(J(Ys,"Restarting streams for network reachability change."),await async function(u){const d=we(u);d.Ia.add(4),await Xl(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Cd(d)}(this))})}),this.Aa=new V2(r,i)}}async function Cd(t){if(lo(t))for(const e of t.da)await e(!0)}async function Xl(t){for(const e of t.da)await e(!1)}function NI(t,e){const n=we(t);n.Ta.has(e.targetId)||(n.Ta.set(e.targetId,e),qp(n)?Wp(n):ya(n).x_()&&Hp(n,e))}function $p(t,e){const n=we(t),r=ya(n);n.Ta.delete(e),r.x_()&&RI(n,e),n.Ta.size===0&&(r.x_()?r.B_():lo(n)&&n.Aa.set("Unknown"))}function Hp(t,e){if(t.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(_e.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}ya(t).H_(e)}function RI(t,e){t.Ra.$e(e),ya(t).Y_(e)}function Wp(t){t.Ra=new DP({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>t.Ta.get(e)||null,lt:()=>t.datastore.serializer.databaseId}),ya(t).start(),t.Aa.aa()}function qp(t){return lo(t)&&!ya(t).M_()&&t.Ta.size>0}function lo(t){return we(t).Ia.size===0}function PI(t){t.Ra=void 0}async function z2(t){t.Aa.set("Online")}async function U2(t){t.Ta.forEach((e,n)=>{Hp(t,e)})}async function B2(t,e){PI(t),qp(t)?(t.Aa.la(e),Wp(t)):t.Aa.set("Unknown")}async function j2(t,e,n){if(t.Aa.set("Online"),e instanceof pI&&e.state===2&&e.cause)try{await async function(i,s){const o=s.cause;for(const l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,o),i.Ta.delete(l),i.Ra.removeTarget(l))}(t,e)}catch(r){J(Ys,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await jc(t,r)}else if(e instanceof tc?t.Ra.Ye(e):e instanceof mI?t.Ra.it(e):t.Ra.et(e),!n.isEqual(_e.min()))try{const r=await AI(t.localStore);n.compareTo(r)>=0&&await function(s,o){const l=s.Ra.Pt(o);return l.targetChanges.forEach((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const f=s.Ta.get(d);f&&s.Ta.set(d,f.withResumeToken(u.resumeToken,o))}}),l.targetMismatches.forEach((u,d)=>{const f=s.Ta.get(u);if(!f)return;s.Ta.set(u,f.withResumeToken(Qt.EMPTY_BYTE_STRING,f.snapshotVersion)),RI(s,u);const p=new Ki(f.target,u,d,f.sequenceNumber);Hp(s,p)}),s.remoteSyncer.applyRemoteEvent(l)}(t,n)}catch(r){J(Ys,"Failed to raise snapshot:",r),await jc(t,r)}}async function jc(t,e,n){if(!pa(e))throw e;t.Ia.add(1),await Xl(t),t.Aa.set("Offline"),n||(n=()=>AI(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{J(Ys,"Retrying IndexedDB access"),await n(),t.Ia.delete(1),await Cd(t)})}function DI(t,e){return e().catch(n=>jc(t,n,e))}async function Nd(t){const e=we(t),n=ms(e);let r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Cp;for(;$2(e);)try{const i=await S2(e.localStore,r);if(i===null){e.Pa.length===0&&n.B_();break}r=i.batchId,H2(e,i)}catch(i){await jc(e,i)}xI(e)&&OI(e)}function $2(t){return lo(t)&&t.Pa.length<10}function H2(t,e){t.Pa.push(e);const n=ms(t);n.x_()&&n.Z_&&n.X_(e.mutations)}function xI(t){return lo(t)&&!ms(t).M_()&&t.Pa.length>0}function OI(t){ms(t).start()}async function W2(t){ms(t).na()}async function q2(t){const e=ms(t);for(const n of t.Pa)e.X_(n.mutations)}async function K2(t,e,n){const r=t.Pa.shift(),i=Lp.from(r,e,n);await DI(t,()=>t.remoteSyncer.applySuccessfulWrite(i)),await Nd(t)}async function G2(t,e){e&&ms(t).Z_&&await async function(r,i){if(function(o){return RP(o)&&o!==B.ABORTED}(i.code)){const s=r.Pa.shift();ms(r).N_(),await DI(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Nd(r)}}(t,e),xI(t)&&OI(t)}async function v_(t,e){const n=we(t);n.asyncQueue.verifyOperationInProgress(),J(Ys,"RemoteStore received new credentials");const r=lo(n);n.Ia.add(3),await Xl(n),r&&n.Aa.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ia.delete(3),await Cd(n)}async function Q2(t,e){const n=we(t);e?(n.Ia.delete(2),await Cd(n)):e||(n.Ia.add(2),await Xl(n),n.Aa.set("Unknown"))}function ya(t){return t.Va||(t.Va=function(n,r,i){const s=we(n);return s.ia(),new x2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{Zo:z2.bind(null,t),e_:U2.bind(null,t),n_:B2.bind(null,t),J_:j2.bind(null,t)}),t.da.push(async e=>{e?(t.Va.N_(),qp(t)?Wp(t):t.Aa.set("Unknown")):(await t.Va.stop(),PI(t))})),t.Va}function ms(t){return t.ma||(t.ma=function(n,r,i){const s=we(n);return s.ia(),new O2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{Zo:()=>Promise.resolve(),e_:W2.bind(null,t),n_:G2.bind(null,t),ea:q2.bind(null,t),ta:K2.bind(null,t)}),t.da.push(async e=>{e?(t.ma.N_(),await Nd(t)):(await t.ma.stop(),t.Pa.length>0&&(J(Ys,`Stopping write stream with ${t.Pa.length} pending writes`),t.Pa=[]))})),t.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kp{constructor(e,n,r,i,s){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Us,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,i,s){const o=Date.now()+r,l=new Kp(e,n,o,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Y(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Gp(t,e){if(Ei("AsyncQueue",`${e}: ${t}`),pa(t))return new Y(B.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qo{static emptySet(e){return new qo(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||le.comparator(n.key,r.key):(n,r)=>le.comparator(n.key,r.key),this.keyedMap=Ua(),this.sortedSet=new ut(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof qo)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new qo;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class __{constructor(){this.fa=new ut(le.comparator)}track(e){const n=e.doc.key,r=this.fa.get(n);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(n,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(n):e.type===1&&r.type===2?this.fa=this.fa.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(n,{type:2,doc:e.doc}):me(63341,{At:e,ga:r}):this.fa=this.fa.insert(n,e)}pa(){const e=[];return this.fa.inorderTraversal((n,r)=>{e.push(r)}),e}}class oa{constructor(e,n,r,i,s,o,l,u,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,i,s){const o=[];return n.forEach(l=>{o.push({type:0,doc:l})}),new oa(e,n,qo.emptySet(n),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Td(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let i=0;i<n.length;i++)if(n[i].type!==r[i].type||!n[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X2{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}}class Y2{constructor(){this.queries=E_(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(n,r){const i=we(n),s=i.queries;i.queries=E_(),s.forEach((o,l)=>{for(const u of l.wa)u.onError(r)})})(this,new Y(B.ABORTED,"Firestore shutting down"))}}function E_(){return new ao(t=>tI(t),Td)}async function J2(t,e){const n=we(t);let r=3;const i=e.query;let s=n.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new X2,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await n.onListen(i,!0);break;case 1:s.ya=await n.onListen(i,!1);break;case 2:await n.onFirstRemoteStoreListen(i)}}catch(o){const l=Gp(o,`Initialization of query '${wo(e.query)}' failed`);return void e.onError(l)}n.queries.set(i,s),s.wa.push(e),e.va(n.onlineState),s.ya&&e.Ca(s.ya)&&Qp(n)}async function Z2(t,e){const n=we(t),r=e.query;let i=3;const s=n.queries.get(r);if(s){const o=s.wa.indexOf(e);o>=0&&(s.wa.splice(o,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function eD(t,e){const n=we(t);let r=!1;for(const i of e){const s=i.query,o=n.queries.get(s);if(o){for(const l of o.wa)l.Ca(i)&&(r=!0);o.ya=i}}r&&Qp(n)}function tD(t,e,n){const r=we(t),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(n);r.queries.delete(e)}function Qp(t){t.Da.forEach(e=>{e.next()})}var um,w_;(w_=um||(um={})).Fa="default",w_.Cache="cache";class nD{constructor(e,n,r){this.query=e,this.Ma=n,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new oa(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),n=!0):this.Ba(e,this.onlineState)&&(this.La(e),n=!0),this.Oa=e,n}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let n=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),n=!0),n}Ba(e,n){if(!e.fromCache||!this.ba())return!0;const r=n!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const n=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}La(e){e=oa.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==um.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MI{constructor(e){this.key=e}}class LI{constructor(e){this.key=e}}class rD{constructor(e,n){this.query=e,this.Ha=n,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Re(),this.mutatedKeys=Re(),this.Xa=nI(e),this.eu=new qo(this.Xa)}get tu(){return this.Ha}nu(e,n){const r=n?n.ru:new __,i=n?n.eu:this.eu;let s=n?n.mutatedKeys:this.mutatedKeys,o=i,l=!1;const u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,d=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,p)=>{const g=i.get(f),T=Id(this.query,p)?p:null,N=!!g&&this.mutatedKeys.has(g.key),D=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations);let F=!1;g&&T?g.data.isEqual(T.data)?N!==D&&(r.track({type:3,doc:T}),F=!0):this.iu(g,T)||(r.track({type:2,doc:T}),F=!0,(u&&this.Xa(T,u)>0||d&&this.Xa(T,d)<0)&&(l=!0)):!g&&T?(r.track({type:0,doc:T}),F=!0):g&&!T&&(r.track({type:1,doc:g}),F=!0,(u||d)&&(l=!0)),F&&(T?(o=o.add(T),s=D?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),r.track({type:1,doc:f})}return{eu:o,ru:r,Ds:l,mutatedKeys:s}}iu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort((f,p)=>function(T,N){const D=F=>{switch(F){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return me(20277,{At:F})}};return D(T)-D(N)}(f.type,p.type)||this.Xa(f.doc,p.doc)),this.su(r),i=i!=null&&i;const l=n&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,d=u!==this.Ya;return this.Ya=u,o.length!==0||d?{snapshot:new oa(this.query,e.eu,s,o,e.mutatedKeys,u===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new __,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(n=>this.Ha=this.Ha.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ha=this.Ha.delete(n)),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Re(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});const n=[];return e.forEach(r=>{this.Za.has(r)||n.push(new LI(r))}),this.Za.forEach(r=>{e.has(r)||n.push(new MI(r))}),n}uu(e){this.Ha=e.qs,this.Za=Re();const n=this.nu(e.documents);return this.applyChanges(n,!0)}cu(){return oa.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const Xp="SyncEngine";class iD{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class sD{constructor(e){this.key=e,this.lu=!1}}class oD{constructor(e,n,r,i,s,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new ao(l=>tI(l),Td),this.Tu=new Map,this.Iu=new Set,this.du=new ut(le.comparator),this.Eu=new Map,this.Au=new zp,this.Ru={},this.Vu=new Map,this.mu=sa.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function aD(t,e,n=!0){const r=jI(t);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await VI(r,e,n,!0),i}async function lD(t,e){const n=jI(t);await VI(n,e,!0,!1)}async function VI(t,e,n,r){const i=await k2(t.localStore,Qr(e)),s=i.targetId,o=t.sharedClientState.addLocalQueryTarget(s,n);let l;return r&&(l=await uD(t,e,s,o==="current",i.resumeToken)),t.isPrimaryClient&&n&&NI(t.remoteStore,i),l}async function uD(t,e,n,r,i){t.gu=(p,g,T)=>async function(D,F,A,_){let b=F.view.nu(A);b.Ds&&(b=await f_(D.localStore,F.query,!1).then(({documents:E})=>F.view.nu(E,b)));const L=_&&_.targetChanges.get(F.targetId),V=_&&_.targetMismatches.get(F.targetId)!=null,j=F.view.applyChanges(b,D.isPrimaryClient,L,V);return I_(D,F.targetId,j._u),j.snapshot}(t,p,g,T);const s=await f_(t.localStore,e,!0),o=new rD(e,s.qs),l=o.nu(s.documents),u=Ql.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",i),d=o.applyChanges(l,t.isPrimaryClient,u);I_(t,n,d._u);const f=new iD(e,n,o);return t.Pu.set(e,f),t.Tu.has(n)?t.Tu.get(n).push(e):t.Tu.set(n,[e]),d.snapshot}async function cD(t,e,n){const r=we(t),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter(o=>!Td(o,e))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await am(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),n&&$p(r.remoteStore,i.targetId),cm(r,i.targetId)}).catch(ma)):(cm(r,i.targetId),await am(r.localStore,i.targetId,!0))}async function dD(t,e){const n=we(t),r=n.Pu.get(e),i=n.Tu.get(r.targetId);n.isPrimaryClient&&i.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),$p(n.remoteStore,r.targetId))}async function hD(t,e,n){const r=_D(t);try{const i=await function(o,l){const u=we(o),d=tt.now(),f=l.reduce((T,N)=>T.add(N.key),Re());let p,g;return u.persistence.runTransaction("Locally write mutations","readwrite",T=>{let N=wi(),D=Re();return u.Os.getEntries(T,f).next(F=>{N=F,N.forEach((A,_)=>{_.isValidDocument()||(D=D.add(A))})}).next(()=>u.localDocuments.getOverlayedDocuments(T,N)).next(F=>{p=F;const A=[];for(const _ of l){const b=kP(_,p.get(_.key).overlayedDocument);b!=null&&A.push(new Is(_.key,b,KT(b.value.mapValue),ur.exists(!0)))}return u.mutationQueue.addMutationBatch(T,d,A,l)}).next(F=>{g=F;const A=F.applyToLocalDocumentSet(p,D);return u.documentOverlayCache.saveOverlays(T,F.batchId,A)})}).then(()=>({batchId:g.batchId,changes:iI(p)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,l,u){let d=o.Ru[o.currentUser.toKey()];d||(d=new ut(Se)),d=d.insert(l,u),o.Ru[o.currentUser.toKey()]=d}(r,i.batchId,n),await Yl(r,i.changes),await Nd(r.remoteStore)}catch(i){const s=Gp(i,"Failed to persist write");n.reject(s)}}async function FI(t,e){const n=we(t);try{const r=await T2(n.localStore,e);e.targetChanges.forEach((i,s)=>{const o=n.Eu.get(s);o&&(Ue(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.lu=!0:i.modifiedDocuments.size>0?Ue(o.lu,14607):i.removedDocuments.size>0&&(Ue(o.lu,42227),o.lu=!1))}),await Yl(n,r,e)}catch(r){await ma(r)}}function T_(t,e,n){const r=we(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const i=[];r.Pu.forEach((s,o)=>{const l=o.view.va(e);l.snapshot&&i.push(l.snapshot)}),function(o,l){const u=we(o);u.onlineState=l;let d=!1;u.queries.forEach((f,p)=>{for(const g of p.wa)g.va(l)&&(d=!0)}),d&&Qp(u)}(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function fD(t,e,n){const r=we(t);r.sharedClientState.updateQueryState(e,"rejected",n);const i=r.Eu.get(e),s=i&&i.key;if(s){let o=new ut(le.comparator);o=o.insert(s,un.newNoDocument(s,_e.min()));const l=Re().add(s),u=new Ad(_e.min(),new Map,new ut(Se),o,l);await FI(r,u),r.du=r.du.remove(s),r.Eu.delete(e),Yp(r)}else await am(r.localStore,e,!1).then(()=>cm(r,e,n)).catch(ma)}async function mD(t,e){const n=we(t),r=e.batch.batchId;try{const i=await w2(n.localStore,e);UI(n,r,null),zI(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Yl(n,i)}catch(i){await ma(i)}}async function pD(t,e,n){const r=we(t);try{const i=await function(o,l){const u=we(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let f;return u.mutationQueue.lookupMutationBatch(d,l).next(p=>(Ue(p!==null,37113),f=p.keys(),u.mutationQueue.removeMutationBatch(d,p))).next(()=>u.mutationQueue.performConsistencyCheck(d)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(d,f,l)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f)).next(()=>u.localDocuments.getDocuments(d,f))})}(r.localStore,e);UI(r,e,n),zI(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Yl(r,i)}catch(i){await ma(i)}}function zI(t,e){(t.Vu.get(e)||[]).forEach(n=>{n.resolve()}),t.Vu.delete(e)}function UI(t,e,n){const r=we(t);let i=r.Ru[r.currentUser.toKey()];if(i){const s=i.get(e);s&&(n?s.reject(n):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function cm(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Tu.get(e))t.Pu.delete(r),n&&t.hu.pu(r,n);t.Tu.delete(e),t.isPrimaryClient&&t.Au.zr(e).forEach(r=>{t.Au.containsKey(r)||BI(t,r)})}function BI(t,e){t.Iu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&($p(t.remoteStore,n),t.du=t.du.remove(e),t.Eu.delete(n),Yp(t))}function I_(t,e,n){for(const r of n)r instanceof MI?(t.Au.addReference(r.key,e),gD(t,r)):r instanceof LI?(J(Xp,"Document no longer in limbo: "+r.key),t.Au.removeReference(r.key,e),t.Au.containsKey(r.key)||BI(t,r.key)):me(19791,{yu:r})}function gD(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Iu.has(r)||(J(Xp,"New document in limbo: "+n),t.Iu.add(r),Yp(t))}function Yp(t){for(;t.Iu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Iu.values().next().value;t.Iu.delete(e);const n=new le(Xe.fromString(e)),r=t.mu.next();t.Eu.set(r,new sD(n)),t.du=t.du.insert(n,r),NI(t.remoteStore,new Ki(Qr(xp(n.path)),r,"TargetPurposeLimboResolution",_d.ue))}}async function Yl(t,e,n){const r=we(t),i=[],s=[],o=[];r.Pu.isEmpty()||(r.Pu.forEach((l,u)=>{o.push(r.gu(u,e,n).then(d=>{var f;if((d||n)&&r.isPrimaryClient){const p=d?!d.fromCache:(f=n==null?void 0:n.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(u.targetId,p?"current":"not-current")}if(d){i.push(d);const p=Bp.Es(u.targetId,d);s.push(p)}}))}),await Promise.all(o),r.hu.J_(i),await async function(u,d){const f=we(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>$.forEach(d,g=>$.forEach(g.Is,T=>f.persistence.referenceDelegate.addReference(p,g.targetId,T)).next(()=>$.forEach(g.ds,T=>f.persistence.referenceDelegate.removeReference(p,g.targetId,T)))))}catch(p){if(!pa(p))throw p;J(jp,"Failed to update sequence numbers: "+p)}for(const p of d){const g=p.targetId;if(!p.fromCache){const T=f.Fs.get(g),N=T.snapshotVersion,D=T.withLastLimboFreeSnapshotVersion(N);f.Fs=f.Fs.insert(g,D)}}}(r.localStore,s))}async function yD(t,e){const n=we(t);if(!n.currentUser.isEqual(e)){J(Xp,"User change. New user:",e.toKey());const r=await kI(n.localStore,e);n.currentUser=e,function(s,o){s.Vu.forEach(l=>{l.forEach(u=>{u.reject(new Y(B.CANCELLED,o))})}),s.Vu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Yl(n,r.Bs)}}function vD(t,e){const n=we(t),r=n.Eu.get(e);if(r&&r.lu)return Re().add(r.key);{let i=Re();const s=n.Tu.get(e);if(!s)return i;for(const o of s){const l=n.Pu.get(o);i=i.unionWith(l.view.tu)}return i}}function jI(t){const e=we(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=FI.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=vD.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=fD.bind(null,e),e.hu.J_=eD.bind(null,e.eventManager),e.hu.pu=tD.bind(null,e.eventManager),e}function _D(t){const e=we(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=mD.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=pD.bind(null,e),e}class $c{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=bd(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,n){return null}Fu(e,n){return null}vu(e){return E2(this.persistence,new y2,e.initialUser,this.serializer)}Du(e){return new SI(Up.Vi,this.serializer)}bu(e){return new b2}async terminate(){var e,n;(e=this.gcScheduler)===null||e===void 0||e.stop(),(n=this.indexBackfillerScheduler)===null||n===void 0||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}$c.provider={build:()=>new $c};class ED extends $c{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,n){Ue(this.persistence.referenceDelegate instanceof Bc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new n2(r,e.asyncQueue,n)}Du(e){const n=this.cacheSizeBytes!==void 0?Rn.withCacheSize(this.cacheSizeBytes):Rn.DEFAULT;return new SI(r=>Bc.Vi(r,n),this.serializer)}}class dm{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>T_(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=yD.bind(null,this.syncEngine),await Q2(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Y2}()}createDatastore(e){const n=bd(e.databaseInfo.databaseId),r=function(s){return new D2(s)}(e.databaseInfo);return function(s,o,l,u){return new L2(s,o,l,u)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,i,s,o,l){return new F2(r,i,s,o,l)}(this.localStore,this.datastore,e.asyncQueue,n=>T_(this.syncEngine,n,0),function(){return g_.C()?new g_:new C2}())}createSyncEngine(e,n){return function(i,s,o,l,u,d,f){const p=new oD(i,s,o,l,u,d);return f&&(p.fu=!0),p}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(i){const s=we(i);J(Ys,"RemoteStore shutting down."),s.Ia.add(5),await Xl(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(n=this.eventManager)===null||n===void 0||n.terminate()}}dm.provider={build:()=>new dm};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wD{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Ei("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ps="FirestoreClient";class TD{constructor(e,n,r,i,s){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=i,this.user=on.UNAUTHENTICATED,this.clientId=bp.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{J(ps,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(J(ps,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Us;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Gp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Dh(t,e){t.asyncQueue.verifyOperationInProgress(),J(ps,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async i=>{r.isEqual(i)||(await kI(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>{us("Terminating Firestore due to IndexedDb database deletion"),t.terminate().then(()=>{J("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{us("Terminating Firestore due to IndexedDb database deletion failed",i)})}),t._offlineComponents=e}async function S_(t,e){t.asyncQueue.verifyOperationInProgress();const n=await ID(t);J(ps,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>v_(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,i)=>v_(e.remoteStore,i)),t._onlineComponents=e}async function ID(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){J(ps,"Using user provided OfflineComponentProvider");try{await Dh(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(i){return i.name==="FirebaseError"?i.code===B.FAILED_PRECONDITION||i.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(n))throw n;us("Error using user provided cache. Falling back to memory cache: "+n),await Dh(t,new $c)}}else J(ps,"Using default OfflineComponentProvider"),await Dh(t,new ED(void 0));return t._offlineComponents}async function $I(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(J(ps,"Using user provided OnlineComponentProvider"),await S_(t,t._uninitializedComponentsProvider._online)):(J(ps,"Using default OnlineComponentProvider"),await S_(t,new dm))),t._onlineComponents}function SD(t){return $I(t).then(e=>e.syncEngine)}async function k_(t){const e=await $I(t),n=e.eventManager;return n.onListen=aD.bind(null,e.syncEngine),n.onUnlisten=cD.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=lD.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=dD.bind(null,e.syncEngine),n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HI(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A_=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WI="firestore.googleapis.com",b_=!0;class C_{constructor(e){var n,r;if(e.host===void 0){if(e.ssl!==void 0)throw new Y(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=WI,this.ssl=b_}else this.host=e.host,this.ssl=(n=e.ssl)!==null&&n!==void 0?n:b_;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=II;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<e2)throw new Y(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}FR("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=HI((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Rd{constructor(e,n,r,i){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new C_({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Y(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Y(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new C_(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new NR;switch(r.type){case"firstParty":return new xR(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Y(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=A_.get(n);r&&(J("ComponentProvider","Removing Datastore"),A_.delete(n),r.terminate())}(this),Promise.resolve()}}function kD(t,e,n,r={}){var i;t=Gr(t,Rd);const s=Ii(e),o=t._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:t._getEmulatorOptions()}),u=`${e}:${n}`;s&&(cd(`https://${u}`),dd("Firestore",!0)),o.host!==WI&&o.host!==u&&us("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},o),{host:u,ssl:s,emulatorOptions:r});if(!Gs(d,l)&&(t._setSettings(d),r.mockUserToken)){let f,p;if(typeof r.mockUserToken=="string")f=r.mockUserToken,p=on.MOCK_USER;else{f=U0(r.mockUserToken,(i=t._app)===null||i===void 0?void 0:i.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new Y(B.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new on(g)}t._authCredentials=new RR(new OT(f,p))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uo{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new uo(this.firestore,e,this._query)}}class wt{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ss(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new wt(this.firestore,e,this._key)}toJSON(){return{type:wt._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Kl(n,wt._jsonSchema))return new wt(e,r||null,new le(Xe.fromString(n.referencePath)))}}wt._jsonSchemaVersion="firestore/documentReference/1.0",wt._jsonSchema={type:Nt("string",wt._jsonSchemaVersion),referencePath:Nt("string")};class ss extends uo{constructor(e,n,r){super(e,n,xp(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new wt(this.firestore,null,new le(e))}withConverter(e){return new ss(this.firestore,e,this._path)}}function an(t,e,...n){if(t=$e(t),LT("collection","path",e),t instanceof Rd){const r=Xe.fromString(e,...n);return Uv(r),new ss(t,null,r)}{if(!(t instanceof wt||t instanceof ss))throw new Y(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Xe.fromString(e,...n));return Uv(r),new ss(t.firestore,null,r)}}function ze(t,e,...n){if(t=$e(t),arguments.length===1&&(e=bp.newId()),LT("doc","path",e),t instanceof Rd){const r=Xe.fromString(e,...n);return zv(r),new wt(t,null,new le(r))}{if(!(t instanceof wt||t instanceof ss))throw new Y(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Xe.fromString(e,...n));return zv(r),new wt(t.firestore,t instanceof ss?t.converter:null,new le(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const N_="AsyncQueue";class R_{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new bI(this,"async_queue_retry"),this.oc=()=>{const r=Ph();r&&J(N_,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const n=Ph();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const n=Ph();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});const n=new Us;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!pa(e))throw e;J(N_,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){const n=this._c.then(()=>(this.nc=!0,e().catch(r=>{throw this.tc=r,this.nc=!1,Ei("INTERNAL UNHANDLED ERROR: ",P_(r)),r}).then(r=>(this.nc=!1,r))));return this._c=n,n}enqueueAfterDelay(e,n,r){this.ac(),this.sc.indexOf(e)>-1&&(n=0);const i=Kp.createAndSchedule(this,e,n,r,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&me(47125,{hc:P_(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const n of this.ec)if(n.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.ec)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){const n=this.ec.indexOf(e);this.ec.splice(n,1)}}function P_(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D_(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const i=n;for(const s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(t,["next","error","complete"])}class Js extends Rd{constructor(e,n,r,i){super(e,n,r,i),this.type="firestore",this._queue=new R_,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new R_(e),this._firestoreClient=void 0,await e}}}function AD(t,e){const n=typeof t=="object"?t:$l(),r=typeof t=="string"?t:Lc,i=Es(n,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=fp("firestore");s&&kD(i,...s)}return i}function qI(t){if(t._terminated)throw new Y(B.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||bD(t),t._firestoreClient}function bD(t){var e,n,r;const i=t._freezeSettings(),s=function(l,u,d,f){return new QR(l,u,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,HI(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)}(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,i);t._componentsProvider||!((n=i.localCache)===null||n===void 0)&&n._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(t._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),t._firestoreClient=new TD(t._authCredentials,t._appCheckCredentials,t._queue,s,t._componentsProvider&&function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class or{constructor(e){this._byteString=e}static fromBase64String(e){try{return new or(Qt.fromBase64String(e))}catch(n){throw new Y(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new or(Qt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:or._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Kl(e,or._jsonSchema))return or.fromBase64String(e.bytes)}}or._jsonSchemaVersion="firestore/bytes/1.0",or._jsonSchema={type:Nt("string",or._jsonSchemaVersion),bytes:Nt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pd{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new Y(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Wt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dd{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yr{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new Y(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new Y(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Se(this._lat,e._lat)||Se(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Yr._jsonSchemaVersion}}static fromJSON(e){if(Kl(e,Yr._jsonSchema))return new Yr(e.latitude,e.longitude)}}Yr._jsonSchemaVersion="firestore/geoPoint/1.0",Yr._jsonSchema={type:Nt("string",Yr._jsonSchemaVersion),latitude:Nt("number"),longitude:Nt("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Jr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Kl(e,Jr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Jr(e.vectorValues);throw new Y(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Jr._jsonSchemaVersion="firestore/vectorValue/1.0",Jr._jsonSchema={type:Nt("string",Jr._jsonSchemaVersion),vectorValues:Nt("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CD=/^__.*__$/;class ND{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new Is(e,this.data,this.fieldMask,n,this.fieldTransforms):new Gl(e,this.data,n,this.fieldTransforms)}}class KI{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new Is(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function GI(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw me(40011,{Ec:t})}}class Jp{constructor(e,n,r,i,s,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new Jp(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Hc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(GI(this.Ec)&&CD.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class RD{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||bd(e)}Dc(e,n,r,i=!1){return new Jp({Ec:e,methodName:n,bc:r,path:Wt.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function xd(t){const e=t._freezeSettings(),n=bd(t._databaseId);return new RD(t._databaseId,!!e.ignoreUndefinedProperties,n)}function QI(t,e,n,r,i,s={}){const o=t.Dc(s.merge||s.mergeFields?2:0,e,n,i);eg("Data must be an object, but it was:",o,r);const l=XI(r,o);let u,d;if(s.merge)u=new Gn(o.fieldMask),d=o.fieldTransforms;else if(s.mergeFields){const f=[];for(const p of s.mergeFields){const g=hm(e,p,n);if(!o.contains(g))throw new Y(B.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);JI(f,g)||f.push(g)}u=new Gn(f),d=o.fieldTransforms.filter(p=>u.covers(p.field))}else u=null,d=o.fieldTransforms;return new ND(new Dn(l),u,d)}class Od extends Dd{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Od}}class Zp extends Dd{_toFieldTransform(e){return new wP(e.path,new Pl)}isEqual(e){return e instanceof Zp}}function PD(t,e,n,r){const i=t.Dc(1,e,n);eg("Data must be an object, but it was:",i,r);const s=[],o=Dn.empty();Ts(r,(u,d)=>{const f=tg(e,u,n);d=$e(d);const p=i.gc(f);if(d instanceof Od)s.push(f);else{const g=Jl(d,p);g!=null&&(s.push(f),o.set(f,g))}});const l=new Gn(s);return new KI(o,l,i.fieldTransforms)}function DD(t,e,n,r,i,s){const o=t.Dc(1,e,n),l=[hm(e,r,n)],u=[i];if(s.length%2!=0)throw new Y(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<s.length;g+=2)l.push(hm(e,s[g])),u.push(s[g+1]);const d=[],f=Dn.empty();for(let g=l.length-1;g>=0;--g)if(!JI(d,l[g])){const T=l[g];let N=u[g];N=$e(N);const D=o.gc(T);if(N instanceof Od)d.push(T);else{const F=Jl(N,D);F!=null&&(d.push(T),f.set(T,F))}}const p=new Gn(d);return new KI(f,p,o.fieldTransforms)}function xD(t,e,n,r=!1){return Jl(n,t.Dc(r?4:3,e))}function Jl(t,e){if(YI(t=$e(t)))return eg("Unsupported field value:",e,t),XI(t,e);if(t instanceof Dd)return function(r,i){if(!GI(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(r,i){const s=[];let o=0;for(const l of r){let u=Jl(l,i.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(t,e)}return function(r,i){if((r=$e(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return vP(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=tt.fromDate(r);return{timestampValue:Uc(i.serializer,s)}}if(r instanceof tt){const s=new tt(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Uc(i.serializer,s)}}if(r instanceof Yr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof or)return{bytesValue:gI(i.serializer,r._byteString)};if(r instanceof wt){const s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Fp(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Jr)return function(o,l){return{mapValue:{fields:{[WT]:{stringValue:qT},[Vc]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw l.wc("VectorValues must only contain numeric values.");return Op(l.serializer,d)})}}}}}}(r,i);throw i.wc(`Unsupported field value: ${vd(r)}`)}(t,e)}function XI(t,e){const n={};return zT(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ts(t,(r,i)=>{const s=Jl(i,e.Vc(r));s!=null&&(n[r]=s)}),{mapValue:{fields:n}}}function YI(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof tt||t instanceof Yr||t instanceof or||t instanceof wt||t instanceof Dd||t instanceof Jr)}function eg(t,e,n){if(!YI(n)||!VT(n)){const r=vd(n);throw r==="an object"?e.wc(t+" a custom object"):e.wc(t+" "+r)}}function hm(t,e,n){if((e=$e(e))instanceof Pd)return e._internalPath;if(typeof e=="string")return tg(t,e);throw Hc("Field path arguments must be of type string or ",t,!1,void 0,n)}const OD=new RegExp("[~\\*/\\[\\]]");function tg(t,e,n){if(e.search(OD)>=0)throw Hc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Pd(...e.split("."))._internalPath}catch{throw Hc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Hc(t,e,n,r,i){const s=r&&!r.isEmpty(),o=i!==void 0;let l=`Function ${e}() called with invalid data`;n&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${r}`),o&&(u+=` in document ${i}`),u+=")"),new Y(B.INVALID_ARGUMENT,l+t+u)}function JI(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZI{constructor(e,n,r,i,s){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new wt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new MD(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(ng("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class MD extends ZI{data(){return super.data()}}function ng(t,e){return typeof e=="string"?tg(t,e):e instanceof Pd?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LD(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Y(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class rg{}class e1 extends rg{}function Di(t,e,...n){let r=[];e instanceof rg&&r.push(e),r=r.concat(n),function(s){const o=s.filter(u=>u instanceof sg).length,l=s.filter(u=>u instanceof ig).length;if(o>1||o>0&&l>0)throw new Y(B.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const i of r)t=i._apply(t);return t}class ig extends e1{constructor(e,n,r){super(),this._field=e,this._op=n,this._value=r,this.type="where"}static _create(e,n,r){return new ig(e,n,r)}_apply(e){const n=this._parse(e);return t1(e._query,n),new uo(e.firestore,e.converter,tm(e._query,n))}_parse(e){const n=xd(e.firestore);return function(s,o,l,u,d,f,p){let g;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new Y(B.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){O_(p,f);const N=[];for(const D of p)N.push(x_(u,s,D));g={arrayValue:{values:N}}}else g=x_(u,s,p)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||O_(p,f),g=xD(l,o,p,f==="in"||f==="not-in");return Ct.create(d,f,g)}(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}class sg extends rg{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new sg(e,n)}_parse(e){const n=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return n.length===1?n[0]:Pr.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:(function(i,s){let o=i;const l=s.getFlattenedFilters();for(const u of l)t1(o,u),o=tm(o,u)}(e._query,n),new uo(e.firestore,e.converter,tm(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class og extends e1{constructor(e,n){super(),this._field=e,this._direction=n,this.type="orderBy"}static _create(e,n){return new og(e,n)}_apply(e){const n=function(i,s,o){if(i.startAt!==null)throw new Y(B.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new Y(B.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Rl(s,o)}(e._query,this._field,this._direction);return new uo(e.firestore,e.converter,function(i,s){const o=i.explicitOrderBy.concat([s]);return new ga(i.path,i.collectionGroup,o,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,n))}}function xi(t,e="asc"){const n=e,r=ng("orderBy",t);return og._create(r,n)}function x_(t,e,n){if(typeof(n=$e(n))=="string"){if(n==="")throw new Y(B.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!eI(e)&&n.indexOf("/")!==-1)throw new Y(B.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const r=e.path.child(Xe.fromString(n));if(!le.isDocumentKey(r))throw new Y(B.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Gv(t,new le(r))}if(n instanceof wt)return Gv(t,n._key);throw new Y(B.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${vd(n)}.`)}function O_(t,e){if(!Array.isArray(t)||t.length===0)throw new Y(B.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function t1(t,e){const n=function(i,s){for(const o of i)for(const l of o.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null}(t.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(n!==null)throw n===e.op?new Y(B.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Y(B.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}class VD{convertValue(e,n="none"){switch(fs(e)){case 0:return null;case 1:return e.booleanValue;case 2:return _t(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(hs(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw me(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Ts(e,(i,s)=>{r[i]=this.convertValue(s,n)}),r}convertVectorValue(e){var n,r,i;const s=(i=(r=(n=e.fields)===null||n===void 0?void 0:n[Vc].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(o=>_t(o.doubleValue));return new Jr(s)}convertGeoPoint(e){return new Yr(_t(e.latitude),_t(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=wd(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(bl(e));default:return null}}convertTimestamp(e){const n=ds(e);return new tt(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Xe.fromString(e);Ue(TI(r),9688,{name:e});const i=new Cl(r.get(1),r.get(3)),s=new le(r.popFirst(5));return i.isEqual(n)||Ei(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function n1(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class ja{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Bs extends ZI{constructor(e,n,r,i,s,o){super(e,n,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new nc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(ng("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Bs._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Bs._jsonSchemaVersion="firestore/documentSnapshot/1.0",Bs._jsonSchema={type:Nt("string",Bs._jsonSchemaVersion),bundleSource:Nt("string","DocumentSnapshot"),bundleName:Nt("string"),bundle:Nt("string")};class nc extends Bs{data(e={}){return super.data(e)}}class Ko{constructor(e,n,r,i){this._firestore=e,this._userDataWriter=n,this._snapshot=i,this.metadata=new ja(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new nc(this._firestore,this._userDataWriter,r.key,r,new ja(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new Y(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(l=>{const u=new nc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new ja(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(l=>s||l.type!==3).map(l=>{const u=new nc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new ja(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let d=-1,f=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),f=o.indexOf(l.doc.key)),{type:FD(l.type),doc:u,oldIndex:d,newIndex:f}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Ko._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=bp.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(n.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function FD(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return me(61501,{type:t})}}Ko._jsonSchemaVersion="firestore/querySnapshot/1.0",Ko._jsonSchema={type:Nt("string",Ko._jsonSchemaVersion),bundleSource:Nt("string","QuerySnapshot"),bundleName:Nt("string"),bundle:Nt("string")};class r1 extends VD{constructor(e){super(),this.firestore=e}convertBytes(e){return new or(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new wt(this.firestore,null,n)}}function fm(t,e,n){t=Gr(t,wt);const r=Gr(t.firestore,Js),i=n1(t.converter,e,n);return Md(r,[QI(xd(r),"setDoc",t._key,i,t.converter!==null,n).toMutation(t._key,ur.none())])}function Dt(t,e,n,...r){t=Gr(t,wt);const i=Gr(t.firestore,Js),s=xd(i);let o;return o=typeof(e=$e(e))=="string"||e instanceof Pd?DD(s,"updateDoc",t._key,e,n,r):PD(s,"updateDoc",t._key,e),Md(i,[o.toMutation(t._key,ur.exists(!0))])}function Zs(t){return Md(Gr(t.firestore,Js),[new Mp(t._key,ur.none())])}function os(t,e){const n=Gr(t.firestore,Js),r=ze(t),i=n1(t.converter,e);return Md(n,[QI(xd(t.firestore),"addDoc",r._key,i,t.converter!==null,{}).toMutation(r._key,ur.exists(!1))]).then(()=>r)}function Oi(t,...e){var n,r,i;t=$e(t);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||D_(e[o])||(s=e[o++]);const l={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(D_(e[o])){const p=e[o];e[o]=(n=p.next)===null||n===void 0?void 0:n.bind(p),e[o+1]=(r=p.error)===null||r===void 0?void 0:r.bind(p),e[o+2]=(i=p.complete)===null||i===void 0?void 0:i.bind(p)}let u,d,f;if(t instanceof wt)d=Gr(t.firestore,Js),f=xp(t._key.path),u={next:p=>{e[o]&&e[o](zD(d,t,p))},error:e[o+1],complete:e[o+2]};else{const p=Gr(t,uo);d=Gr(p.firestore,Js),f=p._query;const g=new r1(d);u={next:T=>{e[o]&&e[o](new Ko(d,g,p,T))},error:e[o+1],complete:e[o+2]},LD(t._query)}return function(g,T,N,D){const F=new wD(D),A=new nD(T,F,N);return g.asyncQueue.enqueueAndForget(async()=>J2(await k_(g),A)),()=>{F.Ou(),g.asyncQueue.enqueueAndForget(async()=>Z2(await k_(g),A))}}(qI(d),f,l,u)}function Md(t,e){return function(r,i){const s=new Us;return r.asyncQueue.enqueueAndForget(async()=>hD(await SD(r),i,s)),s.promise}(qI(t),e)}function zD(t,e,n){const r=n.docs.get(e._key),i=new r1(t);return new Bs(t,i,e._key,r,new ja(n.hasPendingWrites,n.fromCache),e.converter)}function UD(){return new Zp("serverTimestamp")}(function(e,n=!0){(function(i){fa=i})(so),zn(new Tn("firestore",(r,{instanceIdentifier:i,options:s})=>{const o=r.getProvider("app").getImmediate(),l=new Js(new PR(r.getProvider("auth-internal")),new OR(o,r.getProvider("app-check-internal")),function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new Y(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Cl(d.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:n},s),l._setSettings(s),l},"PUBLIC").setMultipleInstances(!0)),zt(Ov,Mv,e),zt(Ov,Mv,"esm2017")})();const i1="@firebase/installations",ag="0.6.18";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s1=1e4,o1=`w:${ag}`,a1="FIS_v2",BD="https://firebaseinstallations.googleapis.com/v1",jD=60*60*1e3,$D="installations",HD="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WD={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},eo=new _s($D,HD,WD);function l1(t){return t instanceof er&&t.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function u1({projectId:t}){return`${BD}/projects/${t}/installations`}function c1(t){return{token:t.token,requestStatus:2,expiresIn:KD(t.expiresIn),creationTime:Date.now()}}async function d1(t,e){const r=(await e.json()).error;return eo.create("request-failed",{requestName:t,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function h1({apiKey:t}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":t})}function qD(t,{refreshToken:e}){const n=h1(t);return n.append("Authorization",GD(e)),n}async function f1(t){const e=await t();return e.status>=500&&e.status<600?t():e}function KD(t){return Number(t.replace("s","000"))}function GD(t){return`${a1} ${t}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QD({appConfig:t,heartbeatServiceProvider:e},{fid:n}){const r=u1(t),i=h1(t),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const o={fid:n,authVersion:a1,appId:t.appId,sdkVersion:o1},l={method:"POST",headers:i,body:JSON.stringify(o)},u=await f1(()=>fetch(r,l));if(u.ok){const d=await u.json();return{fid:d.fid||n,registrationStatus:2,refreshToken:d.refreshToken,authToken:c1(d.authToken)}}else throw await d1("Create Installation",u)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function m1(t){return new Promise(e=>{setTimeout(e,t)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XD(t){return btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YD=/^[cdef][\w-]{21}$/,mm="";function JD(){try{const t=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(t),t[0]=112+t[0]%16;const n=ZD(t);return YD.test(n)?n:mm}catch{return mm}}function ZD(t){return XD(t).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ld(t){return`${t.appName}!${t.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p1=new Map;function g1(t,e){const n=Ld(t);y1(n,e),ex(n,e)}function y1(t,e){const n=p1.get(t);if(n)for(const r of n)r(e)}function ex(t,e){const n=tx();n&&n.postMessage({key:t,fid:e}),nx()}let Vs=null;function tx(){return!Vs&&"BroadcastChannel"in self&&(Vs=new BroadcastChannel("[Firebase] FID Change"),Vs.onmessage=t=>{y1(t.data.key,t.data.fid)}),Vs}function nx(){p1.size===0&&Vs&&(Vs.close(),Vs=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rx="firebase-installations-database",ix=1,to="firebase-installations-store";let xh=null;function lg(){return xh||(xh=fd(rx,ix,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(to)}}})),xh}async function Wc(t,e){const n=Ld(t),i=(await lg()).transaction(to,"readwrite"),s=i.objectStore(to),o=await s.get(n);return await s.put(e,n),await i.done,(!o||o.fid!==e.fid)&&g1(t,e.fid),e}async function v1(t){const e=Ld(t),r=(await lg()).transaction(to,"readwrite");await r.objectStore(to).delete(e),await r.done}async function Vd(t,e){const n=Ld(t),i=(await lg()).transaction(to,"readwrite"),s=i.objectStore(to),o=await s.get(n),l=e(o);return l===void 0?await s.delete(n):await s.put(l,n),await i.done,l&&(!o||o.fid!==l.fid)&&g1(t,l.fid),l}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ug(t){let e;const n=await Vd(t.appConfig,r=>{const i=sx(r),s=ox(t,i);return e=s.registrationPromise,s.installationEntry});return n.fid===mm?{installationEntry:await e}:{installationEntry:n,registrationPromise:e}}function sx(t){const e=t||{fid:JD(),registrationStatus:0};return _1(e)}function ox(t,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(eo.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const n={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},r=ax(t,n);return{installationEntry:n,registrationPromise:r}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:lx(t)}:{installationEntry:e}}async function ax(t,e){try{const n=await QD(t,e);return Wc(t.appConfig,n)}catch(n){throw l1(n)&&n.customData.serverCode===409?await v1(t.appConfig):await Wc(t.appConfig,{fid:e.fid,registrationStatus:0}),n}}async function lx(t){let e=await M_(t.appConfig);for(;e.registrationStatus===1;)await m1(100),e=await M_(t.appConfig);if(e.registrationStatus===0){const{installationEntry:n,registrationPromise:r}=await ug(t);return r||n}return e}function M_(t){return Vd(t,e=>{if(!e)throw eo.create("installation-not-found");return _1(e)})}function _1(t){return ux(t)?{fid:t.fid,registrationStatus:0}:t}function ux(t){return t.registrationStatus===1&&t.registrationTime+s1<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cx({appConfig:t,heartbeatServiceProvider:e},n){const r=dx(t,n),i=qD(t,n),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const o={installation:{sdkVersion:o1,appId:t.appId}},l={method:"POST",headers:i,body:JSON.stringify(o)},u=await f1(()=>fetch(r,l));if(u.ok){const d=await u.json();return c1(d)}else throw await d1("Generate Auth Token",u)}function dx(t,{fid:e}){return`${u1(t)}/${e}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cg(t,e=!1){let n;const r=await Vd(t.appConfig,s=>{if(!E1(s))throw eo.create("not-registered");const o=s.authToken;if(!e&&mx(o))return s;if(o.requestStatus===1)return n=hx(t,e),s;{if(!navigator.onLine)throw eo.create("app-offline");const l=gx(s);return n=fx(t,l),l}});return n?await n:r.authToken}async function hx(t,e){let n=await L_(t.appConfig);for(;n.authToken.requestStatus===1;)await m1(100),n=await L_(t.appConfig);const r=n.authToken;return r.requestStatus===0?cg(t,e):r}function L_(t){return Vd(t,e=>{if(!E1(e))throw eo.create("not-registered");const n=e.authToken;return yx(n)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function fx(t,e){try{const n=await cx(t,e),r=Object.assign(Object.assign({},e),{authToken:n});return await Wc(t.appConfig,r),n}catch(n){if(l1(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await v1(t.appConfig);else{const r=Object.assign(Object.assign({},e),{authToken:{requestStatus:0}});await Wc(t.appConfig,r)}throw n}}function E1(t){return t!==void 0&&t.registrationStatus===2}function mx(t){return t.requestStatus===2&&!px(t)}function px(t){const e=Date.now();return e<t.creationTime||t.creationTime+t.expiresIn<e+jD}function gx(t){const e={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},t),{authToken:e})}function yx(t){return t.requestStatus===1&&t.requestTime+s1<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vx(t){const e=t,{installationEntry:n,registrationPromise:r}=await ug(e);return r?r.catch(console.error):cg(e).catch(console.error),n.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _x(t,e=!1){const n=t;return await Ex(n),(await cg(n,e)).token}async function Ex(t){const{registrationPromise:e}=await ug(t);e&&await e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wx(t){if(!t||!t.options)throw Oh("App Configuration");if(!t.name)throw Oh("App Name");const e=["projectId","apiKey","appId"];for(const n of e)if(!t.options[n])throw Oh(n);return{appName:t.name,projectId:t.options.projectId,apiKey:t.options.apiKey,appId:t.options.appId}}function Oh(t){return eo.create("missing-app-config-values",{valueName:t})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const w1="installations",Tx="installations-internal",Ix=t=>{const e=t.getProvider("app").getImmediate(),n=wx(e),r=Es(e,"heartbeat");return{app:e,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},Sx=t=>{const e=t.getProvider("app").getImmediate(),n=Es(e,w1).getImmediate();return{getId:()=>vx(n),getToken:i=>_x(n,i)}};function kx(){zn(new Tn(w1,Ix,"PUBLIC")),zn(new Tn(Tx,Sx,"PRIVATE"))}kx();zt(i1,ag);zt(i1,ag,"esm2017");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ax="/firebase-messaging-sw.js",bx="/firebase-cloud-messaging-push-scope",T1="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",Cx="https://fcmregistrations.googleapis.com/v1",I1="google.c.a.c_id",Nx="google.c.a.c_l",Rx="google.c.a.ts",Px="google.c.a.e",V_=1e4;var F_;(function(t){t[t.DATA_MESSAGE=1]="DATA_MESSAGE",t[t.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(F_||(F_={}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License. You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under the License
 * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
 * or implied. See the License for the specific language governing permissions and limitations under
 * the License.
 */var Ol;(function(t){t.PUSH_RECEIVED="push-received",t.NOTIFICATION_CLICKED="notification-clicked"})(Ol||(Ol={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oi(t){const e=new Uint8Array(t);return btoa(String.fromCharCode(...e)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function Dx(t){const e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/\-/g,"+").replace(/_/g,"/"),r=atob(n),i=new Uint8Array(r.length);for(let s=0;s<r.length;++s)i[s]=r.charCodeAt(s);return i}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mh="fcm_token_details_db",xx=5,z_="fcm_token_object_Store";async function Ox(t){if("databases"in indexedDB&&!(await indexedDB.databases()).map(s=>s.name).includes(Mh))return null;let e=null;return(await fd(Mh,xx,{upgrade:async(r,i,s,o)=>{var l;if(i<2||!r.objectStoreNames.contains(z_))return;const u=o.objectStore(z_),d=await u.index("fcmSenderId").get(t);if(await u.clear(),!!d){if(i===2){const f=d;if(!f.auth||!f.p256dh||!f.endpoint)return;e={token:f.fcmToken,createTime:(l=f.createTime)!==null&&l!==void 0?l:Date.now(),subscriptionOptions:{auth:f.auth,p256dh:f.p256dh,endpoint:f.endpoint,swScope:f.swScope,vapidKey:typeof f.vapidKey=="string"?f.vapidKey:oi(f.vapidKey)}}}else if(i===3){const f=d;e={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:oi(f.auth),p256dh:oi(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:oi(f.vapidKey)}}}else if(i===4){const f=d;e={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:oi(f.auth),p256dh:oi(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:oi(f.vapidKey)}}}}}})).close(),await Sh(Mh),await Sh("fcm_vapid_details_db"),await Sh("undefined"),Mx(e)?e:null}function Mx(t){if(!t||!t.subscriptionOptions)return!1;const{subscriptionOptions:e}=t;return typeof t.createTime=="number"&&t.createTime>0&&typeof t.token=="string"&&t.token.length>0&&typeof e.auth=="string"&&e.auth.length>0&&typeof e.p256dh=="string"&&e.p256dh.length>0&&typeof e.endpoint=="string"&&e.endpoint.length>0&&typeof e.swScope=="string"&&e.swScope.length>0&&typeof e.vapidKey=="string"&&e.vapidKey.length>0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lx="firebase-messaging-database",Vx=1,Ml="firebase-messaging-store";let Lh=null;function S1(){return Lh||(Lh=fd(Lx,Vx,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(Ml)}}})),Lh}async function Fx(t){const e=k1(t),r=await(await S1()).transaction(Ml).objectStore(Ml).get(e);if(r)return r;{const i=await Ox(t.appConfig.senderId);if(i)return await dg(t,i),i}}async function dg(t,e){const n=k1(t),i=(await S1()).transaction(Ml,"readwrite");return await i.objectStore(Ml).put(e,n),await i.done,e}function k1({appConfig:t}){return t.appId}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zx={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used."},wn=new _s("messaging","Messaging",zx);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ux(t,e){const n=await fg(t),r=A1(e),i={method:"POST",headers:n,body:JSON.stringify(r)};let s;try{s=await(await fetch(hg(t.appConfig),i)).json()}catch(o){throw wn.create("token-subscribe-failed",{errorInfo:o==null?void 0:o.toString()})}if(s.error){const o=s.error.message;throw wn.create("token-subscribe-failed",{errorInfo:o})}if(!s.token)throw wn.create("token-subscribe-no-token");return s.token}async function Bx(t,e){const n=await fg(t),r=A1(e.subscriptionOptions),i={method:"PATCH",headers:n,body:JSON.stringify(r)};let s;try{s=await(await fetch(`${hg(t.appConfig)}/${e.token}`,i)).json()}catch(o){throw wn.create("token-update-failed",{errorInfo:o==null?void 0:o.toString()})}if(s.error){const o=s.error.message;throw wn.create("token-update-failed",{errorInfo:o})}if(!s.token)throw wn.create("token-update-no-token");return s.token}async function jx(t,e){const r={method:"DELETE",headers:await fg(t)};try{const s=await(await fetch(`${hg(t.appConfig)}/${e}`,r)).json();if(s.error){const o=s.error.message;throw wn.create("token-unsubscribe-failed",{errorInfo:o})}}catch(i){throw wn.create("token-unsubscribe-failed",{errorInfo:i==null?void 0:i.toString()})}}function hg({projectId:t}){return`${Cx}/projects/${t}/registrations`}async function fg({appConfig:t,installations:e}){const n=await e.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":t.apiKey,"x-goog-firebase-installations-auth":`FIS ${n}`})}function A1({p256dh:t,auth:e,endpoint:n,vapidKey:r}){const i={web:{endpoint:n,auth:e,p256dh:t}};return r!==T1&&(i.web.applicationPubKey=r),i}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $x=7*24*60*60*1e3;async function Hx(t){const e=await qx(t.swRegistration,t.vapidKey),n={vapidKey:t.vapidKey,swScope:t.swRegistration.scope,endpoint:e.endpoint,auth:oi(e.getKey("auth")),p256dh:oi(e.getKey("p256dh"))},r=await Fx(t.firebaseDependencies);if(r){if(Kx(r.subscriptionOptions,n))return Date.now()>=r.createTime+$x?Wx(t,{token:r.token,createTime:Date.now(),subscriptionOptions:n}):r.token;try{await jx(t.firebaseDependencies,r.token)}catch(i){console.warn(i)}return U_(t.firebaseDependencies,n)}else return U_(t.firebaseDependencies,n)}async function Wx(t,e){try{const n=await Bx(t.firebaseDependencies,e),r=Object.assign(Object.assign({},e),{token:n,createTime:Date.now()});return await dg(t.firebaseDependencies,r),n}catch(n){throw n}}async function U_(t,e){const r={token:await Ux(t,e),createTime:Date.now(),subscriptionOptions:e};return await dg(t,r),r.token}async function qx(t,e){const n=await t.pushManager.getSubscription();return n||t.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Dx(e)})}function Kx(t,e){const n=e.vapidKey===t.vapidKey,r=e.endpoint===t.endpoint,i=e.auth===t.auth,s=e.p256dh===t.p256dh;return n&&r&&i&&s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function B_(t){const e={from:t.from,collapseKey:t.collapse_key,messageId:t.fcmMessageId};return Gx(e,t),Qx(e,t),Xx(e,t),e}function Gx(t,e){if(!e.notification)return;t.notification={};const n=e.notification.title;n&&(t.notification.title=n);const r=e.notification.body;r&&(t.notification.body=r);const i=e.notification.image;i&&(t.notification.image=i);const s=e.notification.icon;s&&(t.notification.icon=s)}function Qx(t,e){e.data&&(t.data=e.data)}function Xx(t,e){var n,r,i,s,o;if(!e.fcmOptions&&!(!((n=e.notification)===null||n===void 0)&&n.click_action))return;t.fcmOptions={};const l=(i=(r=e.fcmOptions)===null||r===void 0?void 0:r.link)!==null&&i!==void 0?i:(s=e.notification)===null||s===void 0?void 0:s.click_action;l&&(t.fcmOptions.link=l);const u=(o=e.fcmOptions)===null||o===void 0?void 0:o.analytics_label;u&&(t.fcmOptions.analyticsLabel=u)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yx(t){return typeof t=="object"&&!!t&&I1 in t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jx(t){if(!t||!t.options)throw Vh("App Configuration Object");if(!t.name)throw Vh("App Name");const e=["projectId","apiKey","appId","messagingSenderId"],{options:n}=t;for(const r of e)if(!n[r])throw Vh(r);return{appName:t.name,projectId:n.projectId,apiKey:n.apiKey,appId:n.appId,senderId:n.messagingSenderId}}function Vh(t){return wn.create("missing-app-config-values",{valueName:t})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zx{constructor(e,n,r){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.logEvents=[],this.isLogServiceStarted=!1;const i=Jx(e);this.firebaseDependencies={app:e,appConfig:i,installations:n,analyticsProvider:r}}_delete(){return Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eO(t){try{t.swRegistration=await navigator.serviceWorker.register(Ax,{scope:bx}),t.swRegistration.update().catch(()=>{}),await tO(t.swRegistration)}catch(e){throw wn.create("failed-service-worker-registration",{browserErrorMessage:e==null?void 0:e.message})}}async function tO(t){return new Promise((e,n)=>{const r=setTimeout(()=>n(new Error(`Service worker not registered after ${V_} ms`)),V_),i=t.installing||t.waiting;t.active?(clearTimeout(r),e()):i?i.onstatechange=s=>{var o;((o=s.target)===null||o===void 0?void 0:o.state)==="activated"&&(i.onstatechange=null,clearTimeout(r),e())}:(clearTimeout(r),n(new Error("No incoming service worker found.")))})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nO(t,e){if(!e&&!t.swRegistration&&await eO(t),!(!e&&t.swRegistration)){if(!(e instanceof ServiceWorkerRegistration))throw wn.create("invalid-sw-registration");t.swRegistration=e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rO(t,e){e?t.vapidKey=e:t.vapidKey||(t.vapidKey=T1)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function b1(t,e){if(!navigator)throw wn.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw wn.create("permission-blocked");return await rO(t,e==null?void 0:e.vapidKey),await nO(t,e==null?void 0:e.serviceWorkerRegistration),Hx(t)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iO(t,e,n){const r=sO(e);(await t.firebaseDependencies.analyticsProvider.get()).logEvent(r,{message_id:n[I1],message_name:n[Nx],message_time:n[Rx],message_device_time:Math.floor(Date.now()/1e3)})}function sO(t){switch(t){case Ol.NOTIFICATION_CLICKED:return"notification_open";case Ol.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oO(t,e){const n=e.data;if(!n.isFirebaseMessaging)return;t.onMessageHandler&&n.messageType===Ol.PUSH_RECEIVED&&(typeof t.onMessageHandler=="function"?t.onMessageHandler(B_(n)):t.onMessageHandler.next(B_(n)));const r=n.data;Yx(r)&&r[Px]==="1"&&await iO(t,n.messageType,r)}const j_="@firebase/messaging",$_="0.12.22";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aO=t=>{const e=new Zx(t.getProvider("app").getImmediate(),t.getProvider("installations-internal").getImmediate(),t.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",n=>oO(e,n)),e},lO=t=>{const e=t.getProvider("messaging").getImmediate();return{getToken:r=>b1(e,r)}};function uO(){zn(new Tn("messaging",aO,"PUBLIC")),zn(new Tn("messaging-internal",lO,"PRIVATE")),zt(j_,$_),zt(j_,$_,"esm2017")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function C1(){try{await pp()}catch{return!1}return typeof window<"u"&&mp()&&j0()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cO(t=$l()){return C1().then(e=>{if(!e)throw wn.create("unsupported-browser")},e=>{throw wn.create("indexed-db-unsupported")}),Es($e(t),"messaging").getImmediate()}async function dO(t,e){return t=$e(t),b1(t,e)}uO();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hO=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),N1=(...t)=>t.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fO={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mO=M.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i="",children:s,iconNode:o,...l},u)=>M.createElement("svg",{ref:u,...fO,width:e,height:e,stroke:t,strokeWidth:r?Number(n)*24/Number(e):n,className:N1("lucide",i),...l},[...o.map(([d,f])=>M.createElement(d,f)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=(t,e)=>{const n=M.forwardRef(({className:r,...i},s)=>M.createElement(mO,{ref:s,iconNode:e,className:N1(`lucide-${hO(t)}`,r),...i}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=Je("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pm=Je("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Je("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=Je("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pO=Je("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gm=Je("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gO=Je("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ll=Je("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=Je("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yO=Je("FolderPlus",[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vO=Je("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _O=Je("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=Je("MessageSquareWarning",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v2",key:"stiyo7"}],["path",{d:"M12 13h.01",key:"y0uutt"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EO=Je("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=Je("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wO=Je("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=Je("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cr=Je("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=Je("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D1=Je("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qt=Je("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TO=Je("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IO=Je("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SO=Je("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kO=Je("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge=Je("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var AO="firebase",bO="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zt(AO,bO,"app");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Q_="analytics",CO="firebase_id",NO="origin",RO=60*1e3,PO="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",pg="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fn=new hd("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DO={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},dr=new _s("analytics","Analytics",DO);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xO(t){if(!t.startsWith(pg)){const e=dr.create("invalid-gtag-resource",{gtagURL:t});return Fn.warn(e.message),""}return t}function x1(t){return Promise.all(t.map(e=>e.catch(n=>n)))}function OO(t,e){let n;return window.trustedTypes&&(n=window.trustedTypes.createPolicy(t,e)),n}function MO(t,e){const n=OO("firebase-js-sdk-policy",{createScriptURL:xO}),r=document.createElement("script"),i=`${pg}?l=${t}&id=${e}`;r.src=n?n==null?void 0:n.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function LO(t){let e=[];return Array.isArray(window[t])?e=window[t]:window[t]=e,e}async function VO(t,e,n,r,i,s){const o=r[i];try{if(o)await e[o];else{const u=(await x1(n)).find(d=>d.measurementId===i);u&&await e[u.appId]}}catch(l){Fn.error(l)}t("config",i,s)}async function FO(t,e,n,r,i){try{let s=[];if(i&&i.send_to){let o=i.send_to;Array.isArray(o)||(o=[o]);const l=await x1(n);for(const u of o){const d=l.find(p=>p.measurementId===u),f=d&&e[d.appId];if(f)s.push(f);else{s=[];break}}}s.length===0&&(s=Object.values(e)),await Promise.all(s),t("event",r,i||{})}catch(s){Fn.error(s)}}function zO(t,e,n,r){async function i(s,...o){try{if(s==="event"){const[l,u]=o;await FO(t,e,n,l,u)}else if(s==="config"){const[l,u]=o;await VO(t,e,n,r,l,u)}else if(s==="consent"){const[l,u]=o;t("consent",l,u)}else if(s==="get"){const[l,u,d]=o;t("get",l,u,d)}else if(s==="set"){const[l]=o;t("set",l)}else t(s,...o)}catch(l){Fn.error(l)}}return i}function UO(t,e,n,r,i){let s=function(...o){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=zO(s,t,e,n),{gtagCore:s,wrappedGtag:window[i]}}function BO(t){const e=window.document.getElementsByTagName("script");for(const n of Object.values(e))if(n.src&&n.src.includes(pg)&&n.src.includes(t))return n;return null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jO=30,$O=1e3;class HO{constructor(e={},n=$O){this.throttleMetadata=e,this.intervalMillis=n}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,n){this.throttleMetadata[e]=n}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const O1=new HO;function WO(t){return new Headers({Accept:"application/json","x-goog-api-key":t})}async function qO(t){var e;const{appId:n,apiKey:r}=t,i={method:"GET",headers:WO(r)},s=PO.replace("{app-id}",n),o=await fetch(s,i);if(o.status!==200&&o.status!==304){let l="";try{const u=await o.json();!((e=u.error)===null||e===void 0)&&e.message&&(l=u.error.message)}catch{}throw dr.create("config-fetch-failed",{httpStatus:o.status,responseMessage:l})}return o.json()}async function KO(t,e=O1,n){const{appId:r,apiKey:i,measurementId:s}=t.options;if(!r)throw dr.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw dr.create("no-api-key")}const o=e.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},l=new XO;return setTimeout(async()=>{l.abort()},RO),M1({appId:r,apiKey:i,measurementId:s},o,l,e)}async function M1(t,{throttleEndTimeMillis:e,backoffCount:n},r,i=O1){var s;const{appId:o,measurementId:l}=t;try{await GO(r,e)}catch(u){if(l)return Fn.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${l} provided in the "measurementId" field in the local Firebase config. [${u==null?void 0:u.message}]`),{appId:o,measurementId:l};throw u}try{const u=await qO(t);return i.deleteThrottleMetadata(o),u}catch(u){const d=u;if(!QO(d)){if(i.deleteThrottleMetadata(o),l)return Fn.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${l} provided in the "measurementId" field in the local Firebase config. [${d==null?void 0:d.message}]`),{appId:o,measurementId:l};throw u}const f=Number((s=d==null?void 0:d.customData)===null||s===void 0?void 0:s.httpStatus)===503?iv(n,i.intervalMillis,jO):iv(n,i.intervalMillis),p={throttleEndTimeMillis:Date.now()+f,backoffCount:n+1};return i.setThrottleMetadata(o,p),Fn.debug(`Calling attemptFetch again in ${f} millis`),M1(t,p,r,i)}}function GO(t,e){return new Promise((n,r)=>{const i=Math.max(e-Date.now(),0),s=setTimeout(n,i);t.addEventListener(()=>{clearTimeout(s),r(dr.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function QO(t){if(!(t instanceof er)||!t.customData)return!1;const e=Number(t.customData.httpStatus);return e===429||e===500||e===503||e===504}class XO{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function YO(t,e,n,r,i){if(i&&i.global){t("event",n,r);return}else{const s=await e,o=Object.assign(Object.assign({},r),{send_to:s});t("event",n,o)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JO(){if(mp())try{await pp()}catch(t){return Fn.warn(dr.create("indexeddb-unavailable",{errorInfo:t==null?void 0:t.toString()}).message),!1}else return Fn.warn(dr.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function ZO(t,e,n,r,i,s,o){var l;const u=KO(t);u.then(T=>{n[T.measurementId]=T.appId,t.options.measurementId&&T.measurementId!==t.options.measurementId&&Fn.warn(`The measurement ID in the local Firebase config (${t.options.measurementId}) does not match the measurement ID fetched from the server (${T.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(T=>Fn.error(T)),e.push(u);const d=JO().then(T=>{if(T)return r.getId()}),[f,p]=await Promise.all([u,d]);BO(s)||MO(s,f.measurementId),i("js",new Date);const g=(l=o==null?void 0:o.config)!==null&&l!==void 0?l:{};return g[NO]="firebase",g.update=!0,p!=null&&(g[CO]=p),i("config",f.measurementId,g),f.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eM{constructor(e){this.app=e}_delete(){return delete il[this.app.options.appId],Promise.resolve()}}let il={},X_=[];const Y_={};let Fh="dataLayer",tM="gtag",J_,L1,Z_=!1;function nM(){const t=[];if(B0()&&t.push("This is a browser extension environment."),j0()||t.push("Cookies are not available."),t.length>0){const e=t.map((r,i)=>`(${i+1}) ${r}`).join(" "),n=dr.create("invalid-analytics-context",{errorInfo:e});Fn.warn(n.message)}}function rM(t,e,n){nM();const r=t.options.appId;if(!r)throw dr.create("no-app-id");if(!t.options.apiKey)if(t.options.measurementId)Fn.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${t.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw dr.create("no-api-key");if(il[r]!=null)throw dr.create("already-exists",{id:r});if(!Z_){LO(Fh);const{wrappedGtag:s,gtagCore:o}=UO(il,X_,Y_,Fh,tM);L1=s,J_=o,Z_=!0}return il[r]=ZO(t,X_,Y_,e,J_,Fh,n),new eM(t)}function iM(t,e,n,r){t=$e(t),YO(L1,il[t.app.options.appId],e,n,r).catch(i=>Fn.error(i))}const eE="@firebase/analytics",tE="0.10.17";function sM(){zn(new Tn(Q_,(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();return rM(r,i,n)},"PUBLIC")),zn(new Tn("analytics-internal",t,"PRIVATE")),zt(eE,tE),zt(eE,tE,"esm2017");function t(e){try{const n=e.getProvider(Q_).getImmediate();return{logEvent:(r,i,s)=>iM(n,r,i,s)}}catch(n){throw dr.create("interop-component-reg-failed",{reason:n})}}}sM();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V1="firebasestorage.googleapis.com",F1="storageBucket",oM=2*60*1e3,aM=10*60*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yt extends er{constructor(e,n,r=0){super(zh(e),`Firebase Storage: ${n} (${zh(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,yt.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return zh(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var gt;(function(t){t.UNKNOWN="unknown",t.OBJECT_NOT_FOUND="object-not-found",t.BUCKET_NOT_FOUND="bucket-not-found",t.PROJECT_NOT_FOUND="project-not-found",t.QUOTA_EXCEEDED="quota-exceeded",t.UNAUTHENTICATED="unauthenticated",t.UNAUTHORIZED="unauthorized",t.UNAUTHORIZED_APP="unauthorized-app",t.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",t.INVALID_CHECKSUM="invalid-checksum",t.CANCELED="canceled",t.INVALID_EVENT_NAME="invalid-event-name",t.INVALID_URL="invalid-url",t.INVALID_DEFAULT_BUCKET="invalid-default-bucket",t.NO_DEFAULT_BUCKET="no-default-bucket",t.CANNOT_SLICE_BLOB="cannot-slice-blob",t.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",t.NO_DOWNLOAD_URL="no-download-url",t.INVALID_ARGUMENT="invalid-argument",t.INVALID_ARGUMENT_COUNT="invalid-argument-count",t.APP_DELETED="app-deleted",t.INVALID_ROOT_OPERATION="invalid-root-operation",t.INVALID_FORMAT="invalid-format",t.INTERNAL_ERROR="internal-error",t.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(gt||(gt={}));function zh(t){return"storage/"+t}function gg(){const t="An unknown error occurred, please check the error payload for server response.";return new yt(gt.UNKNOWN,t)}function lM(t){return new yt(gt.OBJECT_NOT_FOUND,"Object '"+t+"' does not exist.")}function uM(t){return new yt(gt.QUOTA_EXCEEDED,"Quota for bucket '"+t+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function cM(){const t="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new yt(gt.UNAUTHENTICATED,t)}function dM(){return new yt(gt.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function hM(t){return new yt(gt.UNAUTHORIZED,"User does not have permission to access '"+t+"'.")}function fM(){return new yt(gt.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function mM(){return new yt(gt.CANCELED,"User canceled the upload/download.")}function pM(t){return new yt(gt.INVALID_URL,"Invalid URL '"+t+"'.")}function gM(t){return new yt(gt.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+t+"'.")}function yM(){return new yt(gt.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+F1+"' property when initializing the app?")}function vM(){return new yt(gt.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function _M(){return new yt(gt.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function EM(t){return new yt(gt.UNSUPPORTED_ENVIRONMENT,`${t} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function ym(t){return new yt(gt.INVALID_ARGUMENT,t)}function z1(){return new yt(gt.APP_DELETED,"The Firebase app was deleted.")}function wM(t){return new yt(gt.INVALID_ROOT_OPERATION,"The operation '"+t+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function sl(t,e){return new yt(gt.INVALID_FORMAT,"String does not match format '"+t+"': "+e)}function Pa(t){throw new yt(gt.INTERNAL_ERROR,"Internal error: "+t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qn{constructor(e,n){this.bucket=e,this.path_=n}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,n){let r;try{r=Qn.makeFromUrl(e,n)}catch{return new Qn(e,"")}if(r.path==="")return r;throw gM(e)}static makeFromUrl(e,n){let r=null;const i="([A-Za-z0-9.\\-_]+)";function s(L){L.path.charAt(L.path.length-1)==="/"&&(L.path_=L.path_.slice(0,-1))}const o="(/(.*))?$",l=new RegExp("^gs://"+i+o,"i"),u={bucket:1,path:3};function d(L){L.path_=decodeURIComponent(L.path)}const f="v[A-Za-z0-9_]+",p=n.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",T=new RegExp(`^https?://${p}/${f}/b/${i}/o${g}`,"i"),N={bucket:1,path:3},D=n===V1?"(?:storage.googleapis.com|storage.cloud.google.com)":n,F="([^?#]*)",A=new RegExp(`^https?://${D}/${i}/${F}`,"i"),b=[{regex:l,indices:u,postModify:s},{regex:T,indices:N,postModify:d},{regex:A,indices:{bucket:1,path:2},postModify:d}];for(let L=0;L<b.length;L++){const V=b[L],j=V.regex.exec(e);if(j){const E=j[V.indices.bucket];let v=j[V.indices.path];v||(v=""),r=new Qn(E,v),V.postModify(r);break}}if(r==null)throw pM(e);return r}}class TM{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IM(t,e,n){let r=1,i=null,s=null,o=!1,l=0;function u(){return l===2}let d=!1;function f(...F){d||(d=!0,e.apply(null,F))}function p(F){i=setTimeout(()=>{i=null,t(T,u())},F)}function g(){s&&clearTimeout(s)}function T(F,...A){if(d){g();return}if(F){g(),f.call(null,F,...A);return}if(u()||o){g(),f.call(null,F,...A);return}r<64&&(r*=2);let b;l===1?(l=2,b=0):b=(r+Math.random())*1e3,p(b)}let N=!1;function D(F){N||(N=!0,g(),!d&&(i!==null?(F||(l=2),clearTimeout(i),p(0)):F||(l=1)))}return p(0),s=setTimeout(()=>{o=!0,D(!0)},n),D}function SM(t){t(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kM(t){return t!==void 0}function AM(t){return typeof t=="object"&&!Array.isArray(t)}function yg(t){return typeof t=="string"||t instanceof String}function nE(t){return vg()&&t instanceof Blob}function vg(){return typeof Blob<"u"}function rE(t,e,n,r){if(r<e)throw ym(`Invalid value for '${t}'. Expected ${e} or greater.`);if(r>n)throw ym(`Invalid value for '${t}'. Expected ${n} or less.`)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _g(t,e,n){let r=e;return n==null&&(r=`https://${e}`),`${n}://${r}/v0${t}`}function U1(t){const e=encodeURIComponent;let n="?";for(const r in t)if(t.hasOwnProperty(r)){const i=e(r)+"="+e(t[r]);n=n+i+"&"}return n=n.slice(0,-1),n}var js;(function(t){t[t.NO_ERROR=0]="NO_ERROR",t[t.NETWORK_ERROR=1]="NETWORK_ERROR",t[t.ABORT=2]="ABORT"})(js||(js={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bM(t,e){const n=t>=500&&t<600,i=[408,429].indexOf(t)!==-1,s=e.indexOf(t)!==-1;return n||i||s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CM{constructor(e,n,r,i,s,o,l,u,d,f,p,g=!0,T=!1){this.url_=e,this.method_=n,this.headers_=r,this.body_=i,this.successCodes_=s,this.additionalRetryCodes_=o,this.callback_=l,this.errorCallback_=u,this.timeout_=d,this.progressCallback_=f,this.connectionFactory_=p,this.retry=g,this.isUsingEmulator=T,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((N,D)=>{this.resolve_=N,this.reject_=D,this.start_()})}start_(){const e=(r,i)=>{if(i){r(!1,new Pu(!1,null,!0));return}const s=this.connectionFactory_();this.pendingConnection_=s;const o=l=>{const u=l.loaded,d=l.lengthComputable?l.total:-1;this.progressCallback_!==null&&this.progressCallback_(u,d)};this.progressCallback_!==null&&s.addUploadProgressListener(o),s.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&s.removeUploadProgressListener(o),this.pendingConnection_=null;const l=s.getErrorCode()===js.NO_ERROR,u=s.getStatus();if(!l||bM(u,this.additionalRetryCodes_)&&this.retry){const f=s.getErrorCode()===js.ABORT;r(!1,new Pu(!1,null,f));return}const d=this.successCodes_.indexOf(u)!==-1;r(!0,new Pu(d,s))})},n=(r,i)=>{const s=this.resolve_,o=this.reject_,l=i.connection;if(i.wasSuccessCode)try{const u=this.callback_(l,l.getResponse());kM(u)?s(u):s()}catch(u){o(u)}else if(l!==null){const u=gg();u.serverResponse=l.getErrorText(),this.errorCallback_?o(this.errorCallback_(l,u)):o(u)}else if(i.canceled){const u=this.appDelete_?z1():mM();o(u)}else{const u=fM();o(u)}};this.canceled_?n(!1,new Pu(!1,null,!0)):this.backoffId_=IM(e,n,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&SM(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Pu{constructor(e,n,r){this.wasSuccessCode=e,this.connection=n,this.canceled=!!r}}function NM(t,e){e!==null&&e.length>0&&(t.Authorization="Firebase "+e)}function RM(t,e){t["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function PM(t,e){e&&(t["X-Firebase-GMPID"]=e)}function DM(t,e){e!==null&&(t["X-Firebase-AppCheck"]=e)}function xM(t,e,n,r,i,s,o=!0,l=!1){const u=U1(t.urlParams),d=t.url+u,f=Object.assign({},t.headers);return PM(f,e),NM(f,n),RM(f,s),DM(f,r),new CM(d,t.method,f,t.body,t.successCodes,t.additionalRetryCodes,t.handler,t.errorHandler,t.timeout,t.progressCallback,i,o,l)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OM(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function MM(...t){const e=OM();if(e!==void 0){const n=new e;for(let r=0;r<t.length;r++)n.append(t[r]);return n.getBlob()}else{if(vg())return new Blob(t);throw new yt(gt.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function LM(t,e,n){return t.webkitSlice?t.webkitSlice(e,n):t.mozSlice?t.mozSlice(e,n):t.slice?t.slice(e,n):null}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VM(t){if(typeof atob>"u")throw EM("base-64");return atob(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $r={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Uh{constructor(e,n){this.data=e,this.contentType=n||null}}function FM(t,e){switch(t){case $r.RAW:return new Uh(B1(e));case $r.BASE64:case $r.BASE64URL:return new Uh(j1(t,e));case $r.DATA_URL:return new Uh(UM(e),BM(e))}throw gg()}function B1(t){const e=[];for(let n=0;n<t.length;n++){let r=t.charCodeAt(n);if(r<=127)e.push(r);else if(r<=2047)e.push(192|r>>6,128|r&63);else if((r&64512)===55296)if(!(n<t.length-1&&(t.charCodeAt(n+1)&64512)===56320))e.push(239,191,189);else{const s=r,o=t.charCodeAt(++n);r=65536|(s&1023)<<10|o&1023,e.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63)}else(r&64512)===56320?e.push(239,191,189):e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function zM(t){let e;try{e=decodeURIComponent(t)}catch{throw sl($r.DATA_URL,"Malformed data URL.")}return B1(e)}function j1(t,e){switch(t){case $r.BASE64:{const i=e.indexOf("-")!==-1,s=e.indexOf("_")!==-1;if(i||s)throw sl(t,"Invalid character '"+(i?"-":"_")+"' found: is it base64url encoded?");break}case $r.BASE64URL:{const i=e.indexOf("+")!==-1,s=e.indexOf("/")!==-1;if(i||s)throw sl(t,"Invalid character '"+(i?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let n;try{n=VM(e)}catch(i){throw i.message.includes("polyfill")?i:sl(t,"Invalid character found")}const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}class $1{constructor(e){this.base64=!1,this.contentType=null;const n=e.match(/^data:([^,]+)?,/);if(n===null)throw sl($r.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=n[1]||null;r!=null&&(this.base64=jM(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}function UM(t){const e=new $1(t);return e.base64?j1($r.BASE64,e.rest):zM(e.rest)}function BM(t){return new $1(t).contentType}function jM(t,e){return t.length>=e.length?t.substring(t.length-e.length)===e:!1}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hi{constructor(e,n){let r=0,i="";nE(e)?(this.data_=e,r=e.size,i=e.type):e instanceof ArrayBuffer?(n?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(n?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=i}size(){return this.size_}type(){return this.type_}slice(e,n){if(nE(this.data_)){const r=this.data_,i=LM(r,e,n);return i===null?null:new Hi(i)}else{const r=new Uint8Array(this.data_.buffer,e,n-e);return new Hi(r,!0)}}static getBlob(...e){if(vg()){const n=e.map(r=>r instanceof Hi?r.data_:r);return new Hi(MM.apply(null,n))}else{const n=e.map(o=>yg(o)?FM($r.RAW,o).data:o.data_);let r=0;n.forEach(o=>{r+=o.byteLength});const i=new Uint8Array(r);let s=0;return n.forEach(o=>{for(let l=0;l<o.length;l++)i[s++]=o[l]}),new Hi(i,!0)}}uploadData(){return this.data_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H1(t){let e;try{e=JSON.parse(t)}catch{return null}return AM(e)?e:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $M(t){if(t.length===0)return null;const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function HM(t,e){const n=e.split("/").filter(r=>r.length>0).join("/");return t.length===0?n:t+"/"+n}function W1(t){const e=t.lastIndexOf("/",t.length-2);return e===-1?t:t.slice(e+1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WM(t,e){return e}class vn{constructor(e,n,r,i){this.server=e,this.local=n||e,this.writable=!!r,this.xform=i||WM}}let Du=null;function qM(t){return!yg(t)||t.length<2?t:W1(t)}function q1(){if(Du)return Du;const t=[];t.push(new vn("bucket")),t.push(new vn("generation")),t.push(new vn("metageneration")),t.push(new vn("name","fullPath",!0));function e(s,o){return qM(o)}const n=new vn("name");n.xform=e,t.push(n);function r(s,o){return o!==void 0?Number(o):o}const i=new vn("size");return i.xform=r,t.push(i),t.push(new vn("timeCreated")),t.push(new vn("updated")),t.push(new vn("md5Hash",null,!0)),t.push(new vn("cacheControl",null,!0)),t.push(new vn("contentDisposition",null,!0)),t.push(new vn("contentEncoding",null,!0)),t.push(new vn("contentLanguage",null,!0)),t.push(new vn("contentType",null,!0)),t.push(new vn("metadata","customMetadata",!0)),Du=t,Du}function KM(t,e){function n(){const r=t.bucket,i=t.fullPath,s=new Qn(r,i);return e._makeStorageReference(s)}Object.defineProperty(t,"ref",{get:n})}function GM(t,e,n){const r={};r.type="file";const i=n.length;for(let s=0;s<i;s++){const o=n[s];r[o.local]=o.xform(r,e[o.server])}return KM(r,t),r}function K1(t,e,n){const r=H1(e);return r===null?null:GM(t,r,n)}function QM(t,e,n,r){const i=H1(e);if(i===null||!yg(i.downloadTokens))return null;const s=i.downloadTokens;if(s.length===0)return null;const o=encodeURIComponent;return s.split(",").map(d=>{const f=t.bucket,p=t.fullPath,g="/b/"+o(f)+"/o/"+o(p),T=_g(g,n,r),N=U1({alt:"media",token:d});return T+N})[0]}function XM(t,e){const n={},r=e.length;for(let i=0;i<r;i++){const s=e[i];s.writable&&(n[s.server]=t[s.local])}return JSON.stringify(n)}class G1{constructor(e,n,r,i){this.url=e,this.method=n,this.handler=r,this.timeout=i,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Q1(t){if(!t)throw gg()}function YM(t,e){function n(r,i){const s=K1(t,i,e);return Q1(s!==null),s}return n}function JM(t,e){function n(r,i){const s=K1(t,i,e);return Q1(s!==null),QM(s,i,t.host,t._protocol)}return n}function X1(t){function e(n,r){let i;return n.getStatus()===401?n.getErrorText().includes("Firebase App Check token is invalid")?i=dM():i=cM():n.getStatus()===402?i=uM(t.bucket):n.getStatus()===403?i=hM(t.path):i=r,i.status=n.getStatus(),i.serverResponse=r.serverResponse,i}return e}function ZM(t){const e=X1(t);function n(r,i){let s=e(r,i);return r.getStatus()===404&&(s=lM(t.path)),s.serverResponse=i.serverResponse,s}return n}function eL(t,e,n){const r=e.fullServerUrl(),i=_g(r,t.host,t._protocol),s="GET",o=t.maxOperationRetryTime,l=new G1(i,s,JM(t,n),o);return l.errorHandler=ZM(e),l}function tL(t,e){return t&&t.contentType||e&&e.type()||"application/octet-stream"}function nL(t,e,n){const r=Object.assign({},n);return r.fullPath=t.path,r.size=e.size(),r.contentType||(r.contentType=tL(null,e)),r}function rL(t,e,n,r,i){const s=e.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function l(){let b="";for(let L=0;L<2;L++)b=b+Math.random().toString().slice(2);return b}const u=l();o["Content-Type"]="multipart/related; boundary="+u;const d=nL(e,r,i),f=XM(d,n),p="--"+u+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+f+`\r
--`+u+`\r
Content-Type: `+d.contentType+`\r
\r
`,g=`\r
--`+u+"--",T=Hi.getBlob(p,r,g);if(T===null)throw vM();const N={name:d.fullPath},D=_g(s,t.host,t._protocol),F="POST",A=t.maxUploadRetryTime,_=new G1(D,F,YM(t,n),A);return _.urlParams=N,_.headers=o,_.body=T.uploadData(),_.errorHandler=X1(e),_}class iL{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=js.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=js.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=js.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,n,r,i,s){if(this.sent_)throw Pa("cannot .send() more than once");if(Ii(e)&&r&&(this.xhr_.withCredentials=!0),this.sent_=!0,this.xhr_.open(n,e,!0),s!==void 0)for(const o in s)s.hasOwnProperty(o)&&this.xhr_.setRequestHeader(o,s[o].toString());return i!==void 0?this.xhr_.send(i):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw Pa("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw Pa("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw Pa("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw Pa("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class sL extends iL{initXhr(){this.xhr_.responseType="text"}}function Y1(){return new sL}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class no{constructor(e,n){this._service=e,n instanceof Qn?this._location=n:this._location=Qn.makeFromUrl(n,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,n){return new no(e,n)}get root(){const e=new Qn(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return W1(this._location.path)}get storage(){return this._service}get parent(){const e=$M(this._location.path);if(e===null)return null;const n=new Qn(this._location.bucket,e);return new no(this._service,n)}_throwIfRoot(e){if(this._location.path==="")throw wM(e)}}function oL(t,e,n){t._throwIfRoot("uploadBytes");const r=rL(t.storage,t._location,q1(),new Hi(e,!0),n);return t.storage.makeRequestWithTokens(r,Y1).then(i=>({metadata:i,ref:t}))}function aL(t){t._throwIfRoot("getDownloadURL");const e=eL(t.storage,t._location,q1());return t.storage.makeRequestWithTokens(e,Y1).then(n=>{if(n===null)throw _M();return n})}function lL(t,e){const n=HM(t._location.path,e),r=new Qn(t._location.bucket,n);return new no(t.storage,r)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uL(t){return/^[A-Za-z]+:\/\//.test(t)}function cL(t,e){return new no(t,e)}function J1(t,e){if(t instanceof Eg){const n=t;if(n._bucket==null)throw yM();const r=new no(n,n._bucket);return e!=null?J1(r,e):r}else return e!==void 0?lL(t,e):t}function dL(t,e){if(e&&uL(e)){if(t instanceof Eg)return cL(t,e);throw ym("To use ref(service, url), the first argument must be a Storage instance.")}else return J1(t,e)}function iE(t,e){const n=e==null?void 0:e[F1];return n==null?null:Qn.makeFromBucketSpec(n,t)}function hL(t,e,n,r={}){t.host=`${e}:${n}`;const i=Ii(e);i&&(cd(`https://${t.host}/b`),dd("Storage",!0)),t._isUsingEmulator=!0,t._protocol=i?"https":"http";const{mockUserToken:s}=r;s&&(t._overrideAuthToken=typeof s=="string"?s:U0(s,t.app.options.projectId))}class Eg{constructor(e,n,r,i,s,o=!1){this.app=e,this._authProvider=n,this._appCheckProvider=r,this._url=i,this._firebaseVersion=s,this._isUsingEmulator=o,this._bucket=null,this._host=V1,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=oM,this._maxUploadRetryTime=aM,this._requests=new Set,i!=null?this._bucket=Qn.makeFromBucketSpec(i,this._host):this._bucket=iE(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=Qn.makeFromBucketSpec(this._url,e):this._bucket=iE(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){rE("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){rE("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const n=await e.getToken();if(n!==null)return n.accessToken}return null}async _getAppCheckToken(){if(qn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new no(this,e)}_makeRequest(e,n,r,i,s=!0){if(this._deleted)return new TM(z1());{const o=xM(e,this._appId,r,i,n,this._firebaseVersion,s,this._isUsingEmulator);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,n){const[r,i]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,n,r,i).getPromise()}}const sE="@firebase/storage",oE="0.13.14";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Z1="storage";function Fd(t,e,n){return t=$e(t),oL(t,e,n)}function zd(t){return t=$e(t),aL(t)}function Ud(t,e){return t=$e(t),dL(t,e)}function fL(t=$l(),e){t=$e(t);const r=Es(t,Z1).getImmediate({identifier:e}),i=fp("storage");return i&&mL(r,...i),r}function mL(t,e,n,r={}){hL(t,e,n,r)}function pL(t,{instanceIdentifier:e}){const n=t.getProvider("app").getImmediate(),r=t.getProvider("auth-internal"),i=t.getProvider("app-check-internal");return new Eg(n,r,i,e,so)}function gL(){zn(new Tn(Z1,pL,"PUBLIC").setMultipleInstances(!0)),zt(sE,oE,""),zt(sE,oE,"esm2017")}gL();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yL="type.googleapis.com/google.protobuf.Int64Value",vL="type.googleapis.com/google.protobuf.UInt64Value";function eS(t,e){const n={};for(const r in t)t.hasOwnProperty(r)&&(n[r]=e(t[r]));return n}function qc(t){if(t==null)return null;if(t instanceof Number&&(t=t.valueOf()),typeof t=="number"&&isFinite(t)||t===!0||t===!1||Object.prototype.toString.call(t)==="[object String]")return t;if(t instanceof Date)return t.toISOString();if(Array.isArray(t))return t.map(e=>qc(e));if(typeof t=="function"||typeof t=="object")return eS(t,e=>qc(e));throw new Error("Data cannot be encoded in JSON: "+t)}function aa(t){if(t==null)return t;if(t["@type"])switch(t["@type"]){case yL:case vL:{const e=Number(t.value);if(isNaN(e))throw new Error("Data cannot be decoded from JSON: "+t);return e}default:throw new Error("Data cannot be decoded from JSON: "+t)}return Array.isArray(t)?t.map(e=>aa(e)):typeof t=="function"||typeof t=="object"?eS(t,e=>aa(e)):t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wg="functions";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aE={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class On extends er{constructor(e,n,r){super(`${wg}/${e}`,n||""),this.details=r,Object.setPrototypeOf(this,On.prototype)}}function _L(t){if(t>=200&&t<300)return"ok";switch(t){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function Kc(t,e){let n=_L(t),r=n,i;try{const s=e&&e.error;if(s){const o=s.status;if(typeof o=="string"){if(!aE[o])return new On("internal","internal");n=aE[o],r=o}const l=s.message;typeof l=="string"&&(r=l),i=s.details,i!==void 0&&(i=aa(i))}}catch{}return n==="ok"?null:new On(n,r,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EL{constructor(e,n,r,i){this.app=e,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,qn(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.auth=n.getImmediate({optional:!0}),this.messaging=r.getImmediate({optional:!0}),this.auth||n.get().then(s=>this.auth=s,()=>{}),this.messaging||r.get().then(s=>this.messaging=s,()=>{}),this.appCheck||i==null||i.get().then(s=>this.appCheck=s,()=>{})}async getAuthToken(){if(this.auth)try{const e=await this.auth.getToken();return e==null?void 0:e.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(e){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){const n=e?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return n.error?null:n.token}return null}async getContext(e){const n=await this.getAuthToken(),r=await this.getMessagingToken(),i=await this.getAppCheckToken(e);return{authToken:n,messagingToken:r,appCheckToken:i}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vm="us-central1",wL=/^data: (.*?)(?:\n|$)/;function TL(t){let e=null;return{promise:new Promise((n,r)=>{e=setTimeout(()=>{r(new On("deadline-exceeded","deadline-exceeded"))},t)}),cancel:()=>{e&&clearTimeout(e)}}}class IL{constructor(e,n,r,i,s=vm,o=(...l)=>fetch(...l)){this.app=e,this.fetchImpl=o,this.emulatorOrigin=null,this.contextProvider=new EL(e,n,r,i),this.cancelAllRequests=new Promise(l=>{this.deleteService=()=>Promise.resolve(l())});try{const l=new URL(s);this.customDomain=l.origin+(l.pathname==="/"?"":l.pathname),this.region=vm}catch{this.customDomain=null,this.region=s}}_delete(){return this.deleteService()}_url(e){const n=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${n}/${this.region}/${e}`:this.customDomain!==null?`${this.customDomain}/${e}`:`https://${this.region}-${n}.cloudfunctions.net/${e}`}}function SL(t,e,n){const r=Ii(e);t.emulatorOrigin=`http${r?"s":""}://${e}:${n}`,r&&(cd(t.emulatorOrigin),dd("Functions",!0))}function kL(t,e,n){const r=i=>bL(t,e,i,{});return r.stream=(i,s)=>NL(t,e,i,s),r}async function AL(t,e,n,r){n["Content-Type"]="application/json";let i;try{i=await r(t,{method:"POST",body:JSON.stringify(e),headers:n})}catch{return{status:0,json:null}}let s=null;try{s=await i.json()}catch{}return{status:i.status,json:s}}async function tS(t,e){const n={},r=await t.contextProvider.getContext(e.limitedUseAppCheckTokens);return r.authToken&&(n.Authorization="Bearer "+r.authToken),r.messagingToken&&(n["Firebase-Instance-ID-Token"]=r.messagingToken),r.appCheckToken!==null&&(n["X-Firebase-AppCheck"]=r.appCheckToken),n}function bL(t,e,n,r){const i=t._url(e);return CL(t,i,n,r)}async function CL(t,e,n,r){n=qc(n);const i={data:n},s=await tS(t,r),o=r.timeout||7e4,l=TL(o),u=await Promise.race([AL(e,i,s,t.fetchImpl),l.promise,t.cancelAllRequests]);if(l.cancel(),!u)throw new On("cancelled","Firebase Functions instance was deleted.");const d=Kc(u.status,u.json);if(d)throw d;if(!u.json)throw new On("internal","Response is not valid JSON object.");let f=u.json.data;if(typeof f>"u"&&(f=u.json.result),typeof f>"u")throw new On("internal","Response is missing data field.");return{data:aa(f)}}function NL(t,e,n,r){const i=t._url(e);return RL(t,i,n,r||{})}async function RL(t,e,n,r){var i;n=qc(n);const s={data:n},o=await tS(t,r);o["Content-Type"]="application/json",o.Accept="text/event-stream";let l;try{l=await t.fetchImpl(e,{method:"POST",body:JSON.stringify(s),headers:o,signal:r==null?void 0:r.signal})}catch(T){if(T instanceof Error&&T.name==="AbortError"){const D=new On("cancelled","Request was cancelled.");return{data:Promise.reject(D),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(D)}}}}}}const N=Kc(0,null);return{data:Promise.reject(N),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(N)}}}}}}let u,d;const f=new Promise((T,N)=>{u=T,d=N});(i=r==null?void 0:r.signal)===null||i===void 0||i.addEventListener("abort",()=>{const T=new On("cancelled","Request was cancelled.");d(T)});const p=l.body.getReader(),g=PL(p,u,d,r==null?void 0:r.signal);return{stream:{[Symbol.asyncIterator](){const T=g.getReader();return{async next(){const{value:N,done:D}=await T.read();return{value:N,done:D}},async return(){return await T.cancel(),{done:!0,value:void 0}}}}},data:f}}function PL(t,e,n,r){const i=(o,l)=>{const u=o.match(wL);if(!u)return;const d=u[1];try{const f=JSON.parse(d);if("result"in f){e(aa(f.result));return}if("message"in f){l.enqueue(aa(f.message));return}if("error"in f){const p=Kc(0,f);l.error(p),n(p);return}}catch(f){if(f instanceof On){l.error(f),n(f);return}}},s=new TextDecoder;return new ReadableStream({start(o){let l="";return u();async function u(){if(r!=null&&r.aborted){const d=new On("cancelled","Request was cancelled");return o.error(d),n(d),Promise.resolve()}try{const{value:d,done:f}=await t.read();if(f){l.trim()&&i(l.trim(),o),o.close();return}if(r!=null&&r.aborted){const g=new On("cancelled","Request was cancelled");o.error(g),n(g),await t.cancel();return}l+=s.decode(d,{stream:!0});const p=l.split(`
`);l=p.pop()||"";for(const g of p)g.trim()&&i(g.trim(),o);return u()}catch(d){const f=d instanceof On?d:Kc(0,null);o.error(f),n(f)}}},cancel(){return t.cancel()}})}const lE="@firebase/functions",uE="0.12.9";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DL="auth-internal",xL="app-check-internal",OL="messaging-internal";function ML(t){const e=(n,{instanceIdentifier:r})=>{const i=n.getProvider("app").getImmediate(),s=n.getProvider(DL),o=n.getProvider(OL),l=n.getProvider(xL);return new IL(i,s,o,l,r)};zn(new Tn(wg,e,"PUBLIC").setMultipleInstances(!0)),zt(lE,uE,t),zt(lE,uE,"esm2017")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LL(t=$l(),e=vm){const r=Es($e(t),wg).getImmediate({identifier:e}),i=fp("functions");return i&&VL(r,...i),r}function VL(t,e,n){SL($e(t),e,n)}function nS(t,e,n){return kL($e(t),e)}ML();const FL={apiKey:"AIzaSyAto_nGW6s0pEdDZ2RmkXAjrU3x_oL3etA",authDomain:"pcshop-web-manager.firebaseapp.com",projectId:"pcshop-web-manager",storageBucket:"pcshop-web-manager.firebasestorage.app",messagingSenderId:"243721610856",appId:"1:243721610856:web:67c6a703252b6bc472bddd",measurementId:"G-ET66342BXG"},Zl=W0(FL),Bh=bR(Zl),ve=AD(Zl),Bd=fL(Zl),rS=LL(Zl,"europe-west1");nS(rS,"getHardveraproPrice");nS(rS,"getVintedPrice");async function zL(){return await C1()?cO(Zl):null}const UL=["Processzor","Videókártya","Alaplap","Memória","Háttértár","Tápegység","Ház","Hűtő","Egyéb"],cE=["Készleten","Úton","Beépítve","Eladva"];function xu(t){return(t==null?void 0:t.status)==="Eladva"?"Eladva":(t==null?void 0:t.status)==="Beépítve"?"Beépítve":(t==null?void 0:t.status)==="Úton"||(t==null?void 0:t.arrived)===!1||(t==null?void 0:t.isArrived)===!1?"Úton":(t==null?void 0:t.status)||"Készleten"}function Da(){return{uid:`slot-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,file:null}}async function dE(t,e){if(!t)return{url:null,name:null};const n=t.name.replace(/[^a-zA-Z0-9._-]/g,"_"),r=Ud(Bd,`${e}/${Date.now()}_${n}`);return await Fd(r,t),{url:await zd(r),name:t.name}}async function hE(t,e="part_photos"){const n=(t||[]).filter(r=>r==null?void 0:r.file);return n.length===0?[]:Promise.all(n.map(async(r,i)=>{const s=r.file,o=s.name.replace(/[^a-zA-Z0-9._-]/g,"_"),l=`${e}/${Date.now()}_${i}_${o}`,u=Ud(Bd,l);await Fd(u,s);const d=await zd(u);return{id:`${Date.now()}-${i}-${Math.random().toString(36).slice(2,7)}`,name:s.name,url:d}}))}function fE(t){const e=[],n=new Set;return Array.isArray(t==null?void 0:t.photos)&&t.photos.forEach((r,i)=>{const s=typeof r=="string"?r:r==null?void 0:r.url;!s||n.has(s)||(n.add(s),e.push({id:typeof r=="object"&&(r==null?void 0:r.id)||`ph-${i}-${n.size}`,name:typeof r=="object"&&(r==null?void 0:r.name)||`Kép ${i+1}`,url:s}))}),Array.isArray(t==null?void 0:t.photoUrls)&&t.photoUrls.forEach((r,i)=>{!r||n.has(r)||(n.add(r),e.push({id:`purl-${i}-${n.size}`,name:`Kép ${i+1}`,url:r}))}),t!=null&&t.photoFileUrl&&!n.has(t.photoFileUrl)&&(n.add(t.photoFileUrl),e.push({id:"legacy-photo",name:t.photoFileName||"Termékkép",url:t.photoFileUrl})),e}function mE({file:t}){const e=M.useMemo(()=>t?URL.createObjectURL(t):null,[t]);return M.useEffect(()=>()=>{e&&URL.revokeObjectURL(e)},[e]),e?c.createElement("img",{src:e,alt:(t==null?void 0:t.name)||"Előnézet",style:{height:64,width:84,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)",flexShrink:0}}):null}function BL({parts:t=[],userEmail:e}){const n=(e||"").toLowerCase(),[r,i]=M.useState([]),[s,o]=M.useState(!1),[l,u]=M.useState(""),d=M.useMemo(()=>{const x=new Set(UL);return(t||[]).forEach(X=>{X!=null&&X.category&&String(X.category).trim()&&x.add(String(X.category).trim())}),r.forEach(X=>{X&&X.trim()&&x.add(X.trim())}),Array.from(x)},[t,r]),[f,p]=M.useState(!1),[g,T]=M.useState(""),[N,D]=M.useState("Videókártya"),[F,A]=M.useState(""),[_,b]=M.useState(""),[L,V]=M.useState(!1),[j,E]=M.useState(!1),[v,w]=M.useState(null),[I,C]=M.useState([Da()]),[P,k]=M.useState(!1),[Be,he]=M.useState(""),[de,Oe]=M.useState(null),[q,Z]=M.useState(""),[ae,Ie]=M.useState("Videókártya"),[pe,ue]=M.useState(""),[ce,Mt]=M.useState(""),[ct,Rt]=M.useState("Készleten"),[Un,Dr]=M.useState(!1),[Tt,Ut]=M.useState(null),[hn,fn]=M.useState(!1),[dt,mn]=M.useState([]),[kn,pn]=M.useState([]),[gn,Xt]=M.useState(""),[ht,ye]=M.useState(!1),[U,te]=M.useState("active"),[ne,Ee]=M.useState("all"),[ie,se]=M.useState(""),[He,Ve]=M.useState(null),[R,oe]=M.useState(!1),[Ae,rt]=M.useState(null),[Ce,Bn]=M.useState(""),[xr,It]=M.useState(""),[An,Or]=M.useState(!1),[mr,yn]=M.useState(null),[bn,ei]=M.useState(!1),[Yt,pr]=M.useState(null),[Mr,Si]=M.useState(null),Cn=M.useMemo(()=>(t||[]).filter(x=>xu(x)==="Úton").length,[t]),gr=M.useMemo(()=>{const x=ie.trim().toLowerCase();return(t||[]).filter(X=>{const Te=xu(X);return U==="active"?Te==="Készleten":U==="all"?!0:Te===U}).filter(X=>ne==="all"?!0:(X.category||"")===ne).filter(X=>x?(X.name||"").toLowerCase().includes(x)||(X.category||"").toLowerCase().includes(x)||(X.serialNumber||"").toLowerCase().includes(x):!0)},[t,U,ne,ie]);function st(x=null){const X=l.trim();X&&(i(Te=>Te.includes(X)?Te:[...Te,X]),x?x(X):D(X),u(""),o(!1))}function yr(){T(""),D(d[0]||"Videókártya"),A(""),b(""),V(!1),E(!1),w(null),C([Da()]),he("")}function jn(){C(x=>[...x,Da()])}function $n(x,X){C(Te=>Te.map(ke=>ke.uid===x?{...ke,file:X||null}:ke))}function vr(x){C(X=>{const Te=X.filter(ke=>ke.uid!==x);return Te.length>0?Te:[Da()]})}async function ki(x){var Te;x.preventDefault(),he("");const X=Number(_);if(!g.trim()||_.trim()===""||Number.isNaN(X)||X<0){he("Adj meg alkatrésznevet és érvényes beszerzési árat (0 Ft is lehet).");return}k(!0);try{let ke=null,Jt=null;if(v){const S=await dE(v,"invoices");ke=S.url,Jt=S.name}const St=await hE(I,"part_photos"),Nn=St.map(S=>S.url),rr=L?"Úton":"Készleten";await os(an(ve,"parts"),{name:g.trim(),category:N.trim()||"Egyéb",serialNumber:F.trim()||(L?"Úton":"-"),purchasePrice:X,status:rr,arrived:!L,isArrived:!L,buildId:null,soldPrice:null,soldAt:null,paidWithOwnCard:!!j,paidByEmail:j?n:null,invoiceFileUrl:ke,invoiceFileName:Jt,photos:St,photoUrls:Nn,photoFileUrl:Nn[0]||null,photoFileName:((Te=St[0])==null?void 0:Te.name)||null,createdByEmail:n,createdAt:Date.now()}),yr(),p(!1)}catch(ke){console.error("Alkatrész mentési hiba:",ke),he(`Hiba mentés közben: ${(ke==null?void 0:ke.message)||"Ismeretlen hiba"}`)}finally{k(!1)}}function Lr(x){Oe(x),Z(x.name||""),Ie(x.category||d[0]||"Egyéb"),ue(x.serialNumber&&x.serialNumber!=="-"&&x.serialNumber!=="Úton"?x.serialNumber:""),Mt(x.purchasePrice!==void 0&&x.purchasePrice!==null?String(x.purchasePrice):"0"),Rt(xu(x)),Dr(!!x.paidWithOwnCard),Ut(null),fn(!1),mn(fE(x)),pn([]),Xt("")}function va(){pn(x=>[...x,Da()])}function co(x,X){pn(Te=>Te.map(ke=>ke.uid===x?{...ke,file:X||null}:ke))}function Ai(x){pn(X=>X.filter(Te=>Te.uid!==x))}async function Vr(x){var Te;if(x.preventDefault(),!de)return;Xt("");const X=Number(ce);if(!q.trim()||ce.trim()===""||Number.isNaN(X)||X<0){Xt("Adj meg érvényes nevet és beszerzési árat (0 Ft is lehet).");return}ye(!0);try{let ke=hn?null:de.invoiceFileUrl||null,Jt=hn?null:de.invoiceFileName||null;if(Tt){const ge=await dE(Tt,"invoices");ke=ge.url,Jt=ge.name}const St=await hE(kn,"part_photos"),Nn=new Set,rr=[...dt,...St].filter(ge=>!(ge!=null&&ge.url)||Nn.has(ge.url)?!1:(Nn.add(ge.url),!0)),S=rr.map(ge=>ge.url),H=cE.includes(ct)?ct:"Készleten",Q=H!=="Úton";await Dt(ze(ve,"parts",de.id),{name:q.trim(),category:ae.trim()||"Egyéb",serialNumber:pe.trim()||(H==="Úton"?"Úton":"-"),purchasePrice:X,status:H,arrived:Q,isArrived:Q,...Q&&de.arrived===!1?{arrivedAt:Date.now()}:{},...H==="Készleten"?{buildId:null,soldAt:null,soldPrice:null}:{},paidWithOwnCard:!!Un,paidByEmail:Un?de.paidByEmail||n:null,invoiceFileUrl:ke,invoiceFileName:Jt,photos:rr,photoUrls:S,photoFileUrl:S[0]||null,photoFileName:((Te=rr[0])==null?void 0:Te.name)||null,updatedAt:Date.now()}),Oe(null),Ut(null),pn([])}catch(ke){console.error("Alkatrész szerkesztési hiba:",ke),Xt(`Hiba mentés közben: ${(ke==null?void 0:ke.message)||"Ismeretlen hiba"}`)}finally{ye(!1)}}async function _r(){if(!He)return;const x=He;Ve(null),oe(!0);try{const X=x.serialNumber==="Úton"?"-":x.serialNumber||"-";await Dt(ze(ve,"parts",x.id),{status:"Készleten",serialNumber:X,arrived:!0,isArrived:!0,arrivedAt:Date.now()})}finally{oe(!1)}}function tr(x){rt(x),Bn(String(x.soldPrice??x.purchasePrice??0)),It("")}async function nr(x){if(x.preventDefault(),!Ae)return;It("");const X=Number(Ce);if(Ce.trim()===""||Number.isNaN(X)||X<0){It("Adj meg érvényes eladási árat (0 Ft is lehet).");return}Or(!0);try{await Dt(ze(ve,"parts",Ae.id),{status:"Eladva",soldPrice:X,soldAt:Date.now()}),rt(null),Bn("")}finally{Or(!1)}}async function ho(){if(!mr)return;const x=mr;yn(null),ei(!0);try{await Dt(ze(ve,"parts",x.id),{status:"Készleten",arrived:!0,isArrived:!0,soldPrice:null,soldAt:null,buildId:null})}finally{ei(!1)}}async function fo(){if(!Yt)return;const x=Yt;pr(null),Si(x.id);try{await Zs(ze(ve,"parts",x.id))}finally{Si(null)}}const ti=Number((Ae==null?void 0:Ae.purchasePrice)||0),bi=Number(Ce),ni=Number.isNaN(bi)?null:bi-ti,Fr=Tt?Tt.name:!hn&&(de!=null&&de.invoiceFileUrl)?de.invoiceFileName||"Feltöltött számla":null;return c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:14}},c.createElement("h2",{style:{margin:0}},"Készletkövető"),c.createElement("button",{className:"btn btn-green",onClick:()=>{f&&yr(),p(x=>!x)}},f?c.createElement(Ge,{size:16}):c.createElement(cr,{size:16}),f?"Bezárás":"Új alkatrész")),f&&c.createElement("form",{className:"card",onSubmit:ki,style:{marginBottom:16}},c.createElement("h3",{style:{marginTop:0}},"Új alkatrész felvétele a készletbe"),c.createElement("div",{className:"grid-2"},c.createElement("input",{placeholder:"Alkatrész neve (pl. RTX 3060 8 GB)",value:g,onChange:x=>T(x.target.value),required:!0}),c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:4}},c.createElement("span",{className:"muted",style:{fontSize:12}},"Kategória"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"2px 7px",fontSize:11},onClick:()=>o(x=>!x)},c.createElement(yO,{size:12})," Új kategória")),c.createElement("select",{value:N,onChange:x=>D(x.target.value)},d.map(x=>c.createElement("option",{key:x,value:x},x))),s&&c.createElement("div",{className:"row",style:{marginTop:6,gap:6}},c.createElement("input",{placeholder:"Új kategória neve...",value:l,onChange:x=>u(x.target.value)}),c.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"6px 10px",fontSize:12},onClick:()=>st(D)},"Hozzáad"))),c.createElement("input",{placeholder:"Sorozatszám (SN, opcionális)",value:F,onChange:x=>A(x.target.value)}),c.createElement("input",{type:"number",min:"0",placeholder:"Beszerzési ár (Ft)",value:_,onChange:x=>b(x.target.value),required:!0})),c.createElement("div",{className:"grid-2",style:{marginTop:10,gap:10}},c.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Számla csatolása (opcionális — PDF vagy kép)"),c.createElement("input",{type:"file",accept:"application/pdf,image/*",onChange:x=>{var X;return w(((X=x.target.files)==null?void 0:X[0])||null)}}),v&&c.createElement("div",{className:"muted",style:{fontSize:11,marginTop:4}},"Kiválasztva: ",v.name)),c.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"row",style:{marginBottom:6}},c.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},c.createElement(R1,{size:13})," Termékképek (galériából vagy kamerával)"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"2px 8px",fontSize:11},onClick:jn},c.createElement(cr,{size:12})," További kép")),I.map((x,X)=>c.createElement("div",{key:x.uid,style:{display:"flex",alignItems:"center",gap:8,marginBottom:X<I.length-1?8:0}},c.createElement(mE,{file:x.file}),c.createElement("input",{type:"file",accept:"image/*",onChange:Te=>{var ke;return $n(x.uid,((ke=Te.target.files)==null?void 0:ke[0])||null)}}),I.length>1&&c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"5px 7px"},onClick:()=>vr(x.uid),title:"Mező törlése"},c.createElement(Ge,{size:12})))))),c.createElement("div",{className:"row",style:{marginTop:10,gap:16}},c.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6}},c.createElement("input",{type:"checkbox",style:{width:"auto"},checked:L,onChange:x=>V(x.target.checked)}),c.createElement("span",null,"Még nem érkezett meg (Úton)")),c.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6}},c.createElement("input",{type:"checkbox",style:{width:"auto"},checked:j,onChange:x=>E(x.target.checked)}),c.createElement("span",null,"Saját kártyával fizetve (",n,")"))),Be&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},Be),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:P},P?"Mentés...":"Felvétel a készletbe"),c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{yr(),p(!1)}},"Mégse"))),c.createElement("div",{className:"row",style:{marginBottom:14,flexWrap:"wrap",gap:10}},c.createElement("div",{className:"row",style:{flexWrap:"wrap"}},c.createElement("button",{className:`btn ${U==="active"?"":"btn-ghost"}`,onClick:()=>te("active")},"Aktív készlet"),c.createElement("button",{className:`btn ${U==="Úton"?"":"btn-ghost"}`,onClick:()=>te("Úton")},"Úton (",Cn,")"),["Készleten","Beépítve","Eladva"].map(x=>c.createElement("button",{key:x,className:`btn ${U===x?"":"btn-ghost"}`,onClick:()=>te(x)},x)),c.createElement("button",{className:`btn ${U==="all"?"":"btn-ghost"}`,onClick:()=>te("all")},"Összes")),c.createElement("select",{value:ne,onChange:x=>Ee(x.target.value),style:{maxWidth:210}},c.createElement("option",{value:"all"},"Minden kategória"),d.map(x=>c.createElement("option",{key:x,value:x},x))),c.createElement("div",{style:{flex:1,minWidth:200}},c.createElement("input",{placeholder:"Keresés név, kategória vagy SN alapján...",value:ie,onChange:x=>se(x.target.value)}))),gr.length===0?c.createElement("div",{className:"card"},c.createElement("div",{className:"muted"},"Nincs a szűrésnek megfelelő alkatrész.")):c.createElement("div",{className:"grid-2"},gr.map(x=>{var Nn,rr;const X=xu(x),Te=X==="Eladva",ke=X==="Úton",Jt=(rr=(Nn=x.topMarketOffers)==null?void 0:Nn[0])==null?void 0:rr.price,St=fE(x);return c.createElement("div",{className:"card",key:x.id,style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:10,borderRadius:12}},c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:8}},c.createElement("strong",{style:{fontSize:15}},x.name),c.createElement("div",{className:"row"},x.category&&c.createElement("span",{className:"badge badge-indigo"},x.category),c.createElement("span",{className:`badge ${Te?"badge-green":ke?"badge-orange":X==="Beépítve"?"badge-purple":"badge-blue"}`},X))),St.length>0&&c.createElement("div",{style:{marginBottom:8,display:"grid",gridTemplateColumns:St.length===1?"1fr":"repeat(2, 1fr)",gap:6}},St.map(S=>c.createElement("a",{key:S.id,href:S.url,target:"_blank",rel:"noreferrer"},c.createElement("img",{src:S.url,alt:S.name||x.name,style:{width:"100%",height:St.length===1?150:95,objectFit:"cover",borderRadius:8,border:"1px solid var(--border)"}})))),c.createElement("div",{className:"muted",style:{fontSize:12}},"SN: ",c.createElement("strong",null,x.serialNumber||"-"),x.paidWithOwnCard?" • Saját kártyás tétel":""),c.createElement("div",{className:"row",style:{marginTop:8,fontSize:13}},c.createElement("span",null,"Beszerzés: ",c.createElement("strong",null,Number(x.purchasePrice||0).toLocaleString("hu-HU")," Ft")),Te&&x.soldPrice!==null&&x.soldPrice!==void 0?c.createElement("span",{className:"green"},"Eladva: ",c.createElement("strong",null,Number(x.soldPrice).toLocaleString("hu-HU")," Ft")):Jt?c.createElement("span",{className:"muted"},"Piaci ár: ",c.createElement("strong",null,Number(Jt).toLocaleString("hu-HU")," Ft")):null),x.invoiceFileUrl&&c.createElement("div",{style:{marginTop:8}},c.createElement("a",{href:x.invoiceFileUrl,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},c.createElement(Ll,{size:13})," Számla: ",x.invoiceFileName||"Megnyitás"))),c.createElement("div",{className:"row",style:{paddingTop:6,borderTop:"1px solid rgba(255,255,255,0.06)"}},c.createElement("button",{className:"btn btn-ghost",onClick:()=>Lr(x)},c.createElement(mg,{size:14})," Szerkesztés"),ke&&c.createElement("button",{className:"btn btn-orange",disabled:R,onClick:()=>Ve(x)},c.createElement(K_,{size:14})," Megérkezett"),!Te&&!ke&&X!=="Beépítve"&&c.createElement("button",{className:"btn btn-green",onClick:()=>tr(x)},"Eladás"),Te&&c.createElement("button",{className:"btn btn-ghost",disabled:bn,onClick:()=>yn(x)},c.createElement(G_,{size:14})," Eladás visszavonása"),c.createElement("button",{className:"btn btn-red",disabled:Mr===x.id,onClick:()=>pr(x),title:"Törlés"},c.createElement(qt,{size:14})," ",Mr===x.id?"Törlés...":"Törlés")))})),He&&c.createElement("div",{onClick:()=>!R&&Ve(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:x=>x.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Alkatrész érkeztetése"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>Ve(null),disabled:R},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Megérkezett ez a tétel: ",c.createElement("strong",null,He.name),"?",c.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"Állapota ",c.createElement("strong",null,"Készleten")," státuszra vált, és beépíthetővé / eladhatóvá válik.")),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>Ve(null),disabled:R},"Mégse"),c.createElement("button",{type:"button",className:"btn btn-green",disabled:R,onClick:_r},c.createElement(K_,{size:14})," ",R?"Mentés...":"Megérkezett")))),de&&c.createElement("div",{onClick:()=>!ht&&Oe(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3,overflowY:"auto"}},c.createElement("form",{className:"card",onClick:x=>x.stopPropagation(),onSubmit:Vr,style:{width:"100%",maxWidth:540,margin:"auto",borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:12}},c.createElement("h3",{style:{margin:0}},"Alkatrész szerkesztése"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>Oe(null),disabled:ht},c.createElement(Ge,{size:16}))),c.createElement("div",{className:"grid-2"},c.createElement("input",{placeholder:"Alkatrész neve",value:q,onChange:x=>Z(x.target.value),required:!0}),c.createElement("select",{value:ae,onChange:x=>Ie(x.target.value)},d.map(x=>c.createElement("option",{key:x,value:x},x))),c.createElement("input",{placeholder:"Sorozatszám (SN)",value:pe,onChange:x=>ue(x.target.value)}),c.createElement("input",{type:"number",min:"0",placeholder:"Beszerzési ár (Ft)",value:ce,onChange:x=>Mt(x.target.value),required:!0}),c.createElement("select",{value:ct,onChange:x=>Rt(x.target.value)},cE.map(x=>c.createElement("option",{key:x,value:x},x))),c.createElement("div",{style:{display:"flex",alignItems:"center"}},c.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6}},c.createElement("input",{type:"checkbox",style:{width:"auto"},checked:Un,onChange:x=>Dr(x.target.checked)}),c.createElement("span",{style:{fontSize:13}},"Saját kártyás")))),c.createElement("div",{style:{marginTop:12,padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"row",style:{marginBottom:6}},c.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},c.createElement(Ll,{size:13})," Számla (csere vagy törlés)"),Fr&&c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"3px 8px",fontSize:11},onClick:()=>{Ut(null),fn(!0)}},c.createElement(qt,{size:12})," Számla törlése")),c.createElement("input",{type:"file",accept:"application/pdf,image/*",onChange:x=>{var Te;const X=((Te=x.target.files)==null?void 0:Te[0])||null;Ut(X),X&&fn(!1)}}),Fr?c.createElement("div",{className:"muted",style:{fontSize:12,marginTop:4}},"Aktuális számla: ",c.createElement("strong",null,Fr)):c.createElement("div",{className:"muted",style:{fontSize:12,marginTop:4}},"Nincs csatolt számla.")),c.createElement("div",{style:{marginTop:10,padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"row",style:{marginBottom:8}},c.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},c.createElement(vO,{size:13})," Termékképek (galériából vagy kamerával)"),c.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"4px 9px",fontSize:12},onClick:va},c.createElement(cr,{size:13})," További kép feltöltése")),dt.length>0&&c.createElement("div",{style:{marginBottom:8,display:"flex",flexWrap:"wrap",gap:8}},dt.map(x=>c.createElement("div",{key:x.id,style:{position:"relative"}},c.createElement("img",{src:x.url,alt:x.name,style:{height:72,width:92,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)"}}),c.createElement("button",{type:"button",onClick:()=>mn(X=>X.filter(Te=>Te.id!==x.id)),style:{position:"absolute",top:3,right:3,background:"rgba(0,0,0,0.75)",color:"#fff",border:"none",borderRadius:999,width:18,height:18,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0},title:"Kép törlése"},c.createElement(Ge,{size:11}))))),kn.map(x=>c.createElement("div",{key:x.uid,style:{display:"flex",alignItems:"center",gap:8,marginBottom:8}},c.createElement(mE,{file:x.file}),c.createElement("input",{type:"file",accept:"image/*",onChange:X=>{var Te;return co(x.uid,((Te=X.target.files)==null?void 0:Te[0])||null)}}),c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"5px 7px"},onClick:()=>Ai(x.uid),title:"Képmező törlése"},c.createElement(Ge,{size:12}))))),gn&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},gn),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>Oe(null),disabled:ht},"Mégse"),c.createElement("button",{type:"submit",className:"btn btn-green",disabled:ht},c.createElement(pm,{size:15})," ",ht?"Mentés...":"Mentés")))),Ae&&c.createElement("div",{onClick:()=>!An&&rt(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("form",{className:"card",onClick:x=>x.stopPropagation(),onSubmit:nr,style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Alkatrész eladásának rögzítése"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>rt(null),disabled:An},c.createElement(Ge,{size:16}))),c.createElement("div",{className:"muted",style:{marginBottom:12,fontSize:13}},c.createElement("strong",null,Ae.name)," • Beszerzés:"," ",c.createElement("strong",null,ti.toLocaleString("hu-HU")," Ft")),c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladási ár (Ft)"),c.createElement("input",{type:"number",min:"0",value:Ce,onChange:x=>Bn(x.target.value),autoFocus:!0,required:!0}),ni!==null&&c.createElement("div",{className:"row",style:{marginTop:10,fontSize:13}},c.createElement("span",{className:"muted"},"Várható profit:"),c.createElement("strong",{className:ni>=0?"green":"red"},ni>=0?"+":"",ni.toLocaleString("hu-HU")," Ft")),xr&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},xr),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>rt(null),disabled:An},"Mégse"),c.createElement("button",{type:"submit",className:"btn btn-green",disabled:An},c.createElement(pm,{size:15})," ",An?"Mentés...":"Eladás mentése")))),mr&&c.createElement("div",{onClick:()=>!bn&&yn(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:x=>x.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Eladás visszavonása"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>yn(null),disabled:bn},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Visszavonod az eladást: ",c.createElement("strong",null,mr.name),"?",c.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"Az alkatrész újra ",c.createElement("strong",null,"Készleten")," státuszba kerül, és kikerül az eladások közül.")),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>yn(null),disabled:bn},"Mégse"),c.createElement("button",{type:"button",className:"btn btn-green",disabled:bn,onClick:ho},c.createElement(G_,{size:14})," ",bn?"Visszavonás...":"Visszavonás")))),Yt&&c.createElement("div",{onClick:()=>pr(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:x=>x.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Alkatrész törlése"),c.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>pr(null)},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd a készletből: ",c.createElement("strong",null,Yt.name),"?"),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{className:"btn btn-ghost",onClick:()=>pr(null)},"Mégse"),c.createElement("button",{className:"btn btn-red",onClick:fo},c.createElement(qt,{size:14})," Igen, törlöm")))))}const pE=[{key:"cpu",label:"Processzor",category:"Processzor",multi:!1},{key:"gpu",label:"Videókártya",category:"Videókártya",multi:!1},{key:"motherboard",label:"Alaplap",category:"Alaplap",multi:!1},{key:"ram",label:"Memória (RAM)",category:"Memória",multi:!0},{key:"storage",label:"Háttértár (SSD/HDD)",category:"Háttértár",multi:!0},{key:"psu",label:"Tápegység",category:"Tápegység",multi:!1},{key:"case",label:"Ház",category:"Ház",multi:!1},{key:"cooler",label:"Hűtő",category:"Hűtő",multi:!1}],jh={cpu:"",gpu:"",motherboard:"",psu:"",case:"",cooler:""},gE={ram:[""],storage:[""]};function yE(){return{uid:`pc-slot-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,file:null}}async function jL(t){const e=(t||[]).filter(n=>n==null?void 0:n.file);return e.length===0?[]:Promise.all(e.map(async(n,r)=>{const i=n.file,s=i.name.replace(/[^a-zA-Z0-9._-]/g,"_"),o=Ud(Bd,`build_photos/${Date.now()}_${r}_${s}`);await Fd(o,i);const l=await zd(o);return{id:`${Date.now()}-${r}-${Math.random().toString(36).slice(2,7)}`,name:i.name,url:l}}))}function vE(t){const e=[],n=new Set;return Array.isArray(t==null?void 0:t.photos)&&t.photos.forEach((r,i)=>{const s=typeof r=="string"?r:r==null?void 0:r.url;!s||n.has(s)||(n.add(s),e.push({id:typeof r=="object"&&(r==null?void 0:r.id)||`bph-${i}-${n.size}`,name:typeof r=="object"&&(r==null?void 0:r.name)||`PC kép ${i+1}`,url:s}))}),e}function $L({file:t}){const e=M.useMemo(()=>t?URL.createObjectURL(t):null,[t]);return M.useEffect(()=>()=>{e&&URL.revokeObjectURL(e)},[e]),e?c.createElement("img",{src:e,alt:(t==null?void 0:t.name)||"PC előnézet",style:{height:68,width:92,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)",flexShrink:0}}):null}function HL({parts:t=[],builds:e=[]}){const[n,r]=M.useState(!1),[i,s]=M.useState(null),[o,l]=M.useState(""),[u,d]=M.useState(!1),[f,p]=M.useState(""),[g,T]=M.useState([]),[N,D]=M.useState([]),[F,A]=M.useState(!1),[_,b]=M.useState(null),[L,V]=M.useState(""),[j,E]=M.useState(null),[v,w]=M.useState(""),[I,C]=M.useState(""),[P,k]=M.useState(!1),[Be,he]=M.useState(null),[de,Oe]=M.useState(jh),[q,Z]=M.useState(gE),ae=M.useMemo(()=>{const U=new Set((i==null?void 0:i.partIds)||[]);return(t||[]).filter(te=>U.has(te.id)||(te.status||"Készleten")==="Készleten"&&!te.buildId)},[t,i]),Ie=M.useMemo(()=>{const U=Object.values(de).filter(Boolean);return Object.values(q).forEach(te=>{(te||[]).forEach(ne=>{ne&&U.push(ne)})}),U},[de,q]),pe=M.useMemo(()=>{const U=new Map(ae.map(te=>[te.id,te]));return Ie.map(te=>U.get(te)).filter(Boolean)},[ae,Ie]),ue=M.useMemo(()=>pe.reduce((U,te)=>U+Number(te.purchasePrice||0),0),[pe]);function ce(){s(null),l(""),d(!1),p(""),T([]),D([]),V(""),Oe(jh),Z(gE)}function Mt(){ce(),D([yE()]),r(!0)}function ct(U){const te=new Set(U.partIds||[]),ne=(t||[]).filter(R=>te.has(R.id)),Ee={...jh},ie={ram:[],storage:[]},se=new Set;pE.forEach(R=>{const oe=ne.filter(Ae=>(Ae.category||"").toLowerCase()===R.category.toLowerCase());R.multi?(oe.forEach(Ae=>{ie[R.key].push(Ae.id),se.add(Ae.id)}),ie[R.key].length===0&&ie[R.key].push("")):oe[0]&&(Ee[R.key]=oe[0].id,se.add(oe[0].id))});const He=ne.filter(R=>!se.has(R.id));if(He.length>0){const R=ie.storage.filter(Boolean);ie.storage=[...R,...He.map(oe=>oe.id)]}s(U),l(U.name||"");const Ve=U.status==="Eladva";d(Ve),p(Ve&&U.soldPrice!==null&&U.soldPrice!==void 0?String(U.soldPrice):""),T(vE(U)),D([]),Oe(Ee),Z(ie),V(""),r(!0),window.scrollTo({top:0,behavior:"smooth"})}function Rt(){D(U=>[...U,yE()])}function Un(U,te){D(ne=>ne.map(Ee=>Ee.uid===U?{...Ee,file:te||null}:Ee))}function Dr(U){D(te=>te.filter(ne=>ne.uid!==U))}function Tt(U,te){Oe(ne=>({...ne,[U]:te}))}function Ut(U,te,ne){Z(Ee=>{const ie=[...Ee[U]||[""]];return ie[te]=ne,{...Ee,[U]:ie}})}function hn(U){Z(te=>({...te,[U]:[...te[U]||[""],""]}))}function fn(U,te){Z(ne=>{const Ee=(ne[U]||[""]).filter((ie,se)=>se!==te);return{...ne,[U]:Ee.length?Ee:[""]}})}function dt(U,te){return ae.filter(ne=>(ne.category||"").toLowerCase()===U.toLowerCase()?ne.id===te?!0:!Ie.includes(ne.id):!1)}async function mn(U){if(U.preventDefault(),V(""),!o.trim()){V("Add meg a gép nevét.");return}if(pe.length===0){V("Válassz ki legalább egy alkatrészt.");return}const te=u?Number(f):null;if(u&&(f.trim()===""||Number.isNaN(te)||te<0)){V("Add meg a gép eladási árát.");return}A(!0);try{const ne=await jL(N),Ee=new Set,ie=[...g,...ne].filter(Ce=>!(Ce!=null&&Ce.url)||Ee.has(Ce.url)?!1:(Ee.add(Ce.url),!0)),se=Date.now(),He=u?"Eladva":"Összerakva",Ve=pe.map(Ce=>Ce.id),R={name:o.trim(),partIds:Ve,partsSummary:pe.map(Ce=>({id:Ce.id,name:Ce.name,category:Ce.category||"",serialNumber:Ce.serialNumber||"",purchasePrice:Number(Ce.purchasePrice||0),invoiceFileUrl:Ce.invoiceFileUrl||null})),photos:ie,totalCost:ue,status:He,soldPrice:u?te:null,soldAt:u?(i==null?void 0:i.soldAt)||se:null};let oe=i==null?void 0:i.id;i?await Dt(ze(ve,"builds",i.id),R):oe=(await os(an(ve,"builds"),{...R,createdAt:se})).id;const rt=(Array.isArray(i==null?void 0:i.partIds)?i.partIds:[]).filter(Ce=>!Ve.includes(Ce));await Promise.all([...rt.map(Ce=>Dt(ze(ve,"parts",Ce),{buildId:null,status:"Készleten",soldAt:null,soldPrice:null})),...pe.map(Ce=>Dt(ze(ve,"parts",Ce.id),{buildId:oe,status:u?"Eladva":"Beépítve",...u?{soldAt:(i==null?void 0:i.soldAt)||se,soldPrice:te}:{soldAt:null,soldPrice:null}}))]),ce(),r(!1)}catch(ne){console.error("Gép mentési hiba:",ne),V(`Hiba mentés közben: ${(ne==null?void 0:ne.message)||"Ismeretlen hiba"}`)}finally{A(!1)}}function kn(U){E(U),w(String(U.soldPrice??U.totalCost??0)),C("")}async function pn(U){if(U.preventDefault(),!j)return;C("");const te=Number(v);if(v.trim()===""||Number.isNaN(te)||te<0){C("Adj meg érvényes eladási árat (0 Ft is lehet).");return}k(!0);try{const ne=j.soldAt||Date.now();await Dt(ze(ve,"builds",j.id),{status:"Eladva",soldPrice:te,soldAt:ne}),Array.isArray(j.partIds)&&j.partIds.length>0&&await Promise.all(j.partIds.map(Ee=>Dt(ze(ve,"parts",Ee),{status:"Eladva",soldAt:ne}))),E(null),w("")}finally{k(!1)}}async function gn(){if(!Be)return;const U=Be;he(null),b(U.id);try{const te=Array.isArray(U.partIds)?U.partIds:[],ne=Array.isArray(U.partsSummary)?U.partsSummary.map(se=>se==null?void 0:se.id).filter(Boolean):[],Ee=Array.isArray(U.parts)?U.parts.map(se=>typeof se=="string"?se:se==null?void 0:se.id).filter(Boolean):[],ie=Array.from(new Set([...te,...ne,...Ee]));await Promise.all(ie.map(se=>Dt(ze(ve,"parts",se),{status:"Készleten",buildId:null,soldAt:null,soldPrice:null}))),await Zs(ze(ve,"builds",U.id)),(i==null?void 0:i.id)===U.id&&(ce(),r(!1))}finally{b(null)}}const Xt=Number((j==null?void 0:j.totalCost)||0),ht=Number(v),ye=Number.isNaN(ht)?null:ht-Xt;return c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:14}},c.createElement("h2",{style:{margin:0}},"Gépösszeállító"),c.createElement("button",{className:"btn btn-green",onClick:()=>{n?ce():Mt()}},n?c.createElement(Ge,{size:16}):c.createElement(cr,{size:16}),n?"Bezárás":"Új gép készletből")),n&&c.createElement("form",{className:"card",onSubmit:mn,style:{marginBottom:16}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},i?`Gép szerkesztése: ${i.name}`:"Új gép összeállítása alkatrészenként"),i&&c.createElement("span",{className:`badge ${i.status==="Eladva"?"badge-green":"badge-blue"}`},i.status||"Összerakva")),c.createElement("div",{style:{marginBottom:14}},c.createElement("input",{placeholder:"Gép neve (pl. Ryzen 5600 + RTX 3060)",value:o,onChange:U=>l(U.target.value),required:!0})),c.createElement("div",{className:"grid-2",style:{gap:12}},pE.map(U=>{if(!U.multi){const ne=de[U.key]||"",Ee=dt(U.category,ne);return c.createElement("div",{key:U.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"row",style:{marginBottom:6}},c.createElement("strong",null,U.label),c.createElement("span",{className:"muted",style:{fontSize:12}},Ee.length," elérhető")),c.createElement("select",{value:ne,onChange:ie=>Tt(U.key,ie.target.value)},c.createElement("option",{value:""},"-- Nincs kiválasztva --"),Ee.map(ie=>c.createElement("option",{key:ie.id,value:ie.id},ie.name," (",Number(ie.purchasePrice||0).toLocaleString("hu-HU")," Ft)"))))}const te=q[U.key]||[""];return c.createElement("div",{key:U.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"row",style:{marginBottom:6}},c.createElement("strong",null,U.label),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"3px 8px",fontSize:12},onClick:()=>hn(U.key)},c.createElement(cr,{size:12})," Modul / meghajtó")),te.map((ne,Ee)=>{const ie=dt(U.category,ne);return c.createElement("div",{className:"row",key:`${U.key}-${Ee}`,style:{marginBottom:6,gap:6}},c.createElement("select",{value:ne,onChange:se=>Ut(U.key,Ee,se.target.value)},c.createElement("option",{value:""},"-- Válassz ",U.label.toLowerCase()," --"),ie.map(se=>c.createElement("option",{key:se.id,value:se.id},se.name," (",Number(se.purchasePrice||0).toLocaleString("hu-HU")," Ft)"))),te.length>1&&c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"6px 8px"},onClick:()=>fn(U.key,Ee),title:"Slot törlése"},c.createElement(qt,{size:13})))}))})),c.createElement("div",{style:{marginTop:14,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"row",style:{marginBottom:8}},c.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:5}},c.createElement(R1,{size:14})," Képek az elkészült PC-ről (galériából vagy kamerával)"),c.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"4px 9px",fontSize:12},onClick:Rt},c.createElement(cr,{size:13})," További kép feltöltése")),g.length>0&&c.createElement("div",{style:{marginBottom:8,display:"flex",flexWrap:"wrap",gap:8}},g.map(U=>c.createElement("div",{key:U.id,style:{position:"relative"}},c.createElement("img",{src:U.url,alt:U.name,style:{height:76,width:104,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)"}}),c.createElement("button",{type:"button",onClick:()=>T(te=>te.filter(ne=>ne.id!==U.id)),style:{position:"absolute",top:3,right:3,background:"rgba(0,0,0,0.75)",color:"#fff",border:"none",borderRadius:999,width:18,height:18,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0},title:"Kép törlése"},c.createElement(Ge,{size:11}))))),N.map(U=>c.createElement("div",{key:U.uid,style:{display:"flex",alignItems:"center",gap:8,marginBottom:8}},c.createElement($L,{file:U.file}),c.createElement("input",{type:"file",accept:"image/*",onChange:te=>{var ne;return Un(U.uid,((ne=te.target.files)==null?void 0:ne[0])||null)}}),c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"5px 7px"},onClick:()=>Dr(U.uid),title:"Képmező törlése"},c.createElement(Ge,{size:12})))),g.length===0&&N.length===0&&c.createElement("div",{className:"muted",style:{fontSize:12}},"Kattints a „További kép feltöltése” gombra PC-fotó hozzáadásához.")),c.createElement("div",{style:{marginTop:14,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.03)"}},c.createElement("div",{className:"row"},c.createElement("strong",null,"Bekerülési ár:"),c.createElement("strong",{style:{fontSize:16,color:"#60a5fa"}},ue.toLocaleString("hu-HU")," Ft")),pe.length>0&&c.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"Kiválasztva:"," ",pe.map(U=>`${U.name} (${Number(U.purchasePrice||0).toLocaleString("hu-HU")} Ft)`).join(" • ")),c.createElement("div",{className:"row",style:{marginTop:10}},c.createElement("label",null,c.createElement("input",{type:"checkbox",style:{width:"auto"},checked:u,onChange:U=>d(U.target.checked)})," ","Gép eladva egyben"),u&&c.createElement("input",{type:"number",min:"0",placeholder:"Eladási ár (Ft)",value:f,onChange:U=>p(U.target.value),style:{maxWidth:220},required:!0}))),L&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},L),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:F},F?"Mentés...":i?"Módosítások mentése":"Mentés"),c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{ce(),r(!1)}},"Mégse"))),c.createElement("div",{className:"grid-2"},(e||[]).map(U=>{const te=Array.isArray(U.partsSummary)?U.partsSummary:[],ne=Number(U.totalCost||0),Ee=U.soldPrice!==null&&U.soldPrice!==void 0?Number(U.soldPrice):null,ie=U.status==="Eladva",se=ie&&Ee!==null?Ee-ne:null,He=vE(U);return c.createElement("div",{className:"card",key:U.id,style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:12,borderRadius:12}},c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("div",{className:"row",style:{gap:8}},c.createElement(gm,{size:18,color:"#60a5fa"}),c.createElement("strong",{style:{fontSize:16}},U.name)),c.createElement("span",{className:`badge ${ie?"badge-green":"badge-blue"}`},U.status||"Összerakva")),He.length>0&&c.createElement("div",{style:{marginBottom:10,display:"grid",gridTemplateColumns:He.length===1?"1fr":"repeat(2, 1fr)",gap:6}},He.map(Ve=>c.createElement("a",{key:Ve.id,href:Ve.url,target:"_blank",rel:"noreferrer"},c.createElement("img",{src:Ve.url,alt:Ve.name||U.name,style:{width:"100%",height:He.length===1?160:100,objectFit:"cover",borderRadius:8,border:"1px solid var(--border)"}})))),c.createElement("div",{style:{display:"grid",gridTemplateColumns:ie&&se!==null?"repeat(3, 1fr)":"repeat(2, 1fr)",gap:8,padding:10,borderRadius:8,background:"rgba(255, 255, 255, 0.03)",border:"1px solid var(--border)",marginBottom:12}},c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:11}},"Bekerülés"),c.createElement("strong",{style:{fontSize:13}},ne.toLocaleString("hu-HU")," Ft")),ie&&Ee!==null?c.createElement(c.Fragment,null,c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:11}},"Eladva"),c.createElement("strong",{style:{fontSize:13,color:"#60a5fa"}},Ee.toLocaleString("hu-HU")," Ft")),c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:11}},"Profit"),c.createElement("strong",{style:{fontSize:13},className:se>=0?"green":"red"},se>=0?"+":"",se.toLocaleString("hu-HU")," Ft"))):c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:11}},"Állapot"),c.createElement("strong",{style:{fontSize:13}},"Eladásra vár"))),te.length>0&&c.createElement("div",{style:{display:"flex",flexDirection:"column"}},te.map((Ve,R)=>c.createElement("div",{key:`${Ve.id||R}-${R}`,className:"row",style:{padding:"6px 0",borderBottom:R<te.length-1?"1px solid rgba(255,255,255,0.06)":"none",gap:8}},c.createElement("div",{className:"row",style:{gap:8,minWidth:0}},Ve.category&&c.createElement("span",{className:"badge badge-indigo",style:{fontSize:11,padding:"2px 7px",flexShrink:0}},Ve.category),c.createElement("span",{style:{fontSize:13,overflow:"hidden",textOverflow:"ellipsis"}},Ve.name)),c.createElement("span",{className:"muted",style:{fontSize:13,whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"}},Number(Ve.purchasePrice||0).toLocaleString("hu-HU")," Ft"))))),c.createElement("div",{className:"row",style:{paddingTop:6,borderTop:"1px solid rgba(255,255,255,0.06)"}},c.createElement("button",{className:"btn btn-ghost",onClick:()=>ct(U)},c.createElement(mg,{size:14})," Szerkesztés"),!ie&&c.createElement("button",{className:"btn btn-green",onClick:()=>kn(U)},"Eladás rögzítése"),c.createElement("button",{className:"btn btn-red",disabled:_===U.id,onClick:()=>he(U),title:"Gép törlése"},c.createElement(qt,{size:14})," ",_===U.id?"Törlés...":"Törlés")))})),j&&c.createElement("div",{onClick:()=>!P&&E(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("form",{className:"card",onClick:U=>U.stopPropagation(),onSubmit:pn,style:{width:"100%",maxWidth:420,margin:0,borderRadius:12,boxShadow:"0 20px 50px rgba(0, 0, 0, 0.6)"}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Gép eladásának rögzítése"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>E(null),disabled:P},c.createElement(Ge,{size:16}))),c.createElement("div",{className:"muted",style:{marginBottom:12,fontSize:13}},"Gép: ",c.createElement("strong",null,j.name)," • Bekerülés:"," ",c.createElement("strong",null,Xt.toLocaleString("hu-HU")," Ft")),c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladási ár (Ft)"),c.createElement("input",{type:"number",min:"0",value:v,onChange:U=>w(U.target.value),autoFocus:!0,required:!0}),ye!==null&&c.createElement("div",{className:"row",style:{marginTop:10,fontSize:13}},c.createElement("span",{className:"muted"},"Várható profit:"),c.createElement("strong",{className:ye>=0?"green":"red"},ye>=0?"+":"",ye.toLocaleString("hu-HU")," Ft")),I&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},I),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>E(null),disabled:P},"Mégse"),c.createElement("button",{type:"submit",className:"btn btn-green",disabled:P},c.createElement(pm,{size:15})," ",P?"Mentés...":"Eladás rögzítése")))),Be&&c.createElement("div",{onClick:()=>he(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:U=>U.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12,boxShadow:"0 20px 50px rgba(0, 0, 0, 0.6)"}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Gép törlése"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>he(null)},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd ezt a gépet: ",c.createElement("strong",null,Be.name),"?",c.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"A beépített alkatrészei automatikusan visszakerülnek a készletbe.")),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>he(null)},"Mégse"),c.createElement("button",{type:"button",className:"btn btn-red",onClick:gn},c.createElement(qt,{size:14})," Igen, törlöm")))))}const WL=["fabianbal500@gmail.com","beastmaster0626@gmail.com"],_E=10,EE=10;function wE(t){if(!t)return!1;const e=new Date(Number(t)),n=new Date;return e.getFullYear()===n.getFullYear()&&e.getMonth()===n.getMonth()}function qL(t,e){const n=new Map((e||[]).map(o=>[o.id,o])),r=Array.isArray(t.partIds)?t.partIds:Array.isArray(t.parts)?t.parts.map(o=>typeof o=="string"?o:o==null?void 0:o.id).filter(Boolean):[],i=[],s=new Set;return r.forEach(o=>{const l=n.get(o);l!=null&&l.invoiceFileUrl&&!s.has(l.invoiceFileUrl)&&(s.add(l.invoiceFileUrl),i.push({id:l.id,label:l.category?`${l.name} (${l.category})`:l.name,url:l.invoiceFileUrl}))}),i}function KL({parts:t=[],builds:e=[],cardExpenses:n=[],manualSales:r=[],warrantyComplaints:i=[],userEmail:s}){const o=(s||"").toLowerCase(),[l,u]=M.useState(!1),[d,f]=M.useState(""),[p,g]=M.useState(""),[T,N]=M.useState(""),[D,F]=M.useState(!1),[A,_]=M.useState(""),[b,L]=M.useState(!1),[V,j]=M.useState(""),[E,v]=M.useState(""),[w,I]=M.useState("0"),[C,P]=M.useState(""),[k,Be]=M.useState(!1),[he,de]=M.useState(""),[Oe,q]=M.useState(!1),[Z,ae]=M.useState({}),[Ie,pe]=M.useState(null),[ue,ce]=M.useState(null),ct=(t||[]).filter(R=>R.status!=="Eladva").reduce((R,oe)=>R+Number(oe.purchasePrice||0),0),Rt=Math.round(ct*1.225),Un=(t||[]).filter(R=>R.paidWithOwnCard).map(R=>({id:R.id,kind:"part",name:R.name,amount:R.purchasePrice||0,note:`Készlet • SN: ${R.serialNumber||"-"}`,ownerEmail:(R.paidByEmail||o).toLowerCase(),createdAt:R.createdAt||0})),Tt=[...(n||[]).filter(R=>!R.settled).map(R=>({id:R.id,kind:"manual",name:R.name,amount:R.amount||0,note:R.note||"Korábbi / külső tétel",ownerEmail:(R.createdByEmail||"").toLowerCase(),createdAt:R.createdAt||0})),...Un].sort((R,oe)=>oe.createdAt-R.createdAt),Ut=Array.from(new Set([...WL.map(R=>R.toLowerCase()),...Tt.map(R=>R.ownerEmail).filter(Boolean)])),hn=(t||[]).filter(R=>R.status==="Eladva"&&!R.buildId),dt=[...(e||[]).filter(R=>R.status==="Eladva").map(R=>({id:`build-${R.id}`,rawId:R.id,source:"build",partIds:Array.isArray(R.partIds)?R.partIds:[],title:`[Gép] ${R.name}`,cost:Number(R.totalCost||0),price:Number(R.soldPrice||0),profit:Number(R.soldPrice||0)-Number(R.totalCost||0),soldAt:R.soldAt||0,note:"",invoices:qL(R,t)})),...hn.map(R=>({id:`part-${R.id}`,rawId:R.id,source:"part",title:R.name,cost:Number(R.purchasePrice||0),price:Number(R.soldPrice||0),profit:Number(R.soldPrice||0)-Number(R.purchasePrice||0),soldAt:R.soldAt||0,note:"",invoices:R.invoiceFileUrl?[{id:R.id,label:R.name,url:R.invoiceFileUrl}]:[]})),...(r||[]).map(R=>({id:`spontaneous-${R.id}`,rawId:R.id,source:"spontaneous",title:`[Spontán] ${R.title}`,cost:Number(R.cost||0),price:Number(R.price||0),profit:Number(R.price||0)-Number(R.cost||0),soldAt:R.soldAt||R.createdAt||0,note:R.note||"",invoices:[]}))].sort((R,oe)=>oe.soldAt-R.soldAt),mn=(i||[]).filter(R=>wE(R.createdAt)).reduce((R,oe)=>R+Number(oe.cost||0),0),kn=(i||[]).reduce((R,oe)=>R+Number(oe.cost||0),0),pn=dt.filter(R=>wE(R.soldAt)),gn=pn.reduce((R,oe)=>R+Number(oe.price||0),0),ht=pn.reduce((R,oe)=>R+Number(oe.profit||0),0)-mn,U=dt.reduce((R,oe)=>R+Number(oe.profit||0),0)-kn,te=dt.length>_E,ne=Oe?dt:dt.slice(0,_E);function Ee(R){ae(oe=>({...oe,[R]:!oe[R]}))}async function ie(R){R.preventDefault(),_("");const oe=Number(p);if(!d.trim()||p.trim()===""||Number.isNaN(oe)||oe<0){_("Adj meg érvényes tételnevet és összeget (0 Ft is lehet).");return}F(!0);try{await os(an(ve,"card_expenses"),{name:d.trim(),amount:oe,note:T.trim(),createdByEmail:o,settled:!1,createdAt:Date.now()}),f(""),g(""),N(""),u(!1)}catch(Ae){_(`Hiba mentés közben: ${(Ae==null?void 0:Ae.message)||"Ismeretlen hiba"}`)}finally{F(!1)}}async function se(R){R.ownerEmail===o&&(R.kind==="part"?await Dt(ze(ve,"parts",R.id),{paidWithOwnCard:!1}):await Dt(ze(ve,"card_expenses",R.id),{settled:!0,settledAt:Date.now()}))}async function He(R){R.preventDefault(),de("");const oe=Number(E),Ae=w.trim()===""?0:Number(w);if(!V.trim()||E.trim()===""||Number.isNaN(oe)||oe<0){de("Adj meg megnevezést és érvényes eladási árat (0 Ft is lehet).");return}if(Number.isNaN(Ae)||Ae<0){de("A költség/beszerzés nem lehet negatív.");return}Be(!0);try{const rt=Date.now();await os(an(ve,"sales_log"),{title:V.trim(),price:oe,cost:Ae,note:C.trim(),createdByEmail:o,soldAt:rt,createdAt:rt}),j(""),v(""),I("0"),P(""),L(!1)}catch(rt){de(`Hiba mentés közben: ${(rt==null?void 0:rt.message)||"Ismeretlen hiba"}`)}finally{Be(!1)}}async function Ve(){if(!ue)return;const R=ue;ce(null),pe(R.id);try{R.source==="spontaneous"?await Zs(ze(ve,"sales_log",R.rawId)):R.source==="part"?await Dt(ze(ve,"parts",R.rawId),{status:"Készleten",soldPrice:null,soldAt:null,buildId:null}):R.source==="build"&&(await Dt(ze(ve,"builds",R.rawId),{status:"Összerakva",soldPrice:null,soldAt:null}),Array.isArray(R.partIds)&&R.partIds.length>0&&await Promise.all(R.partIds.map(oe=>Dt(ze(ve,"parts",oe),{status:"Beépítve",soldAt:null}).catch(()=>null))))}finally{pe(null)}}return c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:14}},c.createElement("h2",{style:{margin:0}},"Pénzügy & Profit"),c.createElement("div",{className:"row"},c.createElement("button",{className:"btn btn-green",onClick:()=>{de(""),L(R=>!R)}},b?c.createElement(Ge,{size:15}):c.createElement(cr,{size:15}),b?"Bezárás":"Spontán eladás"),c.createElement("button",{className:"btn btn-purple",onClick:()=>{_(""),u(R=>!R)}},l?c.createElement(Ge,{size:15}):c.createElement(cr,{size:15}),l?"Bezárás":"Saját kártyás tétel"))),b&&c.createElement("form",{className:"card",onSubmit:He,style:{marginBottom:16}},c.createElement("h3",{style:{marginTop:0}},"Új spontán eladás rögzítése"),c.createElement("div",{className:"muted",style:{marginBottom:10}},"Gyors, nem készletes vagy eseti eladások (pl. kábel, hűtő, apróság) felvétele az eladási naplóba."),c.createElement("div",{className:"grid-2"},c.createElement("input",{placeholder:"Megnevezés (pl. DisplayPort kábel / 12cm venti)",value:V,onChange:R=>j(R.target.value),required:!0}),c.createElement("input",{type:"number",min:"0",placeholder:"Eladási ár / bevétel (Ft)",value:E,onChange:R=>v(R.target.value),required:!0}),c.createElement("input",{type:"number",min:"0",placeholder:"Beszerzés / költség (Ft, alapból 0)",value:w,onChange:R=>I(R.target.value)}),c.createElement("input",{placeholder:"Megjegyzés (opcionális)",value:C,onChange:R=>P(R.target.value)})),he&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},he),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:k},k?"Mentés...":"Felvétel a naplóba"),c.createElement("button",{className:"btn btn-ghost",type:"button",onClick:()=>L(!1)},"Mégse"))),l&&c.createElement("form",{className:"card",onSubmit:ie,style:{marginBottom:16}},c.createElement("h3",{style:{marginTop:0}},"Új saját kártyás tétel (",o,")"),c.createElement("div",{className:"muted",style:{marginBottom:10}},"Korábbi, már nem a készletben lévő alkatrészek vagy külső kártyás kötések rögzítéséhez."),c.createElement("div",{className:"grid-2"},c.createElement("input",{placeholder:"Alkatrész / tétel neve (pl. GTX 1660 Super)",value:d,onChange:R=>f(R.target.value),required:!0}),c.createElement("input",{type:"number",min:"0",placeholder:"Összeg (Ft) — 0 is lehet",value:p,onChange:R=>g(R.target.value),required:!0})),c.createElement("div",{style:{marginTop:10}},c.createElement("input",{placeholder:"Megjegyzés (opcionális, pl. már eladott gépben volt)",value:T,onChange:R=>N(R.target.value)})),A&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},A),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:D},D?"Mentés...":"Rögzítés a saját kártyámra"),c.createElement("button",{className:"btn btn-ghost",type:"button",onClick:()=>u(!1)},"Mégse"))),c.createElement("div",{className:"grid-2"},c.createElement("div",{className:"card"},c.createElement("h3",{style:{marginTop:0}},"Profit"),c.createElement("div",{className:"row"},c.createElement("span",null,"E havi árbevétel:"),c.createElement("strong",null,gn.toLocaleString("hu-HU")," Ft")),c.createElement("div",{className:"row",style:{marginTop:6}},c.createElement("span",null,"E havi garanciaköltség:"),c.createElement("strong",{className:mn>0?"red":"muted"},"-",mn.toLocaleString("hu-HU")," Ft")),c.createElement("div",{className:"row",style:{marginTop:6}},c.createElement("strong",null,"E havi tiszta profit (garancia után):"),c.createElement("strong",{className:ht>=0?"green":"red"},ht>=0?"+":"",ht.toLocaleString("hu-HU")," Ft")),c.createElement("div",{className:"row",style:{marginTop:6}},c.createElement("span",{className:"muted"},"Összesített garanciaköltség:"),c.createElement("strong",{className:kn>0?"red":"muted"},"-",kn.toLocaleString("hu-HU")," Ft")),c.createElement("div",{className:"row",style:{marginTop:4}},c.createElement("span",{className:"muted"},"Összesített profit (garancia után):"),c.createElement("strong",{className:U>=0?"green":"red"},U>=0?"+":"",U.toLocaleString("hu-HU")," Ft"))),c.createElement("div",{className:"card"},c.createElement("h3",{style:{marginTop:0}},"Raktárérték"),c.createElement("div",{className:"row"},c.createElement("span",null,"Befektetett tőke:"),c.createElement("strong",null,ct.toLocaleString("hu-HU")," Ft")),c.createElement("div",{className:"row",style:{marginTop:8}},c.createElement("strong",null,"Várható árrés (22.5%):"),c.createElement("strong",{className:"green",style:{fontSize:15}},Rt.toLocaleString("hu-HU")," Ft")))),c.createElement("div",{className:"grid-2",style:{marginTop:4}},Ut.map(R=>{const oe=Tt.filter(It=>It.ownerEmail===R),Ae=oe.reduce((It,An)=>It+Number(An.amount||0),0),rt=R===o,Ce=!!Z[R],Bn=oe.length>EE,xr=Ce?oe:oe.slice(0,EE);return c.createElement("div",{className:"card",key:R},c.createElement("div",{className:"row",style:{marginBottom:8}},c.createElement("h3",{style:{margin:0}},R),c.createElement("div",{className:"row"},Bn&&c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"4px 9px",fontSize:12},onClick:()=>Ee(R)},Ce?c.createElement(c.Fragment,null,c.createElement(W_,{size:13})," Kevesebb"):c.createElement(c.Fragment,null,c.createElement(H_,{size:13})," Összes (",oe.length,")")),c.createElement("span",{className:`badge ${rt?"badge-purple":"badge-blue"}`},rt?"Saját kártyád":"Másik fiók"))),oe.length===0?c.createElement("div",{className:"muted"},"Nincs elszámolatlan saját kártyás tétel."):c.createElement(c.Fragment,null,xr.map(It=>c.createElement("div",{className:"row",key:`${It.kind}-${It.id}`,style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},c.createElement("div",null,c.createElement("strong",null,It.name),c.createElement("div",{className:"muted"},Number(It.amount||0).toLocaleString("hu-HU")," Ft • ",It.note)),rt?c.createElement("button",{className:"btn btn-purple",onClick:()=>se(It)},"Kivettem"):c.createElement("span",{className:"muted",style:{fontSize:12}},"Csak megtekinthető"))),c.createElement("div",{className:"row",style:{marginTop:10}},c.createElement("strong",null,"Ki nem vett pénz összesen:"),c.createElement("strong",{style:{color:"#c084fc"}},Ae.toLocaleString("hu-HU")," Ft"))))})),c.createElement("div",{className:"card"},c.createElement("div",{className:"row",style:{marginBottom:8}},c.createElement("h3",{style:{margin:0}},"Eladási Napló (",dt.length,")"),c.createElement("div",{className:"row"},c.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"5px 10px",fontSize:12},onClick:()=>{de(""),L(R=>!R)}},c.createElement(cr,{size:14})," Spontán eladás"),te&&c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"5px 10px",fontSize:12},onClick:()=>q(R=>!R)},Oe?c.createElement(c.Fragment,null,c.createElement(W_,{size:14})," Kevesebb mutatása"):c.createElement(c.Fragment,null,c.createElement(H_,{size:14})," Összes megjelenítése (",dt.length,")")))),ne.map(R=>{var oe;return c.createElement("div",{key:R.id,style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},c.createElement("div",{className:"row"},c.createElement("div",null,c.createElement("span",null,R.title," (",R.cost.toLocaleString("hu-HU")," →"," ",R.price.toLocaleString("hu-HU")," Ft)"),R.note&&c.createElement("div",{className:"muted"},R.note)),c.createElement("div",{className:"row"},c.createElement("strong",{className:R.profit>=0?"green":"red"},R.profit>=0?"+":"",R.profit.toLocaleString("hu-HU")," Ft"),c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},disabled:Ie===R.id,onClick:()=>ce(R),title:"Eltávolítás a naplóból"},c.createElement(qt,{size:13})))),R.source==="build"&&((oe=R.invoices)==null?void 0:oe.length)>0&&c.createElement("div",{className:"row",style:{marginTop:6,flexWrap:"wrap",gap:10}},R.invoices.map(Ae=>c.createElement("a",{key:`${R.id}-${Ae.id}`,href:Ae.url,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},c.createElement(Ll,{size:13})," Számla: ",Ae.label))))})),ue&&c.createElement("div",{onClick:()=>ce(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:R=>R.stopPropagation(),style:{width:"100%",maxWidth:430,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Eltávolítás az eladási naplóból"),c.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>ce(null)},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13,lineHeight:1.5}},ue.source==="spontaneous"?c.createElement(c.Fragment,null,"Biztosan törlöd a naplóból: ",c.createElement("strong",null,ue.title),"?"):c.createElement(c.Fragment,null,"Eltávolítod az eladási naplóból: ",c.createElement("strong",null,ue.title),"?",c.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"A tétel / gép visszakerül a készletbe vagy az összerakott gépek közé."))),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{className:"btn btn-ghost",onClick:()=>ce(null)},"Mégse"),c.createElement("button",{className:"btn btn-red",onClick:Ve},c.createElement(qt,{size:14})," Megerősítés")))))}function GL({dealWatches:t=[],foundDeals:e=[]}){const[n,r]=M.useState(!1),[i,s]=M.useState(""),[o,l]=M.useState(""),[u,d]=M.useState(!1),[f,p]=M.useState(""),[g,T]=M.useState(null),[N,D]=M.useState(null),[F,A]=M.useState(null);async function _(V){V.preventDefault(),p("");const j=i.trim(),E=o.trim()===""?null:Number(o);if(!j){p("Add meg a keresett alkatrész vagy gép nevét.");return}if(E!==null&&(Number.isNaN(E)||E<0)){p("A maximum ár nem lehet negatív.");return}d(!0);try{await os(an(ve,"deal_watches"),{query:j,maxPrice:E,active:!0,createdAt:Date.now()}),s(""),l(""),r(!1)}catch(v){console.error("Figyelés mentési hiba:",v),p(`Hiba mentés közben: ${(v==null?void 0:v.message)||"Ismeretlen hiba"}`)}finally{d(!1)}}async function b(){if(!g)return;const V=g;T(null),A(V.id);try{await Zs(ze(ve,"deal_watches",V.id))}finally{A(null)}}async function L(){if(!N)return;const V=N;D(null),A(V.id);try{await Zs(ze(ve,"found_deals",V.id))}finally{A(null)}}return c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:14}},c.createElement("div",{className:"row",style:{gap:8}},c.createElement(P1,{size:20,color:"#f97316"}),c.createElement("h2",{style:{margin:0}},"Deal Hunter")),c.createElement("button",{className:"btn btn-green",onClick:()=>{p(""),r(V=>!V)}},n?c.createElement(Ge,{size:16}):c.createElement(cr,{size:16}),n?"Bezárás":"Új figyelés")),n&&c.createElement("form",{className:"card",onSubmit:_,style:{marginBottom:16}},c.createElement("h3",{style:{marginTop:0}},"Új keresési figyelés felvétele"),c.createElement("div",{className:"grid-2"},c.createElement("input",{placeholder:"Keresett tétel (pl. RTX 3060 Ti / Ryzen 5600)",value:i,onChange:V=>s(V.target.value),required:!0}),c.createElement("input",{type:"number",min:"0",placeholder:"Maximum célár (Ft, opcionális)",value:o,onChange:V=>l(V.target.value)})),f&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},f),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:u},u?"Mentés...":"Figyelés mentése"),c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>r(!1)},"Mégse"))),c.createElement("div",{className:"card",style:{marginBottom:16,borderRadius:12}},c.createElement("h3",{style:{marginTop:0}},"Aktív figyelések (",t.length,")"),t.length===0?c.createElement("div",{className:"muted"},"Még nincs beállított figyelés."):t.map(V=>c.createElement("div",{key:V.id,className:"row",style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},c.createElement("div",null,c.createElement("strong",null,V.query),V.maxPrice!==null&&V.maxPrice!==void 0&&c.createElement("span",{className:"muted",style:{marginLeft:8,fontSize:12}},"Max: ",c.createElement("strong",null,Number(V.maxPrice).toLocaleString("hu-HU")," Ft"))),c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},disabled:F===V.id,onClick:()=>T(V),title:"Figyelés törlése"},c.createElement(qt,{size:13})," Törlés")))),c.createElement("div",{className:"card",style:{borderRadius:12}},c.createElement("h3",{style:{marginTop:0}},"Talált ajánlatok (",e.length,")"),e.length===0?c.createElement("div",{className:"muted"},"Még nincs rögzített találat."):e.map(V=>c.createElement("div",{key:V.id,className:"row",style:{padding:"8px 0",borderBottom:"1px solid var(--border)",gap:10}},c.createElement("div",{style:{minWidth:0}},c.createElement("strong",{style:{fontSize:14}},V.title||V.query||"Ajánlat"),c.createElement("div",{className:"muted",style:{fontSize:12,marginTop:2}},V.price!==void 0&&V.price!==null&&c.createElement("strong",{className:"green",style:{marginRight:8}},Number(V.price).toLocaleString("hu-HU")," Ft"),V.query&&c.createElement("span",null,"Keresés: ",V.query)),V.url&&c.createElement("div",{style:{marginTop:4}},c.createElement("a",{href:V.url,target:"_blank",rel:"noreferrer",style:{color:"#60a5fa",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},c.createElement(gO,{size:12})," Hirdetés megnyitása"))),c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},disabled:F===V.id,onClick:()=>D(V),title:"Találat törlése"},c.createElement(qt,{size:13})," Törlés")))),g&&c.createElement("div",{onClick:()=>T(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:V=>V.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Figyelés törlése"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>T(null)},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd ezt a figyelést: ",c.createElement("strong",null,g.query),"?"),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>T(null)},"Mégse"),c.createElement("button",{type:"button",className:"btn btn-red",onClick:b},c.createElement(qt,{size:14})," Igen, törlöm")))),N&&c.createElement("div",{onClick:()=>D(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:V=>V.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Találat törlése"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>D(null)},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd ezt a talált ajánlatot:"," ",c.createElement("strong",null,N.title||N.query||"Ajánlat"),"?"),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>D(null)},"Mégse"),c.createElement("button",{type:"button",className:"btn btn-red",onClick:L},c.createElement(qt,{size:14})," Igen, törlöm")))))}const TE=["Processzor","Videókártya","Alaplap","Memória","Háttértár","Tápegység","Ház","Hűtő","Gép","Egyéb"],QL=["Processzor","Videókártya","Alaplap","Memória","Háttértár","Tápegység","Ház","Hűtő"],XL=["Csere másikra","Javítva","Visszatérítve / jóváírva","Folyamatban","Elutasítva"];function Ou(t){const e=new Date(Number(t||Date.now())),n=e.getMonth()+1,r=e.getFullYear()+Math.floor(n/12),i=(n%12+12)%12,s=new Date(r,i+1,0).getDate(),o=Math.min(e.getDate(),s),l=new Date(e.getTime());return l.setFullYear(r,i,o),l.getTime()}function $h(t){return t?new Date(Number(t)).toLocaleDateString("hu-HU"):"-"}function _o(t){const e=new Date(Number(t||Date.now())),n=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${n}-${r}-${i}`}function Hh(){return QL.map(t=>({name:"",category:t,serialNumber:""}))}async function Wh(t,e="warranty"){const n=Array.from(t||[]);return n.length===0?[]:Promise.all(n.map(async(r,i)=>{const s=r.name.replace(/[^a-zA-Z0-9._-]/g,"_"),o=`warranty_invoices/${e}_${Date.now()}_${i}_${s}`,l=Ud(Bd,o);await Fd(l,r);const u=await zd(l);return{id:`${Date.now()}-${i}-${Math.random().toString(36).slice(2,7)}`,label:r.name,url:u}}))}function Mi(...t){const e=[],n=new Set;return t.forEach(r=>{(Array.isArray(r)?r:[]).forEach((i,s)=>{!(i!=null&&i.url)||n.has(i.url)||(n.add(i.url),e.push({id:i.id||`inv-${s}-${n.size}`,label:i.label||i.name||"Számla",url:i.url}))})}),e}function YL({parts:t=[],builds:e=[],warrantyItems:n=[],warrantyComplaints:r=[],userEmail:i}){const[s,o]=M.useState("active"),[l,u]=M.useState(""),[d,f]=M.useState(!1),[p,g]=M.useState(null),[T,N]=M.useState(""),[D,F]=M.useState(""),[A,_]=M.useState("Videókártya"),[b,L]=M.useState(""),[V,j]=M.useState(_o(Date.now())),[E,v]=M.useState(""),[w,I]=M.useState([]),[C,P]=M.useState([]),[k,Be]=M.useState(!1),[he,de]=M.useState(""),[Oe,q]=M.useState(!1),[Z,ae]=M.useState(null),[Ie,pe]=M.useState(""),[ue,ce]=M.useState(""),[Mt,ct]=M.useState(_o(Date.now())),[Rt,Un]=M.useState(""),[Dr,Tt]=M.useState(Hh()),[Ut,hn]=M.useState([]),[fn,dt]=M.useState([]),[mn,kn]=M.useState(!1),[pn,gn]=M.useState(""),[Xt,ht]=M.useState(!1),[ye,U]=M.useState(null),[te,ne]=M.useState(""),[Ee,ie]=M.useState(""),[se,He]=M.useState(""),[Ve,R]=M.useState(""),[oe,Ae]=M.useState("Csere másikra"),[rt,Ce]=M.useState(""),[Bn,xr]=M.useState("0"),[It,An]=M.useState(!0),[Or,mr]=M.useState(""),[yn,bn]=M.useState(""),[ei,Yt]=M.useState(null),[pr,Mr]=M.useState(!1),[Si,Cn]=M.useState(""),[gr,st]=M.useState(null),[yr,jn]=M.useState(null),$n=Date.now(),vr=M.useMemo(()=>{const S=new Map,H=[];(n||[]).forEach(K=>{K.sourceKey?S.set(K.sourceKey,K):K.hidden||H.push(K)});const Q=new Map((t||[]).map(K=>[K.id,K])),ge=(e||[]).filter(K=>K.status==="Eladva"),Fe=[];return ge.forEach(K=>{const We=K.soldAt||K.createdAt||$n,ft=`build-${K.id}`,re=S.get(ft),kt=(re==null?void 0:re.soldAt)||We,Er=Ou(kt),ri=Array.isArray(K.partIds)?K.partIds:Array.isArray(K.parts)?K.parts.map(Pe=>typeof Pe=="string"?Pe:Pe==null?void 0:Pe.id).filter(Boolean):[],Zt=Array.isArray(K.partsSummary)?K.partsSummary:[],Bt=new Map(Zt.map(Pe=>[Pe.id,Pe])),Ze=Array.from(new Set([...ri,...Zt.map(Pe=>Pe.id).filter(Boolean)]));let Le=[];Array.isArray(re==null?void 0:re.components)&&re.components.length>0?Le=re.components.map((Pe,Qe)=>({id:Pe.id||`${K.id}-ov-${Qe}`,name:Pe.name||"Alkatrész",category:Pe.category||"",serialNumber:Pe.serialNumber||"-",invoiceFileUrl:Pe.invoiceFileUrl||null})):Ze.forEach(Pe=>{const Qe=Q.get(Pe),vt=Bt.get(Pe),bs=(Qe==null?void 0:Qe.name)||(vt==null?void 0:vt.name),jd=(Qe==null?void 0:Qe.serialNumber)||(vt==null?void 0:vt.serialNumber)||"-",$d=(Qe==null?void 0:Qe.category)||(vt==null?void 0:vt.category)||"",Cs=(Qe==null?void 0:Qe.invoiceFileUrl)||(vt==null?void 0:vt.invoiceFileUrl)||null;bs&&Le.push({id:Pe,name:bs,category:$d,serialNumber:jd,invoiceFileUrl:Cs})});const Ss=[];Ze.forEach(Pe=>{const Qe=Q.get(Pe),vt=Bt.get(Pe),bs=(Qe==null?void 0:Qe.invoiceFileUrl)||(vt==null?void 0:vt.invoiceFileUrl);bs&&Ss.push({id:Pe,label:(Qe==null?void 0:Qe.name)||(vt==null?void 0:vt.name)||"Alkatrész számla",url:bs})});const qe=Le.filter(Pe=>Pe.invoiceFileUrl).map((Pe,Qe)=>({id:Pe.id||`comp-inv-${Qe}`,label:Pe.name||"Alkatrész számla",url:Pe.invoiceFileUrl})),mo=Array.isArray(re==null?void 0:re.invoices)?re.invoices:[],ks=Mi(mo,Ss,qe),As=Le.length>0?Le.map(Pe=>`${Pe.name} (${Pe.serialNumber})`).join(" • "):"Gép csomag";Fe.push({id:(re==null?void 0:re.id)||ft,sourceKey:ft,isAutoBuild:!0,isManualPc:!1,name:(re==null?void 0:re.name)||`[Gép] ${K.name||"Névtelen gép"}`,buyerName:(re==null?void 0:re.buyerName)||K.buyerName||"",category:(re==null?void 0:re.category)||"Gép",serialNumber:(re==null?void 0:re.serialNumber)||As,componentRows:Le,soldAt:kt,expiresAt:Er,note:(re==null?void 0:re.note)||"",invoices:ks,rawOverrideDoc:re||null})}),H.forEach(K=>{const We=K.soldAt||K.createdAt||$n,ft=K.type==="pc_build"||Array.isArray(K.components),re=ft?(K.components||[]).map((Ze,Le)=>({id:Ze.id||`${K.id}-comp-${Le}`,name:Ze.name||"Alkatrész",category:Ze.category||"",serialNumber:Ze.serialNumber||"-",invoiceFileUrl:Ze.invoiceFileUrl||null})):[],kt=Array.isArray(K.invoices)?K.invoices:[],Er=K.invoiceFileUrl?[{id:K.id,label:K.name,url:K.invoiceFileUrl}]:[],ri=re.filter(Ze=>Ze.invoiceFileUrl).map((Ze,Le)=>({id:Ze.id||`m-comp-${Le}`,label:Ze.name,url:Ze.invoiceFileUrl})),Zt=Mi(kt,Er,ri),Bt=re.length>0?re.map(Ze=>`${Ze.name} (${Ze.serialNumber})`).join(" • "):K.serialNumber||"-";Fe.push({id:K.id,sourceKey:null,isAutoBuild:!1,isManualPc:ft,name:K.name||"Névtelen tétel",buyerName:K.buyerName||"",category:K.category||(ft?"Gép":"Egyéb"),serialNumber:Bt,componentRows:re,soldAt:We,expiresAt:Ou(We),note:K.note||"",invoices:Zt,rawOverrideDoc:K})}),Fe.map(K=>{const We=$n>K.expiresAt,ft=Math.ceil((K.expiresAt-$n)/(1e3*60*60*24));return{...K,isExpired:We,daysLeft:ft}}).sort((K,We)=>K.expiresAt-We.expiresAt)},[t,e,n,$n]),ki=M.useMemo(()=>{const S=new Map;return vr.forEach(H=>{if((H.componentRows||[]).forEach((Q,ge)=>{const Fe=Q.serialNumber&&Q.serialNumber!=="Nincs"&&Q.serialNumber!=="Úton"?Q.serialNumber:"-",K=`entry:${H.id}:comp:${ge}`;S.has(K)||S.set(K,{key:K,entry:H,compIndex:ge,name:Q.name,serialNumber:Fe,label:`${Q.category?`[${Q.category}] `:""}${Q.name} — SN: ${Fe} (${H.name})`})}),!H.isAutoBuild&&!H.isManualPc&&H.name){const Q=H.serialNumber&&H.serialNumber!=="-"?H.serialNumber:"-",ge=`entry:${H.id}:single`;S.has(ge)||S.set(ge,{key:ge,entry:H,compIndex:null,name:H.name,serialNumber:Q,label:`${H.category?`[${H.category}] `:""}${H.name} — SN: ${Q}`})}}),(t||[]).forEach((H,Q)=>{if(!(H!=null&&H.name))return;const ge=H.serialNumber&&H.serialNumber!=="Nincs"&&H.serialNumber!=="Úton"?H.serialNumber:"-",Fe=`part:${H.id||Q}`;S.has(Fe)||S.set(Fe,{key:Fe,entry:null,compIndex:null,name:H.name,serialNumber:ge,label:`${H.category?`[${H.category}] `:""}${H.name} — SN: ${ge}${H.status?` (${H.status})`:""}`})}),Array.from(S.values())},[t,vr]),Lr=vr.filter(S=>!S.isExpired).length,va=vr.filter(S=>S.isExpired).length,co=M.useMemo(()=>{const S=l.trim().toLowerCase();return vr.filter(H=>s==="active"?!H.isExpired:s==="expired"?H.isExpired:!0).filter(H=>S?(H.name||"").toLowerCase().includes(S)||(H.buyerName||"").toLowerCase().includes(S)||(H.serialNumber||"").toLowerCase().includes(S)||(H.category||"").toLowerCase().includes(S)||(H.note||"").toLowerCase().includes(S):!0)},[vr,s,l]),Ai=M.useMemo(()=>(r||[]).reduce((S,H)=>S+Number(H.cost||0),0),[r]);function Vr(){f(!1),q(!1),ht(!1)}function _r(){g(null),N(""),F(""),_("Videókártya"),L(""),j(_o(Date.now())),v(""),I([]),P([]),de("")}function tr(){ae(null),pe(""),ce(""),ct(_o(Date.now())),Un(""),Tt(Hh()),hn([]),dt([]),gn("")}function nr(){_r(),Vr(),f(!0)}function ho(){tr(),Vr(),q(!0)}function fo(S){var H,Q,ge;if(Vr(),S.isManualPc&&((H=S.rawOverrideDoc)!=null&&H.id)){ae(S.rawOverrideDoc.id);const Fe=(S.name||"").replace(/^\[Gép\]\s*/i,"");pe(Fe),ce(S.buyerName||""),ct(_o(S.soldAt||Date.now())),Un(S.note||"");const K=(S.componentRows||[]).map(We=>({id:We.id,name:We.name||"",category:We.category||"",serialNumber:We.serialNumber==="-"?"":We.serialNumber||"",invoiceFileUrl:We.invoiceFileUrl||null}));Tt(K.length>0?K:Hh()),hn(Mi((Q=S.rawOverrideDoc)==null?void 0:Q.invoices,S.invoices)),dt([]),gn(""),q(!0),window.scrollTo({top:0,behavior:"smooth"});return}g(S),N(S.name||""),F(S.buyerName||""),_(TE.includes(S.category)?S.category:"Egyéb"),L(S.serialNumber==="-"?"":S.serialNumber||""),j(_o(S.soldAt||Date.now())),v(S.note||""),I(Mi((ge=S.rawOverrideDoc)==null?void 0:ge.invoices,S.invoices)),P([]),de(""),f(!0),window.scrollTo({top:0,behavior:"smooth"})}function ti(S=null){if(Cn(""),U(S||null),Array.isArray(S==null?void 0:S.componentRows)&&S.componentRows.length>0){ne(""),ie("0");const Q=S.componentRows[0];He(Q.name||""),R(Q.serialNumber||"-")}else if(S&&!S.isAutoBuild&&!S.isManualPc)ne(""),ie(""),He(S.name||""),R(S.serialNumber||"-");else{const Q=ki[0];ne(Q?Q.key:""),ie(""),He(Q?Q.name:""),R(Q?Q.serialNumber:"-")}Ae("Csere másikra"),Ce(""),xr("0"),An(!0),mr(""),bn(""),Yt(null),Vr(),ht(!0),window.scrollTo({top:0,behavior:"smooth"})}function bi(S){var ge;ie(S);const H=Number(S),Q=(ge=ye==null?void 0:ye.componentRows)==null?void 0:ge[H];Q&&(He(Q.name||""),R(Q.serialNumber||"-"))}function ni(S){if(ne(S),!S)return;const H=ki.find(Q=>Q.key===S);H&&(H.entry&&U(H.entry),He(H.name),R(H.serialNumber||"-"))}function Fr(S,H,Q){Tt(ge=>ge.map((Fe,K)=>K===S?{...Fe,[H]:Q}:Fe))}function x(){Tt(S=>[...S,{name:"",category:"",serialNumber:""}])}function X(S){Tt(H=>{const Q=H.filter((ge,Fe)=>Fe!==S);return Q.length>0?Q:[{name:"",category:"",serialNumber:""}]})}async function Te(S){var Fe;S.preventDefault(),gn("");const H=Dr.filter(K=>K.name.trim()!=="").map(K=>({name:K.name.trim(),category:K.category.trim(),serialNumber:K.serialNumber.trim()||"-",invoiceFileUrl:K.invoiceFileUrl||null}));if(!Ie.trim()){gn("Add meg a gép nevét.");return}if(H.length===0){gn("Töltsd ki legalább egy alkatrész nevét a géphez.");return}const Q=new Date(`${Mt}T12:00:00`).getTime(),ge=Number.isNaN(Q)?Date.now():Q;kn(!0);try{const K=await Wh(fn,"pc_warranty"),We=Mi(Ut,K),re={type:"pc_build",name:Ie.trim().startsWith("[Gép]")?Ie.trim():`[Gép] ${Ie.trim()}`,buyerName:ue.trim(),category:"Gép",components:H,serialNumber:H.map(kt=>`${kt.name} (${kt.serialNumber})`).join(" • "),invoices:We,invoiceFileUrl:((Fe=We[0])==null?void 0:Fe.url)||null,soldAt:ge,expiresAt:Ou(ge),note:Rt.trim(),hidden:!1};Z?await Dt(ze(ve,"warranty_items",Z),{...re,updatedAt:Date.now()}):await os(an(ve,"warranty_items"),{...re,createdByEmail:(i||"").toLowerCase(),createdAt:Date.now()}),tr(),q(!1)}catch(K){console.error("Teljes gép garancia mentési hiba:",K),gn(`Hiba mentés közben: ${(K==null?void 0:K.message)||"Ismeretlen hiba"}`)}finally{kn(!1)}}async function ke(S){var ge,Fe,K,We;if(S.preventDefault(),de(""),!T.trim()){de("Add meg az alkatrész / tétel nevét.");return}const H=new Date(`${V}T12:00:00`).getTime(),Q=Number.isNaN(H)?Date.now():H;Be(!0);try{const ft=await Wh(C,"item_warranty"),re=Mi(w,ft),kt={name:T.trim(),buyerName:D.trim(),category:A,serialNumber:b.trim()||"-",invoices:re,invoiceFileUrl:((ge=re[0])==null?void 0:ge.url)||null,soldAt:Q,expiresAt:Ou(Q),note:E.trim(),hidden:!1};if(p!=null&&p.isAutoBuild&&(p!=null&&p.sourceKey)){const Er=((Fe=p.rawOverrideDoc)==null?void 0:Fe.id)||p.sourceKey;await fm(ze(ve,"warranty_items",Er),{...kt,sourceKey:p.sourceKey,createdByEmail:((K=p.rawOverrideDoc)==null?void 0:K.createdByEmail)||(i||"").toLowerCase(),updatedAt:Date.now()},{merge:!0})}else(We=p==null?void 0:p.rawOverrideDoc)!=null&&We.id?await Dt(ze(ve,"warranty_items",p.rawOverrideDoc.id),{...kt,updatedAt:Date.now()}):await os(an(ve,"warranty_items"),{...kt,createdByEmail:(i||"").toLowerCase(),createdAt:Date.now()});_r(),f(!1)}catch(ft){console.error("Garancia mentési hiba:",ft),de(`Hiba mentés közben: ${(ft==null?void 0:ft.message)||"Ismeretlen hiba"}`)}finally{Be(!1)}}async function Jt(){var H;if(!gr||gr.isAutoBuild)return;const S=gr;st(null),(H=S.rawOverrideDoc)!=null&&H.id&&await Zs(ze(ve,"warranty_items",S.rawOverrideDoc.id)),((p==null?void 0:p.id)===S.id||Z===S.id)&&(_r(),tr(),Vr())}async function St(S){var ge,Fe,K,We,ft;if(S.preventDefault(),Cn(""),!se.trim()){Cn("Válaszd ki a legördülő menüből a garanciáztatott alkatrészt.");return}const H=Bn.trim()===""?0:Number(Bn);if(Number.isNaN(H)||H<0){Cn("A költség nem lehet negatív.");return}const Q=oe==="Csere másikra"&&It;if(Q&&!Or.trim()){Cn("Add meg az új cserealkatrész nevét.");return}Mr(!0);try{let re=null;if(ei&&(re=((ge=(await Wh([ei],"replacement_invoice"))[0])==null?void 0:ge.url)||null),Q&&ye){const kt=Or.trim(),Er=yn.trim()||"-";if(ye.componentRows&&ye.componentRows.length>0){const ri=Ee!==""&&!Number.isNaN(Number(Ee))?Number(Ee):ye.componentRows.findIndex(Le=>(Le.name||"").toLowerCase()===se.trim().toLowerCase()),Zt=ye.componentRows.map((Le,Ss)=>Ss===ri?{id:Le.id,name:kt,category:Le.category||"",serialNumber:Er,invoiceFileUrl:re||Le.invoiceFileUrl||null}:{id:Le.id,name:Le.name,category:Le.category||"",serialNumber:Le.serialNumber||"-",invoiceFileUrl:Le.invoiceFileUrl||null}),Bt=Zt.map(Le=>`${Le.name} (${Le.serialNumber})`).join(" • "),Ze=Mi(ye.invoices,re?[{id:`rep-${Date.now()}`,label:kt,url:re}]:[]);if(ye.isAutoBuild&&ye.sourceKey){const Le=((Fe=ye.rawOverrideDoc)==null?void 0:Fe.id)||ye.sourceKey;await fm(ze(ve,"warranty_items",Le),{sourceKey:ye.sourceKey,name:ye.name,buyerName:ye.buyerName||"",category:ye.category||"Gép",components:Zt,serialNumber:Bt,invoices:Ze,soldAt:ye.soldAt,expiresAt:ye.expiresAt,note:ye.note||"",hidden:!1,createdByEmail:((K=ye.rawOverrideDoc)==null?void 0:K.createdByEmail)||(i||"").toLowerCase(),updatedAt:Date.now()},{merge:!0})}else(We=ye.rawOverrideDoc)!=null&&We.id&&await Dt(ze(ve,"warranty_items",ye.rawOverrideDoc.id),{components:Zt,serialNumber:Bt,invoices:Ze,updatedAt:Date.now()})}else if(!ye.isAutoBuild&&((ft=ye.rawOverrideDoc)!=null&&ft.id)){const ri=Mi(ye.invoices,re?[{id:`rep-${Date.now()}`,label:kt,url:re}]:[]);await Dt(ze(ve,"warranty_items",ye.rawOverrideDoc.id),{name:kt,serialNumber:Er,invoices:ri,...re?{invoiceFileUrl:re}:{},updatedAt:Date.now()})}}await os(an(ve,"warranty_complaints"),{partName:se.trim(),serialNumber:Ve.trim()||"-",replacementName:Q?Or.trim():"",replacementSn:Q?yn.trim()||"-":"",replacementInvoiceUrl:re,resolutionType:oe,solutionDetail:rt.trim(),cost:H,createdByEmail:(i||"").toLowerCase(),createdAt:Date.now()}),ne(""),ie(""),U(null),He(""),R(""),Ae("Csere másikra"),Ce(""),xr("0"),mr(""),bn(""),Yt(null),ht(!1)}catch(re){console.error("Panasz mentési hiba:",re),Cn(`Hiba mentés közben: ${(re==null?void 0:re.message)||"Ismeretlen hiba"}`)}finally{Mr(!1)}}async function Nn(){if(!yr)return;const S=yr;jn(null),await Zs(ze(ve,"warranty_complaints",S.id))}const rr=Array.isArray(ye==null?void 0:ye.componentRows)&&ye.componentRows.length>0;return c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:14}},c.createElement("div",null,c.createElement("h2",{style:{margin:0}},"Garancia nyilvántartás (1 hónap)"),c.createElement("div",{className:"muted",style:{fontSize:12}},"Az eladás napjától számított 1 hónap garancia • Az eladott gépek automatikusan megjelennek")),c.createElement("div",{className:"row"},c.createElement("button",{className:"btn btn-orange",onClick:()=>Xt?ht(!1):ti()},Xt?c.createElement(Ge,{size:16}):c.createElement(q_,{size:16}),Xt?"Bezárás":"Panasz felvétele"),c.createElement("button",{className:"btn btn-ghost",onClick:()=>{Oe?(tr(),q(!1)):ho()}},Oe?c.createElement(Ge,{size:16}):c.createElement(EO,{size:16}),Oe?"Bezárás":"Teljes gép garanciába"),c.createElement("button",{className:"btn btn-green",onClick:()=>{d?(_r(),f(!1)):nr()}},d?c.createElement(Ge,{size:16}):c.createElement(cr,{size:16}),d?"Bezárás":"Új tétel"))),Oe&&c.createElement("form",{className:"card",onSubmit:Te,style:{marginBottom:16}},c.createElement("h3",{style:{marginTop:0}},Z?"Teljes gép garanciájának szerkesztése":"Teljes gép felvétele garanciába (alkatrészenként)"),c.createElement("div",{className:"muted",style:{marginBottom:10}},"Az alkatrészek alapból ki vannak generálva — töltsd ki a típusokat és SN-eket, a vevő nevét, és töltsd fel a számlákat egyben."),c.createElement("div",{className:"grid-2",style:{marginBottom:12}},c.createElement("input",{placeholder:"Gép neve (pl. Budget GAMING PC)",value:Ie,onChange:S=>pe(S.target.value),required:!0}),c.createElement("input",{placeholder:"Vevő neve (pl. Kovács János)",value:ue,onChange:S=>ce(S.target.value)}),c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladás dátuma (+1 hónap garancia)"),c.createElement("input",{type:"date",value:Mt,onChange:S=>ct(S.target.value),required:!0})),c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Megjegyzés a géphez (opcionális)"),c.createElement("input",{placeholder:"Megjegyzés...",value:Rt,onChange:S=>Un(S.target.value)}))),c.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)",marginBottom:12}},c.createElement("div",{className:"row",style:{marginBottom:8}},c.createElement("strong",null,"Alkatrészek és sorozatszámok (SN)"),c.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"4px 9px",fontSize:12},onClick:x},c.createElement(cr,{size:13})," Új alkatrész sor")),Dr.map((S,H)=>c.createElement("div",{key:`pc-comp-${H}`,style:{display:"grid",gridTemplateColumns:"0.85fr 1.25fr 1.2fr auto",gap:8,marginBottom:8,alignItems:"center"}},c.createElement("input",{placeholder:"Kategória",value:S.category,onChange:Q=>Fr(H,"category",Q.target.value)}),c.createElement("input",{placeholder:`${S.category||"Alkatrész"} típusa (pl. RTX 3060 8 GB)`,value:S.name,onChange:Q=>Fr(H,"name",Q.target.value)}),c.createElement("input",{placeholder:"Sorozatszám (SN)",value:S.serialNumber,onChange:Q=>Fr(H,"serialNumber",Q.target.value)}),c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"6px 8px"},onClick:()=>X(H),title:"Sor törlése"},c.createElement(qt,{size:13}))))),c.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:6}},"Számlák feltöltése (több fájl is kiválasztható egyszerre — PDF vagy kép)"),c.createElement("input",{type:"file",multiple:!0,accept:"application/pdf,image/*",onChange:S=>dt(Array.from(S.target.files||[]))}),fn.length>0&&c.createElement("div",{className:"muted",style:{fontSize:12,marginTop:6}},"Kiválasztva (",fn.length,"): ",fn.map(S=>S.name).join(", ")),Ut.length>0&&c.createElement("div",{style:{marginTop:8,display:"flex",flexWrap:"wrap",gap:6}},Ut.map(S=>c.createElement("span",{key:S.id,className:"badge badge-indigo",style:{display:"inline-flex",alignItems:"center",gap:6}},S.label,c.createElement("button",{type:"button",onClick:()=>hn(H=>H.filter(Q=>Q.id!==S.id)),style:{background:"none",border:"none",color:"inherit",cursor:"pointer",padding:0,display:"inline-flex"},title:"Számla eltávolítása"},c.createElement(Ge,{size:12})))))),pn&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},pn),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:mn},mn?"Mentés...":Z?"Módosítások mentése":"Gép mentése garanciába"),c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{tr(),q(!1)}},"Mégse"))),Xt&&c.createElement("form",{className:"card",onSubmit:St,style:{marginBottom:16}},c.createElement("h3",{style:{marginTop:0}},"Garanciális panasz felvétele",ye?` — ${ye.name}`:""),c.createElement("div",{className:"muted",style:{marginBottom:10}},"Válaszd ki a legördülő menüből a cserélt / garanciáztatott alkatrészt — az SN automatikusan beállítódik."),rr?c.createElement("div",{style:{marginBottom:10}},c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Garanciáztatott alkatrész kiválasztása a gépből"),c.createElement("select",{value:Ee,onChange:S=>bi(S.target.value),required:!0},ye.componentRows.map((S,H)=>c.createElement("option",{key:`${S.id||H}-${H}`,value:String(H)},S.category?`[${S.category}] `:"",S.name," — SN: ",S.serialNumber||"-")))):c.createElement("div",{style:{marginBottom:10}},c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Garanciáztatott alkatrész kiválasztása"),c.createElement("select",{value:te,onChange:S=>ni(S.target.value),required:!0},ki.length===0&&c.createElement("option",{value:""},"-- Nincs elérhető alkatrész --"),ki.map(S=>c.createElement("option",{key:S.key,value:S.key},S.label)))),c.createElement("div",{className:"row",style:{padding:"8px 12px",borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.03)",marginBottom:10,fontSize:13}},c.createElement("div",null,c.createElement("span",{className:"muted"},"Kiválasztott alkatrész: "),c.createElement("strong",null,se||"-")),c.createElement("div",null,c.createElement("span",{className:"muted"},"Automatikus SN: "),c.createElement("strong",null,Ve||"-"))),c.createElement("div",{className:"grid-2"},c.createElement("select",{value:oe,onChange:S=>Ae(S.target.value)},XL.map(S=>c.createElement("option",{key:S,value:S},S))),c.createElement("input",{type:"number",min:"0",placeholder:"Költség neked (Ft, alapból 0)",value:Bn,onChange:S=>xr(S.target.value)})),c.createElement("div",{style:{marginTop:10}},c.createElement("input",{placeholder:"Megoldás részletei (pl. cserélve másik példányra, postaköltség, stb.)",value:rt,onChange:S=>Ce(S.target.value)})),oe==="Csere másikra"&&c.createElement("div",{style:{marginTop:12,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.025)"}},c.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6,marginBottom:10}},c.createElement("input",{type:"checkbox",style:{width:"auto"},checked:It,onChange:S=>An(S.target.checked)}),c.createElement("span",null,"Régi alkatrész cseréje az újra a garancia táblában")),It&&c.createElement("div",{className:"grid-2"},c.createElement("input",{placeholder:"Új alkatrész neve (pl. Ryzen 5 5600)",value:Or,onChange:S=>mr(S.target.value),required:!0}),c.createElement("input",{placeholder:"Új alkatrész SN száma",value:yn,onChange:S=>bn(S.target.value)}),c.createElement("div",{style:{gridColumn:"1 / -1"}},c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Új alkatrész számlája (opcionális — PDF vagy kép)"),c.createElement("input",{type:"file",accept:"application/pdf,image/*",onChange:S=>{var H;return Yt(((H=S.target.files)==null?void 0:H[0])||null)}})))),Si&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},Si),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:pr},pr?"Mentés...":"Panasz mentése"),c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>ht(!1)},"Mégse"))),d&&c.createElement("form",{className:"card",onSubmit:ke,style:{marginBottom:16}},c.createElement("h3",{style:{marginTop:0}},p?`Garancia szerkesztése: ${p.name}`:"Új alkatrész / tétel felvétele"),c.createElement("div",{className:"grid-2"},c.createElement("input",{placeholder:"Alkatrész / tétel neve (pl. RX 6700 XT)",value:T,onChange:S=>N(S.target.value),required:!0}),c.createElement("input",{placeholder:"Vevő neve (opcionális)",value:D,onChange:S=>F(S.target.value)}),c.createElement("select",{value:A,onChange:S=>_(S.target.value)},TE.map(S=>c.createElement("option",{key:S,value:S},S))),c.createElement("input",{placeholder:"Sorozatszám (SN)",value:b,onChange:S=>L(S.target.value)}),c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladás dátuma (+1 hónap garancia)"),c.createElement("input",{type:"date",value:V,onChange:S=>j(S.target.value),required:!0})),c.createElement("div",null,c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Megjegyzés (opcionális)"),c.createElement("input",{placeholder:"Megjegyzés...",value:E,onChange:S=>v(S.target.value)}))),c.createElement("div",{style:{marginTop:12,padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},c.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:6}},"Számlák feltöltése (több fájl is kiválasztható egyszerre — PDF vagy kép)"),c.createElement("input",{type:"file",multiple:!0,accept:"application/pdf,image/*",onChange:S=>P(Array.from(S.target.files||[]))}),C.length>0&&c.createElement("div",{className:"muted",style:{fontSize:12,marginTop:6}},"Kiválasztva (",C.length,"): ",C.map(S=>S.name).join(", ")),w.length>0&&c.createElement("div",{style:{marginTop:8,display:"flex",flexWrap:"wrap",gap:6}},w.map(S=>c.createElement("span",{key:S.id,className:"badge badge-indigo",style:{display:"inline-flex",alignItems:"center",gap:6}},S.label,c.createElement("button",{type:"button",onClick:()=>I(H=>H.filter(Q=>Q.id!==S.id)),style:{background:"none",border:"none",color:"inherit",cursor:"pointer",padding:0,display:"inline-flex"},title:"Számla eltávolítása"},c.createElement(Ge,{size:12})))))),he&&c.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},he),c.createElement("div",{className:"row",style:{marginTop:12}},c.createElement("button",{className:"btn btn-green",type:"submit",disabled:k},k?"Mentés...":p?"Módosítások mentése":"Mentés"),c.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{_r(),f(!1)}},"Mégse"))),c.createElement("div",{className:"row",style:{marginBottom:14}},c.createElement("div",{className:"row"},c.createElement("button",{className:`btn ${s==="active"?"":"btn-ghost"}`,onClick:()=>o("active")},"Aktív (",Lr,")"),c.createElement("button",{className:`btn ${s==="expired"?"":"btn-ghost"}`,onClick:()=>o("expired")},"Lejárt (",va,")"),c.createElement("button",{className:`btn ${s==="all"?"":"btn-ghost"}`,onClick:()=>o("all")},"Összes (",vr.length,")")),c.createElement("div",{style:{flex:1,minWidth:200}},c.createElement("input",{placeholder:"Keresés név, vevő, SN vagy kategória alapján...",value:l,onChange:S=>u(S.target.value)}))),co.length===0?c.createElement("div",{className:"card"},c.createElement("div",{className:"muted"},"Nincs megjeleníthető garanciális tétel ebben a nézetben.")):c.createElement("div",{className:"grid-2"},co.map(S=>{var H;return c.createElement("div",{className:"card",key:S.id,style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:12,borderRadius:12}},c.createElement("div",null,c.createElement("div",{className:"row",style:{marginBottom:8}},c.createElement("div",{className:"row",style:{gap:8}},c.createElement(D1,{size:18,color:S.isExpired?"#ef4444":"#22c55e"}),c.createElement("strong",{style:{fontSize:15}},S.name)),c.createElement("div",{className:"row"},S.isAutoBuild&&c.createElement("span",{className:"badge badge-blue"},"Eladott gép"),S.isManualPc&&c.createElement("span",{className:"badge badge-purple"},"Teljes gép"),S.category&&c.createElement("span",{className:"badge badge-indigo"},S.category),c.createElement("span",{className:`badge ${S.isExpired?"badge-red":"badge-green"}`},S.isExpired?"Lejárt":S.daysLeft===0?"Ma jár le":`${S.daysLeft} nap hátra`))),S.buyerName&&c.createElement("div",{className:"muted",style:{fontSize:13,marginBottom:8,display:"inline-flex",alignItems:"center",gap:6}},c.createElement(IO,{size:13})," Vevő: ",c.createElement("strong",null,S.buyerName)),c.createElement("div",{className:"row",style:{padding:"8px 10px",borderRadius:8,background:"rgba(255, 255, 255, 0.03)",border:"1px solid var(--border)",marginBottom:10,fontSize:13}},c.createElement("span",{className:"muted",style:{display:"inline-flex",alignItems:"center",gap:5}},c.createElement(pO,{size:13})," Eladva: ",c.createElement("strong",null,$h(S.soldAt))),c.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:5},className:S.isExpired?"red":"green"},S.isExpired&&c.createElement(TO,{size:13}),"Lejár: ",c.createElement("strong",null,$h(S.expiresAt)))),S.componentRows&&S.componentRows.length>0?c.createElement("div",{style:{border:"1px solid var(--border)",borderRadius:8,padding:"4px 10px",background:"rgba(255, 255, 255, 0.015)"}},S.componentRows.map((Q,ge)=>c.createElement("div",{key:`${Q.id||ge}-${ge}`,className:"row",style:{padding:"6px 0",borderBottom:ge<S.componentRows.length-1?"1px solid rgba(255,255,255,0.06)":"none",gap:8}},c.createElement("div",{style:{minWidth:0}},c.createElement("div",{style:{fontSize:13,fontWeight:500}},Q.name),Q.category&&c.createElement("div",{className:"muted",style:{fontSize:11}},Q.category)),c.createElement("span",{className:"muted",style:{fontSize:12,textAlign:"right",wordBreak:"break-all"}},"SN: ",Q.serialNumber||"-")))):c.createElement("div",{className:"muted",style:{fontSize:13}},"SN: ",c.createElement("strong",null,S.serialNumber)),S.note&&c.createElement("div",{className:"muted",style:{marginTop:8,fontSize:12}},S.note),((H=S.invoices)==null?void 0:H.length)>0&&c.createElement("div",{style:{marginTop:10,paddingTop:8,borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",flexDirection:"column",gap:4}},S.invoices.map(Q=>c.createElement("a",{key:`${S.id}-${Q.id}`,href:Q.url,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:5}},c.createElement(Ll,{size:13})," Számla: ",Q.label)))),c.createElement("div",{className:"row",style:{paddingTop:6,borderTop:"1px solid rgba(255,255,255,0.06)"}},c.createElement("button",{className:"btn btn-ghost",onClick:()=>fo(S)},c.createElement(mg,{size:14})," Szerkesztés"),c.createElement("button",{className:"btn btn-ghost",onClick:()=>ti(S)},c.createElement(q_,{size:14})," Panasz"),!S.isAutoBuild&&c.createElement("button",{className:"btn btn-red",onClick:()=>st(S),title:"Törlés"},c.createElement(qt,{size:14}))))})),c.createElement("div",{className:"card",style:{marginTop:18,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Garanciális panaszok (",r.length,")"),c.createElement("span",{className:"muted",style:{fontSize:13}},"Összes költség: ",c.createElement("strong",{className:"red"},Ai.toLocaleString("hu-HU")," Ft"))),r.length===0?c.createElement("div",{className:"muted"},"Még nincs rögzített garanciális panasz."):r.map(S=>c.createElement("div",{key:S.id,style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},c.createElement("div",{className:"row"},c.createElement("div",null,c.createElement("strong",null,S.partName),S.serialNumber&&S.serialNumber!=="-"&&c.createElement("span",{className:"muted",style:{marginLeft:8,fontSize:12}},"SN: ",S.serialNumber),S.replacementName&&c.createElement("div",{className:"green",style:{fontSize:12,marginTop:2}},"→ Új csere: ",c.createElement("strong",null,S.replacementName),S.replacementSn&&S.replacementSn!=="-"?` (SN: ${S.replacementSn})`:""),c.createElement("div",{className:"muted",style:{fontSize:12,marginTop:2}},"Megoldás: ",c.createElement("strong",null,S.resolutionType||"Egyéb"),S.solutionDetail?` — ${S.solutionDetail}`:"",S.createdAt?` • ${$h(S.createdAt)}`:""),S.replacementInvoiceUrl&&c.createElement("div",{style:{marginTop:4}},c.createElement("a",{href:S.replacementInvoiceUrl,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},c.createElement(Ll,{size:13})," Cserealkatrész számlája"))),c.createElement("div",{className:"row"},c.createElement("strong",{className:Number(S.cost||0)>0?"red":"green"},Number(S.cost||0).toLocaleString("hu-HU")," Ft"),c.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},onClick:()=>jn(S),title:"Panasz törlése"},c.createElement(qt,{size:13}))))))),gr&&c.createElement("div",{onClick:()=>st(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:S=>S.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Garancia tétel törlése"),c.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>st(null)},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13}},"Biztosan törlöd a garancia listából: ",c.createElement("strong",null,gr.name),"?"),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{className:"btn btn-ghost",onClick:()=>st(null)},"Mégse"),c.createElement("button",{className:"btn btn-red",onClick:Jt},c.createElement(qt,{size:14})," Törlés")))),yr&&c.createElement("div",{onClick:()=>jn(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},c.createElement("div",{className:"card",onClick:S=>S.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},c.createElement("div",{className:"row",style:{marginBottom:10}},c.createElement("h3",{style:{margin:0}},"Panasz törlése"),c.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>jn(null)},c.createElement(Ge,{size:16}))),c.createElement("div",{style:{fontSize:13}},"Biztosan törlöd ezt a panaszt: ",c.createElement("strong",null,yr.partName),"?"),c.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},c.createElement("button",{className:"btn btn-ghost",onClick:()=>jn(null)},"Mégse"),c.createElement("button",{className:"btn btn-red",onClick:Nn},c.createElement(qt,{size:14})," Törlés")))))}const IE=["fabianbal500@gmail.com","beastmaster0626@gmail.com"],qh="BJ79MZmer9zzmvoX50NQuZLqISBudcwByd04Ah4W-O6io4iRebliNerHzMgRX_aOfzXwuQoJpBJTf72e8cdps-w";function JL(){const[t,e]=M.useState([]),[n,r]=M.useState(null),[i,s]=M.useState(!1),[o,l]=M.useState(""),[u,d]=M.useState(""),[f,p]=M.useState(""),[g,T]=M.useState([]),[N,D]=M.useState([]),[F,A]=M.useState([]),[_,b]=M.useState("inventory"),[L,V]=M.useState([]),[j,E]=M.useState([]),[v,w]=M.useState([]),[I,C]=M.useState([]);M.useEffect(()=>{const he=pN(Bh,async de=>{de&&IE.includes((de.email||"").toLowerCase())?(r(de),await P(de.email.toLowerCase())):r(null),s(!0)});return()=>he()},[]),M.useEffect(()=>{if(!n)return;const he=Oi(Di(an(ve,"parts"),xi("createdAt","desc")),ue=>{V(ue.docs.map(ce=>({id:ce.id,...ce.data()})))}),de=Oi(Di(an(ve,"builds"),xi("createdAt","desc")),ue=>{E(ue.docs.map(ce=>({id:ce.id,...ce.data()})))}),Oe=Oi(Di(an(ve,"deal_watches"),xi("createdAt","desc")),ue=>{w(ue.docs.map(ce=>({id:ce.id,...ce.data()})))}),q=Oi(Di(an(ve,"found_deals"),xi("foundAt","desc")),ue=>{C(ue.docs.map(ce=>({id:ce.id,...ce.data()})))}),Z=Oi(Di(an(ve,"card_expenses"),xi("createdAt","desc")),ue=>{e(ue.docs.map(ce=>({id:ce.id,...ce.data()})))}),ae=Oi(Di(an(ve,"sales_log"),xi("soldAt","desc")),ue=>{T(ue.docs.map(ce=>({id:ce.id,...ce.data()})))}),Ie=Oi(Di(an(ve,"warranty_items"),xi("soldAt","desc")),ue=>{D(ue.docs.map(ce=>({id:ce.id,...ce.data()})))}),pe=Oi(Di(an(ve,"warranty_complaints"),xi("createdAt","desc")),ue=>{A(ue.docs.map(ce=>({id:ce.id,...ce.data()})))});return()=>{he(),de(),Oe(),q(),Z(),ae(),Ie(),pe()}},[n]);async function P(he){try{if(!("Notification"in window)||await Notification.requestPermission()!=="granted")return;const Oe=await zL();if(!Oe||!qh||qh==="BJ79MZmer9zzmvoX50NQuZLqISBudcwByd04Ah4W-O6io4iRebliNerHzMgRX_aOfzXwuQoJpBJTf72e8cdps-w")return;const q=await navigator.serviceWorker.register("/firebase-messaging-sw.js"),Z=await dO(Oe,{vapidKey:qh,serviceWorkerRegistration:q});if(Z){const ae=he.replace(/[^a-z0-9]/g,"_");await fm(ze(ve,"device_tokens",ae),{email:he,token:Z,updatedAt:UD()},{merge:!0})}}catch{}}async function k(he){he.preventDefault(),p("");const de=o.trim().toLowerCase();if(!IE.includes(de)){p("Ez az e-mail cím nincs engedélyezve.");return}try{await hN(Bh,de,u)}catch{p("Hibás e-mail vagy jelszó.")}}if(!i)return null;if(!n)return c.createElement("div",{style:{maxWidth:380,margin:"80px auto",padding:16}},c.createElement("form",{className:"card",onSubmit:k},c.createElement("div",{style:{textAlign:"center",marginBottom:16}},c.createElement(gm,{size:40,color:"#3b82f6"}),c.createElement("h2",{style:{margin:"8px 0 4px"}},"PC Bolt Manager"),c.createElement("div",{className:"muted"},"Zártkörű Webes Készlet & Deal Hunter")),c.createElement("div",{style:{display:"flex",flexDirection:"column",gap:10}},c.createElement("input",{type:"email",placeholder:"E-mail cím",value:o,onChange:he=>l(he.target.value),required:!0}),c.createElement("input",{type:"password",placeholder:"Jelszó",value:u,onChange:he=>d(he.target.value),required:!0}),f&&c.createElement("div",{className:"red",style:{fontSize:13}},f),c.createElement("button",{className:"btn",type:"submit",style:{justifyContent:"center",padding:11}},"Belépés"))));const Be=[{id:"inventory",label:"Készlet",icon:wO},{id:"builder",label:"Gépépítő",icon:kO},{id:"finance",label:"Pénzügy",icon:SO},{id:"warranty",label:"Garancia",icon:D1},{id:"deals",label:"Deal Hunter",icon:P1}];return c.createElement("div",{className:"app-shell"},c.createElement("aside",{className:"desktop-sidebar"},c.createElement("div",{className:"row",style:{marginBottom:12}},c.createElement("strong",{style:{display:"flex",alignItems:"center",gap:8}},c.createElement(gm,{size:20,color:"#3b82f6"})," PC Bolt"),c.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>gN(Bh),title:"Kilépés"},c.createElement(_O,{size:16}))),Be.map(he=>{const de=he.icon;return c.createElement("button",{key:he.id,className:_===he.id?"active":"",onClick:()=>b(he.id)},c.createElement(de,{size:18})," ",he.label)})),c.createElement("main",{className:"main-content"},_==="inventory"&&c.createElement(BL,{parts:L,userEmail:n.email}),_==="builder"&&c.createElement(HL,{parts:L,builds:j}),_==="finance"&&c.createElement(KL,{parts:L,builds:j,cardExpenses:t,manualSales:g,warrantyComplaints:F,userEmail:n.email}),_==="warranty"&&c.createElement(YL,{parts:L,builds:j,warrantyItems:N,warrantyComplaints:F,userEmail:n.email}),_==="deals"&&c.createElement(GL,{dealWatches:v,foundDeals:I})),c.createElement("nav",{className:"mobile-bottom-nav"},Be.map(he=>{const de=he.icon;return c.createElement("button",{key:he.id,className:_===he.id?"active":"",onClick:()=>b(he.id)},c.createElement(de,{size:20}),c.createElement("span",null,he.label))})))}Kh.createRoot(document.getElementById("root")).render(c.createElement(c.StrictMode,null,c.createElement(JL,null)));
