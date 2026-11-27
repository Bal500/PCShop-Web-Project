(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();function CI(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var LE={exports:{}},Ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $l=Symbol.for("react.element"),NI=Symbol.for("react.portal"),PI=Symbol.for("react.fragment"),RI=Symbol.for("react.strict_mode"),xI=Symbol.for("react.profiler"),DI=Symbol.for("react.provider"),OI=Symbol.for("react.context"),MI=Symbol.for("react.forward_ref"),LI=Symbol.for("react.suspense"),VI=Symbol.for("react.memo"),zI=Symbol.for("react.lazy"),ny=Symbol.iterator;function FI(t){return t===null||typeof t!="object"?null:(t=ny&&t[ny]||t["@@iterator"],typeof t=="function"?t:null)}var VE={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zE=Object.assign,FE={};function ca(t,e,n){this.props=t,this.context=e,this.refs=FE,this.updater=n||VE}ca.prototype.isReactComponent={};ca.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ca.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function UE(){}UE.prototype=ca.prototype;function Nm(t,e,n){this.props=t,this.context=e,this.refs=FE,this.updater=n||VE}var Pm=Nm.prototype=new UE;Pm.constructor=Nm;zE(Pm,ca.prototype);Pm.isPureReactComponent=!0;var ry=Array.isArray,BE=Object.prototype.hasOwnProperty,Rm={current:null},$E={key:!0,ref:!0,__self:!0,__source:!0};function jE(t,e,n){var r,i={},s=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)BE.call(e,r)&&!$E.hasOwnProperty(r)&&(i[r]=e[r]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var c=Array(l),d=0;d<l;d++)c[d]=arguments[d+2];i.children=c}if(t&&t.defaultProps)for(r in l=t.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return{$$typeof:$l,type:t,key:s,ref:o,props:i,_owner:Rm.current}}function UI(t,e){return{$$typeof:$l,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function xm(t){return typeof t=="object"&&t!==null&&t.$$typeof===$l}function BI(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var iy=/\/+/g;function sh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?BI(""+t.key):e.toString(36)}function Hu(t,e,n,r,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case $l:case NI:o=!0}}if(o)return o=t,i=i(o),t=r===""?"."+sh(o,0):r,ry(i)?(n="",t!=null&&(n=t.replace(iy,"$&/")+"/"),Hu(i,e,n,"",function(d){return d})):i!=null&&(xm(i)&&(i=UI(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(iy,"$&/")+"/")+t)),e.push(i)),1;if(o=0,r=r===""?".":r+":",ry(t))for(var l=0;l<t.length;l++){s=t[l];var c=r+sh(s,l);o+=Hu(s,e,n,c,i)}else if(c=FI(t),typeof c=="function")for(t=c.call(t),l=0;!(s=t.next()).done;)s=s.value,c=r+sh(s,l++),o+=Hu(s,e,n,c,i);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function fu(t,e,n){if(t==null)return t;var r=[],i=0;return Hu(t,r,"","",function(s){return e.call(n,s,i++)}),r}function $I(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Un={current:null},Wu={transition:null},jI={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:Wu,ReactCurrentOwner:Rm};function HE(){throw Error("act(...) is not supported in production builds of React.")}Ve.Children={map:fu,forEach:function(t,e,n){fu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return fu(t,function(){e++}),e},toArray:function(t){return fu(t,function(e){return e})||[]},only:function(t){if(!xm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ve.Component=ca;Ve.Fragment=PI;Ve.Profiler=xI;Ve.PureComponent=Nm;Ve.StrictMode=RI;Ve.Suspense=LI;Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jI;Ve.act=HE;Ve.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=zE({},t.props),i=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Rm.current),e.key!==void 0&&(i=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)BE.call(e,c)&&!$E.hasOwnProperty(c)&&(r[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){l=Array(c);for(var d=0;d<c;d++)l[d]=arguments[d+2];r.children=l}return{$$typeof:$l,type:t.type,key:i,ref:s,props:r,_owner:o}};Ve.createContext=function(t){return t={$$typeof:OI,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:DI,_context:t},t.Consumer=t};Ve.createElement=jE;Ve.createFactory=function(t){var e=jE.bind(null,t);return e.type=t,e};Ve.createRef=function(){return{current:null}};Ve.forwardRef=function(t){return{$$typeof:MI,render:t}};Ve.isValidElement=xm;Ve.lazy=function(t){return{$$typeof:zI,_payload:{_status:-1,_result:t},_init:$I}};Ve.memo=function(t,e){return{$$typeof:VI,type:t,compare:e===void 0?null:e}};Ve.startTransition=function(t){var e=Wu.transition;Wu.transition={};try{t()}finally{Wu.transition=e}};Ve.unstable_act=HE;Ve.useCallback=function(t,e){return Un.current.useCallback(t,e)};Ve.useContext=function(t){return Un.current.useContext(t)};Ve.useDebugValue=function(){};Ve.useDeferredValue=function(t){return Un.current.useDeferredValue(t)};Ve.useEffect=function(t,e){return Un.current.useEffect(t,e)};Ve.useId=function(){return Un.current.useId()};Ve.useImperativeHandle=function(t,e,n){return Un.current.useImperativeHandle(t,e,n)};Ve.useInsertionEffect=function(t,e){return Un.current.useInsertionEffect(t,e)};Ve.useLayoutEffect=function(t,e){return Un.current.useLayoutEffect(t,e)};Ve.useMemo=function(t,e){return Un.current.useMemo(t,e)};Ve.useReducer=function(t,e,n){return Un.current.useReducer(t,e,n)};Ve.useRef=function(t){return Un.current.useRef(t)};Ve.useState=function(t){return Un.current.useState(t)};Ve.useSyncExternalStore=function(t,e,n){return Un.current.useSyncExternalStore(t,e,n)};Ve.useTransition=function(){return Un.current.useTransition()};Ve.version="18.3.1";LE.exports=Ve;var P=LE.exports;const u=CI(P);var sf={},WE={exports:{}},hr={},qE={exports:{}},KE={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,ne){var ce=H.length;H.push(ne);e:for(;0<ce;){var ve=ce-1>>>1,le=H[ve];if(0<i(le,ne))H[ve]=ne,H[ce]=le,ce=ve;else break e}}function n(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var ne=H[0],ce=H.pop();if(ce!==ne){H[0]=ce;e:for(var ve=0,le=H.length,be=le>>>1;ve<be;){var Le=2*(ve+1)-1,gt=H[Le],Ie=Le+1,we=H[Ie];if(0>i(gt,ce))Ie<le&&0>i(we,gt)?(H[ve]=we,H[Ie]=ce,ve=Ie):(H[ve]=gt,H[Le]=ce,ve=Le);else if(Ie<le&&0>i(we,ce))H[ve]=we,H[Ie]=ce,ve=Ie;else break e}}return ne}function i(H,ne){var ce=H.sortIndex-ne.sortIndex;return ce!==0?ce:H.id-ne.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var c=[],d=[],f=1,p=null,g=3,T=!1,N=!1,D=!1,z=typeof setTimeout=="function"?setTimeout:null,k=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(H){for(var ne=n(d);ne!==null;){if(ne.callback===null)r(d);else if(ne.startTime<=H)r(d),ne.sortIndex=ne.expirationTime,e(c,ne);else break;ne=n(d)}}function L(H){if(D=!1,A(H),!N)if(n(c)!==null)N=!0,_e(F);else{var ne=n(d);ne!==null&&de(L,ne.startTime-H)}}function F(H,ne){N=!1,D&&(D=!1,k(y),y=-1),T=!0;var ce=g;try{for(A(ne),p=n(c);p!==null&&(!(p.expirationTime>ne)||H&&!C());){var ve=p.callback;if(typeof ve=="function"){p.callback=null,g=p.priorityLevel;var le=ve(p.expirationTime<=ne);ne=t.unstable_now(),typeof le=="function"?p.callback=le:p===n(c)&&r(c),A(ne)}else r(c);p=n(c)}if(p!==null)var be=!0;else{var Le=n(d);Le!==null&&de(L,Le.startTime-ne),be=!1}return be}finally{p=null,g=ce,T=!1}}var $=!1,E=null,y=-1,w=5,S=-1;function C(){return!(t.unstable_now()-S<w)}function O(){if(E!==null){var H=t.unstable_now();S=H;var ne=!0;try{ne=E(!0,H)}finally{ne?I():($=!1,E=null)}}else $=!1}var I;if(typeof _=="function")I=function(){_(O)};else if(typeof MessageChannel<"u"){var je=new MessageChannel,nt=je.port2;je.port1.onmessage=O,I=function(){nt.postMessage(null)}}else I=function(){z(O,0)};function _e(H){E=H,$||($=!0,I())}function de(H,ne){y=z(function(){H(t.unstable_now())},ne)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){N||T||(N=!0,_e(F))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return g},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(g){case 1:case 2:case 3:var ne=3;break;default:ne=g}var ce=g;g=ne;try{return H()}finally{g=ce}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,ne){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var ce=g;g=H;try{return ne()}finally{g=ce}},t.unstable_scheduleCallback=function(H,ne,ce){var ve=t.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?ve+ce:ve):ce=ve,H){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=ce+le,H={id:f++,callback:ne,priorityLevel:H,startTime:ce,expirationTime:le,sortIndex:-1},ce>ve?(H.sortIndex=ce,e(d,H),n(c)===null&&H===n(d)&&(D?(k(y),y=-1):D=!0,de(L,ce-ve))):(H.sortIndex=le,e(c,H),N||T||(N=!0,_e(F))),H},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(H){var ne=g;return function(){var ce=g;g=ne;try{return H.apply(this,arguments)}finally{g=ce}}}})(KE);qE.exports=KE;var HI=qE.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var WI=P,dr=HI;function Q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var GE=new Set,hl={};function so(t,e){Qo(t,e),Qo(t+"Capture",e)}function Qo(t,e){for(hl[t]=e,t=0;t<e.length;t++)GE.add(e[t])}var Si=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),of=Object.prototype.hasOwnProperty,qI=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,sy={},oy={};function KI(t){return of.call(oy,t)?!0:of.call(sy,t)?!1:qI.test(t)?oy[t]=!0:(sy[t]=!0,!1)}function GI(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function QI(t,e,n,r){if(e===null||typeof e>"u"||GI(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(t,e,n,r,i,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){_n[t]=new Bn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];_n[e]=new Bn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){_n[t]=new Bn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){_n[t]=new Bn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){_n[t]=new Bn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){_n[t]=new Bn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){_n[t]=new Bn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){_n[t]=new Bn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){_n[t]=new Bn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Dm=/[\-:]([a-z])/g;function Om(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Dm,Om);_n[e]=new Bn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Dm,Om);_n[e]=new Bn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Dm,Om);_n[e]=new Bn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){_n[t]=new Bn(t,1,!1,t.toLowerCase(),null,!1,!1)});_n.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){_n[t]=new Bn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Mm(t,e,n,r){var i=_n.hasOwnProperty(e)?_n[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(QI(e,n,i,r)&&(n=null),r||i===null?KI(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):i.mustUseProperty?t[i.propertyName]=n===null?i.type===3?!1:"":n:(e=i.attributeName,r=i.attributeNamespace,n===null?t.removeAttribute(e):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var Ri=WI.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,mu=Symbol.for("react.element"),ko=Symbol.for("react.portal"),bo=Symbol.for("react.fragment"),Lm=Symbol.for("react.strict_mode"),af=Symbol.for("react.profiler"),QE=Symbol.for("react.provider"),XE=Symbol.for("react.context"),Vm=Symbol.for("react.forward_ref"),lf=Symbol.for("react.suspense"),uf=Symbol.for("react.suspense_list"),zm=Symbol.for("react.memo"),Fi=Symbol.for("react.lazy"),YE=Symbol.for("react.offscreen"),ay=Symbol.iterator;function ba(t){return t===null||typeof t!="object"?null:(t=ay&&t[ay]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Object.assign,oh;function za(t){if(oh===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);oh=e&&e[1]||""}return`
`+oh+t}var ah=!1;function lh(t,e){if(!t||ah)return"";ah=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var i=d.stack.split(`
`),s=r.stack.split(`
`),o=i.length-1,l=s.length-1;1<=o&&0<=l&&i[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(i[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||i[o]!==s[l]){var c=`
`+i[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=l);break}}}finally{ah=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?za(t):""}function XI(t){switch(t.tag){case 5:return za(t.type);case 16:return za("Lazy");case 13:return za("Suspense");case 19:return za("SuspenseList");case 0:case 2:case 15:return t=lh(t.type,!1),t;case 11:return t=lh(t.type.render,!1),t;case 1:return t=lh(t.type,!0),t;default:return""}}function cf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case bo:return"Fragment";case ko:return"Portal";case af:return"Profiler";case Lm:return"StrictMode";case lf:return"Suspense";case uf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case XE:return(t.displayName||"Context")+".Consumer";case QE:return(t._context.displayName||"Context")+".Provider";case Vm:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case zm:return e=t.displayName||null,e!==null?e:cf(t.type)||"Memo";case Fi:e=t._payload,t=t._init;try{return cf(t(e))}catch{}}return null}function YI(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return cf(e);case 8:return e===Lm?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function us(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function JE(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function JI(t){var e=JE(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function pu(t){t._valueTracker||(t._valueTracker=JI(t))}function ZE(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=JE(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function hc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function df(t,e){var n=e.checked;return Ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function ly(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=us(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function e0(t,e){e=e.checked,e!=null&&Mm(t,"checked",e,!1)}function hf(t,e){e0(t,e);var n=us(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?ff(t,e.type,n):e.hasOwnProperty("defaultValue")&&ff(t,e.type,us(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function uy(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function ff(t,e,n){(e!=="number"||hc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Fa=Array.isArray;function zo(t,e,n,r){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&r&&(t[n].defaultSelected=!0)}else{for(n=""+us(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,r&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function mf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Q(91));return Ct({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function cy(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Q(92));if(Fa(n)){if(1<n.length)throw Error(Q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:us(n)}}function t0(t,e){var n=us(e.value),r=us(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function dy(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function n0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?n0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var gu,r0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,i){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,i)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(gu=gu||document.createElement("div"),gu.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=gu.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function fl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Qa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ZI=["Webkit","ms","Moz","O"];Object.keys(Qa).forEach(function(t){ZI.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Qa[e]=Qa[t]})});function i0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Qa.hasOwnProperty(t)&&Qa[t]?(""+e).trim():e+"px"}function s0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=i0(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,i):t[n]=i}}var ek=Ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gf(t,e){if(e){if(ek[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Q(62))}}function yf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vf=null;function Fm(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _f=null,Fo=null,Uo=null;function hy(t){if(t=Wl(t)){if(typeof _f!="function")throw Error(Q(280));var e=t.stateNode;e&&(e=ld(e),_f(t.stateNode,t.type,e))}}function o0(t){Fo?Uo?Uo.push(t):Uo=[t]:Fo=t}function a0(){if(Fo){var t=Fo,e=Uo;if(Uo=Fo=null,hy(t),e)for(t=0;t<e.length;t++)hy(e[t])}}function l0(t,e){return t(e)}function u0(){}var uh=!1;function c0(t,e,n){if(uh)return t(e,n);uh=!0;try{return l0(t,e,n)}finally{uh=!1,(Fo!==null||Uo!==null)&&(u0(),a0())}}function ml(t,e){var n=t.stateNode;if(n===null)return null;var r=ld(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Q(231,e,typeof n));return n}var Ef=!1;if(Si)try{var Aa={};Object.defineProperty(Aa,"passive",{get:function(){Ef=!0}}),window.addEventListener("test",Aa,Aa),window.removeEventListener("test",Aa,Aa)}catch{Ef=!1}function tk(t,e,n,r,i,s,o,l,c){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(f){this.onError(f)}}var Xa=!1,fc=null,mc=!1,wf=null,nk={onError:function(t){Xa=!0,fc=t}};function rk(t,e,n,r,i,s,o,l,c){Xa=!1,fc=null,tk.apply(nk,arguments)}function ik(t,e,n,r,i,s,o,l,c){if(rk.apply(this,arguments),Xa){if(Xa){var d=fc;Xa=!1,fc=null}else throw Error(Q(198));mc||(mc=!0,wf=d)}}function oo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function d0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function fy(t){if(oo(t)!==t)throw Error(Q(188))}function sk(t){var e=t.alternate;if(!e){if(e=oo(t),e===null)throw Error(Q(188));return e!==t?null:t}for(var n=t,r=e;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return fy(i),t;if(s===r)return fy(i),e;s=s.sibling}throw Error(Q(188))}if(n.return!==r.return)n=i,r=s;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=s;break}if(l===r){o=!0,r=i,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,r=i;break}if(l===r){o=!0,r=s,n=i;break}l=l.sibling}if(!o)throw Error(Q(189))}}if(n.alternate!==r)throw Error(Q(190))}if(n.tag!==3)throw Error(Q(188));return n.stateNode.current===n?t:e}function h0(t){return t=sk(t),t!==null?f0(t):null}function f0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=f0(t);if(e!==null)return e;t=t.sibling}return null}var m0=dr.unstable_scheduleCallback,my=dr.unstable_cancelCallback,ok=dr.unstable_shouldYield,ak=dr.unstable_requestPaint,Bt=dr.unstable_now,lk=dr.unstable_getCurrentPriorityLevel,Um=dr.unstable_ImmediatePriority,p0=dr.unstable_UserBlockingPriority,pc=dr.unstable_NormalPriority,uk=dr.unstable_LowPriority,g0=dr.unstable_IdlePriority,id=null,Yr=null;function ck(t){if(Yr&&typeof Yr.onCommitFiberRoot=="function")try{Yr.onCommitFiberRoot(id,t,void 0,(t.current.flags&128)===128)}catch{}}var Vr=Math.clz32?Math.clz32:fk,dk=Math.log,hk=Math.LN2;function fk(t){return t>>>=0,t===0?32:31-(dk(t)/hk|0)|0}var yu=64,vu=4194304;function Ua(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function gc(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~i;l!==0?r=Ua(l):(s&=o,s!==0&&(r=Ua(s)))}else o=n&~i,o!==0?r=Ua(o):s!==0&&(r=Ua(s));if(r===0)return 0;if(e!==0&&e!==r&&!(e&i)&&(i=r&-r,s=e&-e,i>=s||i===16&&(s&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-Vr(e),i=1<<n,r|=t[n],e&=~i;return r}function mk(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pk(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Vr(s),l=1<<o,c=i[o];c===-1?(!(l&n)||l&r)&&(i[o]=mk(l,e)):c<=e&&(t.expiredLanes|=l),s&=~l}}function Tf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function y0(){var t=yu;return yu<<=1,!(yu&4194240)&&(yu=64),t}function ch(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function jl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Vr(e),t[e]=n}function gk(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var i=31-Vr(n),s=1<<i;e[i]=0,r[i]=-1,t[i]=-1,n&=~s}}function Bm(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-Vr(n),i=1<<r;i&e|t[r]&e&&(t[r]|=e),n&=~i}}var st=0;function v0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var _0,$m,E0,w0,T0,Sf=!1,_u=[],Yi=null,Ji=null,Zi=null,pl=new Map,gl=new Map,Bi=[],yk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function py(t,e){switch(t){case"focusin":case"focusout":Yi=null;break;case"dragenter":case"dragleave":Ji=null;break;case"mouseover":case"mouseout":Zi=null;break;case"pointerover":case"pointerout":pl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":gl.delete(e.pointerId)}}function Ca(t,e,n,r,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Wl(e),e!==null&&$m(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function vk(t,e,n,r,i){switch(e){case"focusin":return Yi=Ca(Yi,t,e,n,r,i),!0;case"dragenter":return Ji=Ca(Ji,t,e,n,r,i),!0;case"mouseover":return Zi=Ca(Zi,t,e,n,r,i),!0;case"pointerover":var s=i.pointerId;return pl.set(s,Ca(pl.get(s)||null,t,e,n,r,i)),!0;case"gotpointercapture":return s=i.pointerId,gl.set(s,Ca(gl.get(s)||null,t,e,n,r,i)),!0}return!1}function S0(t){var e=Ls(t.target);if(e!==null){var n=oo(e);if(n!==null){if(e=n.tag,e===13){if(e=d0(n),e!==null){t.blockedOn=e,T0(t.priority,function(){E0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=If(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);vf=r,n.target.dispatchEvent(r),vf=null}else return e=Wl(n),e!==null&&$m(e),t.blockedOn=n,!1;e.shift()}return!0}function gy(t,e,n){qu(t)&&n.delete(e)}function _k(){Sf=!1,Yi!==null&&qu(Yi)&&(Yi=null),Ji!==null&&qu(Ji)&&(Ji=null),Zi!==null&&qu(Zi)&&(Zi=null),pl.forEach(gy),gl.forEach(gy)}function Na(t,e){t.blockedOn===e&&(t.blockedOn=null,Sf||(Sf=!0,dr.unstable_scheduleCallback(dr.unstable_NormalPriority,_k)))}function yl(t){function e(i){return Na(i,t)}if(0<_u.length){Na(_u[0],t);for(var n=1;n<_u.length;n++){var r=_u[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Yi!==null&&Na(Yi,t),Ji!==null&&Na(Ji,t),Zi!==null&&Na(Zi,t),pl.forEach(e),gl.forEach(e),n=0;n<Bi.length;n++)r=Bi[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Bi.length&&(n=Bi[0],n.blockedOn===null);)S0(n),n.blockedOn===null&&Bi.shift()}var Bo=Ri.ReactCurrentBatchConfig,yc=!0;function Ek(t,e,n,r){var i=st,s=Bo.transition;Bo.transition=null;try{st=1,jm(t,e,n,r)}finally{st=i,Bo.transition=s}}function wk(t,e,n,r){var i=st,s=Bo.transition;Bo.transition=null;try{st=4,jm(t,e,n,r)}finally{st=i,Bo.transition=s}}function jm(t,e,n,r){if(yc){var i=If(t,e,n,r);if(i===null)Eh(t,e,r,vc,n),py(t,r);else if(vk(i,t,e,n,r))r.stopPropagation();else if(py(t,r),e&4&&-1<yk.indexOf(t)){for(;i!==null;){var s=Wl(i);if(s!==null&&_0(s),s=If(t,e,n,r),s===null&&Eh(t,e,r,vc,n),s===i)break;i=s}i!==null&&r.stopPropagation()}else Eh(t,e,r,null,n)}}var vc=null;function If(t,e,n,r){if(vc=null,t=Fm(r),t=Ls(t),t!==null)if(e=oo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=d0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return vc=t,null}function I0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lk()){case Um:return 1;case p0:return 4;case pc:case uk:return 16;case g0:return 536870912;default:return 16}default:return 16}}var Gi=null,Hm=null,Ku=null;function k0(){if(Ku)return Ku;var t,e=Hm,n=e.length,r,i="value"in Gi?Gi.value:Gi.textContent,s=i.length;for(t=0;t<n&&e[t]===i[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===i[s-r];r++);return Ku=i.slice(t,1<r?1-r:void 0)}function Gu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Eu(){return!0}function yy(){return!1}function fr(t){function e(n,r,i,s,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Eu:yy,this.isPropagationStopped=yy,this}return Ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Eu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Eu)},persist:function(){},isPersistent:Eu}),e}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wm=fr(da),Hl=Ct({},da,{view:0,detail:0}),Tk=fr(Hl),dh,hh,Pa,sd=Ct({},Hl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pa&&(Pa&&t.type==="mousemove"?(dh=t.screenX-Pa.screenX,hh=t.screenY-Pa.screenY):hh=dh=0,Pa=t),dh)},movementY:function(t){return"movementY"in t?t.movementY:hh}}),vy=fr(sd),Sk=Ct({},sd,{dataTransfer:0}),Ik=fr(Sk),kk=Ct({},Hl,{relatedTarget:0}),fh=fr(kk),bk=Ct({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),Ak=fr(bk),Ck=Ct({},da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Nk=fr(Ck),Pk=Ct({},da,{data:0}),_y=fr(Pk),Rk={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xk={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Dk={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ok(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Dk[t])?!!e[t]:!1}function qm(){return Ok}var Mk=Ct({},Hl,{key:function(t){if(t.key){var e=Rk[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Gu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xk[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qm,charCode:function(t){return t.type==="keypress"?Gu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Gu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Lk=fr(Mk),Vk=Ct({},sd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ey=fr(Vk),zk=Ct({},Hl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qm}),Fk=fr(zk),Uk=Ct({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bk=fr(Uk),$k=Ct({},sd,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jk=fr($k),Hk=[9,13,27,32],Km=Si&&"CompositionEvent"in window,Ya=null;Si&&"documentMode"in document&&(Ya=document.documentMode);var Wk=Si&&"TextEvent"in window&&!Ya,b0=Si&&(!Km||Ya&&8<Ya&&11>=Ya),wy=" ",Ty=!1;function A0(t,e){switch(t){case"keyup":return Hk.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function C0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ao=!1;function qk(t,e){switch(t){case"compositionend":return C0(e);case"keypress":return e.which!==32?null:(Ty=!0,wy);case"textInput":return t=e.data,t===wy&&Ty?null:t;default:return null}}function Kk(t,e){if(Ao)return t==="compositionend"||!Km&&A0(t,e)?(t=k0(),Ku=Hm=Gi=null,Ao=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return b0&&e.locale!=="ko"?null:e.data;default:return null}}var Gk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sy(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Gk[t.type]:e==="textarea"}function N0(t,e,n,r){o0(r),e=_c(e,"onChange"),0<e.length&&(n=new Wm("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Ja=null,vl=null;function Qk(t){U0(t,0)}function od(t){var e=Po(t);if(ZE(e))return t}function Xk(t,e){if(t==="change")return e}var P0=!1;if(Si){var mh;if(Si){var ph="oninput"in document;if(!ph){var Iy=document.createElement("div");Iy.setAttribute("oninput","return;"),ph=typeof Iy.oninput=="function"}mh=ph}else mh=!1;P0=mh&&(!document.documentMode||9<document.documentMode)}function ky(){Ja&&(Ja.detachEvent("onpropertychange",R0),vl=Ja=null)}function R0(t){if(t.propertyName==="value"&&od(vl)){var e=[];N0(e,vl,t,Fm(t)),c0(Qk,e)}}function Yk(t,e,n){t==="focusin"?(ky(),Ja=e,vl=n,Ja.attachEvent("onpropertychange",R0)):t==="focusout"&&ky()}function Jk(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return od(vl)}function Zk(t,e){if(t==="click")return od(e)}function eb(t,e){if(t==="input"||t==="change")return od(e)}function tb(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ur=typeof Object.is=="function"?Object.is:tb;function _l(t,e){if(Ur(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!of.call(e,i)||!Ur(t[i],e[i]))return!1}return!0}function by(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ay(t,e){var n=by(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=by(n)}}function x0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?x0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function D0(){for(var t=window,e=hc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=hc(t.document)}return e}function Gm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function nb(t){var e=D0(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&x0(n.ownerDocument.documentElement,n)){if(r!==null&&Gm(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var i=n.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!t.extend&&s>r&&(i=r,r=s,s=i),i=Ay(n,s);var o=Ay(n,r);i&&o&&(t.rangeCount!==1||t.anchorNode!==i.node||t.anchorOffset!==i.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),t.removeAllRanges(),s>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var rb=Si&&"documentMode"in document&&11>=document.documentMode,Co=null,kf=null,Za=null,bf=!1;function Cy(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;bf||Co==null||Co!==hc(r)||(r=Co,"selectionStart"in r&&Gm(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Za&&_l(Za,r)||(Za=r,r=_c(kf,"onSelect"),0<r.length&&(e=new Wm("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Co)))}function wu(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var No={animationend:wu("Animation","AnimationEnd"),animationiteration:wu("Animation","AnimationIteration"),animationstart:wu("Animation","AnimationStart"),transitionend:wu("Transition","TransitionEnd")},gh={},O0={};Si&&(O0=document.createElement("div").style,"AnimationEvent"in window||(delete No.animationend.animation,delete No.animationiteration.animation,delete No.animationstart.animation),"TransitionEvent"in window||delete No.transitionend.transition);function ad(t){if(gh[t])return gh[t];if(!No[t])return t;var e=No[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in O0)return gh[t]=e[n];return t}var M0=ad("animationend"),L0=ad("animationiteration"),V0=ad("animationstart"),z0=ad("transitionend"),F0=new Map,Ny="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _s(t,e){F0.set(t,e),so(e,[t])}for(var yh=0;yh<Ny.length;yh++){var vh=Ny[yh],ib=vh.toLowerCase(),sb=vh[0].toUpperCase()+vh.slice(1);_s(ib,"on"+sb)}_s(M0,"onAnimationEnd");_s(L0,"onAnimationIteration");_s(V0,"onAnimationStart");_s("dblclick","onDoubleClick");_s("focusin","onFocus");_s("focusout","onBlur");_s(z0,"onTransitionEnd");Qo("onMouseEnter",["mouseout","mouseover"]);Qo("onMouseLeave",["mouseout","mouseover"]);Qo("onPointerEnter",["pointerout","pointerover"]);Qo("onPointerLeave",["pointerout","pointerover"]);so("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));so("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));so("onBeforeInput",["compositionend","keypress","textInput","paste"]);so("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));so("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));so("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ba="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ob=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ba));function Py(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,ik(r,e,void 0,t),t.currentTarget=null}function U0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],i=r.event;r=r.listeners;e:{var s=void 0;if(e)for(var o=r.length-1;0<=o;o--){var l=r[o],c=l.instance,d=l.currentTarget;if(l=l.listener,c!==s&&i.isPropagationStopped())break e;Py(i,l,d),s=c}else for(o=0;o<r.length;o++){if(l=r[o],c=l.instance,d=l.currentTarget,l=l.listener,c!==s&&i.isPropagationStopped())break e;Py(i,l,d),s=c}}}if(mc)throw t=wf,mc=!1,wf=null,t}function Et(t,e){var n=e[Rf];n===void 0&&(n=e[Rf]=new Set);var r=t+"__bubble";n.has(r)||(B0(e,t,2,!1),n.add(r))}function _h(t,e,n){var r=0;e&&(r|=4),B0(n,t,r,e)}var Tu="_reactListening"+Math.random().toString(36).slice(2);function El(t){if(!t[Tu]){t[Tu]=!0,GE.forEach(function(n){n!=="selectionchange"&&(ob.has(n)||_h(n,!1,t),_h(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Tu]||(e[Tu]=!0,_h("selectionchange",!1,e))}}function B0(t,e,n,r){switch(I0(e)){case 1:var i=Ek;break;case 4:i=wk;break;default:i=jm}n=i.bind(null,e,n,t),i=void 0,!Ef||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function Eh(t,e,n,r,i){var s=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;l!==null;){if(o=Ls(l),o===null)return;if(c=o.tag,c===5||c===6){r=s=o;continue e}l=l.parentNode}}r=r.return}c0(function(){var d=s,f=Fm(n),p=[];e:{var g=F0.get(t);if(g!==void 0){var T=Wm,N=t;switch(t){case"keypress":if(Gu(n)===0)break e;case"keydown":case"keyup":T=Lk;break;case"focusin":N="focus",T=fh;break;case"focusout":N="blur",T=fh;break;case"beforeblur":case"afterblur":T=fh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=vy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=Ik;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=Fk;break;case M0:case L0:case V0:T=Ak;break;case z0:T=Bk;break;case"scroll":T=Tk;break;case"wheel":T=jk;break;case"copy":case"cut":case"paste":T=Nk;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Ey}var D=(e&4)!==0,z=!D&&t==="scroll",k=D?g!==null?g+"Capture":null:g;D=[];for(var _=d,A;_!==null;){A=_;var L=A.stateNode;if(A.tag===5&&L!==null&&(A=L,k!==null&&(L=ml(_,k),L!=null&&D.push(wl(_,L,A)))),z)break;_=_.return}0<D.length&&(g=new T(g,N,null,n,f),p.push({event:g,listeners:D}))}}if(!(e&7)){e:{if(g=t==="mouseover"||t==="pointerover",T=t==="mouseout"||t==="pointerout",g&&n!==vf&&(N=n.relatedTarget||n.fromElement)&&(Ls(N)||N[Ii]))break e;if((T||g)&&(g=f.window===f?f:(g=f.ownerDocument)?g.defaultView||g.parentWindow:window,T?(N=n.relatedTarget||n.toElement,T=d,N=N?Ls(N):null,N!==null&&(z=oo(N),N!==z||N.tag!==5&&N.tag!==6)&&(N=null)):(T=null,N=d),T!==N)){if(D=vy,L="onMouseLeave",k="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(D=Ey,L="onPointerLeave",k="onPointerEnter",_="pointer"),z=T==null?g:Po(T),A=N==null?g:Po(N),g=new D(L,_+"leave",T,n,f),g.target=z,g.relatedTarget=A,L=null,Ls(f)===d&&(D=new D(k,_+"enter",N,n,f),D.target=A,D.relatedTarget=z,L=D),z=L,T&&N)t:{for(D=T,k=N,_=0,A=D;A;A=_o(A))_++;for(A=0,L=k;L;L=_o(L))A++;for(;0<_-A;)D=_o(D),_--;for(;0<A-_;)k=_o(k),A--;for(;_--;){if(D===k||k!==null&&D===k.alternate)break t;D=_o(D),k=_o(k)}D=null}else D=null;T!==null&&Ry(p,g,T,D,!1),N!==null&&z!==null&&Ry(p,z,N,D,!0)}}e:{if(g=d?Po(d):window,T=g.nodeName&&g.nodeName.toLowerCase(),T==="select"||T==="input"&&g.type==="file")var F=Xk;else if(Sy(g))if(P0)F=eb;else{F=Jk;var $=Yk}else(T=g.nodeName)&&T.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(F=Zk);if(F&&(F=F(t,d))){N0(p,F,n,f);break e}$&&$(t,g,d),t==="focusout"&&($=g._wrapperState)&&$.controlled&&g.type==="number"&&ff(g,"number",g.value)}switch($=d?Po(d):window,t){case"focusin":(Sy($)||$.contentEditable==="true")&&(Co=$,kf=d,Za=null);break;case"focusout":Za=kf=Co=null;break;case"mousedown":bf=!0;break;case"contextmenu":case"mouseup":case"dragend":bf=!1,Cy(p,n,f);break;case"selectionchange":if(rb)break;case"keydown":case"keyup":Cy(p,n,f)}var E;if(Km)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Ao?A0(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(b0&&n.locale!=="ko"&&(Ao||y!=="onCompositionStart"?y==="onCompositionEnd"&&Ao&&(E=k0()):(Gi=f,Hm="value"in Gi?Gi.value:Gi.textContent,Ao=!0)),$=_c(d,y),0<$.length&&(y=new _y(y,t,null,n,f),p.push({event:y,listeners:$}),E?y.data=E:(E=C0(n),E!==null&&(y.data=E)))),(E=Wk?qk(t,n):Kk(t,n))&&(d=_c(d,"onBeforeInput"),0<d.length&&(f=new _y("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:d}),f.data=E))}U0(p,e)})}function wl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function _c(t,e){for(var n=e+"Capture",r=[];t!==null;){var i=t,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=ml(t,n),s!=null&&r.unshift(wl(t,s,i)),s=ml(t,e),s!=null&&r.push(wl(t,s,i))),t=t.return}return r}function _o(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ry(t,e,n,r,i){for(var s=e._reactName,o=[];n!==null&&n!==r;){var l=n,c=l.alternate,d=l.stateNode;if(c!==null&&c===r)break;l.tag===5&&d!==null&&(l=d,i?(c=ml(n,s),c!=null&&o.unshift(wl(n,c,l))):i||(c=ml(n,s),c!=null&&o.push(wl(n,c,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var ab=/\r\n?/g,lb=/\u0000|\uFFFD/g;function xy(t){return(typeof t=="string"?t:""+t).replace(ab,`
`).replace(lb,"")}function Su(t,e,n){if(e=xy(e),xy(t)!==e&&n)throw Error(Q(425))}function Ec(){}var Af=null,Cf=null;function Nf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Pf=typeof setTimeout=="function"?setTimeout:void 0,ub=typeof clearTimeout=="function"?clearTimeout:void 0,Dy=typeof Promise=="function"?Promise:void 0,cb=typeof queueMicrotask=="function"?queueMicrotask:typeof Dy<"u"?function(t){return Dy.resolve(null).then(t).catch(db)}:Pf;function db(t){setTimeout(function(){throw t})}function wh(t,e){var n=e,r=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){t.removeChild(i),yl(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);yl(e)}function es(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Oy(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ha=Math.random().toString(36).slice(2),Qr="__reactFiber$"+ha,Tl="__reactProps$"+ha,Ii="__reactContainer$"+ha,Rf="__reactEvents$"+ha,hb="__reactListeners$"+ha,fb="__reactHandles$"+ha;function Ls(t){var e=t[Qr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ii]||n[Qr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Oy(t);t!==null;){if(n=t[Qr])return n;t=Oy(t)}return e}t=n,n=t.parentNode}return null}function Wl(t){return t=t[Qr]||t[Ii],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Po(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Q(33))}function ld(t){return t[Tl]||null}var xf=[],Ro=-1;function Es(t){return{current:t}}function Tt(t){0>Ro||(t.current=xf[Ro],xf[Ro]=null,Ro--)}function pt(t,e){Ro++,xf[Ro]=t.current,t.current=e}var cs={},Dn=Es(cs),Gn=Es(!1),qs=cs;function Xo(t,e){var n=t.type.contextTypes;if(!n)return cs;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in n)i[s]=e[s];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=i),i}function Qn(t){return t=t.childContextTypes,t!=null}function wc(){Tt(Gn),Tt(Dn)}function My(t,e,n){if(Dn.current!==cs)throw Error(Q(168));pt(Dn,e),pt(Gn,n)}function $0(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(Q(108,YI(t)||"Unknown",i));return Ct({},n,r)}function Tc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||cs,qs=Dn.current,pt(Dn,t),pt(Gn,Gn.current),!0}function Ly(t,e,n){var r=t.stateNode;if(!r)throw Error(Q(169));n?(t=$0(t,e,qs),r.__reactInternalMemoizedMergedChildContext=t,Tt(Gn),Tt(Dn),pt(Dn,t)):Tt(Gn),pt(Gn,n)}var gi=null,ud=!1,Th=!1;function j0(t){gi===null?gi=[t]:gi.push(t)}function mb(t){ud=!0,j0(t)}function ws(){if(!Th&&gi!==null){Th=!0;var t=0,e=st;try{var n=gi;for(st=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}gi=null,ud=!1}catch(i){throw gi!==null&&(gi=gi.slice(t+1)),m0(Um,ws),i}finally{st=e,Th=!1}}return null}var xo=[],Do=0,Sc=null,Ic=0,Er=[],wr=0,Ks=null,yi=1,vi="";function Ds(t,e){xo[Do++]=Ic,xo[Do++]=Sc,Sc=t,Ic=e}function H0(t,e,n){Er[wr++]=yi,Er[wr++]=vi,Er[wr++]=Ks,Ks=t;var r=yi;t=vi;var i=32-Vr(r)-1;r&=~(1<<i),n+=1;var s=32-Vr(e)+i;if(30<s){var o=i-i%5;s=(r&(1<<o)-1).toString(32),r>>=o,i-=o,yi=1<<32-Vr(e)+i|n<<i|r,vi=s+t}else yi=1<<s|n<<i|r,vi=t}function Qm(t){t.return!==null&&(Ds(t,1),H0(t,1,0))}function Xm(t){for(;t===Sc;)Sc=xo[--Do],xo[Do]=null,Ic=xo[--Do],xo[Do]=null;for(;t===Ks;)Ks=Er[--wr],Er[wr]=null,vi=Er[--wr],Er[wr]=null,yi=Er[--wr],Er[wr]=null}var cr=null,ar=null,It=!1,Mr=null;function W0(t,e){var n=Sr(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Vy(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,cr=t,ar=es(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,cr=t,ar=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ks!==null?{id:yi,overflow:vi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Sr(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,cr=t,ar=null,!0):!1;default:return!1}}function Df(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Of(t){if(It){var e=ar;if(e){var n=e;if(!Vy(t,e)){if(Df(t))throw Error(Q(418));e=es(n.nextSibling);var r=cr;e&&Vy(t,e)?W0(r,n):(t.flags=t.flags&-4097|2,It=!1,cr=t)}}else{if(Df(t))throw Error(Q(418));t.flags=t.flags&-4097|2,It=!1,cr=t}}}function zy(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;cr=t}function Iu(t){if(t!==cr)return!1;if(!It)return zy(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Nf(t.type,t.memoizedProps)),e&&(e=ar)){if(Df(t))throw q0(),Error(Q(418));for(;e;)W0(t,e),e=es(e.nextSibling)}if(zy(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ar=es(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ar=null}}else ar=cr?es(t.stateNode.nextSibling):null;return!0}function q0(){for(var t=ar;t;)t=es(t.nextSibling)}function Yo(){ar=cr=null,It=!1}function Ym(t){Mr===null?Mr=[t]:Mr.push(t)}var pb=Ri.ReactCurrentBatchConfig;function Ra(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Q(309));var r=n.stateNode}if(!r)throw Error(Q(147,t));var i=r,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var l=i.refs;o===null?delete l[s]:l[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Q(284));if(!n._owner)throw Error(Q(290,t))}return t}function ku(t,e){throw t=Object.prototype.toString.call(e),Error(Q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Fy(t){var e=t._init;return e(t._payload)}function K0(t){function e(k,_){if(t){var A=k.deletions;A===null?(k.deletions=[_],k.flags|=16):A.push(_)}}function n(k,_){if(!t)return null;for(;_!==null;)e(k,_),_=_.sibling;return null}function r(k,_){for(k=new Map;_!==null;)_.key!==null?k.set(_.key,_):k.set(_.index,_),_=_.sibling;return k}function i(k,_){return k=is(k,_),k.index=0,k.sibling=null,k}function s(k,_,A){return k.index=A,t?(A=k.alternate,A!==null?(A=A.index,A<_?(k.flags|=2,_):A):(k.flags|=2,_)):(k.flags|=1048576,_)}function o(k){return t&&k.alternate===null&&(k.flags|=2),k}function l(k,_,A,L){return _===null||_.tag!==6?(_=Nh(A,k.mode,L),_.return=k,_):(_=i(_,A),_.return=k,_)}function c(k,_,A,L){var F=A.type;return F===bo?f(k,_,A.props.children,L,A.key):_!==null&&(_.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===Fi&&Fy(F)===_.type)?(L=i(_,A.props),L.ref=Ra(k,_,A),L.return=k,L):(L=tc(A.type,A.key,A.props,null,k.mode,L),L.ref=Ra(k,_,A),L.return=k,L)}function d(k,_,A,L){return _===null||_.tag!==4||_.stateNode.containerInfo!==A.containerInfo||_.stateNode.implementation!==A.implementation?(_=Ph(A,k.mode,L),_.return=k,_):(_=i(_,A.children||[]),_.return=k,_)}function f(k,_,A,L,F){return _===null||_.tag!==7?(_=$s(A,k.mode,L,F),_.return=k,_):(_=i(_,A),_.return=k,_)}function p(k,_,A){if(typeof _=="string"&&_!==""||typeof _=="number")return _=Nh(""+_,k.mode,A),_.return=k,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case mu:return A=tc(_.type,_.key,_.props,null,k.mode,A),A.ref=Ra(k,null,_),A.return=k,A;case ko:return _=Ph(_,k.mode,A),_.return=k,_;case Fi:var L=_._init;return p(k,L(_._payload),A)}if(Fa(_)||ba(_))return _=$s(_,k.mode,A,null),_.return=k,_;ku(k,_)}return null}function g(k,_,A,L){var F=_!==null?_.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return F!==null?null:l(k,_,""+A,L);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case mu:return A.key===F?c(k,_,A,L):null;case ko:return A.key===F?d(k,_,A,L):null;case Fi:return F=A._init,g(k,_,F(A._payload),L)}if(Fa(A)||ba(A))return F!==null?null:f(k,_,A,L,null);ku(k,A)}return null}function T(k,_,A,L,F){if(typeof L=="string"&&L!==""||typeof L=="number")return k=k.get(A)||null,l(_,k,""+L,F);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case mu:return k=k.get(L.key===null?A:L.key)||null,c(_,k,L,F);case ko:return k=k.get(L.key===null?A:L.key)||null,d(_,k,L,F);case Fi:var $=L._init;return T(k,_,A,$(L._payload),F)}if(Fa(L)||ba(L))return k=k.get(A)||null,f(_,k,L,F,null);ku(_,L)}return null}function N(k,_,A,L){for(var F=null,$=null,E=_,y=_=0,w=null;E!==null&&y<A.length;y++){E.index>y?(w=E,E=null):w=E.sibling;var S=g(k,E,A[y],L);if(S===null){E===null&&(E=w);break}t&&E&&S.alternate===null&&e(k,E),_=s(S,_,y),$===null?F=S:$.sibling=S,$=S,E=w}if(y===A.length)return n(k,E),It&&Ds(k,y),F;if(E===null){for(;y<A.length;y++)E=p(k,A[y],L),E!==null&&(_=s(E,_,y),$===null?F=E:$.sibling=E,$=E);return It&&Ds(k,y),F}for(E=r(k,E);y<A.length;y++)w=T(E,k,y,A[y],L),w!==null&&(t&&w.alternate!==null&&E.delete(w.key===null?y:w.key),_=s(w,_,y),$===null?F=w:$.sibling=w,$=w);return t&&E.forEach(function(C){return e(k,C)}),It&&Ds(k,y),F}function D(k,_,A,L){var F=ba(A);if(typeof F!="function")throw Error(Q(150));if(A=F.call(A),A==null)throw Error(Q(151));for(var $=F=null,E=_,y=_=0,w=null,S=A.next();E!==null&&!S.done;y++,S=A.next()){E.index>y?(w=E,E=null):w=E.sibling;var C=g(k,E,S.value,L);if(C===null){E===null&&(E=w);break}t&&E&&C.alternate===null&&e(k,E),_=s(C,_,y),$===null?F=C:$.sibling=C,$=C,E=w}if(S.done)return n(k,E),It&&Ds(k,y),F;if(E===null){for(;!S.done;y++,S=A.next())S=p(k,S.value,L),S!==null&&(_=s(S,_,y),$===null?F=S:$.sibling=S,$=S);return It&&Ds(k,y),F}for(E=r(k,E);!S.done;y++,S=A.next())S=T(E,k,y,S.value,L),S!==null&&(t&&S.alternate!==null&&E.delete(S.key===null?y:S.key),_=s(S,_,y),$===null?F=S:$.sibling=S,$=S);return t&&E.forEach(function(O){return e(k,O)}),It&&Ds(k,y),F}function z(k,_,A,L){if(typeof A=="object"&&A!==null&&A.type===bo&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case mu:e:{for(var F=A.key,$=_;$!==null;){if($.key===F){if(F=A.type,F===bo){if($.tag===7){n(k,$.sibling),_=i($,A.props.children),_.return=k,k=_;break e}}else if($.elementType===F||typeof F=="object"&&F!==null&&F.$$typeof===Fi&&Fy(F)===$.type){n(k,$.sibling),_=i($,A.props),_.ref=Ra(k,$,A),_.return=k,k=_;break e}n(k,$);break}else e(k,$);$=$.sibling}A.type===bo?(_=$s(A.props.children,k.mode,L,A.key),_.return=k,k=_):(L=tc(A.type,A.key,A.props,null,k.mode,L),L.ref=Ra(k,_,A),L.return=k,k=L)}return o(k);case ko:e:{for($=A.key;_!==null;){if(_.key===$)if(_.tag===4&&_.stateNode.containerInfo===A.containerInfo&&_.stateNode.implementation===A.implementation){n(k,_.sibling),_=i(_,A.children||[]),_.return=k,k=_;break e}else{n(k,_);break}else e(k,_);_=_.sibling}_=Ph(A,k.mode,L),_.return=k,k=_}return o(k);case Fi:return $=A._init,z(k,_,$(A._payload),L)}if(Fa(A))return N(k,_,A,L);if(ba(A))return D(k,_,A,L);ku(k,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,_!==null&&_.tag===6?(n(k,_.sibling),_=i(_,A),_.return=k,k=_):(n(k,_),_=Nh(A,k.mode,L),_.return=k,k=_),o(k)):n(k,_)}return z}var Jo=K0(!0),G0=K0(!1),kc=Es(null),bc=null,Oo=null,Jm=null;function Zm(){Jm=Oo=bc=null}function ep(t){var e=kc.current;Tt(kc),t._currentValue=e}function Mf(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function $o(t,e){bc=t,Jm=Oo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(qn=!0),t.firstContext=null)}function Ar(t){var e=t._currentValue;if(Jm!==t)if(t={context:t,memoizedValue:e,next:null},Oo===null){if(bc===null)throw Error(Q(308));Oo=t,bc.dependencies={lanes:0,firstContext:t}}else Oo=Oo.next=t;return e}var Vs=null;function tp(t){Vs===null?Vs=[t]:Vs.push(t)}function Q0(t,e,n,r){var i=e.interleaved;return i===null?(n.next=n,tp(e)):(n.next=i.next,i.next=n),e.interleaved=n,ki(t,r)}function ki(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ui=!1;function np(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function X0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ts(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,We&2){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,ki(t,n)}return i=r.interleaved,i===null?(e.next=e,tp(r)):(e.next=i.next,i.next=e),r.interleaved=e,ki(t,n)}function Qu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,Bm(t,n)}}function Uy(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=e:s=s.next=e}else i=s=e;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Ac(t,e,n,r){var i=t.updateQueue;Ui=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var c=l,d=c.next;c.next=null,o===null?s=d:o.next=d,o=c;var f=t.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==o&&(l===null?f.firstBaseUpdate=d:l.next=d,f.lastBaseUpdate=c))}if(s!==null){var p=i.baseState;o=0,f=d=c=null,l=s;do{var g=l.lane,T=l.eventTime;if((r&g)===g){f!==null&&(f=f.next={eventTime:T,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var N=t,D=l;switch(g=e,T=n,D.tag){case 1:if(N=D.payload,typeof N=="function"){p=N.call(T,p,g);break e}p=N;break e;case 3:N.flags=N.flags&-65537|128;case 0:if(N=D.payload,g=typeof N=="function"?N.call(T,p,g):N,g==null)break e;p=Ct({},p,g);break e;case 2:Ui=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,g=i.effects,g===null?i.effects=[l]:g.push(l))}else T={eventTime:T,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(d=f=T,c=p):f=f.next=T,o|=g;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;g=l,l=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(f===null&&(c=p),i.baseState=c,i.firstBaseUpdate=d,i.lastBaseUpdate=f,e=i.shared.interleaved,e!==null){i=e;do o|=i.lane,i=i.next;while(i!==e)}else s===null&&(i.shared.lanes=0);Qs|=o,t.lanes=o,t.memoizedState=p}}function By(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(Q(191,i));i.call(r)}}}var ql={},Jr=Es(ql),Sl=Es(ql),Il=Es(ql);function zs(t){if(t===ql)throw Error(Q(174));return t}function rp(t,e){switch(pt(Il,e),pt(Sl,t),pt(Jr,ql),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:pf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=pf(e,t)}Tt(Jr),pt(Jr,e)}function Zo(){Tt(Jr),Tt(Sl),Tt(Il)}function Y0(t){zs(Il.current);var e=zs(Jr.current),n=pf(e,t.type);e!==n&&(pt(Sl,t),pt(Jr,n))}function ip(t){Sl.current===t&&(Tt(Jr),Tt(Sl))}var bt=Es(0);function Cc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Sh=[];function sp(){for(var t=0;t<Sh.length;t++)Sh[t]._workInProgressVersionPrimary=null;Sh.length=0}var Xu=Ri.ReactCurrentDispatcher,Ih=Ri.ReactCurrentBatchConfig,Gs=0,At=null,tn=null,an=null,Nc=!1,el=!1,kl=0,gb=0;function bn(){throw Error(Q(321))}function op(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ur(t[n],e[n]))return!1;return!0}function ap(t,e,n,r,i,s){if(Gs=s,At=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xu.current=t===null||t.memoizedState===null?Eb:wb,t=n(r,i),el){s=0;do{if(el=!1,kl=0,25<=s)throw Error(Q(301));s+=1,an=tn=null,e.updateQueue=null,Xu.current=Tb,t=n(r,i)}while(el)}if(Xu.current=Pc,e=tn!==null&&tn.next!==null,Gs=0,an=tn=At=null,Nc=!1,e)throw Error(Q(300));return t}function lp(){var t=kl!==0;return kl=0,t}function Kr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?At.memoizedState=an=t:an=an.next=t,an}function Cr(){if(tn===null){var t=At.alternate;t=t!==null?t.memoizedState:null}else t=tn.next;var e=an===null?At.memoizedState:an.next;if(e!==null)an=e,tn=t;else{if(t===null)throw Error(Q(310));tn=t,t={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},an===null?At.memoizedState=an=t:an=an.next=t}return an}function bl(t,e){return typeof e=="function"?e(t):e}function kh(t){var e=Cr(),n=e.queue;if(n===null)throw Error(Q(311));n.lastRenderedReducer=t;var r=tn,i=r.baseQueue,s=n.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}r.baseQueue=i=s,n.pending=null}if(i!==null){s=i.next,r=r.baseState;var l=o=null,c=null,d=s;do{var f=d.lane;if((Gs&f)===f)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var p={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(l=c=p,o=r):c=c.next=p,At.lanes|=f,Qs|=f}d=d.next}while(d!==null&&d!==s);c===null?o=r:c.next=l,Ur(r,e.memoizedState)||(qn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=c,n.lastRenderedState=r}if(t=n.interleaved,t!==null){i=t;do s=i.lane,At.lanes|=s,Qs|=s,i=i.next;while(i!==t)}else i===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function bh(t){var e=Cr(),n=e.queue;if(n===null)throw Error(Q(311));n.lastRenderedReducer=t;var r=n.dispatch,i=n.pending,s=e.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=t(s,o.action),o=o.next;while(o!==i);Ur(s,e.memoizedState)||(qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,r]}function J0(){}function Z0(t,e){var n=At,r=Cr(),i=e(),s=!Ur(r.memoizedState,i);if(s&&(r.memoizedState=i,qn=!0),r=r.queue,up(nw.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||an!==null&&an.memoizedState.tag&1){if(n.flags|=2048,Al(9,tw.bind(null,n,r,i,e),void 0,null),ln===null)throw Error(Q(349));Gs&30||ew(n,e,i)}return i}function ew(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=At.updateQueue,e===null?(e={lastEffect:null,stores:null},At.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function tw(t,e,n,r){e.value=n,e.getSnapshot=r,rw(e)&&iw(t)}function nw(t,e,n){return n(function(){rw(e)&&iw(t)})}function rw(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ur(t,n)}catch{return!0}}function iw(t){var e=ki(t,1);e!==null&&zr(e,t,1,-1)}function $y(t){var e=Kr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bl,lastRenderedState:t},e.queue=t,t=t.dispatch=_b.bind(null,At,t),[e.memoizedState,t]}function Al(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=At.updateQueue,e===null?(e={lastEffect:null,stores:null},At.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function sw(){return Cr().memoizedState}function Yu(t,e,n,r){var i=Kr();At.flags|=t,i.memoizedState=Al(1|e,n,void 0,r===void 0?null:r)}function cd(t,e,n,r){var i=Cr();r=r===void 0?null:r;var s=void 0;if(tn!==null){var o=tn.memoizedState;if(s=o.destroy,r!==null&&op(r,o.deps)){i.memoizedState=Al(e,n,s,r);return}}At.flags|=t,i.memoizedState=Al(1|e,n,s,r)}function jy(t,e){return Yu(8390656,8,t,e)}function up(t,e){return cd(2048,8,t,e)}function ow(t,e){return cd(4,2,t,e)}function aw(t,e){return cd(4,4,t,e)}function lw(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function uw(t,e,n){return n=n!=null?n.concat([t]):null,cd(4,4,lw.bind(null,e,t),n)}function cp(){}function cw(t,e){var n=Cr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&op(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function dw(t,e){var n=Cr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&op(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function hw(t,e,n){return Gs&21?(Ur(n,e)||(n=y0(),At.lanes|=n,Qs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,qn=!0),t.memoizedState=n)}function yb(t,e){var n=st;st=n!==0&&4>n?n:4,t(!0);var r=Ih.transition;Ih.transition={};try{t(!1),e()}finally{st=n,Ih.transition=r}}function fw(){return Cr().memoizedState}function vb(t,e,n){var r=rs(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},mw(t))pw(e,n);else if(n=Q0(t,e,n,r),n!==null){var i=Vn();zr(n,t,r,i),gw(n,e,r)}}function _b(t,e,n){var r=rs(t),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(mw(t))pw(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,l=s(o,n);if(i.hasEagerState=!0,i.eagerState=l,Ur(l,o)){var c=e.interleaved;c===null?(i.next=i,tp(e)):(i.next=c.next,c.next=i),e.interleaved=i;return}}catch{}finally{}n=Q0(t,e,i,r),n!==null&&(i=Vn(),zr(n,t,r,i),gw(n,e,r))}}function mw(t){var e=t.alternate;return t===At||e!==null&&e===At}function pw(t,e){el=Nc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function gw(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,Bm(t,n)}}var Pc={readContext:Ar,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},Eb={readContext:Ar,useCallback:function(t,e){return Kr().memoizedState=[t,e===void 0?null:e],t},useContext:Ar,useEffect:jy,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Yu(4194308,4,lw.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Yu(4194308,4,t,e)},useInsertionEffect:function(t,e){return Yu(4,2,t,e)},useMemo:function(t,e){var n=Kr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Kr();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=vb.bind(null,At,t),[r.memoizedState,t]},useRef:function(t){var e=Kr();return t={current:t},e.memoizedState=t},useState:$y,useDebugValue:cp,useDeferredValue:function(t){return Kr().memoizedState=t},useTransition:function(){var t=$y(!1),e=t[0];return t=yb.bind(null,t[1]),Kr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=At,i=Kr();if(It){if(n===void 0)throw Error(Q(407));n=n()}else{if(n=e(),ln===null)throw Error(Q(349));Gs&30||ew(r,e,n)}i.memoizedState=n;var s={value:n,getSnapshot:e};return i.queue=s,jy(nw.bind(null,r,s,t),[t]),r.flags|=2048,Al(9,tw.bind(null,r,s,n,e),void 0,null),n},useId:function(){var t=Kr(),e=ln.identifierPrefix;if(It){var n=vi,r=yi;n=(r&~(1<<32-Vr(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=kl++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=gb++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},wb={readContext:Ar,useCallback:cw,useContext:Ar,useEffect:up,useImperativeHandle:uw,useInsertionEffect:ow,useLayoutEffect:aw,useMemo:dw,useReducer:kh,useRef:sw,useState:function(){return kh(bl)},useDebugValue:cp,useDeferredValue:function(t){var e=Cr();return hw(e,tn.memoizedState,t)},useTransition:function(){var t=kh(bl)[0],e=Cr().memoizedState;return[t,e]},useMutableSource:J0,useSyncExternalStore:Z0,useId:fw,unstable_isNewReconciler:!1},Tb={readContext:Ar,useCallback:cw,useContext:Ar,useEffect:up,useImperativeHandle:uw,useInsertionEffect:ow,useLayoutEffect:aw,useMemo:dw,useReducer:bh,useRef:sw,useState:function(){return bh(bl)},useDebugValue:cp,useDeferredValue:function(t){var e=Cr();return tn===null?e.memoizedState=t:hw(e,tn.memoizedState,t)},useTransition:function(){var t=bh(bl)[0],e=Cr().memoizedState;return[t,e]},useMutableSource:J0,useSyncExternalStore:Z0,useId:fw,unstable_isNewReconciler:!1};function Dr(t,e){if(t&&t.defaultProps){e=Ct({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Lf(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:Ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var dd={isMounted:function(t){return(t=t._reactInternals)?oo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=Vn(),i=rs(t),s=wi(r,i);s.payload=e,n!=null&&(s.callback=n),e=ts(t,s,i),e!==null&&(zr(e,t,i,r),Qu(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=Vn(),i=rs(t),s=wi(r,i);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=ts(t,s,i),e!==null&&(zr(e,t,i,r),Qu(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vn(),r=rs(t),i=wi(n,r);i.tag=2,e!=null&&(i.callback=e),e=ts(t,i,r),e!==null&&(zr(e,t,r,n),Qu(e,t,r))}};function Hy(t,e,n,r,i,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,s,o):e.prototype&&e.prototype.isPureReactComponent?!_l(n,r)||!_l(i,s):!0}function yw(t,e,n){var r=!1,i=cs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ar(s):(i=Qn(e)?qs:Dn.current,r=e.contextTypes,s=(r=r!=null)?Xo(t,i):cs),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=dd,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=s),e}function Wy(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&dd.enqueueReplaceState(e,e.state,null)}function Vf(t,e,n,r){var i=t.stateNode;i.props=n,i.state=t.memoizedState,i.refs={},np(t);var s=e.contextType;typeof s=="object"&&s!==null?i.context=Ar(s):(s=Qn(e)?qs:Dn.current,i.context=Xo(t,s)),i.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Lf(t,e,s,n),i.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&dd.enqueueReplaceState(i,i.state,null),Ac(t,n,i,r),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308)}function ea(t,e){try{var n="",r=e;do n+=XI(r),r=r.return;while(r);var i=n}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:i,digest:null}}function Ah(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function zf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Sb=typeof WeakMap=="function"?WeakMap:Map;function vw(t,e,n){n=wi(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){xc||(xc=!0,Gf=r),zf(t,e)},n}function _w(t,e,n){n=wi(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;n.payload=function(){return r(i)},n.callback=function(){zf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){zf(t,e),typeof r!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function qy(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new Sb;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(n)||(i.add(n),t=Vb.bind(null,t,e,n),e.then(t,t))}function Ky(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Gy(t,e,n,r,i){return t.mode&1?(t.flags|=65536,t.lanes=i,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=wi(-1,1),e.tag=2,ts(n,e,1))),n.lanes|=1),t)}var Ib=Ri.ReactCurrentOwner,qn=!1;function Ln(t,e,n,r){e.child=t===null?G0(e,null,n,r):Jo(e,t.child,n,r)}function Qy(t,e,n,r,i){n=n.render;var s=e.ref;return $o(e,i),r=ap(t,e,n,r,s,i),n=lp(),t!==null&&!qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,bi(t,e,i)):(It&&n&&Qm(e),e.flags|=1,Ln(t,e,r,i),e.child)}function Xy(t,e,n,r,i){if(t===null){var s=n.type;return typeof s=="function"&&!vp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Ew(t,e,s,r,i)):(t=tc(n.type,null,r,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:_l,n(o,r)&&t.ref===e.ref)return bi(t,e,i)}return e.flags|=1,t=is(s,r),t.ref=e.ref,t.return=e,e.child=t}function Ew(t,e,n,r,i){if(t!==null){var s=t.memoizedProps;if(_l(s,r)&&t.ref===e.ref)if(qn=!1,e.pendingProps=r=s,(t.lanes&i)!==0)t.flags&131072&&(qn=!0);else return e.lanes=t.lanes,bi(t,e,i)}return Ff(t,e,n,r,i)}function ww(t,e,n){var r=e.pendingProps,i=r.children,s=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},pt(Lo,sr),sr|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,pt(Lo,sr),sr|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,pt(Lo,sr),sr|=r}else s!==null?(r=s.baseLanes|n,e.memoizedState=null):r=n,pt(Lo,sr),sr|=r;return Ln(t,e,i,n),e.child}function Tw(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ff(t,e,n,r,i){var s=Qn(n)?qs:Dn.current;return s=Xo(e,s),$o(e,i),n=ap(t,e,n,r,s,i),r=lp(),t!==null&&!qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,bi(t,e,i)):(It&&r&&Qm(e),e.flags|=1,Ln(t,e,n,i),e.child)}function Yy(t,e,n,r,i){if(Qn(n)){var s=!0;Tc(e)}else s=!1;if($o(e,i),e.stateNode===null)Ju(t,e),yw(e,n,r),Vf(e,n,r,i),r=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var c=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Ar(d):(d=Qn(n)?qs:Dn.current,d=Xo(e,d));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||c!==d)&&Wy(e,o,r,d),Ui=!1;var g=e.memoizedState;o.state=g,Ac(e,r,o,i),c=e.memoizedState,l!==r||g!==c||Gn.current||Ui?(typeof f=="function"&&(Lf(e,n,f,r),c=e.memoizedState),(l=Ui||Hy(e,n,l,r,g,c,d))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),o.props=r,o.state=c,o.context=d,r=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,X0(t,e),l=e.memoizedProps,d=e.type===e.elementType?l:Dr(e.type,l),o.props=d,p=e.pendingProps,g=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Ar(c):(c=Qn(n)?qs:Dn.current,c=Xo(e,c));var T=n.getDerivedStateFromProps;(f=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==p||g!==c)&&Wy(e,o,r,c),Ui=!1,g=e.memoizedState,o.state=g,Ac(e,r,o,i);var N=e.memoizedState;l!==p||g!==N||Gn.current||Ui?(typeof T=="function"&&(Lf(e,n,T,r),N=e.memoizedState),(d=Ui||Hy(e,n,d,r,g,N,c)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,N,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,N,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=N),o.props=r,o.state=N,o.context=c,r=d):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),r=!1)}return Uf(t,e,n,r,s,i)}function Uf(t,e,n,r,i,s){Tw(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return i&&Ly(e,n,!1),bi(t,e,s);r=e.stateNode,Ib.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Jo(e,t.child,null,s),e.child=Jo(e,null,l,s)):Ln(t,e,l,s),e.memoizedState=r.state,i&&Ly(e,n,!0),e.child}function Sw(t){var e=t.stateNode;e.pendingContext?My(t,e.pendingContext,e.pendingContext!==e.context):e.context&&My(t,e.context,!1),rp(t,e.containerInfo)}function Jy(t,e,n,r,i){return Yo(),Ym(i),e.flags|=256,Ln(t,e,n,r),e.child}var Bf={dehydrated:null,treeContext:null,retryLane:0};function $f(t){return{baseLanes:t,cachePool:null,transitions:null}}function Iw(t,e,n){var r=e.pendingProps,i=bt.current,s=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(i&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(i|=1),pt(bt,i&1),t===null)return Of(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,s?(r=e.mode,s=e.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=md(o,r,0,null),t=$s(t,r,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=$f(n),e.memoizedState=Bf,t):dp(e,o));if(i=t.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return kb(t,e,o,r,l,i,n);if(s){s=r.fallback,o=e.mode,i=t.child,l=i.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=is(i,c),r.subtreeFlags=i.subtreeFlags&14680064),l!==null?s=is(l,s):(s=$s(s,o,n,null),s.flags|=2),s.return=e,r.return=e,r.sibling=s,e.child=r,r=s,s=e.child,o=t.child.memoizedState,o=o===null?$f(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Bf,r}return s=t.child,t=s.sibling,r=is(s,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function dp(t,e){return e=md({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function bu(t,e,n,r){return r!==null&&Ym(r),Jo(e,t.child,null,n),t=dp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function kb(t,e,n,r,i,s,o){if(n)return e.flags&256?(e.flags&=-257,r=Ah(Error(Q(422))),bu(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=r.fallback,i=e.mode,r=md({mode:"visible",children:r.children},i,0,null),s=$s(s,i,o,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,e.mode&1&&Jo(e,t.child,null,o),e.child.memoizedState=$f(o),e.memoizedState=Bf,s);if(!(e.mode&1))return bu(t,e,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var l=r.dgst;return r=l,s=Error(Q(419)),r=Ah(s,r,void 0),bu(t,e,o,r)}if(l=(o&t.childLanes)!==0,qn||l){if(r=ln,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,ki(t,i),zr(r,t,i,-1))}return yp(),r=Ah(Error(Q(421))),bu(t,e,o,r)}return i.data==="$?"?(e.flags|=128,e.child=t.child,e=zb.bind(null,t),i._reactRetry=e,null):(t=s.treeContext,ar=es(i.nextSibling),cr=e,It=!0,Mr=null,t!==null&&(Er[wr++]=yi,Er[wr++]=vi,Er[wr++]=Ks,yi=t.id,vi=t.overflow,Ks=e),e=dp(e,r.children),e.flags|=4096,e)}function Zy(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Mf(t.return,e,n)}function Ch(t,e,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=i)}function kw(t,e,n){var r=e.pendingProps,i=r.revealOrder,s=r.tail;if(Ln(t,e,r.children,n),r=bt.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Zy(t,n,e);else if(t.tag===19)Zy(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(pt(bt,r),!(e.mode&1))e.memoizedState=null;else switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&Cc(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),Ch(e,!1,i,n,s);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Cc(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}Ch(e,!0,n,null,s);break;case"together":Ch(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ju(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function bi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Qs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Q(153));if(e.child!==null){for(t=e.child,n=is(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=is(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function bb(t,e,n){switch(e.tag){case 3:Sw(e),Yo();break;case 5:Y0(e);break;case 1:Qn(e.type)&&Tc(e);break;case 4:rp(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;pt(kc,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(pt(bt,bt.current&1),e.flags|=128,null):n&e.child.childLanes?Iw(t,e,n):(pt(bt,bt.current&1),t=bi(t,e,n),t!==null?t.sibling:null);pt(bt,bt.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return kw(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),pt(bt,bt.current),r)break;return null;case 22:case 23:return e.lanes=0,ww(t,e,n)}return bi(t,e,n)}var bw,jf,Aw,Cw;bw=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};jf=function(){};Aw=function(t,e,n,r){var i=t.memoizedProps;if(i!==r){t=e.stateNode,zs(Jr.current);var s=null;switch(n){case"input":i=df(t,i),r=df(t,r),s=[];break;case"select":i=Ct({},i,{value:void 0}),r=Ct({},r,{value:void 0}),s=[];break;case"textarea":i=mf(t,i),r=mf(t,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Ec)}gf(n,r);var o;n=null;for(d in i)if(!r.hasOwnProperty(d)&&i.hasOwnProperty(d)&&i[d]!=null)if(d==="style"){var l=i[d];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(hl.hasOwnProperty(d)?s||(s=[]):(s=s||[]).push(d,null));for(d in r){var c=r[d];if(l=i!=null?i[d]:void 0,r.hasOwnProperty(d)&&c!==l&&(c!=null||l!=null))if(d==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(s||(s=[]),s.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(hl.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&Et("scroll",t),s||l===c||(s=[])):(s=s||[]).push(d,c))}n&&(s=s||[]).push("style",n);var d=s;(e.updateQueue=d)&&(e.flags|=4)}};Cw=function(t,e,n,r){n!==r&&(e.flags|=4)};function xa(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function An(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function Ab(t,e,n){var r=e.pendingProps;switch(Xm(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(e),null;case 1:return Qn(e.type)&&wc(),An(e),null;case 3:return r=e.stateNode,Zo(),Tt(Gn),Tt(Dn),sp(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Iu(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Mr!==null&&(Yf(Mr),Mr=null))),jf(t,e),An(e),null;case 5:ip(e);var i=zs(Il.current);if(n=e.type,t!==null&&e.stateNode!=null)Aw(t,e,n,r,i),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(Q(166));return An(e),null}if(t=zs(Jr.current),Iu(e)){r=e.stateNode,n=e.type;var s=e.memoizedProps;switch(r[Qr]=e,r[Tl]=s,t=(e.mode&1)!==0,n){case"dialog":Et("cancel",r),Et("close",r);break;case"iframe":case"object":case"embed":Et("load",r);break;case"video":case"audio":for(i=0;i<Ba.length;i++)Et(Ba[i],r);break;case"source":Et("error",r);break;case"img":case"image":case"link":Et("error",r),Et("load",r);break;case"details":Et("toggle",r);break;case"input":ly(r,s),Et("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},Et("invalid",r);break;case"textarea":cy(r,s),Et("invalid",r)}gf(n,s),i=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?r.textContent!==l&&(s.suppressHydrationWarning!==!0&&Su(r.textContent,l,t),i=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&Su(r.textContent,l,t),i=["children",""+l]):hl.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&Et("scroll",r)}switch(n){case"input":pu(r),uy(r,s,!0);break;case"textarea":pu(r),dy(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=Ec)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=n0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Qr]=e,t[Tl]=r,bw(t,e,!1,!1),e.stateNode=t;e:{switch(o=yf(n,r),n){case"dialog":Et("cancel",t),Et("close",t),i=r;break;case"iframe":case"object":case"embed":Et("load",t),i=r;break;case"video":case"audio":for(i=0;i<Ba.length;i++)Et(Ba[i],t);i=r;break;case"source":Et("error",t),i=r;break;case"img":case"image":case"link":Et("error",t),Et("load",t),i=r;break;case"details":Et("toggle",t),i=r;break;case"input":ly(t,r),i=df(t,r),Et("invalid",t);break;case"option":i=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},i=Ct({},r,{value:void 0}),Et("invalid",t);break;case"textarea":cy(t,r),i=mf(t,r),Et("invalid",t);break;default:i=r}gf(n,i),l=i;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?s0(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&r0(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&fl(t,c):typeof c=="number"&&fl(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(hl.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Et("scroll",t):c!=null&&Mm(t,s,c,o))}switch(n){case"input":pu(t),uy(t,r,!1);break;case"textarea":pu(t),dy(t);break;case"option":r.value!=null&&t.setAttribute("value",""+us(r.value));break;case"select":t.multiple=!!r.multiple,s=r.value,s!=null?zo(t,!!r.multiple,s,!1):r.defaultValue!=null&&zo(t,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(t.onclick=Ec)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return An(e),null;case 6:if(t&&e.stateNode!=null)Cw(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(Q(166));if(n=zs(Il.current),zs(Jr.current),Iu(e)){if(r=e.stateNode,n=e.memoizedProps,r[Qr]=e,(s=r.nodeValue!==n)&&(t=cr,t!==null))switch(t.tag){case 3:Su(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Su(r.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Qr]=e,e.stateNode=r}return An(e),null;case 13:if(Tt(bt),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&ar!==null&&e.mode&1&&!(e.flags&128))q0(),Yo(),e.flags|=98560,s=!1;else if(s=Iu(e),r!==null&&r.dehydrated!==null){if(t===null){if(!s)throw Error(Q(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Q(317));s[Qr]=e}else Yo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;An(e),s=!1}else Mr!==null&&(Yf(Mr),Mr=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||bt.current&1?nn===0&&(nn=3):yp())),e.updateQueue!==null&&(e.flags|=4),An(e),null);case 4:return Zo(),jf(t,e),t===null&&El(e.stateNode.containerInfo),An(e),null;case 10:return ep(e.type._context),An(e),null;case 17:return Qn(e.type)&&wc(),An(e),null;case 19:if(Tt(bt),s=e.memoizedState,s===null)return An(e),null;if(r=(e.flags&128)!==0,o=s.rendering,o===null)if(r)xa(s,!1);else{if(nn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Cc(t),o!==null){for(e.flags|=128,xa(s,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)s=n,t=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return pt(bt,bt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Bt()>ta&&(e.flags|=128,r=!0,xa(s,!1),e.lanes=4194304)}else{if(!r)if(t=Cc(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),xa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!It)return An(e),null}else 2*Bt()-s.renderingStartTime>ta&&n!==1073741824&&(e.flags|=128,r=!0,xa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,n=bt.current,pt(bt,r?n&1|2:n&1),e):(An(e),null);case 22:case 23:return gp(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?sr&1073741824&&(An(e),e.subtreeFlags&6&&(e.flags|=8192)):An(e),null;case 24:return null;case 25:return null}throw Error(Q(156,e.tag))}function Cb(t,e){switch(Xm(e),e.tag){case 1:return Qn(e.type)&&wc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Zo(),Tt(Gn),Tt(Dn),sp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ip(e),null;case 13:if(Tt(bt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Q(340));Yo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Tt(bt),null;case 4:return Zo(),null;case 10:return ep(e.type._context),null;case 22:case 23:return gp(),null;case 24:return null;default:return null}}var Au=!1,Pn=!1,Nb=typeof WeakSet=="function"?WeakSet:Set,ue=null;function Mo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Dt(t,e,r)}else n.current=null}function Hf(t,e,n){try{n()}catch(r){Dt(t,e,r)}}var ev=!1;function Pb(t,e){if(Af=yc,t=D0(),Gm(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,d=0,f=0,p=t,g=null;t:for(;;){for(var T;p!==n||i!==0&&p.nodeType!==3||(l=o+i),p!==s||r!==0&&p.nodeType!==3||(c=o+r),p.nodeType===3&&(o+=p.nodeValue.length),(T=p.firstChild)!==null;)g=p,p=T;for(;;){if(p===t)break t;if(g===n&&++d===i&&(l=o),g===s&&++f===r&&(c=o),(T=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=T}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Cf={focusedElem:t,selectionRange:n},yc=!1,ue=e;ue!==null;)if(e=ue,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ue=t;else for(;ue!==null;){e=ue;try{var N=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(N!==null){var D=N.memoizedProps,z=N.memoizedState,k=e.stateNode,_=k.getSnapshotBeforeUpdate(e.elementType===e.type?D:Dr(e.type,D),z);k.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var A=e.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Q(163))}}catch(L){Dt(e,e.return,L)}if(t=e.sibling,t!==null){t.return=e.return,ue=t;break}ue=e.return}return N=ev,ev=!1,N}function tl(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&t)===t){var s=i.destroy;i.destroy=void 0,s!==void 0&&Hf(e,n,s)}i=i.next}while(i!==r)}}function hd(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Wf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Nw(t){var e=t.alternate;e!==null&&(t.alternate=null,Nw(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Qr],delete e[Tl],delete e[Rf],delete e[hb],delete e[fb])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Pw(t){return t.tag===5||t.tag===3||t.tag===4}function tv(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Pw(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qf(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ec));else if(r!==4&&(t=t.child,t!==null))for(qf(t,e,n),t=t.sibling;t!==null;)qf(t,e,n),t=t.sibling}function Kf(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(Kf(t,e,n),t=t.sibling;t!==null;)Kf(t,e,n),t=t.sibling}var pn=null,Or=!1;function Li(t,e,n){for(n=n.child;n!==null;)Rw(t,e,n),n=n.sibling}function Rw(t,e,n){if(Yr&&typeof Yr.onCommitFiberUnmount=="function")try{Yr.onCommitFiberUnmount(id,n)}catch{}switch(n.tag){case 5:Pn||Mo(n,e);case 6:var r=pn,i=Or;pn=null,Li(t,e,n),pn=r,Or=i,pn!==null&&(Or?(t=pn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):pn.removeChild(n.stateNode));break;case 18:pn!==null&&(Or?(t=pn,n=n.stateNode,t.nodeType===8?wh(t.parentNode,n):t.nodeType===1&&wh(t,n),yl(t)):wh(pn,n.stateNode));break;case 4:r=pn,i=Or,pn=n.stateNode.containerInfo,Or=!0,Li(t,e,n),pn=r,Or=i;break;case 0:case 11:case 14:case 15:if(!Pn&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Hf(n,e,o),i=i.next}while(i!==r)}Li(t,e,n);break;case 1:if(!Pn&&(Mo(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){Dt(n,e,l)}Li(t,e,n);break;case 21:Li(t,e,n);break;case 22:n.mode&1?(Pn=(r=Pn)||n.memoizedState!==null,Li(t,e,n),Pn=r):Li(t,e,n);break;default:Li(t,e,n)}}function nv(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Nb),e.forEach(function(r){var i=Fb.bind(null,t,r);n.has(r)||(n.add(r),r.then(i,i))})}}function xr(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:pn=l.stateNode,Or=!1;break e;case 3:pn=l.stateNode.containerInfo,Or=!0;break e;case 4:pn=l.stateNode.containerInfo,Or=!0;break e}l=l.return}if(pn===null)throw Error(Q(160));Rw(s,o,i),pn=null,Or=!1;var c=i.alternate;c!==null&&(c.return=null),i.return=null}catch(d){Dt(i,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)xw(e,t),e=e.sibling}function xw(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(xr(e,t),qr(t),r&4){try{tl(3,t,t.return),hd(3,t)}catch(D){Dt(t,t.return,D)}try{tl(5,t,t.return)}catch(D){Dt(t,t.return,D)}}break;case 1:xr(e,t),qr(t),r&512&&n!==null&&Mo(n,n.return);break;case 5:if(xr(e,t),qr(t),r&512&&n!==null&&Mo(n,n.return),t.flags&32){var i=t.stateNode;try{fl(i,"")}catch(D){Dt(t,t.return,D)}}if(r&4&&(i=t.stateNode,i!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&e0(i,s),yf(l,o);var d=yf(l,s);for(o=0;o<c.length;o+=2){var f=c[o],p=c[o+1];f==="style"?s0(i,p):f==="dangerouslySetInnerHTML"?r0(i,p):f==="children"?fl(i,p):Mm(i,f,p,d)}switch(l){case"input":hf(i,s);break;case"textarea":t0(i,s);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var T=s.value;T!=null?zo(i,!!s.multiple,T,!1):g!==!!s.multiple&&(s.defaultValue!=null?zo(i,!!s.multiple,s.defaultValue,!0):zo(i,!!s.multiple,s.multiple?[]:"",!1))}i[Tl]=s}catch(D){Dt(t,t.return,D)}}break;case 6:if(xr(e,t),qr(t),r&4){if(t.stateNode===null)throw Error(Q(162));i=t.stateNode,s=t.memoizedProps;try{i.nodeValue=s}catch(D){Dt(t,t.return,D)}}break;case 3:if(xr(e,t),qr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{yl(e.containerInfo)}catch(D){Dt(t,t.return,D)}break;case 4:xr(e,t),qr(t);break;case 13:xr(e,t),qr(t),i=t.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(mp=Bt())),r&4&&nv(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Pn=(d=Pn)||f,xr(e,t),Pn=d):xr(e,t),qr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!f&&t.mode&1)for(ue=t,f=t.child;f!==null;){for(p=ue=f;ue!==null;){switch(g=ue,T=g.child,g.tag){case 0:case 11:case 14:case 15:tl(4,g,g.return);break;case 1:Mo(g,g.return);var N=g.stateNode;if(typeof N.componentWillUnmount=="function"){r=g,n=g.return;try{e=r,N.props=e.memoizedProps,N.state=e.memoizedState,N.componentWillUnmount()}catch(D){Dt(r,n,D)}}break;case 5:Mo(g,g.return);break;case 22:if(g.memoizedState!==null){iv(p);continue}}T!==null?(T.return=g,ue=T):iv(p)}f=f.sibling}e:for(f=null,p=t;;){if(p.tag===5){if(f===null){f=p;try{i=p.stateNode,d?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=p.stateNode,c=p.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=i0("display",o))}catch(D){Dt(t,t.return,D)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=d?"":p.memoizedProps}catch(D){Dt(t,t.return,D)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:xr(e,t),qr(t),r&4&&nv(t);break;case 21:break;default:xr(e,t),qr(t)}}function qr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Pw(n)){var r=n;break e}n=n.return}throw Error(Q(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(fl(i,""),r.flags&=-33);var s=tv(t);Kf(t,s,i);break;case 3:case 4:var o=r.stateNode.containerInfo,l=tv(t);qf(t,l,o);break;default:throw Error(Q(161))}}catch(c){Dt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Rb(t,e,n){ue=t,Dw(t)}function Dw(t,e,n){for(var r=(t.mode&1)!==0;ue!==null;){var i=ue,s=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Au;if(!o){var l=i.alternate,c=l!==null&&l.memoizedState!==null||Pn;l=Au;var d=Pn;if(Au=o,(Pn=c)&&!d)for(ue=i;ue!==null;)o=ue,c=o.child,o.tag===22&&o.memoizedState!==null?sv(i):c!==null?(c.return=o,ue=c):sv(i);for(;s!==null;)ue=s,Dw(s),s=s.sibling;ue=i,Au=l,Pn=d}rv(t)}else i.subtreeFlags&8772&&s!==null?(s.return=i,ue=s):rv(t)}}function rv(t){for(;ue!==null;){var e=ue;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Pn||hd(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Pn)if(n===null)r.componentDidMount();else{var i=e.elementType===e.type?n.memoizedProps:Dr(e.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&By(e,s,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}By(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&yl(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Q(163))}Pn||e.flags&512&&Wf(e)}catch(g){Dt(e,e.return,g)}}if(e===t){ue=null;break}if(n=e.sibling,n!==null){n.return=e.return,ue=n;break}ue=e.return}}function iv(t){for(;ue!==null;){var e=ue;if(e===t){ue=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ue=n;break}ue=e.return}}function sv(t){for(;ue!==null;){var e=ue;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{hd(4,e)}catch(c){Dt(e,n,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(c){Dt(e,i,c)}}var s=e.return;try{Wf(e)}catch(c){Dt(e,s,c)}break;case 5:var o=e.return;try{Wf(e)}catch(c){Dt(e,o,c)}}}catch(c){Dt(e,e.return,c)}if(e===t){ue=null;break}var l=e.sibling;if(l!==null){l.return=e.return,ue=l;break}ue=e.return}}var xb=Math.ceil,Rc=Ri.ReactCurrentDispatcher,hp=Ri.ReactCurrentOwner,Ir=Ri.ReactCurrentBatchConfig,We=0,ln=null,qt=null,vn=0,sr=0,Lo=Es(0),nn=0,Cl=null,Qs=0,fd=0,fp=0,nl=null,Hn=null,mp=0,ta=1/0,mi=null,xc=!1,Gf=null,ns=null,Cu=!1,Qi=null,Dc=0,rl=0,Qf=null,Zu=-1,ec=0;function Vn(){return We&6?Bt():Zu!==-1?Zu:Zu=Bt()}function rs(t){return t.mode&1?We&2&&vn!==0?vn&-vn:pb.transition!==null?(ec===0&&(ec=y0()),ec):(t=st,t!==0||(t=window.event,t=t===void 0?16:I0(t.type)),t):1}function zr(t,e,n,r){if(50<rl)throw rl=0,Qf=null,Error(Q(185));jl(t,n,r),(!(We&2)||t!==ln)&&(t===ln&&(!(We&2)&&(fd|=n),nn===4&&$i(t,vn)),Xn(t,r),n===1&&We===0&&!(e.mode&1)&&(ta=Bt()+500,ud&&ws()))}function Xn(t,e){var n=t.callbackNode;pk(t,e);var r=gc(t,t===ln?vn:0);if(r===0)n!==null&&my(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&my(n),e===1)t.tag===0?mb(ov.bind(null,t)):j0(ov.bind(null,t)),cb(function(){!(We&6)&&ws()}),n=null;else{switch(v0(r)){case 1:n=Um;break;case 4:n=p0;break;case 16:n=pc;break;case 536870912:n=g0;break;default:n=pc}n=Bw(n,Ow.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Ow(t,e){if(Zu=-1,ec=0,We&6)throw Error(Q(327));var n=t.callbackNode;if(jo()&&t.callbackNode!==n)return null;var r=gc(t,t===ln?vn:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Oc(t,r);else{e=r;var i=We;We|=2;var s=Lw();(ln!==t||vn!==e)&&(mi=null,ta=Bt()+500,Bs(t,e));do try{Mb();break}catch(l){Mw(t,l)}while(!0);Zm(),Rc.current=s,We=i,qt!==null?e=0:(ln=null,vn=0,e=nn)}if(e!==0){if(e===2&&(i=Tf(t),i!==0&&(r=i,e=Xf(t,i))),e===1)throw n=Cl,Bs(t,0),$i(t,r),Xn(t,Bt()),n;if(e===6)$i(t,r);else{if(i=t.current.alternate,!(r&30)&&!Db(i)&&(e=Oc(t,r),e===2&&(s=Tf(t),s!==0&&(r=s,e=Xf(t,s))),e===1))throw n=Cl,Bs(t,0),$i(t,r),Xn(t,Bt()),n;switch(t.finishedWork=i,t.finishedLanes=r,e){case 0:case 1:throw Error(Q(345));case 2:Os(t,Hn,mi);break;case 3:if($i(t,r),(r&130023424)===r&&(e=mp+500-Bt(),10<e)){if(gc(t,0)!==0)break;if(i=t.suspendedLanes,(i&r)!==r){Vn(),t.pingedLanes|=t.suspendedLanes&i;break}t.timeoutHandle=Pf(Os.bind(null,t,Hn,mi),e);break}Os(t,Hn,mi);break;case 4:if($i(t,r),(r&4194240)===r)break;for(e=t.eventTimes,i=-1;0<r;){var o=31-Vr(r);s=1<<o,o=e[o],o>i&&(i=o),r&=~s}if(r=i,r=Bt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*xb(r/1960))-r,10<r){t.timeoutHandle=Pf(Os.bind(null,t,Hn,mi),r);break}Os(t,Hn,mi);break;case 5:Os(t,Hn,mi);break;default:throw Error(Q(329))}}}return Xn(t,Bt()),t.callbackNode===n?Ow.bind(null,t):null}function Xf(t,e){var n=nl;return t.current.memoizedState.isDehydrated&&(Bs(t,e).flags|=256),t=Oc(t,e),t!==2&&(e=Hn,Hn=n,e!==null&&Yf(e)),t}function Yf(t){Hn===null?Hn=t:Hn.push.apply(Hn,t)}function Db(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],s=i.getSnapshot;i=i.value;try{if(!Ur(s(),i))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function $i(t,e){for(e&=~fp,e&=~fd,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Vr(e),r=1<<n;t[n]=-1,e&=~r}}function ov(t){if(We&6)throw Error(Q(327));jo();var e=gc(t,0);if(!(e&1))return Xn(t,Bt()),null;var n=Oc(t,e);if(t.tag!==0&&n===2){var r=Tf(t);r!==0&&(e=r,n=Xf(t,r))}if(n===1)throw n=Cl,Bs(t,0),$i(t,e),Xn(t,Bt()),n;if(n===6)throw Error(Q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Os(t,Hn,mi),Xn(t,Bt()),null}function pp(t,e){var n=We;We|=1;try{return t(e)}finally{We=n,We===0&&(ta=Bt()+500,ud&&ws())}}function Xs(t){Qi!==null&&Qi.tag===0&&!(We&6)&&jo();var e=We;We|=1;var n=Ir.transition,r=st;try{if(Ir.transition=null,st=1,t)return t()}finally{st=r,Ir.transition=n,We=e,!(We&6)&&ws()}}function gp(){sr=Lo.current,Tt(Lo)}function Bs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,ub(n)),qt!==null)for(n=qt.return;n!==null;){var r=n;switch(Xm(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&wc();break;case 3:Zo(),Tt(Gn),Tt(Dn),sp();break;case 5:ip(r);break;case 4:Zo();break;case 13:Tt(bt);break;case 19:Tt(bt);break;case 10:ep(r.type._context);break;case 22:case 23:gp()}n=n.return}if(ln=t,qt=t=is(t.current,null),vn=sr=e,nn=0,Cl=null,fp=fd=Qs=0,Hn=nl=null,Vs!==null){for(e=0;e<Vs.length;e++)if(n=Vs[e],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=i,r.next=o}n.pending=r}Vs=null}return t}function Mw(t,e){do{var n=qt;try{if(Zm(),Xu.current=Pc,Nc){for(var r=At.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Nc=!1}if(Gs=0,an=tn=At=null,el=!1,kl=0,hp.current=null,n===null||n.return===null){nn=1,Cl=e,qt=null;break}e:{var s=t,o=n.return,l=n,c=e;if(e=vn,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,f=l,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var g=f.alternate;g?(f.updateQueue=g.updateQueue,f.memoizedState=g.memoizedState,f.lanes=g.lanes):(f.updateQueue=null,f.memoizedState=null)}var T=Ky(o);if(T!==null){T.flags&=-257,Gy(T,o,l,s,e),T.mode&1&&qy(s,d,e),e=T,c=d;var N=e.updateQueue;if(N===null){var D=new Set;D.add(c),e.updateQueue=D}else N.add(c);break e}else{if(!(e&1)){qy(s,d,e),yp();break e}c=Error(Q(426))}}else if(It&&l.mode&1){var z=Ky(o);if(z!==null){!(z.flags&65536)&&(z.flags|=256),Gy(z,o,l,s,e),Ym(ea(c,l));break e}}s=c=ea(c,l),nn!==4&&(nn=2),nl===null?nl=[s]:nl.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var k=vw(s,c,e);Uy(s,k);break e;case 1:l=c;var _=s.type,A=s.stateNode;if(!(s.flags&128)&&(typeof _.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(ns===null||!ns.has(A)))){s.flags|=65536,e&=-e,s.lanes|=e;var L=_w(s,l,e);Uy(s,L);break e}}s=s.return}while(s!==null)}zw(n)}catch(F){e=F,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function Lw(){var t=Rc.current;return Rc.current=Pc,t===null?Pc:t}function yp(){(nn===0||nn===3||nn===2)&&(nn=4),ln===null||!(Qs&268435455)&&!(fd&268435455)||$i(ln,vn)}function Oc(t,e){var n=We;We|=2;var r=Lw();(ln!==t||vn!==e)&&(mi=null,Bs(t,e));do try{Ob();break}catch(i){Mw(t,i)}while(!0);if(Zm(),We=n,Rc.current=r,qt!==null)throw Error(Q(261));return ln=null,vn=0,nn}function Ob(){for(;qt!==null;)Vw(qt)}function Mb(){for(;qt!==null&&!ok();)Vw(qt)}function Vw(t){var e=Uw(t.alternate,t,sr);t.memoizedProps=t.pendingProps,e===null?zw(t):qt=e,hp.current=null}function zw(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Cb(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{nn=6,qt=null;return}}else if(n=Ab(n,e,sr),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);nn===0&&(nn=5)}function Os(t,e,n){var r=st,i=Ir.transition;try{Ir.transition=null,st=1,Lb(t,e,n,r)}finally{Ir.transition=i,st=r}return null}function Lb(t,e,n,r){do jo();while(Qi!==null);if(We&6)throw Error(Q(327));n=t.finishedWork;var i=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Q(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(gk(t,s),t===ln&&(qt=ln=null,vn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Cu||(Cu=!0,Bw(pc,function(){return jo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Ir.transition,Ir.transition=null;var o=st;st=1;var l=We;We|=4,hp.current=null,Pb(t,n),xw(n,t),nb(Cf),yc=!!Af,Cf=Af=null,t.current=n,Rb(n),ak(),We=l,st=o,Ir.transition=s}else t.current=n;if(Cu&&(Cu=!1,Qi=t,Dc=i),s=t.pendingLanes,s===0&&(ns=null),ck(n.stateNode),Xn(t,Bt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)i=e[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(xc)throw xc=!1,t=Gf,Gf=null,t;return Dc&1&&t.tag!==0&&jo(),s=t.pendingLanes,s&1?t===Qf?rl++:(rl=0,Qf=t):rl=0,ws(),null}function jo(){if(Qi!==null){var t=v0(Dc),e=Ir.transition,n=st;try{if(Ir.transition=null,st=16>t?16:t,Qi===null)var r=!1;else{if(t=Qi,Qi=null,Dc=0,We&6)throw Error(Q(331));var i=We;for(We|=4,ue=t.current;ue!==null;){var s=ue,o=s.child;if(ue.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var d=l[c];for(ue=d;ue!==null;){var f=ue;switch(f.tag){case 0:case 11:case 15:tl(8,f,s)}var p=f.child;if(p!==null)p.return=f,ue=p;else for(;ue!==null;){f=ue;var g=f.sibling,T=f.return;if(Nw(f),f===d){ue=null;break}if(g!==null){g.return=T,ue=g;break}ue=T}}}var N=s.alternate;if(N!==null){var D=N.child;if(D!==null){N.child=null;do{var z=D.sibling;D.sibling=null,D=z}while(D!==null)}}ue=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,ue=o;else e:for(;ue!==null;){if(s=ue,s.flags&2048)switch(s.tag){case 0:case 11:case 15:tl(9,s,s.return)}var k=s.sibling;if(k!==null){k.return=s.return,ue=k;break e}ue=s.return}}var _=t.current;for(ue=_;ue!==null;){o=ue;var A=o.child;if(o.subtreeFlags&2064&&A!==null)A.return=o,ue=A;else e:for(o=_;ue!==null;){if(l=ue,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:hd(9,l)}}catch(F){Dt(l,l.return,F)}if(l===o){ue=null;break e}var L=l.sibling;if(L!==null){L.return=l.return,ue=L;break e}ue=l.return}}if(We=i,ws(),Yr&&typeof Yr.onPostCommitFiberRoot=="function")try{Yr.onPostCommitFiberRoot(id,t)}catch{}r=!0}return r}finally{st=n,Ir.transition=e}}return!1}function av(t,e,n){e=ea(n,e),e=vw(t,e,1),t=ts(t,e,1),e=Vn(),t!==null&&(jl(t,1,e),Xn(t,e))}function Dt(t,e,n){if(t.tag===3)av(t,t,n);else for(;e!==null;){if(e.tag===3){av(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ns===null||!ns.has(r))){t=ea(n,t),t=_w(e,t,1),e=ts(e,t,1),t=Vn(),e!==null&&(jl(e,1,t),Xn(e,t));break}}e=e.return}}function Vb(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=Vn(),t.pingedLanes|=t.suspendedLanes&n,ln===t&&(vn&n)===n&&(nn===4||nn===3&&(vn&130023424)===vn&&500>Bt()-mp?Bs(t,0):fp|=n),Xn(t,e)}function Fw(t,e){e===0&&(t.mode&1?(e=vu,vu<<=1,!(vu&130023424)&&(vu=4194304)):e=1);var n=Vn();t=ki(t,e),t!==null&&(jl(t,e,n),Xn(t,n))}function zb(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Fw(t,n)}function Fb(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(Q(314))}r!==null&&r.delete(e),Fw(t,n)}var Uw;Uw=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Gn.current)qn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return qn=!1,bb(t,e,n);qn=!!(t.flags&131072)}else qn=!1,It&&e.flags&1048576&&H0(e,Ic,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Ju(t,e),t=e.pendingProps;var i=Xo(e,Dn.current);$o(e,n),i=ap(null,e,r,t,i,n);var s=lp();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Qn(r)?(s=!0,Tc(e)):s=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,np(e),i.updater=dd,e.stateNode=i,i._reactInternals=e,Vf(e,r,t,n),e=Uf(null,e,r,!0,s,n)):(e.tag=0,It&&s&&Qm(e),Ln(null,e,i,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Ju(t,e),t=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=Bb(r),t=Dr(r,t),i){case 0:e=Ff(null,e,r,t,n);break e;case 1:e=Yy(null,e,r,t,n);break e;case 11:e=Qy(null,e,r,t,n);break e;case 14:e=Xy(null,e,r,Dr(r.type,t),n);break e}throw Error(Q(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Dr(r,i),Ff(t,e,r,i,n);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Dr(r,i),Yy(t,e,r,i,n);case 3:e:{if(Sw(e),t===null)throw Error(Q(387));r=e.pendingProps,s=e.memoizedState,i=s.element,X0(t,e),Ac(e,r,null,n);var o=e.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){i=ea(Error(Q(423)),e),e=Jy(t,e,r,n,i);break e}else if(r!==i){i=ea(Error(Q(424)),e),e=Jy(t,e,r,n,i);break e}else for(ar=es(e.stateNode.containerInfo.firstChild),cr=e,It=!0,Mr=null,n=G0(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Yo(),r===i){e=bi(t,e,n);break e}Ln(t,e,r,n)}e=e.child}return e;case 5:return Y0(e),t===null&&Of(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,o=i.children,Nf(r,i)?o=null:s!==null&&Nf(r,s)&&(e.flags|=32),Tw(t,e),Ln(t,e,o,n),e.child;case 6:return t===null&&Of(e),null;case 13:return Iw(t,e,n);case 4:return rp(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Jo(e,null,r,n):Ln(t,e,r,n),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Dr(r,i),Qy(t,e,r,i,n);case 7:return Ln(t,e,e.pendingProps,n),e.child;case 8:return Ln(t,e,e.pendingProps.children,n),e.child;case 12:return Ln(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,i=e.pendingProps,s=e.memoizedProps,o=i.value,pt(kc,r._currentValue),r._currentValue=o,s!==null)if(Ur(s.value,o)){if(s.children===i.children&&!Gn.current){e=bi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var c=l.firstContext;c!==null;){if(c.context===r){if(s.tag===1){c=wi(-1,n&-n),c.tag=2;var d=s.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?c.next=c:(c.next=f.next,f.next=c),d.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Mf(s.return,n,e),l.lanes|=n;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Q(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Mf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Ln(t,e,i.children,n),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,$o(e,n),i=Ar(i),r=r(i),e.flags|=1,Ln(t,e,r,n),e.child;case 14:return r=e.type,i=Dr(r,e.pendingProps),i=Dr(r.type,i),Xy(t,e,r,i,n);case 15:return Ew(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Dr(r,i),Ju(t,e),e.tag=1,Qn(r)?(t=!0,Tc(e)):t=!1,$o(e,n),yw(e,r,i),Vf(e,r,i,n),Uf(null,e,r,!0,t,n);case 19:return kw(t,e,n);case 22:return ww(t,e,n)}throw Error(Q(156,e.tag))};function Bw(t,e){return m0(t,e)}function Ub(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sr(t,e,n,r){return new Ub(t,e,n,r)}function vp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Bb(t){if(typeof t=="function")return vp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Vm)return 11;if(t===zm)return 14}return 2}function is(t,e){var n=t.alternate;return n===null?(n=Sr(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function tc(t,e,n,r,i,s){var o=2;if(r=t,typeof t=="function")vp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case bo:return $s(n.children,i,s,e);case Lm:o=8,i|=8;break;case af:return t=Sr(12,n,e,i|2),t.elementType=af,t.lanes=s,t;case lf:return t=Sr(13,n,e,i),t.elementType=lf,t.lanes=s,t;case uf:return t=Sr(19,n,e,i),t.elementType=uf,t.lanes=s,t;case YE:return md(n,i,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case QE:o=10;break e;case XE:o=9;break e;case Vm:o=11;break e;case zm:o=14;break e;case Fi:o=16,r=null;break e}throw Error(Q(130,t==null?t:typeof t,""))}return e=Sr(o,n,e,i),e.elementType=t,e.type=r,e.lanes=s,e}function $s(t,e,n,r){return t=Sr(7,t,r,e),t.lanes=n,t}function md(t,e,n,r){return t=Sr(22,t,r,e),t.elementType=YE,t.lanes=n,t.stateNode={isHidden:!1},t}function Nh(t,e,n){return t=Sr(6,t,null,e),t.lanes=n,t}function Ph(t,e,n){return e=Sr(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function $b(t,e,n,r,i){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ch(0),this.expirationTimes=ch(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ch(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function _p(t,e,n,r,i,s,o,l,c){return t=new $b(t,e,n,l,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Sr(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},np(s),t}function jb(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ko,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function $w(t){if(!t)return cs;t=t._reactInternals;e:{if(oo(t)!==t||t.tag!==1)throw Error(Q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Q(171))}if(t.tag===1){var n=t.type;if(Qn(n))return $0(t,n,e)}return e}function jw(t,e,n,r,i,s,o,l,c){return t=_p(n,r,!0,t,i,s,o,l,c),t.context=$w(null),n=t.current,r=Vn(),i=rs(n),s=wi(r,i),s.callback=e??null,ts(n,s,i),t.current.lanes=i,jl(t,i,r),Xn(t,r),t}function pd(t,e,n,r){var i=e.current,s=Vn(),o=rs(i);return n=$w(n),e.context===null?e.context=n:e.pendingContext=n,e=wi(s,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=ts(i,e,o),t!==null&&(zr(t,i,o,s),Qu(t,i,o)),o}function Mc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function lv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Ep(t,e){lv(t,e),(t=t.alternate)&&lv(t,e)}function Hb(){return null}var Hw=typeof reportError=="function"?reportError:function(t){console.error(t)};function wp(t){this._internalRoot=t}gd.prototype.render=wp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Q(409));pd(t,e,null,null)};gd.prototype.unmount=wp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Xs(function(){pd(null,t,null,null)}),e[Ii]=null}};function gd(t){this._internalRoot=t}gd.prototype.unstable_scheduleHydration=function(t){if(t){var e=w0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Bi.length&&e!==0&&e<Bi[n].priority;n++);Bi.splice(n,0,t),n===0&&S0(t)}};function Tp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function yd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function uv(){}function Wb(t,e,n,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var d=Mc(o);s.call(d)}}var o=jw(e,r,t,0,null,!1,!1,"",uv);return t._reactRootContainer=o,t[Ii]=o.current,El(t.nodeType===8?t.parentNode:t),Xs(),o}for(;i=t.lastChild;)t.removeChild(i);if(typeof r=="function"){var l=r;r=function(){var d=Mc(c);l.call(d)}}var c=_p(t,0,!1,null,null,!1,!1,"",uv);return t._reactRootContainer=c,t[Ii]=c.current,El(t.nodeType===8?t.parentNode:t),Xs(function(){pd(e,c,n,r)}),c}function vd(t,e,n,r,i){var s=n._reactRootContainer;if(s){var o=s;if(typeof i=="function"){var l=i;i=function(){var c=Mc(o);l.call(c)}}pd(e,o,t,i)}else o=Wb(n,e,t,i,r);return Mc(o)}_0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ua(e.pendingLanes);n!==0&&(Bm(e,n|1),Xn(e,Bt()),!(We&6)&&(ta=Bt()+500,ws()))}break;case 13:Xs(function(){var r=ki(t,1);if(r!==null){var i=Vn();zr(r,t,1,i)}}),Ep(t,1)}};$m=function(t){if(t.tag===13){var e=ki(t,134217728);if(e!==null){var n=Vn();zr(e,t,134217728,n)}Ep(t,134217728)}};E0=function(t){if(t.tag===13){var e=rs(t),n=ki(t,e);if(n!==null){var r=Vn();zr(n,t,e,r)}Ep(t,e)}};w0=function(){return st};T0=function(t,e){var n=st;try{return st=t,e()}finally{st=n}};_f=function(t,e,n){switch(e){case"input":if(hf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var i=ld(r);if(!i)throw Error(Q(90));ZE(r),hf(r,i)}}}break;case"textarea":t0(t,n);break;case"select":e=n.value,e!=null&&zo(t,!!n.multiple,e,!1)}};l0=pp;u0=Xs;var qb={usingClientEntryPoint:!1,Events:[Wl,Po,ld,o0,a0,pp]},Da={findFiberByHostInstance:Ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Kb={bundleType:Da.bundleType,version:Da.version,rendererPackageName:Da.rendererPackageName,rendererConfig:Da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ri.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=h0(t),t===null?null:t.stateNode},findFiberByHostInstance:Da.findFiberByHostInstance||Hb,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nu.isDisabled&&Nu.supportsFiber)try{id=Nu.inject(Kb),Yr=Nu}catch{}}hr.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qb;hr.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Tp(e))throw Error(Q(200));return jb(t,e,null,n)};hr.createRoot=function(t,e){if(!Tp(t))throw Error(Q(299));var n=!1,r="",i=Hw;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=_p(t,1,!1,null,null,n,!1,r,i),t[Ii]=e.current,El(t.nodeType===8?t.parentNode:t),new wp(e)};hr.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Q(188)):(t=Object.keys(t).join(","),Error(Q(268,t)));return t=h0(e),t=t===null?null:t.stateNode,t};hr.flushSync=function(t){return Xs(t)};hr.hydrate=function(t,e,n){if(!yd(e))throw Error(Q(200));return vd(null,t,e,!0,n)};hr.hydrateRoot=function(t,e,n){if(!Tp(t))throw Error(Q(405));var r=n!=null&&n.hydratedSources||null,i=!1,s="",o=Hw;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=jw(e,null,t,1,n??null,i,!1,s,o),t[Ii]=e.current,El(t),r)for(t=0;t<r.length;t++)n=r[t],i=n._getVersion,i=i(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,i]:e.mutableSourceEagerHydrationData.push(n,i);return new gd(e)};hr.render=function(t,e,n){if(!yd(e))throw Error(Q(200));return vd(null,t,e,!1,n)};hr.unmountComponentAtNode=function(t){if(!yd(t))throw Error(Q(40));return t._reactRootContainer?(Xs(function(){vd(null,null,t,!1,function(){t._reactRootContainer=null,t[Ii]=null})}),!0):!1};hr.unstable_batchedUpdates=pp;hr.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!yd(n))throw Error(Q(200));if(t==null||t._reactInternals===void 0)throw Error(Q(38));return vd(t,e,n,!1,r)};hr.version="18.3.1-next-f1338f8080-20240426";function Ww(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ww)}catch(t){console.error(t)}}Ww(),WE.exports=hr;var Gb=WE.exports,cv=Gb;sf.createRoot=cv.createRoot,sf.hydrateRoot=cv.hydrateRoot;const Qb=()=>{};var dv={};/**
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
 */const qw=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Xb=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=t[n++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=t[n++],o=t[n++],l=t[n++],c=((i&7)<<18|(s&63)<<12|(o&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const s=t[n++],o=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},Kw={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){const s=t[i],o=i+1<t.length,l=o?t[i+1]:0,c=i+2<t.length,d=c?t[i+2]:0,f=s>>2,p=(s&3)<<4|l>>4;let g=(l&15)<<2|d>>6,T=d&63;c||(T=64,o||(g=64)),r.push(n[f],n[p],n[g],n[T])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(qw(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Xb(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){const s=n[t.charAt(i++)],l=i<t.length?n[t.charAt(i)]:0;++i;const d=i<t.length?n[t.charAt(i)]:64;++i;const p=i<t.length?n[t.charAt(i)]:64;if(++i,s==null||l==null||d==null||p==null)throw new Yb;const g=s<<2|l>>4;if(r.push(g),d!==64){const T=l<<4&240|d>>2;if(r.push(T),p!==64){const N=d<<6&192|p;r.push(N)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Yb extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Jb=function(t){const e=qw(t);return Kw.encodeByteArray(e,!0)},Lc=function(t){return Jb(t).replace(/\./g,"")},Gw=function(t){try{return Kw.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Zb(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const eA=()=>Zb().__FIREBASE_DEFAULTS__,tA=()=>{if(typeof process>"u"||typeof dv>"u")return;const t=dv.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},nA=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Gw(t[1]);return e&&JSON.parse(e)},_d=()=>{try{return Qb()||eA()||tA()||nA()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Qw=t=>{var e,n;return(n=(e=_d())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},Sp=t=>{const e=Qw(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},Xw=()=>{var t;return(t=_d())===null||t===void 0?void 0:t.config},Yw=t=>{var e;return(e=_d())===null||e===void 0?void 0:e[`_${t}`]};/**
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
 */class rA{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function xi(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ed(t){return(await fetch(t,{credentials:"include"})).ok}/**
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
 */function Jw(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",i=t.iat||0,s=t.sub||t.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},t);return[Lc(JSON.stringify(n)),Lc(JSON.stringify(o)),""].join(".")}const il={};function iA(){const t={prod:[],emulator:[]};for(const e of Object.keys(il))il[e]?t.emulator.push(e):t.prod.push(e);return t}function sA(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let hv=!1;function wd(t,e){if(typeof window>"u"||typeof document>"u"||!xi(window.location.host)||il[t]===e||il[t]||hv)return;il[t]=e;function n(g){return`__firebase__banner__${g}`}const r="__firebase__banner",s=iA().prod.length>0;function o(){const g=document.getElementById(r);g&&g.remove()}function l(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function c(g,T){g.setAttribute("width","24"),g.setAttribute("id",T),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function d(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{hv=!0,o()},g}function f(g,T){g.setAttribute("id",T),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function p(){const g=sA(r),T=n("text"),N=document.getElementById(T)||document.createElement("span"),D=n("learnmore"),z=document.getElementById(D)||document.createElement("a"),k=n("preprendIcon"),_=document.getElementById(k)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const A=g.element;l(A),f(z,D);const L=d();c(_,k),A.append(_,N,z,L),document.body.appendChild(A)}s?(N.innerText="Preview backend disconnected.",_.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
 */function On(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function oA(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(On())}function aA(){var t;const e=(t=_d())===null||t===void 0?void 0:t.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function lA(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Zw(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function uA(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function cA(){const t=On();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function dA(){return!aA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Ip(){try{return typeof indexedDB=="object"}catch{return!1}}function kp(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(n){e(n)}})}function eT(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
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
 */const hA="FirebaseError";class mr extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=hA,Object.setPrototypeOf(this,mr.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ts.prototype.create)}}class Ts{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?fA(s,r):"Error",l=`${this.serviceName}: ${o} (${i}).`;return new mr(i,l,r)}}function fA(t,e){return t.replace(mA,(n,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const mA=/\{\$([^}]+)}/g;function pA(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Ys(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const i of n){if(!r.includes(i))return!1;const s=t[i],o=e[i];if(fv(s)&&fv(o)){if(!Ys(s,o))return!1}else if(s!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function fv(t){return t!==null&&typeof t=="object"}/**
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
 */function Kl(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function $a(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function ja(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function gA(t,e){const n=new yA(t,e);return n.subscribe.bind(n)}class yA{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let i;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");vA(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:r},i.next===void 0&&(i.next=Rh),i.error===void 0&&(i.error=Rh),i.complete===void 0&&(i.complete=Rh);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function vA(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Rh(){}/**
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
 */const _A=1e3,EA=2,wA=4*60*60*1e3,TA=.5;function mv(t,e=_A,n=EA){const r=e*Math.pow(n,t),i=Math.round(TA*r*(Math.random()-.5)*2);return Math.min(wA,r+i)}/**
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
 */function tt(t){return t&&t._delegate?t._delegate:t}class Fn{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Ms="[DEFAULT]";/**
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
 */class SA{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new rA;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(kA(e))try{this.getOrInitializeService({instanceIdentifier:Ms})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Ms){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ms){return this.instances.has(e)}getOptions(e=Ms){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&o.resolve(i)}return i}onInit(e,n){var r;const i=this.normalizeInstanceIdentifier(n),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:IA(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Ms){return this.component?this.component.multipleInstances?e:Ms:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function IA(t){return t===Ms?void 0:t}function kA(t){return t.instantiationMode==="EAGER"}/**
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
 */class bA{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new SA(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var ze;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ze||(ze={}));const AA={debug:ze.DEBUG,verbose:ze.VERBOSE,info:ze.INFO,warn:ze.WARN,error:ze.ERROR,silent:ze.SILENT},CA=ze.INFO,NA={[ze.DEBUG]:"log",[ze.VERBOSE]:"log",[ze.INFO]:"info",[ze.WARN]:"warn",[ze.ERROR]:"error"},PA=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),i=NA[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Td{constructor(e){this.name=e,this._logLevel=CA,this._logHandler=PA,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ze))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?AA[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ze.DEBUG,...e),this._logHandler(this,ze.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ze.VERBOSE,...e),this._logHandler(this,ze.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ze.INFO,...e),this._logHandler(this,ze.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ze.WARN,...e),this._logHandler(this,ze.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ze.ERROR,...e),this._logHandler(this,ze.ERROR,...e)}}const RA=(t,e)=>e.some(n=>t instanceof n);let pv,gv;function xA(){return pv||(pv=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function DA(){return gv||(gv=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const tT=new WeakMap,Jf=new WeakMap,nT=new WeakMap,xh=new WeakMap,bp=new WeakMap;function OA(t){const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("success",s),t.removeEventListener("error",o)},s=()=>{n(Ti(t.result)),i()},o=()=>{r(t.error),i()};t.addEventListener("success",s),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&tT.set(n,t)}).catch(()=>{}),bp.set(e,t),e}function MA(t){if(Jf.has(t))return;const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("complete",s),t.removeEventListener("error",o),t.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",s),t.addEventListener("error",o),t.addEventListener("abort",o)});Jf.set(t,e)}let Zf={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Jf.get(t);if(e==="objectStoreNames")return t.objectStoreNames||nT.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Ti(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function LA(t){Zf=t(Zf)}function VA(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Dh(this),e,...n);return nT.set(r,e.sort?e.sort():[e]),Ti(r)}:DA().includes(t)?function(...e){return t.apply(Dh(this),e),Ti(tT.get(this))}:function(...e){return Ti(t.apply(Dh(this),e))}}function zA(t){return typeof t=="function"?VA(t):(t instanceof IDBTransaction&&MA(t),RA(t,xA())?new Proxy(t,Zf):t)}function Ti(t){if(t instanceof IDBRequest)return OA(t);if(xh.has(t))return xh.get(t);const e=zA(t);return e!==t&&(xh.set(t,e),bp.set(e,t)),e}const Dh=t=>bp.get(t);function Sd(t,e,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(t,e),l=Ti(o);return r&&o.addEventListener("upgradeneeded",c=>{r(Ti(o.result),c.oldVersion,c.newVersion,Ti(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),l.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}function Oh(t,{blocked:e}={}){const n=indexedDB.deleteDatabase(t);return e&&n.addEventListener("blocked",r=>e(r.oldVersion,r)),Ti(n).then(()=>{})}const FA=["get","getKey","getAll","getAllKeys","count"],UA=["put","add","delete","clear"],Mh=new Map;function yv(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Mh.get(e))return Mh.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,i=UA.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||FA.includes(n)))return;const s=async function(o,...l){const c=this.transaction(o,i?"readwrite":"readonly");let d=c.store;return r&&(d=d.index(l.shift())),(await Promise.all([d[n](...l),i&&c.done]))[0]};return Mh.set(e,s),s}LA(t=>({...t,get:(e,n,r)=>yv(e,n)||t.get(e,n,r),has:(e,n)=>!!yv(e,n)||t.has(e,n)}));/**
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
 */class BA{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if($A(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function $A(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const em="@firebase/app",vv="0.13.2";/**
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
 */const Ai=new Td("@firebase/app"),jA="@firebase/app-compat",HA="@firebase/analytics-compat",WA="@firebase/analytics",qA="@firebase/app-check-compat",KA="@firebase/app-check",GA="@firebase/auth",QA="@firebase/auth-compat",XA="@firebase/database",YA="@firebase/data-connect",JA="@firebase/database-compat",ZA="@firebase/functions",eC="@firebase/functions-compat",tC="@firebase/installations",nC="@firebase/installations-compat",rC="@firebase/messaging",iC="@firebase/messaging-compat",sC="@firebase/performance",oC="@firebase/performance-compat",aC="@firebase/remote-config",lC="@firebase/remote-config-compat",uC="@firebase/storage",cC="@firebase/storage-compat",dC="@firebase/firestore",hC="@firebase/ai",fC="@firebase/firestore-compat",mC="firebase",pC="11.10.0";/**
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
 */const tm="[DEFAULT]",gC={[em]:"fire-core",[jA]:"fire-core-compat",[WA]:"fire-analytics",[HA]:"fire-analytics-compat",[KA]:"fire-app-check",[qA]:"fire-app-check-compat",[GA]:"fire-auth",[QA]:"fire-auth-compat",[XA]:"fire-rtdb",[YA]:"fire-data-connect",[JA]:"fire-rtdb-compat",[ZA]:"fire-fn",[eC]:"fire-fn-compat",[tC]:"fire-iid",[nC]:"fire-iid-compat",[rC]:"fire-fcm",[iC]:"fire-fcm-compat",[sC]:"fire-perf",[oC]:"fire-perf-compat",[aC]:"fire-rc",[lC]:"fire-rc-compat",[uC]:"fire-gcs",[cC]:"fire-gcs-compat",[dC]:"fire-fst",[fC]:"fire-fst-compat",[hC]:"fire-vertex","fire-js":"fire-js",[mC]:"fire-js-all"};/**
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
 */const Vc=new Map,yC=new Map,nm=new Map;function _v(t,e){try{t.container.addComponent(e)}catch(n){Ai.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Jn(t){const e=t.name;if(nm.has(e))return Ai.debug(`There were multiple attempts to register component ${e}.`),!1;nm.set(e,t);for(const n of Vc.values())_v(n,t);for(const n of yC.values())_v(n,t);return!0}function Ss(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function or(t){return t==null?!1:t.settings!==void 0}/**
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
 */const vC={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ss=new Ts("app","Firebase",vC);/**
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
 */class _C{constructor(e,n,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Fn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ss.create("app-deleted",{appName:this._name})}}/**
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
 */const ao=pC;function rT(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r=Object.assign({name:tm,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw ss.create("bad-app-name",{appName:String(i)});if(n||(n=Xw()),!n)throw ss.create("no-options");const s=Vc.get(i);if(s){if(Ys(n,s.options)&&Ys(r,s.config))return s;throw ss.create("duplicate-app",{appName:i})}const o=new bA(i);for(const c of nm.values())o.addComponent(c);const l=new _C(n,r,o);return Vc.set(i,l),l}function Gl(t=tm){const e=Vc.get(t);if(!e&&t===tm&&Xw())return rT();if(!e)throw ss.create("no-app",{appName:t});return e}function un(t,e,n){var r;let i=(r=gC[t])!==null&&r!==void 0?r:t;n&&(i+=`-${n}`);const s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){const l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Ai.warn(l.join(" "));return}Jn(new Fn(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const EC="firebase-heartbeat-database",wC=1,Nl="firebase-heartbeat-store";let Lh=null;function iT(){return Lh||(Lh=Sd(EC,wC,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Nl)}catch(n){console.warn(n)}}}}).catch(t=>{throw ss.create("idb-open",{originalErrorMessage:t.message})})),Lh}async function TC(t){try{const n=(await iT()).transaction(Nl),r=await n.objectStore(Nl).get(sT(t));return await n.done,r}catch(e){if(e instanceof mr)Ai.warn(e.message);else{const n=ss.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Ai.warn(n.message)}}}async function Ev(t,e){try{const r=(await iT()).transaction(Nl,"readwrite");await r.objectStore(Nl).put(e,sT(t)),await r.done}catch(n){if(n instanceof mr)Ai.warn(n.message);else{const r=ss.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Ai.warn(r.message)}}}function sT(t){return`${t.name}!${t.options.appId}`}/**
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
 */const SC=1024,IC=30;class kC{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new AC(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=wv();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>IC){const o=CC(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Ai.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=wv(),{heartbeatsToSend:r,unsentEntries:i}=bC(this._heartbeatsCache.heartbeats),s=Lc(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return Ai.warn(n),""}}}function wv(){return new Date().toISOString().substring(0,10)}function bC(t,e=SC){const n=[];let r=t.slice();for(const i of t){const s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Tv(n)>e){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Tv(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class AC{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ip()?kp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await TC(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Ev(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Ev(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Tv(t){return Lc(JSON.stringify({version:2,heartbeats:t})).length}function CC(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function NC(t){Jn(new Fn("platform-logger",e=>new BA(e),"PRIVATE")),Jn(new Fn("heartbeat",e=>new kC(e),"PRIVATE")),un(em,vv,t),un(em,vv,"esm2017"),un("fire-js","")}NC("");function Ap(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(t);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(t,r[i])&&(n[r[i]]=t[r[i]]);return n}function oT(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const PC=oT,aT=new Ts("auth","Firebase",oT());/**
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
 */const zc=new Td("@firebase/auth");function RC(t,...e){zc.logLevel<=ze.WARN&&zc.warn(`Auth (${ao}): ${t}`,...e)}function nc(t,...e){zc.logLevel<=ze.ERROR&&zc.error(`Auth (${ao}): ${t}`,...e)}/**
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
 */function Br(t,...e){throw Cp(t,...e)}function Zr(t,...e){return Cp(t,...e)}function lT(t,e,n){const r=Object.assign(Object.assign({},PC()),{[e]:n});return new Ts("auth","Firebase",r).create(e,{appName:t.name})}function os(t){return lT(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Cp(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return aT.create(t,...e)}function Te(t,e,...n){if(!t)throw Cp(e,...n)}function _i(t){const e="INTERNAL ASSERTION FAILED: "+t;throw nc(e),new Error(e)}function Ci(t,e){t||_i(e)}/**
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
 */function rm(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function xC(){return Sv()==="http:"||Sv()==="https:"}function Sv(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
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
 */function DC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(xC()||Zw()||"connection"in navigator)?navigator.onLine:!0}function OC(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class Ql{constructor(e,n){this.shortDelay=e,this.longDelay=n,Ci(n>e,"Short delay should be less than long delay!"),this.isMobile=oA()||uA()}get(){return DC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Np(t,e){Ci(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class uT{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;_i("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;_i("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;_i("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const MC={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const LC=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],VC=new Ql(3e4,6e4);function lo(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function Is(t,e,n,r,i={}){return cT(t,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});const l=Kl(Object.assign({key:t.config.apiKey},o)).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const d=Object.assign({method:e,headers:c},s);return lA()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&xi(t.emulatorConfig.host)&&(d.credentials="include"),uT.fetch()(await dT(t,t.config.apiHost,n,l),d)})}async function cT(t,e,n){t._canInitEmulator=!1;const r=Object.assign(Object.assign({},MC),e);try{const i=new FC(t),s=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await s.json();if("needConfirmation"in o)throw Pu(t,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{const l=s.ok?o.errorMessage:o.error.message,[c,d]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Pu(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Pu(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Pu(t,"user-disabled",o);const f=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw lT(t,f,d);Br(t,f)}}catch(i){if(i instanceof mr)throw i;Br(t,"network-request-failed",{message:String(i)})}}async function Id(t,e,n,r,i={}){const s=await Is(t,e,n,r,i);return"mfaPendingCredential"in s&&Br(t,"multi-factor-auth-required",{_serverResponse:s}),s}async function dT(t,e,n,r){const i=`${e}${n}?${r}`,s=t,o=s.config.emulator?Np(t.config,i):`${t.config.apiScheme}://${i}`;return LC.includes(n)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(o).toString():o}function zC(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class FC{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Zr(this.auth,"network-request-failed")),VC.get())})}}function Pu(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=Zr(t,e,r);return i.customData._tokenResponse=n,i}function Iv(t){return t!==void 0&&t.enterprise!==void 0}class UC{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return zC(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function BC(t,e){return Is(t,"GET","/v2/recaptchaConfig",lo(t,e))}/**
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
 */async function $C(t,e){return Is(t,"POST","/v1/accounts:delete",e)}async function Fc(t,e){return Is(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function sl(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function jC(t,e=!1){const n=tt(t),r=await n.getIdToken(e),i=Pp(r);Te(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:sl(Vh(i.auth_time)),issuedAtTime:sl(Vh(i.iat)),expirationTime:sl(Vh(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function Vh(t){return Number(t)*1e3}function Pp(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return nc("JWT malformed, contained fewer than 3 sections"),null;try{const i=Gw(n);return i?JSON.parse(i):(nc("Failed to decode base64 JWT payload"),null)}catch(i){return nc("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function kv(t){const e=Pp(t);return Te(e,"internal-error"),Te(typeof e.exp<"u","internal-error"),Te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Pl(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof mr&&HC(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function HC({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class WC{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class im{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=sl(this.lastLoginAt),this.creationTime=sl(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Uc(t){var e;const n=t.auth,r=await t.getIdToken(),i=await Pl(t,Fc(n,{idToken:r}));Te(i==null?void 0:i.users.length,n,"internal-error");const s=i.users[0];t._notifyReloadListener(s);const o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?hT(s.providerUserInfo):[],l=KC(t.providerData,o),c=t.isAnonymous,d=!(t.email&&s.passwordHash)&&!(l!=null&&l.length),f=c?d:!1,p={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new im(s.createdAt,s.lastLoginAt),isAnonymous:f};Object.assign(t,p)}async function qC(t){const e=tt(t);await Uc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function KC(t,e){return[...t.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function hT(t){return t.map(e=>{var{providerId:n}=e,r=Ap(e,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function GC(t,e){const n=await cT(t,{},async()=>{const r=Kl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=t.config,o=await dT(t,i,"/v1/token",`key=${s}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:r};return t.emulatorConfig&&xi(t.emulatorConfig.host)&&(c.credentials="include"),uT.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function QC(t,e){return Is(t,"POST","/v2/accounts:revokeToken",lo(t,e))}/**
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
 */class Ho{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){Te(e.idToken,"internal-error"),Te(typeof e.idToken<"u","internal-error"),Te(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):kv(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){Te(e.length!==0,"internal-error");const n=kv(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(Te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:i,expiresIn:s}=await GC(e,n);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:i,expirationTime:s}=n,o=new Ho;return r&&(Te(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(Te(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(Te(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ho,this.toJSON())}_performRefresh(){return _i("not implemented")}}/**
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
 */function Vi(t,e){Te(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Lr{constructor(e){var{uid:n,auth:r,stsTokenManager:i}=e,s=Ap(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new WC(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new im(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Pl(this,this.stsTokenManager.getToken(this.auth,e));return Te(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return jC(this,e)}reload(){return qC(this)}_assign(e){this!==e&&(Te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Lr(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){Te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Uc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(or(this.auth.app))return Promise.reject(os(this.auth));const e=await this.getIdToken();return await Pl(this,$C(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var r,i,s,o,l,c,d,f;const p=(r=n.displayName)!==null&&r!==void 0?r:void 0,g=(i=n.email)!==null&&i!==void 0?i:void 0,T=(s=n.phoneNumber)!==null&&s!==void 0?s:void 0,N=(o=n.photoURL)!==null&&o!==void 0?o:void 0,D=(l=n.tenantId)!==null&&l!==void 0?l:void 0,z=(c=n._redirectEventId)!==null&&c!==void 0?c:void 0,k=(d=n.createdAt)!==null&&d!==void 0?d:void 0,_=(f=n.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:A,emailVerified:L,isAnonymous:F,providerData:$,stsTokenManager:E}=n;Te(A&&E,e,"internal-error");const y=Ho.fromJSON(this.name,E);Te(typeof A=="string",e,"internal-error"),Vi(p,e.name),Vi(g,e.name),Te(typeof L=="boolean",e,"internal-error"),Te(typeof F=="boolean",e,"internal-error"),Vi(T,e.name),Vi(N,e.name),Vi(D,e.name),Vi(z,e.name),Vi(k,e.name),Vi(_,e.name);const w=new Lr({uid:A,auth:e,email:g,emailVerified:L,displayName:p,isAnonymous:F,photoURL:N,phoneNumber:T,tenantId:D,stsTokenManager:y,createdAt:k,lastLoginAt:_});return $&&Array.isArray($)&&(w.providerData=$.map(S=>Object.assign({},S))),z&&(w._redirectEventId=z),w}static async _fromIdTokenResponse(e,n,r=!1){const i=new Ho;i.updateFromServerResponse(n);const s=new Lr({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Uc(s),s}static async _fromGetAccountInfoResponse(e,n,r){const i=n.users[0];Te(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?hT(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),l=new Ho;l.updateFromIdToken(r);const c=new Lr({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new im(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(c,d),c}}/**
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
 */const bv=new Map;function Ei(t){Ci(t instanceof Function,"Expected a class definition");let e=bv.get(t);return e?(Ci(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,bv.set(t,e),e)}/**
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
 */class fT{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}fT.type="NONE";const Av=fT;/**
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
 */function rc(t,e,n){return`firebase:${t}:${e}:${n}`}class Wo{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=rc(this.userKey,i.apiKey,s),this.fullPersistenceKey=rc("persistence",i.apiKey,s),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Fc(this.auth,{idToken:e}).catch(()=>{});return n?Lr._fromGetAccountInfoResponse(this.auth,n,e):null}return Lr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Wo(Ei(Av),e,r);const i=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let s=i[0]||Ei(Av);const o=rc(r,e.config.apiKey,e.name);let l=null;for(const d of n)try{const f=await d._get(o);if(f){let p;if(typeof f=="string"){const g=await Fc(e,{idToken:f}).catch(()=>{});if(!g)break;p=await Lr._fromGetAccountInfoResponse(e,g,f)}else p=Lr._fromJSON(e,f);d!==s&&(l=p),s=d;break}}catch{}const c=i.filter(d=>d._shouldAllowMigration);return!s._shouldAllowMigration||!c.length?new Wo(s,e,r):(s=c[0],l&&await s._set(o,l.toJSON()),await Promise.all(n.map(async d=>{if(d!==s)try{await d._remove(o)}catch{}})),new Wo(s,e,r))}}/**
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
 */function Cv(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(yT(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(mT(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(_T(e))return"Blackberry";if(ET(e))return"Webos";if(pT(e))return"Safari";if((e.includes("chrome/")||gT(e))&&!e.includes("edge/"))return"Chrome";if(vT(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function mT(t=On()){return/firefox\//i.test(t)}function pT(t=On()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function gT(t=On()){return/crios\//i.test(t)}function yT(t=On()){return/iemobile/i.test(t)}function vT(t=On()){return/android/i.test(t)}function _T(t=On()){return/blackberry/i.test(t)}function ET(t=On()){return/webos/i.test(t)}function Rp(t=On()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function XC(t=On()){var e;return Rp(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function YC(){return cA()&&document.documentMode===10}function wT(t=On()){return Rp(t)||vT(t)||ET(t)||_T(t)||/windows phone/i.test(t)||yT(t)}/**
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
 */function TT(t,e=[]){let n;switch(t){case"Browser":n=Cv(On());break;case"Worker":n=`${Cv(On())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ao}/${r}`}/**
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
 */class JC{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=s=>new Promise((o,l)=>{try{const c=e(s);o(c)}catch(c){l(c)}});r.onAbort=n,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function ZC(t,e={}){return Is(t,"GET","/v2/passwordPolicy",lo(t,e))}/**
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
 */const eN=6;class tN{constructor(e){var n,r,i,s;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:eN,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,r,i,s,o,l;const c={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,c),this.validatePasswordCharacterOptions(e,c),c.isValid&&(c.isValid=(n=c.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),c.isValid&&(c.isValid=(r=c.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),c.isValid&&(c.isValid=(i=c.containsLowercaseLetter)!==null&&i!==void 0?i:!0),c.isValid&&(c.isValid=(s=c.containsUppercaseLetter)!==null&&s!==void 0?s:!0),c.isValid&&(c.isValid=(o=c.containsNumericCharacter)!==null&&o!==void 0?o:!0),c.isValid&&(c.isValid=(l=c.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),c}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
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
 */class nN{constructor(e,n,r,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Nv(this),this.idTokenSubscription=new Nv(this),this.beforeStateQueue=new JC(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=aT,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Ei(n)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await Wo.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Fc(this,{idToken:e}),r=await Lr._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(or(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===l)&&(c!=null&&c.user)&&(i=c.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return Te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Uc(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=OC()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(or(this.app))return Promise.reject(os(this));const n=e?tt(e):null;return n&&Te(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&Te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return or(this.app)?Promise.reject(os(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return or(this.app)?Promise.reject(os(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ei(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await ZC(this),n=new tN(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ts("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await QC(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Ei(e)||this._popupRedirectResolver;Te(n,this,"argument-error"),this.redirectPersistenceManager=await Wo.create(this,[Ei(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,i){if(this._deleted)return()=>{};const s=typeof n=="function"?n:n.next.bind(n);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(Te(l,this,"internal-error"),l.then(()=>{o||s(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,i);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=TT(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;if(or(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&RC(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function fa(t){return tt(t)}class Nv{constructor(e){this.auth=e,this.observer=null,this.addObserver=gA(n=>this.observer=n)}get next(){return Te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let kd={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function rN(t){kd=t}function ST(t){return kd.loadJS(t)}function iN(){return kd.recaptchaEnterpriseScript}function sN(){return kd.gapiScript}function oN(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class aN{constructor(){this.enterprise=new lN}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class lN{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const uN="recaptcha-enterprise",IT="NO_RECAPTCHA";class cN{constructor(e){this.type=uN,this.auth=fa(e)}async verify(e="verify",n=!1){async function r(s){if(!n){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,l)=>{BC(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new UC(c);return s.tenantId==null?s._agentRecaptchaConfig=d:s._tenantRecaptchaConfigs[s.tenantId]=d,o(d.siteKey)}}).catch(c=>{l(c)})})}function i(s,o,l){const c=window.grecaptcha;Iv(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(d=>{o(d)}).catch(()=>{o(IT)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new aN().execute("siteKey",{action:"verify"}):new Promise((s,o)=>{r(this.auth).then(l=>{if(!n&&Iv(window.grecaptcha))i(l,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=iN();c.length!==0&&(c+=l),ST(c).then(()=>{i(l,s,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function Pv(t,e,n,r=!1,i=!1){const s=new cN(t);let o;if(i)o=IT;else try{o=await s.verify(n)}catch{o=await s.verify(n,!0)}const l=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Rv(t,e,n,r,i){var s;if(!((s=t._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await Pv(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await Pv(t,e,n,n==="getOobCode");return r(t,l)}else return Promise.reject(o)})}/**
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
 */function dN(t,e){const n=Ss(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),s=n.getOptions();if(Ys(s,e??{}))return i;Br(i,"already-initialized")}return n.initialize({options:e})}function hN(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Ei);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function fN(t,e,n){const r=fa(t);Te(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=kT(e),{host:o,port:l}=mN(e),c=l===null?"":`:${l}`,d={url:`${s}//${o}${c}/`},f=Object.freeze({host:o,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){Te(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),Te(Ys(d,r.config.emulator)&&Ys(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,xi(o)?(Ed(`${s}//${o}${c}`),wd("Auth",!0)):pN()}function kT(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function mN(t){const e=kT(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:xv(r.substr(s.length+1))}}else{const[s,o]=r.split(":");return{host:s,port:xv(o)}}}function xv(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function pN(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class xp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return _i("not implemented")}_getIdTokenResponse(e){return _i("not implemented")}_linkToIdToken(e,n){return _i("not implemented")}_getReauthenticationResolver(e){return _i("not implemented")}}async function gN(t,e){return Is(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function yN(t,e){return Id(t,"POST","/v1/accounts:signInWithPassword",lo(t,e))}/**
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
 */async function vN(t,e){return Id(t,"POST","/v1/accounts:signInWithEmailLink",lo(t,e))}async function _N(t,e){return Id(t,"POST","/v1/accounts:signInWithEmailLink",lo(t,e))}/**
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
 */class Rl extends xp{constructor(e,n,r,i=null){super("password",r),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new Rl(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new Rl(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Rv(e,n,"signInWithPassword",yN);case"emailLink":return vN(e,{email:this._email,oobCode:this._password});default:Br(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Rv(e,r,"signUpPassword",gN);case"emailLink":return _N(e,{idToken:n,email:this._email,oobCode:this._password});default:Br(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function qo(t,e){return Id(t,"POST","/v1/accounts:signInWithIdp",lo(t,e))}/**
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
 */const EN="http://localhost";class Js extends xp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Js(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Br("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=n,s=Ap(n,["providerId","signInMethod"]);if(!r||!i)return null;const o=new Js(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return qo(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,qo(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,qo(e,n)}buildRequest(){const e={requestUri:EN,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Kl(n)}return e}}/**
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
 */function wN(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function TN(t){const e=$a(ja(t)).link,n=e?$a(ja(e)).deep_link_id:null,r=$a(ja(t)).deep_link_id;return(r?$a(ja(r)).link:null)||r||n||e||t}class Dp{constructor(e){var n,r,i,s,o,l;const c=$a(ja(e)),d=(n=c.apiKey)!==null&&n!==void 0?n:null,f=(r=c.oobCode)!==null&&r!==void 0?r:null,p=wN((i=c.mode)!==null&&i!==void 0?i:null);Te(d&&f&&p,"argument-error"),this.apiKey=d,this.operation=p,this.code=f,this.continueUrl=(s=c.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=c.lang)!==null&&o!==void 0?o:null,this.tenantId=(l=c.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const n=TN(e);try{return new Dp(n)}catch{return null}}}/**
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
 */class ma{constructor(){this.providerId=ma.PROVIDER_ID}static credential(e,n){return Rl._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=Dp.parseLink(n);return Te(r,"argument-error"),Rl._fromEmailAndCode(e,r.code,r.tenantId)}}ma.PROVIDER_ID="password";ma.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ma.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class bT{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Xl extends bT{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class ji extends Xl{constructor(){super("facebook.com")}static credential(e){return Js._fromParams({providerId:ji.PROVIDER_ID,signInMethod:ji.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return ji.credentialFromTaggedObject(e)}static credentialFromError(e){return ji.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return ji.credential(e.oauthAccessToken)}catch{return null}}}ji.FACEBOOK_SIGN_IN_METHOD="facebook.com";ji.PROVIDER_ID="facebook.com";/**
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
 */class Hi extends Xl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Js._fromParams({providerId:Hi.PROVIDER_ID,signInMethod:Hi.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Hi.credentialFromTaggedObject(e)}static credentialFromError(e){return Hi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Hi.credential(n,r)}catch{return null}}}Hi.GOOGLE_SIGN_IN_METHOD="google.com";Hi.PROVIDER_ID="google.com";/**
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
 */class Wi extends Xl{constructor(){super("github.com")}static credential(e){return Js._fromParams({providerId:Wi.PROVIDER_ID,signInMethod:Wi.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Wi.credentialFromTaggedObject(e)}static credentialFromError(e){return Wi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Wi.credential(e.oauthAccessToken)}catch{return null}}}Wi.GITHUB_SIGN_IN_METHOD="github.com";Wi.PROVIDER_ID="github.com";/**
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
 */class qi extends Xl{constructor(){super("twitter.com")}static credential(e,n){return Js._fromParams({providerId:qi.PROVIDER_ID,signInMethod:qi.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return qi.credentialFromTaggedObject(e)}static credentialFromError(e){return qi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return qi.credential(n,r)}catch{return null}}}qi.TWITTER_SIGN_IN_METHOD="twitter.com";qi.PROVIDER_ID="twitter.com";/**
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
 */class na{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,i=!1){const s=await Lr._fromIdTokenResponse(e,r,i),o=Dv(r);return new na({user:s,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const i=Dv(r);return new na({user:e,providerId:i,_tokenResponse:r,operationType:n})}}function Dv(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class Bc extends mr{constructor(e,n,r,i){var s;super(n.code,n.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,Bc.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,i){return new Bc(e,n,r,i)}}function AT(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Bc._fromErrorAndOperation(t,s,e,r):s})}async function SN(t,e,n=!1){const r=await Pl(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return na._forOperation(t,"link",r)}/**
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
 */async function IN(t,e,n=!1){const{auth:r}=t;if(or(r.app))return Promise.reject(os(r));const i="reauthenticate";try{const s=await Pl(t,AT(r,i,e,t),n);Te(s.idToken,r,"internal-error");const o=Pp(s.idToken);Te(o,r,"internal-error");const{sub:l}=o;return Te(t.uid===l,r,"user-mismatch"),na._forOperation(t,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Br(r,"user-mismatch"),s}}/**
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
 */async function CT(t,e,n=!1){if(or(t.app))return Promise.reject(os(t));const r="signIn",i=await AT(t,r,e),s=await na._fromIdTokenResponse(t,r,i);return n||await t._updateCurrentUser(s.user),s}async function kN(t,e){return CT(fa(t),e)}/**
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
 */async function bN(t){const e=fa(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function AN(t,e,n){return or(t.app)?Promise.reject(os(t)):kN(tt(t),ma.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&bN(t),r})}function CN(t,e,n,r){return tt(t).onIdTokenChanged(e,n,r)}function NN(t,e,n){return tt(t).beforeAuthStateChanged(e,n)}function PN(t,e,n,r){return tt(t).onAuthStateChanged(e,n,r)}function RN(t){return tt(t).signOut()}const $c="__sak";/**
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
 */class NT{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem($c,"1"),this.storage.removeItem($c),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const xN=1e3,DN=10;class PT extends NT{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=wT(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),i=this.localCache[n];r!==i&&e(n,i,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,l,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);YC()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,DN):i()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},xN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}PT.type="LOCAL";const ON=PT;/**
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
 */class RT extends NT{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}RT.type="SESSION";const xT=RT;/**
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
 */function MN(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class bd{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const r=new bd(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:i,data:s}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(o).map(async d=>d(n.origin,s)),c=await MN(l);n.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}bd.receivers=[];/**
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
 */function Op(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class LN{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((l,c)=>{const d=Op("",20);i.port1.start();const f=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(p){const g=p;if(g.data.eventId===d)switch(g.data.status){case"ack":clearTimeout(f),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(g.data.response);break;default:clearTimeout(f),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function ei(){return window}function VN(t){ei().location.href=t}/**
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
 */function DT(){return typeof ei().WorkerGlobalScope<"u"&&typeof ei().importScripts=="function"}async function zN(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function FN(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function UN(){return DT()?self:null}/**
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
 */const OT="firebaseLocalStorageDb",BN=1,jc="firebaseLocalStorage",MT="fbase_key";class Yl{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Ad(t,e){return t.transaction([jc],e?"readwrite":"readonly").objectStore(jc)}function $N(){const t=indexedDB.deleteDatabase(OT);return new Yl(t).toPromise()}function sm(){const t=indexedDB.open(OT,BN);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(jc,{keyPath:MT})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(jc)?e(r):(r.close(),await $N(),e(await sm()))})})}async function Ov(t,e,n){const r=Ad(t,!0).put({[MT]:e,value:n});return new Yl(r).toPromise()}async function jN(t,e){const n=Ad(t,!1).get(e),r=await new Yl(n).toPromise();return r===void 0?null:r.value}function Mv(t,e){const n=Ad(t,!0).delete(e);return new Yl(n).toPromise()}const HN=800,WN=3;class LT{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await sm(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>WN)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return DT()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=bd._getInstance(UN()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await zN(),!this.activeServiceWorker)return;this.sender=new LN(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||FN()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await sm();return await Ov(e,$c,"1"),await Mv(e,$c),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Ov(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>jN(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Mv(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=Ad(i,!1).getAll();return new Yl(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),HN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}LT.type="LOCAL";const qN=LT;new Ql(3e4,6e4);/**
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
 */function KN(t,e){return e?Ei(e):(Te(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class Mp extends xp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return qo(e,this._buildIdpRequest())}_linkToIdToken(e,n){return qo(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return qo(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function GN(t){return CT(t.auth,new Mp(t),t.bypassAuthState)}function QN(t){const{auth:e,user:n}=t;return Te(n,e,"internal-error"),IN(n,new Mp(t),t.bypassAuthState)}async function XN(t){const{auth:e,user:n}=t;return Te(n,e,"internal-error"),SN(n,new Mp(t),t.bypassAuthState)}/**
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
 */class VT{constructor(e,n,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:i,tenantId:s,error:o,type:l}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return GN;case"linkViaPopup":case"linkViaRedirect":return XN;case"reauthViaPopup":case"reauthViaRedirect":return QN;default:Br(this.auth,"internal-error")}}resolve(e){Ci(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ci(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const YN=new Ql(2e3,1e4);class Vo extends VT{constructor(e,n,r,i,s){super(e,n,i,s),this.provider=r,this.authWindow=null,this.pollId=null,Vo.currentPopupAction&&Vo.currentPopupAction.cancel(),Vo.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return Te(e,this.auth,"internal-error"),e}async onExecution(){Ci(this.filter.length===1,"Popup operations only handle one event");const e=Op();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Zr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Zr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Vo.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Zr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,YN.get())};e()}}Vo.currentPopupAction=null;/**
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
 */const JN="pendingRedirect",ic=new Map;class ZN extends VT{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=ic.get(this.auth._key());if(!e){try{const r=await eP(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}ic.set(this.auth._key(),e)}return this.bypassAuthState||ic.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function eP(t,e){const n=rP(e),r=nP(t);if(!await r._isAvailable())return!1;const i=await r._get(n)==="true";return await r._remove(n),i}function tP(t,e){ic.set(t._key(),e)}function nP(t){return Ei(t._redirectPersistence)}function rP(t){return rc(JN,t.config.apiKey,t.name)}async function iP(t,e,n=!1){if(or(t.app))return Promise.reject(os(t));const r=fa(t),i=KN(r,e),o=await new ZN(r,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const sP=10*60*1e3;class oP{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!aP(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!zT(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(Zr(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=sP&&this.cachedEventUids.clear(),this.cachedEventUids.has(Lv(e))}saveEventToCache(e){this.cachedEventUids.add(Lv(e)),this.lastProcessedEventTime=Date.now()}}function Lv(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function zT({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function aP(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return zT(t);default:return!1}}/**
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
 */async function lP(t,e={}){return Is(t,"GET","/v1/projects",e)}/**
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
 */const uP=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,cP=/^https?/;async function dP(t){if(t.config.emulator)return;const{authorizedDomains:e}=await lP(t);for(const n of e)try{if(hP(n))return}catch{}Br(t,"unauthorized-domain")}function hP(t){const e=rm(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!cP.test(n))return!1;if(uP.test(t))return r===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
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
 */const fP=new Ql(3e4,6e4);function Vv(){const t=ei().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function mP(t){return new Promise((e,n)=>{var r,i,s;function o(){Vv(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Vv(),n(Zr(t,"network-request-failed"))},timeout:fP.get()})}if(!((i=(r=ei().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=ei().gapi)===null||s===void 0)&&s.load)o();else{const l=oN("iframefcb");return ei()[l]=()=>{gapi.load?o():n(Zr(t,"network-request-failed"))},ST(`${sN()}?onload=${l}`).catch(c=>n(c))}}).catch(e=>{throw sc=null,e})}let sc=null;function pP(t){return sc=sc||mP(t),sc}/**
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
 */const gP=new Ql(5e3,15e3),yP="__/auth/iframe",vP="emulator/auth/iframe",_P={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},EP=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function wP(t){const e=t.config;Te(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Np(e,vP):`https://${t.config.authDomain}/${yP}`,r={apiKey:e.apiKey,appName:t.name,v:ao},i=EP.get(t.config.apiHost);i&&(r.eid=i);const s=t._getFrameworks();return s.length&&(r.fw=s.join(",")),`${n}?${Kl(r).slice(1)}`}async function TP(t){const e=await pP(t),n=ei().gapi;return Te(n,t,"internal-error"),e.open({where:document.body,url:wP(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:_P,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const o=Zr(t,"network-request-failed"),l=ei().setTimeout(()=>{s(o)},gP.get());function c(){ei().clearTimeout(l),i(r)}r.ping(c).then(c,()=>{s(o)})}))}/**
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
 */const SP={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},IP=500,kP=600,bP="_blank",AP="http://localhost";class zv{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function CP(t,e,n,r=IP,i=kP){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const c=Object.assign(Object.assign({},SP),{width:r.toString(),height:i.toString(),top:s,left:o}),d=On().toLowerCase();n&&(l=gT(d)?bP:n),mT(d)&&(e=e||AP,c.scrollbars="yes");const f=Object.entries(c).reduce((g,[T,N])=>`${g}${T}=${N},`,"");if(XC(d)&&l!=="_self")return NP(e||"",l),new zv(null);const p=window.open(e||"",l,f);Te(p,t,"popup-blocked");try{p.focus()}catch{}return new zv(p)}function NP(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const PP="__/auth/handler",RP="emulator/auth/handler",xP=encodeURIComponent("fac");async function Fv(t,e,n,r,i,s){Te(t.config.authDomain,t,"auth-domain-config-required"),Te(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:ao,eventId:i};if(e instanceof bT){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",pA(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,p]of Object.entries({}))o[f]=p}if(e instanceof Xl){const f=e.getScopes().filter(p=>p!=="");f.length>0&&(o.scopes=f.join(","))}t.tenantId&&(o.tid=t.tenantId);const l=o;for(const f of Object.keys(l))l[f]===void 0&&delete l[f];const c=await t._getAppCheckToken(),d=c?`#${xP}=${encodeURIComponent(c)}`:"";return`${DP(t)}?${Kl(l).slice(1)}${d}`}function DP({config:t}){return t.emulator?Np(t,RP):`https://${t.authDomain}/${PP}`}/**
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
 */const zh="webStorageSupport";class OP{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=xT,this._completeRedirectFn=iP,this._overrideRedirectResult=tP}async _openPopup(e,n,r,i){var s;Ci((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const o=await Fv(e,n,r,rm(),i);return CP(e,o,Op())}async _openRedirect(e,n,r,i){await this._originValidation(e);const s=await Fv(e,n,r,rm(),i);return VN(s),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:s}=this.eventManagers[n];return i?Promise.resolve(i):(Ci(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await TP(e),r=new oP(e);return n.register("authEvent",i=>(Te(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(zh,{type:zh},i=>{var s;const o=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[zh];o!==void 0&&n(!!o),Br(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=dP(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return wT()||pT()||Rp()}}const MP=OP;var Uv="@firebase/auth",Bv="1.10.8";/**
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
 */class LP{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){Te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function VP(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function zP(t){Jn(new Fn("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=r.options;Te(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:TT(t)},d=new nN(r,i,s,c);return hN(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Jn(new Fn("auth-internal",e=>{const n=fa(e.getProvider("auth").getImmediate());return(r=>new LP(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),un(Uv,Bv,VP(t)),un(Uv,Bv,"esm2017")}/**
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
 */const FP=5*60,UP=Yw("authIdTokenMaxAge")||FP;let $v=null;const BP=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>UP)return;const i=n==null?void 0:n.token;$v!==i&&($v=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function $P(t=Gl()){const e=Ss(t,"auth");if(e.isInitialized())return e.getImmediate();const n=dN(t,{popupRedirectResolver:MP,persistence:[qN,ON,xT]}),r=Yw("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const o=BP(s.toString());NN(n,o,()=>o(n.currentUser)),CN(n,l=>o(l))}}const i=Qw("auth");return i&&fN(n,`http://${i}`),n}function jP(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}rN({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=i=>{const s=Zr("internal-error");s.customData=i,n(s)},r.type="text/javascript",r.charset="UTF-8",jP().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});zP("Browser");var jv=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var as,FT;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,y){function w(){}w.prototype=y.prototype,E.D=y.prototype,E.prototype=new w,E.prototype.constructor=E,E.C=function(S,C,O){for(var I=Array(arguments.length-2),je=2;je<arguments.length;je++)I[je-2]=arguments[je];return y.prototype[C].apply(S,I)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,n),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(E,y,w){w||(w=0);var S=Array(16);if(typeof y=="string")for(var C=0;16>C;++C)S[C]=y.charCodeAt(w++)|y.charCodeAt(w++)<<8|y.charCodeAt(w++)<<16|y.charCodeAt(w++)<<24;else for(C=0;16>C;++C)S[C]=y[w++]|y[w++]<<8|y[w++]<<16|y[w++]<<24;y=E.g[0],w=E.g[1],C=E.g[2];var O=E.g[3],I=y+(O^w&(C^O))+S[0]+3614090360&4294967295;y=w+(I<<7&4294967295|I>>>25),I=O+(C^y&(w^C))+S[1]+3905402710&4294967295,O=y+(I<<12&4294967295|I>>>20),I=C+(w^O&(y^w))+S[2]+606105819&4294967295,C=O+(I<<17&4294967295|I>>>15),I=w+(y^C&(O^y))+S[3]+3250441966&4294967295,w=C+(I<<22&4294967295|I>>>10),I=y+(O^w&(C^O))+S[4]+4118548399&4294967295,y=w+(I<<7&4294967295|I>>>25),I=O+(C^y&(w^C))+S[5]+1200080426&4294967295,O=y+(I<<12&4294967295|I>>>20),I=C+(w^O&(y^w))+S[6]+2821735955&4294967295,C=O+(I<<17&4294967295|I>>>15),I=w+(y^C&(O^y))+S[7]+4249261313&4294967295,w=C+(I<<22&4294967295|I>>>10),I=y+(O^w&(C^O))+S[8]+1770035416&4294967295,y=w+(I<<7&4294967295|I>>>25),I=O+(C^y&(w^C))+S[9]+2336552879&4294967295,O=y+(I<<12&4294967295|I>>>20),I=C+(w^O&(y^w))+S[10]+4294925233&4294967295,C=O+(I<<17&4294967295|I>>>15),I=w+(y^C&(O^y))+S[11]+2304563134&4294967295,w=C+(I<<22&4294967295|I>>>10),I=y+(O^w&(C^O))+S[12]+1804603682&4294967295,y=w+(I<<7&4294967295|I>>>25),I=O+(C^y&(w^C))+S[13]+4254626195&4294967295,O=y+(I<<12&4294967295|I>>>20),I=C+(w^O&(y^w))+S[14]+2792965006&4294967295,C=O+(I<<17&4294967295|I>>>15),I=w+(y^C&(O^y))+S[15]+1236535329&4294967295,w=C+(I<<22&4294967295|I>>>10),I=y+(C^O&(w^C))+S[1]+4129170786&4294967295,y=w+(I<<5&4294967295|I>>>27),I=O+(w^C&(y^w))+S[6]+3225465664&4294967295,O=y+(I<<9&4294967295|I>>>23),I=C+(y^w&(O^y))+S[11]+643717713&4294967295,C=O+(I<<14&4294967295|I>>>18),I=w+(O^y&(C^O))+S[0]+3921069994&4294967295,w=C+(I<<20&4294967295|I>>>12),I=y+(C^O&(w^C))+S[5]+3593408605&4294967295,y=w+(I<<5&4294967295|I>>>27),I=O+(w^C&(y^w))+S[10]+38016083&4294967295,O=y+(I<<9&4294967295|I>>>23),I=C+(y^w&(O^y))+S[15]+3634488961&4294967295,C=O+(I<<14&4294967295|I>>>18),I=w+(O^y&(C^O))+S[4]+3889429448&4294967295,w=C+(I<<20&4294967295|I>>>12),I=y+(C^O&(w^C))+S[9]+568446438&4294967295,y=w+(I<<5&4294967295|I>>>27),I=O+(w^C&(y^w))+S[14]+3275163606&4294967295,O=y+(I<<9&4294967295|I>>>23),I=C+(y^w&(O^y))+S[3]+4107603335&4294967295,C=O+(I<<14&4294967295|I>>>18),I=w+(O^y&(C^O))+S[8]+1163531501&4294967295,w=C+(I<<20&4294967295|I>>>12),I=y+(C^O&(w^C))+S[13]+2850285829&4294967295,y=w+(I<<5&4294967295|I>>>27),I=O+(w^C&(y^w))+S[2]+4243563512&4294967295,O=y+(I<<9&4294967295|I>>>23),I=C+(y^w&(O^y))+S[7]+1735328473&4294967295,C=O+(I<<14&4294967295|I>>>18),I=w+(O^y&(C^O))+S[12]+2368359562&4294967295,w=C+(I<<20&4294967295|I>>>12),I=y+(w^C^O)+S[5]+4294588738&4294967295,y=w+(I<<4&4294967295|I>>>28),I=O+(y^w^C)+S[8]+2272392833&4294967295,O=y+(I<<11&4294967295|I>>>21),I=C+(O^y^w)+S[11]+1839030562&4294967295,C=O+(I<<16&4294967295|I>>>16),I=w+(C^O^y)+S[14]+4259657740&4294967295,w=C+(I<<23&4294967295|I>>>9),I=y+(w^C^O)+S[1]+2763975236&4294967295,y=w+(I<<4&4294967295|I>>>28),I=O+(y^w^C)+S[4]+1272893353&4294967295,O=y+(I<<11&4294967295|I>>>21),I=C+(O^y^w)+S[7]+4139469664&4294967295,C=O+(I<<16&4294967295|I>>>16),I=w+(C^O^y)+S[10]+3200236656&4294967295,w=C+(I<<23&4294967295|I>>>9),I=y+(w^C^O)+S[13]+681279174&4294967295,y=w+(I<<4&4294967295|I>>>28),I=O+(y^w^C)+S[0]+3936430074&4294967295,O=y+(I<<11&4294967295|I>>>21),I=C+(O^y^w)+S[3]+3572445317&4294967295,C=O+(I<<16&4294967295|I>>>16),I=w+(C^O^y)+S[6]+76029189&4294967295,w=C+(I<<23&4294967295|I>>>9),I=y+(w^C^O)+S[9]+3654602809&4294967295,y=w+(I<<4&4294967295|I>>>28),I=O+(y^w^C)+S[12]+3873151461&4294967295,O=y+(I<<11&4294967295|I>>>21),I=C+(O^y^w)+S[15]+530742520&4294967295,C=O+(I<<16&4294967295|I>>>16),I=w+(C^O^y)+S[2]+3299628645&4294967295,w=C+(I<<23&4294967295|I>>>9),I=y+(C^(w|~O))+S[0]+4096336452&4294967295,y=w+(I<<6&4294967295|I>>>26),I=O+(w^(y|~C))+S[7]+1126891415&4294967295,O=y+(I<<10&4294967295|I>>>22),I=C+(y^(O|~w))+S[14]+2878612391&4294967295,C=O+(I<<15&4294967295|I>>>17),I=w+(O^(C|~y))+S[5]+4237533241&4294967295,w=C+(I<<21&4294967295|I>>>11),I=y+(C^(w|~O))+S[12]+1700485571&4294967295,y=w+(I<<6&4294967295|I>>>26),I=O+(w^(y|~C))+S[3]+2399980690&4294967295,O=y+(I<<10&4294967295|I>>>22),I=C+(y^(O|~w))+S[10]+4293915773&4294967295,C=O+(I<<15&4294967295|I>>>17),I=w+(O^(C|~y))+S[1]+2240044497&4294967295,w=C+(I<<21&4294967295|I>>>11),I=y+(C^(w|~O))+S[8]+1873313359&4294967295,y=w+(I<<6&4294967295|I>>>26),I=O+(w^(y|~C))+S[15]+4264355552&4294967295,O=y+(I<<10&4294967295|I>>>22),I=C+(y^(O|~w))+S[6]+2734768916&4294967295,C=O+(I<<15&4294967295|I>>>17),I=w+(O^(C|~y))+S[13]+1309151649&4294967295,w=C+(I<<21&4294967295|I>>>11),I=y+(C^(w|~O))+S[4]+4149444226&4294967295,y=w+(I<<6&4294967295|I>>>26),I=O+(w^(y|~C))+S[11]+3174756917&4294967295,O=y+(I<<10&4294967295|I>>>22),I=C+(y^(O|~w))+S[2]+718787259&4294967295,C=O+(I<<15&4294967295|I>>>17),I=w+(O^(C|~y))+S[9]+3951481745&4294967295,E.g[0]=E.g[0]+y&4294967295,E.g[1]=E.g[1]+(C+(I<<21&4294967295|I>>>11))&4294967295,E.g[2]=E.g[2]+C&4294967295,E.g[3]=E.g[3]+O&4294967295}r.prototype.u=function(E,y){y===void 0&&(y=E.length);for(var w=y-this.blockSize,S=this.B,C=this.h,O=0;O<y;){if(C==0)for(;O<=w;)i(this,E,O),O+=this.blockSize;if(typeof E=="string"){for(;O<y;)if(S[C++]=E.charCodeAt(O++),C==this.blockSize){i(this,S),C=0;break}}else for(;O<y;)if(S[C++]=E[O++],C==this.blockSize){i(this,S),C=0;break}}this.h=C,this.o+=y},r.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var y=1;y<E.length-8;++y)E[y]=0;var w=8*this.o;for(y=E.length-8;y<E.length;++y)E[y]=w&255,w/=256;for(this.u(E),E=Array(16),y=w=0;4>y;++y)for(var S=0;32>S;S+=8)E[w++]=this.g[y]>>>S&255;return E};function s(E,y){var w=l;return Object.prototype.hasOwnProperty.call(w,E)?w[E]:w[E]=y(E)}function o(E,y){this.h=y;for(var w=[],S=!0,C=E.length-1;0<=C;C--){var O=E[C]|0;S&&O==y||(w[C]=O,S=!1)}this.g=w}var l={};function c(E){return-128<=E&&128>E?s(E,function(y){return new o([y|0],0>y?-1:0)}):new o([E|0],0>E?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return p;if(0>E)return z(d(-E));for(var y=[],w=1,S=0;E>=w;S++)y[S]=E/w|0,w*=4294967296;return new o(y,0)}function f(E,y){if(E.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(E.charAt(0)=="-")return z(f(E.substring(1),y));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=d(Math.pow(y,8)),S=p,C=0;C<E.length;C+=8){var O=Math.min(8,E.length-C),I=parseInt(E.substring(C,C+O),y);8>O?(O=d(Math.pow(y,O)),S=S.j(O).add(d(I))):(S=S.j(w),S=S.add(d(I)))}return S}var p=c(0),g=c(1),T=c(16777216);t=o.prototype,t.m=function(){if(D(this))return-z(this).m();for(var E=0,y=1,w=0;w<this.g.length;w++){var S=this.i(w);E+=(0<=S?S:4294967296+S)*y,y*=4294967296}return E},t.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(N(this))return"0";if(D(this))return"-"+z(this).toString(E);for(var y=d(Math.pow(E,6)),w=this,S="";;){var C=L(w,y).g;w=k(w,C.j(y));var O=((0<w.g.length?w.g[0]:w.h)>>>0).toString(E);if(w=C,N(w))return O+S;for(;6>O.length;)O="0"+O;S=O+S}},t.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function N(E){if(E.h!=0)return!1;for(var y=0;y<E.g.length;y++)if(E.g[y]!=0)return!1;return!0}function D(E){return E.h==-1}t.l=function(E){return E=k(this,E),D(E)?-1:N(E)?0:1};function z(E){for(var y=E.g.length,w=[],S=0;S<y;S++)w[S]=~E.g[S];return new o(w,~E.h).add(g)}t.abs=function(){return D(this)?z(this):this},t.add=function(E){for(var y=Math.max(this.g.length,E.g.length),w=[],S=0,C=0;C<=y;C++){var O=S+(this.i(C)&65535)+(E.i(C)&65535),I=(O>>>16)+(this.i(C)>>>16)+(E.i(C)>>>16);S=I>>>16,O&=65535,I&=65535,w[C]=I<<16|O}return new o(w,w[w.length-1]&-2147483648?-1:0)};function k(E,y){return E.add(z(y))}t.j=function(E){if(N(this)||N(E))return p;if(D(this))return D(E)?z(this).j(z(E)):z(z(this).j(E));if(D(E))return z(this.j(z(E)));if(0>this.l(T)&&0>E.l(T))return d(this.m()*E.m());for(var y=this.g.length+E.g.length,w=[],S=0;S<2*y;S++)w[S]=0;for(S=0;S<this.g.length;S++)for(var C=0;C<E.g.length;C++){var O=this.i(S)>>>16,I=this.i(S)&65535,je=E.i(C)>>>16,nt=E.i(C)&65535;w[2*S+2*C]+=I*nt,_(w,2*S+2*C),w[2*S+2*C+1]+=O*nt,_(w,2*S+2*C+1),w[2*S+2*C+1]+=I*je,_(w,2*S+2*C+1),w[2*S+2*C+2]+=O*je,_(w,2*S+2*C+2)}for(S=0;S<y;S++)w[S]=w[2*S+1]<<16|w[2*S];for(S=y;S<2*y;S++)w[S]=0;return new o(w,0)};function _(E,y){for(;(E[y]&65535)!=E[y];)E[y+1]+=E[y]>>>16,E[y]&=65535,y++}function A(E,y){this.g=E,this.h=y}function L(E,y){if(N(y))throw Error("division by zero");if(N(E))return new A(p,p);if(D(E))return y=L(z(E),y),new A(z(y.g),z(y.h));if(D(y))return y=L(E,z(y)),new A(z(y.g),y.h);if(30<E.g.length){if(D(E)||D(y))throw Error("slowDivide_ only works with positive integers.");for(var w=g,S=y;0>=S.l(E);)w=F(w),S=F(S);var C=$(w,1),O=$(S,1);for(S=$(S,2),w=$(w,2);!N(S);){var I=O.add(S);0>=I.l(E)&&(C=C.add(w),O=I),S=$(S,1),w=$(w,1)}return y=k(E,C.j(y)),new A(C,y)}for(C=p;0<=E.l(y);){for(w=Math.max(1,Math.floor(E.m()/y.m())),S=Math.ceil(Math.log(w)/Math.LN2),S=48>=S?1:Math.pow(2,S-48),O=d(w),I=O.j(y);D(I)||0<I.l(E);)w-=S,O=d(w),I=O.j(y);N(O)&&(O=g),C=C.add(O),E=k(E,I)}return new A(C,E)}t.A=function(E){return L(this,E).h},t.and=function(E){for(var y=Math.max(this.g.length,E.g.length),w=[],S=0;S<y;S++)w[S]=this.i(S)&E.i(S);return new o(w,this.h&E.h)},t.or=function(E){for(var y=Math.max(this.g.length,E.g.length),w=[],S=0;S<y;S++)w[S]=this.i(S)|E.i(S);return new o(w,this.h|E.h)},t.xor=function(E){for(var y=Math.max(this.g.length,E.g.length),w=[],S=0;S<y;S++)w[S]=this.i(S)^E.i(S);return new o(w,this.h^E.h)};function F(E){for(var y=E.g.length+1,w=[],S=0;S<y;S++)w[S]=E.i(S)<<1|E.i(S-1)>>>31;return new o(w,E.h)}function $(E,y){var w=y>>5;y%=32;for(var S=E.g.length-w,C=[],O=0;O<S;O++)C[O]=0<y?E.i(O+w)>>>y|E.i(O+w+1)<<32-y:E.i(O+w);return new o(C,E.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,FT=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=f,as=o}).apply(typeof jv<"u"?jv:typeof self<"u"?self:typeof window<"u"?window:{});var Ru=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var UT,Ha,BT,oc,om,$T,jT,HT;(function(){var t,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,m){return a==Array.prototype||a==Object.prototype||(a[h]=m.value),a};function n(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ru=="object"&&Ru];for(var h=0;h<a.length;++h){var m=a[h];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var r=n(this);function i(a,h){if(h)e:{var m=r;a=a.split(".");for(var v=0;v<a.length-1;v++){var V=a[v];if(!(V in m))break e;m=m[V]}a=a[a.length-1],v=m[a],h=h(v),h!=v&&h!=null&&e(m,a,{configurable:!0,writable:!0,value:h})}}function s(a,h){a instanceof String&&(a+="");var m=0,v=!1,V={next:function(){if(!v&&m<a.length){var B=m++;return{value:h(B,a[B]),done:!1}}return v=!0,{done:!0,value:void 0}}};return V[Symbol.iterator]=function(){return V},V}i("Array.prototype.values",function(a){return a||function(){return s(this,function(h,m){return m})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function c(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function d(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function f(a,h,m){return a.call.apply(a.bind,arguments)}function p(a,h,m){if(!a)throw Error();if(2<arguments.length){var v=Array.prototype.slice.call(arguments,2);return function(){var V=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(V,v),a.apply(h,V)}}return function(){return a.apply(h,arguments)}}function g(a,h,m){return g=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:p,g.apply(null,arguments)}function T(a,h){var m=Array.prototype.slice.call(arguments,1);return function(){var v=m.slice();return v.push.apply(v,arguments),a.apply(this,v)}}function N(a,h){function m(){}m.prototype=h.prototype,a.aa=h.prototype,a.prototype=new m,a.prototype.constructor=a,a.Qb=function(v,V,B){for(var ee=Array(arguments.length-2),ct=2;ct<arguments.length;ct++)ee[ct-2]=arguments[ct];return h.prototype[V].apply(v,ee)}}function D(a){const h=a.length;if(0<h){const m=Array(h);for(let v=0;v<h;v++)m[v]=a[v];return m}return[]}function z(a,h){for(let m=1;m<arguments.length;m++){const v=arguments[m];if(c(v)){const V=a.length||0,B=v.length||0;a.length=V+B;for(let ee=0;ee<B;ee++)a[V+ee]=v[ee]}else a.push(v)}}class k{constructor(h,m){this.i=h,this.j=m,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function _(a){return/^[\s\xa0]*$/.test(a)}function A(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function L(a){return L[" "](a),a}L[" "]=function(){};var F=A().indexOf("Gecko")!=-1&&!(A().toLowerCase().indexOf("webkit")!=-1&&A().indexOf("Edge")==-1)&&!(A().indexOf("Trident")!=-1||A().indexOf("MSIE")!=-1)&&A().indexOf("Edge")==-1;function $(a,h,m){for(const v in a)h.call(m,a[v],v,a)}function E(a,h){for(const m in a)h.call(void 0,a[m],m,a)}function y(a){const h={};for(const m in a)h[m]=a[m];return h}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function S(a,h){let m,v;for(let V=1;V<arguments.length;V++){v=arguments[V];for(m in v)a[m]=v[m];for(let B=0;B<w.length;B++)m=w[B],Object.prototype.hasOwnProperty.call(v,m)&&(a[m]=v[m])}}function C(a){var h=1;a=a.split(":");const m=[];for(;0<h&&a.length;)m.push(a.shift()),h--;return a.length&&m.push(a.join(":")),m}function O(a){l.setTimeout(()=>{throw a},0)}function I(){var a=ne;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class je{constructor(){this.h=this.g=null}add(h,m){const v=nt.get();v.set(h,m),this.h?this.h.next=v:this.g=v,this.h=v}}var nt=new k(()=>new _e,a=>a.reset());class _e{constructor(){this.next=this.g=this.h=null}set(h,m){this.h=h,this.g=m,this.next=null}reset(){this.next=this.g=this.h=null}}let de,H=!1,ne=new je,ce=()=>{const a=l.Promise.resolve(void 0);de=()=>{a.then(ve)}};var ve=()=>{for(var a;a=I();){try{a.h.call(a.g)}catch(m){O(m)}var h=nt;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}H=!1};function le(){this.s=this.s,this.C=this.C}le.prototype.s=!1,le.prototype.ma=function(){this.s||(this.s=!0,this.N())},le.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function be(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}be.prototype.h=function(){this.defaultPrevented=!0};var Le=function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const m=()=>{};l.addEventListener("test",m,h),l.removeEventListener("test",m,h)}catch{}return a}();function gt(a,h){if(be.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var m=this.type=a.type,v=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(F){e:{try{L(h.nodeName);var V=!0;break e}catch{}V=!1}V||(h=null)}}else m=="mouseover"?h=a.fromElement:m=="mouseout"&&(h=a.toElement);this.relatedTarget=h,v?(this.clientX=v.clientX!==void 0?v.clientX:v.pageX,this.clientY=v.clientY!==void 0?v.clientY:v.pageY,this.screenX=v.screenX||0,this.screenY=v.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:Ie[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&gt.aa.h.call(this)}}N(gt,be);var Ie={2:"touch",3:"pen",4:"mouse"};gt.prototype.h=function(){gt.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var we="closure_listenable_"+(1e6*Math.random()|0),wn=0;function Zn(a,h,m,v,V){this.listener=a,this.proxy=null,this.src=h,this.type=m,this.capture=!!v,this.ha=V,this.key=++wn,this.da=this.fa=!1}function Ge(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Pt(a){this.src=a,this.g={},this.h=0}Pt.prototype.add=function(a,h,m,v,V){var B=a.toString();a=this.g[B],a||(a=this.g[B]=[],this.h++);var ee=Qt(a,h,v,V);return-1<ee?(h=a[ee],m||(h.fa=!1)):(h=new Zn(h,this.src,B,!!v,V),h.fa=m,a.push(h)),h};function kt(a,h){var m=h.type;if(m in a.g){var v=a.g[m],V=Array.prototype.indexOf.call(v,h,void 0),B;(B=0<=V)&&Array.prototype.splice.call(v,V,1),B&&(Ge(h),a.g[m].length==0&&(delete a.g[m],a.h--))}}function Qt(a,h,m,v){for(var V=0;V<a.length;++V){var B=a[V];if(!B.da&&B.listener==h&&B.capture==!!m&&B.ha==v)return V}return-1}var dt="closure_lm_"+(1e6*Math.random()|0),Xt={};function zt(a,h,m,v,V){if(Array.isArray(h)){for(var B=0;B<h.length;B++)zt(a,h[B],m,v,V);return null}return m=U(m),a&&a[we]?a.K(h,m,d(v)?!!v.capture:!1,V):jt(a,h,m,!1,v,V)}function jt(a,h,m,v,V,B){if(!h)throw Error("Invalid event type");var ee=d(V)?!!V.capture:!!V,ct=Rt(a);if(ct||(a[dt]=ct=new Pt(a)),m=ct.add(h,m,v,ee,B),m.proxy)return m;if(v=Yt(),m.proxy=v,v.src=a,v.listener=m,a.addEventListener)Le||(V=ee),V===void 0&&(V=!1),a.addEventListener(h.toString(),v,V);else if(a.attachEvent)a.attachEvent(Ee(h.toString()),v);else if(a.addListener&&a.removeListener)a.addListener(v);else throw Error("addEventListener and attachEvent are unavailable.");return m}function Yt(){function a(m){return h.call(a.src,a.listener,m)}const h=St;return a}function Jt(a,h,m,v,V){if(Array.isArray(h))for(var B=0;B<h.length;B++)Jt(a,h[B],m,v,V);else v=d(v)?!!v.capture:!!v,m=U(m),a&&a[we]?(a=a.i,h=String(h).toString(),h in a.g&&(B=a.g[h],m=Qt(B,m,v,V),-1<m&&(Ge(B[m]),Array.prototype.splice.call(B,m,1),B.length==0&&(delete a.g[h],a.h--)))):a&&(a=Rt(a))&&(h=a.g[h.toString()],a=-1,h&&(a=Qt(h,m,v,V)),(m=-1<a?h[a]:null)&&rt(m))}function rt(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[we])kt(h.i,a);else{var m=a.type,v=a.proxy;h.removeEventListener?h.removeEventListener(m,v,a.capture):h.detachEvent?h.detachEvent(Ee(m),v):h.addListener&&h.removeListener&&h.removeListener(v),(m=Rt(h))?(kt(m,a),m.h==0&&(m.src=null,h[dt]=null)):Ge(a)}}}function Ee(a){return a in Xt?Xt[a]:Xt[a]="on"+a}function St(a,h){if(a.da)a=!0;else{h=new gt(h,this);var m=a.listener,v=a.ha||a.src;a.fa&&rt(a),a=m.call(v,h)}return a}function Rt(a){return a=a[dt],a instanceof Pt?a:null}var ht="__closure_events_fn_"+(1e9*Math.random()>>>0);function U(a){return typeof a=="function"?a:(a[ht]||(a[ht]=function(h){return a.handleEvent(h)}),a[ht])}function X(){le.call(this),this.i=new Pt(this),this.M=this,this.F=null}N(X,le),X.prototype[we]=!0,X.prototype.removeEventListener=function(a,h,m,v){Jt(this,a,h,m,v)};function te(a,h){var m,v=a.F;if(v)for(m=[];v;v=v.F)m.push(v);if(a=a.M,v=h.type||h,typeof h=="string")h=new be(h,a);else if(h instanceof be)h.target=h.target||a;else{var V=h;h=new be(v,a),S(h,V)}if(V=!0,m)for(var B=m.length-1;0<=B;B--){var ee=h.g=m[B];V=pe(ee,v,!0,h)&&V}if(ee=h.g=a,V=pe(ee,v,!0,h)&&V,V=pe(ee,v,!1,h)&&V,m)for(B=0;B<m.length;B++)ee=h.g=m[B],V=pe(ee,v,!1,h)&&V}X.prototype.N=function(){if(X.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var m=a.g[h],v=0;v<m.length;v++)Ge(m[v]);delete a.g[h],a.h--}}this.F=null},X.prototype.K=function(a,h,m,v){return this.i.add(String(a),h,!1,m,v)},X.prototype.L=function(a,h,m,v){return this.i.add(String(a),h,!0,m,v)};function pe(a,h,m,v){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var V=!0,B=0;B<h.length;++B){var ee=h[B];if(ee&&!ee.da&&ee.capture==m){var ct=ee.listener,mn=ee.ha||ee.src;ee.fa&&kt(a.i,ee),V=ct.call(mn,v)!==!1&&V}}return V&&!v.defaultPrevented}function Ce(a,h,m){if(typeof a=="function")m&&(a=g(a,m));else if(a&&typeof a.handleEvent=="function")a=g(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:l.setTimeout(a,h||0)}function R(a){a.g=Ce(()=>{a.g=null,a.i&&(a.i=!1,R(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class J extends le{constructor(h,m){super(),this.m=h,this.l=m,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:R(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ke(a){le.call(this),this.h=a,this.g={}}N(ke,le);var me=[];function it(a){$(a.g,function(h,m){this.g.hasOwnProperty(m)&&rt(h)},a),a.g={}}ke.prototype.N=function(){ke.aa.N.call(this),it(this)},ke.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var yt=l.JSON.stringify,sn=l.JSON.parse,ot=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function cn(){}cn.prototype.h=null;function $n(a){return a.h||(a.h=a.i())}function Re(){}var dn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Tn(){be.call(this,"d")}N(Tn,be);function pr(){be.call(this,"c")}N(pr,be);var Zt={},er=null;function gr(){return er=er||new X}Zt.La="serverreachability";function jr(a){be.call(this,Zt.La,a)}N(jr,be);function x(a){const h=gr();te(h,new jr(h))}Zt.STAT_EVENT="statevent";function G(a,h){be.call(this,Zt.STAT_EVENT,a),this.stat=h}N(G,be);function q(a){const h=gr();te(h,new G(h,a))}Zt.Ma="timingevent";function ie(a,h){be.call(this,Zt.Ma,a),this.size=h}N(ie,be);function re(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},h)}function he(){this.g=!0}he.prototype.xa=function(){this.g=!1};function qe(a,h,m,v,V,B){a.info(function(){if(a.g)if(B)for(var ee="",ct=B.split("&"),mn=0;mn<ct.length;mn++){var Ke=ct[mn].split("=");if(1<Ke.length){var In=Ke[0];Ke=Ke[1];var kn=In.split("_");ee=2<=kn.length&&kn[1]=="type"?ee+(In+"="+Ke+"&"):ee+(In+"=redacted&")}}else ee=null;else ee=B;return"XMLHTTP REQ ("+v+") [attempt "+V+"]: "+h+`
`+m+`
`+ee})}function xe(a,h,m,v,V,B,ee){a.info(function(){return"XMLHTTP RESP ("+v+") [ attempt "+V+"]: "+h+`
`+m+`
`+B+" "+ee})}function Qe(a,h,m,v){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+yr(a,m)+(v?" "+v:"")})}function hn(a,h){a.info(function(){return"TIMEOUT: "+h})}he.prototype.info=function(){};function yr(a,h){if(!a.g)return h;if(!h)return null;try{var m=JSON.parse(h);if(m){for(a=0;a<m.length;a++)if(Array.isArray(m[a])){var v=m[a];if(!(2>v.length)){var V=v[1];if(Array.isArray(V)&&!(1>V.length)){var B=V[0];if(B!="noop"&&B!="stop"&&B!="close")for(var ee=1;ee<V.length;ee++)V[ee]=""}}}}return yt(m)}catch{return h}}var Hr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},tr={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Nr;function vr(){}N(vr,cn),vr.prototype.g=function(){return new XMLHttpRequest},vr.prototype.i=function(){return{}},Nr=new vr;function _r(a,h,m,v){this.j=a,this.i=h,this.l=m,this.R=v||1,this.U=new ke(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new fo}function fo(){this.i=null,this.g="",this.h=!1}var mo={},ai={};function Di(a,h,m){a.L=1,a.v=po(fn(h)),a.m=m,a.P=!0,li(a,null)}function li(a,h){a.F=Date.now(),se(a),a.A=fn(a.v);var m=a.A,v=a.R;Array.isArray(v)||(v=[String(v)]),Og(m.i,"t",v),a.C=0,m=a.j.J,a.h=new fo,a.g=Jg(a.j,m?h:null,!a.m),0<a.O&&(a.M=new J(g(a.Y,a,a.g),a.O)),h=a.U,m=a.g,v=a.ca;var V="readystatechange";Array.isArray(V)||(V&&(me[0]=V.toString()),V=me);for(var B=0;B<V.length;B++){var ee=zt(m,V[B],v||h.handleEvent,!1,h.h||h);if(!ee)break;h.g[ee.key]=ee}h=a.H?y(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),x(),qe(a.i,a.u,a.A,a.l,a.R,a.m)}_r.prototype.ca=function(a){a=a.target;const h=this.M;h&&ci(a)==3?h.j():this.Y(a)},_r.prototype.Y=function(a){try{if(a==this.g)e:{const kn=ci(this.g);var h=this.g.Ba();const vo=this.g.Z();if(!(3>kn)&&(kn!=3||this.g&&(this.h.h||this.g.oa()||Bg(this.g)))){this.J||kn!=4||h==7||(h==8||0>=vo?x(3):x(2)),at(this);var m=this.g.Z();this.X=m;t:if(Wr(this)){var v=Bg(this.g);a="";var V=v.length,B=ci(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){en(this),vt(this);var ee="";break t}this.h.i=new l.TextDecoder}for(h=0;h<V;h++)this.h.h=!0,a+=this.h.i.decode(v[h],{stream:!(B&&h==V-1)});v.length=0,this.h.g+=a,this.C=0,ee=this.h.g}else ee=this.g.oa();if(this.o=m==200,xe(this.i,this.u,this.A,this.l,this.R,kn,m),this.o){if(this.T&&!this.K){t:{if(this.g){var ct,mn=this.g;if((ct=mn.g?mn.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!_(ct)){var Ke=ct;break t}}Ke=null}if(m=Ke)Qe(this.i,this.l,m,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,nr(this,m);else{this.o=!1,this.s=3,q(12),en(this),vt(this);break e}}if(this.P){m=!0;let Rr;for(;!this.J&&this.C<ee.length;)if(Rr=M(this,ee),Rr==ai){kn==4&&(this.s=4,q(14),m=!1),Qe(this.i,this.l,null,"[Incomplete Response]");break}else if(Rr==mo){this.s=4,q(15),Qe(this.i,this.l,ee,"[Invalid Chunk]"),m=!1;break}else Qe(this.i,this.l,Rr,null),nr(this,Rr);if(Wr(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),kn!=4||ee.length!=0||this.h.h||(this.s=1,q(16),m=!1),this.o=this.o&&m,!m)Qe(this.i,this.l,ee,"[Invalid Chunked Response]"),en(this),vt(this);else if(0<ee.length&&!this.W){this.W=!0;var In=this.j;In.g==this&&In.ba&&!In.M&&(In.j.info("Great, no buffering proxy detected. Bytes received: "+ee.length),rh(In),In.M=!0,q(11))}}else Qe(this.i,this.l,ee,null),nr(this,ee);kn==4&&en(this),this.o&&!this.J&&(kn==4?Gg(this.j,this):(this.o=!1,se(this)))}else bI(this.g),m==400&&0<ee.indexOf("Unknown SID")?(this.s=3,q(12)):(this.s=0,q(13)),en(this),vt(this)}}}catch{}finally{}};function Wr(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function M(a,h){var m=a.C,v=h.indexOf(`
`,m);return v==-1?ai:(m=Number(h.substring(m,v)),isNaN(m)?mo:(v+=1,v+m>h.length?ai:(h=h.slice(v,v+m),a.C=v+m,h)))}_r.prototype.cancel=function(){this.J=!0,en(this)};function se(a){a.S=Date.now()+a.I,Ne(a,a.I)}function Ne(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=re(g(a.ba,a),h)}function at(a){a.B&&(l.clearTimeout(a.B),a.B=null)}_r.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(hn(this.i,this.A),this.L!=2&&(x(),q(17)),en(this),this.s=2,vt(this)):Ne(this,this.S-a)};function vt(a){a.j.G==0||a.J||Gg(a.j,a)}function en(a){at(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,it(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function nr(a,h){try{var m=a.j;if(m.G!=0&&(m.g==a||De(m.h,a))){if(!a.K&&De(m.h,a)&&m.G==3){try{var v=m.Da.g.parse(h)}catch{v=null}if(Array.isArray(v)&&v.length==3){var V=v;if(V[0]==0){e:if(!m.u){if(m.g)if(m.g.F+3e3<a.F)cu(m),lu(m);else break e;nh(m),q(18)}}else m.za=V[1],0<m.za-m.T&&37500>V[2]&&m.F&&m.v==0&&!m.C&&(m.C=re(g(m.Za,m),6e3));if(1>=Z(m.h)&&m.ca){try{m.ca()}catch{}m.ca=void 0}}else xs(m,11)}else if((a.K||m.g==a)&&cu(m),!_(h))for(V=m.Da.g.parse(h),h=0;h<V.length;h++){let Ke=V[h];if(m.T=Ke[0],Ke=Ke[1],m.G==2)if(Ke[0]=="c"){m.K=Ke[1],m.ia=Ke[2];const In=Ke[3];In!=null&&(m.la=In,m.j.info("VER="+m.la));const kn=Ke[4];kn!=null&&(m.Aa=kn,m.j.info("SVER="+m.Aa));const vo=Ke[5];vo!=null&&typeof vo=="number"&&0<vo&&(v=1.5*vo,m.L=v,m.j.info("backChannelRequestTimeoutMs_="+v)),v=m;const Rr=a.g;if(Rr){const hu=Rr.g?Rr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(hu){var B=v.h;B.g||hu.indexOf("spdy")==-1&&hu.indexOf("quic")==-1&&hu.indexOf("h2")==-1||(B.j=B.l,B.g=new Set,B.h&&(He(B,B.h),B.h=null))}if(v.D){const ih=Rr.g?Rr.g.getResponseHeader("X-HTTP-Session-Id"):null;ih&&(v.ya=ih,ut(v.I,v.D,ih))}}m.G=3,m.l&&m.l.ua(),m.ba&&(m.R=Date.now()-a.F,m.j.info("Handshake RTT: "+m.R+"ms")),v=m;var ee=a;if(v.qa=Yg(v,v.J?v.ia:null,v.W),ee.K){Y(v.h,ee);var ct=ee,mn=v.L;mn&&(ct.I=mn),ct.B&&(at(ct),se(ct)),v.g=ee}else qg(v);0<m.i.length&&uu(m)}else Ke[0]!="stop"&&Ke[0]!="close"||xs(m,7);else m.G==3&&(Ke[0]=="stop"||Ke[0]=="close"?Ke[0]=="stop"?xs(m,7):th(m):Ke[0]!="noop"&&m.l&&m.l.ta(Ke),m.v=0)}}x(4)}catch{}}var rr=class{constructor(a,h){this.g=a,this.map=h}};function b(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function K(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Z(a){return a.h?1:a.g?a.g.size:0}function De(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function He(a,h){a.g?a.g.add(h):a.h=h}function Y(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}b.prototype.cancel=function(){if(this.i=Je(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function Je(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const m of a.g.values())h=h.concat(m.D);return h}return D(a.i)}function lt(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(c(a)){for(var h=[],m=a.length,v=0;v<m;v++)h.push(a[v]);return h}h=[],m=0;for(v in a)h[m++]=a[v];return h}function fe(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(c(a)||typeof a=="string"){var h=[];a=a.length;for(var m=0;m<a;m++)h.push(m);return h}h=[],m=0;for(const v in a)h[m++]=v;return h}}}function Oe(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(c(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var m=fe(a),v=lt(a),V=v.length,B=0;B<V;B++)h.call(void 0,v[B],m&&m[B],a)}var Pr=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ui(a,h){if(a){a=a.split("&");for(var m=0;m<a.length;m++){var v=a[m].indexOf("="),V=null;if(0<=v){var B=a[m].substring(0,v);V=a[m].substring(v+1)}else B=a[m];h(B,V?decodeURIComponent(V.replace(/\+/g," ")):"")}}}function Sn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Sn){this.h=a.h,_t(this,a.j),this.o=a.o,this.g=a.g,Xe(this,a.s),this.l=a.l;var h=a.i,m=new Rs;m.i=h.i,h.g&&(m.g=new Map(h.g),m.h=h.h),As(this,m),this.m=a.m}else a&&(h=String(a).match(Pr))?(this.h=!1,_t(this,h[1]||"",!0),this.o=Cs(h[2]||""),this.g=Cs(h[3]||"",!0),Xe(this,h[4]),this.l=Cs(h[5]||"",!0),As(this,h[6]||"",!0),this.m=Cs(h[7]||"")):(this.h=!1,this.i=new Rs(null,this.h))}Sn.prototype.toString=function(){var a=[],h=this.j;h&&a.push(Ns(h,ft,!0),":");var m=this.g;return(m||h=="file")&&(a.push("//"),(h=this.o)&&a.push(Ns(h,ft,!0),"@"),a.push(encodeURIComponent(String(m)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),m=this.s,m!=null&&a.push(":",String(m))),(m=this.l)&&(this.g&&m.charAt(0)!="/"&&a.push("/"),a.push(Ns(m,m.charAt(0)=="/"?Ps:Ft,!0))),(m=this.i.toString())&&a.push("?",m),(m=this.m)&&a.push("#",Ns(m,Zd)),a.join("")};function fn(a){return new Sn(a)}function _t(a,h,m){a.j=m?Cs(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Xe(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function As(a,h,m){h instanceof Rs?(a.i=h,_I(a.i,a.h)):(m||(h=Ns(h,Jd)),a.i=new Rs(h,a.h))}function ut(a,h,m){a.i.set(h,m)}function po(a){return ut(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Cs(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Ns(a,h,m){return typeof a=="string"?(a=encodeURI(a).replace(h,Ue),m&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Ue(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var ft=/[#\/\?@]/g,Ft=/[#\?:]/g,Ps=/[#\?]/g,Jd=/[#\?@]/g,Zd=/#/g;function Rs(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function Oi(a){a.g||(a.g=new Map,a.h=0,a.i&&ui(a.i,function(h,m){a.add(decodeURIComponent(h.replace(/\+/g," ")),m)}))}t=Rs.prototype,t.add=function(a,h){Oi(this),this.i=null,a=go(this,a);var m=this.g.get(a);return m||this.g.set(a,m=[]),m.push(h),this.h+=1,this};function xg(a,h){Oi(a),h=go(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function Dg(a,h){return Oi(a),h=go(a,h),a.g.has(h)}t.forEach=function(a,h){Oi(this),this.g.forEach(function(m,v){m.forEach(function(V){a.call(h,V,v,this)},this)},this)},t.na=function(){Oi(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),m=[];for(let v=0;v<h.length;v++){const V=a[v];for(let B=0;B<V.length;B++)m.push(h[v])}return m},t.V=function(a){Oi(this);let h=[];if(typeof a=="string")Dg(this,a)&&(h=h.concat(this.g.get(go(this,a))));else{a=Array.from(this.g.values());for(let m=0;m<a.length;m++)h=h.concat(a[m])}return h},t.set=function(a,h){return Oi(this),this.i=null,a=go(this,a),Dg(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},t.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function Og(a,h,m){xg(a,h),0<m.length&&(a.i=null,a.g.set(go(a,h),D(m)),a.h+=m.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var m=0;m<h.length;m++){var v=h[m];const B=encodeURIComponent(String(v)),ee=this.V(v);for(v=0;v<ee.length;v++){var V=B;ee[v]!==""&&(V+="="+encodeURIComponent(String(ee[v]))),a.push(V)}}return this.i=a.join("&")};function go(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function _I(a,h){h&&!a.j&&(Oi(a),a.i=null,a.g.forEach(function(m,v){var V=v.toLowerCase();v!=V&&(xg(this,v),Og(this,V,m))},a)),a.j=h}function EI(a,h){const m=new he;if(l.Image){const v=new Image;v.onload=T(Mi,m,"TestLoadImage: loaded",!0,h,v),v.onerror=T(Mi,m,"TestLoadImage: error",!1,h,v),v.onabort=T(Mi,m,"TestLoadImage: abort",!1,h,v),v.ontimeout=T(Mi,m,"TestLoadImage: timeout",!1,h,v),l.setTimeout(function(){v.ontimeout&&v.ontimeout()},1e4),v.src=a}else h(!1)}function wI(a,h){const m=new he,v=new AbortController,V=setTimeout(()=>{v.abort(),Mi(m,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:v.signal}).then(B=>{clearTimeout(V),B.ok?Mi(m,"TestPingServer: ok",!0,h):Mi(m,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(V),Mi(m,"TestPingServer: error",!1,h)})}function Mi(a,h,m,v,V){try{V&&(V.onload=null,V.onerror=null,V.onabort=null,V.ontimeout=null),v(m)}catch{}}function TI(){this.g=new ot}function SI(a,h,m){const v=m||"";try{Oe(a,function(V,B){let ee=V;d(V)&&(ee=yt(V)),h.push(v+B+"="+encodeURIComponent(ee))})}catch(V){throw h.push(v+"type="+encodeURIComponent("_badmap")),V}}function su(a){this.l=a.Ub||null,this.j=a.eb||!1}N(su,cn),su.prototype.g=function(){return new ou(this.l,this.j)},su.prototype.i=function(a){return function(){return a}}({});function ou(a,h){X.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(ou,X),t=ou.prototype,t.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,Sa(this)},t.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||l).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ta(this)),this.readyState=0},t.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Sa(this)),this.g&&(this.readyState=3,Sa(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Mg(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Mg(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}t.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?Ta(this):Sa(this),this.readyState==3&&Mg(this)}},t.Ra=function(a){this.g&&(this.response=this.responseText=a,Ta(this))},t.Qa=function(a){this.g&&(this.response=a,Ta(this))},t.ga=function(){this.g&&Ta(this)};function Ta(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Sa(a)}t.setRequestHeader=function(a,h){this.u.append(a,h)},t.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var m=h.next();!m.done;)m=m.value,a.push(m[0]+": "+m[1]),m=h.next();return a.join(`\r
`)};function Sa(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ou.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Lg(a){let h="";return $(a,function(m,v){h+=v,h+=":",h+=m,h+=`\r
`}),h}function eh(a,h,m){e:{for(v in m){var v=!1;break e}v=!0}v||(m=Lg(m),typeof a=="string"?m!=null&&encodeURIComponent(String(m)):ut(a,h,m))}function xt(a){X.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(xt,X);var II=/^https?$/i,kI=["POST","PUT"];t=xt.prototype,t.Ha=function(a){this.J=a},t.ea=function(a,h,m,v){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Nr.g(),this.v=this.o?$n(this.o):$n(Nr),this.g.onreadystatechange=g(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(B){Vg(this,B);return}if(a=m||"",m=new Map(this.headers),v)if(Object.getPrototypeOf(v)===Object.prototype)for(var V in v)m.set(V,v[V]);else if(typeof v.keys=="function"&&typeof v.get=="function")for(const B of v.keys())m.set(B,v.get(B));else throw Error("Unknown input type for opt_headers: "+String(v));v=Array.from(m.keys()).find(B=>B.toLowerCase()=="content-type"),V=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call(kI,h,void 0))||v||V||m.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[B,ee]of m)this.g.setRequestHeader(B,ee);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ug(this),this.u=!0,this.g.send(a),this.u=!1}catch(B){Vg(this,B)}};function Vg(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,zg(a),au(a)}function zg(a){a.A||(a.A=!0,te(a,"complete"),te(a,"error"))}t.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,te(this,"complete"),te(this,"abort"),au(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),au(this,!0)),xt.aa.N.call(this)},t.Ea=function(){this.s||(this.B||this.u||this.j?Fg(this):this.bb())},t.bb=function(){Fg(this)};function Fg(a){if(a.h&&typeof o<"u"&&(!a.v[1]||ci(a)!=4||a.Z()!=2)){if(a.u&&ci(a)==4)Ce(a.Ea,0,a);else if(te(a,"readystatechange"),ci(a)==4){a.h=!1;try{const ee=a.Z();e:switch(ee){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var m;if(!(m=h)){var v;if(v=ee===0){var V=String(a.D).match(Pr)[1]||null;!V&&l.self&&l.self.location&&(V=l.self.location.protocol.slice(0,-1)),v=!II.test(V?V.toLowerCase():"")}m=v}if(m)te(a,"complete"),te(a,"success");else{a.m=6;try{var B=2<ci(a)?a.g.statusText:""}catch{B=""}a.l=B+" ["+a.Z()+"]",zg(a)}}finally{au(a)}}}}function au(a,h){if(a.g){Ug(a);const m=a.g,v=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||te(a,"ready");try{m.onreadystatechange=v}catch{}}}function Ug(a){a.I&&(l.clearTimeout(a.I),a.I=null)}t.isActive=function(){return!!this.g};function ci(a){return a.g?a.g.readyState:0}t.Z=function(){try{return 2<ci(this)?this.g.status:-1}catch{return-1}},t.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),sn(h)}};function Bg(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function bI(a){const h={};a=(a.g&&2<=ci(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let v=0;v<a.length;v++){if(_(a[v]))continue;var m=C(a[v]);const V=m[0];if(m=m[1],typeof m!="string")continue;m=m.trim();const B=h[V]||[];h[V]=B,B.push(m)}E(h,function(v){return v.join(", ")})}t.Ba=function(){return this.m},t.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ia(a,h,m){return m&&m.internalChannelParams&&m.internalChannelParams[a]||h}function $g(a){this.Aa=0,this.i=[],this.j=new he,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ia("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ia("baseRetryDelayMs",5e3,a),this.cb=Ia("retryDelaySeedMs",1e4,a),this.Wa=Ia("forwardChannelMaxRetries",2,a),this.wa=Ia("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new b(a&&a.concurrentRequestLimit),this.Da=new TI,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}t=$g.prototype,t.la=8,t.G=1,t.connect=function(a,h,m,v){q(0),this.W=a,this.H=h||{},m&&v!==void 0&&(this.H.OSID=m,this.H.OAID=v),this.F=this.X,this.I=Yg(this,null,this.W),uu(this)};function th(a){if(jg(a),a.G==3){var h=a.U++,m=fn(a.I);if(ut(m,"SID",a.K),ut(m,"RID",h),ut(m,"TYPE","terminate"),ka(a,m),h=new _r(a,a.j,h),h.L=2,h.v=po(fn(m)),m=!1,l.navigator&&l.navigator.sendBeacon)try{m=l.navigator.sendBeacon(h.v.toString(),"")}catch{}!m&&l.Image&&(new Image().src=h.v,m=!0),m||(h.g=Jg(h.j,null),h.g.ea(h.v)),h.F=Date.now(),se(h)}Xg(a)}function lu(a){a.g&&(rh(a),a.g.cancel(),a.g=null)}function jg(a){lu(a),a.u&&(l.clearTimeout(a.u),a.u=null),cu(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function uu(a){if(!K(a.h)&&!a.s){a.s=!0;var h=a.Ga;de||ce(),H||(de(),H=!0),ne.add(h,a),a.B=0}}function AI(a,h){return Z(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=re(g(a.Ga,a,h),Qg(a,a.B)),a.B++,!0)}t.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const V=new _r(this,this.j,a);let B=this.o;if(this.S&&(B?(B=y(B),S(B,this.S)):B=this.S),this.m!==null||this.O||(V.H=B,B=null),this.P)e:{for(var h=0,m=0;m<this.i.length;m++){t:{var v=this.i[m];if("__data__"in v.map&&(v=v.map.__data__,typeof v=="string")){v=v.length;break t}v=void 0}if(v===void 0)break;if(h+=v,4096<h){h=m;break e}if(h===4096||m===this.i.length-1){h=m+1;break e}}h=1e3}else h=1e3;h=Wg(this,V,h),m=fn(this.I),ut(m,"RID",a),ut(m,"CVER",22),this.D&&ut(m,"X-HTTP-Session-Id",this.D),ka(this,m),B&&(this.O?h="headers="+encodeURIComponent(String(Lg(B)))+"&"+h:this.m&&eh(m,this.m,B)),He(this.h,V),this.Ua&&ut(m,"TYPE","init"),this.P?(ut(m,"$req",h),ut(m,"SID","null"),V.T=!0,Di(V,m,null)):Di(V,m,h),this.G=2}}else this.G==3&&(a?Hg(this,a):this.i.length==0||K(this.h)||Hg(this))};function Hg(a,h){var m;h?m=h.l:m=a.U++;const v=fn(a.I);ut(v,"SID",a.K),ut(v,"RID",m),ut(v,"AID",a.T),ka(a,v),a.m&&a.o&&eh(v,a.m,a.o),m=new _r(a,a.j,m,a.B+1),a.m===null&&(m.H=a.o),h&&(a.i=h.D.concat(a.i)),h=Wg(a,m,1e3),m.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),He(a.h,m),Di(m,v,h)}function ka(a,h){a.H&&$(a.H,function(m,v){ut(h,v,m)}),a.l&&Oe({},function(m,v){ut(h,v,m)})}function Wg(a,h,m){m=Math.min(a.i.length,m);var v=a.l?g(a.l.Na,a.l,a):null;e:{var V=a.i;let B=-1;for(;;){const ee=["count="+m];B==-1?0<m?(B=V[0].g,ee.push("ofs="+B)):B=0:ee.push("ofs="+B);let ct=!0;for(let mn=0;mn<m;mn++){let Ke=V[mn].g;const In=V[mn].map;if(Ke-=B,0>Ke)B=Math.max(0,V[mn].g-100),ct=!1;else try{SI(In,ee,"req"+Ke+"_")}catch{v&&v(In)}}if(ct){v=ee.join("&");break e}}}return a=a.i.splice(0,m),h.D=a,v}function qg(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;de||ce(),H||(de(),H=!0),ne.add(h,a),a.v=0}}function nh(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=re(g(a.Fa,a),Qg(a,a.v)),a.v++,!0)}t.Fa=function(){if(this.u=null,Kg(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=re(g(this.ab,this),a)}},t.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,q(10),lu(this),Kg(this))};function rh(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function Kg(a){a.g=new _r(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=fn(a.qa);ut(h,"RID","rpc"),ut(h,"SID",a.K),ut(h,"AID",a.T),ut(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&ut(h,"TO",a.ja),ut(h,"TYPE","xmlhttp"),ka(a,h),a.m&&a.o&&eh(h,a.m,a.o),a.L&&(a.g.I=a.L);var m=a.g;a=a.ia,m.L=1,m.v=po(fn(h)),m.m=null,m.P=!0,li(m,a)}t.Za=function(){this.C!=null&&(this.C=null,lu(this),nh(this),q(19))};function cu(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function Gg(a,h){var m=null;if(a.g==h){cu(a),rh(a),a.g=null;var v=2}else if(De(a.h,h))m=h.D,Y(a.h,h),v=1;else return;if(a.G!=0){if(h.o)if(v==1){m=h.m?h.m.length:0,h=Date.now()-h.F;var V=a.B;v=gr(),te(v,new ie(v,m)),uu(a)}else qg(a);else if(V=h.s,V==3||V==0&&0<h.X||!(v==1&&AI(a,h)||v==2&&nh(a)))switch(m&&0<m.length&&(h=a.h,h.i=h.i.concat(m)),V){case 1:xs(a,5);break;case 4:xs(a,10);break;case 3:xs(a,6);break;default:xs(a,2)}}}function Qg(a,h){let m=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(m*=2),m*h}function xs(a,h){if(a.j.info("Error code "+h),h==2){var m=g(a.fb,a),v=a.Xa;const V=!v;v=new Sn(v||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||_t(v,"https"),po(v),V?EI(v.toString(),m):wI(v.toString(),m)}else q(2);a.G=0,a.l&&a.l.sa(h),Xg(a),jg(a)}t.fb=function(a){a?(this.j.info("Successfully pinged google.com"),q(2)):(this.j.info("Failed to ping google.com"),q(1))};function Xg(a){if(a.G=0,a.ka=[],a.l){const h=Je(a.h);(h.length!=0||a.i.length!=0)&&(z(a.ka,h),z(a.ka,a.i),a.h.i.length=0,D(a.i),a.i.length=0),a.l.ra()}}function Yg(a,h,m){var v=m instanceof Sn?fn(m):new Sn(m);if(v.g!="")h&&(v.g=h+"."+v.g),Xe(v,v.s);else{var V=l.location;v=V.protocol,h=h?h+"."+V.hostname:V.hostname,V=+V.port;var B=new Sn(null);v&&_t(B,v),h&&(B.g=h),V&&Xe(B,V),m&&(B.l=m),v=B}return m=a.D,h=a.ya,m&&h&&ut(v,m,h),ut(v,"VER",a.la),ka(a,v),v}function Jg(a,h,m){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new xt(new su({eb:m})):new xt(a.pa),h.Ha(a.J),h}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function Zg(){}t=Zg.prototype,t.ua=function(){},t.ta=function(){},t.sa=function(){},t.ra=function(){},t.isActive=function(){return!0},t.Na=function(){};function du(){}du.prototype.g=function(a,h){return new ir(a,h)};function ir(a,h){X.call(this),this.g=new $g(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!_(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!_(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new yo(this)}N(ir,X),ir.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},ir.prototype.close=function(){th(this.g)},ir.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var m={};m.__data__=a,a=m}else this.u&&(m={},m.__data__=yt(a),a=m);h.i.push(new rr(h.Ya++,a)),h.G==3&&uu(h)},ir.prototype.N=function(){this.g.l=null,delete this.j,th(this.g),delete this.g,ir.aa.N.call(this)};function ey(a){Tn.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const m in h){a=m;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}N(ey,Tn);function ty(){pr.call(this),this.status=1}N(ty,pr);function yo(a){this.g=a}N(yo,Zg),yo.prototype.ua=function(){te(this.g,"a")},yo.prototype.ta=function(a){te(this.g,new ey(a))},yo.prototype.sa=function(a){te(this.g,new ty)},yo.prototype.ra=function(){te(this.g,"b")},du.prototype.createWebChannel=du.prototype.g,ir.prototype.send=ir.prototype.o,ir.prototype.open=ir.prototype.m,ir.prototype.close=ir.prototype.close,HT=function(){return new du},jT=function(){return gr()},$T=Zt,om={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Hr.NO_ERROR=0,Hr.TIMEOUT=8,Hr.HTTP_ERROR=6,oc=Hr,tr.COMPLETE="complete",BT=tr,Re.EventType=dn,dn.OPEN="a",dn.CLOSE="b",dn.ERROR="c",dn.MESSAGE="d",X.prototype.listen=X.prototype.K,Ha=Re,xt.prototype.listenOnce=xt.prototype.L,xt.prototype.getLastError=xt.prototype.Ka,xt.prototype.getLastErrorCode=xt.prototype.Ba,xt.prototype.getStatus=xt.prototype.Z,xt.prototype.getResponseJson=xt.prototype.Oa,xt.prototype.getResponseText=xt.prototype.oa,xt.prototype.send=xt.prototype.ea,xt.prototype.setWithCredentials=xt.prototype.Ha,UT=xt}).apply(typeof Ru<"u"?Ru:typeof self<"u"?self:typeof window<"u"?window:{});const Hv="@firebase/firestore",Wv="4.8.0";/**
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
 */let Nn=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Nn.UNAUTHENTICATED=new Nn(null),Nn.GOOGLE_CREDENTIALS=new Nn("google-credentials-uid"),Nn.FIRST_PARTY=new Nn("first-party-uid"),Nn.MOCK_USER=new Nn("mock-user");/**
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
 */let pa="11.10.0";/**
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
 */const Zs=new Td("@firebase/firestore");function wo(){return Zs.logLevel}function ae(t,...e){if(Zs.logLevel<=ze.DEBUG){const n=e.map(Lp);Zs.debug(`Firestore (${pa}): ${t}`,...n)}}function Ni(t,...e){if(Zs.logLevel<=ze.ERROR){const n=e.map(Lp);Zs.error(`Firestore (${pa}): ${t}`,...n)}}function ds(t,...e){if(Zs.logLevel<=ze.WARN){const n=e.map(Lp);Zs.warn(`Firestore (${pa}): ${t}`,...n)}}function Lp(t){if(typeof t=="string")return t;try{/**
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
 */function Se(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,WT(t,r,n)}function WT(t,e,n){let r=`FIRESTORE (${pa}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw Ni(r),new Error(r)}function et(t,e,n,r){let i="Unexpected state";typeof n=="string"?i=n:r=n,t||WT(e,i,r)}function Pe(t,e){return t}/**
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
 */const j={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class oe extends mr{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class js{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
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
 */class qT{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class HP{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Nn.UNAUTHENTICATED))}shutdown(){}}class WP{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class qP{constructor(e){this.t=e,this.currentUser=Nn.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){et(this.o===void 0,42304);let r=this.i;const i=c=>this.i!==r?(r=this.i,n(c)):Promise.resolve();let s=new js;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new js,e.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const c=s;e.enqueueRetryable(async()=>{await c.promise,await i(this.currentUser)})},l=c=>{ae("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(c=>l(c)),setTimeout(()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(ae("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new js)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(ae("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(et(typeof r.accessToken=="string",31837,{l:r}),new qT(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return et(e===null||typeof e=="string",2055,{h:e}),new Nn(e)}}class KP{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=Nn.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class GP{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new KP(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(Nn.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class qv{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class QP{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,or(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){et(this.o===void 0,3512);const r=s=>{s.error!=null&&ae("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const o=s.token!==this.m;return this.m=s.token,ae("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};const i=s=>{ae("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):ae("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new qv(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(et(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new qv(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function XP(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */function KT(){return new TextEncoder}/**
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
 */class Vp{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const i=XP(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<n&&(r+=e.charAt(i[s]%62))}return r}}function Me(t,e){return t<e?-1:t>e?1:0}function am(t,e){let n=0;for(;n<t.length&&n<e.length;){const r=t.codePointAt(n),i=e.codePointAt(n);if(r!==i){if(r<128&&i<128)return Me(r,i);{const s=KT(),o=YP(s.encode(Kv(t,n)),s.encode(Kv(e,n)));return o!==0?o:Me(r,i)}}n+=r>65535?2:1}return Me(t.length,e.length)}function Kv(t,e){return t.codePointAt(e)>65535?t.substring(e,e+2):t.substring(e,e+1)}function YP(t,e){for(let n=0;n<t.length&&n<e.length;++n)if(t[n]!==e[n])return Me(t[n],e[n]);return Me(t.length,e.length)}function ra(t,e,n){return t.length===e.length&&t.every((r,i)=>n(r,e[i]))}/**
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
 */const Gv="__name__";class Gr{constructor(e,n,r){n===void 0?n=0:n>e.length&&Se(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&Se(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Gr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Gr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let i=0;i<r;i++){const s=Gr.compareSegments(e.get(i),n.get(i));if(s!==0)return s}return Me(e.length,n.length)}static compareSegments(e,n){const r=Gr.isNumericId(e),i=Gr.isNumericId(n);return r&&!i?-1:!r&&i?1:r&&i?Gr.extractNumericId(e).compare(Gr.extractNumericId(n)):am(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return as.fromString(e.substring(4,e.length-2))}}class mt extends Gr{construct(e,n,r){return new mt(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new oe(j.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(i=>i.length>0))}return new mt(n)}static emptyPath(){return new mt([])}}const JP=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class yn extends Gr{construct(e,n,r){return new yn(e,n,r)}static isValidIdentifier(e){return JP.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),yn.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Gv}static keyField(){return new yn([Gv])}static fromServerFormat(e){const n=[];let r="",i=0;const s=()=>{if(r.length===0)throw new oe(j.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new oe(j.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new oe(j.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,i+=2}else l==="`"?(o=!o,i++):l!=="."||o?(r+=l,i++):(s(),i++)}if(s(),o)throw new oe(j.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new yn(n)}static emptyPath(){return new yn([])}}/**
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
 */class ge{constructor(e){this.path=e}static fromPath(e){return new ge(mt.fromString(e))}static fromName(e){return new ge(mt.fromString(e).popFirst(5))}static empty(){return new ge(mt.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&mt.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return mt.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ge(new mt(e.slice()))}}/**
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
 */function GT(t,e,n){if(!n)throw new oe(j.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function ZP(t,e,n,r){if(e===!0&&r===!0)throw new oe(j.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Qv(t){if(!ge.isDocumentKey(t))throw new oe(j.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Xv(t){if(ge.isDocumentKey(t))throw new oe(j.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function QT(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Cd(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":Se(12329,{type:typeof t})}function ti(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new oe(j.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Cd(t);throw new oe(j.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function Gt(t,e){const n={typeString:t};return e&&(n.value=e),n}function Jl(t,e){if(!QT(t))throw new oe(j.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(i&&typeof o!==i){n=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&o!==s.value){n=`Expected '${r}' field to equal '${s.value}'`;break}}if(n)throw new oe(j.INVALID_ARGUMENT,n);return!0}/**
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
 */const Yv=-62135596800,Jv=1e6;class wt{static now(){return wt.fromMillis(Date.now())}static fromDate(e){return wt.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Jv);return new wt(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new oe(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new oe(j.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<Yv)throw new oe(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new oe(j.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Jv}_compareTo(e){return this.seconds===e.seconds?Me(this.nanoseconds,e.nanoseconds):Me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:wt._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Jl(e,wt._jsonSchema))return new wt(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Yv;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}wt._jsonSchemaVersion="firestore/timestamp/1.0",wt._jsonSchema={type:Gt("string",wt._jsonSchemaVersion),seconds:Gt("number"),nanoseconds:Gt("number")};/**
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
 */class Ae{static fromTimestamp(e){return new Ae(e)}static min(){return new Ae(new wt(0,0))}static max(){return new Ae(new wt(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const xl=-1;function eR(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,i=Ae.fromTimestamp(r===1e9?new wt(n+1,0):new wt(n,r));return new hs(i,ge.empty(),e)}function tR(t){return new hs(t.readTime,t.key,xl)}class hs{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new hs(Ae.min(),ge.empty(),xl)}static max(){return new hs(Ae.max(),ge.empty(),xl)}}function nR(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ge.comparator(t.documentKey,e.documentKey),n!==0?n:Me(t.largestBatchId,e.largestBatchId))}/**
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
 */const rR="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class iR{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function ga(t){if(t.code!==j.FAILED_PRECONDITION||t.message!==rR)throw t;ae("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class W{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&Se(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new W((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(n,s).next(r,i)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof W?n:W.resolve(n)}catch(n){return W.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):W.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):W.reject(n)}static resolve(e){return new W((n,r)=>{n(e)})}static reject(e){return new W((n,r)=>{r(e)})}static waitFor(e){return new W((n,r)=>{let i=0,s=0,o=!1;e.forEach(l=>{++i,l.next(()=>{++s,o&&s===i&&n()},c=>r(c))}),o=!0,s===i&&n()})}static or(e){let n=W.resolve(!1);for(const r of e)n=n.next(i=>i?W.resolve(i):r());return n}static forEach(e,n){const r=[];return e.forEach((i,s)=>{r.push(n.call(this,i,s))}),this.waitFor(r)}static mapArray(e,n){return new W((r,i)=>{const s=e.length,o=new Array(s);let l=0;for(let c=0;c<s;c++){const d=c;n(e[d]).next(f=>{o[d]=f,++l,l===s&&r(o)},f=>i(f))}})}static doWhile(e,n){return new W((r,i)=>{const s=()=>{e()===!0?n().next(()=>{s()},i):r()};s()})}}function sR(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function ya(t){return t.name==="IndexedDbTransactionError"}/**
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
 */class Nd{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this._e(r),this.ae=r=>n.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Nd.ue=-1;/**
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
 */const zp=-1;function Pd(t){return t==null}function Hc(t){return t===0&&1/t==-1/0}function oR(t){return typeof t=="number"&&Number.isInteger(t)&&!Hc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */const XT="";function aR(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=Zv(e)),e=lR(t.get(n),e);return Zv(e)}function lR(t,e){let n=e;const r=t.length;for(let i=0;i<r;i++){const s=t.charAt(i);switch(s){case"\0":n+="";break;case XT:n+="";break;default:n+=s}}return n}function Zv(t){return t+XT+""}/**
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
 */function e_(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function ks(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function YT(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class Nt{constructor(e,n){this.comparator=e,this.root=n||gn.EMPTY}insert(e,n){return new Nt(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,gn.BLACK,null,null))}remove(e){return new Nt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,gn.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return n+r.left.size;i<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new xu(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new xu(this.root,e,this.comparator,!1)}getReverseIterator(){return new xu(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new xu(this.root,e,this.comparator,!0)}}class xu{constructor(e,n,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=n?r(e.key,n):1,n&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class gn{constructor(e,n,r,i,s){this.key=e,this.value=n,this.color=r??gn.RED,this.left=i??gn.EMPTY,this.right=s??gn.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,i,s){return new gn(e??this.key,n??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,n,r),null):s===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(e,n,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return gn.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,i=this;if(n(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(e,i.key)===0){if(i.right.isEmpty())return gn.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,gn.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,gn.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Se(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Se(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw Se(27949);return e+(this.isRed()?0:1)}}gn.EMPTY=null,gn.RED=!0,gn.BLACK=!1;gn.EMPTY=new class{constructor(){this.size=0}get key(){throw Se(57766)}get value(){throw Se(16141)}get color(){throw Se(16727)}get left(){throw Se(29726)}get right(){throw Se(36894)}copy(e,n,r,i,s){return this}insert(e,n,r){return new gn(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class rn{constructor(e){this.comparator=e,this.data=new Nt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;n(i.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new t_(this.data.getIterator())}getIteratorFrom(e){return new t_(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof rn)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new rn(this.comparator);return n.data=e,n}}class t_{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class lr{constructor(e){this.fields=e,e.sort(yn.comparator)}static empty(){return new lr([])}unionWith(e){let n=new rn(yn.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new lr(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return ra(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class JT extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class En{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new JT("Invalid base64 string: "+s):s}}(e);return new En(n)}static fromUint8Array(e){const n=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new En(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}En.EMPTY_BYTE_STRING=new En("");const uR=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function fs(t){if(et(!!t,39018),typeof t=="string"){let e=0;const n=uR.exec(t);if(et(!!n,46558,{timestamp:t}),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ut(t.seconds),nanos:Ut(t.nanos)}}function Ut(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ms(t){return typeof t=="string"?En.fromBase64String(t):En.fromUint8Array(t)}/**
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
 */const ZT="server_timestamp",e1="__type__",t1="__previous_value__",n1="__local_write_time__";function Fp(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[e1])===null||n===void 0?void 0:n.stringValue)===ZT}function Rd(t){const e=t.mapValue.fields[t1];return Fp(e)?Rd(e):e}function Dl(t){const e=fs(t.mapValue.fields[n1].timestampValue);return new wt(e.seconds,e.nanos)}/**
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
 */class cR{constructor(e,n,r,i,s,o,l,c,d,f){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=f}}const Wc="(default)";class Ol{constructor(e,n){this.projectId=e,this.database=n||Wc}static empty(){return new Ol("","")}get isDefaultDatabase(){return this.database===Wc}isEqual(e){return e instanceof Ol&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const r1="__type__",dR="__max__",Du={mapValue:{}},i1="__vector__",qc="value";function ps(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Fp(t)?4:fR(t)?9007199254740991:hR(t)?10:11:Se(28295,{value:t})}function oi(t,e){if(t===e)return!0;const n=ps(t);if(n!==ps(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Dl(t).isEqual(Dl(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const o=fs(i.timestampValue),l=fs(s.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(i,s){return ms(i.bytesValue).isEqual(ms(s.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(i,s){return Ut(i.geoPointValue.latitude)===Ut(s.geoPointValue.latitude)&&Ut(i.geoPointValue.longitude)===Ut(s.geoPointValue.longitude)}(t,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return Ut(i.integerValue)===Ut(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const o=Ut(i.doubleValue),l=Ut(s.doubleValue);return o===l?Hc(o)===Hc(l):isNaN(o)&&isNaN(l)}return!1}(t,e);case 9:return ra(t.arrayValue.values||[],e.arrayValue.values||[],oi);case 10:case 11:return function(i,s){const o=i.mapValue.fields||{},l=s.mapValue.fields||{};if(e_(o)!==e_(l))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(l[c]===void 0||!oi(o[c],l[c])))return!1;return!0}(t,e);default:return Se(52216,{left:t})}}function Ml(t,e){return(t.values||[]).find(n=>oi(n,e))!==void 0}function ia(t,e){if(t===e)return 0;const n=ps(t),r=ps(e);if(n!==r)return Me(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return Me(t.booleanValue,e.booleanValue);case 2:return function(s,o){const l=Ut(s.integerValue||s.doubleValue),c=Ut(o.integerValue||o.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1}(t,e);case 3:return n_(t.timestampValue,e.timestampValue);case 4:return n_(Dl(t),Dl(e));case 5:return am(t.stringValue,e.stringValue);case 6:return function(s,o){const l=ms(s),c=ms(o);return l.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(s,o){const l=s.split("/"),c=o.split("/");for(let d=0;d<l.length&&d<c.length;d++){const f=Me(l[d],c[d]);if(f!==0)return f}return Me(l.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(s,o){const l=Me(Ut(s.latitude),Ut(o.latitude));return l!==0?l:Me(Ut(s.longitude),Ut(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return r_(t.arrayValue,e.arrayValue);case 10:return function(s,o){var l,c,d,f;const p=s.fields||{},g=o.fields||{},T=(l=p[qc])===null||l===void 0?void 0:l.arrayValue,N=(c=g[qc])===null||c===void 0?void 0:c.arrayValue,D=Me(((d=T==null?void 0:T.values)===null||d===void 0?void 0:d.length)||0,((f=N==null?void 0:N.values)===null||f===void 0?void 0:f.length)||0);return D!==0?D:r_(T,N)}(t.mapValue,e.mapValue);case 11:return function(s,o){if(s===Du.mapValue&&o===Du.mapValue)return 0;if(s===Du.mapValue)return 1;if(o===Du.mapValue)return-1;const l=s.fields||{},c=Object.keys(l),d=o.fields||{},f=Object.keys(d);c.sort(),f.sort();for(let p=0;p<c.length&&p<f.length;++p){const g=am(c[p],f[p]);if(g!==0)return g;const T=ia(l[c[p]],d[f[p]]);if(T!==0)return T}return Me(c.length,f.length)}(t.mapValue,e.mapValue);default:throw Se(23264,{le:n})}}function n_(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return Me(t,e);const n=fs(t),r=fs(e),i=Me(n.seconds,r.seconds);return i!==0?i:Me(n.nanos,r.nanos)}function r_(t,e){const n=t.values||[],r=e.values||[];for(let i=0;i<n.length&&i<r.length;++i){const s=ia(n[i],r[i]);if(s)return s}return Me(n.length,r.length)}function sa(t){return lm(t)}function lm(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=fs(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return ms(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ge.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",i=!0;for(const s of n.values||[])i?i=!1:r+=",",r+=lm(s);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let i="{",s=!0;for(const o of r)s?s=!1:i+=",",i+=`${o}:${lm(n.fields[o])}`;return i+"}"}(t.mapValue):Se(61005,{value:t})}function ac(t){switch(ps(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Rd(t);return e?16+ac(e):16;case 5:return 2*t.stringValue.length;case 6:return ms(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,s)=>i+ac(s),0)}(t.arrayValue);case 10:case 11:return function(r){let i=0;return ks(r.fields,(s,o)=>{i+=s.length+ac(o)}),i}(t.mapValue);default:throw Se(13486,{value:t})}}function i_(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function um(t){return!!t&&"integerValue"in t}function Up(t){return!!t&&"arrayValue"in t}function s_(t){return!!t&&"nullValue"in t}function o_(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function lc(t){return!!t&&"mapValue"in t}function hR(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{})[r1])===null||n===void 0?void 0:n.stringValue)===i1}function ol(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return ks(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=ol(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=ol(t.arrayValue.values[n]);return e}return Object.assign({},t)}function fR(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===dR}/**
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
 */class Wn{constructor(e){this.value=e}static empty(){return new Wn({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!lc(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=ol(n)}setAll(e){let n=yn.emptyPath(),r={},i=[];e.forEach((o,l)=>{if(!n.isImmediateParentOf(l)){const c=this.getFieldsMap(n);this.applyChanges(c,r,i),r={},i=[],n=l.popLast()}o?r[l.lastSegment()]=ol(o):i.push(l.lastSegment())});const s=this.getFieldsMap(n);this.applyChanges(s,r,i)}delete(e){const n=this.field(e.popLast());lc(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return oi(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=n.mapValue.fields[e.get(r)];lc(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=i),n=i}return n.mapValue.fields}applyChanges(e,n,r){ks(n,(i,s)=>e[i]=s);for(const i of r)delete e[i]}clone(){return new Wn(ol(this.value))}}function s1(t){const e=[];return ks(t.fields,(n,r)=>{const i=new yn([n]);if(lc(r)){const s=s1(r.mapValue).fields;if(s.length===0)e.push(i);else for(const o of s)e.push(i.child(o))}else e.push(i)}),new lr(e)}/**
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
 */class Rn{constructor(e,n,r,i,s,o,l){this.key=e,this.documentType=n,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=l}static newInvalidDocument(e){return new Rn(e,0,Ae.min(),Ae.min(),Ae.min(),Wn.empty(),0)}static newFoundDocument(e,n,r,i){return new Rn(e,1,n,Ae.min(),r,i,0)}static newNoDocument(e,n){return new Rn(e,2,n,Ae.min(),Ae.min(),Wn.empty(),0)}static newUnknownDocument(e,n){return new Rn(e,3,n,Ae.min(),Ae.min(),Wn.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(Ae.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Wn.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Wn.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Ae.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Rn&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Rn(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Kc{constructor(e,n){this.position=e,this.inclusive=n}}function a_(t,e,n){let r=0;for(let i=0;i<t.position.length;i++){const s=e[i],o=t.position[i];if(s.field.isKeyField()?r=ge.comparator(ge.fromName(o.referenceValue),n.key):r=ia(o,n.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function l_(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!oi(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class Ll{constructor(e,n="asc"){this.field=e,this.dir=n}}function mR(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class o1{}class Kt extends o1{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new gR(e,n,r):n==="array-contains"?new _R(e,r):n==="in"?new ER(e,r):n==="not-in"?new wR(e,r):n==="array-contains-any"?new TR(e,r):new Kt(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new yR(e,r):new vR(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(ia(n,this.value)):n!==null&&ps(this.value)===ps(n)&&this.matchesComparison(ia(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Se(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class $r extends o1{constructor(e,n){super(),this.filters=e,this.op=n,this.he=null}static create(e,n){return new $r(e,n)}matches(e){return a1(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function a1(t){return t.op==="and"}function l1(t){return pR(t)&&a1(t)}function pR(t){for(const e of t.filters)if(e instanceof $r)return!1;return!0}function cm(t){if(t instanceof Kt)return t.field.canonicalString()+t.op.toString()+sa(t.value);if(l1(t))return t.filters.map(e=>cm(e)).join(",");{const e=t.filters.map(n=>cm(n)).join(",");return`${t.op}(${e})`}}function u1(t,e){return t instanceof Kt?function(r,i){return i instanceof Kt&&r.op===i.op&&r.field.isEqual(i.field)&&oi(r.value,i.value)}(t,e):t instanceof $r?function(r,i){return i instanceof $r&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,l)=>s&&u1(o,i.filters[l]),!0):!1}(t,e):void Se(19439)}function c1(t){return t instanceof Kt?function(n){return`${n.field.canonicalString()} ${n.op} ${sa(n.value)}`}(t):t instanceof $r?function(n){return n.op.toString()+" {"+n.getFilters().map(c1).join(" ,")+"}"}(t):"Filter"}class gR extends Kt{constructor(e,n,r){super(e,n,r),this.key=ge.fromName(r.referenceValue)}matches(e){const n=ge.comparator(e.key,this.key);return this.matchesComparison(n)}}class yR extends Kt{constructor(e,n){super(e,"in",n),this.keys=d1("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class vR extends Kt{constructor(e,n){super(e,"not-in",n),this.keys=d1("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function d1(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(r=>ge.fromName(r.referenceValue))}class _R extends Kt{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Up(n)&&Ml(n.arrayValue,this.value)}}class ER extends Kt{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Ml(this.value.arrayValue,n)}}class wR extends Kt{constructor(e,n){super(e,"not-in",n)}matches(e){if(Ml(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!Ml(this.value.arrayValue,n)}}class TR extends Kt{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Up(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>Ml(this.value.arrayValue,r))}}/**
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
 */class SR{constructor(e,n=null,r=[],i=[],s=null,o=null,l=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=l,this.Pe=null}}function u_(t,e=null,n=[],r=[],i=null,s=null,o=null){return new SR(t,e,n,r,i,s,o)}function Bp(t){const e=Pe(t);if(e.Pe===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>cm(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),Pd(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>sa(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>sa(r)).join(",")),e.Pe=n}return e.Pe}function $p(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!mR(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!u1(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!l_(t.startAt,e.startAt)&&l_(t.endAt,e.endAt)}function dm(t){return ge.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */class va{constructor(e,n=null,r=[],i=[],s=null,o="F",l=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=l,this.endAt=c,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function IR(t,e,n,r,i,s,o,l){return new va(t,e,n,r,i,s,o,l)}function jp(t){return new va(t)}function c_(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function h1(t){return t.collectionGroup!==null}function al(t){const e=Pe(t);if(e.Te===null){e.Te=[];const n=new Set;for(const s of e.explicitOrderBy)e.Te.push(s),n.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new rn(yn.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(d=>{d.isInequality()&&(l=l.add(d.field))})}),l})(e).forEach(s=>{n.has(s.canonicalString())||s.isKeyField()||e.Te.push(new Ll(s,r))}),n.has(yn.keyField().canonicalString())||e.Te.push(new Ll(yn.keyField(),r))}return e.Te}function ni(t){const e=Pe(t);return e.Ie||(e.Ie=kR(e,al(t))),e.Ie}function kR(t,e){if(t.limitType==="F")return u_(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(i=>{const s=i.dir==="desc"?"asc":"desc";return new Ll(i.field,s)});const n=t.endAt?new Kc(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Kc(t.startAt.position,t.startAt.inclusive):null;return u_(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function hm(t,e){const n=t.filters.concat([e]);return new va(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function fm(t,e,n){return new va(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function xd(t,e){return $p(ni(t),ni(e))&&t.limitType===e.limitType}function f1(t){return`${Bp(ni(t))}|lt:${t.limitType}`}function To(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(i=>c1(i)).join(", ")}]`),Pd(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(i=>sa(i)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(i=>sa(i)).join(",")),`Target(${r})`}(ni(t))}; limitType=${t.limitType})`}function Dd(t,e){return e.isFoundDocument()&&function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ge.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(t,e)&&function(r,i){for(const s of al(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(t,e)&&function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0}(t,e)&&function(r,i){return!(r.startAt&&!function(o,l,c){const d=a_(o,l,c);return o.inclusive?d<=0:d<0}(r.startAt,al(r),i)||r.endAt&&!function(o,l,c){const d=a_(o,l,c);return o.inclusive?d>=0:d>0}(r.endAt,al(r),i))}(t,e)}function bR(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function m1(t){return(e,n)=>{let r=!1;for(const i of al(t)){const s=AR(i,e,n);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function AR(t,e,n){const r=t.field.isKeyField()?ge.comparator(e.key,n.key):function(s,o,l){const c=o.data.field(s),d=l.data.field(s);return c!==null&&d!==null?ia(c,d):Se(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return Se(19790,{direction:t.dir})}}/**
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
 */class uo{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,n]);i.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[n]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){ks(this.inner,(n,r)=>{for(const[i,s]of r)e(i,s)})}isEmpty(){return YT(this.inner)}size(){return this.innerSize}}/**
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
 */const CR=new Nt(ge.comparator);function Pi(){return CR}const p1=new Nt(ge.comparator);function Wa(...t){let e=p1;for(const n of t)e=e.insert(n.key,n);return e}function g1(t){let e=p1;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Fs(){return ll()}function y1(){return ll()}function ll(){return new uo(t=>t.toString(),(t,e)=>t.isEqual(e))}const NR=new Nt(ge.comparator),PR=new rn(ge.comparator);function Fe(...t){let e=PR;for(const n of t)e=e.add(n);return e}const RR=new rn(Me);function xR(){return RR}/**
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
 */function Hp(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Hc(e)?"-0":e}}function v1(t){return{integerValue:""+t}}function DR(t,e){return oR(e)?v1(e):Hp(t,e)}/**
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
 */class Od{constructor(){this._=void 0}}function OR(t,e,n){return t instanceof Vl?function(i,s){const o={fields:{[e1]:{stringValue:ZT},[n1]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Fp(s)&&(s=Rd(s)),s&&(o.fields[t1]=s),{mapValue:o}}(n,e):t instanceof zl?E1(t,e):t instanceof Fl?w1(t,e):function(i,s){const o=_1(i,s),l=d_(o)+d_(i.Ee);return um(o)&&um(i.Ee)?v1(l):Hp(i.serializer,l)}(t,e)}function MR(t,e,n){return t instanceof zl?E1(t,e):t instanceof Fl?w1(t,e):n}function _1(t,e){return t instanceof Gc?function(r){return um(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}class Vl extends Od{}class zl extends Od{constructor(e){super(),this.elements=e}}function E1(t,e){const n=T1(e);for(const r of t.elements)n.some(i=>oi(i,r))||n.push(r);return{arrayValue:{values:n}}}class Fl extends Od{constructor(e){super(),this.elements=e}}function w1(t,e){let n=T1(e);for(const r of t.elements)n=n.filter(i=>!oi(i,r));return{arrayValue:{values:n}}}class Gc extends Od{constructor(e,n){super(),this.serializer=e,this.Ee=n}}function d_(t){return Ut(t.integerValue||t.doubleValue)}function T1(t){return Up(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */class LR{constructor(e,n){this.field=e,this.transform=n}}function VR(t,e){return t.field.isEqual(e.field)&&function(r,i){return r instanceof zl&&i instanceof zl||r instanceof Fl&&i instanceof Fl?ra(r.elements,i.elements,oi):r instanceof Gc&&i instanceof Gc?oi(r.Ee,i.Ee):r instanceof Vl&&i instanceof Vl}(t.transform,e.transform)}class zR{constructor(e,n){this.version=e,this.transformResults=n}}class kr{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new kr}static exists(e){return new kr(void 0,e)}static updateTime(e){return new kr(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function uc(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class Md{}function S1(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Wp(t.key,kr.none()):new Zl(t.key,t.data,kr.none());{const n=t.data,r=Wn.empty();let i=new rn(yn.comparator);for(let s of e.fields)if(!i.has(s)){let o=n.field(s);o===null&&s.length>1&&(s=s.popLast(),o=n.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new bs(t.key,r,new lr(i.toArray()),kr.none())}}function FR(t,e,n){t instanceof Zl?function(i,s,o){const l=i.value.clone(),c=f_(i.fieldTransforms,s,o.transformResults);l.setAll(c),s.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):t instanceof bs?function(i,s,o){if(!uc(i.precondition,s))return void s.convertToUnknownDocument(o.version);const l=f_(i.fieldTransforms,s,o.transformResults),c=s.data;c.setAll(I1(i)),c.setAll(l),s.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function ul(t,e,n,r){return t instanceof Zl?function(s,o,l,c){if(!uc(s.precondition,o))return l;const d=s.value.clone(),f=m_(s.fieldTransforms,c,o);return d.setAll(f),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof bs?function(s,o,l,c){if(!uc(s.precondition,o))return l;const d=m_(s.fieldTransforms,c,o),f=o.data;return f.setAll(I1(s)),f.setAll(d),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(p=>p.field))}(t,e,n,r):function(s,o,l){return uc(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l}(t,e,n)}function UR(t,e){let n=null;for(const r of t.fieldTransforms){const i=e.data.field(r.field),s=_1(r.transform,i||null);s!=null&&(n===null&&(n=Wn.empty()),n.set(r.field,s))}return n||null}function h_(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&ra(r,i,(s,o)=>VR(s,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Zl extends Md{constructor(e,n,r,i=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class bs extends Md{constructor(e,n,r,i,s=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function I1(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function f_(t,e,n){const r=new Map;et(t.length===n.length,32656,{Ae:n.length,Re:t.length});for(let i=0;i<n.length;i++){const s=t[i],o=s.transform,l=e.data.field(s.field);r.set(s.field,MR(o,l,n[i]))}return r}function m_(t,e,n){const r=new Map;for(const i of t){const s=i.transform,o=n.data.field(i.field);r.set(i.field,OR(s,o,e))}return r}class Wp extends Md{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class BR extends Md{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class $R{constructor(e,n,r,i){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&FR(s,e,r[i])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=ul(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=ul(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=y1();return this.mutations.forEach(i=>{const s=e.get(i.key),o=s.overlayedDocument;let l=this.applyToLocalView(o,s.mutatedFields);l=n.has(i.key)?null:l;const c=S1(o,l);c!==null&&r.set(i.key,c),o.isValidDocument()||o.convertToNoDocument(Ae.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Fe())}isEqual(e){return this.batchId===e.batchId&&ra(this.mutations,e.mutations,(n,r)=>h_(n,r))&&ra(this.baseMutations,e.baseMutations,(n,r)=>h_(n,r))}}class qp{constructor(e,n,r,i){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=i}static from(e,n,r){et(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=function(){return NR}();const s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new qp(e,n,r,i)}}/**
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
 */class jR{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class HR{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var Ht,Be;function WR(t){switch(t){case j.OK:return Se(64938);case j.CANCELLED:case j.UNKNOWN:case j.DEADLINE_EXCEEDED:case j.RESOURCE_EXHAUSTED:case j.INTERNAL:case j.UNAVAILABLE:case j.UNAUTHENTICATED:return!1;case j.INVALID_ARGUMENT:case j.NOT_FOUND:case j.ALREADY_EXISTS:case j.PERMISSION_DENIED:case j.FAILED_PRECONDITION:case j.ABORTED:case j.OUT_OF_RANGE:case j.UNIMPLEMENTED:case j.DATA_LOSS:return!0;default:return Se(15467,{code:t})}}function k1(t){if(t===void 0)return Ni("GRPC error has no .code"),j.UNKNOWN;switch(t){case Ht.OK:return j.OK;case Ht.CANCELLED:return j.CANCELLED;case Ht.UNKNOWN:return j.UNKNOWN;case Ht.DEADLINE_EXCEEDED:return j.DEADLINE_EXCEEDED;case Ht.RESOURCE_EXHAUSTED:return j.RESOURCE_EXHAUSTED;case Ht.INTERNAL:return j.INTERNAL;case Ht.UNAVAILABLE:return j.UNAVAILABLE;case Ht.UNAUTHENTICATED:return j.UNAUTHENTICATED;case Ht.INVALID_ARGUMENT:return j.INVALID_ARGUMENT;case Ht.NOT_FOUND:return j.NOT_FOUND;case Ht.ALREADY_EXISTS:return j.ALREADY_EXISTS;case Ht.PERMISSION_DENIED:return j.PERMISSION_DENIED;case Ht.FAILED_PRECONDITION:return j.FAILED_PRECONDITION;case Ht.ABORTED:return j.ABORTED;case Ht.OUT_OF_RANGE:return j.OUT_OF_RANGE;case Ht.UNIMPLEMENTED:return j.UNIMPLEMENTED;case Ht.DATA_LOSS:return j.DATA_LOSS;default:return Se(39323,{code:t})}}(Be=Ht||(Ht={}))[Be.OK=0]="OK",Be[Be.CANCELLED=1]="CANCELLED",Be[Be.UNKNOWN=2]="UNKNOWN",Be[Be.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Be[Be.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Be[Be.NOT_FOUND=5]="NOT_FOUND",Be[Be.ALREADY_EXISTS=6]="ALREADY_EXISTS",Be[Be.PERMISSION_DENIED=7]="PERMISSION_DENIED",Be[Be.UNAUTHENTICATED=16]="UNAUTHENTICATED",Be[Be.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Be[Be.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Be[Be.ABORTED=10]="ABORTED",Be[Be.OUT_OF_RANGE=11]="OUT_OF_RANGE",Be[Be.UNIMPLEMENTED=12]="UNIMPLEMENTED",Be[Be.INTERNAL=13]="INTERNAL",Be[Be.UNAVAILABLE=14]="UNAVAILABLE",Be[Be.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const qR=new as([4294967295,4294967295],0);function p_(t){const e=KT().encode(t),n=new FT;return n.update(e),new Uint8Array(n.digest())}function g_(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new as([n,r],0),new as([i,s],0)]}class Kp{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new qa(`Invalid padding: ${n}`);if(r<0)throw new qa(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new qa(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new qa(`Invalid padding when bitmap length is 0: ${n}`);this.fe=8*e.length-n,this.ge=as.fromNumber(this.fe)}pe(e,n,r){let i=e.add(n.multiply(as.fromNumber(r)));return i.compare(qR)===1&&(i=new as([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const n=p_(e),[r,i]=g_(n);for(let s=0;s<this.hashCount;s++){const o=this.pe(r,i,s);if(!this.ye(o))return!1}return!0}static create(e,n,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new Kp(s,i,n);return r.forEach(l=>o.insert(l)),o}insert(e){if(this.fe===0)return;const n=p_(e),[r,i]=g_(n);for(let s=0;s<this.hashCount;s++){const o=this.pe(r,i,s);this.we(o)}}we(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class qa extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Ld{constructor(e,n,r,i,s){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const i=new Map;return i.set(e,eu.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Ld(Ae.min(),i,new Nt(Me),Pi(),Fe())}}class eu{constructor(e,n,r,i,s){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new eu(r,n,Fe(),Fe(),Fe())}}/**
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
 */class cc{constructor(e,n,r,i){this.Se=e,this.removedTargetIds=n,this.key=r,this.be=i}}class b1{constructor(e,n){this.targetId=e,this.De=n}}class A1{constructor(e,n,r=En.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=i}}class y_{constructor(){this.ve=0,this.Ce=v_(),this.Fe=En.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Fe(),n=Fe(),r=Fe();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:n=n.add(i);break;case 1:r=r.add(i);break;default:Se(38017,{changeType:s})}}),new eu(this.Fe,this.Me,e,n,r)}ke(){this.xe=!1,this.Ce=v_()}qe(e,n){this.xe=!0,this.Ce=this.Ce.insert(e,n)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,et(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class KR{constructor(e){this.We=e,this.Ge=new Map,this.ze=Pi(),this.je=Ou(),this.Je=Ou(),this.He=new Nt(Me)}Ye(e){for(const n of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(n,e.be):this.Xe(n,e.key,e.be);for(const n of e.removedTargetIds)this.Xe(n,e.key,e.be)}et(e){this.forEachTarget(e,n=>{const r=this.tt(n);switch(e.state){case 0:this.nt(n)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(n);break;case 3:this.nt(n)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(n)&&(this.rt(n),r.Be(e.resumeToken));break;default:Se(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.Ge.forEach((r,i)=>{this.nt(i)&&n(i)})}it(e){const n=e.targetId,r=e.De.count,i=this.st(n);if(i){const s=i.target;if(dm(s))if(r===0){const o=new ge(s.path);this.Xe(n,o,Rn.newNoDocument(o,Ae.min()))}else et(r===1,20013,{expectedCount:r});else{const o=this.ot(n);if(o!==r){const l=this._t(e),c=l?this.ut(l,e,o):1;if(c!==0){this.rt(n);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(n,d)}}}}}_t(e){const n=e.De.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=n;let o,l;try{o=ms(r).toUint8Array()}catch(c){if(c instanceof JT)return ds("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new Kp(o,i,s)}catch(c){return ds(c instanceof qa?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.fe===0?null:l}ut(e,n,r){return n.De.count===r-this.ht(e,n.targetId)?0:2}ht(e,n){const r=this.We.getRemoteKeysForTarget(n);let i=0;return r.forEach(s=>{const o=this.We.lt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Xe(n,s,null),i++)}),i}Pt(e){const n=new Map;this.Ge.forEach((s,o)=>{const l=this.st(o);if(l){if(s.current&&dm(l.target)){const c=new ge(l.target.path);this.Tt(c).has(o)||this.It(o,c)||this.Xe(o,c,Rn.newNoDocument(c,e))}s.Ne&&(n.set(o,s.Le()),s.ke())}});let r=Fe();this.Je.forEach((s,o)=>{let l=!0;o.forEachWhile(c=>{const d=this.st(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(s))}),this.ze.forEach((s,o)=>o.setReadTime(e));const i=new Ld(e,n,this.He,this.ze,r);return this.ze=Pi(),this.je=Ou(),this.Je=Ou(),this.He=new Nt(Me),i}Ze(e,n){if(!this.nt(e))return;const r=this.It(e,n.key)?2:0;this.tt(e).qe(n.key,r),this.ze=this.ze.insert(n.key,n),this.je=this.je.insert(n.key,this.Tt(n.key).add(e)),this.Je=this.Je.insert(n.key,this.dt(n.key).add(e))}Xe(e,n,r){if(!this.nt(e))return;const i=this.tt(e);this.It(e,n)?i.qe(n,1):i.Qe(n),this.Je=this.Je.insert(n,this.dt(n).delete(e)),this.Je=this.Je.insert(n,this.dt(n).add(e)),r&&(this.ze=this.ze.insert(n,r))}removeTarget(e){this.Ge.delete(e)}ot(e){const n=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let n=this.Ge.get(e);return n||(n=new y_,this.Ge.set(e,n)),n}dt(e){let n=this.Je.get(e);return n||(n=new rn(Me),this.Je=this.Je.insert(e,n)),n}Tt(e){let n=this.je.get(e);return n||(n=new rn(Me),this.je=this.je.insert(e,n)),n}nt(e){const n=this.st(e)!==null;return n||ae("WatchChangeAggregator","Detected inactive target",e),n}st(e){const n=this.Ge.get(e);return n&&n.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new y_),this.We.getRemoteKeysForTarget(e).forEach(n=>{this.Xe(e,n,null)})}It(e,n){return this.We.getRemoteKeysForTarget(e).has(n)}}function Ou(){return new Nt(ge.comparator)}function v_(){return new Nt(ge.comparator)}const GR={asc:"ASCENDING",desc:"DESCENDING"},QR={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},XR={and:"AND",or:"OR"};class YR{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function mm(t,e){return t.useProto3Json||Pd(e)?e:{value:e}}function Qc(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function C1(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function JR(t,e){return Qc(t,e.toTimestamp())}function ri(t){return et(!!t,49232),Ae.fromTimestamp(function(n){const r=fs(n);return new wt(r.seconds,r.nanos)}(t))}function Gp(t,e){return pm(t,e).canonicalString()}function pm(t,e){const n=function(i){return new mt(["projects",i.projectId,"databases",i.database])}(t).child("documents");return e===void 0?n:n.child(e)}function N1(t){const e=mt.fromString(t);return et(O1(e),10190,{key:e.toString()}),e}function gm(t,e){return Gp(t.databaseId,e.path)}function Fh(t,e){const n=N1(e);if(n.get(1)!==t.databaseId.projectId)throw new oe(j.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new oe(j.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ge(R1(n))}function P1(t,e){return Gp(t.databaseId,e)}function ZR(t){const e=N1(t);return e.length===4?mt.emptyPath():R1(e)}function ym(t){return new mt(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function R1(t){return et(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function __(t,e,n){return{name:gm(t,e),fields:n.value.mapValue.fields}}function e2(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:Se(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(d,f){return d.useProto3Json?(et(f===void 0||typeof f=="string",58123),En.fromBase64String(f||"")):(et(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),En.fromUint8Array(f||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&function(d){const f=d.code===void 0?j.UNKNOWN:k1(d.code);return new oe(f,d.message||"")}(o);n=new A1(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=Fh(t,r.document.name),s=ri(r.document.updateTime),o=r.document.createTime?ri(r.document.createTime):Ae.min(),l=new Wn({mapValue:{fields:r.document.fields}}),c=Rn.newFoundDocument(i,s,o,l),d=r.targetIds||[],f=r.removedTargetIds||[];n=new cc(d,f,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=Fh(t,r.document),s=r.readTime?ri(r.readTime):Ae.min(),o=Rn.newNoDocument(i,s),l=r.removedTargetIds||[];n=new cc([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=Fh(t,r.document),s=r.removedTargetIds||[];n=new cc([],s,i,null)}else{if(!("filter"in e))return Se(11601,{At:e});{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,o=new HR(i,s),l=r.targetId;n=new b1(l,o)}}return n}function t2(t,e){let n;if(e instanceof Zl)n={update:__(t,e.key,e.value)};else if(e instanceof Wp)n={delete:gm(t,e.key)};else if(e instanceof bs)n={update:__(t,e.key,e.data),updateMask:c2(e.fieldMask)};else{if(!(e instanceof BR))return Se(16599,{Rt:e.type});n={verify:gm(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(s,o){const l=o.transform;if(l instanceof Vl)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof zl)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Fl)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Gc)return{fieldPath:o.field.canonicalString(),increment:l.Ee};throw Se(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:JR(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:Se(27497)}(t,e.precondition)),n}function n2(t,e){return t&&t.length>0?(et(e!==void 0,14353),t.map(n=>function(i,s){let o=i.updateTime?ri(i.updateTime):ri(s);return o.isEqual(Ae.min())&&(o=ri(s)),new zR(o,i.transformResults||[])}(n,e))):[]}function r2(t,e){return{documents:[P1(t,e.path)]}}function i2(t,e){const n={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=P1(t,i);const s=function(d){if(d.length!==0)return D1($r.create(d,"and"))}(e.filters);s&&(n.structuredQuery.where=s);const o=function(d){if(d.length!==0)return d.map(f=>function(g){return{field:So(g.field),direction:a2(g.dir)}}(f))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const l=mm(t,e.limit);return l!==null&&(n.structuredQuery.limit=l),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{Vt:n,parent:i}}function s2(t){let e=ZR(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let i=null;if(r>0){et(r===1,65062);const f=n.from[0];f.allDescendants?i=f.collectionId:e=e.child(f.collectionId)}let s=[];n.where&&(s=function(p){const g=x1(p);return g instanceof $r&&l1(g)?g.getFilters():[g]}(n.where));let o=[];n.orderBy&&(o=function(p){return p.map(g=>function(N){return new Ll(Io(N.field),function(z){switch(z){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(N.direction))}(g))}(n.orderBy));let l=null;n.limit&&(l=function(p){let g;return g=typeof p=="object"?p.value:p,Pd(g)?null:g}(n.limit));let c=null;n.startAt&&(c=function(p){const g=!!p.before,T=p.values||[];return new Kc(T,g)}(n.startAt));let d=null;return n.endAt&&(d=function(p){const g=!p.before,T=p.values||[];return new Kc(T,g)}(n.endAt)),IR(e,i,o,s,l,"F",c,d)}function o2(t,e){const n=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Se(28987,{purpose:i})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function x1(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Io(n.unaryFilter.field);return Kt.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=Io(n.unaryFilter.field);return Kt.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Io(n.unaryFilter.field);return Kt.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Io(n.unaryFilter.field);return Kt.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Se(61313);default:return Se(60726)}}(t):t.fieldFilter!==void 0?function(n){return Kt.create(Io(n.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Se(58110);default:return Se(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return $r.create(n.compositeFilter.filters.map(r=>x1(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return Se(1026)}}(n.compositeFilter.op))}(t):Se(30097,{filter:t})}function a2(t){return GR[t]}function l2(t){return QR[t]}function u2(t){return XR[t]}function So(t){return{fieldPath:t.canonicalString()}}function Io(t){return yn.fromServerFormat(t.fieldPath)}function D1(t){return t instanceof Kt?function(n){if(n.op==="=="){if(o_(n.value))return{unaryFilter:{field:So(n.field),op:"IS_NAN"}};if(s_(n.value))return{unaryFilter:{field:So(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(o_(n.value))return{unaryFilter:{field:So(n.field),op:"IS_NOT_NAN"}};if(s_(n.value))return{unaryFilter:{field:So(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:So(n.field),op:l2(n.op),value:n.value}}}(t):t instanceof $r?function(n){const r=n.getFilters().map(i=>D1(i));return r.length===1?r[0]:{compositeFilter:{op:u2(n.op),filters:r}}}(t):Se(54877,{filter:t})}function c2(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function O1(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */class Xi{constructor(e,n,r,i,s=Ae.min(),o=Ae.min(),l=En.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=c}withSequenceNumber(e){return new Xi(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Xi(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Xi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Xi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class d2{constructor(e){this.gt=e}}function h2(t){const e=s2({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?fm(e,e.limit,"L"):e}/**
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
 */class f2{constructor(){this.Dn=new m2}addToCollectionParentIndex(e,n){return this.Dn.add(n),W.resolve()}getCollectionParents(e,n){return W.resolve(this.Dn.getEntries(n))}addFieldIndex(e,n){return W.resolve()}deleteFieldIndex(e,n){return W.resolve()}deleteAllFieldIndexes(e){return W.resolve()}createTargetIndexes(e,n){return W.resolve()}getDocumentsMatchingTarget(e,n){return W.resolve(null)}getIndexType(e,n){return W.resolve(0)}getFieldIndexes(e,n){return W.resolve([])}getNextCollectionGroupToUpdate(e){return W.resolve(null)}getMinOffset(e,n){return W.resolve(hs.min())}getMinOffsetFromCollectionGroup(e,n){return W.resolve(hs.min())}updateCollectionGroup(e,n,r){return W.resolve()}updateIndexEntries(e,n){return W.resolve()}}class m2{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n]||new rn(mt.comparator),s=!i.has(r);return this.index[n]=i.add(r),s}has(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n];return i&&i.has(r)}getEntries(e){return(this.index[e]||new rn(mt.comparator)).toArray()}}/**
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
 */const E_={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},M1=41943040;class jn{static withCacheSize(e){return new jn(e,jn.DEFAULT_COLLECTION_PERCENTILE,jn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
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
 */jn.DEFAULT_COLLECTION_PERCENTILE=10,jn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,jn.DEFAULT=new jn(M1,jn.DEFAULT_COLLECTION_PERCENTILE,jn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),jn.DISABLED=new jn(-1,0,0);/**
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
 */class oa{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new oa(0)}static ur(){return new oa(-1)}}/**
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
 */const w_="LruGarbageCollector",p2=1048576;function T_([t,e],[n,r]){const i=Me(t,n);return i===0?Me(e,r):i}class g2{constructor(e){this.Tr=e,this.buffer=new rn(T_),this.Ir=0}dr(){return++this.Ir}Er(e){const n=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();T_(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class y2{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){ae(w_,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){ya(n)?ae(w_,"Ignoring IndexedDB error during garbage collection: ",n):await ga(n)}await this.Rr(3e5)})}}class v2{constructor(e,n){this.Vr=e,this.params=n}calculateTargetCount(e,n){return this.Vr.mr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return W.resolve(Nd.ue);const r=new g2(n);return this.Vr.forEachTarget(e,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.Vr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.Vr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(ae("LruGarbageCollector","Garbage collection skipped; disabled"),W.resolve(E_)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(ae("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),E_):this.pr(e,n))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,n){let r,i,s,o,l,c,d;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(p=>(p>this.params.maximumSequenceNumbersToCollect?(ae("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${p}`),i=this.params.maximumSequenceNumbersToCollect):i=p,o=Date.now(),this.nthSequenceNumber(e,i))).next(p=>(r=p,l=Date.now(),this.removeTargets(e,r,n))).next(p=>(s=p,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(p=>(d=Date.now(),wo()<=ze.DEBUG&&ae("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${i} in `+(l-o)+`ms
	Removed ${s} targets in `+(c-l)+`ms
	Removed ${p} documents in `+(d-c)+`ms
Total Duration: ${d-f}ms`),W.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:p})))}}function _2(t,e){return new v2(t,e)}/**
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
 */class E2{constructor(){this.changes=new uo(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,Rn.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?W.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class w2{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class T2{constructor(e,n,r,i){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,n))).next(i=>(r!==null&&ul(r.mutation,i,lr.empty(),wt.now()),i))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Fe()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Fe()){const i=Fs();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,r).next(s=>{let o=Wa();return s.forEach((l,c)=>{o=o.insert(l,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Fs();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Fe()))}populateOverlays(e,n,r){const i=[];return r.forEach(s=>{n.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,l)=>{n.set(o,l)})})}computeViews(e,n,r,i){let s=Pi();const o=ll(),l=function(){return ll()}();return n.forEach((c,d)=>{const f=r.get(d.key);i.has(d.key)&&(f===void 0||f.mutation instanceof bs)?s=s.insert(d.key,d):f!==void 0?(o.set(d.key,f.mutation.getFieldMask()),ul(f.mutation,d,f.mutation.getFieldMask(),wt.now())):o.set(d.key,lr.empty())}),this.recalculateAndSaveOverlays(e,s).next(c=>(c.forEach((d,f)=>o.set(d,f)),n.forEach((d,f)=>{var p;return l.set(d,new w2(f,(p=o.get(d))!==null&&p!==void 0?p:null))}),l))}recalculateAndSaveOverlays(e,n){const r=ll();let i=new Nt((o,l)=>o-l),s=Fe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const l of o)l.keys().forEach(c=>{const d=n.get(c);if(d===null)return;let f=r.get(c)||lr.empty();f=l.applyToLocalView(d,f),r.set(c,f);const p=(i.get(l.batchId)||Fe()).add(c);i=i.insert(l.batchId,p)})}).next(()=>{const o=[],l=i.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),d=c.key,f=c.value,p=y1();f.forEach(g=>{if(!s.has(g)){const T=S1(n.get(g),r.get(g));T!==null&&p.set(g,T),s=s.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,p))}return W.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,i){return function(o){return ge.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):h1(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,i):this.getDocumentsMatchingCollectionQuery(e,n,r,i)}getNextDocuments(e,n,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,i).next(s=>{const o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,i-s.size):W.resolve(Fs());let l=xl,c=s;return o.next(d=>W.forEach(d,(f,p)=>(l<p.largestBatchId&&(l=p.largestBatchId),s.get(f)?W.resolve():this.remoteDocumentCache.getEntry(e,f).next(g=>{c=c.insert(f,g)}))).next(()=>this.populateOverlays(e,d,s)).next(()=>this.computeViews(e,c,d,Fe())).next(f=>({batchId:l,changes:g1(f)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ge(n)).next(r=>{let i=Wa();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,n,r,i){const s=n.collectionGroup;let o=Wa();return this.indexManager.getCollectionParents(e,s).next(l=>W.forEach(l,c=>{const d=function(p,g){return new va(g,null,p.explicitOrderBy.slice(),p.filters.slice(),p.limit,p.limitType,p.startAt,p.endAt)}(n,c.child(s));return this.getDocumentsMatchingCollectionQuery(e,d,r,i).next(f=>{f.forEach((p,g)=>{o=o.insert(p,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,s,i))).next(o=>{s.forEach((c,d)=>{const f=d.getKey();o.get(f)===null&&(o=o.insert(f,Rn.newInvalidDocument(f)))});let l=Wa();return o.forEach((c,d)=>{const f=s.get(c);f!==void 0&&ul(f.mutation,d,lr.empty(),wt.now()),Dd(n,d)&&(l=l.insert(c,d))}),l})}}/**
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
 */class S2{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,n){return W.resolve(this.Br.get(n))}saveBundleMetadata(e,n){return this.Br.set(n.id,function(i){return{id:i.id,version:i.version,createTime:ri(i.createTime)}}(n)),W.resolve()}getNamedQuery(e,n){return W.resolve(this.Lr.get(n))}saveNamedQuery(e,n){return this.Lr.set(n.name,function(i){return{name:i.name,query:h2(i.bundledQuery),readTime:ri(i.readTime)}}(n)),W.resolve()}}/**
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
 */class I2{constructor(){this.overlays=new Nt(ge.comparator),this.kr=new Map}getOverlay(e,n){return W.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Fs();return W.forEach(n,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((i,s)=>{this.wt(e,n,s)}),W.resolve()}removeOverlaysForBatchId(e,n,r){const i=this.kr.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(r)),W.resolve()}getOverlaysForCollection(e,n,r){const i=Fs(),s=n.length+1,o=new ge(n.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const c=l.getNext().value,d=c.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===s&&c.largestBatchId>r&&i.set(c.getKey(),c)}return W.resolve(i)}getOverlaysForCollectionGroup(e,n,r,i){let s=new Nt((d,f)=>d-f);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let f=s.get(d.largestBatchId);f===null&&(f=Fs(),s=s.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const l=Fs(),c=s.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((d,f)=>l.set(d,f)),!(l.size()>=i)););return W.resolve(l)}wt(e,n,r){const i=this.overlays.get(r.key);if(i!==null){const o=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new jR(n,r));let s=this.kr.get(n);s===void 0&&(s=Fe(),this.kr.set(n,s)),this.kr.set(n,s.add(r.key))}}/**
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
 */class k2{constructor(){this.sessionToken=En.EMPTY_BYTE_STRING}getSessionToken(e){return W.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,W.resolve()}}/**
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
 */class Qp{constructor(){this.qr=new rn(on.Qr),this.$r=new rn(on.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,n){const r=new on(e,n);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Wr(new on(e,n))}Gr(e,n){e.forEach(r=>this.removeReference(r,n))}zr(e){const n=new ge(new mt([])),r=new on(n,e),i=new on(n,e+1),s=[];return this.$r.forEachInRange([r,i],o=>{this.Wr(o),s.push(o.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const n=new ge(new mt([])),r=new on(n,e),i=new on(n,e+1);let s=Fe();return this.$r.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){const n=new on(e,0),r=this.qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class on{constructor(e,n){this.key=e,this.Hr=n}static Qr(e,n){return ge.comparator(e.key,n.key)||Me(e.Hr,n.Hr)}static Ur(e,n){return Me(e.Hr,n.Hr)||ge.comparator(e.key,n.key)}}/**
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
 */class b2{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.er=1,this.Yr=new rn(on.Qr)}checkEmpty(e){return W.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,i){const s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new $R(s,n,r,i);this.mutationQueue.push(o);for(const l of i)this.Yr=this.Yr.add(new on(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return W.resolve(o)}lookupMutationBatch(e,n){return W.resolve(this.Zr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,i=this.Xr(r),s=i<0?0:i;return W.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return W.resolve(this.mutationQueue.length===0?zp:this.er-1)}getAllMutationBatches(e){return W.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new on(n,0),i=new on(n,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],o=>{const l=this.Zr(o.Hr);s.push(l)}),W.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new rn(Me);return n.forEach(i=>{const s=new on(i,0),o=new on(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,o],l=>{r=r.add(l.Hr)})}),W.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,i=r.length+1;let s=r;ge.isDocumentKey(s)||(s=s.child(""));const o=new on(new ge(s),0);let l=new rn(Me);return this.Yr.forEachWhile(c=>{const d=c.key.path;return!!r.isPrefixOf(d)&&(d.length===i&&(l=l.add(c.Hr)),!0)},o),W.resolve(this.ei(l))}ei(e){const n=[];return e.forEach(r=>{const i=this.Zr(r);i!==null&&n.push(i)}),n}removeMutationBatch(e,n){et(this.ti(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return W.forEach(n.mutations,i=>{const s=new on(i.key,n.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=r})}rr(e){}containsKey(e,n){const r=new on(n,0),i=this.Yr.firstAfterOrEqual(r);return W.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,W.resolve()}ti(e,n){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const n=this.Xr(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class A2{constructor(e){this.ni=e,this.docs=function(){return new Nt(ge.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,i=this.docs.get(r),s=i?i.size:0,o=this.ni(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return W.resolve(r?r.document.mutableCopy():Rn.newInvalidDocument(n))}getEntries(e,n){let r=Pi();return n.forEach(i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():Rn.newInvalidDocument(i))}),W.resolve(r)}getDocumentsMatchingQuery(e,n,r,i){let s=Pi();const o=n.path,l=new ge(o.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:d,value:{document:f}}=c.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||nR(tR(f),r)<=0||(i.has(f.key)||Dd(n,f))&&(s=s.insert(f.key,f.mutableCopy()))}return W.resolve(s)}getAllFromCollectionGroup(e,n,r,i){Se(9500)}ri(e,n){return W.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new C2(this)}getSize(e){return W.resolve(this.size)}}class C2 extends E2{constructor(e){super(),this.Or=e}applyChanges(e){const n=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?n.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)}),W.waitFor(n)}getFromCache(e,n){return this.Or.getEntry(e,n)}getAllFromCache(e,n){return this.Or.getEntries(e,n)}}/**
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
 */class N2{constructor(e){this.persistence=e,this.ii=new uo(n=>Bp(n),$p),this.lastRemoteSnapshotVersion=Ae.min(),this.highestTargetId=0,this.si=0,this.oi=new Qp,this.targetCount=0,this._i=oa.ar()}forEachTarget(e,n){return this.ii.forEach((r,i)=>n(i)),W.resolve()}getLastRemoteSnapshotVersion(e){return W.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return W.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),W.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.si&&(this.si=n),W.resolve()}hr(e){this.ii.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this._i=new oa(n),this.highestTargetId=n),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,n){return this.hr(n),this.targetCount+=1,W.resolve()}updateTargetData(e,n){return this.hr(n),W.resolve()}removeTargetData(e,n){return this.ii.delete(n.target),this.oi.zr(n.targetId),this.targetCount-=1,W.resolve()}removeTargets(e,n,r){let i=0;const s=[];return this.ii.forEach((o,l)=>{l.sequenceNumber<=n&&r.get(l.targetId)===null&&(this.ii.delete(o),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)}),W.waitFor(s).next(()=>i)}getTargetCount(e){return W.resolve(this.targetCount)}getTargetData(e,n){const r=this.ii.get(n)||null;return W.resolve(r)}addMatchingKeys(e,n,r){return this.oi.Kr(n,r),W.resolve()}removeMatchingKeys(e,n,r){this.oi.Gr(n,r);const i=this.persistence.referenceDelegate,s=[];return i&&n.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),W.waitFor(s)}removeMatchingKeysForTargetId(e,n){return this.oi.zr(n),W.resolve()}getMatchingKeysForTargetId(e,n){const r=this.oi.Jr(n);return W.resolve(r)}containsKey(e,n){return W.resolve(this.oi.containsKey(n))}}/**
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
 */class L1{constructor(e,n){this.ai={},this.overlays={},this.ui=new Nd(0),this.ci=!1,this.ci=!0,this.li=new k2,this.referenceDelegate=e(this),this.hi=new N2(this),this.indexManager=new f2,this.remoteDocumentCache=function(i){return new A2(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new d2(n),this.Ti=new S2(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new I2,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ai[e.toKey()];return r||(r=new b2(n,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,n,r){ae("MemoryPersistence","Starting transaction:",e);const i=new P2(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,n){return W.or(Object.values(this.ai).map(r=>()=>r.containsKey(e,n)))}}class P2 extends iR{constructor(e){super(),this.currentSequenceNumber=e}}class Xp{constructor(e){this.persistence=e,this.Ai=new Qp,this.Ri=null}static Vi(e){return new Xp(e)}get mi(){if(this.Ri)return this.Ri;throw Se(60996)}addReference(e,n,r){return this.Ai.addReference(r,n),this.mi.delete(r.toString()),W.resolve()}removeReference(e,n,r){return this.Ai.removeReference(r,n),this.mi.add(r.toString()),W.resolve()}markPotentiallyOrphaned(e,n){return this.mi.add(n.toString()),W.resolve()}removeTarget(e,n){this.Ai.zr(n.targetId).forEach(i=>this.mi.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>r.removeTargetData(e,n))}Ii(){this.Ri=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return W.forEach(this.mi,r=>{const i=ge.fromPath(r);return this.fi(e,i).next(s=>{s||n.removeEntry(i,Ae.min())})}).next(()=>(this.Ri=null,n.apply(e)))}updateLimboDocument(e,n){return this.fi(e,n).next(r=>{r?this.mi.delete(n.toString()):this.mi.add(n.toString())})}Pi(e){return 0}fi(e,n){return W.or([()=>W.resolve(this.Ai.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ei(e,n)])}}class Xc{constructor(e,n){this.persistence=e,this.gi=new uo(r=>aR(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=_2(this,n)}static Vi(e,n){return new Xc(e,n)}Ii(){}di(e){return W.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}mr(e){const n=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(i=>r+i))}yr(e){let n=0;return this.gr(e,r=>{n++}).next(()=>n)}gr(e,n){return W.forEach(this.gi,(r,i)=>this.Sr(e,r,i).next(s=>s?W.resolve():n(i)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,o=>this.Sr(e,o,n).next(l=>{l||(r++,s.removeEntry(o,Ae.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.gi.set(n,e.currentSequenceNumber),W.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.gi.set(r,e.currentSequenceNumber),W.resolve()}removeReference(e,n,r){return this.gi.set(r,e.currentSequenceNumber),W.resolve()}updateLimboDocument(e,n){return this.gi.set(n,e.currentSequenceNumber),W.resolve()}Pi(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=ac(e.data.value)),n}Sr(e,n,r){return W.or([()=>this.persistence.Ei(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const i=this.gi.get(n);return W.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Yp{constructor(e,n,r,i){this.targetId=e,this.fromCache=n,this.Is=r,this.ds=i}static Es(e,n){let r=Fe(),i=Fe();for(const s of n.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new Yp(e,n.fromCache,r,i)}}/**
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
 */class R2{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class x2{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return dA()?8:sR(On())>0?6:4}()}initialize(e,n){this.gs=e,this.indexManager=n,this.As=!0}getDocumentsMatchingQuery(e,n,r,i){const s={result:null};return this.ps(e,n).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.ys(e,n,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;const o=new R2;return this.ws(e,n,o).next(l=>{if(s.result=l,this.Rs)return this.Ss(e,n,o,l.size)})}).next(()=>s.result)}Ss(e,n,r,i){return r.documentReadCount<this.Vs?(wo()<=ze.DEBUG&&ae("QueryEngine","SDK will not create cache indexes for query:",To(n),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),W.resolve()):(wo()<=ze.DEBUG&&ae("QueryEngine","Query:",To(n),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(wo()<=ze.DEBUG&&ae("QueryEngine","The SDK decides to create cache indexes for query:",To(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ni(n))):W.resolve())}ps(e,n){if(c_(n))return W.resolve(null);let r=ni(n);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=fm(n,null,"F"),r=ni(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{const o=Fe(...s);return this.gs.getDocuments(e,o).next(l=>this.indexManager.getMinOffset(e,r).next(c=>{const d=this.bs(n,l);return this.Ds(n,d,o,c.readTime)?this.ps(e,fm(n,null,"F")):this.vs(e,d,n,c)}))})))}ys(e,n,r,i){return c_(n)||i.isEqual(Ae.min())?W.resolve(null):this.gs.getDocuments(e,r).next(s=>{const o=this.bs(n,s);return this.Ds(n,o,r,i)?W.resolve(null):(wo()<=ze.DEBUG&&ae("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),To(n)),this.vs(e,o,n,eR(i,xl)).next(l=>l))})}bs(e,n){let r=new rn(m1(e));return n.forEach((i,s)=>{Dd(e,s)&&(r=r.add(s))}),r}Ds(e,n,r,i){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const s=e.limitType==="F"?n.last():n.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,n,r){return wo()<=ze.DEBUG&&ae("QueryEngine","Using full collection scan to execute query:",To(n)),this.gs.getDocumentsMatchingQuery(e,n,hs.min(),r)}vs(e,n,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next(s=>(n.forEach(o=>{s=s.insert(o.key,o)}),s))}}/**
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
 */const Jp="LocalStore",D2=3e8;class O2{constructor(e,n,r,i){this.persistence=e,this.Cs=n,this.serializer=i,this.Fs=new Nt(Me),this.Ms=new uo(s=>Bp(s),$p),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new T2(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Fs))}}function M2(t,e,n,r){return new O2(t,e,n,r)}async function V1(t,e){const n=Pe(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let i;return n.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,n.Ns(e),n.mutationQueue.getAllMutationBatches(r))).next(s=>{const o=[],l=[];let c=Fe();for(const d of i){o.push(d.batchId);for(const f of d.mutations)c=c.add(f.key)}for(const d of s){l.push(d.batchId);for(const f of d.mutations)c=c.add(f.key)}return n.localDocuments.getDocuments(r,c).next(d=>({Bs:d,removedBatchIds:o,addedBatchIds:l}))})})}function L2(t,e){const n=Pe(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=e.batch.keys(),s=n.Os.newChangeBuffer({trackRemovals:!0});return function(l,c,d,f){const p=d.batch,g=p.keys();let T=W.resolve();return g.forEach(N=>{T=T.next(()=>f.getEntry(c,N)).next(D=>{const z=d.docVersions.get(N);et(z!==null,48541),D.version.compareTo(z)<0&&(p.applyToRemoteDocument(D,d),D.isValidDocument()&&(D.setReadTime(d.commitVersion),f.addEntry(D)))})}),T.next(()=>l.mutationQueue.removeMutationBatch(c,p))}(n,r,e,s).next(()=>s.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(l){let c=Fe();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(c=c.add(l.batch.mutations[d].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,i))})}function z1(t){const e=Pe(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.hi.getLastRemoteSnapshotVersion(n))}function V2(t,e){const n=Pe(t),r=e.snapshotVersion;let i=n.Fs;return n.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{const o=n.Os.newChangeBuffer({trackRemovals:!0});i=n.Fs;const l=[];e.targetChanges.forEach((f,p)=>{const g=i.get(p);if(!g)return;l.push(n.hi.removeMatchingKeys(s,f.removedDocuments,p).next(()=>n.hi.addMatchingKeys(s,f.addedDocuments,p)));let T=g.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(p)!==null?T=T.withResumeToken(En.EMPTY_BYTE_STRING,Ae.min()).withLastLimboFreeSnapshotVersion(Ae.min()):f.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(f.resumeToken,r)),i=i.insert(p,T),function(D,z,k){return D.resumeToken.approximateByteSize()===0||z.snapshotVersion.toMicroseconds()-D.snapshotVersion.toMicroseconds()>=D2?!0:k.addedDocuments.size+k.modifiedDocuments.size+k.removedDocuments.size>0}(g,T,f)&&l.push(n.hi.updateTargetData(s,T))});let c=Pi(),d=Fe();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&l.push(n.persistence.referenceDelegate.updateLimboDocument(s,f))}),l.push(z2(s,o,e.documentUpdates).next(f=>{c=f.Ls,d=f.ks})),!r.isEqual(Ae.min())){const f=n.hi.getLastRemoteSnapshotVersion(s).next(p=>n.hi.setTargetsMetadata(s,s.currentSequenceNumber,r));l.push(f)}return W.waitFor(l).next(()=>o.apply(s)).next(()=>n.localDocuments.getLocalViewOfDocuments(s,c,d)).next(()=>c)}).then(s=>(n.Fs=i,s))}function z2(t,e,n){let r=Fe(),i=Fe();return n.forEach(s=>r=r.add(s)),e.getEntries(t,r).next(s=>{let o=Pi();return n.forEach((l,c)=>{const d=s.get(l);c.isFoundDocument()!==d.isFoundDocument()&&(i=i.add(l)),c.isNoDocument()&&c.version.isEqual(Ae.min())?(e.removeEntry(l,c.readTime),o=o.insert(l,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),o=o.insert(l,c)):ae(Jp,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",c.version)}),{Ls:o,ks:i}})}function F2(t,e){const n=Pe(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=zp),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function U2(t,e){const n=Pe(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return n.hi.getTargetData(r,e).next(s=>s?(i=s,W.resolve(i)):n.hi.allocateTargetId(r).next(o=>(i=new Xi(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{const i=n.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(n.Fs=n.Fs.insert(r.targetId,r),n.Ms.set(e,r.targetId)),r})}async function vm(t,e,n){const r=Pe(t),i=r.Fs.get(e),s=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!ya(o))throw o;ae(Jp,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function S_(t,e,n){const r=Pe(t);let i=Ae.min(),s=Fe();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,d,f){const p=Pe(c),g=p.Ms.get(f);return g!==void 0?W.resolve(p.Fs.get(g)):p.hi.getTargetData(d,f)}(r,o,ni(e)).next(l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(o,l.targetId).next(c=>{s=c})}).next(()=>r.Cs.getDocumentsMatchingQuery(o,e,n?i:Ae.min(),n?s:Fe())).next(l=>(B2(r,bR(e),l),{documents:l,qs:s})))}function B2(t,e,n){let r=t.xs.get(e)||Ae.min();n.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),t.xs.set(e,r)}class I_{constructor(){this.activeTargetIds=xR()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class $2{constructor(){this.Fo=new I_,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,n,r){this.Mo[e]=n}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new I_,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class j2{xo(e){}shutdown(){}}/**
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
 */const k_="ConnectivityMonitor";class b_{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){ae(k_,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){ae(k_,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Mu=null;function _m(){return Mu===null?Mu=function(){return 268435456+Math.round(2147483648*Math.random())}():Mu++,"0x"+Mu.toString(16)}/**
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
 */const Uh="RestConnection",H2={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class W2{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=n+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Wc?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,n,r,i,s){const o=_m(),l=this.Go(e,n.toUriEncodedString());ae(Uh,`Sending RPC '${e}' ${o}:`,l,r);const c={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(c,i,s);const{host:d}=new URL(l),f=xi(d);return this.jo(e,l,c,r,f).then(p=>(ae(Uh,`Received RPC '${e}' ${o}: `,p),p),p=>{throw ds(Uh,`RPC '${e}' ${o} failed with error: `,p,"url: ",l,"request:",r),p})}Jo(e,n,r,i,s,o){return this.Wo(e,n,r,i,s)}zo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+pa}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i)}Go(e,n){const r=H2[e];return`${this.$o}/v1/${n}:${r}`}terminate(){}}/**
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
 */class q2{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Cn="WebChannelConnection";class K2 extends W2{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,n,r,i,s){const o=_m();return new Promise((l,c)=>{const d=new UT;d.setWithCredentials(!0),d.listenOnce(BT.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case oc.NO_ERROR:const p=d.getResponseJson();ae(Cn,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(p)),l(p);break;case oc.TIMEOUT:ae(Cn,`RPC '${e}' ${o} timed out`),c(new oe(j.DEADLINE_EXCEEDED,"Request time out"));break;case oc.HTTP_ERROR:const g=d.getStatus();if(ae(Cn,`RPC '${e}' ${o} failed with status:`,g,"response text:",d.getResponseText()),g>0){let T=d.getResponseJson();Array.isArray(T)&&(T=T[0]);const N=T==null?void 0:T.error;if(N&&N.status&&N.message){const D=function(k){const _=k.toLowerCase().replace(/_/g,"-");return Object.values(j).indexOf(_)>=0?_:j.UNKNOWN}(N.status);c(new oe(D,N.message))}else c(new oe(j.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new oe(j.UNAVAILABLE,"Connection failed."));break;default:Se(9055,{c_:e,streamId:o,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{ae(Cn,`RPC '${e}' ${o} completed.`)}});const f=JSON.stringify(i);ae(Cn,`RPC '${e}' ${o} sending request:`,i),d.send(n,"POST",f,r,15)})}P_(e,n,r){const i=_m(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=HT(),l=jT(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.zo(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const f=s.join("");ae(Cn,`Creating RPC '${e}' stream ${i}: ${f}`,c);const p=o.createWebChannel(f,c);this.T_(p);let g=!1,T=!1;const N=new q2({Ho:z=>{T?ae(Cn,`Not sending because RPC '${e}' stream ${i} is closed:`,z):(g||(ae(Cn,`Opening RPC '${e}' stream ${i} transport.`),p.open(),g=!0),ae(Cn,`RPC '${e}' stream ${i} sending:`,z),p.send(z))},Yo:()=>p.close()}),D=(z,k,_)=>{z.listen(k,A=>{try{_(A)}catch(L){setTimeout(()=>{throw L},0)}})};return D(p,Ha.EventType.OPEN,()=>{T||(ae(Cn,`RPC '${e}' stream ${i} transport opened.`),N.s_())}),D(p,Ha.EventType.CLOSE,()=>{T||(T=!0,ae(Cn,`RPC '${e}' stream ${i} transport closed`),N.__(),this.I_(p))}),D(p,Ha.EventType.ERROR,z=>{T||(T=!0,ds(Cn,`RPC '${e}' stream ${i} transport errored. Name:`,z.name,"Message:",z.message),N.__(new oe(j.UNAVAILABLE,"The operation could not be completed")))}),D(p,Ha.EventType.MESSAGE,z=>{var k;if(!T){const _=z.data[0];et(!!_,16349);const A=_,L=(A==null?void 0:A.error)||((k=A[0])===null||k===void 0?void 0:k.error);if(L){ae(Cn,`RPC '${e}' stream ${i} received error:`,L);const F=L.status;let $=function(w){const S=Ht[w];if(S!==void 0)return k1(S)}(F),E=L.message;$===void 0&&($=j.INTERNAL,E="Unknown error status: "+F+" with message "+L.message),T=!0,N.__(new oe($,E)),p.close()}else ae(Cn,`RPC '${e}' stream ${i} received:`,_),N.a_(_)}}),D(l,$T.STAT_EVENT,z=>{z.stat===om.PROXY?ae(Cn,`RPC '${e}' stream ${i} detected buffering proxy`):z.stat===om.NOPROXY&&ae(Cn,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{N.o_()},0),N}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(n=>n===e)}}function Bh(){return typeof document<"u"?document:null}/**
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
 */function Vd(t){return new YR(t,!0)}/**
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
 */class F1{constructor(e,n,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=n,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const n=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,n-r);i>0&&ae("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const A_="PersistentStream";class U1{constructor(e,n,r,i,s,o,l,c){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new F1(e,n)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():n&&n.code===j.RESOURCE_EXHAUSTED?(Ni(n.toString()),Ni("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):n&&n.code===j.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(n)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),n=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===n&&this.W_(r,i)},r=>{e(()=>{const i=new oe(j.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(e,n){const r=this.K_(this.b_);this.stream=this.z_(e,n),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return ae(A_,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return n=>{this.Fi.enqueueAndForget(()=>this.b_===e?n():(ae(A_,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class G2 extends U1{constructor(e,n,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}z_(e,n){return this.connection.P_("Listen",e,n)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const n=e2(this.serializer,e),r=function(s){if(!("targetChange"in s))return Ae.min();const o=s.targetChange;return o.targetIds&&o.targetIds.length?Ae.min():o.readTime?ri(o.readTime):Ae.min()}(e);return this.listener.J_(n,r)}H_(e){const n={};n.database=ym(this.serializer),n.addTarget=function(s,o){let l;const c=o.target;if(l=dm(c)?{documents:r2(s,c)}:{query:i2(s,c).Vt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=C1(s,o.resumeToken);const d=mm(s,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(Ae.min())>0){l.readTime=Qc(s,o.snapshotVersion.toTimestamp());const d=mm(s,o.expectedCount);d!==null&&(l.expectedCount=d)}return l}(this.serializer,e);const r=o2(this.serializer,e);r&&(n.labels=r),this.k_(n)}Y_(e){const n={};n.database=ym(this.serializer),n.removeTarget=e,this.k_(n)}}class Q2 extends U1{constructor(e,n,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,n){return this.connection.P_("Write",e,n)}j_(e){return et(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,et(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){et(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const n=n2(e.writeResults,e.commitTime),r=ri(e.commitTime);return this.listener.ta(r,n)}na(){const e={};e.database=ym(this.serializer),this.k_(e)}X_(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>t2(this.serializer,r))};this.k_(n)}}/**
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
 */class X2{}class Y2 extends X2{constructor(e,n,r,i){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new oe(j.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,n,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Wo(e,pm(n,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new oe(j.UNKNOWN,s.toString())})}Jo(e,n,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection.Jo(e,pm(n,r),i,o,l,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===j.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new oe(j.UNKNOWN,o.toString())})}terminate(){this.ra=!0,this.connection.terminate()}}class J2{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Ni(n),this._a=!1):ae("OnlineStateTracker",n)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const eo="RemoteStore";class Z2{constructor(e,n,r,i,s){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(o=>{r.enqueueAndForget(async()=>{co(this)&&(ae(eo,"Restarting streams for network reachability change."),await async function(c){const d=Pe(c);d.Ia.add(4),await tu(d),d.Aa.set("Unknown"),d.Ia.delete(4),await zd(d)}(this))})}),this.Aa=new J2(r,i)}}async function zd(t){if(co(t))for(const e of t.da)await e(!0)}async function tu(t){for(const e of t.da)await e(!1)}function B1(t,e){const n=Pe(t);n.Ta.has(e.targetId)||(n.Ta.set(e.targetId,e),ng(n)?tg(n):_a(n).x_()&&eg(n,e))}function Zp(t,e){const n=Pe(t),r=_a(n);n.Ta.delete(e),r.x_()&&$1(n,e),n.Ta.size===0&&(r.x_()?r.B_():co(n)&&n.Aa.set("Unknown"))}function eg(t,e){if(t.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Ae.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}_a(t).H_(e)}function $1(t,e){t.Ra.$e(e),_a(t).Y_(e)}function tg(t){t.Ra=new KR({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>t.Ta.get(e)||null,lt:()=>t.datastore.serializer.databaseId}),_a(t).start(),t.Aa.aa()}function ng(t){return co(t)&&!_a(t).M_()&&t.Ta.size>0}function co(t){return Pe(t).Ia.size===0}function j1(t){t.Ra=void 0}async function ex(t){t.Aa.set("Online")}async function tx(t){t.Ta.forEach((e,n)=>{eg(t,e)})}async function nx(t,e){j1(t),ng(t)?(t.Aa.la(e),tg(t)):t.Aa.set("Unknown")}async function rx(t,e,n){if(t.Aa.set("Online"),e instanceof A1&&e.state===2&&e.cause)try{await async function(i,s){const o=s.cause;for(const l of s.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,o),i.Ta.delete(l),i.Ra.removeTarget(l))}(t,e)}catch(r){ae(eo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Yc(t,r)}else if(e instanceof cc?t.Ra.Ye(e):e instanceof b1?t.Ra.it(e):t.Ra.et(e),!n.isEqual(Ae.min()))try{const r=await z1(t.localStore);n.compareTo(r)>=0&&await function(s,o){const l=s.Ra.Pt(o);return l.targetChanges.forEach((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const f=s.Ta.get(d);f&&s.Ta.set(d,f.withResumeToken(c.resumeToken,o))}}),l.targetMismatches.forEach((c,d)=>{const f=s.Ta.get(c);if(!f)return;s.Ta.set(c,f.withResumeToken(En.EMPTY_BYTE_STRING,f.snapshotVersion)),$1(s,c);const p=new Xi(f.target,c,d,f.sequenceNumber);eg(s,p)}),s.remoteSyncer.applyRemoteEvent(l)}(t,n)}catch(r){ae(eo,"Failed to raise snapshot:",r),await Yc(t,r)}}async function Yc(t,e,n){if(!ya(e))throw e;t.Ia.add(1),await tu(t),t.Aa.set("Offline"),n||(n=()=>z1(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{ae(eo,"Retrying IndexedDB access"),await n(),t.Ia.delete(1),await zd(t)})}function H1(t,e){return e().catch(n=>Yc(t,n,e))}async function Fd(t){const e=Pe(t),n=gs(e);let r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:zp;for(;ix(e);)try{const i=await F2(e.localStore,r);if(i===null){e.Pa.length===0&&n.B_();break}r=i.batchId,sx(e,i)}catch(i){await Yc(e,i)}W1(e)&&q1(e)}function ix(t){return co(t)&&t.Pa.length<10}function sx(t,e){t.Pa.push(e);const n=gs(t);n.x_()&&n.Z_&&n.X_(e.mutations)}function W1(t){return co(t)&&!gs(t).M_()&&t.Pa.length>0}function q1(t){gs(t).start()}async function ox(t){gs(t).na()}async function ax(t){const e=gs(t);for(const n of t.Pa)e.X_(n.mutations)}async function lx(t,e,n){const r=t.Pa.shift(),i=qp.from(r,e,n);await H1(t,()=>t.remoteSyncer.applySuccessfulWrite(i)),await Fd(t)}async function ux(t,e){e&&gs(t).Z_&&await async function(r,i){if(function(o){return WR(o)&&o!==j.ABORTED}(i.code)){const s=r.Pa.shift();gs(r).N_(),await H1(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Fd(r)}}(t,e),W1(t)&&q1(t)}async function C_(t,e){const n=Pe(t);n.asyncQueue.verifyOperationInProgress(),ae(eo,"RemoteStore received new credentials");const r=co(n);n.Ia.add(3),await tu(n),r&&n.Aa.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ia.delete(3),await zd(n)}async function cx(t,e){const n=Pe(t);e?(n.Ia.delete(2),await zd(n)):e||(n.Ia.add(2),await tu(n),n.Aa.set("Unknown"))}function _a(t){return t.Va||(t.Va=function(n,r,i){const s=Pe(n);return s.ia(),new G2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{Zo:ex.bind(null,t),e_:tx.bind(null,t),n_:nx.bind(null,t),J_:rx.bind(null,t)}),t.da.push(async e=>{e?(t.Va.N_(),ng(t)?tg(t):t.Aa.set("Unknown")):(await t.Va.stop(),j1(t))})),t.Va}function gs(t){return t.ma||(t.ma=function(n,r,i){const s=Pe(n);return s.ia(),new Q2(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{Zo:()=>Promise.resolve(),e_:ox.bind(null,t),n_:ux.bind(null,t),ea:ax.bind(null,t),ta:lx.bind(null,t)}),t.da.push(async e=>{e?(t.ma.N_(),await Fd(t)):(await t.ma.stop(),t.Pa.length>0&&(ae(eo,`Stopping write stream with ${t.Pa.length} pending writes`),t.Pa=[]))})),t.ma}/**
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
 */class rg{constructor(e,n,r,i,s){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new js,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,i,s){const o=Date.now()+r,l=new rg(e,n,o,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new oe(j.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function ig(t,e){if(Ni("AsyncQueue",`${e}: ${t}`),ya(t))return new oe(j.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class Ko{static emptySet(e){return new Ko(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ge.comparator(n.key,r.key):(n,r)=>ge.comparator(n.key,r.key),this.keyedMap=Wa(),this.sortedSet=new Nt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Ko)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new Ko;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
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
 */class N_{constructor(){this.fa=new Nt(ge.comparator)}track(e){const n=e.doc.key,r=this.fa.get(n);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(n,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(n):e.type===1&&r.type===2?this.fa=this.fa.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(n,{type:2,doc:e.doc}):Se(63341,{At:e,ga:r}):this.fa=this.fa.insert(n,e)}pa(){const e=[];return this.fa.inorderTraversal((n,r)=>{e.push(r)}),e}}class aa{constructor(e,n,r,i,s,o,l,c,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,i,s){const o=[];return n.forEach(l=>{o.push({type:0,doc:l})}),new aa(e,n,Ko.emptySet(n),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&xd(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let i=0;i<n.length;i++)if(n[i].type!==r[i].type||!n[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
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
 */class dx{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}}class hx{constructor(){this.queries=P_(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(n,r){const i=Pe(n),s=i.queries;i.queries=P_(),s.forEach((o,l)=>{for(const c of l.wa)c.onError(r)})})(this,new oe(j.ABORTED,"Firestore shutting down"))}}function P_(){return new uo(t=>f1(t),xd)}async function fx(t,e){const n=Pe(t);let r=3;const i=e.query;let s=n.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new dx,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await n.onListen(i,!0);break;case 1:s.ya=await n.onListen(i,!1);break;case 2:await n.onFirstRemoteStoreListen(i)}}catch(o){const l=ig(o,`Initialization of query '${To(e.query)}' failed`);return void e.onError(l)}n.queries.set(i,s),s.wa.push(e),e.va(n.onlineState),s.ya&&e.Ca(s.ya)&&sg(n)}async function mx(t,e){const n=Pe(t),r=e.query;let i=3;const s=n.queries.get(r);if(s){const o=s.wa.indexOf(e);o>=0&&(s.wa.splice(o,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function px(t,e){const n=Pe(t);let r=!1;for(const i of e){const s=i.query,o=n.queries.get(s);if(o){for(const l of o.wa)l.Ca(i)&&(r=!0);o.ya=i}}r&&sg(n)}function gx(t,e,n){const r=Pe(t),i=r.queries.get(e);if(i)for(const s of i.wa)s.onError(n);r.queries.delete(e)}function sg(t){t.Da.forEach(e=>{e.next()})}var Em,R_;(R_=Em||(Em={})).Fa="default",R_.Cache="cache";class yx{constructor(e,n,r){this.query=e,this.Ma=n,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new aa(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),n=!0):this.Ba(e,this.onlineState)&&(this.La(e),n=!0),this.Oa=e,n}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let n=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),n=!0),n}Ba(e,n){if(!e.fromCache||!this.ba())return!0;const r=n!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const n=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}La(e){e=aa.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Em.Cache}}/**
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
 */class K1{constructor(e){this.key=e}}class G1{constructor(e){this.key=e}}class vx{constructor(e,n){this.query=e,this.Ha=n,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Fe(),this.mutatedKeys=Fe(),this.Xa=m1(e),this.eu=new Ko(this.Xa)}get tu(){return this.Ha}nu(e,n){const r=n?n.ru:new N_,i=n?n.eu:this.eu;let s=n?n.mutatedKeys:this.mutatedKeys,o=i,l=!1;const c=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,d=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((f,p)=>{const g=i.get(f),T=Dd(this.query,p)?p:null,N=!!g&&this.mutatedKeys.has(g.key),D=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations);let z=!1;g&&T?g.data.isEqual(T.data)?N!==D&&(r.track({type:3,doc:T}),z=!0):this.iu(g,T)||(r.track({type:2,doc:T}),z=!0,(c&&this.Xa(T,c)>0||d&&this.Xa(T,d)<0)&&(l=!0)):!g&&T?(r.track({type:0,doc:T}),z=!0):g&&!T&&(r.track({type:1,doc:g}),z=!0,(c||d)&&(l=!0)),z&&(T?(o=o.add(T),s=D?s.add(f):s.delete(f)):(o=o.delete(f),s=s.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),s=s.delete(f.key),r.track({type:1,doc:f})}return{eu:o,ru:r,Ds:l,mutatedKeys:s}}iu(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,i){const s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort((f,p)=>function(T,N){const D=z=>{switch(z){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Se(20277,{At:z})}};return D(T)-D(N)}(f.type,p.type)||this.Xa(f.doc,p.doc)),this.su(r),i=i!=null&&i;const l=n&&!i?this.ou():[],c=this.Za.size===0&&this.current&&!i?1:0,d=c!==this.Ya;return this.Ya=c,o.length!==0||d?{snapshot:new aa(this.query,e.eu,s,o,e.mutatedKeys,c===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new N_,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(n=>this.Ha=this.Ha.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ha=this.Ha.delete(n)),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Fe(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});const n=[];return e.forEach(r=>{this.Za.has(r)||n.push(new G1(r))}),this.Za.forEach(r=>{e.has(r)||n.push(new K1(r))}),n}uu(e){this.Ha=e.qs,this.Za=Fe();const n=this.nu(e.documents);return this.applyChanges(n,!0)}cu(){return aa.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const og="SyncEngine";class _x{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class Ex{constructor(e){this.key=e,this.lu=!1}}class wx{constructor(e,n,r,i,s,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new uo(l=>f1(l),xd),this.Tu=new Map,this.Iu=new Set,this.du=new Nt(ge.comparator),this.Eu=new Map,this.Au=new Qp,this.Ru={},this.Vu=new Map,this.mu=oa.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function Tx(t,e,n=!0){const r=eS(t);let i;const s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Q1(r,e,n,!0),i}async function Sx(t,e){const n=eS(t);await Q1(n,e,!0,!1)}async function Q1(t,e,n,r){const i=await U2(t.localStore,ni(e)),s=i.targetId,o=t.sharedClientState.addLocalQueryTarget(s,n);let l;return r&&(l=await Ix(t,e,s,o==="current",i.resumeToken)),t.isPrimaryClient&&n&&B1(t.remoteStore,i),l}async function Ix(t,e,n,r,i){t.gu=(p,g,T)=>async function(D,z,k,_){let A=z.view.nu(k);A.Ds&&(A=await S_(D.localStore,z.query,!1).then(({documents:E})=>z.view.nu(E,A)));const L=_&&_.targetChanges.get(z.targetId),F=_&&_.targetMismatches.get(z.targetId)!=null,$=z.view.applyChanges(A,D.isPrimaryClient,L,F);return D_(D,z.targetId,$._u),$.snapshot}(t,p,g,T);const s=await S_(t.localStore,e,!0),o=new vx(e,s.qs),l=o.nu(s.documents),c=eu.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",i),d=o.applyChanges(l,t.isPrimaryClient,c);D_(t,n,d._u);const f=new _x(e,n,o);return t.Pu.set(e,f),t.Tu.has(n)?t.Tu.get(n).push(e):t.Tu.set(n,[e]),d.snapshot}async function kx(t,e,n){const r=Pe(t),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter(o=>!xd(o,e))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await vm(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),n&&Zp(r.remoteStore,i.targetId),wm(r,i.targetId)}).catch(ga)):(wm(r,i.targetId),await vm(r.localStore,i.targetId,!0))}async function bx(t,e){const n=Pe(t),r=n.Pu.get(e),i=n.Tu.get(r.targetId);n.isPrimaryClient&&i.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),Zp(n.remoteStore,r.targetId))}async function Ax(t,e,n){const r=Ox(t);try{const i=await function(o,l){const c=Pe(o),d=wt.now(),f=l.reduce((T,N)=>T.add(N.key),Fe());let p,g;return c.persistence.runTransaction("Locally write mutations","readwrite",T=>{let N=Pi(),D=Fe();return c.Os.getEntries(T,f).next(z=>{N=z,N.forEach((k,_)=>{_.isValidDocument()||(D=D.add(k))})}).next(()=>c.localDocuments.getOverlayedDocuments(T,N)).next(z=>{p=z;const k=[];for(const _ of l){const A=UR(_,p.get(_.key).overlayedDocument);A!=null&&k.push(new bs(_.key,A,s1(A.value.mapValue),kr.exists(!0)))}return c.mutationQueue.addMutationBatch(T,d,k,l)}).next(z=>{g=z;const k=z.applyToLocalDocumentSet(p,D);return c.documentOverlayCache.saveOverlays(T,z.batchId,k)})}).then(()=>({batchId:g.batchId,changes:g1(p)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,l,c){let d=o.Ru[o.currentUser.toKey()];d||(d=new Nt(Me)),d=d.insert(l,c),o.Ru[o.currentUser.toKey()]=d}(r,i.batchId,n),await nu(r,i.changes),await Fd(r.remoteStore)}catch(i){const s=ig(i,"Failed to persist write");n.reject(s)}}async function X1(t,e){const n=Pe(t);try{const r=await V2(n.localStore,e);e.targetChanges.forEach((i,s)=>{const o=n.Eu.get(s);o&&(et(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?o.lu=!0:i.modifiedDocuments.size>0?et(o.lu,14607):i.removedDocuments.size>0&&(et(o.lu,42227),o.lu=!1))}),await nu(n,r,e)}catch(r){await ga(r)}}function x_(t,e,n){const r=Pe(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const i=[];r.Pu.forEach((s,o)=>{const l=o.view.va(e);l.snapshot&&i.push(l.snapshot)}),function(o,l){const c=Pe(o);c.onlineState=l;let d=!1;c.queries.forEach((f,p)=>{for(const g of p.wa)g.va(l)&&(d=!0)}),d&&sg(c)}(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function Cx(t,e,n){const r=Pe(t);r.sharedClientState.updateQueryState(e,"rejected",n);const i=r.Eu.get(e),s=i&&i.key;if(s){let o=new Nt(ge.comparator);o=o.insert(s,Rn.newNoDocument(s,Ae.min()));const l=Fe().add(s),c=new Ld(Ae.min(),new Map,new Nt(Me),o,l);await X1(r,c),r.du=r.du.remove(s),r.Eu.delete(e),ag(r)}else await vm(r.localStore,e,!1).then(()=>wm(r,e,n)).catch(ga)}async function Nx(t,e){const n=Pe(t),r=e.batch.batchId;try{const i=await L2(n.localStore,e);J1(n,r,null),Y1(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await nu(n,i)}catch(i){await ga(i)}}async function Px(t,e,n){const r=Pe(t);try{const i=await function(o,l){const c=Pe(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let f;return c.mutationQueue.lookupMutationBatch(d,l).next(p=>(et(p!==null,37113),f=p.keys(),c.mutationQueue.removeMutationBatch(d,p))).next(()=>c.mutationQueue.performConsistencyCheck(d)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(d,f,l)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f)).next(()=>c.localDocuments.getDocuments(d,f))})}(r.localStore,e);J1(r,e,n),Y1(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await nu(r,i)}catch(i){await ga(i)}}function Y1(t,e){(t.Vu.get(e)||[]).forEach(n=>{n.resolve()}),t.Vu.delete(e)}function J1(t,e,n){const r=Pe(t);let i=r.Ru[r.currentUser.toKey()];if(i){const s=i.get(e);s&&(n?s.reject(n):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function wm(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Tu.get(e))t.Pu.delete(r),n&&t.hu.pu(r,n);t.Tu.delete(e),t.isPrimaryClient&&t.Au.zr(e).forEach(r=>{t.Au.containsKey(r)||Z1(t,r)})}function Z1(t,e){t.Iu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(Zp(t.remoteStore,n),t.du=t.du.remove(e),t.Eu.delete(n),ag(t))}function D_(t,e,n){for(const r of n)r instanceof K1?(t.Au.addReference(r.key,e),Rx(t,r)):r instanceof G1?(ae(og,"Document no longer in limbo: "+r.key),t.Au.removeReference(r.key,e),t.Au.containsKey(r.key)||Z1(t,r.key)):Se(19791,{yu:r})}function Rx(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Iu.has(r)||(ae(og,"New document in limbo: "+n),t.Iu.add(r),ag(t))}function ag(t){for(;t.Iu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Iu.values().next().value;t.Iu.delete(e);const n=new ge(mt.fromString(e)),r=t.mu.next();t.Eu.set(r,new Ex(n)),t.du=t.du.insert(n,r),B1(t.remoteStore,new Xi(ni(jp(n.path)),r,"TargetPurposeLimboResolution",Nd.ue))}}async function nu(t,e,n){const r=Pe(t),i=[],s=[],o=[];r.Pu.isEmpty()||(r.Pu.forEach((l,c)=>{o.push(r.gu(c,e,n).then(d=>{var f;if((d||n)&&r.isPrimaryClient){const p=d?!d.fromCache:(f=n==null?void 0:n.targetChanges.get(c.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(c.targetId,p?"current":"not-current")}if(d){i.push(d);const p=Yp.Es(c.targetId,d);s.push(p)}}))}),await Promise.all(o),r.hu.J_(i),await async function(c,d){const f=Pe(c);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",p=>W.forEach(d,g=>W.forEach(g.Is,T=>f.persistence.referenceDelegate.addReference(p,g.targetId,T)).next(()=>W.forEach(g.ds,T=>f.persistence.referenceDelegate.removeReference(p,g.targetId,T)))))}catch(p){if(!ya(p))throw p;ae(Jp,"Failed to update sequence numbers: "+p)}for(const p of d){const g=p.targetId;if(!p.fromCache){const T=f.Fs.get(g),N=T.snapshotVersion,D=T.withLastLimboFreeSnapshotVersion(N);f.Fs=f.Fs.insert(g,D)}}}(r.localStore,s))}async function xx(t,e){const n=Pe(t);if(!n.currentUser.isEqual(e)){ae(og,"User change. New user:",e.toKey());const r=await V1(n.localStore,e);n.currentUser=e,function(s,o){s.Vu.forEach(l=>{l.forEach(c=>{c.reject(new oe(j.CANCELLED,o))})}),s.Vu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await nu(n,r.Bs)}}function Dx(t,e){const n=Pe(t),r=n.Eu.get(e);if(r&&r.lu)return Fe().add(r.key);{let i=Fe();const s=n.Tu.get(e);if(!s)return i;for(const o of s){const l=n.Pu.get(o);i=i.unionWith(l.view.tu)}return i}}function eS(t){const e=Pe(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=X1.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Dx.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Cx.bind(null,e),e.hu.J_=px.bind(null,e.eventManager),e.hu.pu=gx.bind(null,e.eventManager),e}function Ox(t){const e=Pe(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Nx.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Px.bind(null,e),e}class Jc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Vd(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,n){return null}Fu(e,n){return null}vu(e){return M2(this.persistence,new x2,e.initialUser,this.serializer)}Du(e){return new L1(Xp.Vi,this.serializer)}bu(e){return new $2}async terminate(){var e,n;(e=this.gcScheduler)===null||e===void 0||e.stop(),(n=this.indexBackfillerScheduler)===null||n===void 0||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Jc.provider={build:()=>new Jc};class Mx extends Jc{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,n){et(this.persistence.referenceDelegate instanceof Xc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new y2(r,e.asyncQueue,n)}Du(e){const n=this.cacheSizeBytes!==void 0?jn.withCacheSize(this.cacheSizeBytes):jn.DEFAULT;return new L1(r=>Xc.Vi(r,n),this.serializer)}}class Tm{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>x_(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=xx.bind(null,this.syncEngine),await cx(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new hx}()}createDatastore(e){const n=Vd(e.databaseInfo.databaseId),r=function(s){return new K2(s)}(e.databaseInfo);return function(s,o,l,c){return new Y2(s,o,l,c)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,i,s,o,l){return new Z2(r,i,s,o,l)}(this.localStore,this.datastore,e.asyncQueue,n=>x_(this.syncEngine,n,0),function(){return b_.C()?new b_:new j2}())}createSyncEngine(e,n){return function(i,s,o,l,c,d,f){const p=new wx(i,s,o,l,c,d);return f&&(p.fu=!0),p}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(i){const s=Pe(i);ae(eo,"RemoteStore shutting down."),s.Ia.add(5),await tu(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(n=this.eventManager)===null||n===void 0||n.terminate()}}Tm.provider={build:()=>new Tm};/**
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
 */class Lx{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Ni("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */const ys="FirestoreClient";class Vx{constructor(e,n,r,i,s){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=i,this.user=Nn.UNAUTHENTICATED,this.clientId=Vp.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{ae(ys,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(ae(ys,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new js;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=ig(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function $h(t,e){t.asyncQueue.verifyOperationInProgress(),ae(ys,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async i=>{r.isEqual(i)||(await V1(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>{ds("Terminating Firestore due to IndexedDb database deletion"),t.terminate().then(()=>{ae("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{ds("Terminating Firestore due to IndexedDb database deletion failed",i)})}),t._offlineComponents=e}async function O_(t,e){t.asyncQueue.verifyOperationInProgress();const n=await zx(t);ae(ys,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>C_(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,i)=>C_(e.remoteStore,i)),t._onlineComponents=e}async function zx(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){ae(ys,"Using user provided OfflineComponentProvider");try{await $h(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(i){return i.name==="FirebaseError"?i.code===j.FAILED_PRECONDITION||i.code===j.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(n))throw n;ds("Error using user provided cache. Falling back to memory cache: "+n),await $h(t,new Jc)}}else ae(ys,"Using default OfflineComponentProvider"),await $h(t,new Mx(void 0));return t._offlineComponents}async function tS(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(ae(ys,"Using user provided OnlineComponentProvider"),await O_(t,t._uninitializedComponentsProvider._online)):(ae(ys,"Using default OnlineComponentProvider"),await O_(t,new Tm))),t._onlineComponents}function Fx(t){return tS(t).then(e=>e.syncEngine)}async function M_(t){const e=await tS(t),n=e.eventManager;return n.onListen=Tx.bind(null,e.syncEngine),n.onUnlisten=kx.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=Sx.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=bx.bind(null,e.syncEngine),n}/**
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
 */function nS(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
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
 */const L_=new Map;/**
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
 */const rS="firestore.googleapis.com",V_=!0;class z_{constructor(e){var n,r;if(e.host===void 0){if(e.ssl!==void 0)throw new oe(j.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=rS,this.ssl=V_}else this.host=e.host,this.ssl=(n=e.ssl)!==null&&n!==void 0?n:V_;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=M1;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<p2)throw new oe(j.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}ZP("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=nS((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new oe(j.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new oe(j.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new oe(j.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Ud{constructor(e,n,r,i){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new z_({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new oe(j.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new oe(j.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new z_(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new HP;switch(r.type){case"firstParty":return new GP(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new oe(j.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=L_.get(n);r&&(ae("ComponentProvider","Removing Datastore"),L_.delete(n),r.terminate())}(this),Promise.resolve()}}function Ux(t,e,n,r={}){var i;t=ti(t,Ud);const s=xi(e),o=t._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:t._getEmulatorOptions()}),c=`${e}:${n}`;s&&(Ed(`https://${c}`),wd("Firestore",!0)),o.host!==rS&&o.host!==c&&ds("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},o),{host:c,ssl:s,emulatorOptions:r});if(!Ys(d,l)&&(t._setSettings(d),r.mockUserToken)){let f,p;if(typeof r.mockUserToken=="string")f=r.mockUserToken,p=Nn.MOCK_USER;else{f=Jw(r.mockUserToken,(i=t._app)===null||i===void 0?void 0:i.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new oe(j.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new Nn(g)}t._authCredentials=new WP(new qT(f,p))}}/**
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
 */class ho{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new ho(this.firestore,e,this._query)}}class $t{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ls(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new $t(this.firestore,e,this._key)}toJSON(){return{type:$t._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Jl(n,$t._jsonSchema))return new $t(e,r||null,new ge(mt.fromString(n.referencePath)))}}$t._jsonSchemaVersion="firestore/documentReference/1.0",$t._jsonSchema={type:Gt("string",$t._jsonSchemaVersion),referencePath:Gt("string")};class ls extends ho{constructor(e,n,r){super(e,n,jp(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new $t(this.firestore,null,new ge(e))}withConverter(e){return new ls(this.firestore,e,this._path)}}function Wt(t,e,...n){if(t=tt(t),GT("collection","path",e),t instanceof Ud){const r=mt.fromString(e,...n);return Xv(r),new ls(t,null,r)}{if(!(t instanceof $t||t instanceof ls))throw new oe(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(mt.fromString(e,...n));return Xv(r),new ls(t.firestore,null,r)}}function $e(t,e,...n){if(t=tt(t),arguments.length===1&&(e=Vp.newId()),GT("doc","path",e),t instanceof Ud){const r=mt.fromString(e,...n);return Qv(r),new $t(t,null,new ge(r))}{if(!(t instanceof $t||t instanceof ls))throw new oe(j.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(mt.fromString(e,...n));return Qv(r),new $t(t.firestore,t instanceof ls?t.converter:null,new ge(r))}}/**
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
 */const F_="AsyncQueue";class U_{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new F1(this,"async_queue_retry"),this.oc=()=>{const r=Bh();r&&ae(F_,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;const n=Bh();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const n=Bh();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});const n=new js;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!ya(e))throw e;ae(F_,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){const n=this._c.then(()=>(this.nc=!0,e().catch(r=>{throw this.tc=r,this.nc=!1,Ni("INTERNAL UNHANDLED ERROR: ",B_(r)),r}).then(r=>(this.nc=!1,r))));return this._c=n,n}enqueueAfterDelay(e,n,r){this.ac(),this.sc.indexOf(e)>-1&&(n=0);const i=rg.createAndSchedule(this,e,n,r,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&Se(47125,{hc:B_(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const n of this.ec)if(n.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.ec)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){const n=this.ec.indexOf(e);this.ec.splice(n,1)}}function B_(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function $_(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const i=n;for(const s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(t,["next","error","complete"])}class to extends Ud{constructor(e,n,r,i){super(e,n,r,i),this.type="firestore",this._queue=new U_,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new U_(e),this._firestoreClient=void 0,await e}}}function Bx(t,e){const n=typeof t=="object"?t:Gl(),r=typeof t=="string"?t:Wc,i=Ss(n,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=Sp("firestore");s&&Ux(i,...s)}return i}function iS(t){if(t._terminated)throw new oe(j.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||$x(t),t._firestoreClient}function $x(t){var e,n,r;const i=t._freezeSettings(),s=function(l,c,d,f){return new cR(l,c,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,nS(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)}(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,i);t._componentsProvider||!((n=i.localCache)===null||n===void 0)&&n._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(t._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),t._firestoreClient=new Vx(t._authCredentials,t._appCheckCredentials,t._queue,s,t._componentsProvider&&function(l){const c=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(c),_online:c}}(t._componentsProvider))}/**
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
 */class Tr{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Tr(En.fromBase64String(e))}catch(n){throw new oe(j.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Tr(En.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Tr._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Jl(e,Tr._jsonSchema))return Tr.fromBase64String(e.bytes)}}Tr._jsonSchemaVersion="firestore/bytes/1.0",Tr._jsonSchema={type:Gt("string",Tr._jsonSchemaVersion),bytes:Gt("string")};/**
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
 */class Bd{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new oe(j.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new yn(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class $d{constructor(e){this._methodName=e}}/**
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
 */class ii{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new oe(j.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new oe(j.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Me(this._lat,e._lat)||Me(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:ii._jsonSchemaVersion}}static fromJSON(e){if(Jl(e,ii._jsonSchema))return new ii(e.latitude,e.longitude)}}ii._jsonSchemaVersion="firestore/geoPoint/1.0",ii._jsonSchema={type:Gt("string",ii._jsonSchemaVersion),latitude:Gt("number"),longitude:Gt("number")};/**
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
 */class si{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:si._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Jl(e,si._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new si(e.vectorValues);throw new oe(j.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}si._jsonSchemaVersion="firestore/vectorValue/1.0",si._jsonSchema={type:Gt("string",si._jsonSchemaVersion),vectorValues:Gt("object")};/**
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
 */const jx=/^__.*__$/;class Hx{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new bs(e,this.data,this.fieldMask,n,this.fieldTransforms):new Zl(e,this.data,n,this.fieldTransforms)}}class sS{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new bs(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function oS(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Se(40011,{Ec:t})}}class lg{constructor(e,n,r,i,s,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new lg(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Zc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(oS(this.Ec)&&jx.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class Wx{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||Vd(e)}Dc(e,n,r,i=!1){return new lg({Ec:e,methodName:n,bc:r,path:yn.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function jd(t){const e=t._freezeSettings(),n=Vd(t._databaseId);return new Wx(t._databaseId,!!e.ignoreUndefinedProperties,n)}function aS(t,e,n,r,i,s={}){const o=t.Dc(s.merge||s.mergeFields?2:0,e,n,i);cg("Data must be an object, but it was:",o,r);const l=lS(r,o);let c,d;if(s.merge)c=new lr(o.fieldMask),d=o.fieldTransforms;else if(s.mergeFields){const f=[];for(const p of s.mergeFields){const g=Sm(e,p,n);if(!o.contains(g))throw new oe(j.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);cS(f,g)||f.push(g)}c=new lr(f),d=o.fieldTransforms.filter(p=>c.covers(p.field))}else c=null,d=o.fieldTransforms;return new Hx(new Wn(l),c,d)}class Hd extends $d{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Hd}}class ug extends $d{_toFieldTransform(e){return new LR(e.path,new Vl)}isEqual(e){return e instanceof ug}}function qx(t,e,n,r){const i=t.Dc(1,e,n);cg("Data must be an object, but it was:",i,r);const s=[],o=Wn.empty();ks(r,(c,d)=>{const f=dg(e,c,n);d=tt(d);const p=i.gc(f);if(d instanceof Hd)s.push(f);else{const g=ru(d,p);g!=null&&(s.push(f),o.set(f,g))}});const l=new lr(s);return new sS(o,l,i.fieldTransforms)}function Kx(t,e,n,r,i,s){const o=t.Dc(1,e,n),l=[Sm(e,r,n)],c=[i];if(s.length%2!=0)throw new oe(j.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<s.length;g+=2)l.push(Sm(e,s[g])),c.push(s[g+1]);const d=[],f=Wn.empty();for(let g=l.length-1;g>=0;--g)if(!cS(d,l[g])){const T=l[g];let N=c[g];N=tt(N);const D=o.gc(T);if(N instanceof Hd)d.push(T);else{const z=ru(N,D);z!=null&&(d.push(T),f.set(T,z))}}const p=new lr(d);return new sS(f,p,o.fieldTransforms)}function Gx(t,e,n,r=!1){return ru(n,t.Dc(r?4:3,e))}function ru(t,e){if(uS(t=tt(t)))return cg("Unsupported field value:",e,t),lS(t,e);if(t instanceof $d)return function(r,i){if(!oS(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(r,i){const s=[];let o=0;for(const l of r){let c=ru(l,i.yc(o));c==null&&(c={nullValue:"NULL_VALUE"}),s.push(c),o++}return{arrayValue:{values:s}}}(t,e)}return function(r,i){if((r=tt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return DR(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=wt.fromDate(r);return{timestampValue:Qc(i.serializer,s)}}if(r instanceof wt){const s=new wt(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Qc(i.serializer,s)}}if(r instanceof ii)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Tr)return{bytesValue:C1(i.serializer,r._byteString)};if(r instanceof $t){const s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Gp(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof si)return function(o,l){return{mapValue:{fields:{[r1]:{stringValue:i1},[qc]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw l.wc("VectorValues must only contain numeric values.");return Hp(l.serializer,d)})}}}}}}(r,i);throw i.wc(`Unsupported field value: ${Cd(r)}`)}(t,e)}function lS(t,e){const n={};return YT(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ks(t,(r,i)=>{const s=ru(i,e.Vc(r));s!=null&&(n[r]=s)}),{mapValue:{fields:n}}}function uS(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof wt||t instanceof ii||t instanceof Tr||t instanceof $t||t instanceof $d||t instanceof si)}function cg(t,e,n){if(!uS(n)||!QT(n)){const r=Cd(n);throw r==="an object"?e.wc(t+" a custom object"):e.wc(t+" "+r)}}function Sm(t,e,n){if((e=tt(e))instanceof Bd)return e._internalPath;if(typeof e=="string")return dg(t,e);throw Zc("Field path arguments must be of type string or ",t,!1,void 0,n)}const Qx=new RegExp("[~\\*/\\[\\]]");function dg(t,e,n){if(e.search(Qx)>=0)throw Zc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Bd(...e.split("."))._internalPath}catch{throw Zc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Zc(t,e,n,r,i){const s=r&&!r.isEmpty(),o=i!==void 0;let l=`Function ${e}() called with invalid data`;n&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(s||o)&&(c+=" (found",s&&(c+=` in field ${r}`),o&&(c+=` in document ${i}`),c+=")"),new oe(j.INVALID_ARGUMENT,l+t+c)}function cS(t,e){return t.some(n=>n.isEqual(e))}/**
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
 */class dS{constructor(e,n,r,i,s){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new $t(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Xx(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(hg("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class Xx extends dS{data(){return super.data()}}function hg(t,e){return typeof e=="string"?dg(t,e):e instanceof Bd?e._internalPath:e._delegate._internalPath}/**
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
 */function Yx(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new oe(j.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class fg{}class hS extends fg{}function di(t,e,...n){let r=[];e instanceof fg&&r.push(e),r=r.concat(n),function(s){const o=s.filter(c=>c instanceof pg).length,l=s.filter(c=>c instanceof mg).length;if(o>1||o>0&&l>0)throw new oe(j.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const i of r)t=i._apply(t);return t}class mg extends hS{constructor(e,n,r){super(),this._field=e,this._op=n,this._value=r,this.type="where"}static _create(e,n,r){return new mg(e,n,r)}_apply(e){const n=this._parse(e);return fS(e._query,n),new ho(e.firestore,e.converter,hm(e._query,n))}_parse(e){const n=jd(e.firestore);return function(s,o,l,c,d,f,p){let g;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new oe(j.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){H_(p,f);const N=[];for(const D of p)N.push(j_(c,s,D));g={arrayValue:{values:N}}}else g=j_(c,s,p)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||H_(p,f),g=Gx(l,o,p,f==="in"||f==="not-in");return Kt.create(d,f,g)}(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}class pg extends fg{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new pg(e,n)}_parse(e){const n=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return n.length===1?n[0]:$r.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:(function(i,s){let o=i;const l=s.getFlattenedFilters();for(const c of l)fS(o,c),o=hm(o,c)}(e._query,n),new ho(e.firestore,e.converter,hm(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class gg extends hS{constructor(e,n){super(),this._field=e,this._direction=n,this.type="orderBy"}static _create(e,n){return new gg(e,n)}_apply(e){const n=function(i,s,o){if(i.startAt!==null)throw new oe(j.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new oe(j.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Ll(s,o)}(e._query,this._field,this._direction);return new ho(e.firestore,e.converter,function(i,s){const o=i.explicitOrderBy.concat([s]);return new va(i.path,i.collectionGroup,o,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,n))}}function hi(t,e="asc"){const n=e,r=hg("orderBy",t);return gg._create(r,n)}function j_(t,e,n){if(typeof(n=tt(n))=="string"){if(n==="")throw new oe(j.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!h1(e)&&n.indexOf("/")!==-1)throw new oe(j.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const r=e.path.child(mt.fromString(n));if(!ge.isDocumentKey(r))throw new oe(j.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return i_(t,new ge(r))}if(n instanceof $t)return i_(t,n._key);throw new oe(j.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Cd(n)}.`)}function H_(t,e){if(!Array.isArray(t)||t.length===0)throw new oe(j.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function fS(t,e){const n=function(i,s){for(const o of i)for(const l of o.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null}(t.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(n!==null)throw n===e.op?new oe(j.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new oe(j.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}class Jx{convertValue(e,n="none"){switch(ps(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ut(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ms(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw Se(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return ks(e,(i,s)=>{r[i]=this.convertValue(s,n)}),r}convertVectorValue(e){var n,r,i;const s=(i=(r=(n=e.fields)===null||n===void 0?void 0:n[qc].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(o=>Ut(o.doubleValue));return new si(s)}convertGeoPoint(e){return new ii(Ut(e.latitude),Ut(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=Rd(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(Dl(e));default:return null}}convertTimestamp(e){const n=fs(e);return new wt(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=mt.fromString(e);et(O1(r),9688,{name:e});const i=new Ol(r.get(1),r.get(3)),s=new ge(r.popFirst(5));return i.isEqual(n)||Ni(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),s}}/**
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
 */function mS(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class Ka{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Hs extends dS{constructor(e,n,r,i,s,o){super(e,n,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new dc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(hg("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new oe(j.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Hs._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Hs._jsonSchemaVersion="firestore/documentSnapshot/1.0",Hs._jsonSchema={type:Gt("string",Hs._jsonSchemaVersion),bundleSource:Gt("string","DocumentSnapshot"),bundleName:Gt("string"),bundle:Gt("string")};class dc extends Hs{data(e={}){return super.data(e)}}class Go{constructor(e,n,r,i){this._firestore=e,this._userDataWriter=n,this._snapshot=i,this.metadata=new Ka(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new dc(this._firestore,this._userDataWriter,r.key,r,new Ka(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new oe(j.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(l=>{const c=new dc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Ka(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(l=>s||l.type!==3).map(l=>{const c=new dc(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Ka(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let d=-1,f=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),f=o.indexOf(l.doc.key)),{type:Zx(l.type),doc:c,oldIndex:d,newIndex:f}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new oe(j.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Go._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Vp.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(n.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function Zx(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Se(61501,{type:t})}}Go._jsonSchemaVersion="firestore/querySnapshot/1.0",Go._jsonSchema={type:Gt("string",Go._jsonSchemaVersion),bundleSource:Gt("string","QuerySnapshot"),bundleName:Gt("string"),bundle:Gt("string")};class pS extends Jx{constructor(e){super(),this.firestore=e}convertBytes(e){return new Tr(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new $t(this.firestore,null,n)}}function Im(t,e,n){t=ti(t,$t);const r=ti(t.firestore,to),i=mS(t.converter,e,n);return Wd(r,[aS(jd(r),"setDoc",t._key,i,t.converter!==null,n).toMutation(t._key,kr.none())])}function Ot(t,e,n,...r){t=ti(t,$t);const i=ti(t.firestore,to),s=jd(i);let o;return o=typeof(e=tt(e))=="string"||e instanceof Bd?Kx(s,"updateDoc",t._key,e,n,r):qx(s,"updateDoc",t._key,e),Wd(i,[o.toMutation(t._key,kr.exists(!0))])}function vs(t){return Wd(ti(t.firestore,to),[new Wp(t._key,kr.none())])}function Fr(t,e){const n=ti(t.firestore,to),r=$e(t),i=mS(t.converter,e);return Wd(n,[aS(jd(t.firestore),"addDoc",r._key,i,t.converter!==null,{}).toMutation(r._key,kr.exists(!1))]).then(()=>r)}function fi(t,...e){var n,r,i;t=tt(t);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||$_(e[o])||(s=e[o++]);const l={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if($_(e[o])){const p=e[o];e[o]=(n=p.next)===null||n===void 0?void 0:n.bind(p),e[o+1]=(r=p.error)===null||r===void 0?void 0:r.bind(p),e[o+2]=(i=p.complete)===null||i===void 0?void 0:i.bind(p)}let c,d,f;if(t instanceof $t)d=ti(t.firestore,to),f=jp(t._key.path),c={next:p=>{e[o]&&e[o](eD(d,t,p))},error:e[o+1],complete:e[o+2]};else{const p=ti(t,ho);d=ti(p.firestore,to),f=p._query;const g=new pS(d);c={next:T=>{e[o]&&e[o](new Go(d,g,p,T))},error:e[o+1],complete:e[o+2]},Yx(t._query)}return function(g,T,N,D){const z=new Lx(D),k=new yx(T,z,N);return g.asyncQueue.enqueueAndForget(async()=>fx(await M_(g),k)),()=>{z.Ou(),g.asyncQueue.enqueueAndForget(async()=>mx(await M_(g),k))}}(iS(d),f,l,c)}function Wd(t,e){return function(r,i){const s=new js;return r.asyncQueue.enqueueAndForget(async()=>Ax(await Fx(r),i,s)),s.promise}(iS(t),e)}function eD(t,e,n){const r=n.docs.get(e._key),i=new pS(t);return new Hs(t,i,e._key,r,new Ka(n.hasPendingWrites,n.fromCache),e.converter)}function tD(){return new ug("serverTimestamp")}(function(e,n=!0){(function(i){pa=i})(ao),Jn(new Fn("firestore",(r,{instanceIdentifier:i,options:s})=>{const o=r.getProvider("app").getImmediate(),l=new to(new qP(r.getProvider("auth-internal")),new QP(o,r.getProvider("app-check-internal")),function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new oe(j.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ol(d.options.projectId,f)}(o,i),o);return s=Object.assign({useFetchStreams:n},s),l._setSettings(s),l},"PUBLIC").setMultipleInstances(!0)),un(Hv,Wv,e),un(Hv,Wv,"esm2017")})();const gS="@firebase/installations",yg="0.6.18";/**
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
 */const yS=1e4,vS=`w:${yg}`,_S="FIS_v2",nD="https://firebaseinstallations.googleapis.com/v1",rD=60*60*1e3,iD="installations",sD="Installations";/**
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
 */const oD={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},no=new Ts(iD,sD,oD);function ES(t){return t instanceof mr&&t.code.includes("request-failed")}/**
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
 */function wS({projectId:t}){return`${nD}/projects/${t}/installations`}function TS(t){return{token:t.token,requestStatus:2,expiresIn:lD(t.expiresIn),creationTime:Date.now()}}async function SS(t,e){const r=(await e.json()).error;return no.create("request-failed",{requestName:t,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function IS({apiKey:t}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":t})}function aD(t,{refreshToken:e}){const n=IS(t);return n.append("Authorization",uD(e)),n}async function kS(t){const e=await t();return e.status>=500&&e.status<600?t():e}function lD(t){return Number(t.replace("s","000"))}function uD(t){return`${_S} ${t}`}/**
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
 */async function cD({appConfig:t,heartbeatServiceProvider:e},{fid:n}){const r=wS(t),i=IS(t),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const o={fid:n,authVersion:_S,appId:t.appId,sdkVersion:vS},l={method:"POST",headers:i,body:JSON.stringify(o)},c=await kS(()=>fetch(r,l));if(c.ok){const d=await c.json();return{fid:d.fid||n,registrationStatus:2,refreshToken:d.refreshToken,authToken:TS(d.authToken)}}else throw await SS("Create Installation",c)}/**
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
 */function bS(t){return new Promise(e=>{setTimeout(e,t)})}/**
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
 */function dD(t){return btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}/**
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
 */const hD=/^[cdef][\w-]{21}$/,km="";function fD(){try{const t=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(t),t[0]=112+t[0]%16;const n=mD(t);return hD.test(n)?n:km}catch{return km}}function mD(t){return dD(t).substr(0,22)}/**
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
 */function qd(t){return`${t.appName}!${t.appId}`}/**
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
 */const AS=new Map;function CS(t,e){const n=qd(t);NS(n,e),pD(n,e)}function NS(t,e){const n=AS.get(t);if(n)for(const r of n)r(e)}function pD(t,e){const n=gD();n&&n.postMessage({key:t,fid:e}),yD()}let Us=null;function gD(){return!Us&&"BroadcastChannel"in self&&(Us=new BroadcastChannel("[Firebase] FID Change"),Us.onmessage=t=>{NS(t.data.key,t.data.fid)}),Us}function yD(){AS.size===0&&Us&&(Us.close(),Us=null)}/**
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
 */const vD="firebase-installations-database",_D=1,ro="firebase-installations-store";let jh=null;function vg(){return jh||(jh=Sd(vD,_D,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(ro)}}})),jh}async function ed(t,e){const n=qd(t),i=(await vg()).transaction(ro,"readwrite"),s=i.objectStore(ro),o=await s.get(n);return await s.put(e,n),await i.done,(!o||o.fid!==e.fid)&&CS(t,e.fid),e}async function PS(t){const e=qd(t),r=(await vg()).transaction(ro,"readwrite");await r.objectStore(ro).delete(e),await r.done}async function Kd(t,e){const n=qd(t),i=(await vg()).transaction(ro,"readwrite"),s=i.objectStore(ro),o=await s.get(n),l=e(o);return l===void 0?await s.delete(n):await s.put(l,n),await i.done,l&&(!o||o.fid!==l.fid)&&CS(t,l.fid),l}/**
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
 */async function _g(t){let e;const n=await Kd(t.appConfig,r=>{const i=ED(r),s=wD(t,i);return e=s.registrationPromise,s.installationEntry});return n.fid===km?{installationEntry:await e}:{installationEntry:n,registrationPromise:e}}function ED(t){const e=t||{fid:fD(),registrationStatus:0};return RS(e)}function wD(t,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(no.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const n={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},r=TD(t,n);return{installationEntry:n,registrationPromise:r}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:SD(t)}:{installationEntry:e}}async function TD(t,e){try{const n=await cD(t,e);return ed(t.appConfig,n)}catch(n){throw ES(n)&&n.customData.serverCode===409?await PS(t.appConfig):await ed(t.appConfig,{fid:e.fid,registrationStatus:0}),n}}async function SD(t){let e=await W_(t.appConfig);for(;e.registrationStatus===1;)await bS(100),e=await W_(t.appConfig);if(e.registrationStatus===0){const{installationEntry:n,registrationPromise:r}=await _g(t);return r||n}return e}function W_(t){return Kd(t,e=>{if(!e)throw no.create("installation-not-found");return RS(e)})}function RS(t){return ID(t)?{fid:t.fid,registrationStatus:0}:t}function ID(t){return t.registrationStatus===1&&t.registrationTime+yS<Date.now()}/**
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
 */async function kD({appConfig:t,heartbeatServiceProvider:e},n){const r=bD(t,n),i=aD(t,n),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const o={installation:{sdkVersion:vS,appId:t.appId}},l={method:"POST",headers:i,body:JSON.stringify(o)},c=await kS(()=>fetch(r,l));if(c.ok){const d=await c.json();return TS(d)}else throw await SS("Generate Auth Token",c)}function bD(t,{fid:e}){return`${wS(t)}/${e}/authTokens:generate`}/**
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
 */async function Eg(t,e=!1){let n;const r=await Kd(t.appConfig,s=>{if(!xS(s))throw no.create("not-registered");const o=s.authToken;if(!e&&ND(o))return s;if(o.requestStatus===1)return n=AD(t,e),s;{if(!navigator.onLine)throw no.create("app-offline");const l=RD(s);return n=CD(t,l),l}});return n?await n:r.authToken}async function AD(t,e){let n=await q_(t.appConfig);for(;n.authToken.requestStatus===1;)await bS(100),n=await q_(t.appConfig);const r=n.authToken;return r.requestStatus===0?Eg(t,e):r}function q_(t){return Kd(t,e=>{if(!xS(e))throw no.create("not-registered");const n=e.authToken;return xD(n)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function CD(t,e){try{const n=await kD(t,e),r=Object.assign(Object.assign({},e),{authToken:n});return await ed(t.appConfig,r),n}catch(n){if(ES(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await PS(t.appConfig);else{const r=Object.assign(Object.assign({},e),{authToken:{requestStatus:0}});await ed(t.appConfig,r)}throw n}}function xS(t){return t!==void 0&&t.registrationStatus===2}function ND(t){return t.requestStatus===2&&!PD(t)}function PD(t){const e=Date.now();return e<t.creationTime||t.creationTime+t.expiresIn<e+rD}function RD(t){const e={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},t),{authToken:e})}function xD(t){return t.requestStatus===1&&t.requestTime+yS<Date.now()}/**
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
 */async function DD(t){const e=t,{installationEntry:n,registrationPromise:r}=await _g(e);return r?r.catch(console.error):Eg(e).catch(console.error),n.fid}/**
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
 */async function OD(t,e=!1){const n=t;return await MD(n),(await Eg(n,e)).token}async function MD(t){const{registrationPromise:e}=await _g(t);e&&await e}/**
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
 */function LD(t){if(!t||!t.options)throw Hh("App Configuration");if(!t.name)throw Hh("App Name");const e=["projectId","apiKey","appId"];for(const n of e)if(!t.options[n])throw Hh(n);return{appName:t.name,projectId:t.options.projectId,apiKey:t.options.apiKey,appId:t.options.appId}}function Hh(t){return no.create("missing-app-config-values",{valueName:t})}/**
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
 */const DS="installations",VD="installations-internal",zD=t=>{const e=t.getProvider("app").getImmediate(),n=LD(e),r=Ss(e,"heartbeat");return{app:e,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},FD=t=>{const e=t.getProvider("app").getImmediate(),n=Ss(e,DS).getImmediate();return{getId:()=>DD(n),getToken:i=>OD(n,i)}};function UD(){Jn(new Fn(DS,zD,"PUBLIC")),Jn(new Fn(VD,FD,"PRIVATE"))}UD();un(gS,yg);un(gS,yg,"esm2017");/**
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
 */const BD="/firebase-messaging-sw.js",$D="/firebase-cloud-messaging-push-scope",OS="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",jD="https://fcmregistrations.googleapis.com/v1",MS="google.c.a.c_id",HD="google.c.a.c_l",WD="google.c.a.ts",qD="google.c.a.e",K_=1e4;var G_;(function(t){t[t.DATA_MESSAGE=1]="DATA_MESSAGE",t[t.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(G_||(G_={}));/**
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
 */var Ul;(function(t){t.PUSH_RECEIVED="push-received",t.NOTIFICATION_CLICKED="notification-clicked"})(Ul||(Ul={}));/**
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
 */function pi(t){const e=new Uint8Array(t);return btoa(String.fromCharCode(...e)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function KD(t){const e="=".repeat((4-t.length%4)%4),n=(t+e).replace(/\-/g,"+").replace(/_/g,"/"),r=atob(n),i=new Uint8Array(r.length);for(let s=0;s<r.length;++s)i[s]=r.charCodeAt(s);return i}/**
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
 */const Wh="fcm_token_details_db",GD=5,Q_="fcm_token_object_Store";async function QD(t){if("databases"in indexedDB&&!(await indexedDB.databases()).map(s=>s.name).includes(Wh))return null;let e=null;return(await Sd(Wh,GD,{upgrade:async(r,i,s,o)=>{var l;if(i<2||!r.objectStoreNames.contains(Q_))return;const c=o.objectStore(Q_),d=await c.index("fcmSenderId").get(t);if(await c.clear(),!!d){if(i===2){const f=d;if(!f.auth||!f.p256dh||!f.endpoint)return;e={token:f.fcmToken,createTime:(l=f.createTime)!==null&&l!==void 0?l:Date.now(),subscriptionOptions:{auth:f.auth,p256dh:f.p256dh,endpoint:f.endpoint,swScope:f.swScope,vapidKey:typeof f.vapidKey=="string"?f.vapidKey:pi(f.vapidKey)}}}else if(i===3){const f=d;e={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:pi(f.auth),p256dh:pi(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:pi(f.vapidKey)}}}else if(i===4){const f=d;e={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:pi(f.auth),p256dh:pi(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:pi(f.vapidKey)}}}}}})).close(),await Oh(Wh),await Oh("fcm_vapid_details_db"),await Oh("undefined"),XD(e)?e:null}function XD(t){if(!t||!t.subscriptionOptions)return!1;const{subscriptionOptions:e}=t;return typeof t.createTime=="number"&&t.createTime>0&&typeof t.token=="string"&&t.token.length>0&&typeof e.auth=="string"&&e.auth.length>0&&typeof e.p256dh=="string"&&e.p256dh.length>0&&typeof e.endpoint=="string"&&e.endpoint.length>0&&typeof e.swScope=="string"&&e.swScope.length>0&&typeof e.vapidKey=="string"&&e.vapidKey.length>0}/**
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
 */const YD="firebase-messaging-database",JD=1,Bl="firebase-messaging-store";let qh=null;function LS(){return qh||(qh=Sd(YD,JD,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(Bl)}}})),qh}async function ZD(t){const e=VS(t),r=await(await LS()).transaction(Bl).objectStore(Bl).get(e);if(r)return r;{const i=await QD(t.appConfig.senderId);if(i)return await wg(t,i),i}}async function wg(t,e){const n=VS(t),i=(await LS()).transaction(Bl,"readwrite");return await i.objectStore(Bl).put(e,n),await i.done,e}function VS({appConfig:t}){return t.appId}/**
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
 */const eO={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used."},zn=new Ts("messaging","Messaging",eO);/**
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
 */async function tO(t,e){const n=await Sg(t),r=zS(e),i={method:"POST",headers:n,body:JSON.stringify(r)};let s;try{s=await(await fetch(Tg(t.appConfig),i)).json()}catch(o){throw zn.create("token-subscribe-failed",{errorInfo:o==null?void 0:o.toString()})}if(s.error){const o=s.error.message;throw zn.create("token-subscribe-failed",{errorInfo:o})}if(!s.token)throw zn.create("token-subscribe-no-token");return s.token}async function nO(t,e){const n=await Sg(t),r=zS(e.subscriptionOptions),i={method:"PATCH",headers:n,body:JSON.stringify(r)};let s;try{s=await(await fetch(`${Tg(t.appConfig)}/${e.token}`,i)).json()}catch(o){throw zn.create("token-update-failed",{errorInfo:o==null?void 0:o.toString()})}if(s.error){const o=s.error.message;throw zn.create("token-update-failed",{errorInfo:o})}if(!s.token)throw zn.create("token-update-no-token");return s.token}async function rO(t,e){const r={method:"DELETE",headers:await Sg(t)};try{const s=await(await fetch(`${Tg(t.appConfig)}/${e}`,r)).json();if(s.error){const o=s.error.message;throw zn.create("token-unsubscribe-failed",{errorInfo:o})}}catch(i){throw zn.create("token-unsubscribe-failed",{errorInfo:i==null?void 0:i.toString()})}}function Tg({projectId:t}){return`${jD}/projects/${t}/registrations`}async function Sg({appConfig:t,installations:e}){const n=await e.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":t.apiKey,"x-goog-firebase-installations-auth":`FIS ${n}`})}function zS({p256dh:t,auth:e,endpoint:n,vapidKey:r}){const i={web:{endpoint:n,auth:e,p256dh:t}};return r!==OS&&(i.web.applicationPubKey=r),i}/**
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
 */const iO=7*24*60*60*1e3;async function sO(t){const e=await aO(t.swRegistration,t.vapidKey),n={vapidKey:t.vapidKey,swScope:t.swRegistration.scope,endpoint:e.endpoint,auth:pi(e.getKey("auth")),p256dh:pi(e.getKey("p256dh"))},r=await ZD(t.firebaseDependencies);if(r){if(lO(r.subscriptionOptions,n))return Date.now()>=r.createTime+iO?oO(t,{token:r.token,createTime:Date.now(),subscriptionOptions:n}):r.token;try{await rO(t.firebaseDependencies,r.token)}catch(i){console.warn(i)}return X_(t.firebaseDependencies,n)}else return X_(t.firebaseDependencies,n)}async function oO(t,e){try{const n=await nO(t.firebaseDependencies,e),r=Object.assign(Object.assign({},e),{token:n,createTime:Date.now()});return await wg(t.firebaseDependencies,r),n}catch(n){throw n}}async function X_(t,e){const r={token:await tO(t,e),createTime:Date.now(),subscriptionOptions:e};return await wg(t,r),r.token}async function aO(t,e){const n=await t.pushManager.getSubscription();return n||t.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:KD(e)})}function lO(t,e){const n=e.vapidKey===t.vapidKey,r=e.endpoint===t.endpoint,i=e.auth===t.auth,s=e.p256dh===t.p256dh;return n&&r&&i&&s}/**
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
 */function Y_(t){const e={from:t.from,collapseKey:t.collapse_key,messageId:t.fcmMessageId};return uO(e,t),cO(e,t),dO(e,t),e}function uO(t,e){if(!e.notification)return;t.notification={};const n=e.notification.title;n&&(t.notification.title=n);const r=e.notification.body;r&&(t.notification.body=r);const i=e.notification.image;i&&(t.notification.image=i);const s=e.notification.icon;s&&(t.notification.icon=s)}function cO(t,e){e.data&&(t.data=e.data)}function dO(t,e){var n,r,i,s,o;if(!e.fcmOptions&&!(!((n=e.notification)===null||n===void 0)&&n.click_action))return;t.fcmOptions={};const l=(i=(r=e.fcmOptions)===null||r===void 0?void 0:r.link)!==null&&i!==void 0?i:(s=e.notification)===null||s===void 0?void 0:s.click_action;l&&(t.fcmOptions.link=l);const c=(o=e.fcmOptions)===null||o===void 0?void 0:o.analytics_label;c&&(t.fcmOptions.analyticsLabel=c)}/**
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
 */function hO(t){return typeof t=="object"&&!!t&&MS in t}/**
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
 */function fO(t){if(!t||!t.options)throw Kh("App Configuration Object");if(!t.name)throw Kh("App Name");const e=["projectId","apiKey","appId","messagingSenderId"],{options:n}=t;for(const r of e)if(!n[r])throw Kh(r);return{appName:t.name,projectId:n.projectId,apiKey:n.apiKey,appId:n.appId,senderId:n.messagingSenderId}}function Kh(t){return zn.create("missing-app-config-values",{valueName:t})}/**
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
 */class mO{constructor(e,n,r){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.logEvents=[],this.isLogServiceStarted=!1;const i=fO(e);this.firebaseDependencies={app:e,appConfig:i,installations:n,analyticsProvider:r}}_delete(){return Promise.resolve()}}/**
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
 */async function pO(t){try{t.swRegistration=await navigator.serviceWorker.register(BD,{scope:$D}),t.swRegistration.update().catch(()=>{}),await gO(t.swRegistration)}catch(e){throw zn.create("failed-service-worker-registration",{browserErrorMessage:e==null?void 0:e.message})}}async function gO(t){return new Promise((e,n)=>{const r=setTimeout(()=>n(new Error(`Service worker not registered after ${K_} ms`)),K_),i=t.installing||t.waiting;t.active?(clearTimeout(r),e()):i?i.onstatechange=s=>{var o;((o=s.target)===null||o===void 0?void 0:o.state)==="activated"&&(i.onstatechange=null,clearTimeout(r),e())}:(clearTimeout(r),n(new Error("No incoming service worker found.")))})}/**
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
 */async function yO(t,e){if(!e&&!t.swRegistration&&await pO(t),!(!e&&t.swRegistration)){if(!(e instanceof ServiceWorkerRegistration))throw zn.create("invalid-sw-registration");t.swRegistration=e}}/**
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
 */async function vO(t,e){e?t.vapidKey=e:t.vapidKey||(t.vapidKey=OS)}/**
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
 */async function FS(t,e){if(!navigator)throw zn.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw zn.create("permission-blocked");return await vO(t,e==null?void 0:e.vapidKey),await yO(t,e==null?void 0:e.serviceWorkerRegistration),sO(t)}/**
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
 */async function _O(t,e,n){const r=EO(e);(await t.firebaseDependencies.analyticsProvider.get()).logEvent(r,{message_id:n[MS],message_name:n[HD],message_time:n[WD],message_device_time:Math.floor(Date.now()/1e3)})}function EO(t){switch(t){case Ul.NOTIFICATION_CLICKED:return"notification_open";case Ul.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}/**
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
 */async function wO(t,e){const n=e.data;if(!n.isFirebaseMessaging)return;t.onMessageHandler&&n.messageType===Ul.PUSH_RECEIVED&&(typeof t.onMessageHandler=="function"?t.onMessageHandler(Y_(n)):t.onMessageHandler.next(Y_(n)));const r=n.data;hO(r)&&r[qD]==="1"&&await _O(t,n.messageType,r)}const J_="@firebase/messaging",Z_="0.12.22";/**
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
 */const TO=t=>{const e=new mO(t.getProvider("app").getImmediate(),t.getProvider("installations-internal").getImmediate(),t.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",n=>wO(e,n)),e},SO=t=>{const e=t.getProvider("messaging").getImmediate();return{getToken:r=>FS(e,r)}};function IO(){Jn(new Fn("messaging",TO,"PUBLIC")),Jn(new Fn("messaging-internal",SO,"PRIVATE")),un(J_,Z_),un(J_,Z_,"esm2017")}/**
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
 */async function US(){try{await kp()}catch{return!1}return typeof window<"u"&&Ip()&&eT()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}/**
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
 */function kO(t=Gl()){return US().then(e=>{if(!e)throw zn.create("unsupported-browser")},e=>{throw zn.create("indexed-db-unsupported")}),Ss(tt(t),"messaging").getImmediate()}async function bO(t,e){return t=tt(t),FS(t,e)}IO();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AO=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),BS=(...t)=>t.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var CO={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NO=P.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i="",children:s,iconNode:o,...l},c)=>P.createElement("svg",{ref:c,...CO,width:e,height:e,stroke:t,strokeWidth:r?Number(n)*24/Number(e):n,className:BS("lucide",i),...l},[...o.map(([d,f])=>P.createElement(d,f)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=(t,e)=>{const n=P.forwardRef(({className:r,...i},s)=>P.createElement(NO,{ref:s,iconNode:e,className:BS(`lucide-${AO(t)}`,r),...i}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=Ye("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=Ye("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=Ye("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=Ye("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PO=Ye("CircleArrowRight",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"m12 16 4-4-4-4",key:"1i9zcv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RO=Ye("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=Ye("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const td=Ye("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xO=Ye("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=Ye("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=Ye("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const la=Ye("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=Ye("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DO=Ye("FolderPlus",[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OO=Ye("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MO=Ye("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=Ye("MessageSquareWarning",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M12 7v2",key:"stiyo7"}],["path",{d:"M12 13h.01",key:"y0uutt"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LO=Ye("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rE=Ye("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VO=Ye("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=Ye("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=Ye("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=Ye("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=Ye("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zO=Ye("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=Ye("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FO=Ye("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UO=Ye("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BO=Ye("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $O=Ye("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=Ye("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var jO="firebase",HO="11.10.0";/**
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
 */un(jO,HO,"app");/**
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
 */const sE="analytics",WO="firebase_id",qO="origin",KO=60*1e3,GO="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Ig="https://www.googletagmanager.com/gtag/js";/**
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
 */const Yn=new Td("@firebase/analytics");/**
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
 */const QO={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},br=new Ts("analytics","Analytics",QO);/**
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
 */function XO(t){if(!t.startsWith(Ig)){const e=br.create("invalid-gtag-resource",{gtagURL:t});return Yn.warn(e.message),""}return t}function GS(t){return Promise.all(t.map(e=>e.catch(n=>n)))}function YO(t,e){let n;return window.trustedTypes&&(n=window.trustedTypes.createPolicy(t,e)),n}function JO(t,e){const n=YO("firebase-js-sdk-policy",{createScriptURL:XO}),r=document.createElement("script"),i=`${Ig}?l=${t}&id=${e}`;r.src=n?n==null?void 0:n.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function ZO(t){let e=[];return Array.isArray(window[t])?e=window[t]:window[t]=e,e}async function eM(t,e,n,r,i,s){const o=r[i];try{if(o)await e[o];else{const c=(await GS(n)).find(d=>d.measurementId===i);c&&await e[c.appId]}}catch(l){Yn.error(l)}t("config",i,s)}async function tM(t,e,n,r,i){try{let s=[];if(i&&i.send_to){let o=i.send_to;Array.isArray(o)||(o=[o]);const l=await GS(n);for(const c of o){const d=l.find(p=>p.measurementId===c),f=d&&e[d.appId];if(f)s.push(f);else{s=[];break}}}s.length===0&&(s=Object.values(e)),await Promise.all(s),t("event",r,i||{})}catch(s){Yn.error(s)}}function nM(t,e,n,r){async function i(s,...o){try{if(s==="event"){const[l,c]=o;await tM(t,e,n,l,c)}else if(s==="config"){const[l,c]=o;await eM(t,e,n,r,l,c)}else if(s==="consent"){const[l,c]=o;t("consent",l,c)}else if(s==="get"){const[l,c,d]=o;t("get",l,c,d)}else if(s==="set"){const[l]=o;t("set",l)}else t(s,...o)}catch(l){Yn.error(l)}}return i}function rM(t,e,n,r,i){let s=function(...o){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=nM(s,t,e,n),{gtagCore:s,wrappedGtag:window[i]}}function iM(t){const e=window.document.getElementsByTagName("script");for(const n of Object.values(e))if(n.src&&n.src.includes(Ig)&&n.src.includes(t))return n;return null}/**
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
 */const sM=30,oM=1e3;class aM{constructor(e={},n=oM){this.throttleMetadata=e,this.intervalMillis=n}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,n){this.throttleMetadata[e]=n}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const QS=new aM;function lM(t){return new Headers({Accept:"application/json","x-goog-api-key":t})}async function uM(t){var e;const{appId:n,apiKey:r}=t,i={method:"GET",headers:lM(r)},s=GO.replace("{app-id}",n),o=await fetch(s,i);if(o.status!==200&&o.status!==304){let l="";try{const c=await o.json();!((e=c.error)===null||e===void 0)&&e.message&&(l=c.error.message)}catch{}throw br.create("config-fetch-failed",{httpStatus:o.status,responseMessage:l})}return o.json()}async function cM(t,e=QS,n){const{appId:r,apiKey:i,measurementId:s}=t.options;if(!r)throw br.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw br.create("no-api-key")}const o=e.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},l=new fM;return setTimeout(async()=>{l.abort()},KO),XS({appId:r,apiKey:i,measurementId:s},o,l,e)}async function XS(t,{throttleEndTimeMillis:e,backoffCount:n},r,i=QS){var s;const{appId:o,measurementId:l}=t;try{await dM(r,e)}catch(c){if(l)return Yn.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${l} provided in the "measurementId" field in the local Firebase config. [${c==null?void 0:c.message}]`),{appId:o,measurementId:l};throw c}try{const c=await uM(t);return i.deleteThrottleMetadata(o),c}catch(c){const d=c;if(!hM(d)){if(i.deleteThrottleMetadata(o),l)return Yn.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${l} provided in the "measurementId" field in the local Firebase config. [${d==null?void 0:d.message}]`),{appId:o,measurementId:l};throw c}const f=Number((s=d==null?void 0:d.customData)===null||s===void 0?void 0:s.httpStatus)===503?mv(n,i.intervalMillis,sM):mv(n,i.intervalMillis),p={throttleEndTimeMillis:Date.now()+f,backoffCount:n+1};return i.setThrottleMetadata(o,p),Yn.debug(`Calling attemptFetch again in ${f} millis`),XS(t,p,r,i)}}function dM(t,e){return new Promise((n,r)=>{const i=Math.max(e-Date.now(),0),s=setTimeout(n,i);t.addEventListener(()=>{clearTimeout(s),r(br.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function hM(t){if(!(t instanceof mr)||!t.customData)return!1;const e=Number(t.customData.httpStatus);return e===429||e===500||e===503||e===504}class fM{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function mM(t,e,n,r,i){if(i&&i.global){t("event",n,r);return}else{const s=await e,o=Object.assign(Object.assign({},r),{send_to:s});t("event",n,o)}}/**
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
 */async function pM(){if(Ip())try{await kp()}catch(t){return Yn.warn(br.create("indexeddb-unavailable",{errorInfo:t==null?void 0:t.toString()}).message),!1}else return Yn.warn(br.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function gM(t,e,n,r,i,s,o){var l;const c=cM(t);c.then(T=>{n[T.measurementId]=T.appId,t.options.measurementId&&T.measurementId!==t.options.measurementId&&Yn.warn(`The measurement ID in the local Firebase config (${t.options.measurementId}) does not match the measurement ID fetched from the server (${T.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(T=>Yn.error(T)),e.push(c);const d=pM().then(T=>{if(T)return r.getId()}),[f,p]=await Promise.all([c,d]);iM(s)||JO(s,f.measurementId),i("js",new Date);const g=(l=o==null?void 0:o.config)!==null&&l!==void 0?l:{};return g[qO]="firebase",g.update=!0,p!=null&&(g[WO]=p),i("config",f.measurementId,g),f.measurementId}/**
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
 */class yM{constructor(e){this.app=e}_delete(){return delete cl[this.app.options.appId],Promise.resolve()}}let cl={},oE=[];const aE={};let Gh="dataLayer",vM="gtag",lE,YS,uE=!1;function _M(){const t=[];if(Zw()&&t.push("This is a browser extension environment."),eT()||t.push("Cookies are not available."),t.length>0){const e=t.map((r,i)=>`(${i+1}) ${r}`).join(" "),n=br.create("invalid-analytics-context",{errorInfo:e});Yn.warn(n.message)}}function EM(t,e,n){_M();const r=t.options.appId;if(!r)throw br.create("no-app-id");if(!t.options.apiKey)if(t.options.measurementId)Yn.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${t.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw br.create("no-api-key");if(cl[r]!=null)throw br.create("already-exists",{id:r});if(!uE){ZO(Gh);const{wrappedGtag:s,gtagCore:o}=rM(cl,oE,aE,Gh,vM);YS=s,lE=o,uE=!0}return cl[r]=gM(t,oE,aE,e,lE,Gh,n),new yM(t)}function wM(t,e,n,r){t=tt(t),mM(YS,cl[t.app.options.appId],e,n,r).catch(i=>Yn.error(i))}const cE="@firebase/analytics",dE="0.10.17";function TM(){Jn(new Fn(sE,(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();return EM(r,i,n)},"PUBLIC")),Jn(new Fn("analytics-internal",t,"PRIVATE")),un(cE,dE),un(cE,dE,"esm2017");function t(e){try{const n=e.getProvider(sE).getImmediate();return{logEvent:(r,i,s)=>wM(n,r,i,s)}}catch(n){throw br.create("interop-component-reg-failed",{reason:n})}}}TM();/**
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
 */const JS="firebasestorage.googleapis.com",ZS="storageBucket",SM=2*60*1e3,IM=10*60*1e3;/**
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
 */class Vt extends mr{constructor(e,n,r=0){super(Qh(e),`Firebase Storage: ${n} (${Qh(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,Vt.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return Qh(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var Lt;(function(t){t.UNKNOWN="unknown",t.OBJECT_NOT_FOUND="object-not-found",t.BUCKET_NOT_FOUND="bucket-not-found",t.PROJECT_NOT_FOUND="project-not-found",t.QUOTA_EXCEEDED="quota-exceeded",t.UNAUTHENTICATED="unauthenticated",t.UNAUTHORIZED="unauthorized",t.UNAUTHORIZED_APP="unauthorized-app",t.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",t.INVALID_CHECKSUM="invalid-checksum",t.CANCELED="canceled",t.INVALID_EVENT_NAME="invalid-event-name",t.INVALID_URL="invalid-url",t.INVALID_DEFAULT_BUCKET="invalid-default-bucket",t.NO_DEFAULT_BUCKET="no-default-bucket",t.CANNOT_SLICE_BLOB="cannot-slice-blob",t.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",t.NO_DOWNLOAD_URL="no-download-url",t.INVALID_ARGUMENT="invalid-argument",t.INVALID_ARGUMENT_COUNT="invalid-argument-count",t.APP_DELETED="app-deleted",t.INVALID_ROOT_OPERATION="invalid-root-operation",t.INVALID_FORMAT="invalid-format",t.INTERNAL_ERROR="internal-error",t.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(Lt||(Lt={}));function Qh(t){return"storage/"+t}function kg(){const t="An unknown error occurred, please check the error payload for server response.";return new Vt(Lt.UNKNOWN,t)}function kM(t){return new Vt(Lt.OBJECT_NOT_FOUND,"Object '"+t+"' does not exist.")}function bM(t){return new Vt(Lt.QUOTA_EXCEEDED,"Quota for bucket '"+t+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function AM(){const t="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new Vt(Lt.UNAUTHENTICATED,t)}function CM(){return new Vt(Lt.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function NM(t){return new Vt(Lt.UNAUTHORIZED,"User does not have permission to access '"+t+"'.")}function PM(){return new Vt(Lt.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function RM(){return new Vt(Lt.CANCELED,"User canceled the upload/download.")}function xM(t){return new Vt(Lt.INVALID_URL,"Invalid URL '"+t+"'.")}function DM(t){return new Vt(Lt.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+t+"'.")}function OM(){return new Vt(Lt.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+ZS+"' property when initializing the app?")}function MM(){return new Vt(Lt.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function LM(){return new Vt(Lt.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function VM(t){return new Vt(Lt.UNSUPPORTED_ENVIRONMENT,`${t} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function Am(t){return new Vt(Lt.INVALID_ARGUMENT,t)}function eI(){return new Vt(Lt.APP_DELETED,"The Firebase app was deleted.")}function zM(t){return new Vt(Lt.INVALID_ROOT_OPERATION,"The operation '"+t+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function dl(t,e){return new Vt(Lt.INVALID_FORMAT,"String does not match format '"+t+"': "+e)}function Oa(t){throw new Vt(Lt.INTERNAL_ERROR,"Internal error: "+t)}/**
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
 */class ur{constructor(e,n){this.bucket=e,this.path_=n}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,n){let r;try{r=ur.makeFromUrl(e,n)}catch{return new ur(e,"")}if(r.path==="")return r;throw DM(e)}static makeFromUrl(e,n){let r=null;const i="([A-Za-z0-9.\\-_]+)";function s(L){L.path.charAt(L.path.length-1)==="/"&&(L.path_=L.path_.slice(0,-1))}const o="(/(.*))?$",l=new RegExp("^gs://"+i+o,"i"),c={bucket:1,path:3};function d(L){L.path_=decodeURIComponent(L.path)}const f="v[A-Za-z0-9_]+",p=n.replace(/[.]/g,"\\."),g="(/([^?#]*).*)?$",T=new RegExp(`^https?://${p}/${f}/b/${i}/o${g}`,"i"),N={bucket:1,path:3},D=n===JS?"(?:storage.googleapis.com|storage.cloud.google.com)":n,z="([^?#]*)",k=new RegExp(`^https?://${D}/${i}/${z}`,"i"),A=[{regex:l,indices:c,postModify:s},{regex:T,indices:N,postModify:d},{regex:k,indices:{bucket:1,path:2},postModify:d}];for(let L=0;L<A.length;L++){const F=A[L],$=F.regex.exec(e);if($){const E=$[F.indices.bucket];let y=$[F.indices.path];y||(y=""),r=new ur(E,y),F.postModify(r);break}}if(r==null)throw xM(e);return r}}class FM{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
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
 */function UM(t,e,n){let r=1,i=null,s=null,o=!1,l=0;function c(){return l===2}let d=!1;function f(...z){d||(d=!0,e.apply(null,z))}function p(z){i=setTimeout(()=>{i=null,t(T,c())},z)}function g(){s&&clearTimeout(s)}function T(z,...k){if(d){g();return}if(z){g(),f.call(null,z,...k);return}if(c()||o){g(),f.call(null,z,...k);return}r<64&&(r*=2);let A;l===1?(l=2,A=0):A=(r+Math.random())*1e3,p(A)}let N=!1;function D(z){N||(N=!0,g(),!d&&(i!==null?(z||(l=2),clearTimeout(i),p(0)):z||(l=1)))}return p(0),s=setTimeout(()=>{o=!0,D(!0)},n),D}function BM(t){t(!1)}/**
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
 */function $M(t){return t!==void 0}function jM(t){return typeof t=="object"&&!Array.isArray(t)}function bg(t){return typeof t=="string"||t instanceof String}function hE(t){return Ag()&&t instanceof Blob}function Ag(){return typeof Blob<"u"}function fE(t,e,n,r){if(r<e)throw Am(`Invalid value for '${t}'. Expected ${e} or greater.`);if(r>n)throw Am(`Invalid value for '${t}'. Expected ${n} or less.`)}/**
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
 */function Qd(t,e,n){let r=e;return n==null&&(r=`https://${e}`),`${n}://${r}/v0${t}`}function tI(t){const e=encodeURIComponent;let n="?";for(const r in t)if(t.hasOwnProperty(r)){const i=e(r)+"="+e(t[r]);n=n+i+"&"}return n=n.slice(0,-1),n}var Ws;(function(t){t[t.NO_ERROR=0]="NO_ERROR",t[t.NETWORK_ERROR=1]="NETWORK_ERROR",t[t.ABORT=2]="ABORT"})(Ws||(Ws={}));/**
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
 */function HM(t,e){const n=t>=500&&t<600,i=[408,429].indexOf(t)!==-1,s=e.indexOf(t)!==-1;return n||i||s}/**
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
 */class WM{constructor(e,n,r,i,s,o,l,c,d,f,p,g=!0,T=!1){this.url_=e,this.method_=n,this.headers_=r,this.body_=i,this.successCodes_=s,this.additionalRetryCodes_=o,this.callback_=l,this.errorCallback_=c,this.timeout_=d,this.progressCallback_=f,this.connectionFactory_=p,this.retry=g,this.isUsingEmulator=T,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((N,D)=>{this.resolve_=N,this.reject_=D,this.start_()})}start_(){const e=(r,i)=>{if(i){r(!1,new Lu(!1,null,!0));return}const s=this.connectionFactory_();this.pendingConnection_=s;const o=l=>{const c=l.loaded,d=l.lengthComputable?l.total:-1;this.progressCallback_!==null&&this.progressCallback_(c,d)};this.progressCallback_!==null&&s.addUploadProgressListener(o),s.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&s.removeUploadProgressListener(o),this.pendingConnection_=null;const l=s.getErrorCode()===Ws.NO_ERROR,c=s.getStatus();if(!l||HM(c,this.additionalRetryCodes_)&&this.retry){const f=s.getErrorCode()===Ws.ABORT;r(!1,new Lu(!1,null,f));return}const d=this.successCodes_.indexOf(c)!==-1;r(!0,new Lu(d,s))})},n=(r,i)=>{const s=this.resolve_,o=this.reject_,l=i.connection;if(i.wasSuccessCode)try{const c=this.callback_(l,l.getResponse());$M(c)?s(c):s()}catch(c){o(c)}else if(l!==null){const c=kg();c.serverResponse=l.getErrorText(),this.errorCallback_?o(this.errorCallback_(l,c)):o(c)}else if(i.canceled){const c=this.appDelete_?eI():RM();o(c)}else{const c=PM();o(c)}};this.canceled_?n(!1,new Lu(!1,null,!0)):this.backoffId_=UM(e,n,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&BM(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Lu{constructor(e,n,r){this.wasSuccessCode=e,this.connection=n,this.canceled=!!r}}function qM(t,e){e!==null&&e.length>0&&(t.Authorization="Firebase "+e)}function KM(t,e){t["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function GM(t,e){e&&(t["X-Firebase-GMPID"]=e)}function QM(t,e){e!==null&&(t["X-Firebase-AppCheck"]=e)}function XM(t,e,n,r,i,s,o=!0,l=!1){const c=tI(t.urlParams),d=t.url+c,f=Object.assign({},t.headers);return GM(f,e),qM(f,n),KM(f,s),QM(f,r),new WM(d,t.method,f,t.body,t.successCodes,t.additionalRetryCodes,t.handler,t.errorHandler,t.timeout,t.progressCallback,i,o,l)}/**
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
 */function YM(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function JM(...t){const e=YM();if(e!==void 0){const n=new e;for(let r=0;r<t.length;r++)n.append(t[r]);return n.getBlob()}else{if(Ag())return new Blob(t);throw new Vt(Lt.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function ZM(t,e,n){return t.webkitSlice?t.webkitSlice(e,n):t.mozSlice?t.mozSlice(e,n):t.slice?t.slice(e,n):null}/**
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
 */function e4(t){if(typeof atob>"u")throw VM("base-64");return atob(t)}/**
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
 */const Xr={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Xh{constructor(e,n){this.data=e,this.contentType=n||null}}function t4(t,e){switch(t){case Xr.RAW:return new Xh(nI(e));case Xr.BASE64:case Xr.BASE64URL:return new Xh(rI(t,e));case Xr.DATA_URL:return new Xh(r4(e),i4(e))}throw kg()}function nI(t){const e=[];for(let n=0;n<t.length;n++){let r=t.charCodeAt(n);if(r<=127)e.push(r);else if(r<=2047)e.push(192|r>>6,128|r&63);else if((r&64512)===55296)if(!(n<t.length-1&&(t.charCodeAt(n+1)&64512)===56320))e.push(239,191,189);else{const s=r,o=t.charCodeAt(++n);r=65536|(s&1023)<<10|o&1023,e.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63)}else(r&64512)===56320?e.push(239,191,189):e.push(224|r>>12,128|r>>6&63,128|r&63)}return new Uint8Array(e)}function n4(t){let e;try{e=decodeURIComponent(t)}catch{throw dl(Xr.DATA_URL,"Malformed data URL.")}return nI(e)}function rI(t,e){switch(t){case Xr.BASE64:{const i=e.indexOf("-")!==-1,s=e.indexOf("_")!==-1;if(i||s)throw dl(t,"Invalid character '"+(i?"-":"_")+"' found: is it base64url encoded?");break}case Xr.BASE64URL:{const i=e.indexOf("+")!==-1,s=e.indexOf("/")!==-1;if(i||s)throw dl(t,"Invalid character '"+(i?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let n;try{n=e4(e)}catch(i){throw i.message.includes("polyfill")?i:dl(t,"Invalid character found")}const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}class iI{constructor(e){this.base64=!1,this.contentType=null;const n=e.match(/^data:([^,]+)?,/);if(n===null)throw dl(Xr.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const r=n[1]||null;r!=null&&(this.base64=s4(r,";base64"),this.contentType=this.base64?r.substring(0,r.length-7):r),this.rest=e.substring(e.indexOf(",")+1)}}function r4(t){const e=new iI(t);return e.base64?rI(Xr.BASE64,e.rest):n4(e.rest)}function i4(t){return new iI(t).contentType}function s4(t,e){return t.length>=e.length?t.substring(t.length-e.length)===e:!1}/**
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
 */class Ki{constructor(e,n){let r=0,i="";hE(e)?(this.data_=e,r=e.size,i=e.type):e instanceof ArrayBuffer?(n?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),r=this.data_.length):e instanceof Uint8Array&&(n?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),r=e.length),this.size_=r,this.type_=i}size(){return this.size_}type(){return this.type_}slice(e,n){if(hE(this.data_)){const r=this.data_,i=ZM(r,e,n);return i===null?null:new Ki(i)}else{const r=new Uint8Array(this.data_.buffer,e,n-e);return new Ki(r,!0)}}static getBlob(...e){if(Ag()){const n=e.map(r=>r instanceof Ki?r.data_:r);return new Ki(JM.apply(null,n))}else{const n=e.map(o=>bg(o)?t4(Xr.RAW,o).data:o.data_);let r=0;n.forEach(o=>{r+=o.byteLength});const i=new Uint8Array(r);let s=0;return n.forEach(o=>{for(let l=0;l<o.length;l++)i[s++]=o[l]}),new Ki(i,!0)}}uploadData(){return this.data_}}/**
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
 */function sI(t){let e;try{e=JSON.parse(t)}catch{return null}return jM(e)?e:null}/**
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
 */function o4(t){if(t.length===0)return null;const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function a4(t,e){const n=e.split("/").filter(r=>r.length>0).join("/");return t.length===0?n:t+"/"+n}function oI(t){const e=t.lastIndexOf("/",t.length-2);return e===-1?t:t.slice(e+1)}/**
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
 */function l4(t,e){return e}class Mn{constructor(e,n,r,i){this.server=e,this.local=n||e,this.writable=!!r,this.xform=i||l4}}let Vu=null;function u4(t){return!bg(t)||t.length<2?t:oI(t)}function aI(){if(Vu)return Vu;const t=[];t.push(new Mn("bucket")),t.push(new Mn("generation")),t.push(new Mn("metageneration")),t.push(new Mn("name","fullPath",!0));function e(s,o){return u4(o)}const n=new Mn("name");n.xform=e,t.push(n);function r(s,o){return o!==void 0?Number(o):o}const i=new Mn("size");return i.xform=r,t.push(i),t.push(new Mn("timeCreated")),t.push(new Mn("updated")),t.push(new Mn("md5Hash",null,!0)),t.push(new Mn("cacheControl",null,!0)),t.push(new Mn("contentDisposition",null,!0)),t.push(new Mn("contentEncoding",null,!0)),t.push(new Mn("contentLanguage",null,!0)),t.push(new Mn("contentType",null,!0)),t.push(new Mn("metadata","customMetadata",!0)),Vu=t,Vu}function c4(t,e){function n(){const r=t.bucket,i=t.fullPath,s=new ur(r,i);return e._makeStorageReference(s)}Object.defineProperty(t,"ref",{get:n})}function d4(t,e,n){const r={};r.type="file";const i=n.length;for(let s=0;s<i;s++){const o=n[s];r[o.local]=o.xform(r,e[o.server])}return c4(r,t),r}function lI(t,e,n){const r=sI(e);return r===null?null:d4(t,r,n)}function h4(t,e,n,r){const i=sI(e);if(i===null||!bg(i.downloadTokens))return null;const s=i.downloadTokens;if(s.length===0)return null;const o=encodeURIComponent;return s.split(",").map(d=>{const f=t.bucket,p=t.fullPath,g="/b/"+o(f)+"/o/"+o(p),T=Qd(g,n,r),N=tI({alt:"media",token:d});return T+N})[0]}function f4(t,e){const n={},r=e.length;for(let i=0;i<r;i++){const s=e[i];s.writable&&(n[s.server]=t[s.local])}return JSON.stringify(n)}class Cg{constructor(e,n,r,i){this.url=e,this.method=n,this.handler=r,this.timeout=i,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}/**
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
 */function uI(t){if(!t)throw kg()}function m4(t,e){function n(r,i){const s=lI(t,i,e);return uI(s!==null),s}return n}function p4(t,e){function n(r,i){const s=lI(t,i,e);return uI(s!==null),h4(s,i,t.host,t._protocol)}return n}function cI(t){function e(n,r){let i;return n.getStatus()===401?n.getErrorText().includes("Firebase App Check token is invalid")?i=CM():i=AM():n.getStatus()===402?i=bM(t.bucket):n.getStatus()===403?i=NM(t.path):i=r,i.status=n.getStatus(),i.serverResponse=r.serverResponse,i}return e}function dI(t){const e=cI(t);function n(r,i){let s=e(r,i);return r.getStatus()===404&&(s=kM(t.path)),s.serverResponse=i.serverResponse,s}return n}function g4(t,e,n){const r=e.fullServerUrl(),i=Qd(r,t.host,t._protocol),s="GET",o=t.maxOperationRetryTime,l=new Cg(i,s,p4(t,n),o);return l.errorHandler=dI(e),l}function y4(t,e){const n=e.fullServerUrl(),r=Qd(n,t.host,t._protocol),i="DELETE",s=t.maxOperationRetryTime;function o(c,d){}const l=new Cg(r,i,o,s);return l.successCodes=[200,204],l.errorHandler=dI(e),l}function v4(t,e){return t&&t.contentType||e&&e.type()||"application/octet-stream"}function _4(t,e,n){const r=Object.assign({},n);return r.fullPath=t.path,r.size=e.size(),r.contentType||(r.contentType=v4(null,e)),r}function E4(t,e,n,r,i){const s=e.bucketOnlyServerUrl(),o={"X-Goog-Upload-Protocol":"multipart"};function l(){let A="";for(let L=0;L<2;L++)A=A+Math.random().toString().slice(2);return A}const c=l();o["Content-Type"]="multipart/related; boundary="+c;const d=_4(e,r,i),f=f4(d,n),p="--"+c+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+f+`\r
--`+c+`\r
Content-Type: `+d.contentType+`\r
\r
`,g=`\r
--`+c+"--",T=Ki.getBlob(p,r,g);if(T===null)throw MM();const N={name:d.fullPath},D=Qd(s,t.host,t._protocol),z="POST",k=t.maxUploadRetryTime,_=new Cg(D,z,m4(t,n),k);return _.urlParams=N,_.headers=o,_.body=T.uploadData(),_.errorHandler=cI(e),_}class w4{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=Ws.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=Ws.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=Ws.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,n,r,i,s){if(this.sent_)throw Oa("cannot .send() more than once");if(xi(e)&&r&&(this.xhr_.withCredentials=!0),this.sent_=!0,this.xhr_.open(n,e,!0),s!==void 0)for(const o in s)s.hasOwnProperty(o)&&this.xhr_.setRequestHeader(o,s[o].toString());return i!==void 0?this.xhr_.send(i):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw Oa("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw Oa("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw Oa("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw Oa("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class T4 extends w4{initXhr(){this.xhr_.responseType="text"}}function Ng(){return new T4}/**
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
 */class io{constructor(e,n){this._service=e,n instanceof ur?this._location=n:this._location=ur.makeFromUrl(n,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,n){return new io(e,n)}get root(){const e=new ur(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return oI(this._location.path)}get storage(){return this._service}get parent(){const e=o4(this._location.path);if(e===null)return null;const n=new ur(this._location.bucket,e);return new io(this._service,n)}_throwIfRoot(e){if(this._location.path==="")throw zM(e)}}function S4(t,e,n){t._throwIfRoot("uploadBytes");const r=E4(t.storage,t._location,aI(),new Ki(e,!0),n);return t.storage.makeRequestWithTokens(r,Ng).then(i=>({metadata:i,ref:t}))}function I4(t){t._throwIfRoot("getDownloadURL");const e=g4(t.storage,t._location,aI());return t.storage.makeRequestWithTokens(e,Ng).then(n=>{if(n===null)throw LM();return n})}function k4(t){t._throwIfRoot("deleteObject");const e=y4(t.storage,t._location);return t.storage.makeRequestWithTokens(e,Ng)}function b4(t,e){const n=a4(t._location.path,e),r=new ur(t._location.bucket,n);return new io(t.storage,r)}/**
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
 */function A4(t){return/^[A-Za-z]+:\/\//.test(t)}function C4(t,e){return new io(t,e)}function hI(t,e){if(t instanceof Pg){const n=t;if(n._bucket==null)throw OM();const r=new io(n,n._bucket);return e!=null?hI(r,e):r}else return e!==void 0?b4(t,e):t}function N4(t,e){if(e&&A4(e)){if(t instanceof Pg)return C4(t,e);throw Am("To use ref(service, url), the first argument must be a Storage instance.")}else return hI(t,e)}function mE(t,e){const n=e==null?void 0:e[ZS];return n==null?null:ur.makeFromBucketSpec(n,t)}function P4(t,e,n,r={}){t.host=`${e}:${n}`;const i=xi(e);i&&(Ed(`https://${t.host}/b`),wd("Storage",!0)),t._isUsingEmulator=!0,t._protocol=i?"https":"http";const{mockUserToken:s}=r;s&&(t._overrideAuthToken=typeof s=="string"?s:Jw(s,t.app.options.projectId))}class Pg{constructor(e,n,r,i,s,o=!1){this.app=e,this._authProvider=n,this._appCheckProvider=r,this._url=i,this._firebaseVersion=s,this._isUsingEmulator=o,this._bucket=null,this._host=JS,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=SM,this._maxUploadRetryTime=IM,this._requests=new Set,i!=null?this._bucket=ur.makeFromBucketSpec(i,this._host):this._bucket=mE(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=ur.makeFromBucketSpec(this._url,e):this._bucket=mE(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){fE("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){fE("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const n=await e.getToken();if(n!==null)return n.accessToken}return null}async _getAppCheckToken(){if(or(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new io(this,e)}_makeRequest(e,n,r,i,s=!0){if(this._deleted)return new FM(eI());{const o=XM(e,this._appId,r,i,n,this._firebaseVersion,s,this._isUsingEmulator);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,n){const[r,i]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,n,r,i).getPromise()}}const pE="@firebase/storage",gE="0.13.14";/**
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
 */const fI="storage";function Xd(t,e,n){return t=tt(t),S4(t,e,n)}function Yd(t){return t=tt(t),I4(t)}function mI(t){return t=tt(t),k4(t)}function Ea(t,e){return t=tt(t),N4(t,e)}function R4(t=Gl(),e){t=tt(t);const r=Ss(t,fI).getImmediate({identifier:e}),i=Sp("storage");return i&&x4(r,...i),r}function x4(t,e,n,r={}){P4(t,e,n,r)}function D4(t,{instanceIdentifier:e}){const n=t.getProvider("app").getImmediate(),r=t.getProvider("auth-internal"),i=t.getProvider("app-check-internal");return new Pg(n,r,i,e,ao)}function O4(){Jn(new Fn(fI,D4,"PUBLIC").setMultipleInstances(!0)),un(pE,gE,""),un(pE,gE,"esm2017")}O4();/**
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
 */const M4="type.googleapis.com/google.protobuf.Int64Value",L4="type.googleapis.com/google.protobuf.UInt64Value";function pI(t,e){const n={};for(const r in t)t.hasOwnProperty(r)&&(n[r]=e(t[r]));return n}function nd(t){if(t==null)return null;if(t instanceof Number&&(t=t.valueOf()),typeof t=="number"&&isFinite(t)||t===!0||t===!1||Object.prototype.toString.call(t)==="[object String]")return t;if(t instanceof Date)return t.toISOString();if(Array.isArray(t))return t.map(e=>nd(e));if(typeof t=="function"||typeof t=="object")return pI(t,e=>nd(e));throw new Error("Data cannot be encoded in JSON: "+t)}function ua(t){if(t==null)return t;if(t["@type"])switch(t["@type"]){case M4:case L4:{const e=Number(t.value);if(isNaN(e))throw new Error("Data cannot be decoded from JSON: "+t);return e}default:throw new Error("Data cannot be decoded from JSON: "+t)}return Array.isArray(t)?t.map(e=>ua(e)):typeof t=="function"||typeof t=="object"?pI(t,e=>ua(e)):t}/**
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
 */const Rg="functions";/**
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
 */const yE={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Kn extends mr{constructor(e,n,r){super(`${Rg}/${e}`,n||""),this.details=r,Object.setPrototypeOf(this,Kn.prototype)}}function V4(t){if(t>=200&&t<300)return"ok";switch(t){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function rd(t,e){let n=V4(t),r=n,i;try{const s=e&&e.error;if(s){const o=s.status;if(typeof o=="string"){if(!yE[o])return new Kn("internal","internal");n=yE[o],r=o}const l=s.message;typeof l=="string"&&(r=l),i=s.details,i!==void 0&&(i=ua(i))}}catch{}return n==="ok"?null:new Kn(n,r,i)}/**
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
 */class z4{constructor(e,n,r,i){this.app=e,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,or(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.auth=n.getImmediate({optional:!0}),this.messaging=r.getImmediate({optional:!0}),this.auth||n.get().then(s=>this.auth=s,()=>{}),this.messaging||r.get().then(s=>this.messaging=s,()=>{}),this.appCheck||i==null||i.get().then(s=>this.appCheck=s,()=>{})}async getAuthToken(){if(this.auth)try{const e=await this.auth.getToken();return e==null?void 0:e.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(e){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){const n=e?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return n.error?null:n.token}return null}async getContext(e){const n=await this.getAuthToken(),r=await this.getMessagingToken(),i=await this.getAppCheckToken(e);return{authToken:n,messagingToken:r,appCheckToken:i}}}/**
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
 */const Cm="us-central1",F4=/^data: (.*?)(?:\n|$)/;function U4(t){let e=null;return{promise:new Promise((n,r)=>{e=setTimeout(()=>{r(new Kn("deadline-exceeded","deadline-exceeded"))},t)}),cancel:()=>{e&&clearTimeout(e)}}}class B4{constructor(e,n,r,i,s=Cm,o=(...l)=>fetch(...l)){this.app=e,this.fetchImpl=o,this.emulatorOrigin=null,this.contextProvider=new z4(e,n,r,i),this.cancelAllRequests=new Promise(l=>{this.deleteService=()=>Promise.resolve(l())});try{const l=new URL(s);this.customDomain=l.origin+(l.pathname==="/"?"":l.pathname),this.region=Cm}catch{this.customDomain=null,this.region=s}}_delete(){return this.deleteService()}_url(e){const n=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${n}/${this.region}/${e}`:this.customDomain!==null?`${this.customDomain}/${e}`:`https://${this.region}-${n}.cloudfunctions.net/${e}`}}function $4(t,e,n){const r=xi(e);t.emulatorOrigin=`http${r?"s":""}://${e}:${n}`,r&&(Ed(t.emulatorOrigin),wd("Functions",!0))}function j4(t,e,n){const r=i=>W4(t,e,i,{});return r.stream=(i,s)=>K4(t,e,i,s),r}async function H4(t,e,n,r){n["Content-Type"]="application/json";let i;try{i=await r(t,{method:"POST",body:JSON.stringify(e),headers:n})}catch{return{status:0,json:null}}let s=null;try{s=await i.json()}catch{}return{status:i.status,json:s}}async function gI(t,e){const n={},r=await t.contextProvider.getContext(e.limitedUseAppCheckTokens);return r.authToken&&(n.Authorization="Bearer "+r.authToken),r.messagingToken&&(n["Firebase-Instance-ID-Token"]=r.messagingToken),r.appCheckToken!==null&&(n["X-Firebase-AppCheck"]=r.appCheckToken),n}function W4(t,e,n,r){const i=t._url(e);return q4(t,i,n,r)}async function q4(t,e,n,r){n=nd(n);const i={data:n},s=await gI(t,r),o=r.timeout||7e4,l=U4(o),c=await Promise.race([H4(e,i,s,t.fetchImpl),l.promise,t.cancelAllRequests]);if(l.cancel(),!c)throw new Kn("cancelled","Firebase Functions instance was deleted.");const d=rd(c.status,c.json);if(d)throw d;if(!c.json)throw new Kn("internal","Response is not valid JSON object.");let f=c.json.data;if(typeof f>"u"&&(f=c.json.result),typeof f>"u")throw new Kn("internal","Response is missing data field.");return{data:ua(f)}}function K4(t,e,n,r){const i=t._url(e);return G4(t,i,n,r||{})}async function G4(t,e,n,r){var i;n=nd(n);const s={data:n},o=await gI(t,r);o["Content-Type"]="application/json",o.Accept="text/event-stream";let l;try{l=await t.fetchImpl(e,{method:"POST",body:JSON.stringify(s),headers:o,signal:r==null?void 0:r.signal})}catch(T){if(T instanceof Error&&T.name==="AbortError"){const D=new Kn("cancelled","Request was cancelled.");return{data:Promise.reject(D),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(D)}}}}}}const N=rd(0,null);return{data:Promise.reject(N),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(N)}}}}}}let c,d;const f=new Promise((T,N)=>{c=T,d=N});(i=r==null?void 0:r.signal)===null||i===void 0||i.addEventListener("abort",()=>{const T=new Kn("cancelled","Request was cancelled.");d(T)});const p=l.body.getReader(),g=Q4(p,c,d,r==null?void 0:r.signal);return{stream:{[Symbol.asyncIterator](){const T=g.getReader();return{async next(){const{value:N,done:D}=await T.read();return{value:N,done:D}},async return(){return await T.cancel(),{done:!0,value:void 0}}}}},data:f}}function Q4(t,e,n,r){const i=(o,l)=>{const c=o.match(F4);if(!c)return;const d=c[1];try{const f=JSON.parse(d);if("result"in f){e(ua(f.result));return}if("message"in f){l.enqueue(ua(f.message));return}if("error"in f){const p=rd(0,f);l.error(p),n(p);return}}catch(f){if(f instanceof Kn){l.error(f),n(f);return}}},s=new TextDecoder;return new ReadableStream({start(o){let l="";return c();async function c(){if(r!=null&&r.aborted){const d=new Kn("cancelled","Request was cancelled");return o.error(d),n(d),Promise.resolve()}try{const{value:d,done:f}=await t.read();if(f){l.trim()&&i(l.trim(),o),o.close();return}if(r!=null&&r.aborted){const g=new Kn("cancelled","Request was cancelled");o.error(g),n(g),await t.cancel();return}l+=s.decode(d,{stream:!0});const p=l.split(`
`);l=p.pop()||"";for(const g of p)g.trim()&&i(g.trim(),o);return c()}catch(d){const f=d instanceof Kn?d:rd(0,null);o.error(f),n(f)}}},cancel(){return t.cancel()}})}const vE="@firebase/functions",_E="0.12.9";/**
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
 */const X4="auth-internal",Y4="app-check-internal",J4="messaging-internal";function Z4(t){const e=(n,{instanceIdentifier:r})=>{const i=n.getProvider("app").getImmediate(),s=n.getProvider(X4),o=n.getProvider(J4),l=n.getProvider(Y4);return new B4(i,s,o,l,r)};Jn(new Fn(Rg,e,"PUBLIC").setMultipleInstances(!0)),un(vE,_E,t),un(vE,_E,"esm2017")}/**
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
 */function eL(t=Gl(),e=Cm){const r=Ss(tt(t),Rg).getImmediate({identifier:e}),i=Sp("functions");return i&&tL(r,...i),r}function tL(t,e,n){$4(tt(t),e,n)}function yI(t,e,n){return j4(tt(t),e)}Z4();const nL={apiKey:"AIzaSyAto_nGW6s0pEdDZ2RmkXAjrU3x_oL3etA",authDomain:"pcshop-web-manager.firebaseapp.com",projectId:"pcshop-web-manager",storageBucket:"pcshop-web-manager.firebasestorage.app",messagingSenderId:"243721610856",appId:"1:243721610856:web:67c6a703252b6bc472bddd",measurementId:"G-ET66342BXG"},iu=rT(nL),Yh=$P(iu),ye=Bx(iu),wa=R4(iu),vI=eL(iu,"europe-west1");yI(vI,"getHardveraproPrice");yI(vI,"getVintedPrice");async function rL(){return await US()?kO(iu):null}const iL=["Processzor","Videókártya","Alaplap","Memória","Háttértár","Tápegység","Ház","Hűtő","Egyéb"],EE=["Készleten","Úton","Beépítve","Eladva"];function zu(t){return(t==null?void 0:t.status)==="Eladva"?"Eladva":(t==null?void 0:t.status)==="Beépítve"?"Beépítve":(t==null?void 0:t.status)==="Úton"||(t==null?void 0:t.arrived)===!1||(t==null?void 0:t.isArrived)===!1?"Úton":(t==null?void 0:t.status)||"Készleten"}function Ma(){return{uid:`slot-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,file:null}}function sL(t){if(!t||typeof t!="string")return null;try{const e=t.match(/\/o\/([^?]+)/);if(e!=null&&e[1])return decodeURIComponent(e[1]);const n=new URL(t);if(n.hostname==="storage.googleapis.com"){const r=n.pathname.replace(/^\/+/,"").split("/");if(r.length>=2)return r.shift(),decodeURIComponent(r.join("/"))}}catch{}return null}async function Fu(t,e=null){try{const n=e||sL(t);return n?(await mI(Ea(wa,n)),!0):!1}catch(n){return(n==null?void 0:n.code)==="storage/object-not-found"?!0:(console.error("Storage törlési hiba:",n==null?void 0:n.code,n==null?void 0:n.message,{fileUrl:t,explicitPath:e}),!1)}}async function wE(t,e){if(!t)return{url:null,name:null,storagePath:null};const n=t.name.replace(/[^a-zA-Z0-9._-]/g,"_"),r=`${e}/${Date.now()}_${n}`,i=Ea(wa,r);return await Xd(i,t),{url:await Yd(i),name:t.name,storagePath:r}}async function TE(t,e="part_photos"){const n=(t||[]).filter(r=>r==null?void 0:r.file);return n.length===0?[]:Promise.all(n.map(async(r,i)=>{const s=r.file,o=s.name.replace(/[^a-zA-Z0-9._-]/g,"_"),l=`${e}/${Date.now()}_${i}_${o}`,c=Ea(wa,l);await Xd(c,s);const d=await Yd(c);return{id:`${Date.now()}-${i}-${Math.random().toString(36).slice(2,7)}`,name:s.name,url:d,storagePath:l}}))}function Uu(t){const e=[],n=new Set;return Array.isArray(t==null?void 0:t.photos)&&t.photos.forEach((r,i)=>{const s=typeof r=="string"?r:r==null?void 0:r.url;!s||n.has(s)||(n.add(s),e.push({id:typeof r=="object"&&(r==null?void 0:r.id)||`ph-${i}-${n.size}`,name:typeof r=="object"&&(r==null?void 0:r.name)||`Kép ${i+1}`,url:s,storagePath:typeof r=="object"&&(r==null?void 0:r.storagePath)||null}))}),Array.isArray(t==null?void 0:t.photoUrls)&&t.photoUrls.forEach((r,i)=>{!r||n.has(r)||(n.add(r),e.push({id:`purl-${i}-${n.size}`,name:`Kép ${i+1}`,url:r,storagePath:null}))}),t!=null&&t.photoFileUrl&&!n.has(t.photoFileUrl)&&(n.add(t.photoFileUrl),e.push({id:"legacy-photo",name:t.photoFileName||"Termékkép",url:t.photoFileUrl,storagePath:t.photoStoragePath||null})),e}function SE({file:t}){const e=P.useMemo(()=>t?URL.createObjectURL(t):null,[t]);return P.useEffect(()=>()=>{e&&URL.revokeObjectURL(e)},[e]),e?u.createElement("img",{src:e,alt:(t==null?void 0:t.name)||"Előnézet",style:{height:64,width:84,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)",flexShrink:0}}):null}function oL({parts:t=[],userEmail:e}){const n=(e||"").toLowerCase(),[r,i]=P.useState([]),[s,o]=P.useState(!1),[l,c]=P.useState(""),d=P.useMemo(()=>{const M=new Set(iL);return(t||[]).forEach(se=>{se!=null&&se.category&&String(se.category).trim()&&M.add(String(se.category).trim())}),r.forEach(se=>{se&&se.trim()&&M.add(se.trim())}),Array.from(M)},[t,r]),[f,p]=P.useState(!1),[g,T]=P.useState(""),[N,D]=P.useState("Videókártya"),[z,k]=P.useState(""),[_,A]=P.useState(""),[L,F]=P.useState(!1),[$,E]=P.useState(!1),[y,w]=P.useState(null),[S,C]=P.useState([Ma()]),[O,I]=P.useState(!1),[je,nt]=P.useState(""),[_e,de]=P.useState(null),[H,ne]=P.useState(""),[ce,ve]=P.useState("Videókártya"),[le,be]=P.useState(""),[Le,gt]=P.useState(""),[Ie,we]=P.useState("Készleten"),[wn,Zn]=P.useState(!1),[Ge,Pt]=P.useState(null),[kt,Qt]=P.useState(!1),[dt,Xt]=P.useState([]),[zt,jt]=P.useState([]),[Yt,Jt]=P.useState(""),[rt,Ee]=P.useState(!1),[St,Rt]=P.useState("active"),[ht,U]=P.useState("all"),[X,te]=P.useState(""),[pe,Ce]=P.useState(null),[R,J]=P.useState(!1),[ke,me]=P.useState(null),[it,yt]=P.useState(""),[sn,ot]=P.useState(""),[cn,$n]=P.useState(!1),[Re,dn]=P.useState(null),[Tn,pr]=P.useState(!1),[Zt,er]=P.useState(null),[gr,jr]=P.useState(null),x=P.useMemo(()=>(t||[]).filter(M=>zu(M)==="Úton").length,[t]),G=P.useMemo(()=>{const M=X.trim().toLowerCase();return(t||[]).filter(se=>{const Ne=zu(se);return St==="active"?Ne==="Készleten":St==="all"?!0:Ne===St}).filter(se=>ht==="all"?!0:(se.category||"")===ht).filter(se=>M?(se.name||"").toLowerCase().includes(M)||(se.category||"").toLowerCase().includes(M)||(se.serialNumber||"").toLowerCase().includes(M):!0)},[t,St,ht,X]);function q(M=null){const se=l.trim();se&&(i(Ne=>Ne.includes(se)?Ne:[...Ne,se]),M?M(se):D(se),c(""),o(!1))}function ie(){T(""),D(d[0]||"Videókártya"),k(""),A(""),F(!1),E(!1),w(null),C([Ma()]),nt("")}function re(){C(M=>[...M,Ma()])}function he(M,se){C(Ne=>Ne.map(at=>at.uid===M?{...at,file:se||null}:at))}function qe(M){C(se=>{const Ne=se.filter(at=>at.uid!==M);return Ne.length>0?Ne:[Ma()]})}async function xe(M){var Ne,at;M.preventDefault(),nt("");const se=Number(_);if(!g.trim()||_.trim()===""||Number.isNaN(se)||se<0){nt("Adj meg alkatrésznevet és érvényes beszerzési árat (0 Ft is lehet).");return}I(!0);try{let vt=null,en=null,nr=null;if(y){const Z=await wE(y,"invoices");vt=Z.url,en=Z.name,nr=Z.storagePath}const rr=await TE(S,"part_photos"),b=rr.map(Z=>Z.url),K=L?"Úton":"Készleten";await Fr(Wt(ye,"parts"),{name:g.trim(),category:N.trim()||"Egyéb",serialNumber:z.trim()||(L?"Úton":"-"),purchasePrice:se,status:K,arrived:!L,isArrived:!L,buildId:null,soldPrice:null,soldAt:null,paidWithOwnCard:!!$,paidByEmail:$?n:null,invoiceFileUrl:vt,invoiceFileName:en,invoiceStoragePath:nr,photos:rr,photoUrls:b,photoFileUrl:b[0]||null,photoFileName:((Ne=rr[0])==null?void 0:Ne.name)||null,photoStoragePath:((at=rr[0])==null?void 0:at.storagePath)||null,createdByEmail:n,createdAt:Date.now()}),ie(),p(!1)}catch(vt){console.error("Alkatrész mentési hiba:",vt),nt(`Hiba mentés közben: ${(vt==null?void 0:vt.message)||"Ismeretlen hiba"}`)}finally{I(!1)}}function Qe(M){de(M),ne(M.name||""),ve(M.category||d[0]||"Egyéb"),be(M.serialNumber&&M.serialNumber!=="-"&&M.serialNumber!=="Úton"?M.serialNumber:""),gt(M.purchasePrice!==void 0&&M.purchasePrice!==null?String(M.purchasePrice):"0"),we(zu(M)),Zn(!!M.paidWithOwnCard),Pt(null),Qt(!1),Xt(Uu(M)),jt([]),Jt("")}function hn(){jt(M=>[...M,Ma()])}function yr(M,se){jt(Ne=>Ne.map(at=>at.uid===M?{...at,file:se||null}:at))}function Hr(M){jt(se=>se.filter(Ne=>Ne.uid!==M))}async function tr(M){var Ne,at;if(M.preventDefault(),!_e)return;Jt("");const se=Number(Le);if(!H.trim()||Le.trim()===""||Number.isNaN(se)||se<0){Jt("Adj meg érvényes nevet és beszerzési árat (0 Ft is lehet).");return}Ee(!0);try{const vt=Uu(_e),en=new Set(dt.map(Oe=>Oe.id)),nr=vt.filter(Oe=>!en.has(Oe.id)),rr=!!_e.invoiceFileUrl&&(kt||!!Ge);let b=kt?null:_e.invoiceFileUrl||null,K=kt?null:_e.invoiceFileName||null,Z=kt?null:_e.invoiceStoragePath||null;if(Ge){const Oe=await wE(Ge,"invoices");b=Oe.url,K=Oe.name,Z=Oe.storagePath}const De=await TE(zt,"part_photos"),He=new Set,Y=[...dt,...De].filter(Oe=>!(Oe!=null&&Oe.url)||He.has(Oe.url)?!1:(He.add(Oe.url),!0)),Je=Y.map(Oe=>Oe.url),lt=EE.includes(Ie)?Ie:"Készleten",fe=lt!=="Úton";await Ot($e(ye,"parts",_e.id),{name:H.trim(),category:ce.trim()||"Egyéb",serialNumber:le.trim()||(lt==="Úton"?"Úton":"-"),purchasePrice:se,status:lt,arrived:fe,isArrived:fe,...fe&&_e.arrived===!1?{arrivedAt:Date.now()}:{},...lt==="Készleten"?{buildId:null,soldAt:null,soldPrice:null}:{},paidWithOwnCard:!!wn,paidByEmail:wn?_e.paidByEmail||n:null,invoiceFileUrl:b,invoiceFileName:K,invoiceStoragePath:Z,photos:Y,photoUrls:Je,photoFileUrl:Je[0]||null,photoFileName:((Ne=Y[0])==null?void 0:Ne.name)||null,photoStoragePath:((at=Y[0])==null?void 0:at.storagePath)||null,updatedAt:Date.now()}),await Promise.all([...nr.map(Oe=>Fu(Oe.url,Oe.storagePath)),...rr?[Fu(_e.invoiceFileUrl,_e.invoiceStoragePath)]:[]]),de(null),Pt(null),jt([])}catch(vt){console.error("Alkatrész szerkesztési hiba:",vt),Jt(`Hiba mentés közben: ${(vt==null?void 0:vt.message)||"Ismeretlen hiba"}`)}finally{Ee(!1)}}async function Nr(){if(!pe)return;const M=pe;Ce(null),J(!0);try{const se=M.serialNumber==="Úton"?"-":M.serialNumber||"-";await Ot($e(ye,"parts",M.id),{status:"Készleten",serialNumber:se,arrived:!0,isArrived:!0,arrivedAt:Date.now()})}finally{J(!1)}}function vr(M){me(M),yt(String(M.soldPrice??M.purchasePrice??0)),ot("")}async function _r(M){if(M.preventDefault(),!ke)return;ot("");const se=Number(it);if(it.trim()===""||Number.isNaN(se)||se<0){ot("Adj meg érvényes eladási árat (0 Ft is lehet).");return}$n(!0);try{await Ot($e(ye,"parts",ke.id),{status:"Eladva",soldPrice:se,soldAt:Date.now()}),me(null),yt("")}finally{$n(!1)}}async function fo(){if(!Re)return;const M=Re;dn(null),pr(!0);try{await Ot($e(ye,"parts",M.id),{status:"Készleten",arrived:!0,isArrived:!0,soldPrice:null,soldAt:null,buildId:null})}finally{pr(!1)}}async function mo(){if(!Zt)return;const M=Zt;er(null),jr(M.id);try{const se=Uu(M);await Promise.all([...se.map(Ne=>Fu(Ne.url,Ne.storagePath)),...M.invoiceFileUrl?[Fu(M.invoiceFileUrl,M.invoiceStoragePath)]:[]]),await vs($e(ye,"parts",M.id))}finally{jr(null)}}const ai=Number((ke==null?void 0:ke.purchasePrice)||0),Di=Number(it),li=Number.isNaN(Di)?null:Di-ai,Wr=Ge?Ge.name:!kt&&(_e!=null&&_e.invoiceFileUrl)?_e.invoiceFileName||"Feltöltött számla":null;return u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:14}},u.createElement("h2",{style:{margin:0}},"Készletkövető"),u.createElement("button",{className:"btn btn-green",onClick:()=>{f&&ie(),p(M=>!M)}},f?u.createElement(Ze,{size:16}):u.createElement(xn,{size:16}),f?"Bezárás":"Új alkatrész")),f&&u.createElement("form",{className:"card",onSubmit:xe,style:{marginBottom:16}},u.createElement("h3",{style:{marginTop:0}},"Új alkatrész felvétele a készletbe"),u.createElement("div",{className:"grid-2"},u.createElement("input",{placeholder:"Alkatrész neve (pl. RTX 3060 8 GB)",value:g,onChange:M=>T(M.target.value),required:!0}),u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:4}},u.createElement("span",{className:"muted",style:{fontSize:12}},"Kategória"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"2px 7px",fontSize:11},onClick:()=>o(M=>!M)},u.createElement(DO,{size:12})," Új kategória")),u.createElement("select",{value:N,onChange:M=>D(M.target.value)},d.map(M=>u.createElement("option",{key:M,value:M},M))),s&&u.createElement("div",{className:"row",style:{marginTop:6,gap:6}},u.createElement("input",{placeholder:"Új kategória neve...",value:l,onChange:M=>c(M.target.value)}),u.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"6px 10px",fontSize:12},onClick:()=>q(D)},"Hozzáad"))),u.createElement("input",{placeholder:"Sorozatszám (SN, opcionális)",value:z,onChange:M=>k(M.target.value)}),u.createElement("input",{type:"number",min:"0",placeholder:"Beszerzési ár (Ft)",value:_,onChange:M=>A(M.target.value),required:!0})),u.createElement("div",{className:"grid-2",style:{marginTop:10,gap:10}},u.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Számla csatolása (opcionális — PDF vagy kép)"),u.createElement("input",{type:"file",accept:"application/pdf,image/*",onChange:M=>{var se;return w(((se=M.target.files)==null?void 0:se[0])||null)}}),y&&u.createElement("div",{className:"muted",style:{fontSize:11,marginTop:4}},"Kiválasztva: ",y.name)),u.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},u.createElement($S,{size:13})," Termékképek (galériából vagy kamerával)"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"2px 8px",fontSize:11},onClick:re},u.createElement(xn,{size:12})," További kép")),S.map((M,se)=>u.createElement("div",{key:M.uid,style:{display:"flex",alignItems:"center",gap:8,marginBottom:se<S.length-1?8:0}},u.createElement(SE,{file:M.file}),u.createElement("input",{type:"file",accept:"image/*",onChange:Ne=>{var at;return he(M.uid,((at=Ne.target.files)==null?void 0:at[0])||null)}}),S.length>1&&u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"5px 7px"},onClick:()=>qe(M.uid),title:"Mező törlése"},u.createElement(Ze,{size:12})))))),u.createElement("div",{className:"row",style:{marginTop:10,gap:16}},u.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6}},u.createElement("input",{type:"checkbox",style:{width:"auto"},checked:L,onChange:M=>F(M.target.checked)}),u.createElement("span",null,"Még nem érkezett meg (Úton)")),u.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6}},u.createElement("input",{type:"checkbox",style:{width:"auto"},checked:$,onChange:M=>E(M.target.checked)}),u.createElement("span",null,"Saját kártyával fizetve (",n,")"))),je&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},je),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:O},O?"Mentés...":"Felvétel a készletbe"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{ie(),p(!1)}},"Mégse"))),u.createElement("div",{className:"row",style:{marginBottom:14,flexWrap:"wrap",gap:10}},u.createElement("div",{className:"row",style:{flexWrap:"wrap"}},u.createElement("button",{className:`btn ${St==="active"?"":"btn-ghost"}`,onClick:()=>Rt("active")},"Aktív készlet"),u.createElement("button",{className:`btn ${St==="Úton"?"":"btn-ghost"}`,onClick:()=>Rt("Úton")},"Úton (",x,")"),["Készleten","Beépítve","Eladva"].map(M=>u.createElement("button",{key:M,className:`btn ${St===M?"":"btn-ghost"}`,onClick:()=>Rt(M)},M)),u.createElement("button",{className:`btn ${St==="all"?"":"btn-ghost"}`,onClick:()=>Rt("all")},"Összes")),u.createElement("select",{value:ht,onChange:M=>U(M.target.value),style:{maxWidth:210}},u.createElement("option",{value:"all"},"Minden kategória"),d.map(M=>u.createElement("option",{key:M,value:M},M))),u.createElement("div",{style:{flex:1,minWidth:200}},u.createElement("input",{placeholder:"Keresés név, kategória vagy SN alapján...",value:X,onChange:M=>te(M.target.value)}))),G.length===0?u.createElement("div",{className:"card"},u.createElement("div",{className:"muted"},"Nincs a szűrésnek megfelelő alkatrész.")):u.createElement("div",{className:"grid-2"},G.map(M=>{var nr,rr;const se=zu(M),Ne=se==="Eladva",at=se==="Úton",vt=(rr=(nr=M.topMarketOffers)==null?void 0:nr[0])==null?void 0:rr.price,en=Uu(M);return u.createElement("div",{className:"card",key:M.id,style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:10,borderRadius:12}},u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:8}},u.createElement("strong",{style:{fontSize:15}},M.name),u.createElement("div",{className:"row"},M.category&&u.createElement("span",{className:"badge badge-indigo"},M.category),u.createElement("span",{className:`badge ${Ne?"badge-green":at?"badge-orange":se==="Beépítve"?"badge-purple":"badge-blue"}`},se))),en.length>0&&u.createElement("div",{style:{marginBottom:8,display:"grid",gridTemplateColumns:en.length===1?"1fr":"repeat(2, 1fr)",gap:6}},en.map(b=>u.createElement("a",{key:b.id,href:b.url,target:"_blank",rel:"noreferrer"},u.createElement("img",{src:b.url,alt:b.name||M.name,style:{width:"100%",height:en.length===1?150:95,objectFit:"cover",borderRadius:8,border:"1px solid var(--border)"}})))),u.createElement("div",{className:"muted",style:{fontSize:12}},"SN: ",u.createElement("strong",null,M.serialNumber||"-"),M.paidWithOwnCard?" • Saját kártyás tétel":""),u.createElement("div",{className:"row",style:{marginTop:8,fontSize:13}},u.createElement("span",null,"Beszerzés: ",u.createElement("strong",null,Number(M.purchasePrice||0).toLocaleString("hu-HU")," Ft")),Ne&&M.soldPrice!==null&&M.soldPrice!==void 0?u.createElement("span",{className:"green"},"Eladva: ",u.createElement("strong",null,Number(M.soldPrice).toLocaleString("hu-HU")," Ft")):vt?u.createElement("span",{className:"muted"},"Piaci ár: ",u.createElement("strong",null,Number(vt).toLocaleString("hu-HU")," Ft")):null),M.invoiceFileUrl&&u.createElement("div",{style:{marginTop:8}},u.createElement("a",{href:M.invoiceFileUrl,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},u.createElement(la,{size:13})," Számla: ",M.invoiceFileName||"Megnyitás"))),u.createElement("div",{className:"row",style:{paddingTop:6,borderTop:"1px solid rgba(255,255,255,0.06)"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>Qe(M)},u.createElement(Gd,{size:14})," Szerkesztés"),at&&u.createElement("button",{className:"btn btn-orange",disabled:R,onClick:()=>Ce(M)},u.createElement(rE,{size:14})," Megérkezett"),!Ne&&!at&&se!=="Beépítve"&&u.createElement("button",{className:"btn btn-green",onClick:()=>vr(M)},"Eladás"),Ne&&u.createElement("button",{className:"btn btn-ghost",disabled:Tn,onClick:()=>dn(M)},u.createElement(iE,{size:14})," Eladás visszavonása"),u.createElement("button",{className:"btn btn-red",disabled:gr===M.id,onClick:()=>er(M),title:"Törlés"},u.createElement(Mt,{size:14})," ",gr===M.id?"Törlés...":"Törlés")))})),pe&&u.createElement("div",{onClick:()=>!R&&Ce(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:M=>M.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Alkatrész érkeztetése"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>Ce(null),disabled:R},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Megérkezett ez a tétel: ",u.createElement("strong",null,pe.name),"?",u.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"Állapota ",u.createElement("strong",null,"Készleten")," státuszra vált, és beépíthetővé / eladhatóvá válik.")),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>Ce(null),disabled:R},"Mégse"),u.createElement("button",{type:"button",className:"btn btn-green",disabled:R,onClick:Nr},u.createElement(rE,{size:14})," ",R?"Mentés...":"Megérkezett")))),_e&&u.createElement("div",{onClick:()=>!rt&&de(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3,overflowY:"auto"}},u.createElement("form",{className:"card",onClick:M=>M.stopPropagation(),onSubmit:tr,style:{width:"100%",maxWidth:540,margin:"auto",borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:12}},u.createElement("h3",{style:{margin:0}},"Alkatrész szerkesztése"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>de(null),disabled:rt},u.createElement(Ze,{size:16}))),u.createElement("div",{className:"grid-2"},u.createElement("input",{placeholder:"Alkatrész neve",value:H,onChange:M=>ne(M.target.value),required:!0}),u.createElement("select",{value:ce,onChange:M=>ve(M.target.value)},d.map(M=>u.createElement("option",{key:M,value:M},M))),u.createElement("input",{placeholder:"Sorozatszám (SN)",value:le,onChange:M=>be(M.target.value)}),u.createElement("input",{type:"number",min:"0",placeholder:"Beszerzési ár (Ft)",value:Le,onChange:M=>gt(M.target.value),required:!0}),u.createElement("select",{value:Ie,onChange:M=>we(M.target.value)},EE.map(M=>u.createElement("option",{key:M,value:M},M))),u.createElement("div",{style:{display:"flex",alignItems:"center"}},u.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6}},u.createElement("input",{type:"checkbox",style:{width:"auto"},checked:wn,onChange:M=>Zn(M.target.checked)}),u.createElement("span",{style:{fontSize:13}},"Saját kártyás")))),u.createElement("div",{style:{marginTop:12,padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},u.createElement(la,{size:13})," Számla (csere vagy törlés)"),Wr&&u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"3px 8px",fontSize:11},onClick:()=>{Pt(null),Qt(!0)}},u.createElement(Mt,{size:12})," Számla törlése")),u.createElement("input",{type:"file",accept:"application/pdf,image/*",onChange:M=>{var Ne;const se=((Ne=M.target.files)==null?void 0:Ne[0])||null;Pt(se),se&&Qt(!1)}}),Wr?u.createElement("div",{className:"muted",style:{fontSize:12,marginTop:4}},"Aktuális számla: ",u.createElement("strong",null,Wr)):u.createElement("div",{className:"muted",style:{fontSize:12,marginTop:4}},"Nincs csatolt számla.")),u.createElement("div",{style:{marginTop:10,padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:8}},u.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},u.createElement(OO,{size:13})," Termékképek (galériából vagy kamerával)"),u.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"4px 9px",fontSize:12},onClick:hn},u.createElement(xn,{size:13})," További kép feltöltése")),dt.length>0&&u.createElement("div",{style:{marginBottom:8,display:"flex",flexWrap:"wrap",gap:8}},dt.map(M=>u.createElement("div",{key:M.id,style:{position:"relative"}},u.createElement("img",{src:M.url,alt:M.name,style:{height:72,width:92,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)"}}),u.createElement("button",{type:"button",onClick:()=>Xt(se=>se.filter(Ne=>Ne.id!==M.id)),style:{position:"absolute",top:3,right:3,background:"rgba(0,0,0,0.75)",color:"#fff",border:"none",borderRadius:999,width:18,height:18,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0},title:"Kép törlése"},u.createElement(Ze,{size:11}))))),zt.map(M=>u.createElement("div",{key:M.uid,style:{display:"flex",alignItems:"center",gap:8,marginBottom:8}},u.createElement(SE,{file:M.file}),u.createElement("input",{type:"file",accept:"image/*",onChange:se=>{var Ne;return yr(M.uid,((Ne=se.target.files)==null?void 0:Ne[0])||null)}}),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"5px 7px"},onClick:()=>Hr(M.uid),title:"Képmező törlése"},u.createElement(Ze,{size:12}))))),Yt&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},Yt),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>de(null),disabled:rt},"Mégse"),u.createElement("button",{type:"submit",className:"btn btn-green",disabled:rt},u.createElement(bm,{size:15})," ",rt?"Mentés...":"Mentés")))),ke&&u.createElement("div",{onClick:()=>!cn&&me(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("form",{className:"card",onClick:M=>M.stopPropagation(),onSubmit:_r,style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Alkatrész eladásának rögzítése"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>me(null),disabled:cn},u.createElement(Ze,{size:16}))),u.createElement("div",{className:"muted",style:{marginBottom:12,fontSize:13}},u.createElement("strong",null,ke.name)," • Beszerzés:"," ",u.createElement("strong",null,ai.toLocaleString("hu-HU")," Ft")),u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladási ár (Ft)"),u.createElement("input",{type:"number",min:"0",value:it,onChange:M=>yt(M.target.value),autoFocus:!0,required:!0}),li!==null&&u.createElement("div",{className:"row",style:{marginTop:10,fontSize:13}},u.createElement("span",{className:"muted"},"Várható profit:"),u.createElement("strong",{className:li>=0?"green":"red"},li>=0?"+":"",li.toLocaleString("hu-HU")," Ft")),sn&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},sn),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>me(null),disabled:cn},"Mégse"),u.createElement("button",{type:"submit",className:"btn btn-green",disabled:cn},u.createElement(bm,{size:15})," ",cn?"Mentés...":"Eladás mentése")))),Re&&u.createElement("div",{onClick:()=>!Tn&&dn(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:M=>M.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Eladás visszavonása"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>dn(null),disabled:Tn},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Visszavonod az eladást: ",u.createElement("strong",null,Re.name),"?",u.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"Az alkatrész újra ",u.createElement("strong",null,"Készleten")," státuszba kerül, és kikerül az eladások közül.")),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>dn(null),disabled:Tn},"Mégse"),u.createElement("button",{type:"button",className:"btn btn-green",disabled:Tn,onClick:fo},u.createElement(iE,{size:14})," ",Tn?"Visszavonás...":"Visszavonás")))),Zt&&u.createElement("div",{onClick:()=>er(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:M=>M.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Alkatrész törlése"),u.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>er(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd a készletből: ",u.createElement("strong",null,Zt.name),"?"),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>er(null)},"Mégse"),u.createElement("button",{className:"btn btn-red",onClick:mo},u.createElement(Mt,{size:14})," Igen, törlöm")))))}const IE=[{key:"cpu",label:"Processzor",category:"Processzor",multi:!1},{key:"gpu",label:"Videókártya",category:"Videókártya",multi:!1},{key:"motherboard",label:"Alaplap",category:"Alaplap",multi:!1},{key:"ram",label:"Memória (RAM)",category:"Memória",multi:!0},{key:"storage",label:"Háttértár (SSD/HDD)",category:"Háttértár",multi:!0},{key:"psu",label:"Tápegység",category:"Tápegység",multi:!1},{key:"case",label:"Ház",category:"Ház",multi:!1},{key:"cooler",label:"Hűtő",category:"Hűtő",multi:!1}],Jh={cpu:"",gpu:"",motherboard:"",psu:"",case:"",cooler:""},kE={ram:[""],storage:[""]};function Ga(t){return!t||t==="-"||t==="Úton"||t==="Nincs"?null:t}function bE(t,e){const n=Ga(t.serialNumber),r=n?` • SN: ${n}`:"";if(e)return`${t.name}${r}`;const i=`${Number(t.purchasePrice||0).toLocaleString("hu-HU")} Ft`;return`${t.name} (${i}${r})`}function AE(){return{uid:`pc-slot-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,file:null}}function aL(t){if(!t||typeof t!="string")return null;try{const e=t.match(/\/o\/([^?]+)/);if(e!=null&&e[1])return decodeURIComponent(e[1]);const n=new URL(t);if(n.hostname==="storage.googleapis.com"){const r=n.pathname.replace(/^\/+/,"").split("/");if(r.length>=2)return r.shift(),decodeURIComponent(r.join("/"))}}catch{}return null}async function CE(t,e=null){try{const n=e||aL(t);return n?(await mI(Ea(wa,n)),!0):!1}catch(n){return(n==null?void 0:n.code)==="storage/object-not-found"?!0:(console.error("Storage törlési hiba:",n==null?void 0:n.code,n==null?void 0:n.message,{fileUrl:t,explicitPath:e}),!1)}}async function lL(t){const e=(t||[]).filter(n=>n==null?void 0:n.file);return e.length===0?[]:Promise.all(e.map(async(n,r)=>{const i=n.file,s=i.name.replace(/[^a-zA-Z0-9._-]/g,"_"),o=`build_photos/${Date.now()}_${r}_${s}`,l=Ea(wa,o);await Xd(l,i);const c=await Yd(l);return{id:`${Date.now()}-${r}-${Math.random().toString(36).slice(2,7)}`,name:i.name,url:c,storagePath:o}}))}function Bu(t){const e=[],n=new Set;return Array.isArray(t==null?void 0:t.photos)&&t.photos.forEach((r,i)=>{const s=typeof r=="string"?r:r==null?void 0:r.url;!s||n.has(s)||(n.add(s),e.push({id:typeof r=="object"&&(r==null?void 0:r.id)||`bph-${i}-${n.size}`,name:typeof r=="object"&&(r==null?void 0:r.name)||`PC kép ${i+1}`,url:s,storagePath:typeof r=="object"&&(r==null?void 0:r.storagePath)||null}))}),e}function uL(t,e=[]){const n=new Map((e||[]).map(c=>[c.id,c])),r=Array.isArray(t==null?void 0:t.partsSummary)?t.partsSummary:[],i=Array.isArray(t==null?void 0:t.partIds)?t.partIds:[],s=Array.from(new Set([...r.map(c=>c==null?void 0:c.id).filter(Boolean),...i])),o=[],l=new Set;return s.forEach((c,d)=>{const f=n.get(c),p=r.find(D=>(D==null?void 0:D.id)===c),g=(f==null?void 0:f.name)||(p==null?void 0:p.name)||`Alkatrész ${d+1}`;(Array.isArray(f==null?void 0:f.invoices)?f.invoices:[]).forEach((D,z)=>{D!=null&&D.url&&!l.has(D.url)&&(l.add(D.url),o.push({id:D.id||`${c}-inv-${z}`,label:D.label||g,url:D.url}))});const N=(f==null?void 0:f.invoiceFileUrl)||(p==null?void 0:p.invoiceFileUrl);N&&!l.has(N)&&(l.add(N),o.push({id:`${c}-single`,label:(f==null?void 0:f.invoiceFileName)||g,url:N}))}),o}function cL({file:t}){const e=P.useMemo(()=>t?URL.createObjectURL(t):null,[t]);return P.useEffect(()=>()=>{e&&URL.revokeObjectURL(e)},[e]),e?u.createElement("img",{src:e,alt:(t==null?void 0:t.name)||"PC előnézet",style:{height:68,width:92,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)",flexShrink:0}}):null}function dL({parts:t=[],builds:e=[]}){const[n,r]=P.useState(!1),[i,s]=P.useState(!1),[o,l]=P.useState(null),[c,d]=P.useState(""),[f,p]=P.useState(!1),[g,T]=P.useState(""),[N,D]=P.useState([]),[z,k]=P.useState([]),[_,A]=P.useState(!1),[L,F]=P.useState(null),[$,E]=P.useState(""),[y,w]=P.useState(null),[S,C]=P.useState(""),[O,I]=P.useState(""),[je,nt]=P.useState(!1),[_e,de]=P.useState(null),[H,ne]=P.useState(Jh),[ce,ve]=P.useState(kE),le=P.useMemo(()=>{const U=new Set((o==null?void 0:o.partIds)||[]);return(t||[]).filter(X=>U.has(X.id)||(X.status||"Készleten")==="Készleten"&&!X.buildId)},[t,o]),be=P.useMemo(()=>{const U=Object.values(H).filter(Boolean);return Object.values(ce).forEach(X=>{(X||[]).forEach(te=>{te&&U.push(te)})}),U},[H,ce]),Le=P.useMemo(()=>{const U=new Map(le.map(X=>[X.id,X]));return be.map(X=>U.get(X)).filter(Boolean)},[le,be]),gt=P.useMemo(()=>Le.reduce((U,X)=>U+Number(X.purchasePrice||0),0),[Le]);function Ie(){l(null),d(""),p(!1),T(""),D([]),k([]),E(""),ne(Jh),ve(kE)}function we(){Ie(),k([AE()]),s(!0)}function wn(U){const X=new Set(U.partIds||[]),te=(t||[]).filter(me=>X.has(me.id)),pe={...Jh},Ce={ram:[],storage:[]},R=new Set;IE.forEach(me=>{const it=te.filter(yt=>(yt.category||"").toLowerCase()===me.category.toLowerCase());me.multi?(it.forEach(yt=>{Ce[me.key].push(yt.id),R.add(yt.id)}),Ce[me.key].length===0&&Ce[me.key].push("")):it[0]&&(pe[me.key]=it[0].id,R.add(it[0].id))});const J=te.filter(me=>!R.has(me.id));if(J.length>0){const me=Ce.storage.filter(Boolean);Ce.storage=[...me,...J.map(it=>it.id)]}l(U),d(U.name||"");const ke=U.status==="Eladva";p(ke),T(ke&&U.soldPrice!==null&&U.soldPrice!==void 0?String(U.soldPrice):""),D(Bu(U)),k([]),ne(pe),ve(Ce),E(""),s(!0),window.scrollTo({top:0,behavior:"smooth"})}function Zn(){k(U=>[...U,AE()])}function Ge(U,X){k(te=>te.map(pe=>pe.uid===U?{...pe,file:X||null}:pe))}function Pt(U){k(X=>X.filter(te=>te.uid!==U))}function kt(U,X){ne(te=>({...te,[U]:X}))}function Qt(U,X,te){ve(pe=>{const Ce=[...pe[U]||[""]];return Ce[X]=te,{...pe,[U]:Ce}})}function dt(U){ve(X=>({...X,[U]:[...X[U]||[""],""]}))}function Xt(U,X){ve(te=>{const pe=(te[U]||[""]).filter((Ce,R)=>R!==X);return{...te,[U]:pe.length?pe:[""]}})}function zt(U,X){return le.filter(te=>(te.category||"").toLowerCase()===U.toLowerCase()?te.id===X?!0:!be.includes(te.id):!1)}async function jt(U){if(U.preventDefault(),E(""),!c.trim()){E("Add meg a gép nevét.");return}if(Le.length===0){E("Válassz ki legalább egy alkatrészt.");return}const X=f?Number(g):null;if(f&&(g.trim()===""||Number.isNaN(X)||X<0)){E("Add meg a gép eladási árát.");return}A(!0);try{const te=o?Bu(o):[],pe=new Set(N.map(Re=>Re.id)),Ce=te.filter(Re=>!pe.has(Re.id)),R=await lL(z),J=new Set,ke=[...N,...R].filter(Re=>!(Re!=null&&Re.url)||J.has(Re.url)?!1:(J.add(Re.url),!0)),me=Date.now(),it=f?"Eladva":"Összerakva",yt=Le.map(Re=>Re.id),sn={name:c.trim(),partIds:yt,partsSummary:Le.map(Re=>({id:Re.id,name:Re.name,category:Re.category||"",serialNumber:Re.serialNumber||"",purchasePrice:Number(Re.purchasePrice||0),invoiceFileUrl:Re.invoiceFileUrl||null})),photos:ke,totalCost:gt,status:it,soldPrice:f?X:null,soldAt:f?(o==null?void 0:o.soldAt)||me:null};let ot=o==null?void 0:o.id;o?await Ot($e(ye,"builds",o.id),sn):ot=(await Fr(Wt(ye,"builds"),{...sn,createdAt:me})).id,Ce.length>0&&await Promise.all(Ce.map(Re=>CE(Re.url,Re.storagePath)));const $n=(Array.isArray(o==null?void 0:o.partIds)?o.partIds:[]).filter(Re=>!yt.includes(Re));await Promise.all([...$n.map(Re=>Ot($e(ye,"parts",Re),{buildId:null,status:"Készleten",soldAt:null,soldPrice:null})),...Le.map(Re=>Ot($e(ye,"parts",Re.id),{buildId:ot,status:f?"Eladva":"Beépítve",...f?{soldAt:(o==null?void 0:o.soldAt)||me,soldPrice:X}:{soldAt:null,soldPrice:null}}))]),Ie(),s(!1)}catch(te){console.error("Gép mentési hiba:",te),E(`Hiba mentés közben: ${(te==null?void 0:te.message)||"Ismeretlen hiba"}`)}finally{A(!1)}}function Yt(U){w(U),C(String(U.soldPrice??U.totalCost??0)),I("")}async function Jt(U){if(U.preventDefault(),!y)return;I("");const X=Number(S);if(S.trim()===""||Number.isNaN(X)||X<0){I("Adj meg érvényes eladási árat (0 Ft is lehet).");return}nt(!0);try{const te=y.soldAt||Date.now();await Ot($e(ye,"builds",y.id),{status:"Eladva",soldPrice:X,soldAt:te}),Array.isArray(y.partIds)&&y.partIds.length>0&&await Promise.all(y.partIds.map(pe=>Ot($e(ye,"parts",pe),{status:"Eladva",soldAt:te}))),w(null),C("")}finally{nt(!1)}}async function rt(){if(!_e)return;const U=_e;de(null),F(U.id);try{const X=Bu(U);await Promise.all(X.map(J=>CE(J.url,J.storagePath)));const te=Array.isArray(U.partIds)?U.partIds:[],pe=Array.isArray(U.partsSummary)?U.partsSummary.map(J=>J==null?void 0:J.id).filter(Boolean):[],Ce=Array.isArray(U.parts)?U.parts.map(J=>typeof J=="string"?J:J==null?void 0:J.id).filter(Boolean):[],R=Array.from(new Set([...te,...pe,...Ce]));await Promise.all(R.map(J=>Ot($e(ye,"parts",J),{status:"Készleten",buildId:null,soldAt:null,soldPrice:null}))),await vs($e(ye,"builds",U.id)),(o==null?void 0:o.id)===U.id&&(Ie(),s(!1))}finally{F(null)}}const Ee=Number((y==null?void 0:y.totalCost)||0),St=Number(S),Rt=Number.isNaN(St)?null:St-Ee,ht=P.useMemo(()=>new Map((t||[]).map(U=>[U.id,U])),[t]);return u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:14}},u.createElement("h2",{style:{margin:0}},"Gépösszeállító"),u.createElement("div",{className:"row"},u.createElement("button",{type:"button",className:`btn ${n?"btn-orange":"btn-ghost"}`,onClick:()=>r(U=>!U),title:"Elrejti a beszerzési árakat és a profitot, az eladási ár látható marad"},n?u.createElement(WS,{size:16}):u.createElement(HS,{size:16}),n?"Demo mód: BE":"Demo mód"),u.createElement("button",{className:"btn btn-green",onClick:()=>{i?Ie():we()}},i?u.createElement(Ze,{size:16}):u.createElement(xn,{size:16}),i?"Bezárás":"Új gép készletből"))),i&&u.createElement("form",{className:"card",onSubmit:jt,style:{marginBottom:16}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},o?`Gép szerkesztése: ${o.name}`:"Új gép összeállítása alkatrészenként"),o&&u.createElement("span",{className:`badge ${o.status==="Eladva"?"badge-green":"badge-blue"}`},o.status||"Összerakva")),u.createElement("div",{style:{marginBottom:14}},u.createElement("input",{placeholder:"Gép neve (pl. Ryzen 5600 + RTX 3060)",value:c,onChange:U=>d(U.target.value),required:!0})),u.createElement("div",{className:"grid-2",style:{gap:12}},IE.map(U=>{if(!U.multi){const te=H[U.key]||"",pe=zt(U.category,te),Ce=te?ht.get(te):null,R=Ga(Ce==null?void 0:Ce.serialNumber);return u.createElement("div",{key:U.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("strong",null,U.label),u.createElement("span",{className:"muted",style:{fontSize:12}},pe.length," elérhető")),u.createElement("select",{value:te,onChange:J=>kt(U.key,J.target.value)},u.createElement("option",{value:""},"-- Nincs kiválasztva --"),pe.map(J=>u.createElement("option",{key:J.id,value:J.id},bE(J,n)))),R&&u.createElement("div",{className:"muted",style:{fontSize:11,marginTop:4}},"SN: ",u.createElement("strong",null,R)))}const X=ce[U.key]||[""];return u.createElement("div",{key:U.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("strong",null,U.label),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"3px 8px",fontSize:12},onClick:()=>dt(U.key)},u.createElement(xn,{size:12})," Modul / meghajtó")),X.map((te,pe)=>{const Ce=zt(U.category,te),R=te?ht.get(te):null,J=Ga(R==null?void 0:R.serialNumber);return u.createElement("div",{key:`${U.key}-${pe}`,style:{marginBottom:8}},u.createElement("div",{className:"row",style:{gap:6}},u.createElement("select",{value:te,onChange:ke=>Qt(U.key,pe,ke.target.value)},u.createElement("option",{value:""},"-- Válassz ",U.label.toLowerCase()," --"),Ce.map(ke=>u.createElement("option",{key:ke.id,value:ke.id},bE(ke,n)))),X.length>1&&u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"6px 8px"},onClick:()=>Xt(U.key,pe),title:"Slot törlése"},u.createElement(Mt,{size:13}))),J&&u.createElement("div",{className:"muted",style:{fontSize:11,marginTop:3}},"SN: ",u.createElement("strong",null,J)))}))})),u.createElement("div",{style:{marginTop:14,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:8}},u.createElement("span",{className:"muted",style:{fontSize:12,display:"inline-flex",alignItems:"center",gap:5}},u.createElement($S,{size:14})," Képek az elkészült PC-ről (galériából vagy kamerával)"),u.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"4px 9px",fontSize:12},onClick:Zn},u.createElement(xn,{size:13})," További kép feltöltése")),N.length>0&&u.createElement("div",{style:{marginBottom:8,display:"flex",flexWrap:"wrap",gap:8}},N.map(U=>u.createElement("div",{key:U.id,style:{position:"relative"}},u.createElement("img",{src:U.url,alt:U.name,style:{height:76,width:104,borderRadius:6,objectFit:"cover",border:"1px solid var(--border)"}}),u.createElement("button",{type:"button",onClick:()=>D(X=>X.filter(te=>te.id!==U.id)),style:{position:"absolute",top:3,right:3,background:"rgba(0,0,0,0.75)",color:"#fff",border:"none",borderRadius:999,width:18,height:18,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0},title:"Kép törlése"},u.createElement(Ze,{size:11}))))),z.map(U=>u.createElement("div",{key:U.uid,style:{display:"flex",alignItems:"center",gap:8,marginBottom:8}},u.createElement(cL,{file:U.file}),u.createElement("input",{type:"file",accept:"image/*",onChange:X=>{var te;return Ge(U.uid,((te=X.target.files)==null?void 0:te[0])||null)}}),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"5px 7px"},onClick:()=>Pt(U.uid),title:"Képmező törlése"},u.createElement(Ze,{size:12}))))),u.createElement("div",{style:{marginTop:14,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.03)"}},!n&&u.createElement("div",{className:"row"},u.createElement("strong",null,"Bekerülési ár:"),u.createElement("strong",{style:{fontSize:16,color:"#60a5fa"}},gt.toLocaleString("hu-HU")," Ft")),Le.length>0&&u.createElement("div",{className:"muted",style:{marginTop:n?0:6,fontSize:12}},"Kiválasztva:"," ",Le.map(U=>{const X=Ga(U.serialNumber),te=X?` [SN: ${X}]`:"",pe=n?"":` (${Number(U.purchasePrice||0).toLocaleString("hu-HU")} Ft)`;return`${U.name}${te}${pe}`}).join(" • ")),u.createElement("div",{className:"row",style:{marginTop:10}},u.createElement("label",null,u.createElement("input",{type:"checkbox",style:{width:"auto"},checked:f,onChange:U=>p(U.target.checked)})," ","Gép eladva egyben"),f&&u.createElement("input",{type:"number",min:"0",placeholder:"Eladási ár (Ft)",value:g,onChange:U=>T(U.target.value),style:{maxWidth:220},required:!0}))),$&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},$),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:_},_?"Mentés...":o?"Módosítások mentése":"Mentés"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{Ie(),s(!1)}},"Mégse"))),u.createElement("div",{className:"grid-2"},(e||[]).map(U=>{const X=Array.isArray(U.partsSummary)?U.partsSummary:[],te=Number(U.totalCost||0),pe=U.soldPrice!==null&&U.soldPrice!==void 0?Number(U.soldPrice):null,Ce=U.status==="Eladva",R=Ce&&pe!==null?pe-te:null,J=Bu(U),ke=uL(U,t);return u.createElement("div",{className:"card",key:U.id,style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:12,borderRadius:12}},u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("div",{className:"row",style:{gap:8}},u.createElement(td,{size:18,color:"#60a5fa"}),u.createElement("strong",{style:{fontSize:16}},U.name)),u.createElement("span",{className:`badge ${Ce?"badge-green":"badge-blue"}`},U.status||"Összerakva")),J.length>0&&u.createElement("div",{style:{marginBottom:10,display:"grid",gridTemplateColumns:J.length===1?"1fr":"repeat(2, 1fr)",gap:6}},J.map(me=>u.createElement("a",{key:me.id,href:me.url,target:"_blank",rel:"noreferrer"},u.createElement("img",{src:me.url,alt:me.name||U.name,style:{width:"100%",height:J.length===1?160:100,objectFit:"cover",borderRadius:8,border:"1px solid var(--border)"}})))),!n&&u.createElement("div",{style:{display:"grid",gridTemplateColumns:Ce&&R!==null?"repeat(3, 1fr)":"repeat(2, 1fr)",gap:8,padding:10,borderRadius:8,background:"rgba(255, 255, 255, 0.03)",border:"1px solid var(--border)",marginBottom:12}},u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:11}},"Bekerülés"),u.createElement("strong",{style:{fontSize:13}},te.toLocaleString("hu-HU")," Ft")),Ce&&pe!==null?u.createElement(u.Fragment,null,u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:11}},"Eladva"),u.createElement("strong",{style:{fontSize:13,color:"#60a5fa"}},pe.toLocaleString("hu-HU")," Ft")),u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:11}},"Profit"),u.createElement("strong",{style:{fontSize:13},className:R>=0?"green":"red"},R>=0?"+":"",R.toLocaleString("hu-HU")," Ft"))):u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:11}},"Állapot"),u.createElement("strong",{style:{fontSize:13}},"Eladásra vár"))),n&&Ce&&pe!==null&&u.createElement("div",{className:"row",style:{padding:"8px 10px",borderRadius:8,background:"rgba(255, 255, 255, 0.03)",border:"1px solid var(--border)",marginBottom:12,fontSize:13}},u.createElement("span",{className:"muted"},"Eladási ár:"),u.createElement("strong",{style:{color:"#60a5fa"}},pe.toLocaleString("hu-HU")," Ft")),X.length>0&&u.createElement("div",{style:{display:"flex",flexDirection:"column"}},X.map((me,it)=>{var ot;const yt=(ot=ht.get(me.id))==null?void 0:ot.serialNumber,sn=Ga(yt||me.serialNumber);return u.createElement("div",{key:`${me.id||it}-${it}`,className:"row",style:{padding:"6px 0",borderBottom:it<X.length-1?"1px solid rgba(255,255,255,0.06)":"none",gap:8}},u.createElement("div",{style:{minWidth:0}},u.createElement("div",{className:"row",style:{gap:8,justifyContent:"flex-start"}},me.category&&u.createElement("span",{className:"badge badge-indigo",style:{fontSize:11,padding:"2px 7px",flexShrink:0}},me.category),u.createElement("span",{style:{fontSize:13,overflow:"hidden",textOverflow:"ellipsis"}},me.name)),sn&&u.createElement("div",{className:"muted",style:{fontSize:11,marginTop:2}},"SN: ",u.createElement("strong",null,sn))),!n&&u.createElement("span",{className:"muted",style:{fontSize:13,whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"}},Number(me.purchasePrice||0).toLocaleString("hu-HU")," Ft"))})),ke.length>0&&u.createElement("div",{style:{marginTop:10,paddingTop:8,borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",flexDirection:"column",gap:4}},ke.map(me=>u.createElement("a",{key:me.id,href:me.url,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:5}},u.createElement(la,{size:13})," Számla: ",me.label)))),u.createElement("div",{className:"row",style:{paddingTop:6,borderTop:"1px solid rgba(255,255,255,0.06)"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>wn(U)},u.createElement(Gd,{size:14})," Szerkesztés"),!Ce&&u.createElement("button",{className:"btn btn-green",onClick:()=>Yt(U)},"Eladás rögzítése"),u.createElement("button",{className:"btn btn-red",disabled:L===U.id,onClick:()=>de(U),title:"Gép törlése"},u.createElement(Mt,{size:14})," ",L===U.id?"Törlés...":"Törlés")))})),y&&u.createElement("div",{onClick:()=>!je&&w(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("form",{className:"card",onClick:U=>U.stopPropagation(),onSubmit:Jt,style:{width:"100%",maxWidth:420,margin:0,borderRadius:12,boxShadow:"0 20px 50px rgba(0, 0, 0, 0.6)"}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Gép eladásának rögzítése"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>w(null),disabled:je},u.createElement(Ze,{size:16}))),u.createElement("div",{className:"muted",style:{marginBottom:12,fontSize:13}},"Gép: ",u.createElement("strong",null,y.name),!n&&u.createElement(u.Fragment,null," ","• Bekerülés: ",u.createElement("strong",null,Ee.toLocaleString("hu-HU")," Ft"))),u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladási ár (Ft)"),u.createElement("input",{type:"number",min:"0",value:S,onChange:U=>C(U.target.value),autoFocus:!0,required:!0}),!n&&Rt!==null&&u.createElement("div",{className:"row",style:{marginTop:10,fontSize:13}},u.createElement("span",{className:"muted"},"Várható profit:"),u.createElement("strong",{className:Rt>=0?"green":"red"},Rt>=0?"+":"",Rt.toLocaleString("hu-HU")," Ft")),O&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},O),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>w(null),disabled:je},"Mégse"),u.createElement("button",{type:"submit",className:"btn btn-green",disabled:je},u.createElement(bm,{size:15})," ",je?"Mentés...":"Eladás rögzítése")))),_e&&u.createElement("div",{onClick:()=>de(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:U=>U.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12,boxShadow:"0 20px 50px rgba(0, 0, 0, 0.6)"}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Gép törlése"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>de(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd ezt a gépet: ",u.createElement("strong",null,_e.name),"?",u.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"A beépített alkatrészei visszakerülnek a készletbe, a gép képei pedig törlődnek.")),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>de(null)},"Mégse"),u.createElement("button",{type:"button",className:"btn btn-red",onClick:rt},u.createElement(Mt,{size:14})," Igen, törlöm")))))}const hL=["fabianbal500@gmail.com","beastmaster0626@gmail.com"],NE=10,PE=10;function RE(t){if(!t)return!1;const e=new Date(Number(t)),n=new Date;return e.getFullYear()===n.getFullYear()&&e.getMonth()===n.getMonth()}function fL(t,e){const n=new Map((e||[]).map(o=>[o.id,o])),r=Array.isArray(t.partIds)?t.partIds:Array.isArray(t.parts)?t.parts.map(o=>typeof o=="string"?o:o==null?void 0:o.id).filter(Boolean):[],i=[],s=new Set;return r.forEach(o=>{const l=n.get(o);l!=null&&l.invoiceFileUrl&&!s.has(l.invoiceFileUrl)&&(s.add(l.invoiceFileUrl),i.push({id:l.id,label:l.category?`${l.name} (${l.category})`:l.name,url:l.invoiceFileUrl}))}),i}function mL({parts:t=[],builds:e=[],cardExpenses:n=[],manualSales:r=[],warrantyComplaints:i=[],userEmail:s}){const o=(s||"").toLowerCase(),[l,c]=P.useState(!1),[d,f]=P.useState(""),[p,g]=P.useState(""),[T,N]=P.useState(""),[D,z]=P.useState(!1),[k,_]=P.useState(""),[A,L]=P.useState(!1),[F,$]=P.useState(""),[E,y]=P.useState(""),[w,S]=P.useState("0"),[C,O]=P.useState(""),[I,je]=P.useState(!1),[nt,_e]=P.useState(""),[de,H]=P.useState(!1),[ne,ce]=P.useState({}),[ve,le]=P.useState(null),[be,Le]=P.useState(null),Ie=(t||[]).filter(R=>R.status!=="Eladva").reduce((R,J)=>R+Number(J.purchasePrice||0),0),we=Math.round(Ie*1.225),wn=(t||[]).filter(R=>R.paidWithOwnCard).map(R=>({id:R.id,kind:"part",name:R.name,amount:R.purchasePrice||0,note:`Készlet • SN: ${R.serialNumber||"-"}`,ownerEmail:(R.paidByEmail||o).toLowerCase(),createdAt:R.createdAt||0})),Ge=[...(n||[]).filter(R=>!R.settled).map(R=>({id:R.id,kind:"manual",name:R.name,amount:R.amount||0,note:R.note||"Korábbi / külső tétel",ownerEmail:(R.createdByEmail||"").toLowerCase(),createdAt:R.createdAt||0})),...wn].sort((R,J)=>J.createdAt-R.createdAt),Pt=Array.from(new Set([...hL.map(R=>R.toLowerCase()),...Ge.map(R=>R.ownerEmail).filter(Boolean)])),kt=(t||[]).filter(R=>R.status==="Eladva"&&!R.buildId),dt=[...(e||[]).filter(R=>R.status==="Eladva").map(R=>({id:`build-${R.id}`,rawId:R.id,source:"build",partIds:Array.isArray(R.partIds)?R.partIds:[],title:`[Gép] ${R.name}`,cost:Number(R.totalCost||0),price:Number(R.soldPrice||0),profit:Number(R.soldPrice||0)-Number(R.totalCost||0),soldAt:R.soldAt||0,note:"",invoices:fL(R,t)})),...kt.map(R=>({id:`part-${R.id}`,rawId:R.id,source:"part",title:R.name,cost:Number(R.purchasePrice||0),price:Number(R.soldPrice||0),profit:Number(R.soldPrice||0)-Number(R.purchasePrice||0),soldAt:R.soldAt||0,note:"",invoices:R.invoiceFileUrl?[{id:R.id,label:R.name,url:R.invoiceFileUrl}]:[]})),...(r||[]).map(R=>({id:`spontaneous-${R.id}`,rawId:R.id,source:"spontaneous",title:`[Spontán] ${R.title}`,cost:Number(R.cost||0),price:Number(R.price||0),profit:Number(R.price||0)-Number(R.cost||0),soldAt:R.soldAt||R.createdAt||0,note:R.note||"",invoices:[]}))].sort((R,J)=>J.soldAt-R.soldAt),Xt=(i||[]).filter(R=>RE(R.createdAt)).reduce((R,J)=>R+Number(J.cost||0),0),zt=(i||[]).reduce((R,J)=>R+Number(J.cost||0),0),jt=dt.filter(R=>RE(R.soldAt)),Yt=jt.reduce((R,J)=>R+Number(J.price||0),0),rt=jt.reduce((R,J)=>R+Number(J.profit||0),0)-Xt,St=dt.reduce((R,J)=>R+Number(J.profit||0),0)-zt,Rt=dt.length>NE,ht=de?dt:dt.slice(0,NE);function U(R){ce(J=>({...J,[R]:!J[R]}))}async function X(R){R.preventDefault(),_("");const J=Number(p);if(!d.trim()||p.trim()===""||Number.isNaN(J)||J<0){_("Adj meg érvényes tételnevet és összeget (0 Ft is lehet).");return}z(!0);try{await Fr(Wt(ye,"card_expenses"),{name:d.trim(),amount:J,note:T.trim(),createdByEmail:o,settled:!1,createdAt:Date.now()}),f(""),g(""),N(""),c(!1)}catch(ke){_(`Hiba mentés közben: ${(ke==null?void 0:ke.message)||"Ismeretlen hiba"}`)}finally{z(!1)}}async function te(R){R.ownerEmail===o&&(R.kind==="part"?await Ot($e(ye,"parts",R.id),{paidWithOwnCard:!1}):await Ot($e(ye,"card_expenses",R.id),{settled:!0,settledAt:Date.now()}))}async function pe(R){R.preventDefault(),_e("");const J=Number(E),ke=w.trim()===""?0:Number(w);if(!F.trim()||E.trim()===""||Number.isNaN(J)||J<0){_e("Adj meg megnevezést és érvényes eladási árat (0 Ft is lehet).");return}if(Number.isNaN(ke)||ke<0){_e("A költség/beszerzés nem lehet negatív.");return}je(!0);try{const me=Date.now();await Fr(Wt(ye,"sales_log"),{title:F.trim(),price:J,cost:ke,note:C.trim(),createdByEmail:o,soldAt:me,createdAt:me}),$(""),y(""),S("0"),O(""),L(!1)}catch(me){_e(`Hiba mentés közben: ${(me==null?void 0:me.message)||"Ismeretlen hiba"}`)}finally{je(!1)}}async function Ce(){if(!be)return;const R=be;Le(null),le(R.id);try{R.source==="spontaneous"?await vs($e(ye,"sales_log",R.rawId)):R.source==="part"?await Ot($e(ye,"parts",R.rawId),{status:"Készleten",soldPrice:null,soldAt:null,buildId:null}):R.source==="build"&&(await Ot($e(ye,"builds",R.rawId),{status:"Összerakva",soldPrice:null,soldAt:null}),Array.isArray(R.partIds)&&R.partIds.length>0&&await Promise.all(R.partIds.map(J=>Ot($e(ye,"parts",J),{status:"Beépítve",soldAt:null}).catch(()=>null))))}finally{le(null)}}return u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:14}},u.createElement("h2",{style:{margin:0}},"Pénzügy & Profit"),u.createElement("div",{className:"row"},u.createElement("button",{className:"btn btn-green",onClick:()=>{_e(""),L(R=>!R)}},A?u.createElement(Ze,{size:15}):u.createElement(xn,{size:15}),A?"Bezárás":"Spontán eladás"),u.createElement("button",{className:"btn btn-purple",onClick:()=>{_(""),c(R=>!R)}},l?u.createElement(Ze,{size:15}):u.createElement(xn,{size:15}),l?"Bezárás":"Saját kártyás tétel"))),A&&u.createElement("form",{className:"card",onSubmit:pe,style:{marginBottom:16}},u.createElement("h3",{style:{marginTop:0}},"Új spontán eladás rögzítése"),u.createElement("div",{className:"muted",style:{marginBottom:10}},"Gyors, nem készletes vagy eseti eladások (pl. kábel, hűtő, apróság) felvétele az eladási naplóba."),u.createElement("div",{className:"grid-2"},u.createElement("input",{placeholder:"Megnevezés (pl. DisplayPort kábel / 12cm venti)",value:F,onChange:R=>$(R.target.value),required:!0}),u.createElement("input",{type:"number",min:"0",placeholder:"Eladási ár / bevétel (Ft)",value:E,onChange:R=>y(R.target.value),required:!0}),u.createElement("input",{type:"number",min:"0",placeholder:"Beszerzés / költség (Ft, alapból 0)",value:w,onChange:R=>S(R.target.value)}),u.createElement("input",{placeholder:"Megjegyzés (opcionális)",value:C,onChange:R=>O(R.target.value)})),nt&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},nt),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:I},I?"Mentés...":"Felvétel a naplóba"),u.createElement("button",{className:"btn btn-ghost",type:"button",onClick:()=>L(!1)},"Mégse"))),l&&u.createElement("form",{className:"card",onSubmit:X,style:{marginBottom:16}},u.createElement("h3",{style:{marginTop:0}},"Új saját kártyás tétel (",o,")"),u.createElement("div",{className:"muted",style:{marginBottom:10}},"Korábbi, már nem a készletben lévő alkatrészek vagy külső kártyás kötések rögzítéséhez."),u.createElement("div",{className:"grid-2"},u.createElement("input",{placeholder:"Alkatrész / tétel neve (pl. GTX 1660 Super)",value:d,onChange:R=>f(R.target.value),required:!0}),u.createElement("input",{type:"number",min:"0",placeholder:"Összeg (Ft) — 0 is lehet",value:p,onChange:R=>g(R.target.value),required:!0})),u.createElement("div",{style:{marginTop:10}},u.createElement("input",{placeholder:"Megjegyzés (opcionális, pl. már eladott gépben volt)",value:T,onChange:R=>N(R.target.value)})),k&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},k),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:D},D?"Mentés...":"Rögzítés a saját kártyámra"),u.createElement("button",{className:"btn btn-ghost",type:"button",onClick:()=>c(!1)},"Mégse"))),u.createElement("div",{className:"grid-2"},u.createElement("div",{className:"card"},u.createElement("h3",{style:{marginTop:0}},"Profit"),u.createElement("div",{className:"row"},u.createElement("span",null,"E havi árbevétel:"),u.createElement("strong",null,Yt.toLocaleString("hu-HU")," Ft")),u.createElement("div",{className:"row",style:{marginTop:6}},u.createElement("span",null,"E havi garanciaköltség:"),u.createElement("strong",{className:Xt>0?"red":"muted"},"-",Xt.toLocaleString("hu-HU")," Ft")),u.createElement("div",{className:"row",style:{marginTop:6}},u.createElement("strong",null,"E havi tiszta profit (garancia után):"),u.createElement("strong",{className:rt>=0?"green":"red"},rt>=0?"+":"",rt.toLocaleString("hu-HU")," Ft")),u.createElement("div",{className:"row",style:{marginTop:6}},u.createElement("span",{className:"muted"},"Összesített garanciaköltség:"),u.createElement("strong",{className:zt>0?"red":"muted"},"-",zt.toLocaleString("hu-HU")," Ft")),u.createElement("div",{className:"row",style:{marginTop:4}},u.createElement("span",{className:"muted"},"Összesített profit (garancia után):"),u.createElement("strong",{className:St>=0?"green":"red"},St>=0?"+":"",St.toLocaleString("hu-HU")," Ft"))),u.createElement("div",{className:"card"},u.createElement("h3",{style:{marginTop:0}},"Raktárérték"),u.createElement("div",{className:"row"},u.createElement("span",null,"Befektetett tőke:"),u.createElement("strong",null,Ie.toLocaleString("hu-HU")," Ft")),u.createElement("div",{className:"row",style:{marginTop:8}},u.createElement("strong",null,"Várható árrés (22.5%):"),u.createElement("strong",{className:"green",style:{fontSize:15}},we.toLocaleString("hu-HU")," Ft")))),u.createElement("div",{className:"grid-2",style:{marginTop:4}},Pt.map(R=>{const J=Ge.filter(ot=>ot.ownerEmail===R),ke=J.reduce((ot,cn)=>ot+Number(cn.amount||0),0),me=R===o,it=!!ne[R],yt=J.length>PE,sn=it?J:J.slice(0,PE);return u.createElement("div",{className:"card",key:R},u.createElement("div",{className:"row",style:{marginBottom:8}},u.createElement("h3",{style:{margin:0}},R),u.createElement("div",{className:"row"},yt&&u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"4px 9px",fontSize:12},onClick:()=>U(R)},it?u.createElement(u.Fragment,null,u.createElement(tE,{size:13})," Kevesebb"):u.createElement(u.Fragment,null,u.createElement(eE,{size:13})," Összes (",J.length,")")),u.createElement("span",{className:`badge ${me?"badge-purple":"badge-blue"}`},me?"Saját kártyád":"Másik fiók"))),J.length===0?u.createElement("div",{className:"muted"},"Nincs elszámolatlan saját kártyás tétel."):u.createElement(u.Fragment,null,sn.map(ot=>u.createElement("div",{className:"row",key:`${ot.kind}-${ot.id}`,style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},u.createElement("div",null,u.createElement("strong",null,ot.name),u.createElement("div",{className:"muted"},Number(ot.amount||0).toLocaleString("hu-HU")," Ft • ",ot.note)),me?u.createElement("button",{className:"btn btn-purple",onClick:()=>te(ot)},"Kivettem"):u.createElement("span",{className:"muted",style:{fontSize:12}},"Csak megtekinthető"))),u.createElement("div",{className:"row",style:{marginTop:10}},u.createElement("strong",null,"Ki nem vett pénz összesen:"),u.createElement("strong",{style:{color:"#c084fc"}},ke.toLocaleString("hu-HU")," Ft"))))})),u.createElement("div",{className:"card"},u.createElement("div",{className:"row",style:{marginBottom:8}},u.createElement("h3",{style:{margin:0}},"Eladási Napló (",dt.length,")"),u.createElement("div",{className:"row"},u.createElement("button",{type:"button",className:"btn btn-green",style:{padding:"5px 10px",fontSize:12},onClick:()=>{_e(""),L(R=>!R)}},u.createElement(xn,{size:14})," Spontán eladás"),Rt&&u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"5px 10px",fontSize:12},onClick:()=>H(R=>!R)},de?u.createElement(u.Fragment,null,u.createElement(tE,{size:14})," Kevesebb mutatása"):u.createElement(u.Fragment,null,u.createElement(eE,{size:14})," Összes megjelenítése (",dt.length,")")))),ht.map(R=>{var J;return u.createElement("div",{key:R.id,style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},u.createElement("div",{className:"row"},u.createElement("div",null,u.createElement("span",null,R.title," (",R.cost.toLocaleString("hu-HU")," →"," ",R.price.toLocaleString("hu-HU")," Ft)"),R.note&&u.createElement("div",{className:"muted"},R.note)),u.createElement("div",{className:"row"},u.createElement("strong",{className:R.profit>=0?"green":"red"},R.profit>=0?"+":"",R.profit.toLocaleString("hu-HU")," Ft"),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},disabled:ve===R.id,onClick:()=>Le(R),title:"Eltávolítás a naplóból"},u.createElement(Mt,{size:13})))),R.source==="build"&&((J=R.invoices)==null?void 0:J.length)>0&&u.createElement("div",{className:"row",style:{marginTop:6,flexWrap:"wrap",gap:10}},R.invoices.map(ke=>u.createElement("a",{key:`${R.id}-${ke.id}`,href:ke.url,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},u.createElement(la,{size:13})," Számla: ",ke.label))))})),be&&u.createElement("div",{onClick:()=>Le(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:R=>R.stopPropagation(),style:{width:"100%",maxWidth:430,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Eltávolítás az eladási naplóból"),u.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>Le(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13,lineHeight:1.5}},be.source==="spontaneous"?u.createElement(u.Fragment,null,"Biztosan törlöd a naplóból: ",u.createElement("strong",null,be.title),"?"):u.createElement(u.Fragment,null,"Eltávolítod az eladási naplóból: ",u.createElement("strong",null,be.title),"?",u.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"A tétel / gép visszakerül a készletbe vagy az összerakott gépek közé."))),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>Le(null)},"Mégse"),u.createElement("button",{className:"btn btn-red",onClick:Ce},u.createElement(Mt,{size:14})," Megerősítés")))))}function pL(t){return(t==null?void 0:t.url)||(t==null?void 0:t.link)||(t==null?void 0:t.adUrl)||(t==null?void 0:t.sourceUrl)||null}function gL({dealWatches:t=[],foundDeals:e=[]}){const[n,r]=P.useState(!1),[i,s]=P.useState(""),[o,l]=P.useState(""),[c,d]=P.useState(!1),[f,p]=P.useState(""),[g,T]=P.useState(null),[N,D]=P.useState(null),[z,k]=P.useState(null);async function _(F){F.preventDefault(),p("");const $=i.trim(),E=o.trim()===""?null:Number(o);if(!$){p("Add meg a keresett alkatrész vagy gép nevét.");return}if(E!==null&&(Number.isNaN(E)||E<0)){p("A maximum ár nem lehet negatív.");return}d(!0);try{await Fr(Wt(ye,"deal_watches"),{query:$,maxPrice:E,enabled:!0,active:!0,createdAt:Date.now()}),s(""),l(""),r(!1)}catch(y){console.error("Figyelés mentési hiba:",y),p(`Hiba mentés közben: ${(y==null?void 0:y.message)||"Ismeretlen hiba"}`)}finally{d(!1)}}async function A(){if(!g)return;const F=g;T(null),k(F.id);try{await vs($e(ye,"deal_watches",F.id))}finally{k(null)}}async function L(){if(!N)return;const F=N;D(null),k(F.id);try{await vs($e(ye,"found_deals",F.id))}finally{k(null)}}return u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:14}},u.createElement("div",{className:"row",style:{gap:8}},u.createElement(qS,{size:20,color:"#f97316"}),u.createElement("h2",{style:{margin:0}},"Deal Hunter")),u.createElement("button",{className:"btn btn-green",onClick:()=>{p(""),r(F=>!F)}},n?u.createElement(Ze,{size:16}):u.createElement(xn,{size:16}),n?"Bezárás":"Új figyelés")),n&&u.createElement("form",{className:"card",onSubmit:_,style:{marginBottom:16}},u.createElement("h3",{style:{marginTop:0}},"Új keresési figyelés felvétele"),u.createElement("div",{className:"grid-2"},u.createElement("input",{placeholder:"Keresett tétel (pl. RTX 3060 Ti / Ryzen 5600)",value:i,onChange:F=>s(F.target.value),required:!0}),u.createElement("input",{type:"number",min:"0",placeholder:"Maximum célár (Ft, opcionális)",value:o,onChange:F=>l(F.target.value)})),f&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},f),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:c},c?"Mentés...":"Figyelés mentése"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>r(!1)},"Mégse"))),u.createElement("div",{className:"card",style:{marginBottom:16,borderRadius:12}},u.createElement("h3",{style:{marginTop:0}},"Aktív figyelések (",t.length,")"),t.length===0?u.createElement("div",{className:"muted"},"Még nincs beállított figyelés."):t.map(F=>u.createElement("div",{key:F.id,className:"row",style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},u.createElement("div",null,u.createElement("strong",null,F.query),F.maxPrice!==null&&F.maxPrice!==void 0&&u.createElement("span",{className:"muted",style:{marginLeft:8,fontSize:12}},"Max: ",u.createElement("strong",null,Number(F.maxPrice).toLocaleString("hu-HU")," Ft"))),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},disabled:z===F.id,onClick:()=>T(F),title:"Figyelés törlése"},u.createElement(Mt,{size:13})," Törlés")))),u.createElement("div",{className:"card",style:{borderRadius:12}},u.createElement("h3",{style:{marginTop:0}},"Talált ajánlatok (",e.length,")"),e.length===0?u.createElement("div",{className:"muted"},"Még nincs rögzített találat."):e.map(F=>{const $=pL(F);return u.createElement("div",{key:F.id,className:"row",style:{padding:"8px 0",borderBottom:"1px solid var(--border)",gap:10}},u.createElement("div",{style:{minWidth:0}},u.createElement("strong",{style:{fontSize:14}},F.title||F.query||"Ajánlat"),u.createElement("div",{className:"muted",style:{fontSize:12,marginTop:2}},F.price!==void 0&&F.price!==null&&u.createElement("strong",{className:"green",style:{marginRight:8}},Number(F.price).toLocaleString("hu-HU")," Ft"),F.query&&u.createElement("span",null,"Keresés: ",F.query)),$&&u.createElement("div",{style:{marginTop:4}},u.createElement("a",{href:$,target:"_blank",rel:"noreferrer",style:{color:"#60a5fa",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},u.createElement(xO,{size:12})," Hirdetés megnyitása"))),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},disabled:z===F.id,onClick:()=>D(F),title:"Találat törlése"},u.createElement(Mt,{size:13})," Törlés"))})),g&&u.createElement("div",{onClick:()=>T(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:F=>F.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Figyelés törlése"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>T(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd ezt a figyelést: ",u.createElement("strong",null,g.query),"?"),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>T(null)},"Mégse"),u.createElement("button",{type:"button",className:"btn btn-red",onClick:A},u.createElement(Mt,{size:14})," Igen, törlöm")))),N&&u.createElement("div",{onClick:()=>D(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:F=>F.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Találat törlése"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:6},onClick:()=>D(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13,lineHeight:1.5}},"Biztosan törlöd ezt a talált ajánlatot:"," ",u.createElement("strong",null,N.title||N.query||"Ajánlat"),"?"),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>D(null)},"Mégse"),u.createElement("button",{type:"button",className:"btn btn-red",onClick:L},u.createElement(Mt,{size:14})," Igen, törlöm")))))}const xE=["Processzor","Videókártya","Alaplap","Memória","Háttértár","Tápegység","Ház","Hűtő","Gép","Egyéb"],yL=["Processzor","Videókártya","Alaplap","Memória","Háttértár","Tápegység","Ház","Hűtő"],vL=["Csere másikra","Javítva","Visszatérítve / jóváírva","Folyamatban","Elutasítva"];function $u(t){const e=new Date(Number(t||Date.now())),n=e.getMonth()+1,r=e.getFullYear()+Math.floor(n/12),i=(n%12+12)%12,s=new Date(r,i+1,0).getDate(),o=Math.min(e.getDate(),s),l=new Date(e.getTime());return l.setFullYear(r,i,o),l.getTime()}function Zh(t){return t?new Date(Number(t)).toLocaleDateString("hu-HU"):"-"}function Eo(t){const e=new Date(Number(t||Date.now())),n=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${n}-${r}-${i}`}function ef(){return yL.map(t=>({name:"",category:t,serialNumber:""}))}async function tf(t,e="warranty"){const n=Array.from(t||[]);return n.length===0?[]:Promise.all(n.map(async(r,i)=>{const s=r.name.replace(/[^a-zA-Z0-9._-]/g,"_"),o=`warranty_invoices/${e}_${Date.now()}_${i}_${s}`,l=Ea(wa,o);await Xd(l,r);const c=await Yd(l);return{id:`${Date.now()}-${i}-${Math.random().toString(36).slice(2,7)}`,label:r.name,url:c}}))}function zi(...t){const e=[],n=new Set;return t.forEach(r=>{(Array.isArray(r)?r:[]).forEach((i,s)=>{!(i!=null&&i.url)||n.has(i.url)||(n.add(i.url),e.push({id:i.id||`inv-${s}-${n.size}`,label:i.label||i.name||"Számla",url:i.url}))})}),e}function _L({parts:t=[],builds:e=[],warrantyItems:n=[],warrantyComplaints:r=[],userEmail:i}){const[s,o]=P.useState("active"),[l,c]=P.useState(""),[d,f]=P.useState(!1),[p,g]=P.useState(null),[T,N]=P.useState(""),[D,z]=P.useState(""),[k,_]=P.useState("Videókártya"),[A,L]=P.useState(""),[F,$]=P.useState(Eo(Date.now())),[E,y]=P.useState(""),[w,S]=P.useState([]),[C,O]=P.useState([]),[I,je]=P.useState(!1),[nt,_e]=P.useState(""),[de,H]=P.useState(!1),[ne,ce]=P.useState(null),[ve,le]=P.useState(""),[be,Le]=P.useState(""),[gt,Ie]=P.useState(Eo(Date.now())),[we,wn]=P.useState(""),[Zn,Ge]=P.useState(ef()),[Pt,kt]=P.useState([]),[Qt,dt]=P.useState([]),[Xt,zt]=P.useState(!1),[jt,Yt]=P.useState(""),[Jt,rt]=P.useState(!1),[Ee,St]=P.useState(null),[Rt,ht]=P.useState(""),[U,X]=P.useState(""),[te,pe]=P.useState(""),[Ce,R]=P.useState(""),[J,ke]=P.useState("Csere másikra"),[me,it]=P.useState(""),[yt,sn]=P.useState("0"),[ot,cn]=P.useState(!0),[$n,Re]=P.useState(""),[dn,Tn]=P.useState(""),[pr,Zt]=P.useState(null),[er,gr]=P.useState(!1),[jr,x]=P.useState(""),[G,q]=P.useState(null),[ie,re]=P.useState(null),he=Date.now(),qe=P.useMemo(()=>{const b=new Map,K=[];(n||[]).forEach(Y=>{Y.sourceKey?b.set(Y.sourceKey,Y):Y.hidden||K.push(Y)});const Z=new Map((t||[]).map(Y=>[Y.id,Y])),De=(e||[]).filter(Y=>Y.status==="Eladva"),He=[];return De.forEach(Y=>{const Je=Y.soldAt||Y.createdAt||he,lt=`build-${Y.id}`,fe=b.get(lt),Oe=(fe==null?void 0:fe.soldAt)||Je,Pr=$u(Oe),ui=Array.isArray(Y.partIds)?Y.partIds:Array.isArray(Y.parts)?Y.parts.map(Ue=>typeof Ue=="string"?Ue:Ue==null?void 0:Ue.id).filter(Boolean):[],Sn=Array.isArray(Y.partsSummary)?Y.partsSummary:[],fn=new Map(Sn.map(Ue=>[Ue.id,Ue])),_t=Array.from(new Set([...ui,...Sn.map(Ue=>Ue.id).filter(Boolean)]));let Xe=[];Array.isArray(fe==null?void 0:fe.components)&&fe.components.length>0?Xe=fe.components.map((Ue,ft)=>({id:Ue.id||`${Y.id}-ov-${ft}`,name:Ue.name||"Alkatrész",category:Ue.category||"",serialNumber:Ue.serialNumber||"-",invoiceFileUrl:Ue.invoiceFileUrl||null})):_t.forEach(Ue=>{const ft=Z.get(Ue),Ft=fn.get(Ue),Ps=(ft==null?void 0:ft.name)||(Ft==null?void 0:Ft.name),Jd=(ft==null?void 0:ft.serialNumber)||(Ft==null?void 0:Ft.serialNumber)||"-",Zd=(ft==null?void 0:ft.category)||(Ft==null?void 0:Ft.category)||"",Rs=(ft==null?void 0:ft.invoiceFileUrl)||(Ft==null?void 0:Ft.invoiceFileUrl)||null;Ps&&Xe.push({id:Ue,name:Ps,category:Zd,serialNumber:Jd,invoiceFileUrl:Rs})});const As=[];_t.forEach(Ue=>{const ft=Z.get(Ue),Ft=fn.get(Ue),Ps=(ft==null?void 0:ft.invoiceFileUrl)||(Ft==null?void 0:Ft.invoiceFileUrl);Ps&&As.push({id:Ue,label:(ft==null?void 0:ft.name)||(Ft==null?void 0:Ft.name)||"Alkatrész számla",url:Ps})});const ut=Xe.filter(Ue=>Ue.invoiceFileUrl).map((Ue,ft)=>({id:Ue.id||`comp-inv-${ft}`,label:Ue.name||"Alkatrész számla",url:Ue.invoiceFileUrl})),po=Array.isArray(fe==null?void 0:fe.invoices)?fe.invoices:[],Cs=zi(po,As,ut),Ns=Xe.length>0?Xe.map(Ue=>`${Ue.name} (${Ue.serialNumber})`).join(" • "):"Gép csomag";He.push({id:(fe==null?void 0:fe.id)||lt,sourceKey:lt,isAutoBuild:!0,isManualPc:!1,name:(fe==null?void 0:fe.name)||`[Gép] ${Y.name||"Névtelen gép"}`,buyerName:(fe==null?void 0:fe.buyerName)||Y.buyerName||"",category:(fe==null?void 0:fe.category)||"Gép",serialNumber:(fe==null?void 0:fe.serialNumber)||Ns,componentRows:Xe,soldAt:Oe,expiresAt:Pr,note:(fe==null?void 0:fe.note)||"",invoices:Cs,rawOverrideDoc:fe||null})}),K.forEach(Y=>{const Je=Y.soldAt||Y.createdAt||he,lt=Y.type==="pc_build"||Array.isArray(Y.components),fe=lt?(Y.components||[]).map((_t,Xe)=>({id:_t.id||`${Y.id}-comp-${Xe}`,name:_t.name||"Alkatrész",category:_t.category||"",serialNumber:_t.serialNumber||"-",invoiceFileUrl:_t.invoiceFileUrl||null})):[],Oe=Array.isArray(Y.invoices)?Y.invoices:[],Pr=Y.invoiceFileUrl?[{id:Y.id,label:Y.name,url:Y.invoiceFileUrl}]:[],ui=fe.filter(_t=>_t.invoiceFileUrl).map((_t,Xe)=>({id:_t.id||`m-comp-${Xe}`,label:_t.name,url:_t.invoiceFileUrl})),Sn=zi(Oe,Pr,ui),fn=fe.length>0?fe.map(_t=>`${_t.name} (${_t.serialNumber})`).join(" • "):Y.serialNumber||"-";He.push({id:Y.id,sourceKey:null,isAutoBuild:!1,isManualPc:lt,name:Y.name||"Névtelen tétel",buyerName:Y.buyerName||"",category:Y.category||(lt?"Gép":"Egyéb"),serialNumber:fn,componentRows:fe,soldAt:Je,expiresAt:$u(Je),note:Y.note||"",invoices:Sn,rawOverrideDoc:Y})}),He.map(Y=>{const Je=he>Y.expiresAt,lt=Math.ceil((Y.expiresAt-he)/(1e3*60*60*24));return{...Y,isExpired:Je,daysLeft:lt}}).sort((Y,Je)=>Y.expiresAt-Je.expiresAt)},[t,e,n,he]),xe=P.useMemo(()=>{const b=new Map;return qe.forEach(K=>{if((K.componentRows||[]).forEach((Z,De)=>{const He=Z.serialNumber&&Z.serialNumber!=="Nincs"&&Z.serialNumber!=="Úton"?Z.serialNumber:"-",Y=`entry:${K.id}:comp:${De}`;b.has(Y)||b.set(Y,{key:Y,entry:K,compIndex:De,name:Z.name,serialNumber:He,label:`${Z.category?`[${Z.category}] `:""}${Z.name} — SN: ${He} (${K.name})`})}),!K.isAutoBuild&&!K.isManualPc&&K.name){const Z=K.serialNumber&&K.serialNumber!=="-"?K.serialNumber:"-",De=`entry:${K.id}:single`;b.has(De)||b.set(De,{key:De,entry:K,compIndex:null,name:K.name,serialNumber:Z,label:`${K.category?`[${K.category}] `:""}${K.name} — SN: ${Z}`})}}),(t||[]).forEach((K,Z)=>{if(!(K!=null&&K.name))return;const De=K.serialNumber&&K.serialNumber!=="Nincs"&&K.serialNumber!=="Úton"?K.serialNumber:"-",He=`part:${K.id||Z}`;b.has(He)||b.set(He,{key:He,entry:null,compIndex:null,name:K.name,serialNumber:De,label:`${K.category?`[${K.category}] `:""}${K.name} — SN: ${De}${K.status?` (${K.status})`:""}`})}),Array.from(b.values())},[t,qe]),Qe=qe.filter(b=>!b.isExpired).length,hn=qe.filter(b=>b.isExpired).length,yr=P.useMemo(()=>{const b=l.trim().toLowerCase();return qe.filter(K=>s==="active"?!K.isExpired:s==="expired"?K.isExpired:!0).filter(K=>b?(K.name||"").toLowerCase().includes(b)||(K.buyerName||"").toLowerCase().includes(b)||(K.serialNumber||"").toLowerCase().includes(b)||(K.category||"").toLowerCase().includes(b)||(K.note||"").toLowerCase().includes(b):!0)},[qe,s,l]),Hr=P.useMemo(()=>(r||[]).reduce((b,K)=>b+Number(K.cost||0),0),[r]);function tr(){f(!1),H(!1),rt(!1)}function Nr(){g(null),N(""),z(""),_("Videókártya"),L(""),$(Eo(Date.now())),y(""),S([]),O([]),_e("")}function vr(){ce(null),le(""),Le(""),Ie(Eo(Date.now())),wn(""),Ge(ef()),kt([]),dt([]),Yt("")}function _r(){Nr(),tr(),f(!0)}function fo(){vr(),tr(),H(!0)}function mo(b){var K,Z,De;if(tr(),b.isManualPc&&((K=b.rawOverrideDoc)!=null&&K.id)){ce(b.rawOverrideDoc.id);const He=(b.name||"").replace(/^\[Gép\]\s*/i,"");le(He),Le(b.buyerName||""),Ie(Eo(b.soldAt||Date.now())),wn(b.note||"");const Y=(b.componentRows||[]).map(Je=>({id:Je.id,name:Je.name||"",category:Je.category||"",serialNumber:Je.serialNumber==="-"?"":Je.serialNumber||"",invoiceFileUrl:Je.invoiceFileUrl||null}));Ge(Y.length>0?Y:ef()),kt(zi((Z=b.rawOverrideDoc)==null?void 0:Z.invoices,b.invoices)),dt([]),Yt(""),H(!0),window.scrollTo({top:0,behavior:"smooth"});return}g(b),N(b.name||""),z(b.buyerName||""),_(xE.includes(b.category)?b.category:"Egyéb"),L(b.serialNumber==="-"?"":b.serialNumber||""),$(Eo(b.soldAt||Date.now())),y(b.note||""),S(zi((De=b.rawOverrideDoc)==null?void 0:De.invoices,b.invoices)),O([]),_e(""),f(!0),window.scrollTo({top:0,behavior:"smooth"})}function ai(b=null){if(x(""),St(b||null),Array.isArray(b==null?void 0:b.componentRows)&&b.componentRows.length>0){ht(""),X("0");const Z=b.componentRows[0];pe(Z.name||""),R(Z.serialNumber||"-")}else if(b&&!b.isAutoBuild&&!b.isManualPc)ht(""),X(""),pe(b.name||""),R(b.serialNumber||"-");else{const Z=xe[0];ht(Z?Z.key:""),X(""),pe(Z?Z.name:""),R(Z?Z.serialNumber:"-")}ke("Csere másikra"),it(""),sn("0"),cn(!0),Re(""),Tn(""),Zt(null),tr(),rt(!0),window.scrollTo({top:0,behavior:"smooth"})}function Di(b){var De;X(b);const K=Number(b),Z=(De=Ee==null?void 0:Ee.componentRows)==null?void 0:De[K];Z&&(pe(Z.name||""),R(Z.serialNumber||"-"))}function li(b){if(ht(b),!b)return;const K=xe.find(Z=>Z.key===b);K&&(K.entry&&St(K.entry),pe(K.name),R(K.serialNumber||"-"))}function Wr(b,K,Z){Ge(De=>De.map((He,Y)=>Y===b?{...He,[K]:Z}:He))}function M(){Ge(b=>[...b,{name:"",category:"",serialNumber:""}])}function se(b){Ge(K=>{const Z=K.filter((De,He)=>He!==b);return Z.length>0?Z:[{name:"",category:"",serialNumber:""}]})}async function Ne(b){var He;b.preventDefault(),Yt("");const K=Zn.filter(Y=>Y.name.trim()!=="").map(Y=>({name:Y.name.trim(),category:Y.category.trim(),serialNumber:Y.serialNumber.trim()||"-",invoiceFileUrl:Y.invoiceFileUrl||null}));if(!ve.trim()){Yt("Add meg a gép nevét.");return}if(K.length===0){Yt("Töltsd ki legalább egy alkatrész nevét a géphez.");return}const Z=new Date(`${gt}T12:00:00`).getTime(),De=Number.isNaN(Z)?Date.now():Z;zt(!0);try{const Y=await tf(Qt,"pc_warranty"),Je=zi(Pt,Y),fe={type:"pc_build",name:ve.trim().startsWith("[Gép]")?ve.trim():`[Gép] ${ve.trim()}`,buyerName:be.trim(),category:"Gép",components:K,serialNumber:K.map(Oe=>`${Oe.name} (${Oe.serialNumber})`).join(" • "),invoices:Je,invoiceFileUrl:((He=Je[0])==null?void 0:He.url)||null,soldAt:De,expiresAt:$u(De),note:we.trim(),hidden:!1};ne?await Ot($e(ye,"warranty_items",ne),{...fe,updatedAt:Date.now()}):await Fr(Wt(ye,"warranty_items"),{...fe,createdByEmail:(i||"").toLowerCase(),createdAt:Date.now()}),vr(),H(!1)}catch(Y){console.error("Teljes gép garancia mentési hiba:",Y),Yt(`Hiba mentés közben: ${(Y==null?void 0:Y.message)||"Ismeretlen hiba"}`)}finally{zt(!1)}}async function at(b){var De,He,Y,Je;if(b.preventDefault(),_e(""),!T.trim()){_e("Add meg az alkatrész / tétel nevét.");return}const K=new Date(`${F}T12:00:00`).getTime(),Z=Number.isNaN(K)?Date.now():K;je(!0);try{const lt=await tf(C,"item_warranty"),fe=zi(w,lt),Oe={name:T.trim(),buyerName:D.trim(),category:k,serialNumber:A.trim()||"-",invoices:fe,invoiceFileUrl:((De=fe[0])==null?void 0:De.url)||null,soldAt:Z,expiresAt:$u(Z),note:E.trim(),hidden:!1};if(p!=null&&p.isAutoBuild&&(p!=null&&p.sourceKey)){const Pr=((He=p.rawOverrideDoc)==null?void 0:He.id)||p.sourceKey;await Im($e(ye,"warranty_items",Pr),{...Oe,sourceKey:p.sourceKey,createdByEmail:((Y=p.rawOverrideDoc)==null?void 0:Y.createdByEmail)||(i||"").toLowerCase(),updatedAt:Date.now()},{merge:!0})}else(Je=p==null?void 0:p.rawOverrideDoc)!=null&&Je.id?await Ot($e(ye,"warranty_items",p.rawOverrideDoc.id),{...Oe,updatedAt:Date.now()}):await Fr(Wt(ye,"warranty_items"),{...Oe,createdByEmail:(i||"").toLowerCase(),createdAt:Date.now()});Nr(),f(!1)}catch(lt){console.error("Garancia mentési hiba:",lt),_e(`Hiba mentés közben: ${(lt==null?void 0:lt.message)||"Ismeretlen hiba"}`)}finally{je(!1)}}async function vt(){var K;if(!G||G.isAutoBuild)return;const b=G;q(null),(K=b.rawOverrideDoc)!=null&&K.id&&await vs($e(ye,"warranty_items",b.rawOverrideDoc.id)),((p==null?void 0:p.id)===b.id||ne===b.id)&&(Nr(),vr(),tr())}async function en(b){var De,He,Y,Je,lt;if(b.preventDefault(),x(""),!te.trim()){x("Válaszd ki a legördülő menüből a garanciáztatott alkatrészt.");return}const K=yt.trim()===""?0:Number(yt);if(Number.isNaN(K)||K<0){x("A költség nem lehet negatív.");return}const Z=J==="Csere másikra"&&ot;if(Z&&!$n.trim()){x("Add meg az új cserealkatrész nevét.");return}gr(!0);try{let fe=null;if(pr&&(fe=((De=(await tf([pr],"replacement_invoice"))[0])==null?void 0:De.url)||null),Z&&Ee){const Oe=$n.trim(),Pr=dn.trim()||"-";if(Ee.componentRows&&Ee.componentRows.length>0){const ui=U!==""&&!Number.isNaN(Number(U))?Number(U):Ee.componentRows.findIndex(Xe=>(Xe.name||"").toLowerCase()===te.trim().toLowerCase()),Sn=Ee.componentRows.map((Xe,As)=>As===ui?{id:Xe.id,name:Oe,category:Xe.category||"",serialNumber:Pr,invoiceFileUrl:fe||Xe.invoiceFileUrl||null}:{id:Xe.id,name:Xe.name,category:Xe.category||"",serialNumber:Xe.serialNumber||"-",invoiceFileUrl:Xe.invoiceFileUrl||null}),fn=Sn.map(Xe=>`${Xe.name} (${Xe.serialNumber})`).join(" • "),_t=zi(Ee.invoices,fe?[{id:`rep-${Date.now()}`,label:Oe,url:fe}]:[]);if(Ee.isAutoBuild&&Ee.sourceKey){const Xe=((He=Ee.rawOverrideDoc)==null?void 0:He.id)||Ee.sourceKey;await Im($e(ye,"warranty_items",Xe),{sourceKey:Ee.sourceKey,name:Ee.name,buyerName:Ee.buyerName||"",category:Ee.category||"Gép",components:Sn,serialNumber:fn,invoices:_t,soldAt:Ee.soldAt,expiresAt:Ee.expiresAt,note:Ee.note||"",hidden:!1,createdByEmail:((Y=Ee.rawOverrideDoc)==null?void 0:Y.createdByEmail)||(i||"").toLowerCase(),updatedAt:Date.now()},{merge:!0})}else(Je=Ee.rawOverrideDoc)!=null&&Je.id&&await Ot($e(ye,"warranty_items",Ee.rawOverrideDoc.id),{components:Sn,serialNumber:fn,invoices:_t,updatedAt:Date.now()})}else if(!Ee.isAutoBuild&&((lt=Ee.rawOverrideDoc)!=null&&lt.id)){const ui=zi(Ee.invoices,fe?[{id:`rep-${Date.now()}`,label:Oe,url:fe}]:[]);await Ot($e(ye,"warranty_items",Ee.rawOverrideDoc.id),{name:Oe,serialNumber:Pr,invoices:ui,...fe?{invoiceFileUrl:fe}:{},updatedAt:Date.now()})}}await Fr(Wt(ye,"warranty_complaints"),{partName:te.trim(),serialNumber:Ce.trim()||"-",replacementName:Z?$n.trim():"",replacementSn:Z?dn.trim()||"-":"",replacementInvoiceUrl:fe,resolutionType:J,solutionDetail:me.trim(),cost:K,createdByEmail:(i||"").toLowerCase(),createdAt:Date.now()}),ht(""),X(""),St(null),pe(""),R(""),ke("Csere másikra"),it(""),sn("0"),Re(""),Tn(""),Zt(null),rt(!1)}catch(fe){console.error("Panasz mentési hiba:",fe),x(`Hiba mentés közben: ${(fe==null?void 0:fe.message)||"Ismeretlen hiba"}`)}finally{gr(!1)}}async function nr(){if(!ie)return;const b=ie;re(null),await vs($e(ye,"warranty_complaints",b.id))}const rr=Array.isArray(Ee==null?void 0:Ee.componentRows)&&Ee.componentRows.length>0;return u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:14}},u.createElement("div",null,u.createElement("h2",{style:{margin:0}},"Garancia nyilvántartás (1 hónap)"),u.createElement("div",{className:"muted",style:{fontSize:12}},"Az eladás napjától számított 1 hónap garancia • Az eladott gépek automatikusan megjelennek")),u.createElement("div",{className:"row"},u.createElement("button",{className:"btn btn-orange",onClick:()=>Jt?rt(!1):ai()},Jt?u.createElement(Ze,{size:16}):u.createElement(nE,{size:16}),Jt?"Bezárás":"Panasz felvétele"),u.createElement("button",{className:"btn btn-ghost",onClick:()=>{de?(vr(),H(!1)):fo()}},de?u.createElement(Ze,{size:16}):u.createElement(LO,{size:16}),de?"Bezárás":"Teljes gép garanciába"),u.createElement("button",{className:"btn btn-green",onClick:()=>{d?(Nr(),f(!1)):_r()}},d?u.createElement(Ze,{size:16}):u.createElement(xn,{size:16}),d?"Bezárás":"Új tétel"))),de&&u.createElement("form",{className:"card",onSubmit:Ne,style:{marginBottom:16}},u.createElement("h3",{style:{marginTop:0}},ne?"Teljes gép garanciájának szerkesztése":"Teljes gép felvétele garanciába (alkatrészenként)"),u.createElement("div",{className:"muted",style:{marginBottom:10}},"Az alkatrészek alapból ki vannak generálva — töltsd ki a típusokat és SN-eket, a vevő nevét, és töltsd fel a számlákat egyben."),u.createElement("div",{className:"grid-2",style:{marginBottom:12}},u.createElement("input",{placeholder:"Gép neve (pl. Budget GAMING PC)",value:ve,onChange:b=>le(b.target.value),required:!0}),u.createElement("input",{placeholder:"Vevő neve (pl. Kovács János)",value:be,onChange:b=>Le(b.target.value)}),u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladás dátuma (+1 hónap garancia)"),u.createElement("input",{type:"date",value:gt,onChange:b=>Ie(b.target.value),required:!0})),u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Megjegyzés a géphez (opcionális)"),u.createElement("input",{placeholder:"Megjegyzés...",value:we,onChange:b=>wn(b.target.value)}))),u.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)",marginBottom:12}},u.createElement("div",{className:"row",style:{marginBottom:8}},u.createElement("strong",null,"Alkatrészek és sorozatszámok (SN)"),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"4px 9px",fontSize:12},onClick:M},u.createElement(xn,{size:13})," Új alkatrész sor")),Zn.map((b,K)=>u.createElement("div",{key:`pc-comp-${K}`,style:{display:"grid",gridTemplateColumns:"0.85fr 1.25fr 1.2fr auto",gap:8,marginBottom:8,alignItems:"center"}},u.createElement("input",{placeholder:"Kategória",value:b.category,onChange:Z=>Wr(K,"category",Z.target.value)}),u.createElement("input",{placeholder:`${b.category||"Alkatrész"} típusa (pl. RTX 3060 8 GB)`,value:b.name,onChange:Z=>Wr(K,"name",Z.target.value)}),u.createElement("input",{placeholder:"Sorozatszám (SN)",value:b.serialNumber,onChange:Z=>Wr(K,"serialNumber",Z.target.value)}),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"6px 8px"},onClick:()=>se(K),title:"Sor törlése"},u.createElement(Mt,{size:13}))))),u.createElement("div",{style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:6}},"Számlák feltöltése (több fájl is kiválasztható egyszerre — PDF vagy kép)"),u.createElement("input",{type:"file",multiple:!0,accept:"application/pdf,image/*",onChange:b=>dt(Array.from(b.target.files||[]))}),Qt.length>0&&u.createElement("div",{className:"muted",style:{fontSize:12,marginTop:6}},"Kiválasztva (",Qt.length,"): ",Qt.map(b=>b.name).join(", ")),Pt.length>0&&u.createElement("div",{style:{marginTop:8,display:"flex",flexWrap:"wrap",gap:6}},Pt.map(b=>u.createElement("span",{key:b.id,className:"badge badge-indigo",style:{display:"inline-flex",alignItems:"center",gap:6}},b.label,u.createElement("button",{type:"button",onClick:()=>kt(K=>K.filter(Z=>Z.id!==b.id)),style:{background:"none",border:"none",color:"inherit",cursor:"pointer",padding:0,display:"inline-flex"},title:"Számla eltávolítása"},u.createElement(Ze,{size:12})))))),jt&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},jt),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:Xt},Xt?"Mentés...":ne?"Módosítások mentése":"Gép mentése garanciába"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{vr(),H(!1)}},"Mégse"))),Jt&&u.createElement("form",{className:"card",onSubmit:en,style:{marginBottom:16}},u.createElement("h3",{style:{marginTop:0}},"Garanciális panasz felvétele",Ee?` — ${Ee.name}`:""),u.createElement("div",{className:"muted",style:{marginBottom:10}},"Válaszd ki a legördülő menüből a cserélt / garanciáztatott alkatrészt — az SN automatikusan beállítódik."),rr?u.createElement("div",{style:{marginBottom:10}},u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Garanciáztatott alkatrész kiválasztása a gépből"),u.createElement("select",{value:U,onChange:b=>Di(b.target.value),required:!0},Ee.componentRows.map((b,K)=>u.createElement("option",{key:`${b.id||K}-${K}`,value:String(K)},b.category?`[${b.category}] `:"",b.name," — SN: ",b.serialNumber||"-")))):u.createElement("div",{style:{marginBottom:10}},u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Garanciáztatott alkatrész kiválasztása"),u.createElement("select",{value:Rt,onChange:b=>li(b.target.value),required:!0},xe.length===0&&u.createElement("option",{value:""},"-- Nincs elérhető alkatrész --"),xe.map(b=>u.createElement("option",{key:b.key,value:b.key},b.label)))),u.createElement("div",{className:"row",style:{padding:"8px 12px",borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.03)",marginBottom:10,fontSize:13}},u.createElement("div",null,u.createElement("span",{className:"muted"},"Kiválasztott alkatrész: "),u.createElement("strong",null,te||"-")),u.createElement("div",null,u.createElement("span",{className:"muted"},"Automatikus SN: "),u.createElement("strong",null,Ce||"-"))),u.createElement("div",{className:"grid-2"},u.createElement("select",{value:J,onChange:b=>ke(b.target.value)},vL.map(b=>u.createElement("option",{key:b,value:b},b))),u.createElement("input",{type:"number",min:"0",placeholder:"Költség neked (Ft, alapból 0)",value:yt,onChange:b=>sn(b.target.value)})),u.createElement("div",{style:{marginTop:10}},u.createElement("input",{placeholder:"Megoldás részletei (pl. cserélve másik példányra, postaköltség, stb.)",value:me,onChange:b=>it(b.target.value)})),J==="Csere másikra"&&u.createElement("div",{style:{marginTop:12,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.025)"}},u.createElement("label",{style:{display:"inline-flex",alignItems:"center",gap:6,marginBottom:10}},u.createElement("input",{type:"checkbox",style:{width:"auto"},checked:ot,onChange:b=>cn(b.target.checked)}),u.createElement("span",null,"Régi alkatrész cseréje az újra a garancia táblában")),ot&&u.createElement("div",{className:"grid-2"},u.createElement("input",{placeholder:"Új alkatrész neve (pl. Ryzen 5 5600)",value:$n,onChange:b=>Re(b.target.value),required:!0}),u.createElement("input",{placeholder:"Új alkatrész SN száma",value:dn,onChange:b=>Tn(b.target.value)}),u.createElement("div",{style:{gridColumn:"1 / -1"}},u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Új alkatrész számlája (opcionális — PDF vagy kép)"),u.createElement("input",{type:"file",accept:"application/pdf,image/*",onChange:b=>{var K;return Zt(((K=b.target.files)==null?void 0:K[0])||null)}})))),jr&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},jr),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:er},er?"Mentés...":"Panasz mentése"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>rt(!1)},"Mégse"))),d&&u.createElement("form",{className:"card",onSubmit:at,style:{marginBottom:16}},u.createElement("h3",{style:{marginTop:0}},p?`Garancia szerkesztése: ${p.name}`:"Új alkatrész / tétel felvétele"),u.createElement("div",{className:"grid-2"},u.createElement("input",{placeholder:"Alkatrész / tétel neve (pl. RX 6700 XT)",value:T,onChange:b=>N(b.target.value),required:!0}),u.createElement("input",{placeholder:"Vevő neve (opcionális)",value:D,onChange:b=>z(b.target.value)}),u.createElement("select",{value:k,onChange:b=>_(b.target.value)},xE.map(b=>u.createElement("option",{key:b,value:b},b))),u.createElement("input",{placeholder:"Sorozatszám (SN)",value:A,onChange:b=>L(b.target.value)}),u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Eladás dátuma (+1 hónap garancia)"),u.createElement("input",{type:"date",value:F,onChange:b=>$(b.target.value),required:!0})),u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:4}},"Megjegyzés (opcionális)"),u.createElement("input",{placeholder:"Megjegyzés...",value:E,onChange:b=>y(b.target.value)}))),u.createElement("div",{style:{marginTop:12,padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:6}},"Számlák feltöltése (több fájl is kiválasztható egyszerre — PDF vagy kép)"),u.createElement("input",{type:"file",multiple:!0,accept:"application/pdf,image/*",onChange:b=>O(Array.from(b.target.files||[]))}),C.length>0&&u.createElement("div",{className:"muted",style:{fontSize:12,marginTop:6}},"Kiválasztva (",C.length,"): ",C.map(b=>b.name).join(", ")),w.length>0&&u.createElement("div",{style:{marginTop:8,display:"flex",flexWrap:"wrap",gap:6}},w.map(b=>u.createElement("span",{key:b.id,className:"badge badge-indigo",style:{display:"inline-flex",alignItems:"center",gap:6}},b.label,u.createElement("button",{type:"button",onClick:()=>S(K=>K.filter(Z=>Z.id!==b.id)),style:{background:"none",border:"none",color:"inherit",cursor:"pointer",padding:0,display:"inline-flex"},title:"Számla eltávolítása"},u.createElement(Ze,{size:12})))))),nt&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},nt),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:I},I?"Mentés...":p?"Módosítások mentése":"Mentés"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{Nr(),f(!1)}},"Mégse"))),u.createElement("div",{className:"row",style:{marginBottom:14}},u.createElement("div",{className:"row"},u.createElement("button",{className:`btn ${s==="active"?"":"btn-ghost"}`,onClick:()=>o("active")},"Aktív (",Qe,")"),u.createElement("button",{className:`btn ${s==="expired"?"":"btn-ghost"}`,onClick:()=>o("expired")},"Lejárt (",hn,")"),u.createElement("button",{className:`btn ${s==="all"?"":"btn-ghost"}`,onClick:()=>o("all")},"Összes (",qe.length,")")),u.createElement("div",{style:{flex:1,minWidth:200}},u.createElement("input",{placeholder:"Keresés név, vevő, SN vagy kategória alapján...",value:l,onChange:b=>c(b.target.value)}))),yr.length===0?u.createElement("div",{className:"card"},u.createElement("div",{className:"muted"},"Nincs megjeleníthető garanciális tétel ebben a nézetben.")):u.createElement("div",{className:"grid-2"},yr.map(b=>{var K;return u.createElement("div",{className:"card",key:b.id,style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:12,borderRadius:12}},u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:8}},u.createElement("div",{className:"row",style:{gap:8}},u.createElement(KS,{size:18,color:b.isExpired?"#ef4444":"#22c55e"}),u.createElement("strong",{style:{fontSize:15}},b.name)),u.createElement("div",{className:"row"},b.isAutoBuild&&u.createElement("span",{className:"badge badge-blue"},"Eladott gép"),b.isManualPc&&u.createElement("span",{className:"badge badge-purple"},"Teljes gép"),b.category&&u.createElement("span",{className:"badge badge-indigo"},b.category),u.createElement("span",{className:`badge ${b.isExpired?"badge-red":"badge-green"}`},b.isExpired?"Lejárt":b.daysLeft===0?"Ma jár le":`${b.daysLeft} nap hátra`))),b.buyerName&&u.createElement("div",{className:"muted",style:{fontSize:13,marginBottom:8,display:"inline-flex",alignItems:"center",gap:6}},u.createElement(UO,{size:13})," Vevő: ",u.createElement("strong",null,b.buyerName)),u.createElement("div",{className:"row",style:{padding:"8px 10px",borderRadius:8,background:"rgba(255, 255, 255, 0.03)",border:"1px solid var(--border)",marginBottom:10,fontSize:13}},u.createElement("span",{className:"muted",style:{display:"inline-flex",alignItems:"center",gap:5}},u.createElement(jS,{size:13})," Eladva: ",u.createElement("strong",null,Zh(b.soldAt))),u.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:5},className:b.isExpired?"red":"green"},b.isExpired&&u.createElement(FO,{size:13}),"Lejár: ",u.createElement("strong",null,Zh(b.expiresAt)))),b.componentRows&&b.componentRows.length>0?u.createElement("div",{style:{border:"1px solid var(--border)",borderRadius:8,padding:"4px 10px",background:"rgba(255, 255, 255, 0.015)"}},b.componentRows.map((Z,De)=>u.createElement("div",{key:`${Z.id||De}-${De}`,className:"row",style:{padding:"6px 0",borderBottom:De<b.componentRows.length-1?"1px solid rgba(255,255,255,0.06)":"none",gap:8}},u.createElement("div",{style:{minWidth:0}},u.createElement("div",{style:{fontSize:13,fontWeight:500}},Z.name),Z.category&&u.createElement("div",{className:"muted",style:{fontSize:11}},Z.category)),u.createElement("span",{className:"muted",style:{fontSize:12,textAlign:"right",wordBreak:"break-all"}},"SN: ",Z.serialNumber||"-")))):u.createElement("div",{className:"muted",style:{fontSize:13}},"SN: ",u.createElement("strong",null,b.serialNumber)),b.note&&u.createElement("div",{className:"muted",style:{marginTop:8,fontSize:12}},b.note),((K=b.invoices)==null?void 0:K.length)>0&&u.createElement("div",{style:{marginTop:10,paddingTop:8,borderTop:"1px solid rgba(255,255,255,0.06)",display:"flex",flexDirection:"column",gap:4}},b.invoices.map(Z=>u.createElement("a",{key:`${b.id}-${Z.id}`,href:Z.url,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:5}},u.createElement(la,{size:13})," Számla: ",Z.label)))),u.createElement("div",{className:"row",style:{paddingTop:6,borderTop:"1px solid rgba(255,255,255,0.06)"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>mo(b)},u.createElement(Gd,{size:14})," Szerkesztés"),u.createElement("button",{className:"btn btn-ghost",onClick:()=>ai(b)},u.createElement(nE,{size:14})," Panasz"),!b.isAutoBuild&&u.createElement("button",{className:"btn btn-red",onClick:()=>q(b),title:"Törlés"},u.createElement(Mt,{size:14}))))})),u.createElement("div",{className:"card",style:{marginTop:18,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Garanciális panaszok (",r.length,")"),u.createElement("span",{className:"muted",style:{fontSize:13}},"Összes költség: ",u.createElement("strong",{className:"red"},Hr.toLocaleString("hu-HU")," Ft"))),r.length===0?u.createElement("div",{className:"muted"},"Még nincs rögzített garanciális panasz."):r.map(b=>u.createElement("div",{key:b.id,style:{padding:"8px 0",borderBottom:"1px solid var(--border)"}},u.createElement("div",{className:"row"},u.createElement("div",null,u.createElement("strong",null,b.partName),b.serialNumber&&b.serialNumber!=="-"&&u.createElement("span",{className:"muted",style:{marginLeft:8,fontSize:12}},"SN: ",b.serialNumber),b.replacementName&&u.createElement("div",{className:"green",style:{fontSize:12,marginTop:2}},"→ Új csere: ",u.createElement("strong",null,b.replacementName),b.replacementSn&&b.replacementSn!=="-"?` (SN: ${b.replacementSn})`:""),u.createElement("div",{className:"muted",style:{fontSize:12,marginTop:2}},"Megoldás: ",u.createElement("strong",null,b.resolutionType||"Egyéb"),b.solutionDetail?` — ${b.solutionDetail}`:"",b.createdAt?` • ${Zh(b.createdAt)}`:""),b.replacementInvoiceUrl&&u.createElement("div",{style:{marginTop:4}},u.createElement("a",{href:b.replacementInvoiceUrl,target:"_blank",rel:"noreferrer",style:{color:"#fb923c",fontSize:12,display:"inline-flex",alignItems:"center",gap:4}},u.createElement(la,{size:13})," Cserealkatrész számlája"))),u.createElement("div",{className:"row"},u.createElement("strong",{className:Number(b.cost||0)>0?"red":"green"},Number(b.cost||0).toLocaleString("hu-HU")," Ft"),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 8px"},onClick:()=>re(b),title:"Panasz törlése"},u.createElement(Mt,{size:13}))))))),G&&u.createElement("div",{onClick:()=>q(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:b=>b.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Garancia tétel törlése"),u.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>q(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13}},"Biztosan törlöd a garancia listából: ",u.createElement("strong",null,G.name),"?"),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>q(null)},"Mégse"),u.createElement("button",{className:"btn btn-red",onClick:vt},u.createElement(Mt,{size:14})," Törlés")))),ie&&u.createElement("div",{onClick:()=>re(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:b=>b.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Panasz törlése"),u.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>re(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13}},"Biztosan törlöd ezt a panaszt: ",u.createElement("strong",null,ie.partName),"?"),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>re(null)},"Mégse"),u.createElement("button",{className:"btn btn-red",onClick:nr},u.createElement(Mt,{size:14})," Törlés")))))}const La=[{key:"cpu",label:"Processzor",category:"Processzor",multi:!1},{key:"gpu",label:"Videókártya",category:"Videókártya",multi:!1},{key:"motherboard",label:"Alaplap",category:"Alaplap",multi:!1},{key:"ram",label:"Memória (RAM)",category:"Memória",multi:!0},{key:"storage",label:"Háttértár (SSD/HDD)",category:"Háttértár",multi:!0},{key:"psu",label:"Tápegység",category:"Tápegység",multi:!1},{key:"case",label:"Ház",category:"Ház",multi:!1},{key:"cooler",label:"Hűtő",category:"Hűtő",multi:!1}],nf={cpu:"",gpu:"",motherboard:"",psu:"",case:"",cooler:""},DE={ram:[""],storage:[""]};function ju(t){return!t||t==="-"||t==="Úton"||t==="Nincs"?null:t}function Va(t){return(t==null?void 0:t.status)==="Úton"||(t==null?void 0:t.arrived)===!1||(t==null?void 0:t.isArrived)===!1}function EL(t,e=new Set){return t?e.has(t.id)?!0:t.status!=="Eladva":!1}function rf(){return{cpu:"",gpu:"",motherboard:"",ram:[""],storage:[""],psu:"",case:"",cooler:""}}function wL({parts:t=[],plans:e=[],onPromoteToBuilder:n}){const[r,i]=P.useState(!1),[s,o]=P.useState(!1),[l,c]=P.useState(null),[d,f]=P.useState(""),[p,g]=P.useState(""),[T,N]=P.useState(""),[D,z]=P.useState(!1),[k,_]=P.useState(null),[A,L]=P.useState(""),[F,$]=P.useState(!1),[E,y]=P.useState(null),[w,S]=P.useState(""),[C,O]=P.useState(""),[I,je]=P.useState(""),[nt,_e]=P.useState(rf),[de,H]=P.useState({cpu:"",gpu:"",motherboard:"",ram:[""],storage:[""],psu:"",case:"",cooler:""}),[ne,ce]=P.useState([]),[ve,le]=P.useState(""),[be,Le]=P.useState("Egyéb"),[gt,Ie]=P.useState(""),[we,wn]=P.useState(!1),[Zn,Ge]=P.useState(""),[Pt,kt]=P.useState(null),[Qt,dt]=P.useState(nf),[Xt,zt]=P.useState(DE),jt=P.useMemo(()=>new Map((t||[]).map(x=>[x.id,x])),[t]),Yt=P.useMemo(()=>{const x=new Set((l==null?void 0:l.partIds)||[]);return(t||[]).filter(G=>EL(G,x))},[t,l]),Jt=P.useMemo(()=>{const x=Object.values(Qt).filter(Boolean);return Object.values(Xt).forEach(G=>{(G||[]).forEach(q=>{q&&x.push(q)})}),x},[Qt,Xt]),rt=P.useMemo(()=>{const x=new Map(Yt.map(G=>[G.id,G]));return Jt.map(G=>x.get(G)).filter(Boolean)},[Yt,Jt]),Ee=P.useMemo(()=>rt.reduce((x,G)=>x+Number(G.purchasePrice||0),0),[rt]),St=P.useMemo(()=>rt.filter(x=>Va(x)).length,[rt]),Rt=P.useMemo(()=>{const x=[];return La.forEach(G=>{if(G.multi){const q=nt[G.key]||[],ie=de[G.key]||[];q.forEach((re,he)=>{const qe=(re||"").trim();qe&&x.push({id:`theo-${G.key}-${he}`,name:qe,category:G.category,serialNumber:"Teoretikus",purchasePrice:Number(ie[he]||0),isTheoretical:!0,isOnTheWay:!1})})}else{const q=(nt[G.key]||"").trim();q&&x.push({id:`theo-${G.key}`,name:q,category:G.category,serialNumber:"Teoretikus",purchasePrice:Number(de[G.key]||0),isTheoretical:!0,isOnTheWay:!1})}}),ne.forEach((G,q)=>{x.push({id:G.id||`theo-extra-${q}`,name:G.name,category:G.category||"Egyéb",serialNumber:"Teoretikus",purchasePrice:Number(G.purchasePrice||0),isTheoretical:!0,isOnTheWay:!1})}),x},[nt,de,ne]),ht=P.useMemo(()=>Rt.reduce((x,G)=>x+Number(G.purchasePrice||0),0),[Rt]);function U(){c(null),f(""),g(""),N(""),L(""),dt(nf),zt(DE)}function X(){y(null),S(""),O(""),je(""),_e(rf()),H({cpu:"",gpu:"",motherboard:"",ram:[""],storage:[""],psu:"",case:"",cooler:""}),ce([]),le(""),Le("Egyéb"),Ie(""),Ge("")}function te(){U(),$(!1),o(!0)}function pe(){X(),o(!1),$(!0)}function Ce(x){if(x.isTheoretical){R(x);return}const G=new Set(x.partIds||[]),q=(t||[]).filter(xe=>G.has(xe.id)),ie={...nf},re={ram:[],storage:[]},he=new Set;La.forEach(xe=>{const Qe=q.filter(hn=>(hn.category||"").toLowerCase()===xe.category.toLowerCase());xe.multi?(Qe.forEach(hn=>{re[xe.key].push(hn.id),he.add(hn.id)}),re[xe.key].length===0&&re[xe.key].push("")):Qe[0]&&(ie[xe.key]=Qe[0].id,he.add(Qe[0].id))});const qe=q.filter(xe=>!he.has(xe.id));if(qe.length>0){const xe=re.storage.filter(Boolean);re.storage=[...xe,...qe.map(Qe=>Qe.id)]}$(!1),c(x),f(x.name||""),g(x.targetSellPrice!==null&&x.targetSellPrice!==void 0?String(x.targetSellPrice):""),N(x.note||""),dt(ie),zt(re),L(""),o(!0),window.scrollTo({top:0,behavior:"smooth"})}function R(x){const G=Array.isArray(x.partsSummary)?x.partsSummary:[],q=rf(),ie={cpu:"",gpu:"",motherboard:"",ram:[],storage:[],psu:"",case:"",cooler:""},re=[];G.forEach((he,qe)=>{const xe=La.find(Qe=>Qe.category.toLowerCase()===(he.category||"").toLowerCase());if(!xe){re.push({id:he.id||`ex-${qe}`,name:he.name,category:he.category||"Egyéb",purchasePrice:Number(he.purchasePrice||0)});return}xe.multi?(q[xe.key].push(he.name),ie[xe.key].push(he.purchasePrice!==void 0&&he.purchasePrice!==null?String(he.purchasePrice):"")):q[xe.key]?re.push({id:he.id||`ex-${qe}`,name:he.name,category:he.category||xe.category,purchasePrice:Number(he.purchasePrice||0)}):(q[xe.key]=he.name,ie[xe.key]=he.purchasePrice!==void 0&&he.purchasePrice!==null?String(he.purchasePrice):"")}),ie.ram.length===0&&(q.ram=[""],ie.ram=[""]),ie.storage.length===0&&(q.storage=[""],ie.storage=[""]),o(!1),y(x),S(x.name||""),O(x.targetSellPrice!==null&&x.targetSellPrice!==void 0?String(x.targetSellPrice):""),je(x.note||""),_e(q),H(ie),ce(re),Ge(""),$(!0),window.scrollTo({top:0,behavior:"smooth"})}function J(x,G){dt(q=>({...q,[x]:G}))}function ke(x,G,q){zt(ie=>{const re=[...ie[x]||[""]];return re[G]=q,{...ie,[x]:re}})}function me(x){zt(G=>({...G,[x]:[...G[x]||[""],""]}))}function it(x,G){zt(q=>{const ie=(q[x]||[""]).filter((re,he)=>he!==G);return{...q,[x]:ie.length?ie:[""]}})}function yt(x,G){_e(q=>({...q,[x]:G}))}function sn(x,G){H(q=>({...q,[x]:G}))}function ot(x,G,q){_e(ie=>{const re=[...ie[x]||[""]];return re[G]=q,{...ie,[x]:re}})}function cn(x,G,q){H(ie=>{const re=[...ie[x]||[""]];return re[G]=q,{...ie,[x]:re}})}function $n(x){_e(G=>({...G,[x]:[...G[x]||[""],""]})),H(G=>({...G,[x]:[...G[x]||[""],""]}))}function Re(x,G){_e(q=>{const ie=(q[x]||[""]).filter((re,he)=>he!==G);return{...q,[x]:ie.length?ie:[""]}}),H(q=>{const ie=(q[x]||[""]).filter((re,he)=>he!==G);return{...q,[x]:ie.length?ie:[""]}})}function dn(){if(!ve.trim())return;const x=gt.trim()===""?0:Number(gt);if(Number.isNaN(x)||x<0){Ge("Az egyedi tétel ára nem lehet negatív.");return}Ge(""),ce(G=>[...G,{id:`ex-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,name:ve.trim(),category:be.trim()||"Egyéb",purchasePrice:x}]),le(""),Ie("")}function Tn(x){ce(G=>G.filter(q=>q.id!==x))}function pr(x,G){return Yt.filter(q=>(q.category||"").toLowerCase()===x.toLowerCase()?q.id===G?!0:!Jt.includes(q.id):!1)}function Zt(x){const G=ju(x.serialNumber),q=G?` • SN: ${G}`:"",ie=Va(x)?" • ÚTON (érkezik)":x.status==="Beépítve"?" • Beépítve":"";if(r)return`${x.name}${q}${ie}`;const re=`${Number(x.purchasePrice||0).toLocaleString("hu-HU")} Ft`;return`${x.name} (${re}${q}${ie})`}async function er(x){if(x.preventDefault(),L(""),!d.trim()){L("Add meg a tervezett gép nevét.");return}if(rt.length===0){L("Válassz ki legalább egy alkatrészt a tervezethez.");return}const G=p.trim()===""?null:Number(p);if(G!==null&&(Number.isNaN(G)||G<0)){L("A cél eladási ár nem lehet negatív.");return}z(!0);try{const q=Date.now(),ie={name:d.trim(),isTheoretical:!1,partIds:rt.map(re=>re.id),partsSummary:rt.map(re=>({id:re.id,name:re.name,category:re.category||"",serialNumber:re.serialNumber||"",purchasePrice:Number(re.purchasePrice||0),isOnTheWay:Va(re),isTheoretical:!1})),totalCost:Ee,targetSellPrice:G,note:T.trim(),updatedAt:q};l?await Ot($e(ye,"build_plans",l.id),ie):await Fr(Wt(ye,"build_plans"),{...ie,createdAt:q}),U(),o(!1)}catch(q){console.error("Gépterv mentési hiba:",q),L(`Hiba mentés közben: ${(q==null?void 0:q.message)||"Ismeretlen hiba"}`)}finally{z(!1)}}async function gr(x){if(x.preventDefault(),Ge(""),!w.trim()){Ge("Add meg a teoretikus gép nevét.");return}if(Rt.length===0){Ge("Írj be legalább egy alkatrészt (nincs a rendszerben lévő tételt).");return}const G=C.trim()===""?null:Number(C);if(G!==null&&(Number.isNaN(G)||G<0)){Ge("A cél eladási ár nem lehet negatív.");return}wn(!0);try{const q=Date.now(),ie={name:w.trim(),isTheoretical:!0,partIds:[],partsSummary:Rt.map(re=>({id:re.id,name:re.name,category:re.category||"Egyéb",serialNumber:"Teoretikus",purchasePrice:Number(re.purchasePrice||0),isOnTheWay:!1,isTheoretical:!0})),totalCost:ht,targetSellPrice:G,note:I.trim(),updatedAt:q};E?await Ot($e(ye,"build_plans",E.id),ie):await Fr(Wt(ye,"build_plans"),{...ie,createdAt:q}),X(),$(!1)}catch(q){console.error("Teoretikus gép mentési hiba:",q),Ge(`Hiba mentés közben: ${(q==null?void 0:q.message)||"Ismeretlen hiba"}`)}finally{wn(!1)}}async function jr(){if(!Pt)return;const x=Pt;kt(null),_(x.id);try{await vs($e(ye,"build_plans",x.id)),(l==null?void 0:l.id)===x.id&&(U(),o(!1)),(E==null?void 0:E.id)===x.id&&(X(),$(!1))}finally{_(null)}}return u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:14,flexWrap:"wrap",gap:10}},u.createElement("div",null,u.createElement("h2",{style:{margin:0}},"Géptervező"),u.createElement("div",{className:"muted",style:{fontSize:12}},"Készletbeli / Úton lévő tételek mellett szabadon beírt teoretikus gépek tervezése is")),u.createElement("div",{className:"row",style:{flexWrap:"wrap"}},u.createElement("button",{type:"button",className:`btn ${r?"btn-orange":"btn-ghost"}`,onClick:()=>i(x=>!x),title:"Elrejti a beszerzési árakat és a profitot, a cél eladási ár látható marad"},r?u.createElement(WS,{size:16}):u.createElement(HS,{size:16}),r?"Demo mód: BE":"Demo mód"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{F?(X(),$(!1)):pe()}},F?u.createElement(Ze,{size:16}):u.createElement(zO,{size:16}),F?"Bezárás":"Teoretikus gép"),u.createElement("button",{type:"button",className:"btn btn-green",onClick:()=>{s?(U(),o(!1)):te()}},s?u.createElement(Ze,{size:16}):u.createElement(xn,{size:16}),s?"Bezárás":"Új gépterv"))),s&&u.createElement("form",{className:"card",onSubmit:er,style:{marginBottom:16}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},l?`Gépterv szerkesztése: ${l.name}`:"Új gép tervezése"),St>0&&u.createElement("span",{className:"badge badge-orange"},St," még érkező tétel kiválasztva")),u.createElement("div",{className:"grid-2",style:{marginBottom:14}},u.createElement("input",{placeholder:"Tervezett gép neve (pl. Ryzen 7500F + RX 7700 XT)",value:d,onChange:x=>f(x.target.value),required:!0}),u.createElement("input",{type:"number",min:"0",placeholder:"Cél eladási ár (Ft, opcionális)",value:p,onChange:x=>g(x.target.value)})),u.createElement("div",{style:{marginBottom:14}},u.createElement("input",{placeholder:"Megjegyzés a tervhez (pl. mikor érkezik a hiányzó alkatrész...)",value:T,onChange:x=>N(x.target.value)})),u.createElement("div",{className:"grid-2",style:{gap:12}},La.map(x=>{if(!x.multi){const q=Qt[x.key]||"",ie=pr(x.category,q),re=q?jt.get(q):null,he=ju(re==null?void 0:re.serialNumber);return u.createElement("div",{key:x.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("strong",null,x.label),u.createElement("span",{className:"muted",style:{fontSize:12}},ie.length," elérhető")),u.createElement("select",{value:q,onChange:qe=>J(x.key,qe.target.value)},u.createElement("option",{value:""},"-- Nincs kiválasztva --"),ie.map(qe=>u.createElement("option",{key:qe.id,value:qe.id},Zt(qe)))),he&&u.createElement("div",{className:"muted",style:{fontSize:11,marginTop:4}},"SN: ",u.createElement("strong",null,he)))}const G=Xt[x.key]||[""];return u.createElement("div",{key:x.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("strong",null,x.label),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"3px 8px",fontSize:12},onClick:()=>me(x.key)},u.createElement(xn,{size:12})," Modul / meghajtó")),G.map((q,ie)=>{const re=pr(x.category,q),he=q?jt.get(q):null,qe=ju(he==null?void 0:he.serialNumber);return u.createElement("div",{key:`${x.key}-${ie}`,style:{marginBottom:8}},u.createElement("div",{className:"row",style:{gap:6}},u.createElement("select",{value:q,onChange:xe=>ke(x.key,ie,xe.target.value)},u.createElement("option",{value:""},"-- Válassz ",x.label.toLowerCase()," --"),re.map(xe=>u.createElement("option",{key:xe.id,value:xe.id},Zt(xe)))),G.length>1&&u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"6px 8px"},onClick:()=>it(x.key,ie),title:"Slot törlése"},u.createElement(Mt,{size:13}))),qe&&u.createElement("div",{className:"muted",style:{fontSize:11,marginTop:3}},"SN: ",u.createElement("strong",null,qe)))}))})),!r&&u.createElement("div",{style:{marginTop:14,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.03)"}},u.createElement("div",{className:"row"},u.createElement("strong",null,"Tervezett bekerülési ár:"),u.createElement("strong",{style:{fontSize:16,color:"#60a5fa"}},Ee.toLocaleString("hu-HU")," Ft")),p.trim()!==""&&!Number.isNaN(Number(p))&&u.createElement("div",{className:"row",style:{marginTop:6,fontSize:13}},u.createElement("span",{className:"muted"},"Tervezett profit:"),u.createElement("strong",{className:Number(p)-Ee>=0?"green":"red"},Number(p)-Ee>=0?"+":"",(Number(p)-Ee).toLocaleString("hu-HU")," Ft"))),A&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},A),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:D},D?"Mentés...":l?"Terv módosítása":"Terv mentése"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{U(),o(!1)}},"Mégse"))),F&&u.createElement("form",{className:"card",onSubmit:gr,style:{marginBottom:16}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},E?`Teoretikus gép szerkesztése: ${E.name}`:"Teoretikus gép (rendszerben még nem lévő alkatrészekkel)"),u.createElement("span",{className:"badge badge-purple"},"Teoretikus")),u.createElement("div",{className:"grid-2",style:{marginBottom:14}},u.createElement("input",{placeholder:"Teoretikus gép neve (pl. RX 9070 XT teszt build)",value:w,onChange:x=>S(x.target.value),required:!0}),u.createElement("input",{type:"number",min:"0",placeholder:"Cél eladási ár (Ft, opcionális)",value:C,onChange:x=>O(x.target.value)})),u.createElement("div",{style:{marginBottom:14}},u.createElement("input",{placeholder:"Megjegyzés (pl. becsült piaci árak, várható megjelenés...)",value:I,onChange:x=>je(x.target.value)})),u.createElement("div",{className:"grid-2",style:{gap:12}},La.map(x=>{if(!x.multi)return u.createElement("div",{key:x.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("strong",null,x.label),u.createElement("span",{className:"muted",style:{fontSize:11}},"Szabadon beírható")),u.createElement("input",{placeholder:`${x.label} neve (pl. Ryzen 7 9800X3D)`,value:nt[x.key]||"",onChange:ie=>yt(x.key,ie.target.value),style:{marginBottom:r?0:6}}),!r&&u.createElement("input",{type:"number",min:"0",placeholder:"Becsült ár (Ft, opcionális)",value:de[x.key]||"",onChange:ie=>sn(x.key,ie.target.value)}));const G=nt[x.key]||[""],q=de[x.key]||[""];return u.createElement("div",{key:x.key,style:{padding:10,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"row",style:{marginBottom:6}},u.createElement("strong",null,x.label),u.createElement("button",{type:"button",className:"btn btn-ghost",style:{padding:"3px 8px",fontSize:12},onClick:()=>$n(x.key)},u.createElement(xn,{size:12})," Modul / meghajtó")),G.map((ie,re)=>u.createElement("div",{key:`${x.key}-${re}`,style:{marginBottom:8}},u.createElement("div",{className:"row",style:{gap:6,marginBottom:r?0:4}},u.createElement("input",{placeholder:`${x.label} #${re+1} neve`,value:ie,onChange:he=>ot(x.key,re,he.target.value)}),G.length>1&&u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"6px 8px"},onClick:()=>Re(x.key,re),title:"Slot törlése"},u.createElement(Mt,{size:13}))),!r&&u.createElement("input",{type:"number",min:"0",placeholder:"Becsült ár (Ft, opcionális)",value:q[re]||"",onChange:he=>cn(x.key,re,he.target.value)}))))})),u.createElement("div",{style:{marginTop:12,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.02)"}},u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:8}},"További egyedi / teoretikus tétel hozzáadása"),u.createElement("div",{className:"grid-2",style:{gap:8}},u.createElement("input",{placeholder:"Tétel neve (pl. egyedi kábel, ventilátor)",value:ve,onChange:x=>le(x.target.value)}),u.createElement("input",{placeholder:"Kategória (pl. Egyéb, Hűtő)",value:be,onChange:x=>Le(x.target.value)}),!r&&u.createElement("input",{type:"number",min:"0",placeholder:"Becsült ár (Ft, opcionális)",value:gt,onChange:x=>Ie(x.target.value)}),u.createElement("div",{style:{display:"flex",alignItems:"center"}},u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:dn,disabled:!ve.trim()},u.createElement(xn,{size:14})," Tétel felvétele"))),ne.length>0&&u.createElement("div",{style:{marginTop:10,display:"flex",flexDirection:"column",gap:6}},ne.map(x=>u.createElement("div",{key:x.id,className:"row",style:{padding:"6px 10px",borderRadius:6,border:"1px solid var(--border)",fontSize:13}},u.createElement("span",null,u.createElement("strong",null,x.name)," ",u.createElement("span",{className:"muted"},"(",x.category,")")),u.createElement("div",{className:"row",style:{gap:8}},!r&&u.createElement("span",null,Number(x.purchasePrice||0).toLocaleString("hu-HU")," Ft"),u.createElement("button",{type:"button",className:"btn btn-red",style:{padding:"4px 7px"},onClick:()=>Tn(x.id)},u.createElement(Mt,{size:12}))))))),!r&&u.createElement("div",{style:{marginTop:14,padding:12,borderRadius:8,border:"1px solid var(--border)",background:"rgba(255,255,255,0.03)"}},u.createElement("div",{className:"row"},u.createElement("strong",null,"Teoretikus bekerülési ár:"),u.createElement("strong",{style:{fontSize:16,color:"#c084fc"}},ht.toLocaleString("hu-HU")," Ft")),C.trim()!==""&&!Number.isNaN(Number(C))&&u.createElement("div",{className:"row",style:{marginTop:6,fontSize:13}},u.createElement("span",{className:"muted"},"Tervezett profit:"),u.createElement("strong",{className:Number(C)-ht>=0?"green":"red"},Number(C)-ht>=0?"+":"",(Number(C)-ht).toLocaleString("hu-HU")," Ft"))),Zn&&u.createElement("div",{className:"red",style:{marginTop:8,fontSize:13}},Zn),u.createElement("div",{className:"row",style:{marginTop:12}},u.createElement("button",{className:"btn btn-green",type:"submit",disabled:we},we?"Mentés...":E?"Teoretikus gép módosítása":"Teoretikus gép mentése"),u.createElement("button",{type:"button",className:"btn btn-ghost",onClick:()=>{X(),$(!1)}},"Mégse"))),(e||[]).length===0?u.createElement("div",{className:"card"},u.createElement("div",{className:"muted"},"Még nincs elmentett gépterv. Kattints az „Új gépterv” vagy a „Teoretikus gép” gombra!")):u.createElement("div",{className:"grid-2"},(e||[]).map(x=>{const G=Array.isArray(x.partsSummary)?x.partsSummary:[],q=Number(x.totalCost||0),ie=x.targetSellPrice!==null&&x.targetSellPrice!==void 0?Number(x.targetSellPrice):null,re=ie!==null?ie-q:null,he=!!x.isTheoretical,qe=he?0:G.filter(Qe=>{const hn=jt.get(Qe.id);return hn?Va(hn):!!Qe.isOnTheWay}).length,xe=r?1:re!==null?3:ie!==null?2:1;return u.createElement("div",{className:"card",key:x.id,style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:12,borderRadius:12}},u.createElement("div",null,u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("div",{className:"row",style:{gap:8}},u.createElement(td,{size:18,color:he?"#c084fc":"#60a5fa"}),u.createElement("strong",{style:{fontSize:16}},x.name)),u.createElement("div",{className:"row"},he?u.createElement("span",{className:"badge badge-purple"},"Teoretikus"):qe>0?u.createElement("span",{className:"badge badge-orange"},u.createElement(jS,{size:11,style:{marginRight:3,verticalAlign:"middle"}}),qe," még érkező"):u.createElement("span",{className:"badge badge-green"},"Mind készleten / beépíthető"))),(!r||ie!==null)&&u.createElement("div",{style:{display:"grid",gridTemplateColumns:xe>1?`repeat(${xe}, 1fr)`:"1fr",gap:8,padding:10,borderRadius:8,background:"rgba(255, 255, 255, 0.03)",border:"1px solid var(--border)",marginBottom:12}},!r&&u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:11}},he?"Teoretikus bekerülés":"Tervezett bekerülés"),u.createElement("strong",{style:{fontSize:13}},q.toLocaleString("hu-HU")," Ft")),ie!==null&&u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:11}},"Cél eladási ár"),u.createElement("strong",{style:{fontSize:13,color:"#60a5fa"}},ie.toLocaleString("hu-HU")," Ft")),!r&&re!==null&&u.createElement("div",null,u.createElement("div",{className:"muted",style:{fontSize:11}},"Tervezett profit"),u.createElement("strong",{style:{fontSize:13},className:re>=0?"green":"red"},re>=0?"+":"",re.toLocaleString("hu-HU")," Ft"))),x.note&&u.createElement("div",{className:"muted",style:{fontSize:12,marginBottom:8}},x.note),G.length>0&&u.createElement("div",{style:{display:"flex",flexDirection:"column"}},G.map((Qe,hn)=>{const yr=jt.get(Qe.id),Hr=!he&&(yr?Va(yr):!!Qe.isOnTheWay),tr=he?null:ju((yr==null?void 0:yr.serialNumber)||Qe.serialNumber);return u.createElement("div",{key:`${Qe.id||hn}-${hn}`,className:"row",style:{padding:"6px 0",borderBottom:hn<G.length-1?"1px solid rgba(255,255,255,0.06)":"none",gap:8}},u.createElement("div",{style:{minWidth:0}},u.createElement("div",{className:"row",style:{gap:8,justifyContent:"flex-start"}},Qe.category&&u.createElement("span",{className:"badge badge-indigo",style:{fontSize:11,padding:"2px 7px",flexShrink:0}},Qe.category),u.createElement("span",{style:{fontSize:13,overflow:"hidden",textOverflow:"ellipsis"}},Qe.name),Hr&&u.createElement("span",{className:"badge badge-orange",style:{fontSize:10}},"Úton")),tr&&u.createElement("div",{className:"muted",style:{fontSize:11,marginTop:2}},"SN: ",u.createElement("strong",null,tr))),!r&&u.createElement("span",{className:"muted",style:{fontSize:13,whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"}},Number(Qe.purchasePrice||0).toLocaleString("hu-HU")," Ft"))}))),u.createElement("div",{className:"row",style:{paddingTop:6,borderTop:"1px solid rgba(255,255,255,0.06)"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>Ce(x)},u.createElement(Gd,{size:14})," Szerkesztés"),!he&&typeof n=="function"&&u.createElement("button",{type:"button",className:"btn btn-green",onClick:()=>n(x)},u.createElement(PO,{size:14})," Gépépítőbe"),u.createElement("button",{className:"btn btn-red",disabled:k===x.id,onClick:()=>kt(x),title:"Terv törlése"},u.createElement(Mt,{size:14})," ",k===x.id?"Törlés...":"Törlés")))})),Pt&&u.createElement("div",{onClick:()=>kt(null),style:{position:"fixed",inset:0,background:"rgba(0, 0, 0, 0.7)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:1e3}},u.createElement("div",{className:"card",onClick:x=>x.stopPropagation(),style:{width:"100%",maxWidth:420,margin:0,borderRadius:12}},u.createElement("div",{className:"row",style:{marginBottom:10}},u.createElement("h3",{style:{margin:0}},"Gépterv törlése"),u.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>kt(null)},u.createElement(Ze,{size:16}))),u.createElement("div",{style:{fontSize:13}},"Biztosan törlöd ezt a tervet: ",u.createElement("strong",null,Pt.name),"?",u.createElement("div",{className:"muted",style:{marginTop:6,fontSize:12}},"A készletben lévő alkatrészek nem változnak.")),u.createElement("div",{className:"row",style:{marginTop:14,justifyContent:"flex-end"}},u.createElement("button",{className:"btn btn-ghost",onClick:()=>kt(null)},"Mégse"),u.createElement("button",{className:"btn btn-red",onClick:jr},u.createElement(Mt,{size:14})," Törlés")))))}const OE=["fabianbal500@gmail.com","beastmaster0626@gmail.com"],ME="BJ79MZmer9zzmvoX50NQuZLqISBudcwByd04Ah4W-O6io4iRebliNerHzMgRX_aOfzXwuQoJpBJTf72e8cdps-w";function TL(){const[t,e]=P.useState([]),[n,r]=P.useState(null),[i,s]=P.useState(!1),[o,l]=P.useState(""),[c,d]=P.useState(""),[f,p]=P.useState(""),[g,T]=P.useState([]),[N,D]=P.useState([]),[z,k]=P.useState([]),[_,A]=P.useState([]),[L,F]=P.useState("inventory"),[$,E]=P.useState([]),[y,w]=P.useState([]),[S,C]=P.useState([]),[O,I]=P.useState([]);P.useEffect(()=>{const de=PN(Yh,async H=>{H&&OE.includes((H.email||"").toLowerCase())?(r(H),await je(H.email.toLowerCase())):r(null),s(!0)});return()=>de()},[]),P.useEffect(()=>{if(!n)return;const de=fi(di(Wt(ye,"parts"),hi("createdAt","desc")),Ie=>{E(Ie.docs.map(we=>({id:we.id,...we.data()})))}),H=fi(di(Wt(ye,"builds"),hi("createdAt","desc")),Ie=>{w(Ie.docs.map(we=>({id:we.id,...we.data()})))}),ne=fi(di(Wt(ye,"deal_watches"),hi("createdAt","desc")),Ie=>{C(Ie.docs.map(we=>({id:we.id,...we.data()})))}),ce=fi(di(Wt(ye,"found_deals"),hi("foundAt","desc")),Ie=>{I(Ie.docs.map(we=>({id:we.id,...we.data()})))}),ve=fi(di(Wt(ye,"card_expenses"),hi("createdAt","desc")),Ie=>{e(Ie.docs.map(we=>({id:we.id,...we.data()})))}),le=fi(di(Wt(ye,"sales_log"),hi("soldAt","desc")),Ie=>{T(Ie.docs.map(we=>({id:we.id,...we.data()})))}),be=fi(di(Wt(ye,"warranty_items"),hi("soldAt","desc")),Ie=>{D(Ie.docs.map(we=>({id:we.id,...we.data()})))}),Le=fi(di(Wt(ye,"warranty_complaints"),hi("createdAt","desc")),Ie=>{k(Ie.docs.map(we=>({id:we.id,...we.data()})))}),gt=fi(di(Wt(ye,"build_plans"),hi("createdAt","desc")),Ie=>{A(Ie.docs.map(we=>({id:we.id,...we.data()})))});return()=>{de(),H(),ne(),ce(),ve(),le(),be(),Le(),gt()}},[n]);async function je(de){try{if(!("Notification"in window)||await Notification.requestPermission()!=="granted")return;const ne=await rL();if(!ne||!ME)return;const ce=await navigator.serviceWorker.register("/firebase-messaging-sw.js"),ve=await bO(ne,{vapidKey:ME,serviceWorkerRegistration:ce});if(ve){const le=de.replace(/[^a-z0-9]/g,"_");await Im($e(ye,"device_tokens",le),{email:de,token:ve,updatedAt:tD()},{merge:!0})}}catch(H){console.warn("Push token regisztrációs hiba:",H)}}async function nt(de){de.preventDefault(),p("");const H=o.trim().toLowerCase();if(!OE.includes(H)){p("Ez az e-mail cím nincs engedélyezve.");return}try{await AN(Yh,H,c)}catch{p("Hibás e-mail vagy jelszó.")}}if(!i)return null;if(!n)return u.createElement("div",{style:{maxWidth:380,margin:"80px auto",padding:16}},u.createElement("form",{className:"card",onSubmit:nt},u.createElement("div",{style:{textAlign:"center",marginBottom:16}},u.createElement(td,{size:40,color:"#3b82f6"}),u.createElement("h2",{style:{margin:"8px 0 4px"}},"PC Bolt Manager"),u.createElement("div",{className:"muted"},"Zártkörű Webes Készlet & Deal Hunter")),u.createElement("div",{style:{display:"flex",flexDirection:"column",gap:10}},u.createElement("input",{type:"email",placeholder:"E-mail cím",value:o,onChange:de=>l(de.target.value),required:!0}),u.createElement("input",{type:"password",placeholder:"Jelszó",value:c,onChange:de=>d(de.target.value),required:!0}),f&&u.createElement("div",{className:"red",style:{fontSize:13}},f),u.createElement("button",{className:"btn",type:"submit",style:{justifyContent:"center",padding:11}},"Belépés"))));const _e=[{id:"inventory",label:"Készlet",icon:VO},{id:"builder",label:"Gépépítő",icon:$O},{id:"planner",label:"Géptervező",icon:RO},{id:"finance",label:"Pénzügy",icon:BO},{id:"warranty",label:"Garancia",icon:KS},{id:"deals",label:"Deal Hunter",icon:qS}];return u.createElement("div",{className:"app-shell"},u.createElement("style",null,`
        @media (max-width: 767px) {
          .main-content {
            padding-bottom: 84px !important;
          }
          .mobile-bottom-nav {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            align-items: center !important;
            justify-content: flex-start !important;
            gap: 6px !important;
            padding: 0 8px !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            -webkit-overflow-scrolling: touch;
          }
          .mobile-bottom-nav::-webkit-scrollbar {
            display: none;
          }
          .mobile-bottom-nav button {
            flex: 0 0 auto !important;
            min-width: 82px !important;
            padding: 10px 10px !important;
            white-space: nowrap !important;
          }
        }
      `),u.createElement("aside",{className:"desktop-sidebar"},u.createElement("div",{className:"row",style:{marginBottom:12}},u.createElement("strong",{style:{display:"flex",alignItems:"center",gap:8}},u.createElement(td,{size:20,color:"#3b82f6"})," PC Bolt"),u.createElement("button",{className:"btn btn-ghost",style:{padding:6},onClick:()=>RN(Yh),title:"Kilépés"},u.createElement(MO,{size:16}))),_e.map(de=>{const H=de.icon;return u.createElement("button",{key:de.id,className:L===de.id?"active":"",onClick:()=>F(de.id)},u.createElement(H,{size:18})," ",de.label)})),u.createElement("main",{className:"main-content"},L==="inventory"&&u.createElement(oL,{parts:$,userEmail:n.email}),L==="builder"&&u.createElement(dL,{parts:$,builds:y}),L==="planner"&&u.createElement(wL,{parts:$,plans:_,onPromoteToBuilder:async de=>{const H=Array.from(new Set(de.partIds||[])),ne=$.filter(le=>H.includes(le.id)&&le.status==="Készleten"&&!le.buildId);if(ne.length===0)return;const ce=ne.reduce((le,be)=>le+Number(be.purchasePrice||0),0),ve=await Fr(Wt(ye,"builds"),{name:de.name,partIds:ne.map(le=>le.id),partsSummary:ne.map(le=>({id:le.id,name:le.name,category:le.category||"",serialNumber:le.serialNumber||"",purchasePrice:Number(le.purchasePrice||0),invoiceFileUrl:le.invoiceFileUrl||null})),totalCost:ce,status:"Összerakva",soldPrice:null,soldAt:null,createdAt:Date.now()});await Promise.all(ne.map(le=>Ot($e(ye,"parts",le.id),{buildId:ve.id,status:"Beépítve",soldAt:null,soldPrice:null}))),F("builder")}}),L==="finance"&&u.createElement(mL,{parts:$,builds:y,cardExpenses:t,manualSales:g,warrantyComplaints:z,userEmail:n.email}),L==="warranty"&&u.createElement(_L,{parts:$,builds:y,warrantyItems:N,warrantyComplaints:z,userEmail:n.email}),L==="deals"&&u.createElement(gL,{dealWatches:S,foundDeals:O})),u.createElement("nav",{className:"mobile-bottom-nav"},_e.map(de=>{const H=de.icon;return u.createElement("button",{key:de.id,className:L===de.id?"active":"",onClick:()=>F(de.id)},u.createElement(H,{size:20}),u.createElement("span",null,de.label))})))}sf.createRoot(document.getElementById("root")).render(u.createElement(u.StrictMode,null,u.createElement(TL,null)));
