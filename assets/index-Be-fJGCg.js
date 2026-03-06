(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var ed={exports:{}},wo={};var R0;function AS(){if(R0)return wo;R0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:c}}return wo.Fragment=e,wo.jsx=i,wo.jsxs=i,wo}var C0;function RS(){return C0||(C0=1,ed.exports=AS()),ed.exports}var O=RS(),nd={exports:{}},se={};var w0;function CS(){if(w0)return se;w0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),g=Symbol.iterator;function M(B){return B===null||typeof B!="object"?null:(B=g&&B[g]||B["@@iterator"],typeof B=="function"?B:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,y={};function x(B,Y,vt){this.props=B,this.context=Y,this.refs=y,this.updater=vt||T}x.prototype.isReactComponent={},x.prototype.setState=function(B,Y){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,Y,"setState")},x.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function C(){}C.prototype=x.prototype;function L(B,Y,vt){this.props=B,this.context=Y,this.refs=y,this.updater=vt||T}var U=L.prototype=new C;U.constructor=L,w(U,x.prototype),U.isPureReactComponent=!0;var V=Array.isArray;function F(){}var N={H:null,A:null,T:null,S:null},b=Object.prototype.hasOwnProperty;function D(B,Y,vt){var Rt=vt.ref;return{$$typeof:o,type:B,key:Y,ref:Rt!==void 0?Rt:null,props:vt}}function st(B,Y){return D(B.type,Y,B.props)}function G(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function K(B){var Y={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(vt){return Y[vt]})}var rt=/\/+/g;function ut(B,Y){return typeof B=="object"&&B!==null&&B.key!=null?K(""+B.key):Y.toString(36)}function et(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(F,F):(B.status="pending",B.then(function(Y){B.status==="pending"&&(B.status="fulfilled",B.value=Y)},function(Y){B.status==="pending"&&(B.status="rejected",B.reason=Y)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function z(B,Y,vt,Rt,Bt){var it=typeof B;(it==="undefined"||it==="boolean")&&(B=null);var xt=!1;if(B===null)xt=!0;else switch(it){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(B.$$typeof){case o:case e:xt=!0;break;case v:return xt=B._init,z(xt(B._payload),Y,vt,Rt,Bt)}}if(xt)return Bt=Bt(B),xt=Rt===""?"."+ut(B,0):Rt,V(Bt)?(vt="",xt!=null&&(vt=xt.replace(rt,"$&/")+"/"),z(Bt,Y,vt,"",function(Kt){return Kt})):Bt!=null&&(G(Bt)&&(Bt=st(Bt,vt+(Bt.key==null||B&&B.key===Bt.key?"":(""+Bt.key).replace(rt,"$&/")+"/")+xt)),Y.push(Bt)),1;xt=0;var Tt=Rt===""?".":Rt+":";if(V(B))for(var kt=0;kt<B.length;kt++)Rt=B[kt],it=Tt+ut(Rt,kt),xt+=z(Rt,Y,vt,it,Bt);else if(kt=M(B),typeof kt=="function")for(B=kt.call(B),kt=0;!(Rt=B.next()).done;)Rt=Rt.value,it=Tt+ut(Rt,kt++),xt+=z(Rt,Y,vt,it,Bt);else if(it==="object"){if(typeof B.then=="function")return z(et(B),Y,vt,Rt,Bt);throw Y=String(B),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return xt}function I(B,Y,vt){if(B==null)return B;var Rt=[],Bt=0;return z(B,Rt,"","",function(it){return Y.call(vt,it,Bt++)}),Rt}function ct(B){if(B._status===-1){var Y=B._result;Y=Y(),Y.then(function(vt){(B._status===0||B._status===-1)&&(B._status=1,B._result=vt)},function(vt){(B._status===0||B._status===-1)&&(B._status=2,B._result=vt)}),B._status===-1&&(B._status=0,B._result=Y)}if(B._status===1)return B._result.default;throw B._result}var pt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)},bt={map:I,forEach:function(B,Y,vt){I(B,function(){Y.apply(this,arguments)},vt)},count:function(B){var Y=0;return I(B,function(){Y++}),Y},toArray:function(B){return I(B,function(Y){return Y})||[]},only:function(B){if(!G(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return se.Activity=S,se.Children=bt,se.Component=x,se.Fragment=i,se.Profiler=l,se.PureComponent=L,se.StrictMode=r,se.Suspense=m,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,se.__COMPILER_RUNTIME={__proto__:null,c:function(B){return N.H.useMemoCache(B)}},se.cache=function(B){return function(){return B.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(B,Y,vt){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var Rt=w({},B.props),Bt=B.key;if(Y!=null)for(it in Y.key!==void 0&&(Bt=""+Y.key),Y)!b.call(Y,it)||it==="key"||it==="__self"||it==="__source"||it==="ref"&&Y.ref===void 0||(Rt[it]=Y[it]);var it=arguments.length-2;if(it===1)Rt.children=vt;else if(1<it){for(var xt=Array(it),Tt=0;Tt<it;Tt++)xt[Tt]=arguments[Tt+2];Rt.children=xt}return D(B.type,Bt,Rt)},se.createContext=function(B){return B={$$typeof:d,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:c,_context:B},B},se.createElement=function(B,Y,vt){var Rt,Bt={},it=null;if(Y!=null)for(Rt in Y.key!==void 0&&(it=""+Y.key),Y)b.call(Y,Rt)&&Rt!=="key"&&Rt!=="__self"&&Rt!=="__source"&&(Bt[Rt]=Y[Rt]);var xt=arguments.length-2;if(xt===1)Bt.children=vt;else if(1<xt){for(var Tt=Array(xt),kt=0;kt<xt;kt++)Tt[kt]=arguments[kt+2];Bt.children=Tt}if(B&&B.defaultProps)for(Rt in xt=B.defaultProps,xt)Bt[Rt]===void 0&&(Bt[Rt]=xt[Rt]);return D(B,it,Bt)},se.createRef=function(){return{current:null}},se.forwardRef=function(B){return{$$typeof:p,render:B}},se.isValidElement=G,se.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:ct}},se.memo=function(B,Y){return{$$typeof:h,type:B,compare:Y===void 0?null:Y}},se.startTransition=function(B){var Y=N.T,vt={};N.T=vt;try{var Rt=B(),Bt=N.S;Bt!==null&&Bt(vt,Rt),typeof Rt=="object"&&Rt!==null&&typeof Rt.then=="function"&&Rt.then(F,pt)}catch(it){pt(it)}finally{Y!==null&&vt.types!==null&&(Y.types=vt.types),N.T=Y}},se.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},se.use=function(B){return N.H.use(B)},se.useActionState=function(B,Y,vt){return N.H.useActionState(B,Y,vt)},se.useCallback=function(B,Y){return N.H.useCallback(B,Y)},se.useContext=function(B){return N.H.useContext(B)},se.useDebugValue=function(){},se.useDeferredValue=function(B,Y){return N.H.useDeferredValue(B,Y)},se.useEffect=function(B,Y){return N.H.useEffect(B,Y)},se.useEffectEvent=function(B){return N.H.useEffectEvent(B)},se.useId=function(){return N.H.useId()},se.useImperativeHandle=function(B,Y,vt){return N.H.useImperativeHandle(B,Y,vt)},se.useInsertionEffect=function(B,Y){return N.H.useInsertionEffect(B,Y)},se.useLayoutEffect=function(B,Y){return N.H.useLayoutEffect(B,Y)},se.useMemo=function(B,Y){return N.H.useMemo(B,Y)},se.useOptimistic=function(B,Y){return N.H.useOptimistic(B,Y)},se.useReducer=function(B,Y,vt){return N.H.useReducer(B,Y,vt)},se.useRef=function(B){return N.H.useRef(B)},se.useState=function(B){return N.H.useState(B)},se.useSyncExternalStore=function(B,Y,vt){return N.H.useSyncExternalStore(B,Y,vt)},se.useTransition=function(){return N.H.useTransition()},se.version="19.2.4",se}var D0;function Oh(){return D0||(D0=1,nd.exports=CS()),nd.exports}var xn=Oh(),id={exports:{}},Do={},ad={exports:{}},rd={};var U0;function wS(){return U0||(U0=1,(function(o){function e(z,I){var ct=z.length;z.push(I);t:for(;0<ct;){var pt=ct-1>>>1,bt=z[pt];if(0<l(bt,I))z[pt]=I,z[ct]=bt,ct=pt;else break t}}function i(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var I=z[0],ct=z.pop();if(ct!==I){z[0]=ct;t:for(var pt=0,bt=z.length,B=bt>>>1;pt<B;){var Y=2*(pt+1)-1,vt=z[Y],Rt=Y+1,Bt=z[Rt];if(0>l(vt,ct))Rt<bt&&0>l(Bt,vt)?(z[pt]=Bt,z[Rt]=ct,pt=Rt):(z[pt]=vt,z[Y]=ct,pt=Y);else if(Rt<bt&&0>l(Bt,ct))z[pt]=Bt,z[Rt]=ct,pt=Rt;else break t}}return I}function l(z,I){var ct=z.sortIndex-I.sortIndex;return ct!==0?ct:z.id-I.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,p=d.now();o.unstable_now=function(){return d.now()-p}}var m=[],h=[],v=1,S=null,g=3,M=!1,T=!1,w=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function U(z){for(var I=i(h);I!==null;){if(I.callback===null)r(h);else if(I.startTime<=z)r(h),I.sortIndex=I.expirationTime,e(m,I);else break;I=i(h)}}function V(z){if(w=!1,U(z),!T)if(i(m)!==null)T=!0,F||(F=!0,K());else{var I=i(h);I!==null&&et(V,I.startTime-z)}}var F=!1,N=-1,b=5,D=-1;function st(){return y?!0:!(o.unstable_now()-D<b)}function G(){if(y=!1,F){var z=o.unstable_now();D=z;var I=!0;try{t:{T=!1,w&&(w=!1,C(N),N=-1),M=!0;var ct=g;try{e:{for(U(z),S=i(m);S!==null&&!(S.expirationTime>z&&st());){var pt=S.callback;if(typeof pt=="function"){S.callback=null,g=S.priorityLevel;var bt=pt(S.expirationTime<=z);if(z=o.unstable_now(),typeof bt=="function"){S.callback=bt,U(z),I=!0;break e}S===i(m)&&r(m),U(z)}else r(m);S=i(m)}if(S!==null)I=!0;else{var B=i(h);B!==null&&et(V,B.startTime-z),I=!1}}break t}finally{S=null,g=ct,M=!1}I=void 0}}finally{I?K():F=!1}}}var K;if(typeof L=="function")K=function(){L(G)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,ut=rt.port2;rt.port1.onmessage=G,K=function(){ut.postMessage(null)}}else K=function(){x(G,0)};function et(z,I){N=x(function(){z(o.unstable_now())},I)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(z){z.callback=null},o.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<z?Math.floor(1e3/z):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(z){switch(g){case 1:case 2:case 3:var I=3;break;default:I=g}var ct=g;g=I;try{return z()}finally{g=ct}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(z,I){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var ct=g;g=z;try{return I()}finally{g=ct}},o.unstable_scheduleCallback=function(z,I,ct){var pt=o.unstable_now();switch(typeof ct=="object"&&ct!==null?(ct=ct.delay,ct=typeof ct=="number"&&0<ct?pt+ct:pt):ct=pt,z){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=ct+bt,z={id:v++,callback:I,priorityLevel:z,startTime:ct,expirationTime:bt,sortIndex:-1},ct>pt?(z.sortIndex=ct,e(h,z),i(m)===null&&z===i(h)&&(w?(C(N),N=-1):w=!0,et(V,ct-pt))):(z.sortIndex=bt,e(m,z),T||M||(T=!0,F||(F=!0,K()))),z},o.unstable_shouldYield=st,o.unstable_wrapCallback=function(z){var I=g;return function(){var ct=g;g=I;try{return z.apply(this,arguments)}finally{g=ct}}}})(rd)),rd}var L0;function DS(){return L0||(L0=1,ad.exports=wS()),ad.exports}var sd={exports:{}},An={};var N0;function US(){if(N0)return An;N0=1;var o=Oh();function e(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)h+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,h,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:""+S,children:m,containerInfo:h,implementation:v}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,An.createPortal=function(m,h){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return c(m,h,null,v)},An.flushSync=function(m){var h=d.T,v=r.p;try{if(d.T=null,r.p=2,m)return m()}finally{d.T=h,r.p=v,r.d.f()}},An.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,r.d.C(m,h))},An.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},An.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var v=h.as,S=p(v,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,M=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;v==="style"?r.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:S,integrity:g,fetchPriority:M}):v==="script"&&r.d.X(m,{crossOrigin:S,integrity:g,fetchPriority:M,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},An.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var v=p(h.as,h.crossOrigin);r.d.M(m,{crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&r.d.M(m)},An.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var v=h.as,S=p(v,h.crossOrigin);r.d.L(m,v,{crossOrigin:S,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},An.preloadModule=function(m,h){if(typeof m=="string")if(h){var v=p(h.as,h.crossOrigin);r.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else r.d.m(m)},An.requestFormReset=function(m){r.d.r(m)},An.unstable_batchedUpdates=function(m,h){return m(h)},An.useFormState=function(m,h,v){return d.H.useFormState(m,h,v)},An.useFormStatus=function(){return d.H.useHostTransitionStatus()},An.version="19.2.4",An}var O0;function LS(){if(O0)return sd.exports;O0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),sd.exports=US(),sd.exports}var P0;function NS(){if(P0)return Do;P0=1;var o=DS(),e=Oh(),i=LS();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(r(188))}function h(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===s)return m(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var _=!1,A=u.child;A;){if(A===a){_=!0,a=u,s=f;break}if(A===s){_=!0,s=u,a=f;break}A=A.sibling}if(!_){for(A=f.child;A;){if(A===a){_=!0,a=f,s=u;break}if(A===s){_=!0,s=f,a=u;break}A=A.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var S=Object.assign,g=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),C=Symbol.for("react.consumer"),L=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),st=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function K(t){return t===null||typeof t!="object"?null:(t=G&&t[G]||t["@@iterator"],typeof t=="function"?t:null)}var rt=Symbol.for("react.client.reference");function ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case w:return"Fragment";case x:return"Profiler";case y:return"StrictMode";case V:return"Suspense";case F:return"SuspenseList";case D:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case L:return t.displayName||"Context";case C:return(t._context.displayName||"Context")+".Consumer";case U:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case N:return n=t.displayName||null,n!==null?n:ut(t.type)||"Memo";case b:n=t._payload,t=t._init;try{return ut(t(n))}catch{}}return null}var et=Array.isArray,z=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ct={pending:!1,data:null,method:null,action:null},pt=[],bt=-1;function B(t){return{current:t}}function Y(t){0>bt||(t.current=pt[bt],pt[bt]=null,bt--)}function vt(t,n){bt++,pt[bt]=t.current,t.current=n}var Rt=B(null),Bt=B(null),it=B(null),xt=B(null);function Tt(t,n){switch(vt(it,n),vt(Bt,t),vt(Rt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Kg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Kg(n),t=Qg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Y(Rt),vt(Rt,t)}function kt(){Y(Rt),Y(Bt),Y(it)}function Kt(t){t.memoizedState!==null&&vt(xt,t);var n=Rt.current,a=Qg(n,t.type);n!==a&&(vt(Bt,t),vt(Rt,a))}function $t(t){Bt.current===t&&(Y(Rt),Y(Bt)),xt.current===t&&(Y(xt),To._currentValue=ct)}var Ke,_e;function pe(t){if(Ke===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ke=n&&n[1]||"",_e=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ke+t+_e}var we=!1;function oe(t,n){if(!t||we)return"";we=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(lt){var at=lt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(lt){at=lt}t.call(_t.prototype)}}else{try{throw Error()}catch(lt){at=lt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(lt){if(lt&&at&&typeof lt.stack=="string")return[lt.stack,at.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),_=f[0],A=f[1];if(_&&A){var H=_.split(`
`),tt=A.split(`
`);for(u=s=0;s<H.length&&!H[s].includes("DetermineComponentFrameRoot");)s++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(s===H.length||u===tt.length)for(s=H.length-1,u=tt.length-1;1<=s&&0<=u&&H[s]!==tt[u];)u--;for(;1<=s&&0<=u;s--,u--)if(H[s]!==tt[u]){if(s!==1||u!==1)do if(s--,u--,0>u||H[s]!==tt[u]){var ht=`
`+H[s].replace(" at new "," at ");return t.displayName&&ht.includes("<anonymous>")&&(ht=ht.replace("<anonymous>",t.displayName)),ht}while(1<=s&&0<=u);break}}}finally{we=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?pe(a):""}function Ze(t,n){switch(t.tag){case 26:case 27:case 5:return pe(t.type);case 16:return pe("Lazy");case 13:return t.child!==n&&n!==null?pe("Suspense Fallback"):pe("Suspense");case 19:return pe("SuspenseList");case 0:case 15:return oe(t.type,!1);case 11:return oe(t.type.render,!1);case 1:return oe(t.type,!0);case 31:return pe("Activity");default:return""}}function k(t){try{var n="",a=null;do n+=Ze(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var We=Object.prototype.hasOwnProperty,Me=o.unstable_scheduleCallback,Le=o.unstable_cancelCallback,jt=o.unstable_shouldYield,P=o.unstable_requestPaint,E=o.unstable_now,q=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,dt=o.unstable_NormalPriority,Xt=o.unstable_LowPriority,wt=o.unstable_IdlePriority,Zt=o.log,te=o.unstable_setDisableYieldValue,Et=null,yt=null;function Ot(t){if(typeof Zt=="function"&&te(t),yt&&typeof yt.setStrictMode=="function")try{yt.setStrictMode(Et,t)}catch{}}var Nt=Math.clz32?Math.clz32:j,Pt=Math.log,ce=Math.LN2;function j(t){return t>>>=0,t===0?32:31-(Pt(t)/ce|0)|0}var Ct=256,At=262144,zt=4194304;function Mt(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ft(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var A=s&134217727;return A!==0?(s=A&~f,s!==0?u=Mt(s):(_&=A,_!==0?u=Mt(_):a||(a=A&~t,a!==0&&(u=Mt(a))))):(A=s&~f,A!==0?u=Mt(A):_!==0?u=Mt(_):a||(a=s&~t,a!==0&&(u=Mt(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function It(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ne(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pe(){var t=zt;return zt<<=1,(zt&62914560)===0&&(zt=4194304),t}function Ee(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Dn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function _i(t,n,a,s,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,H=t.expirationTimes,tt=t.hiddenUpdates;for(a=_&~a;0<a;){var ht=31-Nt(a),_t=1<<ht;A[ht]=0,H[ht]=-1;var at=tt[ht];if(at!==null)for(tt[ht]=null,ht=0;ht<at.length;ht++){var lt=at[ht];lt!==null&&(lt.lane&=-536870913)}a&=~_t}s!==0&&Is(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Is(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Nt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Lr(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Nt(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function Yo(t,n){var a=n&-n;return a=(a&42)!==0?1:Nr(a),(a&(t.suspendedLanes|n))!==0?0:a}function Nr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Or(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Di(){var t=I.p;return t!==0?t:(t=window.event,t===void 0?32:S0(t.type))}function Pr(t,n){var a=I.p;try{return I.p=t,n()}finally{I.p=a}}var vi=Math.random().toString(36).slice(2),an="__reactFiber$"+vi,dn="__reactProps$"+vi,Xi="__reactContainer$"+vi,ya="__reactEvents$"+vi,Zo="__reactListeners$"+vi,Ko="__reactHandles$"+vi,Qo="__reactResources$"+vi,nr="__reactMarker$"+vi;function Hs(t){delete t[an],delete t[dn],delete t[ya],delete t[Zo],delete t[Ko]}function Ma(t){var n=t[an];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Xi]||a[an]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=a0(t);t!==null;){if(a=t[an])return a;t=a0(t)}return n}t=a,a=t.parentNode}return null}function Ea(t){if(t=t[an]||t[Xi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ir(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function R(t){var n=t[Qo];return n||(n=t[Qo]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function W(t){t[nr]=!0}var ot=new Set,nt={};function J(t,n){Dt(t,n),Dt(t+"Capture",n)}function Dt(t,n){for(nt[t]=n,t=0;t<n.length;t++)ot.add(n[t])}var Ft=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ut={},Wt={};function Yt(t){return We.call(Wt,t)?!0:We.call(Ut,t)?!1:Ft.test(t)?Wt[t]=!0:(Ut[t]=!0,!1)}function ee(t,n,a){if(Yt(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function re(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function Ht(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+s)}}function ue(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function je(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function qe(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Te(t){if(!t._valueTracker){var n=je(t)?"checked":"value";t._valueTracker=qe(t,n,""+t[n])}}function hn(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=je(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}function Vt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Un=/[\n"\\]/g;function ae(t){return t.replace(Un,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ln(t,n,a,s,u,f,_,A){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ue(n)):t.value!==""+ue(n)&&(t.value=""+ue(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?xi(t,_,ue(n)):a!=null?xi(t,_,ue(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ue(A):t.removeAttribute("name")}function qn(t,n,a,s,u,f,_,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Te(t);return}a=a!=null?""+ue(a):"",n=n!=null?""+ue(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=A?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Te(t)}function xi(t,n,a){n==="number"&&Vt(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Yn(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ue(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Ne(t,n,a){if(n!=null&&(n=""+ue(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ue(a):""}function rn(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(et(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ue(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Te(t)}function Nn(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var sn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Si(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||sn.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Wi(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&Si(t,u,s)}else for(var f in n)n.hasOwnProperty(f)&&Si(t,f,n[f])}function zr(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ev=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Jo(t){return Ev.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ji(){}var Qc=null;function Jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Br=null,Fr=null;function Zh(t){var n=Ea(t);if(n&&(t=n.stateNode)){var a=t[dn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Ln(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ae(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[dn]||null;if(!u)throw Error(r(90));Ln(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&hn(s)}break t;case"textarea":Ne(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Yn(t,!!a.multiple,n,!1)}}}var $c=!1;function Kh(t,n,a){if($c)return t(n,a);$c=!0;try{var s=t(n);return s}finally{if($c=!1,(Br!==null||Fr!==null)&&(Il(),Br&&(n=Br,t=Fr,Fr=Br=null,Zh(n),t)))for(n=0;n<t.length;n++)Zh(t[n])}}function Gs(t,n){var a=t.stateNode;if(a===null)return null;var s=a[dn]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tu=!1;if(qi)try{var Vs={};Object.defineProperty(Vs,"passive",{get:function(){tu=!0}}),window.addEventListener("test",Vs,Vs),window.removeEventListener("test",Vs,Vs)}catch{tu=!1}var ba=null,eu=null,$o=null;function Qh(){if($o)return $o;var t,n=eu,a=n.length,s,u="value"in ba?ba.value:ba.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[f-s];s++);return $o=u.slice(t,1<s?1-s:void 0)}function tl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function el(){return!0}function Jh(){return!1}function In(t){function n(a,s,u,f,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?el:Jh,this.isPropagationStopped=Jh,this}return S(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=el)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=el)},persist:function(){},isPersistent:el}),n}var ar={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nl=In(ar),ks=S({},ar,{view:0,detail:0}),bv=In(ks),nu,iu,Xs,il=S({},ks,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ru,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xs&&(Xs&&t.type==="mousemove"?(nu=t.screenX-Xs.screenX,iu=t.screenY-Xs.screenY):iu=nu=0,Xs=t),nu)},movementY:function(t){return"movementY"in t?t.movementY:iu}}),$h=In(il),Tv=S({},il,{dataTransfer:0}),Av=In(Tv),Rv=S({},ks,{relatedTarget:0}),au=In(Rv),Cv=S({},ar,{animationName:0,elapsedTime:0,pseudoElement:0}),wv=In(Cv),Dv=S({},ar,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Uv=In(Dv),Lv=S({},ar,{data:0}),tp=In(Lv),Nv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ov={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Pv[t])?!!n[t]:!1}function ru(){return zv}var Bv=S({},ks,{key:function(t){if(t.key){var n=Nv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=tl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ov[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ru,charCode:function(t){return t.type==="keypress"?tl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?tl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Fv=In(Bv),Iv=S({},il,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ep=In(Iv),Hv=S({},ks,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ru}),Gv=In(Hv),Vv=S({},ar,{propertyName:0,elapsedTime:0,pseudoElement:0}),kv=In(Vv),Xv=S({},il,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Wv=In(Xv),jv=S({},ar,{newState:0,oldState:0}),qv=In(jv),Yv=[9,13,27,32],su=qi&&"CompositionEvent"in window,Ws=null;qi&&"documentMode"in document&&(Ws=document.documentMode);var Zv=qi&&"TextEvent"in window&&!Ws,np=qi&&(!su||Ws&&8<Ws&&11>=Ws),ip=" ",ap=!1;function rp(t,n){switch(t){case"keyup":return Yv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ir=!1;function Kv(t,n){switch(t){case"compositionend":return sp(n);case"keypress":return n.which!==32?null:(ap=!0,ip);case"textInput":return t=n.data,t===ip&&ap?null:t;default:return null}}function Qv(t,n){if(Ir)return t==="compositionend"||!su&&rp(t,n)?(t=Qh(),$o=eu=ba=null,Ir=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return np&&n.locale!=="ko"?null:n.data;default:return null}}var Jv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function op(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Jv[t.type]:n==="textarea"}function lp(t,n,a,s){Br?Fr?Fr.push(s):Fr=[s]:Br=s,n=jl(n,"onChange"),0<n.length&&(a=new nl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var js=null,qs=null;function $v(t){Xg(t,0)}function al(t){var n=ir(t);if(hn(n))return t}function cp(t,n){if(t==="change")return n}var up=!1;if(qi){var ou;if(qi){var lu="oninput"in document;if(!lu){var fp=document.createElement("div");fp.setAttribute("oninput","return;"),lu=typeof fp.oninput=="function"}ou=lu}else ou=!1;up=ou&&(!document.documentMode||9<document.documentMode)}function dp(){js&&(js.detachEvent("onpropertychange",hp),qs=js=null)}function hp(t){if(t.propertyName==="value"&&al(qs)){var n=[];lp(n,qs,t,Jc(t)),Kh($v,n)}}function tx(t,n,a){t==="focusin"?(dp(),js=n,qs=a,js.attachEvent("onpropertychange",hp)):t==="focusout"&&dp()}function ex(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return al(qs)}function nx(t,n){if(t==="click")return al(n)}function ix(t,n){if(t==="input"||t==="change")return al(n)}function ax(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Zn=typeof Object.is=="function"?Object.is:ax;function Ys(t,n){if(Zn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!We.call(n,u)||!Zn(t[u],n[u]))return!1}return!0}function pp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mp(t,n){var a=pp(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=pp(a)}}function gp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?gp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function _p(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Vt(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Vt(t.document)}return n}function cu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var rx=qi&&"documentMode"in document&&11>=document.documentMode,Hr=null,uu=null,Zs=null,fu=!1;function vp(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;fu||Hr==null||Hr!==Vt(s)||(s=Hr,"selectionStart"in s&&cu(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Zs&&Ys(Zs,s)||(Zs=s,s=jl(uu,"onSelect"),0<s.length&&(n=new nl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=Hr)))}function rr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Gr={animationend:rr("Animation","AnimationEnd"),animationiteration:rr("Animation","AnimationIteration"),animationstart:rr("Animation","AnimationStart"),transitionrun:rr("Transition","TransitionRun"),transitionstart:rr("Transition","TransitionStart"),transitioncancel:rr("Transition","TransitionCancel"),transitionend:rr("Transition","TransitionEnd")},du={},xp={};qi&&(xp=document.createElement("div").style,"AnimationEvent"in window||(delete Gr.animationend.animation,delete Gr.animationiteration.animation,delete Gr.animationstart.animation),"TransitionEvent"in window||delete Gr.transitionend.transition);function sr(t){if(du[t])return du[t];if(!Gr[t])return t;var n=Gr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in xp)return du[t]=n[a];return t}var Sp=sr("animationend"),yp=sr("animationiteration"),Mp=sr("animationstart"),sx=sr("transitionrun"),ox=sr("transitionstart"),lx=sr("transitioncancel"),Ep=sr("transitionend"),bp=new Map,hu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hu.push("scrollEnd");function yi(t,n){bp.set(t,n),J(n,[t])}var rl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ai=[],Vr=0,pu=0;function sl(){for(var t=Vr,n=pu=Vr=0;n<t;){var a=ai[n];ai[n++]=null;var s=ai[n];ai[n++]=null;var u=ai[n];ai[n++]=null;var f=ai[n];if(ai[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}f!==0&&Tp(a,u,f)}}function ol(t,n,a,s){ai[Vr++]=t,ai[Vr++]=n,ai[Vr++]=a,ai[Vr++]=s,pu|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function mu(t,n,a,s){return ol(t,n,a,s),ll(t)}function or(t,n){return ol(t,null,null,n),ll(t)}function Tp(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Nt(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function ll(t){if(50<vo)throw vo=0,Tf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var kr={};function cx(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,a,s){return new cx(t,n,a,s)}function gu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Yi(t,n){var a=t.alternate;return a===null?(a=Kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Ap(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function cl(t,n,a,s,u,f){var _=0;if(s=t,typeof t=="function")gu(t)&&(_=1);else if(typeof t=="string")_=pS(t,a,Rt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case D:return t=Kn(31,a,n,u),t.elementType=D,t.lanes=f,t;case w:return lr(a.children,u,f,n);case y:_=8,u|=24;break;case x:return t=Kn(12,a,n,u|2),t.elementType=x,t.lanes=f,t;case V:return t=Kn(13,a,n,u),t.elementType=V,t.lanes=f,t;case F:return t=Kn(19,a,n,u),t.elementType=F,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case L:_=10;break t;case C:_=9;break t;case U:_=11;break t;case N:_=14;break t;case b:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Kn(_,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function lr(t,n,a,s){return t=Kn(7,t,s,n),t.lanes=a,t}function _u(t,n,a){return t=Kn(6,t,null,n),t.lanes=a,t}function Rp(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function vu(t,n,a){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Cp=new WeakMap;function ri(t,n){if(typeof t=="object"&&t!==null){var a=Cp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:k(n)},Cp.set(t,n),n)}return{value:t,source:n,stack:k(n)}}var Xr=[],Wr=0,ul=null,Ks=0,si=[],oi=0,Ta=null,Ui=1,Li="";function Zi(t,n){Xr[Wr++]=Ks,Xr[Wr++]=ul,ul=t,Ks=n}function wp(t,n,a){si[oi++]=Ui,si[oi++]=Li,si[oi++]=Ta,Ta=t;var s=Ui;t=Li;var u=32-Nt(s)-1;s&=~(1<<u),a+=1;var f=32-Nt(n)+u;if(30<f){var _=u-u%5;f=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Ui=1<<32-Nt(n)+u|a<<u|s,Li=f+t}else Ui=1<<f|a<<u|s,Li=t}function xu(t){t.return!==null&&(Zi(t,1),wp(t,1,0))}function Su(t){for(;t===ul;)ul=Xr[--Wr],Xr[Wr]=null,Ks=Xr[--Wr],Xr[Wr]=null;for(;t===Ta;)Ta=si[--oi],si[oi]=null,Li=si[--oi],si[oi]=null,Ui=si[--oi],si[oi]=null}function Dp(t,n){si[oi++]=Ui,si[oi++]=Li,si[oi++]=Ta,Ui=n.id,Li=n.overflow,Ta=t}var Sn=null,ke=null,Se=!1,Aa=null,li=!1,yu=Error(r(519));function Ra(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qs(ri(n,t)),yu}function Up(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[an]=t,n[dn]=s,a){case"dialog":ge("cancel",n),ge("close",n);break;case"iframe":case"object":case"embed":ge("load",n);break;case"video":case"audio":for(a=0;a<So.length;a++)ge(So[a],n);break;case"source":ge("error",n);break;case"img":case"image":case"link":ge("error",n),ge("load",n);break;case"details":ge("toggle",n);break;case"input":ge("invalid",n),qn(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":ge("invalid",n);break;case"textarea":ge("invalid",n),rn(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Yg(n.textContent,a)?(s.popover!=null&&(ge("beforetoggle",n),ge("toggle",n)),s.onScroll!=null&&ge("scroll",n),s.onScrollEnd!=null&&ge("scrollend",n),s.onClick!=null&&(n.onclick=ji),n=!0):n=!1,n||Ra(t,!0)}function Lp(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:li=!1;return;case 27:case 3:li=!0;return;default:Sn=Sn.return}}function jr(t){if(t!==Sn)return!1;if(!Se)return Lp(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Hf(t.type,t.memoizedProps)),a=!a),a&&ke&&Ra(t),Lp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));ke=i0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));ke=i0(t)}else n===27?(n=ke,Ga(t.type)?(t=Wf,Wf=null,ke=t):ke=n):ke=Sn?ui(t.stateNode.nextSibling):null;return!0}function cr(){ke=Sn=null,Se=!1}function Mu(){var t=Aa;return t!==null&&(kn===null?kn=t:kn.push.apply(kn,t),Aa=null),t}function Qs(t){Aa===null?Aa=[t]:Aa.push(t)}var Eu=B(null),ur=null,Ki=null;function Ca(t,n,a){vt(Eu,n._currentValue),n._currentValue=a}function Qi(t){t._currentValue=Eu.current,Y(Eu)}function bu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Tu(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=u;for(var H=0;H<n.length;H++)if(A.context===n[H]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),bu(f.return,a,t),s||(_=null);break t}f=A.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),bu(_,a,t),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function qr(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var A=u.type;Zn(u.pendingProps.value,_.value)||(t!==null?t.push(A):t=[A])}}else if(u===xt.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(To):t=[To])}u=u.return}t!==null&&Tu(n,t,a,s),n.flags|=262144}function fl(t){for(t=t.firstContext;t!==null;){if(!Zn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function fr(t){ur=t,Ki=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function yn(t){return Np(ur,t)}function dl(t,n){return ur===null&&fr(t),Np(t,n)}function Np(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ki===null){if(t===null)throw Error(r(308));Ki=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ki=Ki.next=n;return a}var ux=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},fx=o.unstable_scheduleCallback,dx=o.unstable_NormalPriority,on={$$typeof:L,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Au(){return{controller:new ux,data:new Map,refCount:0}}function Js(t){t.refCount--,t.refCount===0&&fx(dx,function(){t.controller.abort()})}var $s=null,Ru=0,Yr=0,Zr=null;function hx(t,n){if($s===null){var a=$s=[];Ru=0,Yr=Uf(),Zr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Ru++,n.then(Op,Op),n}function Op(){if(--Ru===0&&$s!==null){Zr!==null&&(Zr.status="fulfilled");var t=$s;$s=null,Yr=0,Zr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function px(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Pp=z.S;z.S=function(t,n){vg=E(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&hx(t,n),Pp!==null&&Pp(t,n)};var dr=B(null);function Cu(){var t=dr.current;return t!==null?t:Ve.pooledCache}function hl(t,n){n===null?vt(dr,dr.current):vt(dr,n.pool)}function zp(){var t=Cu();return t===null?null:{parent:on._currentValue,pool:t}}var Kr=Error(r(460)),wu=Error(r(474)),pl=Error(r(542)),ml={then:function(){}};function Bp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Fp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ji,ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hp(t),t;default:if(typeof n.status=="string")n.then(ji,ji);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hp(t),t}throw pr=n,Kr}}function hr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(pr=a,Kr):a}}var pr=null;function Ip(){if(pr===null)throw Error(r(459));var t=pr;return pr=null,t}function Hp(t){if(t===Kr||t===pl)throw Error(r(483))}var Qr=null,to=0;function gl(t){var n=to;return to+=1,Qr===null&&(Qr=[]),Fp(Qr,t,n)}function eo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function _l(t,n){throw n.$$typeof===g?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Gp(t){function n(Z,X){if(t){var $=Z.deletions;$===null?(Z.deletions=[X],Z.flags|=16):$.push(X)}}function a(Z,X){if(!t)return null;for(;X!==null;)n(Z,X),X=X.sibling;return null}function s(Z){for(var X=new Map;Z!==null;)Z.key!==null?X.set(Z.key,Z):X.set(Z.index,Z),Z=Z.sibling;return X}function u(Z,X){return Z=Yi(Z,X),Z.index=0,Z.sibling=null,Z}function f(Z,X,$){return Z.index=$,t?($=Z.alternate,$!==null?($=$.index,$<X?(Z.flags|=67108866,X):$):(Z.flags|=67108866,X)):(Z.flags|=1048576,X)}function _(Z){return t&&Z.alternate===null&&(Z.flags|=67108866),Z}function A(Z,X,$,gt){return X===null||X.tag!==6?(X=_u($,Z.mode,gt),X.return=Z,X):(X=u(X,$),X.return=Z,X)}function H(Z,X,$,gt){var Qt=$.type;return Qt===w?ht(Z,X,$.props.children,gt,$.key):X!==null&&(X.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===b&&hr(Qt)===X.type)?(X=u(X,$.props),eo(X,$),X.return=Z,X):(X=cl($.type,$.key,$.props,null,Z.mode,gt),eo(X,$),X.return=Z,X)}function tt(Z,X,$,gt){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=vu($,Z.mode,gt),X.return=Z,X):(X=u(X,$.children||[]),X.return=Z,X)}function ht(Z,X,$,gt,Qt){return X===null||X.tag!==7?(X=lr($,Z.mode,gt,Qt),X.return=Z,X):(X=u(X,$),X.return=Z,X)}function _t(Z,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=_u(""+X,Z.mode,$),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case M:return $=cl(X.type,X.key,X.props,null,Z.mode,$),eo($,X),$.return=Z,$;case T:return X=vu(X,Z.mode,$),X.return=Z,X;case b:return X=hr(X),_t(Z,X,$)}if(et(X)||K(X))return X=lr(X,Z.mode,$,null),X.return=Z,X;if(typeof X.then=="function")return _t(Z,gl(X),$);if(X.$$typeof===L)return _t(Z,dl(Z,X),$);_l(Z,X)}return null}function at(Z,X,$,gt){var Qt=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Qt!==null?null:A(Z,X,""+$,gt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===Qt?H(Z,X,$,gt):null;case T:return $.key===Qt?tt(Z,X,$,gt):null;case b:return $=hr($),at(Z,X,$,gt)}if(et($)||K($))return Qt!==null?null:ht(Z,X,$,gt,null);if(typeof $.then=="function")return at(Z,X,gl($),gt);if($.$$typeof===L)return at(Z,X,dl(Z,$),gt);_l(Z,$)}return null}function lt(Z,X,$,gt,Qt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Z=Z.get($)||null,A(X,Z,""+gt,Qt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case M:return Z=Z.get(gt.key===null?$:gt.key)||null,H(X,Z,gt,Qt);case T:return Z=Z.get(gt.key===null?$:gt.key)||null,tt(X,Z,gt,Qt);case b:return gt=hr(gt),lt(Z,X,$,gt,Qt)}if(et(gt)||K(gt))return Z=Z.get($)||null,ht(X,Z,gt,Qt,null);if(typeof gt.then=="function")return lt(Z,X,$,gl(gt),Qt);if(gt.$$typeof===L)return lt(Z,X,$,dl(X,gt),Qt);_l(X,gt)}return null}function Gt(Z,X,$,gt){for(var Qt=null,Ae=null,qt=X,fe=X=0,xe=null;qt!==null&&fe<$.length;fe++){qt.index>fe?(xe=qt,qt=null):xe=qt.sibling;var Re=at(Z,qt,$[fe],gt);if(Re===null){qt===null&&(qt=xe);break}t&&qt&&Re.alternate===null&&n(Z,qt),X=f(Re,X,fe),Ae===null?Qt=Re:Ae.sibling=Re,Ae=Re,qt=xe}if(fe===$.length)return a(Z,qt),Se&&Zi(Z,fe),Qt;if(qt===null){for(;fe<$.length;fe++)qt=_t(Z,$[fe],gt),qt!==null&&(X=f(qt,X,fe),Ae===null?Qt=qt:Ae.sibling=qt,Ae=qt);return Se&&Zi(Z,fe),Qt}for(qt=s(qt);fe<$.length;fe++)xe=lt(qt,Z,fe,$[fe],gt),xe!==null&&(t&&xe.alternate!==null&&qt.delete(xe.key===null?fe:xe.key),X=f(xe,X,fe),Ae===null?Qt=xe:Ae.sibling=xe,Ae=xe);return t&&qt.forEach(function(ja){return n(Z,ja)}),Se&&Zi(Z,fe),Qt}function Jt(Z,X,$,gt){if($==null)throw Error(r(151));for(var Qt=null,Ae=null,qt=X,fe=X=0,xe=null,Re=$.next();qt!==null&&!Re.done;fe++,Re=$.next()){qt.index>fe?(xe=qt,qt=null):xe=qt.sibling;var ja=at(Z,qt,Re.value,gt);if(ja===null){qt===null&&(qt=xe);break}t&&qt&&ja.alternate===null&&n(Z,qt),X=f(ja,X,fe),Ae===null?Qt=ja:Ae.sibling=ja,Ae=ja,qt=xe}if(Re.done)return a(Z,qt),Se&&Zi(Z,fe),Qt;if(qt===null){for(;!Re.done;fe++,Re=$.next())Re=_t(Z,Re.value,gt),Re!==null&&(X=f(Re,X,fe),Ae===null?Qt=Re:Ae.sibling=Re,Ae=Re);return Se&&Zi(Z,fe),Qt}for(qt=s(qt);!Re.done;fe++,Re=$.next())Re=lt(qt,Z,fe,Re.value,gt),Re!==null&&(t&&Re.alternate!==null&&qt.delete(Re.key===null?fe:Re.key),X=f(Re,X,fe),Ae===null?Qt=Re:Ae.sibling=Re,Ae=Re);return t&&qt.forEach(function(TS){return n(Z,TS)}),Se&&Zi(Z,fe),Qt}function Ge(Z,X,$,gt){if(typeof $=="object"&&$!==null&&$.type===w&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:t:{for(var Qt=$.key;X!==null;){if(X.key===Qt){if(Qt=$.type,Qt===w){if(X.tag===7){a(Z,X.sibling),gt=u(X,$.props.children),gt.return=Z,Z=gt;break t}}else if(X.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===b&&hr(Qt)===X.type){a(Z,X.sibling),gt=u(X,$.props),eo(gt,$),gt.return=Z,Z=gt;break t}a(Z,X);break}else n(Z,X);X=X.sibling}$.type===w?(gt=lr($.props.children,Z.mode,gt,$.key),gt.return=Z,Z=gt):(gt=cl($.type,$.key,$.props,null,Z.mode,gt),eo(gt,$),gt.return=Z,Z=gt)}return _(Z);case T:t:{for(Qt=$.key;X!==null;){if(X.key===Qt)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){a(Z,X.sibling),gt=u(X,$.children||[]),gt.return=Z,Z=gt;break t}else{a(Z,X);break}else n(Z,X);X=X.sibling}gt=vu($,Z.mode,gt),gt.return=Z,Z=gt}return _(Z);case b:return $=hr($),Ge(Z,X,$,gt)}if(et($))return Gt(Z,X,$,gt);if(K($)){if(Qt=K($),typeof Qt!="function")throw Error(r(150));return $=Qt.call($),Jt(Z,X,$,gt)}if(typeof $.then=="function")return Ge(Z,X,gl($),gt);if($.$$typeof===L)return Ge(Z,X,dl(Z,$),gt);_l(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(a(Z,X.sibling),gt=u(X,$),gt.return=Z,Z=gt):(a(Z,X),gt=_u($,Z.mode,gt),gt.return=Z,Z=gt),_(Z)):a(Z,X)}return function(Z,X,$,gt){try{to=0;var Qt=Ge(Z,X,$,gt);return Qr=null,Qt}catch(qt){if(qt===Kr||qt===pl)throw qt;var Ae=Kn(29,qt,null,Z.mode);return Ae.lanes=gt,Ae.return=Z,Ae}}}var mr=Gp(!0),Vp=Gp(!1),wa=!1;function Du(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Uu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Da(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ua(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(De&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=ll(t),Tp(t,null,a),n}return ol(t,s,n,a),ll(t)}function no(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Lr(t,a)}}function Lu(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Nu=!1;function io(){if(Nu){var t=Zr;if(t!==null)throw t}}function ao(t,n,a,s){Nu=!1;var u=t.updateQueue;wa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var H=A,tt=H.next;H.next=null,_===null?f=tt:_.next=tt,_=H;var ht=t.alternate;ht!==null&&(ht=ht.updateQueue,A=ht.lastBaseUpdate,A!==_&&(A===null?ht.firstBaseUpdate=tt:A.next=tt,ht.lastBaseUpdate=H))}if(f!==null){var _t=u.baseState;_=0,ht=tt=H=null,A=f;do{var at=A.lane&-536870913,lt=at!==A.lane;if(lt?(ve&at)===at:(s&at)===at){at!==0&&at===Yr&&(Nu=!0),ht!==null&&(ht=ht.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Gt=t,Jt=A;at=n;var Ge=a;switch(Jt.tag){case 1:if(Gt=Jt.payload,typeof Gt=="function"){_t=Gt.call(Ge,_t,at);break t}_t=Gt;break t;case 3:Gt.flags=Gt.flags&-65537|128;case 0:if(Gt=Jt.payload,at=typeof Gt=="function"?Gt.call(Ge,_t,at):Gt,at==null)break t;_t=S({},_t,at);break t;case 2:wa=!0}}at=A.callback,at!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[at]:lt.push(at))}else lt={lane:at,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ht===null?(tt=ht=lt,H=_t):ht=ht.next=lt,_|=at;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;lt=A,A=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ht===null&&(H=_t),u.baseState=H,u.firstBaseUpdate=tt,u.lastBaseUpdate=ht,f===null&&(u.shared.lanes=0),za|=_,t.lanes=_,t.memoizedState=_t}}function kp(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Xp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)kp(a[t],n)}var Jr=B(null),vl=B(0);function Wp(t,n){t=sa,vt(vl,t),vt(Jr,n),sa=t|n.baseLanes}function Ou(){vt(vl,sa),vt(Jr,Jr.current)}function Pu(){sa=vl.current,Y(Jr),Y(vl)}var Qn=B(null),ci=null;function La(t){var n=t.alternate;vt(tn,tn.current&1),vt(Qn,t),ci===null&&(n===null||Jr.current!==null||n.memoizedState!==null)&&(ci=t)}function zu(t){vt(tn,tn.current),vt(Qn,t),ci===null&&(ci=t)}function jp(t){t.tag===22?(vt(tn,tn.current),vt(Qn,t),ci===null&&(ci=t)):Na()}function Na(){vt(tn,tn.current),vt(Qn,Qn.current)}function Jn(t){Y(Qn),ci===t&&(ci=null),Y(tn)}var tn=B(0);function xl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||kf(a)||Xf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ji=0,le=null,Ie=null,ln=null,Sl=!1,$r=!1,gr=!1,yl=0,ro=0,ts=null,mx=0;function Qe(){throw Error(r(321))}function Bu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Zn(t[a],n[a]))return!1;return!0}function Fu(t,n,a,s,u,f){return Ji=f,le=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,z.H=t===null||t.memoizedState===null?wm:$u,gr=!1,f=a(s,u),gr=!1,$r&&(f=Yp(n,a,s,u)),qp(t),f}function qp(t){z.H=lo;var n=Ie!==null&&Ie.next!==null;if(Ji=0,ln=Ie=le=null,Sl=!1,ro=0,ts=null,n)throw Error(r(300));t===null||cn||(t=t.dependencies,t!==null&&fl(t)&&(cn=!0))}function Yp(t,n,a,s){le=t;var u=0;do{if($r&&(ts=null),ro=0,$r=!1,25<=u)throw Error(r(301));if(u+=1,ln=Ie=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}z.H=Dm,f=n(a,s)}while($r);return f}function gx(){var t=z.H,n=t.useState()[0];return n=typeof n.then=="function"?so(n):n,t=t.useState()[0],(Ie!==null?Ie.memoizedState:null)!==t&&(le.flags|=1024),n}function Iu(){var t=yl!==0;return yl=0,t}function Hu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Gu(t){if(Sl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Sl=!1}Ji=0,ln=Ie=le=null,$r=!1,ro=yl=0,ts=null}function On(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?le.memoizedState=ln=t:ln=ln.next=t,ln}function en(){if(Ie===null){var t=le.alternate;t=t!==null?t.memoizedState:null}else t=Ie.next;var n=ln===null?le.memoizedState:ln.next;if(n!==null)ln=n,Ie=t;else{if(t===null)throw le.alternate===null?Error(r(467)):Error(r(310));Ie=t,t={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},ln===null?le.memoizedState=ln=t:ln=ln.next=t}return ln}function Ml(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function so(t){var n=ro;return ro+=1,ts===null&&(ts=[]),t=Fp(ts,t,n),n=le,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,z.H=n===null||n.memoizedState===null?wm:$u),t}function El(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return so(t);if(t.$$typeof===L)return yn(t)}throw Error(r(438,String(t)))}function Vu(t){var n=null,a=le.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=le.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Ml(),le.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=st;return n.index++,a}function $i(t,n){return typeof n=="function"?n(t):n}function bl(t){var n=en();return ku(n,Ie,t)}function ku(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var A=_=null,H=null,tt=n,ht=!1;do{var _t=tt.lane&-536870913;if(_t!==tt.lane?(ve&_t)===_t:(Ji&_t)===_t){var at=tt.revertLane;if(at===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),_t===Yr&&(ht=!0);else if((Ji&at)===at){tt=tt.next,at===Yr&&(ht=!0);continue}else _t={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(A=H=_t,_=f):H=H.next=_t,le.lanes|=at,za|=at;_t=tt.action,gr&&a(f,_t),f=tt.hasEagerState?tt.eagerState:a(f,_t)}else at={lane:_t,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},H===null?(A=H=at,_=f):H=H.next=at,le.lanes|=_t,za|=_t;tt=tt.next}while(tt!==null&&tt!==n);if(H===null?_=f:H.next=A,!Zn(f,t.memoizedState)&&(cn=!0,ht&&(a=Zr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=H,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Xu(t){var n=en(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);Zn(f,n.memoizedState)||(cn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Zp(t,n,a){var s=le,u=en(),f=Se;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!Zn((Ie||u).memoizedState,a);if(_&&(u.memoizedState=a,cn=!0),u=u.queue,qu(Jp.bind(null,s,u,t),[t]),u.getSnapshot!==n||_||ln!==null&&ln.memoizedState.tag&1){if(s.flags|=2048,es(9,{destroy:void 0},Qp.bind(null,s,u,a,n),null),Ve===null)throw Error(r(349));f||(Ji&127)!==0||Kp(s,n,a)}return a}function Kp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=le.updateQueue,n===null?(n=Ml(),le.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Qp(t,n,a,s){n.value=a,n.getSnapshot=s,$p(n)&&tm(t)}function Jp(t,n,a){return a(function(){$p(n)&&tm(t)})}function $p(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Zn(t,a)}catch{return!0}}function tm(t){var n=or(t,2);n!==null&&Xn(n,t,2)}function Wu(t){var n=On();if(typeof t=="function"){var a=t;if(t=a(),gr){Ot(!0);try{a()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:t},n}function em(t,n,a,s){return t.baseState=a,ku(t,Ie,typeof s=="function"?s:$i)}function _x(t,n,a,s,u){if(Rl(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};z.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,nm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function nm(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=z.T,_={};z.T=_;try{var A=a(u,s),H=z.S;H!==null&&H(_,A),im(t,n,A)}catch(tt){ju(t,n,tt)}finally{f!==null&&_.types!==null&&(f.types=_.types),z.T=f}}else try{f=a(u,s),im(t,n,f)}catch(tt){ju(t,n,tt)}}function im(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){am(t,n,s)},function(s){return ju(t,n,s)}):am(t,n,a)}function am(t,n,a){n.status="fulfilled",n.value=a,rm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,nm(t,a)))}function ju(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,rm(n),n=n.next;while(n!==s)}t.action=null}function rm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function sm(t,n){return n}function om(t,n){if(Se){var a=Ve.formState;if(a!==null){t:{var s=le;if(Se){if(ke){e:{for(var u=ke,f=li;u.nodeType!==8;){if(!f){u=null;break e}if(u=ui(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){ke=ui(u.nextSibling),s=u.data==="F!";break t}}Ra(s)}s=!1}s&&(n=a[0])}}return a=On(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sm,lastRenderedState:n},a.queue=s,a=Am.bind(null,le,s),s.dispatch=a,s=Wu(!1),f=Ju.bind(null,le,!1,s.queue),s=On(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=_x.bind(null,le,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function lm(t){var n=en();return cm(n,Ie,t)}function cm(t,n,a){if(n=ku(t,n,sm)[0],t=bl($i)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=so(n)}catch(_){throw _===Kr?pl:_}else s=n;n=en();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(le.flags|=2048,es(9,{destroy:void 0},vx.bind(null,u,a),null)),[s,f,t]}function vx(t,n){t.action=n}function um(t){var n=en(),a=Ie;if(a!==null)return cm(n,a,t);en(),n=n.memoizedState,a=en();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function es(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=le.updateQueue,n===null&&(n=Ml(),le.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function fm(){return en().memoizedState}function Tl(t,n,a,s){var u=On();le.flags|=t,u.memoizedState=es(1|n,{destroy:void 0},a,s===void 0?null:s)}function Al(t,n,a,s){var u=en();s=s===void 0?null:s;var f=u.memoizedState.inst;Ie!==null&&s!==null&&Bu(s,Ie.memoizedState.deps)?u.memoizedState=es(n,f,a,s):(le.flags|=t,u.memoizedState=es(1|n,f,a,s))}function dm(t,n){Tl(8390656,8,t,n)}function qu(t,n){Al(2048,8,t,n)}function xx(t){le.flags|=4;var n=le.updateQueue;if(n===null)n=Ml(),le.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function hm(t){var n=en().memoizedState;return xx({ref:n,nextImpl:t}),function(){if((De&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function pm(t,n){return Al(4,2,t,n)}function mm(t,n){return Al(4,4,t,n)}function gm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function _m(t,n,a){a=a!=null?a.concat([t]):null,Al(4,4,gm.bind(null,n,t),a)}function Yu(){}function vm(t,n){var a=en();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Bu(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function xm(t,n){var a=en();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Bu(n,s[1]))return s[0];if(s=t(),gr){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[s,n],s}function Zu(t,n,a){return a===void 0||(Ji&1073741824)!==0&&(ve&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Sg(),le.lanes|=t,za|=t,a)}function Sm(t,n,a,s){return Zn(a,n)?a:Jr.current!==null?(t=Zu(t,a,s),Zn(t,n)||(cn=!0),t):(Ji&42)===0||(Ji&1073741824)!==0&&(ve&261930)===0?(cn=!0,t.memoizedState=a):(t=Sg(),le.lanes|=t,za|=t,n)}function ym(t,n,a,s,u){var f=I.p;I.p=f!==0&&8>f?f:8;var _=z.T,A={};z.T=A,Ju(t,!1,n,a);try{var H=u(),tt=z.S;if(tt!==null&&tt(A,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ht=px(H,s);oo(t,n,ht,ei(t))}else oo(t,n,s,ei(t))}catch(_t){oo(t,n,{then:function(){},status:"rejected",reason:_t},ei())}finally{I.p=f,_!==null&&A.types!==null&&(_.types=A.types),z.T=_}}function Sx(){}function Ku(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=Mm(t).queue;ym(t,u,n,ct,a===null?Sx:function(){return Em(t),a(s)})}function Mm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ct,baseState:ct,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:ct},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Em(t){var n=Mm(t);n.next===null&&(n=t.alternate.memoizedState),oo(t,n.next.queue,{},ei())}function Qu(){return yn(To)}function bm(){return en().memoizedState}function Tm(){return en().memoizedState}function yx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ei();t=Da(a);var s=Ua(n,t,a);s!==null&&(Xn(s,n,a),no(s,n,a)),n={cache:Au()},t.payload=n;return}n=n.return}}function Mx(t,n,a){var s=ei();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Rl(t)?Rm(n,a):(a=mu(t,n,a,s),a!==null&&(Xn(a,t,s),Cm(a,n,s)))}function Am(t,n,a){var s=ei();oo(t,n,a,s)}function oo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Rl(t))Rm(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,A=f(_,a);if(u.hasEagerState=!0,u.eagerState=A,Zn(A,_))return ol(t,n,u,0),Ve===null&&sl(),!1}catch{}if(a=mu(t,n,u,s),a!==null)return Xn(a,t,s),Cm(a,n,s),!0}return!1}function Ju(t,n,a,s){if(s={lane:2,revertLane:Uf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Rl(t)){if(n)throw Error(r(479))}else n=mu(t,a,s,2),n!==null&&Xn(n,t,2)}function Rl(t){var n=t.alternate;return t===le||n!==null&&n===le}function Rm(t,n){$r=Sl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Cm(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Lr(t,a)}}var lo={readContext:yn,use:El,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe};lo.useEffectEvent=Qe;var wm={readContext:yn,use:El,useCallback:function(t,n){return On().memoizedState=[t,n===void 0?null:n],t},useContext:yn,useEffect:dm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Tl(4194308,4,gm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Tl(4194308,4,t,n)},useInsertionEffect:function(t,n){Tl(4,2,t,n)},useMemo:function(t,n){var a=On();n=n===void 0?null:n;var s=t();if(gr){Ot(!0);try{t()}finally{Ot(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=On();if(a!==void 0){var u=a(n);if(gr){Ot(!0);try{a(n)}finally{Ot(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=Mx.bind(null,le,t),[s.memoizedState,t]},useRef:function(t){var n=On();return t={current:t},n.memoizedState=t},useState:function(t){t=Wu(t);var n=t.queue,a=Am.bind(null,le,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Yu,useDeferredValue:function(t,n){var a=On();return Zu(a,t,n)},useTransition:function(){var t=Wu(!1);return t=ym.bind(null,le,t.queue,!0,!1),On().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=le,u=On();if(Se){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ve===null)throw Error(r(349));(ve&127)!==0||Kp(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,dm(Jp.bind(null,s,f,t),[t]),s.flags|=2048,es(9,{destroy:void 0},Qp.bind(null,s,f,a,n),null),a},useId:function(){var t=On(),n=Ve.identifierPrefix;if(Se){var a=Li,s=Ui;a=(s&~(1<<32-Nt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=yl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=mx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Qu,useFormState:om,useActionState:om,useOptimistic:function(t){var n=On();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ju.bind(null,le,!0,a),a.dispatch=n,[t,n]},useMemoCache:Vu,useCacheRefresh:function(){return On().memoizedState=yx.bind(null,le)},useEffectEvent:function(t){var n=On(),a={impl:t};return n.memoizedState=a,function(){if((De&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},$u={readContext:yn,use:El,useCallback:vm,useContext:yn,useEffect:qu,useImperativeHandle:_m,useInsertionEffect:pm,useLayoutEffect:mm,useMemo:xm,useReducer:bl,useRef:fm,useState:function(){return bl($i)},useDebugValue:Yu,useDeferredValue:function(t,n){var a=en();return Sm(a,Ie.memoizedState,t,n)},useTransition:function(){var t=bl($i)[0],n=en().memoizedState;return[typeof t=="boolean"?t:so(t),n]},useSyncExternalStore:Zp,useId:bm,useHostTransitionStatus:Qu,useFormState:lm,useActionState:lm,useOptimistic:function(t,n){var a=en();return em(a,Ie,t,n)},useMemoCache:Vu,useCacheRefresh:Tm};$u.useEffectEvent=hm;var Dm={readContext:yn,use:El,useCallback:vm,useContext:yn,useEffect:qu,useImperativeHandle:_m,useInsertionEffect:pm,useLayoutEffect:mm,useMemo:xm,useReducer:Xu,useRef:fm,useState:function(){return Xu($i)},useDebugValue:Yu,useDeferredValue:function(t,n){var a=en();return Ie===null?Zu(a,t,n):Sm(a,Ie.memoizedState,t,n)},useTransition:function(){var t=Xu($i)[0],n=en().memoizedState;return[typeof t=="boolean"?t:so(t),n]},useSyncExternalStore:Zp,useId:bm,useHostTransitionStatus:Qu,useFormState:um,useActionState:um,useOptimistic:function(t,n){var a=en();return Ie!==null?em(a,Ie,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Vu,useCacheRefresh:Tm};Dm.useEffectEvent=hm;function tf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:S({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var ef={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ei(),u=Da(s);u.payload=n,a!=null&&(u.callback=a),n=Ua(t,u,s),n!==null&&(Xn(n,t,s),no(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ei(),u=Da(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ua(t,u,s),n!==null&&(Xn(n,t,s),no(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ei(),s=Da(a);s.tag=2,n!=null&&(s.callback=n),n=Ua(t,s,a),n!==null&&(Xn(n,t,a),no(n,t,a))}};function Um(t,n,a,s,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,_):n.prototype&&n.prototype.isPureReactComponent?!Ys(a,s)||!Ys(u,f):!0}function Lm(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&ef.enqueueReplaceState(n,n.state,null)}function _r(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=S({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Nm(t){rl(t)}function Om(t){console.error(t)}function Pm(t){rl(t)}function Cl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function zm(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function nf(t,n,a){return a=Da(a),a.tag=3,a.payload={element:null},a.callback=function(){Cl(t,n)},a}function Bm(t){return t=Da(t),t.tag=3,t}function Fm(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){zm(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){zm(n,a,s),typeof u!="function"&&(Ba===null?Ba=new Set([this]):Ba.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function Ex(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&qr(n,a,u,!0),a=Qn.current,a!==null){switch(a.tag){case 31:case 13:return ci===null?Hl():a.alternate===null&&Je===0&&(Je=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===ml?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Cf(t,s,u)),!1;case 22:return a.flags|=65536,s===ml?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Cf(t,s,u)),!1}throw Error(r(435,a.tag))}return Cf(t,s,u),Hl(),!1}if(Se)return n=Qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==yu&&(t=Error(r(422),{cause:s}),Qs(ri(t,a)))):(s!==yu&&(n=Error(r(423),{cause:s}),Qs(ri(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=ri(s,a),u=nf(t.stateNode,s,u),Lu(t,u),Je!==4&&(Je=2)),!1;var f=Error(r(520),{cause:s});if(f=ri(f,a),_o===null?_o=[f]:_o.push(f),Je!==4&&(Je=2),n===null)return!0;s=ri(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=nf(a.stateNode,s,t),Lu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ba===null||!Ba.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Bm(u),Fm(u,t,a,s),Lu(a,u),!1}a=a.return}while(a!==null);return!1}var af=Error(r(461)),cn=!1;function Mn(t,n,a,s){n.child=t===null?Vp(n,null,a,s):mr(n,t.child,a,s)}function Im(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var _={};for(var A in s)A!=="ref"&&(_[A]=s[A])}else _=s;return fr(n),s=Fu(t,n,a,_,f,u),A=Iu(),t!==null&&!cn?(Hu(t,n,u),ta(t,n,u)):(Se&&A&&xu(n),n.flags|=1,Mn(t,n,s,u),n.child)}function Hm(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!gu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Gm(t,n,f,s,u)):(t=cl(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!df(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ys,a(_,s)&&t.ref===n.ref)return ta(t,n,u)}return n.flags|=1,t=Yi(f,s),t.ref=n.ref,t.return=n,n.child=t}function Gm(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(Ys(f,s)&&t.ref===n.ref)if(cn=!1,n.pendingProps=s=f,df(t,u))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,ta(t,n,u)}return rf(t,n,a,s,u)}function Vm(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return km(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&hl(n,f!==null?f.cachePool:null),f!==null?Wp(n,f):Ou(),jp(n);else return s=n.lanes=536870912,km(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(hl(n,f.cachePool),Wp(n,f),Na(),n.memoizedState=null):(t!==null&&hl(n,null),Ou(),Na());return Mn(t,n,u,a),n.child}function co(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function km(t,n,a,s,u){var f=Cu();return f=f===null?null:{parent:on._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&hl(n,null),Ou(),jp(n),t!==null&&qr(t,n,s,!0),n.childLanes=u,null}function wl(t,n){return n=Ul({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Xm(t,n,a){return mr(n,t.child,null,a),t=wl(n,n.pendingProps),t.flags|=2,Jn(n),n.memoizedState=null,t}function bx(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(s.mode==="hidden")return t=wl(n,s),n.lanes=536870912,co(null,t);if(zu(n),(t=ke)?(t=n0(t,li),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ta!==null?{id:Ui,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},a=Rp(t),a.return=n,n.child=a,Sn=n,ke=null)):t=null,t===null)throw Ra(n);return n.lanes=536870912,null}return wl(n,s)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(zu(n),u)if(n.flags&256)n.flags&=-257,n=Xm(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(cn||qr(t,n,a,!1),u=(a&t.childLanes)!==0,cn||u){if(s=Ve,s!==null&&(_=Yo(s,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,or(t,_),Xn(s,t,_),af;Hl(),n=Xm(t,n,a)}else t=f.treeContext,ke=ui(_.nextSibling),Sn=n,Se=!0,Aa=null,li=!1,t!==null&&Dp(n,t),n=wl(n,s),n.flags|=4096;return n}return t=Yi(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Dl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function rf(t,n,a,s,u){return fr(n),a=Fu(t,n,a,s,void 0,u),s=Iu(),t!==null&&!cn?(Hu(t,n,u),ta(t,n,u)):(Se&&s&&xu(n),n.flags|=1,Mn(t,n,a,u),n.child)}function Wm(t,n,a,s,u,f){return fr(n),n.updateQueue=null,a=Yp(n,s,a,u),qp(t),s=Iu(),t!==null&&!cn?(Hu(t,n,f),ta(t,n,f)):(Se&&s&&xu(n),n.flags|=1,Mn(t,n,a,f),n.child)}function jm(t,n,a,s,u){if(fr(n),n.stateNode===null){var f=kr,_=a.contextType;typeof _=="object"&&_!==null&&(f=yn(_)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ef,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Du(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?yn(_):kr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(tf(n,a,_,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&ef.enqueueReplaceState(f,f.state,null),ao(n,s,f,u),io(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,H=_r(a,A);f.props=H;var tt=f.context,ht=a.contextType;_=kr,typeof ht=="object"&&ht!==null&&(_=yn(ht));var _t=a.getDerivedStateFromProps;ht=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ht||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||tt!==_)&&Lm(n,f,s,_),wa=!1;var at=n.memoizedState;f.state=at,ao(n,s,f,u),io(),tt=n.memoizedState,A||at!==tt||wa?(typeof _t=="function"&&(tf(n,a,_t,s),tt=n.memoizedState),(H=wa||Um(n,a,H,s,at,tt,_))?(ht||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=tt),f.props=s,f.state=tt,f.context=_,s=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Uu(t,n),_=n.memoizedProps,ht=_r(a,_),f.props=ht,_t=n.pendingProps,at=f.context,tt=a.contextType,H=kr,typeof tt=="object"&&tt!==null&&(H=yn(tt)),A=a.getDerivedStateFromProps,(tt=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==_t||at!==H)&&Lm(n,f,s,H),wa=!1,at=n.memoizedState,f.state=at,ao(n,s,f,u),io();var lt=n.memoizedState;_!==_t||at!==lt||wa||t!==null&&t.dependencies!==null&&fl(t.dependencies)?(typeof A=="function"&&(tf(n,a,A,s),lt=n.memoizedState),(ht=wa||Um(n,a,ht,s,at,lt,H)||t!==null&&t.dependencies!==null&&fl(t.dependencies))?(tt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,lt,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,lt,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),f.props=s,f.state=lt,f.context=H,s=ht):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&at===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Dl(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=mr(n,t.child,null,u),n.child=mr(n,null,a,u)):Mn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ta(t,n,u),t}function qm(t,n,a,s){return cr(),n.flags|=256,Mn(t,n,a,s),n.child}var sf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function of(t){return{baseLanes:t,cachePool:zp()}}function lf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ti),t}function Ym(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(tn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?La(n):Na(),(t=ke)?(t=n0(t,li),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ta!==null?{id:Ui,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},a=Rp(t),a.return=n,n.child=a,Sn=n,ke=null)):t=null,t===null)throw Ra(n);return Xf(t)?n.lanes=32:n.lanes=536870912,null}var A=s.children;return s=s.fallback,u?(Na(),u=n.mode,A=Ul({mode:"hidden",children:A},u),s=lr(s,u,a,null),A.return=n,s.return=n,A.sibling=s,n.child=A,s=n.child,s.memoizedState=of(a),s.childLanes=lf(t,_,a),n.memoizedState=sf,co(null,s)):(La(n),cf(n,A))}var H=t.memoizedState;if(H!==null&&(A=H.dehydrated,A!==null)){if(f)n.flags&256?(La(n),n.flags&=-257,n=uf(t,n,a)):n.memoizedState!==null?(Na(),n.child=t.child,n.flags|=128,n=null):(Na(),A=s.fallback,u=n.mode,s=Ul({mode:"visible",children:s.children},u),A=lr(A,u,a,null),A.flags|=2,s.return=n,A.return=n,s.sibling=A,n.child=s,mr(n,t.child,null,a),s=n.child,s.memoizedState=of(a),s.childLanes=lf(t,_,a),n.memoizedState=sf,n=co(null,s));else if(La(n),Xf(A)){if(_=A.nextSibling&&A.nextSibling.dataset,_)var tt=_.dgst;_=tt,s=Error(r(419)),s.stack="",s.digest=_,Qs({value:s,source:null,stack:null}),n=uf(t,n,a)}else if(cn||qr(t,n,a,!1),_=(a&t.childLanes)!==0,cn||_){if(_=Ve,_!==null&&(s=Yo(_,a),s!==0&&s!==H.retryLane))throw H.retryLane=s,or(t,s),Xn(_,t,s),af;kf(A)||Hl(),n=uf(t,n,a)}else kf(A)?(n.flags|=192,n.child=t.child,n=null):(t=H.treeContext,ke=ui(A.nextSibling),Sn=n,Se=!0,Aa=null,li=!1,t!==null&&Dp(n,t),n=cf(n,s.children),n.flags|=4096);return n}return u?(Na(),A=s.fallback,u=n.mode,H=t.child,tt=H.sibling,s=Yi(H,{mode:"hidden",children:s.children}),s.subtreeFlags=H.subtreeFlags&65011712,tt!==null?A=Yi(tt,A):(A=lr(A,u,a,null),A.flags|=2),A.return=n,s.return=n,s.sibling=A,n.child=s,co(null,s),s=n.child,A=t.child.memoizedState,A===null?A=of(a):(u=A.cachePool,u!==null?(H=on._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=zp(),A={baseLanes:A.baseLanes|a,cachePool:u}),s.memoizedState=A,s.childLanes=lf(t,_,a),n.memoizedState=sf,co(t.child,s)):(La(n),a=t.child,t=a.sibling,a=Yi(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function cf(t,n){return n=Ul({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ul(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function uf(t,n,a){return mr(n,t.child,null,a),t=cf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Zm(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),bu(t.return,n,a)}function ff(t,n,a,s,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function Km(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var _=tn.current,A=(_&2)!==0;if(A?(_=_&1|2,n.flags|=128):_&=1,vt(tn,_),Mn(t,n,s,a),s=Se?Ks:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Zm(t,a,n);else if(t.tag===19)Zm(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&xl(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),ff(n,!1,u,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&xl(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}ff(n,!0,a,null,f,s);break;case"together":ff(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function ta(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(qr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=Yi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Yi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function df(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&fl(t)))}function Tx(t,n,a){switch(n.tag){case 3:Tt(n,n.stateNode.containerInfo),Ca(n,on,t.memoizedState.cache),cr();break;case 27:case 5:Kt(n);break;case 4:Tt(n,n.stateNode.containerInfo);break;case 10:Ca(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,zu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(La(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Ym(t,n,a):(La(n),t=ta(t,n,a),t!==null?t.sibling:null);La(n);break;case 19:var u=(t.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(qr(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Km(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),vt(tn,tn.current),s)break;return null;case 22:return n.lanes=0,Vm(t,n,a,n.pendingProps);case 24:Ca(n,on,t.memoizedState.cache)}return ta(t,n,a)}function Qm(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!df(t,a)&&(n.flags&128)===0)return cn=!1,Tx(t,n,a);cn=(t.flags&131072)!==0}else cn=!1,Se&&(n.flags&1048576)!==0&&wp(n,Ks,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=hr(n.elementType),n.type=t,typeof t=="function")gu(t)?(s=_r(t,s),n.tag=1,n=jm(null,n,t,s,a)):(n.tag=0,n=rf(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===U){n.tag=11,n=Im(null,n,t,s,a);break t}else if(u===N){n.tag=14,n=Hm(null,n,t,s,a);break t}}throw n=ut(t)||t,Error(r(306,n,""))}}return n;case 0:return rf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=_r(s,n.pendingProps),jm(t,n,s,u,a);case 3:t:{if(Tt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,Uu(t,n),ao(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Ca(n,on,s),s!==f.cache&&Tu(n,[on],a,!0),io(),s=_.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=qm(t,n,s,a);break t}else if(s!==u){u=ri(Error(r(424)),n),Qs(u),n=qm(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,ke=ui(t.firstChild),Sn=n,Se=!0,Aa=null,li=!0,a=Vp(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(cr(),s===u){n=ta(t,n,a);break t}Mn(t,n,s,a)}n=n.child}return n;case 26:return Dl(t,n),t===null?(a=l0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(a=n.type,t=n.pendingProps,s=ql(it.current).createElement(a),s[an]=n,s[dn]=t,En(s,a,t),W(s),n.stateNode=s):n.memoizedState=l0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Kt(n),t===null&&Se&&(s=n.stateNode=r0(n.type,n.pendingProps,it.current),Sn=n,li=!0,u=ke,Ga(n.type)?(Wf=u,ke=ui(s.firstChild)):ke=u),Mn(t,n,n.pendingProps.children,a),Dl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=s=ke)&&(s=eS(s,n.type,n.pendingProps,li),s!==null?(n.stateNode=s,Sn=n,ke=ui(s.firstChild),li=!1,u=!0):u=!1),u||Ra(n)),Kt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,s=f.children,Hf(u,f)?s=null:_!==null&&Hf(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Fu(t,n,gx,null,null,a),To._currentValue=u),Dl(t,n),Mn(t,n,s,a),n.child;case 6:return t===null&&Se&&((t=a=ke)&&(a=nS(a,n.pendingProps,li),a!==null?(n.stateNode=a,Sn=n,ke=null,t=!0):t=!1),t||Ra(n)),null;case 13:return Ym(t,n,a);case 4:return Tt(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=mr(n,null,s,a):Mn(t,n,s,a),n.child;case 11:return Im(t,n,n.type,n.pendingProps,a);case 7:return Mn(t,n,n.pendingProps,a),n.child;case 8:return Mn(t,n,n.pendingProps.children,a),n.child;case 12:return Mn(t,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,Ca(n,n.type,s.value),Mn(t,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,fr(n),u=yn(u),s=s(u),n.flags|=1,Mn(t,n,s,a),n.child;case 14:return Hm(t,n,n.type,n.pendingProps,a);case 15:return Gm(t,n,n.type,n.pendingProps,a);case 19:return Km(t,n,a);case 31:return bx(t,n,a);case 22:return Vm(t,n,a,n.pendingProps);case 24:return fr(n),s=yn(on),t===null?(u=Cu(),u===null&&(u=Ve,f=Au(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Du(n),Ca(n,on,u)):((t.lanes&a)!==0&&(Uu(t,n),ao(n,null,null,a),io()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ca(n,on,s)):(s=f.cache,Ca(n,on,s),s!==u.cache&&Tu(n,[on],a,!0))),Mn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ea(t){t.flags|=4}function hf(t,n,a,s,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(bg())t.flags|=8192;else throw pr=ml,wu}else t.flags&=-16777217}function Jm(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!h0(n))if(bg())t.flags|=8192;else throw pr=ml,wu}function Ll(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Pe():536870912,t.lanes|=n,rs|=n)}function uo(t,n){if(!Se)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null}}function Xe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Ax(t,n,a){var s=n.pendingProps;switch(Su(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xe(n),null;case 1:return Xe(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Qi(on),kt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(jr(n)?ea(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Mu())),Xe(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(ea(n),f!==null?(Xe(n),Jm(n,f)):(Xe(n),hf(n,u,null,s,a))):f?f!==t.memoizedState?(ea(n),Xe(n),Jm(n,f)):(Xe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ea(n),Xe(n),hf(n,u,t,s,a)),null;case 27:if($t(n),a=it.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ea(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Xe(n),null}t=Rt.current,jr(n)?Up(n):(t=r0(u,s,a),n.stateNode=t,ea(n))}return Xe(n),null;case 5:if($t(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ea(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Xe(n),null}if(f=Rt.current,jr(n))Up(n);else{var _=ql(it.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}f[an]=n,f[dn]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(En(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ea(n)}}return Xe(n),hf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ea(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=it.current,jr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Sn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[an]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Yg(t.nodeValue,a)),t||Ra(n,!0)}else t=ql(t).createTextNode(s),t[an]=n,n.stateNode=t}return Xe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=jr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[an]=n}else cr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Xe(n),t=!1}else a=Mu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Jn(n),n):(Jn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Xe(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=jr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[an]=n}else cr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Xe(n),u=!1}else u=Mu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Jn(n),n):(Jn(n),null)}return Jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Ll(n,n.updateQueue),Xe(n),null);case 4:return kt(),t===null&&Pf(n.stateNode.containerInfo),Xe(n),null;case 10:return Qi(n.type),Xe(n),null;case 19:if(Y(tn),s=n.memoizedState,s===null)return Xe(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)uo(s,!1);else{if(Je!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=xl(t),f!==null){for(n.flags|=128,uo(s,!1),t=f.updateQueue,n.updateQueue=t,Ll(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Ap(a,t),a=a.sibling;return vt(tn,tn.current&1|2),Se&&Zi(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&E()>Bl&&(n.flags|=128,u=!0,uo(s,!1),n.lanes=4194304)}else{if(!u)if(t=xl(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Ll(n,t),uo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!Se)return Xe(n),null}else 2*E()-s.renderingStartTime>Bl&&a!==536870912&&(n.flags|=128,u=!0,uo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=E(),t.sibling=null,a=tn.current,vt(tn,u?a&1|2:a&1),Se&&Zi(n,s.treeForkCount),t):(Xe(n),null);case 22:case 23:return Jn(n),Pu(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Xe(n),n.subtreeFlags&6&&(n.flags|=8192)):Xe(n),a=n.updateQueue,a!==null&&Ll(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Y(dr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Qi(on),Xe(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function Rx(t,n){switch(Su(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Qi(on),kt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return $t(n),null;case 31:if(n.memoizedState!==null){if(Jn(n),n.alternate===null)throw Error(r(340));cr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Jn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));cr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Y(tn),null;case 4:return kt(),null;case 10:return Qi(n.type),null;case 22:case 23:return Jn(n),Pu(),t!==null&&Y(dr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Qi(on),null;case 25:return null;default:return null}}function $m(t,n){switch(Su(n),n.tag){case 3:Qi(on),kt();break;case 26:case 27:case 5:$t(n);break;case 4:kt();break;case 31:n.memoizedState!==null&&Jn(n);break;case 13:Jn(n);break;case 19:Y(tn);break;case 10:Qi(n.type);break;case 22:case 23:Jn(n),Pu(),t!==null&&Y(dr);break;case 24:Qi(on)}}function fo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,_=a.inst;s=f(),_.destroy=s}a=a.next}while(a!==u)}}catch(A){Be(n,n.return,A)}}function Oa(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var _=s.inst,A=_.destroy;if(A!==void 0){_.destroy=void 0,u=n;var H=a,tt=A;try{tt()}catch(ht){Be(u,H,ht)}}}s=s.next}while(s!==f)}}catch(ht){Be(n,n.return,ht)}}function tg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Xp(n,a)}catch(s){Be(t,t.return,s)}}}function eg(t,n,a){a.props=_r(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Be(t,n,s)}}function ho(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(u){Be(t,n,u)}}function Ni(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Be(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Be(t,n,u)}else a.current=null}function ng(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Be(t,t.return,u)}}function pf(t,n,a){try{var s=t.stateNode;Zx(s,t.type,a,n),s[dn]=n}catch(u){Be(t,t.return,u)}}function ig(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ga(t.type)||t.tag===4}function mf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ig(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ga(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gf(t,n,a){var s=t.tag;if(s===5||s===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ji));else if(s!==4&&(s===27&&Ga(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(gf(t,n,a),t=t.sibling;t!==null;)gf(t,n,a),t=t.sibling}function Nl(t,n,a){var s=t.tag;if(s===5||s===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(s!==4&&(s===27&&Ga(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Nl(t,n,a),t=t.sibling;t!==null;)Nl(t,n,a),t=t.sibling}function ag(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);En(n,s,a),n[an]=t,n[dn]=a}catch(f){Be(t,t.return,f)}}var na=!1,un=!1,_f=!1,rg=typeof WeakSet=="function"?WeakSet:Set,_n=null;function Cx(t,n){if(t=t.containerInfo,Ff=tc,t=_p(t),cu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var _=0,A=-1,H=-1,tt=0,ht=0,_t=t,at=null;e:for(;;){for(var lt;_t!==a||u!==0&&_t.nodeType!==3||(A=_+u),_t!==f||s!==0&&_t.nodeType!==3||(H=_+s),_t.nodeType===3&&(_+=_t.nodeValue.length),(lt=_t.firstChild)!==null;)at=_t,_t=lt;for(;;){if(_t===t)break e;if(at===a&&++tt===u&&(A=_),at===f&&++ht===s&&(H=_),(lt=_t.nextSibling)!==null)break;_t=at,at=_t.parentNode}_t=lt}a=A===-1||H===-1?null:{start:A,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(If={focusedElem:t,selectionRange:a},tc=!1,_n=n;_n!==null;)if(n=_n,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,_n=t;else for(;_n!==null;){switch(n=_n,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var Gt=_r(a.type,u);t=s.getSnapshotBeforeUpdate(Gt,f),s.__reactInternalSnapshotBeforeUpdate=t}catch(Jt){Be(a,a.return,Jt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Vf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Vf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,_n=t;break}_n=n.return}}function sg(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:aa(t,a),s&4&&fo(5,a);break;case 1:if(aa(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Be(a,a.return,_)}else{var u=_r(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Be(a,a.return,_)}}s&64&&tg(a),s&512&&ho(a,a.return);break;case 3:if(aa(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Xp(t,n)}catch(_){Be(a,a.return,_)}}break;case 27:n===null&&s&4&&ag(a);case 26:case 5:aa(t,a),n===null&&s&4&&ng(a),s&512&&ho(a,a.return);break;case 12:aa(t,a);break;case 31:aa(t,a),s&4&&cg(t,a);break;case 13:aa(t,a),s&4&&ug(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Bx.bind(null,a),iS(t,a))));break;case 22:if(s=a.memoizedState!==null||na,!s){n=n!==null&&n.memoizedState!==null||un,u=na;var f=un;na=s,(un=n)&&!f?ra(t,a,(a.subtreeFlags&8772)!==0):aa(t,a),na=u,un=f}break;case 30:break;default:aa(t,a)}}function og(t){var n=t.alternate;n!==null&&(t.alternate=null,og(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Hs(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ye=null,Hn=!1;function ia(t,n,a){for(a=a.child;a!==null;)lg(t,n,a),a=a.sibling}function lg(t,n,a){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(Et,a)}catch{}switch(a.tag){case 26:un||Ni(a,n),ia(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:un||Ni(a,n);var s=Ye,u=Hn;Ga(a.type)&&(Ye=a.stateNode,Hn=!1),ia(t,n,a),Mo(a.stateNode),Ye=s,Hn=u;break;case 5:un||Ni(a,n);case 6:if(s=Ye,u=Hn,Ye=null,ia(t,n,a),Ye=s,Hn=u,Ye!==null)if(Hn)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(a.stateNode)}catch(f){Be(a,n,f)}else try{Ye.removeChild(a.stateNode)}catch(f){Be(a,n,f)}break;case 18:Ye!==null&&(Hn?(t=Ye,t0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),hs(t)):t0(Ye,a.stateNode));break;case 4:s=Ye,u=Hn,Ye=a.stateNode.containerInfo,Hn=!0,ia(t,n,a),Ye=s,Hn=u;break;case 0:case 11:case 14:case 15:Oa(2,a,n),un||Oa(4,a,n),ia(t,n,a);break;case 1:un||(Ni(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&eg(a,n,s)),ia(t,n,a);break;case 21:ia(t,n,a);break;case 22:un=(s=un)||a.memoizedState!==null,ia(t,n,a),un=s;break;default:ia(t,n,a)}}function cg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{hs(t)}catch(a){Be(n,n.return,a)}}}function ug(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{hs(t)}catch(a){Be(n,n.return,a)}}function wx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new rg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new rg),n;default:throw Error(r(435,t.tag))}}function Ol(t,n){var a=wx(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=Fx.bind(null,t,s);s.then(u,u)}})}function Gn(t,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],f=t,_=n,A=_;t:for(;A!==null;){switch(A.tag){case 27:if(Ga(A.type)){Ye=A.stateNode,Hn=!1;break t}break;case 5:Ye=A.stateNode,Hn=!1;break t;case 3:case 4:Ye=A.stateNode.containerInfo,Hn=!0;break t}A=A.return}if(Ye===null)throw Error(r(160));lg(f,_,u),Ye=null,Hn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)fg(n,t),n=n.sibling}var Mi=null;function fg(t,n){var a=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Gn(n,t),Vn(t),s&4&&(Oa(3,t,t.return),fo(3,t),Oa(5,t,t.return));break;case 1:Gn(n,t),Vn(t),s&512&&(un||a===null||Ni(a,a.return)),s&64&&na&&(t=t.updateQueue,t!==null&&(s=t.callbacks,s!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=Mi;if(Gn(n,t),Vn(t),s&512&&(un||a===null||Ni(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=t.memoizedState,a===null)if(s===null)if(t.stateNode===null){t:{s=t.type,a=t.memoizedProps,u=u.ownerDocument||u;e:switch(s){case"title":f=u.getElementsByTagName("title")[0],(!f||f[nr]||f[an]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(s),u.head.insertBefore(f,u.querySelector("head > title"))),En(f,s,a),f[an]=t,W(f),s=f;break t;case"link":var _=f0("link","href",u).get(s+(a.href||""));if(_){for(var A=0;A<_.length;A++)if(f=_[A],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(A,1);break e}}f=u.createElement(s),En(f,s,a),u.head.appendChild(f);break;case"meta":if(_=f0("meta","content",u).get(s+(a.content||""))){for(A=0;A<_.length;A++)if(f=_[A],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(A,1);break e}}f=u.createElement(s),En(f,s,a),u.head.appendChild(f);break;default:throw Error(r(468,s))}f[an]=t,W(f),s=f}t.stateNode=s}else d0(u,t.type,t.stateNode);else t.stateNode=u0(u,s,t.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?d0(u,t.type,t.stateNode):u0(u,s,t.memoizedProps)):s===null&&t.stateNode!==null&&pf(t,t.memoizedProps,a.memoizedProps)}break;case 27:Gn(n,t),Vn(t),s&512&&(un||a===null||Ni(a,a.return)),a!==null&&s&4&&pf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Gn(n,t),Vn(t),s&512&&(un||a===null||Ni(a,a.return)),t.flags&32){u=t.stateNode;try{Nn(u,"")}catch(Gt){Be(t,t.return,Gt)}}s&4&&t.stateNode!=null&&(u=t.memoizedProps,pf(t,u,a!==null?a.memoizedProps:u)),s&1024&&(_f=!0);break;case 6:if(Gn(n,t),Vn(t),s&4){if(t.stateNode===null)throw Error(r(162));s=t.memoizedProps,a=t.stateNode;try{a.nodeValue=s}catch(Gt){Be(t,t.return,Gt)}}break;case 3:if(Kl=null,u=Mi,Mi=Yl(n.containerInfo),Gn(n,t),Mi=u,Vn(t),s&4&&a!==null&&a.memoizedState.isDehydrated)try{hs(n.containerInfo)}catch(Gt){Be(t,t.return,Gt)}_f&&(_f=!1,dg(t));break;case 4:s=Mi,Mi=Yl(t.stateNode.containerInfo),Gn(n,t),Vn(t),Mi=s;break;case 12:Gn(n,t),Vn(t);break;case 31:Gn(n,t),Vn(t),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Ol(t,s)));break;case 13:Gn(n,t),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(zl=E()),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Ol(t,s)));break;case 22:u=t.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,tt=na,ht=un;if(na=tt||u,un=ht||H,Gn(n,t),un=ht,na=tt,Vn(t),s&8192)t:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||na||un||vr(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(f=H.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{A=H.stateNode;var _t=H.memoizedProps.style,at=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;A.style.display=at==null||typeof at=="boolean"?"":(""+at).trim()}}catch(Gt){Be(H,H.return,Gt)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(Gt){Be(H,H.return,Gt)}}}else if(n.tag===18){if(a===null){H=n;try{var lt=H.stateNode;u?e0(lt,!0):e0(H.stateNode,!1)}catch(Gt){Be(H,H.return,Gt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=t.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Ol(t,a))));break;case 19:Gn(n,t),Vn(t),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Ol(t,s)));break;case 30:break;case 21:break;default:Gn(n,t),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(ig(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=mf(t);Nl(t,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(Nn(_,""),a.flags&=-33);var A=mf(t);Nl(t,A,_);break;case 3:case 4:var H=a.stateNode.containerInfo,tt=mf(t);gf(t,tt,H);break;default:throw Error(r(161))}}catch(ht){Be(t,t.return,ht)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function dg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;dg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)sg(t,n.alternate,n),n=n.sibling}function vr(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Oa(4,n,n.return),vr(n);break;case 1:Ni(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&eg(n,n.return,a),vr(n);break;case 27:Mo(n.stateNode);case 26:case 5:Ni(n,n.return),vr(n);break;case 22:n.memoizedState===null&&vr(n);break;case 30:vr(n);break;default:vr(n)}t=t.sibling}}function ra(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:ra(u,f,a),fo(4,f);break;case 1:if(ra(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Be(s,s.return,tt)}if(s=f,u=s.updateQueue,u!==null){var A=s.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)kp(H[u],A)}catch(tt){Be(s,s.return,tt)}}a&&_&64&&tg(f),ho(f,f.return);break;case 27:ag(f);case 26:case 5:ra(u,f,a),a&&s===null&&_&4&&ng(f),ho(f,f.return);break;case 12:ra(u,f,a);break;case 31:ra(u,f,a),a&&_&4&&cg(u,f);break;case 13:ra(u,f,a),a&&_&4&&ug(u,f);break;case 22:f.memoizedState===null&&ra(u,f,a),ho(f,f.return);break;case 30:break;default:ra(u,f,a)}n=n.sibling}}function vf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Js(a))}function xf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Js(t))}function Ei(t,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)hg(t,n,a,s),n=n.sibling}function hg(t,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,s),u&2048&&fo(9,n);break;case 1:Ei(t,n,a,s);break;case 3:Ei(t,n,a,s),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Js(t)));break;case 12:if(u&2048){Ei(t,n,a,s),t=n.stateNode;try{var f=n.memoizedProps,_=f.id,A=f.onPostCommit;typeof A=="function"&&A(_,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(H){Be(n,n.return,H)}}else Ei(t,n,a,s);break;case 31:Ei(t,n,a,s);break;case 13:Ei(t,n,a,s);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?Ei(t,n,a,s):po(t,n):f._visibility&2?Ei(t,n,a,s):(f._visibility|=2,ns(t,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&vf(_,n);break;case 24:Ei(t,n,a,s),u&2048&&xf(n.alternate,n);break;default:Ei(t,n,a,s)}}function ns(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,A=a,H=s,tt=_.flags;switch(_.tag){case 0:case 11:case 15:ns(f,_,A,H,u),fo(8,_);break;case 23:break;case 22:var ht=_.stateNode;_.memoizedState!==null?ht._visibility&2?ns(f,_,A,H,u):po(f,_):(ht._visibility|=2,ns(f,_,A,H,u)),u&&tt&2048&&vf(_.alternate,_);break;case 24:ns(f,_,A,H,u),u&&tt&2048&&xf(_.alternate,_);break;default:ns(f,_,A,H,u)}n=n.sibling}}function po(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:po(a,s),u&2048&&vf(s.alternate,s);break;case 24:po(a,s),u&2048&&xf(s.alternate,s);break;default:po(a,s)}n=n.sibling}}var mo=8192;function is(t,n,a){if(t.subtreeFlags&mo)for(t=t.child;t!==null;)pg(t,n,a),t=t.sibling}function pg(t,n,a){switch(t.tag){case 26:is(t,n,a),t.flags&mo&&t.memoizedState!==null&&mS(a,Mi,t.memoizedState,t.memoizedProps);break;case 5:is(t,n,a);break;case 3:case 4:var s=Mi;Mi=Yl(t.stateNode.containerInfo),is(t,n,a),Mi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=mo,mo=16777216,is(t,n,a),mo=s):is(t,n,a));break;default:is(t,n,a)}}function mg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function go(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];_n=s,_g(s,t)}mg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)gg(t),t=t.sibling}function gg(t){switch(t.tag){case 0:case 11:case 15:go(t),t.flags&2048&&Oa(9,t,t.return);break;case 3:go(t);break;case 12:go(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Pl(t)):go(t);break;default:go(t)}}function Pl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];_n=s,_g(s,t)}mg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Oa(8,n,n.return),Pl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pl(n));break;default:Pl(n)}t=t.sibling}}function _g(t,n){for(;_n!==null;){var a=_n;switch(a.tag){case 0:case 11:case 15:Oa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Js(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,_n=s;else t:for(a=t;_n!==null;){s=_n;var u=s.sibling,f=s.return;if(og(s),s===a){_n=null;break t}if(u!==null){u.return=f,_n=u;break t}_n=f}}}var Dx={getCacheForType:function(t){var n=yn(on),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return yn(on).controller.signal}},Ux=typeof WeakMap=="function"?WeakMap:Map,De=0,Ve=null,me=null,ve=0,ze=0,$n=null,Pa=!1,as=!1,Sf=!1,sa=0,Je=0,za=0,xr=0,yf=0,ti=0,rs=0,_o=null,kn=null,Mf=!1,zl=0,vg=0,Bl=1/0,Fl=null,Ba=null,pn=0,Fa=null,ss=null,oa=0,Ef=0,bf=null,xg=null,vo=0,Tf=null;function ei(){return(De&2)!==0&&ve!==0?ve&-ve:z.T!==null?Uf():Di()}function Sg(){if(ti===0)if((ve&536870912)===0||Se){var t=At;At<<=1,(At&3932160)===0&&(At=262144),ti=t}else ti=536870912;return t=Qn.current,t!==null&&(t.flags|=32),ti}function Xn(t,n,a){(t===Ve&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(os(t,0),Ia(t,ve,ti,!1)),Dn(t,a),((De&2)===0||t!==Ve)&&(t===Ve&&((De&2)===0&&(xr|=a),Je===4&&Ia(t,ve,ti,!1)),Oi(t))}function yg(t,n,a){if((De&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||It(t,n),u=s?Ox(t,n):Rf(t,n,!0),f=s;do{if(u===0){as&&!s&&Ia(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!Lx(a)){u=Rf(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var A=t;u=_o;var H=A.current.memoizedState.isDehydrated;if(H&&(os(A,_).flags|=256),_=Rf(A,_,!1),_!==2){if(Sf&&!H){A.errorRecoveryDisabledLanes|=f,xr|=f,u=4;break t}f=kn,kn=u,f!==null&&(kn===null?kn=f:kn.push.apply(kn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){os(t,0),Ia(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ia(s,n,ti,!Pa);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=zl+300-E(),10<u)){if(Ia(s,n,ti,!Pa),ft(s,0,!0)!==0)break t;oa=n,s.timeoutHandle=Jg(Mg.bind(null,s,a,kn,Fl,Mf,n,ti,xr,rs,Pa,f,"Throttled",-0,0),u);break t}Mg(s,a,kn,Fl,Mf,n,ti,xr,rs,Pa,f,null,-0,0)}}break}while(!0);Oi(t)}function Mg(t,n,a,s,u,f,_,A,H,tt,ht,_t,at,lt){if(t.timeoutHandle=-1,_t=n.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},pg(n,f,_t);var Gt=(f&62914560)===f?zl-E():(f&4194048)===f?vg-E():0;if(Gt=gS(_t,Gt),Gt!==null){oa=f,t.cancelPendingCommit=Gt(Dg.bind(null,t,n,f,a,s,u,_,A,H,ht,_t,null,at,lt)),Ia(t,f,_,!tt);return}}Dg(t,n,f,a,s,u,_,A,H)}function Lx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!Zn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ia(t,n,a,s){n&=~yf,n&=~xr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-Nt(u),_=1<<f;s[f]=-1,u&=~_}a!==0&&Is(t,a,n)}function Il(){return(De&6)===0?(xo(0),!1):!0}function Af(){if(me!==null){if(ze===0)var t=me.return;else t=me,Ki=ur=null,Gu(t),Qr=null,to=0,t=me;for(;t!==null;)$m(t.alternate,t),t=t.return;me=null}}function os(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,Jx(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),oa=0,Af(),Ve=t,me=a=Yi(t.current,null),ve=n,ze=0,$n=null,Pa=!1,as=It(t,n),Sf=!1,rs=ti=yf=xr=za=Je=0,kn=_o=null,Mf=!1,(n&8)!==0&&(n|=n&32);var s=t.entangledLanes;if(s!==0)for(t=t.entanglements,s&=n;0<s;){var u=31-Nt(s),f=1<<u;n|=t[u],s&=~f}return sa=n,sl(),a}function Eg(t,n){le=null,z.H=lo,n===Kr||n===pl?(n=Ip(),ze=3):n===wu?(n=Ip(),ze=4):ze=n===af?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,$n=n,me===null&&(Je=1,Cl(t,ri(n,t.current)))}function bg(){var t=Qn.current;return t===null?!0:(ve&4194048)===ve?ci===null:(ve&62914560)===ve||(ve&536870912)!==0?t===ci:!1}function Tg(){var t=z.H;return z.H=lo,t===null?lo:t}function Ag(){var t=z.A;return z.A=Dx,t}function Hl(){Je=4,Pa||(ve&4194048)!==ve&&Qn.current!==null||(as=!0),(za&134217727)===0&&(xr&134217727)===0||Ve===null||Ia(Ve,ve,ti,!1)}function Rf(t,n,a){var s=De;De|=2;var u=Tg(),f=Ag();(Ve!==t||ve!==n)&&(Fl=null,os(t,n)),n=!1;var _=Je;t:do try{if(ze!==0&&me!==null){var A=me,H=$n;switch(ze){case 8:Af(),_=6;break t;case 3:case 2:case 9:case 6:Qn.current===null&&(n=!0);var tt=ze;if(ze=0,$n=null,ls(t,A,H,tt),a&&as){_=0;break t}break;default:tt=ze,ze=0,$n=null,ls(t,A,H,tt)}}Nx(),_=Je;break}catch(ht){Eg(t,ht)}while(!0);return n&&t.shellSuspendCounter++,Ki=ur=null,De=s,z.H=u,z.A=f,me===null&&(Ve=null,ve=0,sl()),_}function Nx(){for(;me!==null;)Rg(me)}function Ox(t,n){var a=De;De|=2;var s=Tg(),u=Ag();Ve!==t||ve!==n?(Fl=null,Bl=E()+500,os(t,n)):as=It(t,n);t:do try{if(ze!==0&&me!==null){n=me;var f=$n;e:switch(ze){case 1:ze=0,$n=null,ls(t,n,f,1);break;case 2:case 9:if(Bp(f)){ze=0,$n=null,Cg(n);break}n=function(){ze!==2&&ze!==9||Ve!==t||(ze=7),Oi(t)},f.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Bp(f)?(ze=0,$n=null,Cg(n)):(ze=0,$n=null,ls(t,n,f,7));break;case 5:var _=null;switch(me.tag){case 26:_=me.memoizedState;case 5:case 27:var A=me;if(_?h0(_):A.stateNode.complete){ze=0,$n=null;var H=A.sibling;if(H!==null)me=H;else{var tt=A.return;tt!==null?(me=tt,Gl(tt)):me=null}break e}}ze=0,$n=null,ls(t,n,f,5);break;case 6:ze=0,$n=null,ls(t,n,f,6);break;case 8:Af(),Je=6;break t;default:throw Error(r(462))}}Px();break}catch(ht){Eg(t,ht)}while(!0);return Ki=ur=null,z.H=s,z.A=u,De=a,me!==null?0:(Ve=null,ve=0,sl(),Je)}function Px(){for(;me!==null&&!jt();)Rg(me)}function Rg(t){var n=Qm(t.alternate,t,sa);t.memoizedProps=t.pendingProps,n===null?Gl(t):me=n}function Cg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Wm(a,n,n.pendingProps,n.type,void 0,ve);break;case 11:n=Wm(a,n,n.pendingProps,n.type.render,n.ref,ve);break;case 5:Gu(n);default:$m(a,n),n=me=Ap(n,sa),n=Qm(a,n,sa)}t.memoizedProps=t.pendingProps,n===null?Gl(t):me=n}function ls(t,n,a,s){Ki=ur=null,Gu(n),Qr=null,to=0;var u=n.return;try{if(Ex(t,u,n,a,ve)){Je=1,Cl(t,ri(a,t.current)),me=null;return}}catch(f){if(u!==null)throw me=u,f;Je=1,Cl(t,ri(a,t.current)),me=null;return}n.flags&32768?(Se||s===1?t=!0:as||(ve&536870912)!==0?t=!1:(Pa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Qn.current,s!==null&&s.tag===13&&(s.flags|=16384))),wg(n,t)):Gl(n)}function Gl(t){var n=t;do{if((n.flags&32768)!==0){wg(n,Pa);return}t=n.return;var a=Ax(n.alternate,n,sa);if(a!==null){me=a;return}if(n=n.sibling,n!==null){me=n;return}me=n=t}while(n!==null);Je===0&&(Je=5)}function wg(t,n){do{var a=Rx(t.alternate,t);if(a!==null){a.flags&=32767,me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){me=t;return}me=t=a}while(t!==null);Je=6,me=null}function Dg(t,n,a,s,u,f,_,A,H){t.cancelPendingCommit=null;do Vl();while(pn!==0);if((De&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=pu,_i(t,a,f,_,A,H),t===Ve&&(me=Ve=null,ve=0),ss=n,Fa=t,oa=a,Ef=f,bf=u,xg=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Ix(dt,function(){return Pg(),null})):(t.callbackNode=null,t.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=z.T,z.T=null,u=I.p,I.p=2,_=De,De|=4;try{Cx(t,n,a)}finally{De=_,I.p=u,z.T=s}}pn=1,Ug(),Lg(),Ng()}}function Ug(){if(pn===1){pn=0;var t=Fa,n=ss,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=z.T,z.T=null;var s=I.p;I.p=2;var u=De;De|=4;try{fg(n,t);var f=If,_=_p(t.containerInfo),A=f.focusedElem,H=f.selectionRange;if(_!==A&&A&&A.ownerDocument&&gp(A.ownerDocument.documentElement,A)){if(H!==null&&cu(A)){var tt=H.start,ht=H.end;if(ht===void 0&&(ht=tt),"selectionStart"in A)A.selectionStart=tt,A.selectionEnd=Math.min(ht,A.value.length);else{var _t=A.ownerDocument||document,at=_t&&_t.defaultView||window;if(at.getSelection){var lt=at.getSelection(),Gt=A.textContent.length,Jt=Math.min(H.start,Gt),Ge=H.end===void 0?Jt:Math.min(H.end,Gt);!lt.extend&&Jt>Ge&&(_=Ge,Ge=Jt,Jt=_);var Z=mp(A,Jt),X=mp(A,Ge);if(Z&&X&&(lt.rangeCount!==1||lt.anchorNode!==Z.node||lt.anchorOffset!==Z.offset||lt.focusNode!==X.node||lt.focusOffset!==X.offset)){var $=_t.createRange();$.setStart(Z.node,Z.offset),lt.removeAllRanges(),Jt>Ge?(lt.addRange($),lt.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),lt.addRange($))}}}}for(_t=[],lt=A;lt=lt.parentNode;)lt.nodeType===1&&_t.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var gt=_t[A];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}tc=!!Ff,If=Ff=null}finally{De=u,I.p=s,z.T=a}}t.current=n,pn=2}}function Lg(){if(pn===2){pn=0;var t=Fa,n=ss,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=z.T,z.T=null;var s=I.p;I.p=2;var u=De;De|=4;try{sg(t,n.alternate,n)}finally{De=u,I.p=s,z.T=a}}pn=3}}function Ng(){if(pn===4||pn===3){pn=0,P();var t=Fa,n=ss,a=oa,s=xg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?pn=5:(pn=0,ss=Fa=null,Og(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Ba=null),Or(a),n=n.stateNode,yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(Et,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=z.T,u=I.p,I.p=2,z.T=null;try{for(var f=t.onRecoverableError,_=0;_<s.length;_++){var A=s[_];f(A.value,{componentStack:A.stack})}}finally{z.T=n,I.p=u}}(oa&3)!==0&&Vl(),Oi(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Tf?vo++:(vo=0,Tf=t):vo=0,xo(0)}}function Og(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Js(n)))}function Vl(){return Ug(),Lg(),Ng(),Pg()}function Pg(){if(pn!==5)return!1;var t=Fa,n=Ef;Ef=0;var a=Or(oa),s=z.T,u=I.p;try{I.p=32>a?32:a,z.T=null,a=bf,bf=null;var f=Fa,_=oa;if(pn=0,ss=Fa=null,oa=0,(De&6)!==0)throw Error(r(331));var A=De;if(De|=4,gg(f.current),hg(f,f.current,_,a),De=A,xo(0,!1),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(Et,f)}catch{}return!0}finally{I.p=u,z.T=s,Og(t,n)}}function zg(t,n,a){n=ri(a,n),n=nf(t.stateNode,n,2),t=Ua(t,n,2),t!==null&&(Dn(t,2),Oi(t))}function Be(t,n,a){if(t.tag===3)zg(t,t,a);else for(;n!==null;){if(n.tag===3){zg(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ba===null||!Ba.has(s))){t=ri(a,t),a=Bm(2),s=Ua(n,a,2),s!==null&&(Fm(a,s,n,t),Dn(s,2),Oi(s));break}}n=n.return}}function Cf(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Ux;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Sf=!0,u.add(a),t=zx.bind(null,t,n,a),n.then(t,t))}function zx(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ve===t&&(ve&a)===a&&(Je===4||Je===3&&(ve&62914560)===ve&&300>E()-zl?(De&2)===0&&os(t,0):yf|=a,rs===ve&&(rs=0)),Oi(t)}function Bg(t,n){n===0&&(n=Pe()),t=or(t,n),t!==null&&(Dn(t,n),Oi(t))}function Bx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Bg(t,a)}function Fx(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Bg(t,a)}function Ix(t,n){return Me(t,n)}var kl=null,cs=null,wf=!1,Xl=!1,Df=!1,Ha=0;function Oi(t){t!==cs&&t.next===null&&(cs===null?kl=cs=t:cs=cs.next=t),Xl=!0,wf||(wf=!0,Gx())}function xo(t,n){if(!Df&&Xl){Df=!0;do for(var a=!1,s=kl;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var _=s.suspendedLanes,A=s.pingedLanes;f=(1<<31-Nt(42|t)+1)-1,f&=u&~(_&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Gg(s,f))}else f=ve,f=ft(s,s===Ve?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||It(s,f)||(a=!0,Gg(s,f));s=s.next}while(a);Df=!1}}function Hx(){Fg()}function Fg(){Xl=wf=!1;var t=0;Ha!==0&&Qx()&&(t=Ha);for(var n=E(),a=null,s=kl;s!==null;){var u=s.next,f=Ig(s,n);f===0?(s.next=null,a===null?kl=u:a.next=u,u===null&&(cs=a)):(a=s,(t!==0||(f&3)!==0)&&(Xl=!0)),s=u}pn!==0&&pn!==5||xo(t),Ha!==0&&(Ha=0)}function Ig(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Nt(f),A=1<<_,H=u[_];H===-1?((A&a)===0||(A&s)!==0)&&(u[_]=ne(A,n)):H<=n&&(t.expiredLanes|=A),f&=~A}if(n=Ve,a=ve,a=ft(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Le(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||It(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Le(s),Or(a)){case 2:case 8:a=St;break;case 32:a=dt;break;case 268435456:a=wt;break;default:a=dt}return s=Hg.bind(null,t),a=Me(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Le(s),t.callbackPriority=2,t.callbackNode=null,2}function Hg(t,n){if(pn!==0&&pn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Vl()&&t.callbackNode!==a)return null;var s=ve;return s=ft(t,t===Ve?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(yg(t,s,n),Ig(t,E()),t.callbackNode!=null&&t.callbackNode===a?Hg.bind(null,t):null)}function Gg(t,n){if(Vl())return null;yg(t,n,!0)}function Gx(){$x(function(){(De&6)!==0?Me(mt,Hx):Fg()})}function Uf(){if(Ha===0){var t=Yr;t===0&&(t=Ct,Ct<<=1,(Ct&261888)===0&&(Ct=256)),Ha=t}return Ha}function Vg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Jo(""+t)}function kg(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function Vx(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=Vg((u[dn]||null).action),_=s.submitter;_&&(n=(n=_[dn]||null)?Vg(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var A=new nl("action","action",null,s,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ha!==0){var H=_?kg(u,_):new FormData(u);Ku(a,{pending:!0,data:H,method:u.method,action:f},null,H)}}else typeof f=="function"&&(A.preventDefault(),H=_?kg(u,_):new FormData(u),Ku(a,{pending:!0,data:H,method:u.method,action:f},f,H))},currentTarget:u}]})}}for(var Lf=0;Lf<hu.length;Lf++){var Nf=hu[Lf],kx=Nf.toLowerCase(),Xx=Nf[0].toUpperCase()+Nf.slice(1);yi(kx,"on"+Xx)}yi(Sp,"onAnimationEnd"),yi(yp,"onAnimationIteration"),yi(Mp,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(sx,"onTransitionRun"),yi(ox,"onTransitionStart"),yi(lx,"onTransitionCancel"),yi(Ep,"onTransitionEnd"),Dt("onMouseEnter",["mouseout","mouseover"]),Dt("onMouseLeave",["mouseout","mouseover"]),Dt("onPointerEnter",["pointerout","pointerover"]),Dt("onPointerLeave",["pointerout","pointerover"]),J("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),J("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),J("onBeforeInput",["compositionend","keypress","textInput","paste"]),J("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),J("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),J("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var So="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(So));function Xg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var _=s.length-1;0<=_;_--){var A=s[_],H=A.instance,tt=A.currentTarget;if(A=A.listener,H!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=tt;try{f(u)}catch(ht){rl(ht)}u.currentTarget=null,f=H}else for(_=0;_<s.length;_++){if(A=s[_],H=A.instance,tt=A.currentTarget,A=A.listener,H!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=tt;try{f(u)}catch(ht){rl(ht)}u.currentTarget=null,f=H}}}}function ge(t,n){var a=n[ya];a===void 0&&(a=n[ya]=new Set);var s=t+"__bubble";a.has(s)||(Wg(n,t,2,!1),a.add(s))}function Of(t,n,a){var s=0;n&&(s|=4),Wg(a,t,s,n)}var Wl="_reactListening"+Math.random().toString(36).slice(2);function Pf(t){if(!t[Wl]){t[Wl]=!0,ot.forEach(function(a){a!=="selectionchange"&&(Wx.has(a)||Of(a,!1,t),Of(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Wl]||(n[Wl]=!0,Of("selectionchange",!1,n))}}function Wg(t,n,a,s){switch(S0(n)){case 2:var u=xS;break;case 8:u=SS;break;default:u=Kf}a=u.bind(null,n,a,t),u=void 0,!tu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function zf(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var A=s.stateNode.containerInfo;if(A===u)break;if(_===4)for(_=s.return;_!==null;){var H=_.tag;if((H===3||H===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;A!==null;){if(_=Ma(A),_===null)return;if(H=_.tag,H===5||H===6||H===26||H===27){s=f=_;continue t}A=A.parentNode}}s=s.return}Kh(function(){var tt=f,ht=Jc(a),_t=[];t:{var at=bp.get(t);if(at!==void 0){var lt=nl,Gt=t;switch(t){case"keypress":if(tl(a)===0)break t;case"keydown":case"keyup":lt=Fv;break;case"focusin":Gt="focus",lt=au;break;case"focusout":Gt="blur",lt=au;break;case"beforeblur":case"afterblur":lt=au;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=$h;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=Av;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Gv;break;case Sp:case yp:case Mp:lt=wv;break;case Ep:lt=kv;break;case"scroll":case"scrollend":lt=bv;break;case"wheel":lt=Wv;break;case"copy":case"cut":case"paste":lt=Uv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=ep;break;case"toggle":case"beforetoggle":lt=qv}var Jt=(n&4)!==0,Ge=!Jt&&(t==="scroll"||t==="scrollend"),Z=Jt?at!==null?at+"Capture":null:at;Jt=[];for(var X=tt,$;X!==null;){var gt=X;if($=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||$===null||Z===null||(gt=Gs(X,Z),gt!=null&&Jt.push(yo(X,gt,$))),Ge)break;X=X.return}0<Jt.length&&(at=new lt(at,Gt,null,a,ht),_t.push({event:at,listeners:Jt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",lt=t==="mouseout"||t==="pointerout",at&&a!==Qc&&(Gt=a.relatedTarget||a.fromElement)&&(Ma(Gt)||Gt[Xi]))break t;if((lt||at)&&(at=ht.window===ht?ht:(at=ht.ownerDocument)?at.defaultView||at.parentWindow:window,lt?(Gt=a.relatedTarget||a.toElement,lt=tt,Gt=Gt?Ma(Gt):null,Gt!==null&&(Ge=c(Gt),Jt=Gt.tag,Gt!==Ge||Jt!==5&&Jt!==27&&Jt!==6)&&(Gt=null)):(lt=null,Gt=tt),lt!==Gt)){if(Jt=$h,gt="onMouseLeave",Z="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=ep,gt="onPointerLeave",Z="onPointerEnter",X="pointer"),Ge=lt==null?at:ir(lt),$=Gt==null?at:ir(Gt),at=new Jt(gt,X+"leave",lt,a,ht),at.target=Ge,at.relatedTarget=$,gt=null,Ma(ht)===tt&&(Jt=new Jt(Z,X+"enter",Gt,a,ht),Jt.target=$,Jt.relatedTarget=Ge,gt=Jt),Ge=gt,lt&&Gt)e:{for(Jt=jx,Z=lt,X=Gt,$=0,gt=Z;gt;gt=Jt(gt))$++;gt=0;for(var Qt=X;Qt;Qt=Jt(Qt))gt++;for(;0<$-gt;)Z=Jt(Z),$--;for(;0<gt-$;)X=Jt(X),gt--;for(;$--;){if(Z===X||X!==null&&Z===X.alternate){Jt=Z;break e}Z=Jt(Z),X=Jt(X)}Jt=null}else Jt=null;lt!==null&&jg(_t,at,lt,Jt,!1),Gt!==null&&Ge!==null&&jg(_t,Ge,Gt,Jt,!0)}}t:{if(at=tt?ir(tt):window,lt=at.nodeName&&at.nodeName.toLowerCase(),lt==="select"||lt==="input"&&at.type==="file")var Ae=cp;else if(op(at))if(up)Ae=ix;else{Ae=ex;var qt=tx}else lt=at.nodeName,!lt||lt.toLowerCase()!=="input"||at.type!=="checkbox"&&at.type!=="radio"?tt&&zr(tt.elementType)&&(Ae=cp):Ae=nx;if(Ae&&(Ae=Ae(t,tt))){lp(_t,Ae,a,ht);break t}qt&&qt(t,at,tt),t==="focusout"&&tt&&at.type==="number"&&tt.memoizedProps.value!=null&&xi(at,"number",at.value)}switch(qt=tt?ir(tt):window,t){case"focusin":(op(qt)||qt.contentEditable==="true")&&(Hr=qt,uu=tt,Zs=null);break;case"focusout":Zs=uu=Hr=null;break;case"mousedown":fu=!0;break;case"contextmenu":case"mouseup":case"dragend":fu=!1,vp(_t,a,ht);break;case"selectionchange":if(rx)break;case"keydown":case"keyup":vp(_t,a,ht)}var fe;if(su)t:{switch(t){case"compositionstart":var xe="onCompositionStart";break t;case"compositionend":xe="onCompositionEnd";break t;case"compositionupdate":xe="onCompositionUpdate";break t}xe=void 0}else Ir?rp(t,a)&&(xe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(xe="onCompositionStart");xe&&(np&&a.locale!=="ko"&&(Ir||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Ir&&(fe=Qh()):(ba=ht,eu="value"in ba?ba.value:ba.textContent,Ir=!0)),qt=jl(tt,xe),0<qt.length&&(xe=new tp(xe,t,null,a,ht),_t.push({event:xe,listeners:qt}),fe?xe.data=fe:(fe=sp(a),fe!==null&&(xe.data=fe)))),(fe=Zv?Kv(t,a):Qv(t,a))&&(xe=jl(tt,"onBeforeInput"),0<xe.length&&(qt=new tp("onBeforeInput","beforeinput",null,a,ht),_t.push({event:qt,listeners:xe}),qt.data=fe)),Vx(_t,t,tt,a,ht)}Xg(_t,n)})}function yo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function jl(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Gs(t,a),u!=null&&s.unshift(yo(t,u,f)),u=Gs(t,n),u!=null&&s.push(yo(t,u,f))),t.tag===3)return s;t=t.return}return[]}function jx(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function jg(t,n,a,s,u){for(var f=n._reactName,_=[];a!==null&&a!==s;){var A=a,H=A.alternate,tt=A.stateNode;if(A=A.tag,H!==null&&H===s)break;A!==5&&A!==26&&A!==27||tt===null||(H=tt,u?(tt=Gs(a,f),tt!=null&&_.unshift(yo(a,tt,H))):u||(tt=Gs(a,f),tt!=null&&_.push(yo(a,tt,H)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var qx=/\r\n?/g,Yx=/\u0000|\uFFFD/g;function qg(t){return(typeof t=="string"?t:""+t).replace(qx,`
`).replace(Yx,"")}function Yg(t,n){return n=qg(n),qg(t)===n}function He(t,n,a,s,u,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||Nn(t,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&Nn(t,""+s);break;case"className":re(t,"class",s);break;case"tabIndex":re(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":re(t,a,s);break;case"style":Wi(t,s,f);break;case"data":if(n!=="object"){re(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Jo(""+s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&He(t,n,"name",u.name,u,null),He(t,n,"formEncType",u.formEncType,u,null),He(t,n,"formMethod",u.formMethod,u,null),He(t,n,"formTarget",u.formTarget,u,null)):(He(t,n,"encType",u.encType,u,null),He(t,n,"method",u.method,u,null),He(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Jo(""+s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=ji);break;case"onScroll":s!=null&&ge("scroll",t);break;case"onScrollEnd":s!=null&&ge("scrollend",t);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Jo(""+s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""+s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":ge("beforetoggle",t),ge("toggle",t),ee(t,"popover",s);break;case"xlinkActuate":Ht(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Ht(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Ht(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Ht(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Ht(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Ht(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Ht(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Ht(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Ht(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":ee(t,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Mv.get(a)||a,ee(t,a,s))}}function Bf(t,n,a,s,u,f){switch(a){case"style":Wi(t,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof s=="string"?Nn(t,s):(typeof s=="number"||typeof s=="bigint")&&Nn(t,""+s);break;case"onScroll":s!=null&&ge("scroll",t);break;case"onScrollEnd":s!=null&&ge("scrollend",t);break;case"onClick":s!=null&&(t.onclick=ji);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!nt.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=t[dn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,u),typeof s=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,s,u);break t}a in t?t[a]=s:s===!0?t.setAttribute(a,""):ee(t,a,s)}}}function En(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",t),ge("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:He(t,n,f,_,a,null)}}u&&He(t,n,"srcSet",a.srcSet,a,null),s&&He(t,n,"src",a.src,a,null);return;case"input":ge("invalid",t);var A=f=_=u=null,H=null,tt=null;for(s in a)if(a.hasOwnProperty(s)){var ht=a[s];if(ht!=null)switch(s){case"name":u=ht;break;case"type":_=ht;break;case"checked":H=ht;break;case"defaultChecked":tt=ht;break;case"value":f=ht;break;case"defaultValue":A=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(r(137,n));break;default:He(t,n,s,ht,a,null)}}qn(t,f,A,H,tt,_,u,!1);return;case"select":ge("invalid",t),s=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":_=A;break;case"multiple":s=A;default:He(t,n,u,A,a,null)}n=f,a=_,t.multiple=!!s,n!=null?Yn(t,!!s,n,!1):a!=null&&Yn(t,!!s,a,!0);return;case"textarea":ge("invalid",t),f=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(A=a[_],A!=null))switch(_){case"value":s=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:He(t,n,_,A,a,null)}rn(t,s,u,f);return;case"option":for(H in a)a.hasOwnProperty(H)&&(s=a[H],s!=null)&&(H==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":He(t,n,H,s,a,null));return;case"dialog":ge("beforetoggle",t),ge("toggle",t),ge("cancel",t),ge("close",t);break;case"iframe":case"object":ge("load",t);break;case"video":case"audio":for(s=0;s<So.length;s++)ge(So[s],t);break;case"image":ge("error",t),ge("load",t);break;case"details":ge("toggle",t);break;case"embed":case"source":case"link":ge("error",t),ge("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in a)if(a.hasOwnProperty(tt)&&(s=a[tt],s!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:He(t,n,tt,s,a,null)}return;default:if(zr(n)){for(ht in a)a.hasOwnProperty(ht)&&(s=a[ht],s!==void 0&&Bf(t,n,ht,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&He(t,n,A,s,a,null))}function Zx(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,A=null,H=null,tt=null,ht=null;for(lt in a){var _t=a[lt];if(a.hasOwnProperty(lt)&&_t!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=_t;default:s.hasOwnProperty(lt)||He(t,n,lt,null,s,_t)}}for(var at in s){var lt=s[at];if(_t=a[at],s.hasOwnProperty(at)&&(lt!=null||_t!=null))switch(at){case"type":f=lt;break;case"name":u=lt;break;case"checked":tt=lt;break;case"defaultChecked":ht=lt;break;case"value":_=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==_t&&He(t,n,at,lt,s,_t)}}Ln(t,_,A,H,tt,ht,f,u);return;case"select":lt=_=A=at=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":lt=H;default:s.hasOwnProperty(f)||He(t,n,f,null,s,H)}for(u in s)if(f=s[u],H=a[u],s.hasOwnProperty(u)&&(f!=null||H!=null))switch(u){case"value":at=f;break;case"defaultValue":A=f;break;case"multiple":_=f;default:f!==H&&He(t,n,u,f,s,H)}n=A,a=_,s=lt,at!=null?Yn(t,!!a,at,!1):!!s!=!!a&&(n!=null?Yn(t,!!a,n,!0):Yn(t,!!a,a?[]:"",!1));return;case"textarea":lt=at=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:He(t,n,A,null,s,u)}for(_ in s)if(u=s[_],f=a[_],s.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":at=u;break;case"defaultValue":lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&He(t,n,_,u,s,f)}Ne(t,at,lt);return;case"option":for(var Gt in a)at=a[Gt],a.hasOwnProperty(Gt)&&at!=null&&!s.hasOwnProperty(Gt)&&(Gt==="selected"?t.selected=!1:He(t,n,Gt,null,s,at));for(H in s)at=s[H],lt=a[H],s.hasOwnProperty(H)&&at!==lt&&(at!=null||lt!=null)&&(H==="selected"?t.selected=at&&typeof at!="function"&&typeof at!="symbol":He(t,n,H,at,s,lt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)at=a[Jt],a.hasOwnProperty(Jt)&&at!=null&&!s.hasOwnProperty(Jt)&&He(t,n,Jt,null,s,at);for(tt in s)if(at=s[tt],lt=a[tt],s.hasOwnProperty(tt)&&at!==lt&&(at!=null||lt!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:He(t,n,tt,at,s,lt)}return;default:if(zr(n)){for(var Ge in a)at=a[Ge],a.hasOwnProperty(Ge)&&at!==void 0&&!s.hasOwnProperty(Ge)&&Bf(t,n,Ge,void 0,s,at);for(ht in s)at=s[ht],lt=a[ht],!s.hasOwnProperty(ht)||at===lt||at===void 0&&lt===void 0||Bf(t,n,ht,at,s,lt);return}}for(var Z in a)at=a[Z],a.hasOwnProperty(Z)&&at!=null&&!s.hasOwnProperty(Z)&&He(t,n,Z,null,s,at);for(_t in s)at=s[_t],lt=a[_t],!s.hasOwnProperty(_t)||at===lt||at==null&&lt==null||He(t,n,_t,at,s,lt)}function Zg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Kx(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,_=u.initiatorType,A=u.duration;if(f&&A&&Zg(_)){for(_=0,A=u.responseEnd,s+=1;s<a.length;s++){var H=a[s],tt=H.startTime;if(tt>A)break;var ht=H.transferSize,_t=H.initiatorType;ht&&Zg(_t)&&(H=H.responseEnd,_+=ht*(H<A?1:(A-tt)/(H-tt)))}if(--s,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ff=null,If=null;function ql(t){return t.nodeType===9?t:t.ownerDocument}function Kg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Qg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Hf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Gf=null;function Qx(){var t=window.event;return t&&t.type==="popstate"?t===Gf?!1:(Gf=t,!0):(Gf=null,!1)}var Jg=typeof setTimeout=="function"?setTimeout:void 0,Jx=typeof clearTimeout=="function"?clearTimeout:void 0,$g=typeof Promise=="function"?Promise:void 0,$x=typeof queueMicrotask=="function"?queueMicrotask:typeof $g<"u"?function(t){return $g.resolve(null).then(t).catch(tS)}:Jg;function tS(t){setTimeout(function(){throw t})}function Ga(t){return t==="head"}function t0(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),hs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Mo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Mo(a);for(var f=a.firstChild;f;){var _=f.nextSibling,A=f.nodeName;f[nr]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Mo(t.ownerDocument.body);a=u}while(a);hs(n)}function e0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Vf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Vf(a),Hs(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function eS(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[nr])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=ui(t.nextSibling),t===null)break}return null}function nS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ui(t.nextSibling),t===null))return null;return t}function n0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=ui(t.nextSibling),t===null))return null;return t}function kf(t){return t.data==="$?"||t.data==="$~"}function Xf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function iS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function ui(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wf=null;function i0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return ui(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function a0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function r0(t,n,a){switch(n=ql(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Mo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Hs(t)}var fi=new Map,s0=new Set;function Yl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var la=I.d;I.d={f:aS,r:rS,D:sS,C:oS,L:lS,m:cS,X:fS,S:uS,M:dS};function aS(){var t=la.f(),n=Il();return t||n}function rS(t){var n=Ea(t);n!==null&&n.tag===5&&n.type==="form"?Em(n):la.r(t)}var us=typeof document>"u"?null:document;function o0(t,n,a){var s=us;if(s&&typeof n=="string"&&n){var u=ae(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),s0.has(u)||(s0.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),En(n,"link",t),W(n),s.head.appendChild(n)))}}function sS(t){la.D(t),o0("dns-prefetch",t,null)}function oS(t,n){la.C(t,n),o0("preconnect",t,n)}function lS(t,n,a){la.L(t,n,a);var s=us;if(s&&t&&n){var u='link[rel="preload"][as="'+ae(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+ae(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+ae(a.imageSizes)+'"]')):u+='[href="'+ae(t)+'"]';var f=u;switch(n){case"style":f=fs(t);break;case"script":f=ds(t)}fi.has(f)||(t=S({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),fi.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(Eo(f))||n==="script"&&s.querySelector(bo(f))||(n=s.createElement("link"),En(n,"link",t),W(n),s.head.appendChild(n)))}}function cS(t,n){la.m(t,n);var a=us;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+ae(s)+'"][href="'+ae(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=ds(t)}if(!fi.has(f)&&(t=S({rel:"modulepreload",href:t},n),fi.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(bo(f)))return}s=a.createElement("link"),En(s,"link",t),W(s),a.head.appendChild(s)}}}function uS(t,n,a){la.S(t,n,a);var s=us;if(s&&t){var u=R(s).hoistableStyles,f=fs(t);n=n||"default";var _=u.get(f);if(!_){var A={loading:0,preload:null};if(_=s.querySelector(Eo(f)))A.loading=5;else{t=S({rel:"stylesheet",href:t,"data-precedence":n},a),(a=fi.get(f))&&jf(t,a);var H=_=s.createElement("link");W(H),En(H,"link",t),H._p=new Promise(function(tt,ht){H.onload=tt,H.onerror=ht}),H.addEventListener("load",function(){A.loading|=1}),H.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Zl(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:A},u.set(f,_)}}}function fS(t,n){la.X(t,n);var a=us;if(a&&t){var s=R(a).hoistableScripts,u=ds(t),f=s.get(u);f||(f=a.querySelector(bo(u)),f||(t=S({src:t,async:!0},n),(n=fi.get(u))&&qf(t,n),f=a.createElement("script"),W(f),En(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function dS(t,n){la.M(t,n);var a=us;if(a&&t){var s=R(a).hoistableScripts,u=ds(t),f=s.get(u);f||(f=a.querySelector(bo(u)),f||(t=S({src:t,async:!0,type:"module"},n),(n=fi.get(u))&&qf(t,n),f=a.createElement("script"),W(f),En(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function l0(t,n,a,s){var u=(u=it.current)?Yl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=fs(a.href),a=R(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=fs(a.href);var f=R(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(Eo(t)))&&!f._p&&(_.instance=f,_.state.loading=5),fi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},fi.set(t,a),f||hS(u,t,a,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=ds(a),a=R(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function fs(t){return'href="'+ae(t)+'"'}function Eo(t){return'link[rel="stylesheet"]['+t+"]"}function c0(t){return S({},t,{"data-precedence":t.precedence,precedence:null})}function hS(t,n,a,s){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=t.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),En(n,"link",a),W(n),t.head.appendChild(n))}function ds(t){return'[src="'+ae(t)+'"]'}function bo(t){return"script[async]"+t}function u0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+ae(a.href)+'"]');if(s)return n.instance=s,W(s),s;var u=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),W(s),En(s,"style",u),Zl(s,a.precedence,t),n.instance=s;case"stylesheet":u=fs(a.href);var f=t.querySelector(Eo(u));if(f)return n.state.loading|=4,n.instance=f,W(f),f;s=c0(a),(u=fi.get(u))&&jf(s,u),f=(t.ownerDocument||t).createElement("link"),W(f);var _=f;return _._p=new Promise(function(A,H){_.onload=A,_.onerror=H}),En(f,"link",s),n.state.loading|=4,Zl(f,a.precedence,t),n.instance=f;case"script":return f=ds(a.src),(u=t.querySelector(bo(f)))?(n.instance=u,W(u),u):(s=a,(u=fi.get(f))&&(s=S({},a),qf(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),W(u),En(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Zl(s,a.precedence,t));return n.instance}function Zl(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,_=0;_<s.length;_++){var A=s[_];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function jf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function qf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Kl=null;function f0(t,n,a){if(Kl===null){var s=new Map,u=Kl=new Map;u.set(a,s)}else u=Kl,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[nr]||f[an]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var A=s.get(_);A?A.push(f):s.set(_,[f])}}return s}function d0(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function pS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function h0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function mS(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=fs(s.href),f=n.querySelector(Eo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Ql.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,W(f);return}f=n.ownerDocument||n,s=c0(s),(u=fi.get(u))&&jf(s,u),f=f.createElement("link"),W(f);var _=f;_._p=new Promise(function(A,H){_.onload=A,_.onerror=H}),En(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Ql.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yf=0;function gS(t,n){return t.stylesheets&&t.count===0&&$l(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&$l(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Yf===0&&(Yf=62500*Kx());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&$l(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Yf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function Ql(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)$l(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Jl=null;function $l(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Jl=new Map,n.forEach(_S,t),Jl=null,Ql.call(t))}function _S(t,n){if(!(n.state.loading&4)){var a=Jl.get(t);if(a)var s=a.get(null);else{a=new Map,Jl.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||s,f===s&&a.set(null,u),a.set(_,u),this.count++,s=Ql.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var To={$$typeof:L,Provider:null,Consumer:null,_currentValue:ct,_currentValue2:ct,_threadCount:0};function vS(t,n,a,s,u,f,_,A,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ee(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ee(0),this.hiddenUpdates=Ee(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function p0(t,n,a,s,u,f,_,A,H,tt,ht,_t){return t=new vS(t,n,a,_,H,tt,ht,_t,A),n=1,f===!0&&(n|=24),f=Kn(3,null,null,n),t.current=f,f.stateNode=t,n=Au(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Du(f),t}function m0(t){return t?(t=kr,t):kr}function g0(t,n,a,s,u,f){u=m0(u),s.context===null?s.context=u:s.pendingContext=u,s=Da(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Ua(t,s,n),a!==null&&(Xn(a,t,n),no(a,t,n))}function _0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Zf(t,n){_0(t,n),(t=t.alternate)&&_0(t,n)}function v0(t){if(t.tag===13||t.tag===31){var n=or(t,67108864);n!==null&&Xn(n,t,67108864),Zf(t,67108864)}}function x0(t){if(t.tag===13||t.tag===31){var n=ei();n=Nr(n);var a=or(t,n);a!==null&&Xn(a,t,n),Zf(t,n)}}var tc=!0;function xS(t,n,a,s){var u=z.T;z.T=null;var f=I.p;try{I.p=2,Kf(t,n,a,s)}finally{I.p=f,z.T=u}}function SS(t,n,a,s){var u=z.T;z.T=null;var f=I.p;try{I.p=8,Kf(t,n,a,s)}finally{I.p=f,z.T=u}}function Kf(t,n,a,s){if(tc){var u=Qf(s);if(u===null)zf(t,n,s,ec,a),y0(t,s);else if(MS(u,t,n,a,s))s.stopPropagation();else if(y0(t,s),n&4&&-1<yS.indexOf(t)){for(;u!==null;){var f=Ea(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Mt(f.pendingLanes);if(_!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;_;){var H=1<<31-Nt(_);A.entanglements[1]|=H,_&=~H}Oi(f),(De&6)===0&&(Bl=E()+500,xo(0))}}break;case 31:case 13:A=or(f,2),A!==null&&Xn(A,f,2),Il(),Zf(f,2)}if(f=Qf(s),f===null&&zf(t,n,s,ec,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else zf(t,n,s,null,a)}}function Qf(t){return t=Jc(t),Jf(t)}var ec=null;function Jf(t){if(ec=null,t=Ma(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ec=t,null}function S0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q()){case mt:return 2;case St:return 8;case dt:case Xt:return 32;case wt:return 268435456;default:return 32}default:return 32}}var $f=!1,Va=null,ka=null,Xa=null,Ao=new Map,Ro=new Map,Wa=[],yS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function y0(t,n){switch(t){case"focusin":case"focusout":Va=null;break;case"dragenter":case"dragleave":ka=null;break;case"mouseover":case"mouseout":Xa=null;break;case"pointerover":case"pointerout":Ao.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ro.delete(n.pointerId)}}function Co(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Ea(n),n!==null&&v0(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function MS(t,n,a,s,u){switch(n){case"focusin":return Va=Co(Va,t,n,a,s,u),!0;case"dragenter":return ka=Co(ka,t,n,a,s,u),!0;case"mouseover":return Xa=Co(Xa,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return Ao.set(f,Co(Ao.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,Ro.set(f,Co(Ro.get(f)||null,t,n,a,s,u)),!0}return!1}function M0(t){var n=Ma(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Pr(t.priority,function(){x0(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,Pr(t.priority,function(){x0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function nc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Qf(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Qc=s,a.target.dispatchEvent(s),Qc=null}else return n=Ea(a),n!==null&&v0(n),t.blockedOn=a,!1;n.shift()}return!0}function E0(t,n,a){nc(t)&&a.delete(n)}function ES(){$f=!1,Va!==null&&nc(Va)&&(Va=null),ka!==null&&nc(ka)&&(ka=null),Xa!==null&&nc(Xa)&&(Xa=null),Ao.forEach(E0),Ro.forEach(E0)}function ic(t,n){t.blockedOn===n&&(t.blockedOn=null,$f||($f=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ES)))}var ac=null;function b0(t){ac!==t&&(ac=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ac===t&&(ac=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(Jf(s||a)===null)continue;break}var f=Ea(a);f!==null&&(t.splice(n,3),n-=3,Ku(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function hs(t){function n(H){return ic(H,t)}Va!==null&&ic(Va,t),ka!==null&&ic(ka,t),Xa!==null&&ic(Xa,t),Ao.forEach(n),Ro.forEach(n);for(var a=0;a<Wa.length;a++){var s=Wa[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<Wa.length&&(a=Wa[0],a.blockedOn===null);)M0(a),a.blockedOn===null&&Wa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],_=u[dn]||null;if(typeof f=="function")_||b0(a);else if(_){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[dn]||null)A=_.formAction;else if(Jf(u)!==null)continue}else A=_.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),b0(a)}}}function T0(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function td(t){this._internalRoot=t}rc.prototype.render=td.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ei();g0(a,s,t,n,null,null)},rc.prototype.unmount=td.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;g0(t.current,2,null,t,null,null),Il(),n[Xi]=null}};function rc(t){this._internalRoot=t}rc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Di();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Wa.length&&n!==0&&n<Wa[a].priority;a++);Wa.splice(a,0,t),a===0&&M0(t)}};var A0=e.version;if(A0!=="19.2.4")throw Error(r(527,A0,"19.2.4"));I.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=h(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var bS={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sc.isDisabled&&sc.supportsFiber)try{Et=sc.inject(bS),yt=sc}catch{}}return Do.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=Nm,f=Om,_=Pm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=p0(t,1,!1,null,null,a,s,null,u,f,_,T0),t[Xi]=n.current,Pf(t),new td(n)},Do.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=Nm,_=Om,A=Pm,H=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=p0(t,1,!0,n,a??null,s,u,H,f,_,A,T0),n.context=m0(null),a=n.current,s=ei(),s=Nr(s),u=Da(s),u.callback=null,Ua(a,u,s),a=s,n.current.lanes=a,Dn(n,a),Oi(n),t[Xi]=n.current,Pf(t),new rc(n)},Do.version="19.2.4",Do}var z0;function OS(){if(z0)return id.exports;z0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),id.exports=NS(),id.exports}var PS=OS();const Ph="183",zS=0,B0=1,BS=2,Oc=1,FS=2,Io=3,er=0,jn=1,pa=2,ga=0,Cs=1,F0=2,I0=3,H0=4,IS=5,Rr=100,HS=101,GS=102,VS=103,kS=104,XS=200,WS=201,jS=202,qS=203,Gd=204,Vd=205,YS=206,ZS=207,KS=208,QS=209,JS=210,$S=211,ty=212,ey=213,ny=214,kd=0,Xd=1,Wd=2,Ds=3,jd=4,qd=5,Yd=6,Zd=7,H_=0,iy=1,ay=2,Hi=0,G_=1,V_=2,k_=3,X_=4,W_=5,j_=6,q_=7,Y_=300,Ur=301,Us=302,od=303,ld=304,qc=306,Kd=1e3,ma=1001,Qd=1002,bn=1003,ry=1004,oc=1005,wn=1006,cd=1007,wr=1008,mi=1009,Z_=1010,K_=1011,Go=1012,zh=1013,Vi=1014,Fi=1015,va=1016,Bh=1017,Fh=1018,Vo=1020,Q_=35902,J_=35899,$_=1021,tv=1022,Ci=1023,xa=1026,Dr=1027,ev=1028,Ih=1029,Ls=1030,Hh=1031,Gh=1033,Pc=33776,zc=33777,Bc=33778,Fc=33779,Jd=35840,$d=35841,th=35842,eh=35843,nh=36196,ih=37492,ah=37496,rh=37488,sh=37489,oh=37490,lh=37491,ch=37808,uh=37809,fh=37810,dh=37811,hh=37812,ph=37813,mh=37814,gh=37815,_h=37816,vh=37817,xh=37818,Sh=37819,yh=37820,Mh=37821,Eh=36492,bh=36494,Th=36495,Ah=36283,Rh=36284,Ch=36285,wh=36286,sy=3200,oy=0,ly=1,$a="",hi="srgb",Ns="srgb-linear",Hc="linear",Fe="srgb",ps=7680,G0=519,cy=512,uy=513,fy=514,Vh=515,dy=516,hy=517,kh=518,py=519,V0=35044,k0="300 es",Ii=2e3,Gc=2001;function my(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Vc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function gy(){const o=Vc("canvas");return o.style.display="block",o}const X0={};function W0(...o){const e="THREE."+o.shift();console.log(e,...o)}function nv(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ie(...o){o=nv(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function Ce(...o){o=nv(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function kc(...o){const e=o.join(" ");e in X0||(X0[e]=!0,ie(...o))}function _y(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const vy={[kd]:Xd,[Wd]:Yd,[jd]:Zd,[Ds]:qd,[Xd]:kd,[Yd]:Wd,[Zd]:jd,[qd]:Ds};class Ps{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=Math.PI/180,Dh=180/Math.PI;function Xo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rn[o&255]+Rn[o>>8&255]+Rn[o>>16&255]+Rn[o>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[i&63|128]+Rn[i>>8&255]+"-"+Rn[i>>16&255]+Rn[i>>24&255]+Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]).toLowerCase()}function ye(o,e,i){return Math.max(e,Math.min(i,o))}function xy(o,e){return(o%e+e)%e}function fd(o,e,i){return(1-i)*o+i*e}function Uo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ue{constructor(e=0,i=0){Ue.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ye(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,d=this.y-e.y;return this.x=c*r-d*l+e.x,this.y=c*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zs{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,d,p){let m=r[l+0],h=r[l+1],v=r[l+2],S=r[l+3],g=c[d+0],M=c[d+1],T=c[d+2],w=c[d+3];if(S!==w||m!==g||h!==M||v!==T){let y=m*g+h*M+v*T+S*w;y<0&&(g=-g,M=-M,T=-T,w=-w,y=-y);let x=1-p;if(y<.9995){const C=Math.acos(y),L=Math.sin(C);x=Math.sin(x*C)/L,p=Math.sin(p*C)/L,m=m*x+g*p,h=h*x+M*p,v=v*x+T*p,S=S*x+w*p}else{m=m*x+g*p,h=h*x+M*p,v=v*x+T*p,S=S*x+w*p;const C=1/Math.sqrt(m*m+h*h+v*v+S*S);m*=C,h*=C,v*=C,S*=C}}e[i]=m,e[i+1]=h,e[i+2]=v,e[i+3]=S}static multiplyQuaternionsFlat(e,i,r,l,c,d){const p=r[l],m=r[l+1],h=r[l+2],v=r[l+3],S=c[d],g=c[d+1],M=c[d+2],T=c[d+3];return e[i]=p*T+v*S+m*M-h*g,e[i+1]=m*T+v*g+h*S-p*M,e[i+2]=h*T+v*M+p*g-m*S,e[i+3]=v*T-p*S-m*g-h*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,d=e._order,p=Math.cos,m=Math.sin,h=p(r/2),v=p(l/2),S=p(c/2),g=m(r/2),M=m(l/2),T=m(c/2);switch(d){case"XYZ":this._x=g*v*S+h*M*T,this._y=h*M*S-g*v*T,this._z=h*v*T+g*M*S,this._w=h*v*S-g*M*T;break;case"YXZ":this._x=g*v*S+h*M*T,this._y=h*M*S-g*v*T,this._z=h*v*T-g*M*S,this._w=h*v*S+g*M*T;break;case"ZXY":this._x=g*v*S-h*M*T,this._y=h*M*S+g*v*T,this._z=h*v*T+g*M*S,this._w=h*v*S-g*M*T;break;case"ZYX":this._x=g*v*S-h*M*T,this._y=h*M*S+g*v*T,this._z=h*v*T-g*M*S,this._w=h*v*S+g*M*T;break;case"YZX":this._x=g*v*S+h*M*T,this._y=h*M*S+g*v*T,this._z=h*v*T-g*M*S,this._w=h*v*S-g*M*T;break;case"XZY":this._x=g*v*S-h*M*T,this._y=h*M*S-g*v*T,this._z=h*v*T+g*M*S,this._w=h*v*S+g*M*T;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],d=i[1],p=i[5],m=i[9],h=i[2],v=i[6],S=i[10],g=r+p+S;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(v-m)*M,this._y=(c-h)*M,this._z=(d-l)*M}else if(r>p&&r>S){const M=2*Math.sqrt(1+r-p-S);this._w=(v-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+h)/M}else if(p>S){const M=2*Math.sqrt(1+p-r-S);this._w=(c-h)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+S-r-p);this._w=(d-l)/M,this._x=(c+h)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,d=e._w,p=i._x,m=i._y,h=i._z,v=i._w;return this._x=r*v+d*p+l*h-c*m,this._y=l*v+d*m+c*p-r*h,this._z=c*v+d*h+r*m-l*p,this._w=d*v-r*p-l*m-c*h,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,c=e._z,d=e._w,p=this.dot(e);p<0&&(r=-r,l=-l,c=-c,d=-d,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),v=Math.sin(h);m=Math.sin(m*h)/v,i=Math.sin(i*h)/v,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,i=0,r=0){Q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(j0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(j0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,d=e.y,p=e.z,m=e.w,h=2*(d*l-p*r),v=2*(p*i-c*l),S=2*(c*r-d*i);return this.x=i+m*h+d*S-p*v,this.y=r+m*v+p*h-c*S,this.z=l+m*S+c*v-d*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,d=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*d-r*m,this.z=r*p-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ye(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dd=new Q,j0=new zs;class de{constructor(e,i,r,l,c,d,p,m,h){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,p,m,h)}set(e,i,r,l,c,d,p,m,h){const v=this.elements;return v[0]=e,v[1]=l,v[2]=p,v[3]=i,v[4]=c,v[5]=m,v[6]=r,v[7]=d,v[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],p=r[3],m=r[6],h=r[1],v=r[4],S=r[7],g=r[2],M=r[5],T=r[8],w=l[0],y=l[3],x=l[6],C=l[1],L=l[4],U=l[7],V=l[2],F=l[5],N=l[8];return c[0]=d*w+p*C+m*V,c[3]=d*y+p*L+m*F,c[6]=d*x+p*U+m*N,c[1]=h*w+v*C+S*V,c[4]=h*y+v*L+S*F,c[7]=h*x+v*U+S*N,c[2]=g*w+M*C+T*V,c[5]=g*y+M*L+T*F,c[8]=g*x+M*U+T*N,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],v=e[8];return i*d*v-i*p*h-r*c*v+r*p*m+l*c*h-l*d*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],v=e[8],S=v*d-p*h,g=p*m-v*c,M=h*c-d*m,T=i*S+r*g+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=S*w,e[1]=(l*h-v*r)*w,e[2]=(p*r-l*d)*w,e[3]=g*w,e[4]=(v*i-l*m)*w,e[5]=(l*c-p*i)*w,e[6]=M*w,e[7]=(r*m-h*i)*w,e[8]=(d*i-r*c)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,d,p){const m=Math.cos(c),h=Math.sin(c);return this.set(r*m,r*h,-r*(m*d+h*p)+d+e,-l*h,l*m,-l*(-h*d+m*p)+p+i,0,0,1),this}scale(e,i){return this.premultiply(hd.makeScale(e,i)),this}rotate(e){return this.premultiply(hd.makeRotation(-e)),this}translate(e,i){return this.premultiply(hd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hd=new de,q0=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y0=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sy(){const o={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Fe&&(l.r=_a(l.r),l.g=_a(l.g),l.b=_a(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Fe&&(l.r=ws(l.r),l.g=ws(l.g),l.b=ws(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===$a?Hc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return kc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return kc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ns]:{primaries:e,whitePoint:r,transfer:Hc,toXYZ:q0,fromXYZ:Y0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:e,whitePoint:r,transfer:Fe,toXYZ:q0,fromXYZ:Y0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),o}const be=Sy();function _a(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ws(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ms;class yy{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{ms===void 0&&(ms=Vc("canvas")),ms.width=e.width,ms.height=e.height;const l=ms.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=ms}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Vc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=_a(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(_a(i[r]/255)*255):i[r]=_a(i[r]);return{data:i,width:e.width,height:e.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let My=0;class Xh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?c.push(pd(l[d].image)):c.push(pd(l[d]))}else c=pd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function pd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?yy.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let Ey=0;const md=new Q;class zn extends Ps{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,r=ma,l=ma,c=wn,d=wr,p=Ci,m=mi,h=zn.DEFAULT_ANISOTROPY,v=$a){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Xo(),this.name="",this.source=new Xh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){ie(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Y_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kd:e.x=e.x-Math.floor(e.x);break;case ma:e.x=e.x<0?0:1;break;case Qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kd:e.y=e.y-Math.floor(e.y);break;case ma:e.y=e.y<0?0:1;break;case Qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Y_;zn.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,i=0,r=0,l=1){nn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,h=m[0],v=m[4],S=m[8],g=m[1],M=m[5],T=m[9],w=m[2],y=m[6],x=m[10];if(Math.abs(v-g)<.01&&Math.abs(S-w)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+g)<.1&&Math.abs(S+w)<.1&&Math.abs(T+y)<.1&&Math.abs(h+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(h+1)/2,U=(M+1)/2,V=(x+1)/2,F=(v+g)/4,N=(S+w)/4,b=(T+y)/4;return L>U&&L>V?L<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(L),l=F/r,c=N/r):U>V?U<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),r=F/l,c=b/l):V<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),r=N/c,l=b/c),this.set(r,l,c,i),this}let C=Math.sqrt((y-T)*(y-T)+(S-w)*(S-w)+(g-v)*(g-v));return Math.abs(C)<.001&&(C=1),this.x=(y-T)/C,this.y=(S-w)/C,this.z=(g-v)/C,this.w=Math.acos((h+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this.w=ye(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this.w=ye(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ye(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class by extends Ps{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new nn(0,0,e,i),this.scissorTest=!1,this.viewport=new nn(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:r.depth},c=new zn(l),d=r.count;for(let p=0;p<d;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Xh(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends by{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class iv extends zn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=bn,this.minFilter=bn,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ty extends zn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=bn,this.minFilter=bn,this.wrapR=ma,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $e{constructor(e,i,r,l,c,d,p,m,h,v,S,g,M,T,w,y){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,d,p,m,h,v,S,g,M,T,w,y)}set(e,i,r,l,c,d,p,m,h,v,S,g,M,T,w,y){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=d,x[9]=p,x[13]=m,x[2]=h,x[6]=v,x[10]=S,x[14]=g,x[3]=M,x[7]=T,x[11]=w,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinant()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const i=this.elements,r=e.elements,l=1/gs.setFromMatrixColumn(e,0).length(),c=1/gs.setFromMatrixColumn(e,1).length(),d=1/gs.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,d=Math.cos(r),p=Math.sin(r),m=Math.cos(l),h=Math.sin(l),v=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const g=d*v,M=d*S,T=p*v,w=p*S;i[0]=m*v,i[4]=-m*S,i[8]=h,i[1]=M+T*h,i[5]=g-w*h,i[9]=-p*m,i[2]=w-g*h,i[6]=T+M*h,i[10]=d*m}else if(e.order==="YXZ"){const g=m*v,M=m*S,T=h*v,w=h*S;i[0]=g+w*p,i[4]=T*p-M,i[8]=d*h,i[1]=d*S,i[5]=d*v,i[9]=-p,i[2]=M*p-T,i[6]=w+g*p,i[10]=d*m}else if(e.order==="ZXY"){const g=m*v,M=m*S,T=h*v,w=h*S;i[0]=g-w*p,i[4]=-d*S,i[8]=T+M*p,i[1]=M+T*p,i[5]=d*v,i[9]=w-g*p,i[2]=-d*h,i[6]=p,i[10]=d*m}else if(e.order==="ZYX"){const g=d*v,M=d*S,T=p*v,w=p*S;i[0]=m*v,i[4]=T*h-M,i[8]=g*h+w,i[1]=m*S,i[5]=w*h+g,i[9]=M*h-T,i[2]=-h,i[6]=p*m,i[10]=d*m}else if(e.order==="YZX"){const g=d*m,M=d*h,T=p*m,w=p*h;i[0]=m*v,i[4]=w-g*S,i[8]=T*S+M,i[1]=S,i[5]=d*v,i[9]=-p*v,i[2]=-h*v,i[6]=M*S+T,i[10]=g-w*S}else if(e.order==="XZY"){const g=d*m,M=d*h,T=p*m,w=p*h;i[0]=m*v,i[4]=-S,i[8]=h*v,i[1]=g*S+w,i[5]=d*v,i[9]=M*S-T,i[2]=T*S-M,i[6]=p*v,i[10]=w*S+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ay,e,Ry)}lookAt(e,i,r){const l=this.elements;return ni.subVectors(e,i),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),qa.crossVectors(r,ni),qa.lengthSq()===0&&(Math.abs(r.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),qa.crossVectors(r,ni)),qa.normalize(),lc.crossVectors(ni,qa),l[0]=qa.x,l[4]=lc.x,l[8]=ni.x,l[1]=qa.y,l[5]=lc.y,l[9]=ni.y,l[2]=qa.z,l[6]=lc.z,l[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,d=r[0],p=r[4],m=r[8],h=r[12],v=r[1],S=r[5],g=r[9],M=r[13],T=r[2],w=r[6],y=r[10],x=r[14],C=r[3],L=r[7],U=r[11],V=r[15],F=l[0],N=l[4],b=l[8],D=l[12],st=l[1],G=l[5],K=l[9],rt=l[13],ut=l[2],et=l[6],z=l[10],I=l[14],ct=l[3],pt=l[7],bt=l[11],B=l[15];return c[0]=d*F+p*st+m*ut+h*ct,c[4]=d*N+p*G+m*et+h*pt,c[8]=d*b+p*K+m*z+h*bt,c[12]=d*D+p*rt+m*I+h*B,c[1]=v*F+S*st+g*ut+M*ct,c[5]=v*N+S*G+g*et+M*pt,c[9]=v*b+S*K+g*z+M*bt,c[13]=v*D+S*rt+g*I+M*B,c[2]=T*F+w*st+y*ut+x*ct,c[6]=T*N+w*G+y*et+x*pt,c[10]=T*b+w*K+y*z+x*bt,c[14]=T*D+w*rt+y*I+x*B,c[3]=C*F+L*st+U*ut+V*ct,c[7]=C*N+L*G+U*et+V*pt,c[11]=C*b+L*K+U*z+V*bt,c[15]=C*D+L*rt+U*I+V*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],d=e[1],p=e[5],m=e[9],h=e[13],v=e[2],S=e[6],g=e[10],M=e[14],T=e[3],w=e[7],y=e[11],x=e[15],C=m*M-h*g,L=p*M-h*S,U=p*g-m*S,V=d*M-h*v,F=d*g-m*v,N=d*S-p*v;return i*(w*C-y*L+x*U)-r*(T*C-y*V+x*F)+l*(T*L-w*V+x*N)-c*(T*U-w*F+y*N)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],d=e[4],p=e[5],m=e[6],h=e[7],v=e[8],S=e[9],g=e[10],M=e[11],T=e[12],w=e[13],y=e[14],x=e[15],C=i*p-r*d,L=i*m-l*d,U=i*h-c*d,V=r*m-l*p,F=r*h-c*p,N=l*h-c*m,b=v*w-S*T,D=v*y-g*T,st=v*x-M*T,G=S*y-g*w,K=S*x-M*w,rt=g*x-M*y,ut=C*rt-L*K+U*G+V*st-F*D+N*b;if(ut===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const et=1/ut;return e[0]=(p*rt-m*K+h*G)*et,e[1]=(l*K-r*rt-c*G)*et,e[2]=(w*N-y*F+x*V)*et,e[3]=(g*F-S*N-M*V)*et,e[4]=(m*st-d*rt-h*D)*et,e[5]=(i*rt-l*st+c*D)*et,e[6]=(y*U-T*N-x*L)*et,e[7]=(v*N-g*U+M*L)*et,e[8]=(d*K-p*st+h*b)*et,e[9]=(r*st-i*K-c*b)*et,e[10]=(T*F-w*U+x*C)*et,e[11]=(S*U-v*F-M*C)*et,e[12]=(p*D-d*G-m*b)*et,e[13]=(i*G-r*D+l*b)*et,e[14]=(w*L-T*V-y*C)*et,e[15]=(v*V-S*L+g*C)*et,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=e.x,p=e.y,m=e.z,h=c*d,v=c*p;return this.set(h*d+r,h*p-l*m,h*m+l*p,0,h*p+l*m,v*p+r,v*m-l*d,0,h*m-l*p,v*m+l*d,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,d){return this.set(1,r,c,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,d=i._y,p=i._z,m=i._w,h=c+c,v=d+d,S=p+p,g=c*h,M=c*v,T=c*S,w=d*v,y=d*S,x=p*S,C=m*h,L=m*v,U=m*S,V=r.x,F=r.y,N=r.z;return l[0]=(1-(w+x))*V,l[1]=(M+U)*V,l[2]=(T-L)*V,l[3]=0,l[4]=(M-U)*F,l[5]=(1-(g+x))*F,l[6]=(y+C)*F,l[7]=0,l[8]=(T+L)*N,l[9]=(y-C)*N,l[10]=(1-(g+w))*N,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinant();if(c===0)return r.set(1,1,1),i.identity(),this;let d=gs.set(l[0],l[1],l[2]).length();const p=gs.set(l[4],l[5],l[6]).length(),m=gs.set(l[8],l[9],l[10]).length();c<0&&(d=-d),bi.copy(this);const h=1/d,v=1/p,S=1/m;return bi.elements[0]*=h,bi.elements[1]*=h,bi.elements[2]*=h,bi.elements[4]*=v,bi.elements[5]*=v,bi.elements[6]*=v,bi.elements[8]*=S,bi.elements[9]*=S,bi.elements[10]*=S,i.setFromRotationMatrix(bi),r.x=d,r.y=p,r.z=m,this}makePerspective(e,i,r,l,c,d,p=Ii,m=!1){const h=this.elements,v=2*c/(i-e),S=2*c/(r-l),g=(i+e)/(i-e),M=(r+l)/(r-l);let T,w;if(m)T=c/(d-c),w=d*c/(d-c);else if(p===Ii)T=-(d+c)/(d-c),w=-2*d*c/(d-c);else if(p===Gc)T=-d/(d-c),w=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=S,h[9]=M,h[13]=0,h[2]=0,h[6]=0,h[10]=T,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,r,l,c,d,p=Ii,m=!1){const h=this.elements,v=2/(i-e),S=2/(r-l),g=-(i+e)/(i-e),M=-(r+l)/(r-l);let T,w;if(m)T=1/(d-c),w=d/(d-c);else if(p===Ii)T=-2/(d-c),w=-(d+c)/(d-c);else if(p===Gc)T=-1/(d-c),w=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=S,h[9]=0,h[13]=M,h[2]=0,h[6]=0,h[10]=T,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const gs=new Q,bi=new $e,Ay=new Q(0,0,0),Ry=new Q(1,1,1),qa=new Q,lc=new Q,ni=new Q,Z0=new $e,K0=new zs;class Sa{constructor(e=0,i=0,r=0,l=Sa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],d=l[4],p=l[8],m=l[1],h=l[5],v=l[9],S=l[2],g=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(ye(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-d,h)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-ye(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,h));break;case"YZX":this._z=Math.asin(ye(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,h),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Z0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z0,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return K0.setFromEuler(this),this.setFromQuaternion(K0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sa.DEFAULT_ORDER="XYZ";class av{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cy=0;const Q0=new Q,_s=new zs,ca=new $e,cc=new Q,Lo=new Q,wy=new Q,Dy=new zs,J0=new Q(1,0,0),$0=new Q(0,1,0),t_=new Q(0,0,1),e_={type:"added"},Uy={type:"removed"},vs={type:"childadded",child:null},gd={type:"childremoved",child:null};class Bn extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const e=new Q,i=new Sa,r=new zs,l=new Q(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $e},normalMatrix:{value:new de}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new av,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return _s.setFromAxisAngle(e,i),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,i){return _s.setFromAxisAngle(e,i),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis($0,e)}rotateZ(e){return this.rotateOnAxis(t_,e)}translateOnAxis(e,i){return Q0.copy(e).applyQuaternion(this.quaternion),this.position.add(Q0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis($0,e)}translateZ(e){return this.translateOnAxis(t_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ca.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?cc.copy(e):cc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ca.lookAt(Lo,cc,this.up):ca.lookAt(cc,Lo,this.up),this.quaternion.setFromRotationMatrix(ca),l&&(ca.extractRotation(l.matrixWorld),_s.setFromRotationMatrix(ca),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ce("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e_),vs.child=e,this.dispatchEvent(vs),vs.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Uy),gd.child=e,this.dispatchEvent(gd),gd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e_),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,wy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Dy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*r-c[8]*l,c[13]+=r-c[1]*i-c[5]*r-c[9]*l,c[14]+=l-c[2]*i-c[6]*r-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,v=m.length;h<v;h++){const S=m[h];c(e.shapes,S)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(c(e.materials,this.material[m]));l.material=p}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(e.animations,m))}}if(i){const p=d(e.geometries),m=d(e.materials),h=d(e.textures),v=d(e.images),S=d(e.shapes),g=d(e.skeletons),M=d(e.animations),T=d(e.nodes);p.length>0&&(r.geometries=p),m.length>0&&(r.materials=m),h.length>0&&(r.textures=h),v.length>0&&(r.images=v),S.length>0&&(r.shapes=S),g.length>0&&(r.skeletons=g),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=l,r;function d(p){const m=[];for(const h in p){const v=p[h];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Bn.DEFAULT_UP=new Q(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class uc extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ly={type:"move"};class _d{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,d=null;const p=this._targetRay,m=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){d=!0;for(const w of e.hand.values()){const y=i.getJointPose(w,r),x=this._getHandJoint(h,w);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const v=h.joints["index-finger-tip"],S=h.joints["thumb-tip"],g=v.position.distanceTo(S.position),M=.02,T=.005;h.inputState.pinching&&g>M+T?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=M-T&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));p!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(Ly)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),h!==null&&(h.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new uc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const rv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ya={h:0,s:0,l:0},fc={h:0,s:0,l:0};function vd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Oe{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,be.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=be.workingColorSpace){return this.r=e,this.g=i,this.b=r,be.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=be.workingColorSpace){if(e=xy(e,1),i=ye(i,0,1),r=ye(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=vd(d,c,e+1/3),this.g=vd(d,c,e),this.b=vd(d,c,e-1/3)}return be.colorSpaceToWorking(this,l),this}setStyle(e,i=hi){function r(c){c!==void 0&&parseFloat(c)<1&&ie("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ie("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=hi){const r=rv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return be.workingToColorSpace(Cn.copy(this),e),Math.round(ye(Cn.r*255,0,255))*65536+Math.round(ye(Cn.g*255,0,255))*256+Math.round(ye(Cn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=be.workingColorSpace){be.workingToColorSpace(Cn.copy(this),i);const r=Cn.r,l=Cn.g,c=Cn.b,d=Math.max(r,l,c),p=Math.min(r,l,c);let m,h;const v=(p+d)/2;if(p===d)m=0,h=0;else{const S=d-p;switch(h=v<=.5?S/(d+p):S/(2-d-p),d){case r:m=(l-c)/S+(l<c?6:0);break;case l:m=(c-r)/S+2;break;case c:m=(r-l)/S+4;break}m/=6}return e.h=m,e.s=h,e.l=v,e}getRGB(e,i=be.workingColorSpace){return be.workingToColorSpace(Cn.copy(this),i),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=hi){be.workingToColorSpace(Cn.copy(this),e);const i=Cn.r,r=Cn.g,l=Cn.b;return e!==hi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(Ya),this.setHSL(Ya.h+e,Ya.s+i,Ya.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Ya),e.getHSL(fc);const r=fd(Ya.h,fc.h,i),l=fd(Ya.s,fc.s,i),c=fd(Ya.l,fc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Oe;Oe.NAMES=rv;class Ny extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sa,this.environmentIntensity=1,this.environmentRotation=new Sa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ti=new Q,ua=new Q,xd=new Q,fa=new Q,xs=new Q,Ss=new Q,n_=new Q,Sd=new Q,yd=new Q,Md=new Q,Ed=new nn,bd=new nn,Td=new nn;class Ri{constructor(e=new Q,i=new Q,r=new Q){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ti.subVectors(e,i),l.cross(Ti);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Ti.subVectors(l,i),ua.subVectors(r,i),xd.subVectors(e,i);const d=Ti.dot(Ti),p=Ti.dot(ua),m=Ti.dot(xd),h=ua.dot(ua),v=ua.dot(xd),S=d*h-p*p;if(S===0)return c.set(0,0,0),null;const g=1/S,M=(h*m-p*v)*g,T=(d*v-p*m)*g;return c.set(1-M-T,T,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,fa)===null?!1:fa.x>=0&&fa.y>=0&&fa.x+fa.y<=1}static getInterpolation(e,i,r,l,c,d,p,m){return this.getBarycoord(e,i,r,l,fa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,fa.x),m.addScaledVector(d,fa.y),m.addScaledVector(p,fa.z),m)}static getInterpolatedAttribute(e,i,r,l,c,d){return Ed.setScalar(0),bd.setScalar(0),Td.setScalar(0),Ed.fromBufferAttribute(e,i),bd.fromBufferAttribute(e,r),Td.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Ed,c.x),d.addScaledVector(bd,c.y),d.addScaledVector(Td,c.z),d}static isFrontFacing(e,i,r,l){return Ti.subVectors(r,i),ua.subVectors(e,i),Ti.cross(ua).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ua.subVectors(this.a,this.b),Ti.cross(ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ri.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ri.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let d,p;xs.subVectors(l,r),Ss.subVectors(c,r),Sd.subVectors(e,r);const m=xs.dot(Sd),h=Ss.dot(Sd);if(m<=0&&h<=0)return i.copy(r);yd.subVectors(e,l);const v=xs.dot(yd),S=Ss.dot(yd);if(v>=0&&S<=v)return i.copy(l);const g=m*S-v*h;if(g<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(r).addScaledVector(xs,d);Md.subVectors(e,c);const M=xs.dot(Md),T=Ss.dot(Md);if(T>=0&&M<=T)return i.copy(c);const w=M*h-m*T;if(w<=0&&h>=0&&T<=0)return p=h/(h-T),i.copy(r).addScaledVector(Ss,p);const y=v*T-M*S;if(y<=0&&S-v>=0&&M-T>=0)return n_.subVectors(c,l),p=(S-v)/(S-v+(M-T)),i.copy(l).addScaledVector(n_,p);const x=1/(y+w+g);return d=w*x,p=g*x,i.copy(r).addScaledVector(xs,d).addScaledVector(Ss,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wo{constructor(e=new Q(1/0,1/0,1/0),i=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ai.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ai.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ai.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,p=c.count;d<p;d++)e.isMesh===!0?e.getVertexPosition(d,Ai):Ai.fromBufferAttribute(c,d),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),dc.copy(r.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),hc.subVectors(this.max,No),ys.subVectors(e.a,No),Ms.subVectors(e.b,No),Es.subVectors(e.c,No),Za.subVectors(Ms,ys),Ka.subVectors(Es,Ms),Sr.subVectors(ys,Es);let i=[0,-Za.z,Za.y,0,-Ka.z,Ka.y,0,-Sr.z,Sr.y,Za.z,0,-Za.x,Ka.z,0,-Ka.x,Sr.z,0,-Sr.x,-Za.y,Za.x,0,-Ka.y,Ka.x,0,-Sr.y,Sr.x,0];return!Ad(i,ys,Ms,Es,hc)||(i=[1,0,0,0,1,0,0,0,1],!Ad(i,ys,Ms,Es,hc))?!1:(pc.crossVectors(Za,Ka),i=[pc.x,pc.y,pc.z],Ad(i,ys,Ms,Es,hc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const da=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ai=new Q,dc=new Wo,ys=new Q,Ms=new Q,Es=new Q,Za=new Q,Ka=new Q,Sr=new Q,No=new Q,hc=new Q,pc=new Q,yr=new Q;function Ad(o,e,i,r,l){for(let c=0,d=o.length-3;c<=d;c+=3){yr.fromArray(o,c);const p=l.x*Math.abs(yr.x)+l.y*Math.abs(yr.y)+l.z*Math.abs(yr.z),m=e.dot(yr),h=i.dot(yr),v=r.dot(yr);if(Math.max(-Math.max(m,h,v),Math.min(m,h,v))>p)return!1}return!0}const fn=new Q,mc=new Ue;let Oy=0;class gi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Oy++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=V0,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)mc.fromBufferAttribute(this,i),mc.applyMatrix3(e),this.setXY(i,mc.x,mc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix3(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix4(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.applyNormalMatrix(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)fn.fromBufferAttribute(this,i),fn.transformDirection(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Uo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Wn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Uo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Uo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Uo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Uo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),l=Wn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),l=Wn(l,this.array),c=Wn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==V0&&(e.usage=this.usage),e}}class sv extends gi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ov extends gi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Tn extends gi{constructor(e,i,r){super(new Float32Array(e),i,r)}}const Py=new Wo,Oo=new Q,Rd=new Q;class jo{constructor(e=new Q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):Py.setFromPoints(e).getCenter(r);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const i=Oo.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Oo,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(Rd)),this.expandByPoint(Oo.copy(e.center).sub(Rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zy=0;const di=new $e,Cd=new Bn,bs=new Q,ii=new Wo,Po=new Wo,vn=new Q;class Fn extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(my(e)?ov:sv)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new de().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,i,r){return di.makeTranslation(e,i,r),this.applyMatrix4(di),this}scale(e,i,r){return di.makeScale(e,i,r),this.applyMatrix4(di),this}lookAt(e){return Cd.lookAt(e),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Tn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];ii.setFromBufferAttribute(c),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const r=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),i)for(let c=0,d=i.length;c<d;c++){const p=i[c];Po.setFromBufferAttribute(p),this.morphTargetsRelative?(vn.addVectors(ii.min,Po.min),ii.expandByPoint(vn),vn.addVectors(ii.max,Po.max),ii.expandByPoint(vn)):(ii.expandByPoint(Po.min),ii.expandByPoint(Po.max))}ii.getCenter(r);let l=0;for(let c=0,d=e.count;c<d;c++)vn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(vn));if(i)for(let c=0,d=i.length;c<d;c++){const p=i[c],m=this.morphTargetsRelative;for(let h=0,v=p.count;h<v;h++)vn.fromBufferAttribute(p,h),m&&(bs.fromBufferAttribute(e,h),vn.add(bs)),l=Math.max(l,r.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gi(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),p=[],m=[];for(let b=0;b<r.count;b++)p[b]=new Q,m[b]=new Q;const h=new Q,v=new Q,S=new Q,g=new Ue,M=new Ue,T=new Ue,w=new Q,y=new Q;function x(b,D,st){h.fromBufferAttribute(r,b),v.fromBufferAttribute(r,D),S.fromBufferAttribute(r,st),g.fromBufferAttribute(c,b),M.fromBufferAttribute(c,D),T.fromBufferAttribute(c,st),v.sub(h),S.sub(h),M.sub(g),T.sub(g);const G=1/(M.x*T.y-T.x*M.y);isFinite(G)&&(w.copy(v).multiplyScalar(T.y).addScaledVector(S,-M.y).multiplyScalar(G),y.copy(S).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(G),p[b].add(w),p[D].add(w),p[st].add(w),m[b].add(y),m[D].add(y),m[st].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let b=0,D=C.length;b<D;++b){const st=C[b],G=st.start,K=st.count;for(let rt=G,ut=G+K;rt<ut;rt+=3)x(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const L=new Q,U=new Q,V=new Q,F=new Q;function N(b){V.fromBufferAttribute(l,b),F.copy(V);const D=p[b];L.copy(D),L.sub(V.multiplyScalar(V.dot(D))).normalize(),U.crossVectors(F,D);const G=U.dot(m[b])<0?-1:1;d.setXYZW(b,L.x,L.y,L.z,G)}for(let b=0,D=C.length;b<D;++b){const st=C[b],G=st.start,K=st.count;for(let rt=G,ut=G+K;rt<ut;rt+=3)N(e.getX(rt+0)),N(e.getX(rt+1)),N(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new gi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let g=0,M=r.count;g<M;g++)r.setXYZ(g,0,0,0);const l=new Q,c=new Q,d=new Q,p=new Q,m=new Q,h=new Q,v=new Q,S=new Q;if(e)for(let g=0,M=e.count;g<M;g+=3){const T=e.getX(g+0),w=e.getX(g+1),y=e.getX(g+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,w),d.fromBufferAttribute(i,y),v.subVectors(d,c),S.subVectors(l,c),v.cross(S),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,w),h.fromBufferAttribute(r,y),p.add(v),m.add(v),h.add(v),r.setXYZ(T,p.x,p.y,p.z),r.setXYZ(w,m.x,m.y,m.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,M=i.count;g<M;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),d.fromBufferAttribute(i,g+2),v.subVectors(d,c),S.subVectors(l,c),v.cross(S),r.setXYZ(g+0,v.x,v.y,v.z),r.setXYZ(g+1,v.x,v.y,v.z),r.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)vn.fromBufferAttribute(e,i),vn.normalize(),e.setXYZ(i,vn.x,vn.y,vn.z)}toNonIndexed(){function e(p,m){const h=p.array,v=p.itemSize,S=p.normalized,g=new h.constructor(m.length*v);let M=0,T=0;for(let w=0,y=m.length;w<y;w++){p.isInterleavedBufferAttribute?M=m[w]*p.data.stride+p.offset:M=m[w]*v;for(let x=0;x<v;x++)g[T++]=h[M++]}return new gi(g,v,S)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Fn,r=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=e(m,r);i.setAttribute(p,h)}const c=this.morphAttributes;for(const p in c){const m=[],h=c[p];for(let v=0,S=h.length;v<S;v++){const g=h[v],M=e(g,r);m.push(M)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,m=d.length;p<m;p++){const h=d[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const h=r[m];e.data.attributes[m]=h.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],v=[];for(let S=0,g=h.length;S<g;S++){const M=h[S];v.push(M.toJSON(e.data))}v.length>0&&(l[m]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const h in l){const v=l[h];this.setAttribute(h,v.clone(i))}const c=e.morphAttributes;for(const h in c){const v=[],S=c[h];for(let g=0,M=S.length;g<M;g++)v.push(S[g].clone(i));this.morphAttributes[h]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let h=0,v=d.length;h<v;h++){const S=d[h];this.addGroup(S.start,S.count,S.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let By=0;class Bs extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Cs,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gd,this.blendDst=Vd,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){ie(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ie(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(r.blending=this.blending),this.side!==er&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Gd&&(r.blendSrc=this.blendSrc),this.blendDst!==Vd&&(r.blendDst=this.blendDst),this.blendEquation!==Rr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==G0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const p in c){const m=c[p];delete m.metadata,d.push(m)}return d}if(i){const c=l(e.textures),d=l(e.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ha=new Q,wd=new Q,gc=new Q,Qa=new Q,Dd=new Q,_c=new Q,Ud=new Q;class Wh{constructor(e=new Q,i=new Q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ha)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ha.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ha.copy(this.origin).addScaledVector(this.direction,i),ha.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){wd.copy(e).add(i).multiplyScalar(.5),gc.copy(i).sub(e).normalize(),Qa.copy(this.origin).sub(wd);const c=e.distanceTo(i)*.5,d=-this.direction.dot(gc),p=Qa.dot(this.direction),m=-Qa.dot(gc),h=Qa.lengthSq(),v=Math.abs(1-d*d);let S,g,M,T;if(v>0)if(S=d*m-p,g=d*p-m,T=c*v,S>=0)if(g>=-T)if(g<=T){const w=1/v;S*=w,g*=w,M=S*(S+d*g+2*p)+g*(d*S+g+2*m)+h}else g=c,S=Math.max(0,-(d*g+p)),M=-S*S+g*(g+2*m)+h;else g=-c,S=Math.max(0,-(d*g+p)),M=-S*S+g*(g+2*m)+h;else g<=-T?(S=Math.max(0,-(-d*c+p)),g=S>0?-c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+h):g<=T?(S=0,g=Math.min(Math.max(-c,-m),c),M=g*(g+2*m)+h):(S=Math.max(0,-(d*c+p)),g=S>0?c:Math.min(Math.max(-c,-m),c),M=-S*S+g*(g+2*m)+h);else g=d>0?-c:c,S=Math.max(0,-(d*g+p)),M=-S*S+g*(g+2*m)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,S),l&&l.copy(wd).addScaledVector(gc,g),M}intersectSphere(e,i){ha.subVectors(e.center,this.origin);const r=ha.dot(this.direction),l=ha.dot(ha)-r*r,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),p=r-d,m=r+d;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,d,p,m;const h=1/this.direction.x,v=1/this.direction.y,S=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,l=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,l=(e.min.x-g.x)*h),v>=0?(c=(e.min.y-g.y)*v,d=(e.max.y-g.y)*v):(c=(e.max.y-g.y)*v,d=(e.min.y-g.y)*v),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),S>=0?(p=(e.min.z-g.z)*S,m=(e.max.z-g.z)*S):(p=(e.max.z-g.z)*S,m=(e.min.z-g.z)*S),r>m||p>l)||((p>r||r!==r)&&(r=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ha)!==null}intersectTriangle(e,i,r,l,c){Dd.subVectors(i,e),_c.subVectors(r,e),Ud.crossVectors(Dd,_c);let d=this.direction.dot(Ud),p;if(d>0){if(l)return null;p=1}else if(d<0)p=-1,d=-d;else return null;Qa.subVectors(this.origin,e);const m=p*this.direction.dot(_c.crossVectors(Qa,_c));if(m<0)return null;const h=p*this.direction.dot(Dd.cross(Qa));if(h<0||m+h>d)return null;const v=-p*Qa.dot(Ud);return v<0?null:this.at(v/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xc extends Bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sa,this.combine=H_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const i_=new $e,Mr=new Wh,vc=new jo,a_=new Q,xc=new Q,Sc=new Q,yc=new Q,Ld=new Q,Mc=new Q,r_=new Q,Ec=new Q;class wi extends Bn{constructor(e=new Fn,i=new Xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(c&&p){Mc.set(0,0,0);for(let m=0,h=c.length;m<h;m++){const v=p[m],S=c[m];v!==0&&(Ld.fromBufferAttribute(S,e),d?Mc.addScaledVector(Ld,v):Mc.addScaledVector(Ld.sub(i),v))}i.add(Mc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),vc.copy(r.boundingSphere),vc.applyMatrix4(c),Mr.copy(e.ray).recast(e.near),!(vc.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(vc,a_)===null||Mr.origin.distanceToSquared(a_)>(e.far-e.near)**2))&&(i_.copy(c).invert(),Mr.copy(e.ray).applyMatrix4(i_),!(r.boundingBox!==null&&Mr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Mr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,d=this.material,p=c.index,m=c.attributes.position,h=c.attributes.uv,v=c.attributes.uv1,S=c.attributes.normal,g=c.groups,M=c.drawRange;if(p!==null)if(Array.isArray(d))for(let T=0,w=g.length;T<w;T++){const y=g[T],x=d[y.materialIndex],C=Math.max(y.start,M.start),L=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let U=C,V=L;U<V;U+=3){const F=p.getX(U),N=p.getX(U+1),b=p.getX(U+2);l=bc(this,x,e,r,h,v,S,F,N,b),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let y=T,x=w;y<x;y+=3){const C=p.getX(y),L=p.getX(y+1),U=p.getX(y+2);l=bc(this,d,e,r,h,v,S,C,L,U),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,w=g.length;T<w;T++){const y=g[T],x=d[y.materialIndex],C=Math.max(y.start,M.start),L=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let U=C,V=L;U<V;U+=3){const F=U,N=U+1,b=U+2;l=bc(this,x,e,r,h,v,S,F,N,b),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),w=Math.min(m.count,M.start+M.count);for(let y=T,x=w;y<x;y+=3){const C=y,L=y+1,U=y+2;l=bc(this,d,e,r,h,v,S,C,L,U),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function Fy(o,e,i,r,l,c,d,p){let m;if(e.side===jn?m=r.intersectTriangle(d,c,l,!0,p):m=r.intersectTriangle(l,c,d,e.side===er,p),m===null)return null;Ec.copy(p),Ec.applyMatrix4(o.matrixWorld);const h=i.ray.origin.distanceTo(Ec);return h<i.near||h>i.far?null:{distance:h,point:Ec.clone(),object:o}}function bc(o,e,i,r,l,c,d,p,m,h){o.getVertexPosition(p,xc),o.getVertexPosition(m,Sc),o.getVertexPosition(h,yc);const v=Fy(o,e,i,r,xc,Sc,yc,r_);if(v){const S=new Q;Ri.getBarycoord(r_,xc,Sc,yc,S),l&&(v.uv=Ri.getInterpolatedAttribute(l,p,m,h,S,new Ue)),c&&(v.uv1=Ri.getInterpolatedAttribute(c,p,m,h,S,new Ue)),d&&(v.normal=Ri.getInterpolatedAttribute(d,p,m,h,S,new Q),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const g={a:p,b:m,c:h,normal:new Q,materialIndex:0};Ri.getNormal(xc,Sc,yc,g.normal),v.face=g,v.barycoord=S}return v}class Iy extends zn{constructor(e=null,i=1,r=1,l,c,d,p,m,h=bn,v=bn,S,g){super(null,d,p,m,h,v,l,c,S,g),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nd=new Q,Hy=new Q,Gy=new de;class Ar{constructor(e=new Q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Nd.subVectors(r,i).cross(Hy.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Nd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||Gy.getNormalMatrix(e),l=this.coplanarPoint(Nd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Er=new jo,Vy=new Ue(.5,.5),Tc=new Q;class lv{constructor(e=new Ar,i=new Ar,r=new Ar,l=new Ar,c=new Ar,d=new Ar){this.planes=[e,i,r,l,c,d]}set(e,i,r,l,c,d){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(c),p[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ii,r=!1){const l=this.planes,c=e.elements,d=c[0],p=c[1],m=c[2],h=c[3],v=c[4],S=c[5],g=c[6],M=c[7],T=c[8],w=c[9],y=c[10],x=c[11],C=c[12],L=c[13],U=c[14],V=c[15];if(l[0].setComponents(h-d,M-v,x-T,V-C).normalize(),l[1].setComponents(h+d,M+v,x+T,V+C).normalize(),l[2].setComponents(h+p,M+S,x+w,V+L).normalize(),l[3].setComponents(h-p,M-S,x-w,V-L).normalize(),r)l[4].setComponents(m,g,y,U).normalize(),l[5].setComponents(h-m,M-g,x-y,V-U).normalize();else if(l[4].setComponents(h-m,M-g,x-y,V-U).normalize(),i===Ii)l[5].setComponents(h+m,M+g,x+y,V+U).normalize();else if(i===Gc)l[5].setComponents(m,g,y,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);const i=Vy.distanceTo(e.center);return Er.radius=.7071067811865476+i,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Tc.x=l.normal.x>0?e.max.x:e.min.x,Tc.y=l.normal.y>0?e.max.y:e.min.y,Tc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cv extends Bs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wc=new Q,jc=new Q,s_=new $e,zo=new Wh,Ac=new jo,Od=new Q,o_=new Q;class ky extends Bn{constructor(e=new Fn,i=new cv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)Wc.fromBufferAttribute(i,l-1),jc.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Wc.distanceTo(jc);e.setAttribute("lineDistance",new Tn(r,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ac.copy(r.boundingSphere),Ac.applyMatrix4(l),Ac.radius+=c,e.ray.intersectsSphere(Ac)===!1)return;s_.copy(l).invert(),zo.copy(e.ray).applyMatrix4(s_);const p=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,h=this.isLineSegments?2:1,v=r.index,g=r.attributes.position;if(v!==null){const M=Math.max(0,d.start),T=Math.min(v.count,d.start+d.count);for(let w=M,y=T-1;w<y;w+=h){const x=v.getX(w),C=v.getX(w+1),L=Rc(this,e,zo,m,x,C,w);L&&i.push(L)}if(this.isLineLoop){const w=v.getX(T-1),y=v.getX(M),x=Rc(this,e,zo,m,w,y,T-1);x&&i.push(x)}}else{const M=Math.max(0,d.start),T=Math.min(g.count,d.start+d.count);for(let w=M,y=T-1;w<y;w+=h){const x=Rc(this,e,zo,m,w,w+1,w);x&&i.push(x)}if(this.isLineLoop){const w=Rc(this,e,zo,m,T-1,M,T-1);w&&i.push(w)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}}function Rc(o,e,i,r,l,c,d){const p=o.geometry.attributes.position;if(Wc.fromBufferAttribute(p,l),jc.fromBufferAttribute(p,c),i.distanceSqToSegment(Wc,jc,Od,o_)>r)return;Od.applyMatrix4(o.matrixWorld);const h=e.ray.origin.distanceTo(Od);if(!(h<e.near||h>e.far))return{distance:h,point:o_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const l_=new Q,c_=new Q;class Xy extends ky{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)l_.fromBufferAttribute(i,l),c_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+l_.distanceTo(c_);e.setAttribute("lineDistance",new Tn(r,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uv extends Bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const u_=new $e,Uh=new Wh,Cc=new jo,wc=new Q;class Wy extends Bn{constructor(e=new Fn,i=new uv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Cc.copy(r.boundingSphere),Cc.applyMatrix4(l),Cc.radius+=c,e.ray.intersectsSphere(Cc)===!1)return;u_.copy(l).invert(),Uh.copy(e.ray).applyMatrix4(u_);const p=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,h=r.index,S=r.attributes.position;if(h!==null){const g=Math.max(0,d.start),M=Math.min(h.count,d.start+d.count);for(let T=g,w=M;T<w;T++){const y=h.getX(T);wc.fromBufferAttribute(S,y),f_(wc,y,m,l,e,i,this)}}else{const g=Math.max(0,d.start),M=Math.min(S.count,d.start+d.count);for(let T=g,w=M;T<w;T++)wc.fromBufferAttribute(S,T),f_(wc,T,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}}function f_(o,e,i,r,l,c,d){const p=Uh.distanceSqToPoint(o);if(p<i){const m=new Q;Uh.closestPointToPoint(o,m),m.applyMatrix4(r);const h=l.ray.origin.distanceTo(m);if(h<l.near||h>l.far)return;c.push({distance:h,distanceToRay:Math.sqrt(p),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class fv extends zn{constructor(e=[],i=Ur,r,l,c,d,p,m,h,v){super(e,i,r,l,c,d,p,m,h,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ko extends zn{constructor(e,i,r=Vi,l,c,d,p=bn,m=bn,h,v=xa,S=1){if(v!==xa&&v!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:S};super(g,l,c,d,p,m,v,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class jy extends ko{constructor(e,i=Vi,r=Ur,l,c,d=bn,p=bn,m,h=xa){const v={width:e,height:e,depth:1},S=[v,v,v,v,v,v];super(e,e,i,r,l,c,d,p,m,h),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dv extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qo extends Fn{constructor(e=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const p=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],h=[],v=[],S=[];let g=0,M=0;T("z","y","x",-1,-1,r,i,e,d,c,0),T("z","y","x",1,-1,r,i,-e,d,c,1),T("x","z","y",1,1,e,r,i,l,d,2),T("x","z","y",1,-1,e,r,-i,l,d,3),T("x","y","z",1,-1,e,i,r,l,c,4),T("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new Tn(h,3)),this.setAttribute("normal",new Tn(v,3)),this.setAttribute("uv",new Tn(S,2));function T(w,y,x,C,L,U,V,F,N,b,D){const st=U/N,G=V/b,K=U/2,rt=V/2,ut=F/2,et=N+1,z=b+1;let I=0,ct=0;const pt=new Q;for(let bt=0;bt<z;bt++){const B=bt*G-rt;for(let Y=0;Y<et;Y++){const vt=Y*st-K;pt[w]=vt*C,pt[y]=B*L,pt[x]=ut,h.push(pt.x,pt.y,pt.z),pt[w]=0,pt[y]=0,pt[x]=F>0?1:-1,v.push(pt.x,pt.y,pt.z),S.push(Y/N),S.push(1-bt/b),I+=1}}for(let bt=0;bt<b;bt++)for(let B=0;B<N;B++){const Y=g+B+et*bt,vt=g+B+et*(bt+1),Rt=g+(B+1)+et*(bt+1),Bt=g+(B+1)+et*bt;m.push(Y,vt,Bt),m.push(vt,Rt,Bt),ct+=6}p.addGroup(M,ct,D),M+=ct,g+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class jh extends Fn{constructor(e=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:l};const c=[],d=[];p(l),h(r),v(),this.setAttribute("position",new Tn(c,3)),this.setAttribute("normal",new Tn(c.slice(),3)),this.setAttribute("uv",new Tn(d,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function p(C){const L=new Q,U=new Q,V=new Q;for(let F=0;F<i.length;F+=3)M(i[F+0],L),M(i[F+1],U),M(i[F+2],V),m(L,U,V,C)}function m(C,L,U,V){const F=V+1,N=[];for(let b=0;b<=F;b++){N[b]=[];const D=C.clone().lerp(U,b/F),st=L.clone().lerp(U,b/F),G=F-b;for(let K=0;K<=G;K++)K===0&&b===F?N[b][K]=D:N[b][K]=D.clone().lerp(st,K/G)}for(let b=0;b<F;b++)for(let D=0;D<2*(F-b)-1;D++){const st=Math.floor(D/2);D%2===0?(g(N[b][st+1]),g(N[b+1][st]),g(N[b][st])):(g(N[b][st+1]),g(N[b+1][st+1]),g(N[b+1][st]))}}function h(C){const L=new Q;for(let U=0;U<c.length;U+=3)L.x=c[U+0],L.y=c[U+1],L.z=c[U+2],L.normalize().multiplyScalar(C),c[U+0]=L.x,c[U+1]=L.y,c[U+2]=L.z}function v(){const C=new Q;for(let L=0;L<c.length;L+=3){C.x=c[L+0],C.y=c[L+1],C.z=c[L+2];const U=y(C)/2/Math.PI+.5,V=x(C)/Math.PI+.5;d.push(U,1-V)}T(),S()}function S(){for(let C=0;C<d.length;C+=6){const L=d[C+0],U=d[C+2],V=d[C+4],F=Math.max(L,U,V),N=Math.min(L,U,V);F>.9&&N<.1&&(L<.2&&(d[C+0]+=1),U<.2&&(d[C+2]+=1),V<.2&&(d[C+4]+=1))}}function g(C){c.push(C.x,C.y,C.z)}function M(C,L){const U=C*3;L.x=e[U+0],L.y=e[U+1],L.z=e[U+2]}function T(){const C=new Q,L=new Q,U=new Q,V=new Q,F=new Ue,N=new Ue,b=new Ue;for(let D=0,st=0;D<c.length;D+=9,st+=6){C.set(c[D+0],c[D+1],c[D+2]),L.set(c[D+3],c[D+4],c[D+5]),U.set(c[D+6],c[D+7],c[D+8]),F.set(d[st+0],d[st+1]),N.set(d[st+2],d[st+3]),b.set(d[st+4],d[st+5]),V.copy(C).add(L).add(U).divideScalar(3);const G=y(V);w(F,st+0,C,G),w(N,st+2,L,G),w(b,st+4,U,G)}}function w(C,L,U,V){V<0&&C.x===1&&(d[L]=C.x-1),U.x===0&&U.z===0&&(d[L]=V/2/Math.PI+.5)}function y(C){return Math.atan2(C.z,-C.x)}function x(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jh(e.vertices,e.indices,e.radius,e.detail)}}class qh extends jh{constructor(e=1,i=0){const r=(1+Math.sqrt(5))/2,l=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new qh(e.radius,e.detail)}}class Yc extends Fn{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,d=i/2,p=Math.floor(r),m=Math.floor(l),h=p+1,v=m+1,S=e/p,g=i/m,M=[],T=[],w=[],y=[];for(let x=0;x<v;x++){const C=x*g-d;for(let L=0;L<h;L++){const U=L*S-c;T.push(U,-C,0),w.push(0,0,1),y.push(L/p),y.push(1-x/m)}}for(let x=0;x<m;x++)for(let C=0;C<p;C++){const L=C+h*x,U=C+h*(x+1),V=C+1+h*(x+1),F=C+1+h*x;M.push(L,U,F),M.push(U,V,F)}this.setIndex(M),this.setAttribute("position",new Tn(T,3)),this.setAttribute("normal",new Tn(w,3)),this.setAttribute("uv",new Tn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yh extends Fn{constructor(e=1,i=.4,r=12,l=48,c=Math.PI*2,d=0,p=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:l,arc:c,thetaStart:d,thetaLength:p},r=Math.floor(r),l=Math.floor(l);const m=[],h=[],v=[],S=[],g=new Q,M=new Q,T=new Q;for(let w=0;w<=r;w++){const y=d+w/r*p;for(let x=0;x<=l;x++){const C=x/l*c;M.x=(e+i*Math.cos(y))*Math.cos(C),M.y=(e+i*Math.cos(y))*Math.sin(C),M.z=i*Math.sin(y),h.push(M.x,M.y,M.z),g.x=e*Math.cos(C),g.y=e*Math.sin(C),T.subVectors(M,g).normalize(),v.push(T.x,T.y,T.z),S.push(x/l),S.push(w/r)}}for(let w=1;w<=r;w++)for(let y=1;y<=l;y++){const x=(l+1)*w+y-1,C=(l+1)*(w-1)+y-1,L=(l+1)*(w-1)+y,U=(l+1)*w+y;m.push(x,C,U),m.push(C,L,U)}this.setIndex(m),this.setAttribute("position",new Tn(h,3)),this.setAttribute("normal",new Tn(v,3)),this.setAttribute("uv",new Tn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Os(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Pn(o){const e={};for(let i=0;i<o.length;i++){const r=Os(o[i]);for(const l in r)e[l]=r[l]}return e}function qy(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function hv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:be.workingColorSpace}const Yy={clone:Os,merge:Pn};var Zy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends Bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zy,this.fragmentShader=Ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Qy extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jy extends Bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $y extends Bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Dc=new Q,Uc=new zs,Pi=new Q;class pv extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dc,Uc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Uc,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorld.decompose(Dc,Uc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Uc,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ja=new Q,d_=new Ue,h_=new Ue;class pi extends pv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Dh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ud*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dh*2*Math.atan(Math.tan(ud*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z),Ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ja.x,Ja.y).multiplyScalar(-e/Ja.z)}getViewSize(e,i){return this.getViewBounds(e,d_,h_),i.subVectors(h_,d_)}setViewOffset(e,i,r,l,c,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ud*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,h=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*r/h,l*=d.width/m,r*=d.height/h}const p=this.filmOffset;p!==0&&(c+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class mv extends pv{constructor(e=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,d=r+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,d=c+h*this.view.width,p-=v*this.view.offsetY,m=p-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Ts=-90,As=1;class tM extends Bn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new pi(Ts,As,e,i);l.layers=this.layers,this.add(l);const c=new pi(Ts,As,e,i);c.layers=this.layers,this.add(c);const d=new pi(Ts,As,e,i);d.layers=this.layers,this.add(d);const p=new pi(Ts,As,e,i);p.layers=this.layers,this.add(p);const m=new pi(Ts,As,e,i);m.layers=this.layers,this.add(m);const h=new pi(Ts,As,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,p,m]=i;for(const h of i)this.remove(h);if(e===Ii)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Gc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,p,m,h,v]=this.children,S=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(r,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(r,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(S,g,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class eM extends pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function p_(o,e,i,r){const l=nM(r);switch(i){case $_:return o*e;case ev:return o*e/l.components*l.byteLength;case Ih:return o*e/l.components*l.byteLength;case Ls:return o*e*2/l.components*l.byteLength;case Hh:return o*e*2/l.components*l.byteLength;case tv:return o*e*3/l.components*l.byteLength;case Ci:return o*e*4/l.components*l.byteLength;case Gh:return o*e*4/l.components*l.byteLength;case Pc:case zc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Fc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $d:case eh:return Math.max(o,16)*Math.max(e,8)/4;case Jd:case th:return Math.max(o,8)*Math.max(e,8)/2;case nh:case ih:case rh:case sh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ah:case oh:case lh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case hh:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case ph:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case mh:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case gh:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case _h:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case vh:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case xh:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case yh:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Eh:case bh:case Th:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ah:case Rh:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ch:case wh:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function nM(o){switch(o){case mi:case Z_:return{byteLength:1,components:1};case Go:case K_:case va:return{byteLength:2,components:1};case Bh:case Fh:return{byteLength:2,components:4};case Vi:case zh:case Fi:return{byteLength:4,components:1};case Q_:case J_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ph}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ph);function gv(){let o=null,e=!1,i=null,r=null;function l(c,d){i(c,d),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function iM(o){const e=new WeakMap;function i(p,m){const h=p.array,v=p.usage,S=h.byteLength,g=o.createBuffer();o.bindBuffer(m,g),o.bufferData(m,h,v),p.onUploadCallback();let M;if(h instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)M=o.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)M=o.SHORT;else if(h instanceof Uint32Array)M=o.UNSIGNED_INT;else if(h instanceof Int32Array)M=o.INT;else if(h instanceof Int8Array)M=o.BYTE;else if(h instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:M,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:S}}function r(p,m,h){const v=m.array,S=m.updateRanges;if(o.bindBuffer(h,p),S.length===0)o.bufferSubData(h,0,v);else{S.sort((M,T)=>M.start-T.start);let g=0;for(let M=1;M<S.length;M++){const T=S[g],w=S[M];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++g,S[g]=w)}S.length=g+1;for(let M=0,T=S.length;M<T;M++){const w=S[M];o.bufferSubData(h,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(o.deleteBuffer(m.buffer),e.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const v=e.get(p);(!v||v.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=e.get(p);if(h===void 0)e.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,p,m),h.version=p.version}}return{get:l,remove:c,update:d}}var aM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_M=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,TM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,AM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,RM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,CM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,DM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OM="gl_FragColor = linearToOutputTexel( gl_FragColor );",PM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,BM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,FM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,IM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,GM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,KM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,QM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$M=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,nE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,iE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,aE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_E=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,SE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ME=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,EE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,AE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,RE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,CE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,NE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,BE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,HE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,GE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,VE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,XE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,WE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ZE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,QE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,JE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ab=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ub=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,db=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_b=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Mb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ab=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Db=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ub=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ob=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:aM,alphahash_pars_fragment:rM,alphamap_fragment:sM,alphamap_pars_fragment:oM,alphatest_fragment:lM,alphatest_pars_fragment:cM,aomap_fragment:uM,aomap_pars_fragment:fM,batching_pars_vertex:dM,batching_vertex:hM,begin_vertex:pM,beginnormal_vertex:mM,bsdfs:gM,iridescence_fragment:_M,bumpmap_pars_fragment:vM,clipping_planes_fragment:xM,clipping_planes_pars_fragment:SM,clipping_planes_pars_vertex:yM,clipping_planes_vertex:MM,color_fragment:EM,color_pars_fragment:bM,color_pars_vertex:TM,color_vertex:AM,common:RM,cube_uv_reflection_fragment:CM,defaultnormal_vertex:wM,displacementmap_pars_vertex:DM,displacementmap_vertex:UM,emissivemap_fragment:LM,emissivemap_pars_fragment:NM,colorspace_fragment:OM,colorspace_pars_fragment:PM,envmap_fragment:zM,envmap_common_pars_fragment:BM,envmap_pars_fragment:FM,envmap_pars_vertex:IM,envmap_physical_pars_fragment:KM,envmap_vertex:HM,fog_vertex:GM,fog_pars_vertex:VM,fog_fragment:kM,fog_pars_fragment:XM,gradientmap_pars_fragment:WM,lightmap_pars_fragment:jM,lights_lambert_fragment:qM,lights_lambert_pars_fragment:YM,lights_pars_begin:ZM,lights_toon_fragment:QM,lights_toon_pars_fragment:JM,lights_phong_fragment:$M,lights_phong_pars_fragment:tE,lights_physical_fragment:eE,lights_physical_pars_fragment:nE,lights_fragment_begin:iE,lights_fragment_maps:aE,lights_fragment_end:rE,logdepthbuf_fragment:sE,logdepthbuf_pars_fragment:oE,logdepthbuf_pars_vertex:lE,logdepthbuf_vertex:cE,map_fragment:uE,map_pars_fragment:fE,map_particle_fragment:dE,map_particle_pars_fragment:hE,metalnessmap_fragment:pE,metalnessmap_pars_fragment:mE,morphinstance_vertex:gE,morphcolor_vertex:_E,morphnormal_vertex:vE,morphtarget_pars_vertex:xE,morphtarget_vertex:SE,normal_fragment_begin:yE,normal_fragment_maps:ME,normal_pars_fragment:EE,normal_pars_vertex:bE,normal_vertex:TE,normalmap_pars_fragment:AE,clearcoat_normal_fragment_begin:RE,clearcoat_normal_fragment_maps:CE,clearcoat_pars_fragment:wE,iridescence_pars_fragment:DE,opaque_fragment:UE,packing:LE,premultiplied_alpha_fragment:NE,project_vertex:OE,dithering_fragment:PE,dithering_pars_fragment:zE,roughnessmap_fragment:BE,roughnessmap_pars_fragment:FE,shadowmap_pars_fragment:IE,shadowmap_pars_vertex:HE,shadowmap_vertex:GE,shadowmask_pars_fragment:VE,skinbase_vertex:kE,skinning_pars_vertex:XE,skinning_vertex:WE,skinnormal_vertex:jE,specularmap_fragment:qE,specularmap_pars_fragment:YE,tonemapping_fragment:ZE,tonemapping_pars_fragment:KE,transmission_fragment:QE,transmission_pars_fragment:JE,uv_pars_fragment:$E,uv_pars_vertex:tb,uv_vertex:eb,worldpos_vertex:nb,background_vert:ib,background_frag:ab,backgroundCube_vert:rb,backgroundCube_frag:sb,cube_vert:ob,cube_frag:lb,depth_vert:cb,depth_frag:ub,distance_vert:fb,distance_frag:db,equirect_vert:hb,equirect_frag:pb,linedashed_vert:mb,linedashed_frag:gb,meshbasic_vert:_b,meshbasic_frag:vb,meshlambert_vert:xb,meshlambert_frag:Sb,meshmatcap_vert:yb,meshmatcap_frag:Mb,meshnormal_vert:Eb,meshnormal_frag:bb,meshphong_vert:Tb,meshphong_frag:Ab,meshphysical_vert:Rb,meshphysical_frag:Cb,meshtoon_vert:wb,meshtoon_frag:Db,points_vert:Ub,points_frag:Lb,shadow_vert:Nb,shadow_frag:Ob,sprite_vert:Pb,sprite_frag:zb},Lt={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Bi={basic:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Pn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Pn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Pn([Lt.points,Lt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Pn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Pn([Lt.common,Lt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Pn([Lt.sprite,Lt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Pn([Lt.common,Lt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Pn([Lt.lights,Lt.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Bi.physical={uniforms:Pn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Lc={r:0,b:0,g:0},br=new Sa,Bb=new $e;function Fb(o,e,i,r,l,c){const d=new Oe(0);let p=l===!0?0:1,m,h,v=null,S=0,g=null;function M(C){let L=C.isScene===!0?C.background:null;if(L&&L.isTexture){const U=C.backgroundBlurriness>0;L=e.get(L,U)}return L}function T(C){let L=!1;const U=M(C);U===null?y(d,p):U&&U.isColor&&(y(U,1),L=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?i.buffers.color.setClear(0,0,0,1,c):V==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function w(C,L){const U=M(L);U&&(U.isCubeTexture||U.mapping===qc)?(h===void 0&&(h=new wi(new qo(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Os(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,F,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),br.copy(L.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(br)),h.material.toneMapped=be.getTransfer(U.colorSpace)!==Fe,(v!==U||S!==U.version||g!==o.toneMapping)&&(h.material.needsUpdate=!0,v=U,S=U.version,g=o.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new wi(new Yc(2,2),new ki({name:"BackgroundMaterial",uniforms:Os(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=be.getTransfer(U.colorSpace)!==Fe,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(v!==U||S!==U.version||g!==o.toneMapping)&&(m.material.needsUpdate=!0,v=U,S=U.version,g=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function y(C,L){C.getRGB(Lc,hv(o)),i.buffers.color.setClear(Lc.r,Lc.g,Lc.b,L,c)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(C,L=1){d.set(C),p=L,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(C){p=C,y(d,p)},render:T,addToRenderList:w,dispose:x}}function Ib(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=g(null);let c=l,d=!1;function p(G,K,rt,ut,et){let z=!1;const I=S(G,ut,rt,K);c!==I&&(c=I,h(c.object)),z=M(G,ut,rt,et),z&&T(G,ut,rt,et),et!==null&&e.update(et,o.ELEMENT_ARRAY_BUFFER),(z||d)&&(d=!1,U(G,K,rt,ut),et!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(et).buffer))}function m(){return o.createVertexArray()}function h(G){return o.bindVertexArray(G)}function v(G){return o.deleteVertexArray(G)}function S(G,K,rt,ut){const et=ut.wireframe===!0;let z=r[K.id];z===void 0&&(z={},r[K.id]=z);const I=G.isInstancedMesh===!0?G.id:0;let ct=z[I];ct===void 0&&(ct={},z[I]=ct);let pt=ct[rt.id];pt===void 0&&(pt={},ct[rt.id]=pt);let bt=pt[et];return bt===void 0&&(bt=g(m()),pt[et]=bt),bt}function g(G){const K=[],rt=[],ut=[];for(let et=0;et<i;et++)K[et]=0,rt[et]=0,ut[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:rt,attributeDivisors:ut,object:G,attributes:{},index:null}}function M(G,K,rt,ut){const et=c.attributes,z=K.attributes;let I=0;const ct=rt.getAttributes();for(const pt in ct)if(ct[pt].location>=0){const B=et[pt];let Y=z[pt];if(Y===void 0&&(pt==="instanceMatrix"&&G.instanceMatrix&&(Y=G.instanceMatrix),pt==="instanceColor"&&G.instanceColor&&(Y=G.instanceColor)),B===void 0||B.attribute!==Y||Y&&B.data!==Y.data)return!0;I++}return c.attributesNum!==I||c.index!==ut}function T(G,K,rt,ut){const et={},z=K.attributes;let I=0;const ct=rt.getAttributes();for(const pt in ct)if(ct[pt].location>=0){let B=z[pt];B===void 0&&(pt==="instanceMatrix"&&G.instanceMatrix&&(B=G.instanceMatrix),pt==="instanceColor"&&G.instanceColor&&(B=G.instanceColor));const Y={};Y.attribute=B,B&&B.data&&(Y.data=B.data),et[pt]=Y,I++}c.attributes=et,c.attributesNum=I,c.index=ut}function w(){const G=c.newAttributes;for(let K=0,rt=G.length;K<rt;K++)G[K]=0}function y(G){x(G,0)}function x(G,K){const rt=c.newAttributes,ut=c.enabledAttributes,et=c.attributeDivisors;rt[G]=1,ut[G]===0&&(o.enableVertexAttribArray(G),ut[G]=1),et[G]!==K&&(o.vertexAttribDivisor(G,K),et[G]=K)}function C(){const G=c.newAttributes,K=c.enabledAttributes;for(let rt=0,ut=K.length;rt<ut;rt++)K[rt]!==G[rt]&&(o.disableVertexAttribArray(rt),K[rt]=0)}function L(G,K,rt,ut,et,z,I){I===!0?o.vertexAttribIPointer(G,K,rt,et,z):o.vertexAttribPointer(G,K,rt,ut,et,z)}function U(G,K,rt,ut){w();const et=ut.attributes,z=rt.getAttributes(),I=K.defaultAttributeValues;for(const ct in z){const pt=z[ct];if(pt.location>=0){let bt=et[ct];if(bt===void 0&&(ct==="instanceMatrix"&&G.instanceMatrix&&(bt=G.instanceMatrix),ct==="instanceColor"&&G.instanceColor&&(bt=G.instanceColor)),bt!==void 0){const B=bt.normalized,Y=bt.itemSize,vt=e.get(bt);if(vt===void 0)continue;const Rt=vt.buffer,Bt=vt.type,it=vt.bytesPerElement,xt=Bt===o.INT||Bt===o.UNSIGNED_INT||bt.gpuType===zh;if(bt.isInterleavedBufferAttribute){const Tt=bt.data,kt=Tt.stride,Kt=bt.offset;if(Tt.isInstancedInterleavedBuffer){for(let $t=0;$t<pt.locationSize;$t++)x(pt.location+$t,Tt.meshPerAttribute);G.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let $t=0;$t<pt.locationSize;$t++)y(pt.location+$t);o.bindBuffer(o.ARRAY_BUFFER,Rt);for(let $t=0;$t<pt.locationSize;$t++)L(pt.location+$t,Y/pt.locationSize,Bt,B,kt*it,(Kt+Y/pt.locationSize*$t)*it,xt)}else{if(bt.isInstancedBufferAttribute){for(let Tt=0;Tt<pt.locationSize;Tt++)x(pt.location+Tt,bt.meshPerAttribute);G.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Tt=0;Tt<pt.locationSize;Tt++)y(pt.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,Rt);for(let Tt=0;Tt<pt.locationSize;Tt++)L(pt.location+Tt,Y/pt.locationSize,Bt,B,Y*it,Y/pt.locationSize*Tt*it,xt)}}else if(I!==void 0){const B=I[ct];if(B!==void 0)switch(B.length){case 2:o.vertexAttrib2fv(pt.location,B);break;case 3:o.vertexAttrib3fv(pt.location,B);break;case 4:o.vertexAttrib4fv(pt.location,B);break;default:o.vertexAttrib1fv(pt.location,B)}}}}C()}function V(){D();for(const G in r){const K=r[G];for(const rt in K){const ut=K[rt];for(const et in ut){const z=ut[et];for(const I in z)v(z[I].object),delete z[I];delete ut[et]}}delete r[G]}}function F(G){if(r[G.id]===void 0)return;const K=r[G.id];for(const rt in K){const ut=K[rt];for(const et in ut){const z=ut[et];for(const I in z)v(z[I].object),delete z[I];delete ut[et]}}delete r[G.id]}function N(G){for(const K in r){const rt=r[K];for(const ut in rt){const et=rt[ut];if(et[G.id]===void 0)continue;const z=et[G.id];for(const I in z)v(z[I].object),delete z[I];delete et[G.id]}}}function b(G){for(const K in r){const rt=r[K],ut=G.isInstancedMesh===!0?G.id:0,et=rt[ut];if(et!==void 0){for(const z in et){const I=et[z];for(const ct in I)v(I[ct].object),delete I[ct];delete et[z]}delete rt[ut],Object.keys(rt).length===0&&delete r[K]}}}function D(){st(),d=!0,c!==l&&(c=l,h(c.object))}function st(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:D,resetDefaultState:st,dispose:V,releaseStatesOfGeometry:F,releaseStatesOfObject:b,releaseStatesOfProgram:N,initAttributes:w,enableAttribute:y,disableUnusedAttributes:C}}function Hb(o,e,i){let r;function l(h){r=h}function c(h,v){o.drawArrays(r,h,v),i.update(v,r,1)}function d(h,v,S){S!==0&&(o.drawArraysInstanced(r,h,v,S),i.update(v,r,S))}function p(h,v,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,v,0,S);let M=0;for(let T=0;T<S;T++)M+=v[T];i.update(M,r,1)}function m(h,v,S,g){if(S===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<h.length;T++)d(h[T],v[T],g[T]);else{M.multiDrawArraysInstancedWEBGL(r,h,0,v,0,g,0,S);let T=0;for(let w=0;w<S;w++)T+=v[w]*g[w];i.update(T,r,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function Gb(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(N){return!(N!==Ci&&r.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(N){const b=N===va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==mi&&r.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Fi&&!b)}function m(N){if(N==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const v=m(h);v!==h&&(ie("WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);const S=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=o.getParameter(o.MAX_SAMPLES),F=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:S,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:U,maxSamples:V,samples:F}}function Vb(o){const e=this;let i=null,r=0,l=!1,c=!1;const d=new Ar,p=new de,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,g){const M=S.length!==0||g||r!==0||l;return l=g,r=S.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,g){i=v(S,g,0)},this.setState=function(S,g,M){const T=S.clippingPlanes,w=S.clipIntersection,y=S.clipShadows,x=o.get(S);if(!l||T===null||T.length===0||c&&!y)c?v(null):h();else{const C=c?0:r,L=C*4;let U=x.clippingState||null;m.value=U,U=v(T,g,L,M);for(let V=0;V!==L;++V)U[V]=i[V];x.clippingState=U,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=C}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(S,g,M,T){const w=S!==null?S.length:0;let y=null;if(w!==0){if(y=m.value,T!==!0||y===null){const x=M+w*4,C=g.matrixWorldInverse;p.getNormalMatrix(C),(y===null||y.length<x)&&(y=new Float32Array(x));for(let L=0,U=M;L!==w;++L,U+=4)d.copy(S[L]).applyMatrix4(C,p),d.normal.toArray(y,U),y[U+3]=d.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}const tr=4,m_=[.125,.215,.35,.446,.526,.582],Cr=20,kb=256,Bo=new mv,g_=new Oe;let Pd=null,zd=0,Bd=0,Fd=!1;const Xb=new Q;class __{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,c={}){const{size:d=256,position:p=Xb}=c;Pd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Pd,zd,Bd),this._renderer.xr.enabled=Fd,e.scissorTest=!1,Rs(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Ur||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pd=this._renderer.getRenderTarget(),zd=this._renderer.getActiveCubeFace(),Bd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:va,format:Ci,colorSpace:Ns,depthBuffer:!1},l=v_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=v_(e,i,r);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Wb(c)),this._blurMaterial=qb(c,e,i),this._ggxMaterial=jb(c,e,i)}return l}_compileMaterial(e){const i=new wi(new Fn,e);this._renderer.compile(i,Bo)}_sceneToCubeUV(e,i,r,l,c){const m=new pi(90,1,i,r),h=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],S=this._renderer,g=S.autoClear,M=S.toneMapping;S.getClearColor(g_),S.toneMapping=Hi,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(l),S.clearDepth(),S.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new wi(new qo,new Xc({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,y=w.material;let x=!1;const C=e.background;C?C.isColor&&(y.color.copy(C),e.background=null,x=!0):(y.color.copy(g_),x=!0);for(let L=0;L<6;L++){const U=L%3;U===0?(m.up.set(0,h[L],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[L],c.y,c.z)):U===1?(m.up.set(0,0,h[L]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[L],c.z)):(m.up.set(0,h[L],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[L]));const V=this._cubeSize;Rs(l,U*V,L>2?V:0,V,V),S.setRenderTarget(l),x&&S.render(w,m),S.render(e,m)}S.toneMapping=M,S.autoClear=g,e.background=C}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Ur||e.mapping===Us;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=S_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=c;const p=c.uniforms;p.envMap.value=e;const m=this._cubeSize;Rs(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,Bo)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,c=this._pingPongRenderTarget,d=this._ggxMaterial,p=this._lodMeshes[r];p.material=d;const m=d.uniforms,h=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),S=Math.sqrt(h*h-v*v),g=0+h*1.25,M=S*g,{_lodMax:T}=this,w=this._sizeLods[r],y=3*w*(r>T-tr?r-T+tr:0),x=4*(this._cubeSize-w);m.envMap.value=e.texture,m.roughness.value=M,m.mipInt.value=T-i,Rs(c,y,x,3*w,2*w),l.setRenderTarget(c),l.render(p,Bo),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=T-r,Rs(e,y,x,3*w,2*w),l.setRenderTarget(e),l.render(p,Bo)}_blur(e,i,r,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",c),this._halfBlur(d,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,d,p){const m=this._renderer,h=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&Ce("blur direction must be either latitudinal or longitudinal!");const v=3,S=this._lodMeshes[l];S.material=h;const g=h.uniforms,M=this._sizeLods[r]-1,T=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Cr-1),w=c/T,y=isFinite(c)?1+Math.floor(v*w):Cr;y>Cr&&ie(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Cr}`);const x=[];let C=0;for(let N=0;N<Cr;++N){const b=N/w,D=Math.exp(-b*b/2);x.push(D),N===0?C+=D:N<y&&(C+=2*D)}for(let N=0;N<x.length;N++)x[N]=x[N]/C;g.envMap.value=e.texture,g.samples.value=y,g.weights.value=x,g.latitudinal.value=d==="latitudinal",p&&(g.poleAxis.value=p);const{_lodMax:L}=this;g.dTheta.value=T,g.mipInt.value=L-r;const U=this._sizeLods[l],V=3*U*(l>L-tr?l-L+tr:0),F=4*(this._cubeSize-U);Rs(i,V,F,3*U,2*U),m.setRenderTarget(i),m.render(S,Bo)}}function Wb(o){const e=[],i=[],r=[];let l=o;const c=o-tr+1+m_.length;for(let d=0;d<c;d++){const p=Math.pow(2,l);e.push(p);let m=1/p;d>o-tr?m=m_[d-o+tr-1]:d===0&&(m=0),i.push(m);const h=1/(p-2),v=-h,S=1+h,g=[v,v,S,v,S,S,v,v,S,S,v,S],M=6,T=6,w=3,y=2,x=1,C=new Float32Array(w*T*M),L=new Float32Array(y*T*M),U=new Float32Array(x*T*M);for(let F=0;F<M;F++){const N=F%3*2/3-1,b=F>2?0:-1,D=[N,b,0,N+2/3,b,0,N+2/3,b+1,0,N,b,0,N+2/3,b+1,0,N,b+1,0];C.set(D,w*T*F),L.set(g,y*T*F);const st=[F,F,F,F,F,F];U.set(st,x*T*F)}const V=new Fn;V.setAttribute("position",new gi(C,w)),V.setAttribute("uv",new gi(L,y)),V.setAttribute("faceIndex",new gi(U,x)),r.push(new wi(V,null)),l>tr&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function v_(o,e,i){const r=new Gi(o,e,i);return r.texture.mapping=qc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Rs(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function jb(o,e,i){return new ki({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:kb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Zc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function qb(o,e,i){const r=new Float32Array(Cr),l=new Q(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function x_(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function S_(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ga,depthTest:!1,depthWrite:!1})}function Zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class _v extends Gi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new fv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new qo(5,5,5),c=new ki({name:"CubemapFromEquirect",uniforms:Os(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:jn,blending:ga});c.uniforms.tEquirect.value=i;const d=new wi(l,c),p=i.minFilter;return i.minFilter===wr&&(i.minFilter=wn),new tM(1,10,this).update(e,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(c)}}function Yb(o){let e=new WeakMap,i=new WeakMap,r=null;function l(g,M=!1){return g==null?null:M?d(g):c(g)}function c(g){if(g&&g.isTexture){const M=g.mapping;if(M===od||M===ld)if(e.has(g)){const T=e.get(g).texture;return p(T,g.mapping)}else{const T=g.image;if(T&&T.height>0){const w=new _v(T.height);return w.fromEquirectangularTexture(o,g),e.set(g,w),g.addEventListener("dispose",h),p(w.texture,g.mapping)}else return null}}return g}function d(g){if(g&&g.isTexture){const M=g.mapping,T=M===od||M===ld,w=M===Ur||M===Us;if(T||w){let y=i.get(g);const x=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==x)return r===null&&(r=new __(o)),y=T?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),y.texture;if(y!==void 0)return y.texture;{const C=g.image;return T&&C&&C.height>0||w&&C&&m(C)?(r===null&&(r=new __(o)),y=T?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),g.addEventListener("dispose",v),y.texture):null}}}return g}function p(g,M){return M===od?g.mapping=Ur:M===ld&&(g.mapping=Us),g}function m(g){let M=0;const T=6;for(let w=0;w<T;w++)g[w]!==void 0&&M++;return M===T}function h(g){const M=g.target;M.removeEventListener("dispose",h);const T=e.get(M);T!==void 0&&(e.delete(M),T.dispose())}function v(g){const M=g.target;M.removeEventListener("dispose",v);const T=i.get(M);T!==void 0&&(i.delete(M),T.dispose())}function S(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:S}}function Zb(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=o.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&kc("WebGLRenderer: "+r+" extension not supported."),l}}}function Kb(o,e,i,r){const l={},c=new WeakMap;function d(S){const g=S.target;g.index!==null&&e.remove(g.index);for(const T in g.attributes)e.remove(g.attributes[T]);g.removeEventListener("dispose",d),delete l[g.id];const M=c.get(g);M&&(e.remove(M),c.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(S,g){return l[g.id]===!0||(g.addEventListener("dispose",d),l[g.id]=!0,i.memory.geometries++),g}function m(S){const g=S.attributes;for(const M in g)e.update(g[M],o.ARRAY_BUFFER)}function h(S){const g=[],M=S.index,T=S.attributes.position;let w=0;if(T===void 0)return;if(M!==null){const C=M.array;w=M.version;for(let L=0,U=C.length;L<U;L+=3){const V=C[L+0],F=C[L+1],N=C[L+2];g.push(V,F,F,N,N,V)}}else{const C=T.array;w=T.version;for(let L=0,U=C.length/3-1;L<U;L+=3){const V=L+0,F=L+1,N=L+2;g.push(V,F,F,N,N,V)}}const y=new(T.count>=65535?ov:sv)(g,1);y.version=w;const x=c.get(S);x&&e.remove(x),c.set(S,y)}function v(S){const g=c.get(S);if(g){const M=S.index;M!==null&&g.version<M.version&&h(S)}else h(S);return c.get(S)}return{get:p,update:m,getWireframeAttribute:v}}function Qb(o,e,i){let r;function l(g){r=g}let c,d;function p(g){c=g.type,d=g.bytesPerElement}function m(g,M){o.drawElements(r,M,c,g*d),i.update(M,r,1)}function h(g,M,T){T!==0&&(o.drawElementsInstanced(r,M,c,g*d,T),i.update(M,r,T))}function v(g,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,g,0,T);let y=0;for(let x=0;x<T;x++)y+=M[x];i.update(y,r,1)}function S(g,M,T,w){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<g.length;x++)h(g[x]/d,M[x],w[x]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,c,g,0,w,0,T);let x=0;for(let C=0;C<T;C++)x+=M[C]*w[C];i.update(x,r,1)}}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=v,this.renderMultiDrawInstances=S}function Jb(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,p){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=p*(c/3);break;case o.LINES:i.lines+=p*(c/2);break;case o.LINE_STRIP:i.lines+=p*(c-1);break;case o.LINE_LOOP:i.lines+=p*c;break;case o.POINTS:i.points+=p*c;break;default:Ce("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function $b(o,e,i){const r=new WeakMap,l=new nn;function c(d,p,m){const h=d.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,S=v!==void 0?v.length:0;let g=r.get(p);if(g===void 0||g.count!==S){let st=function(){b.dispose(),r.delete(p),p.removeEventListener("dispose",st)};var M=st;g!==void 0&&g.texture.dispose();const T=p.morphAttributes.position!==void 0,w=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,x=p.morphAttributes.position||[],C=p.morphAttributes.normal||[],L=p.morphAttributes.color||[];let U=0;T===!0&&(U=1),w===!0&&(U=2),y===!0&&(U=3);let V=p.attributes.position.count*U,F=1;V>e.maxTextureSize&&(F=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const N=new Float32Array(V*F*4*S),b=new iv(N,V,F,S);b.type=Fi,b.needsUpdate=!0;const D=U*4;for(let G=0;G<S;G++){const K=x[G],rt=C[G],ut=L[G],et=V*F*4*G;for(let z=0;z<K.count;z++){const I=z*D;T===!0&&(l.fromBufferAttribute(K,z),N[et+I+0]=l.x,N[et+I+1]=l.y,N[et+I+2]=l.z,N[et+I+3]=0),w===!0&&(l.fromBufferAttribute(rt,z),N[et+I+4]=l.x,N[et+I+5]=l.y,N[et+I+6]=l.z,N[et+I+7]=0),y===!0&&(l.fromBufferAttribute(ut,z),N[et+I+8]=l.x,N[et+I+9]=l.y,N[et+I+10]=l.z,N[et+I+11]=ut.itemSize===4?l.w:1)}}g={count:S,texture:b,size:new Ue(V,F)},r.set(p,g),p.addEventListener("dispose",st)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let y=0;y<h.length;y++)T+=h[y];const w=p.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",w),m.getUniforms().setValue(o,"morphTargetInfluences",h)}m.getUniforms().setValue(o,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:c}}function t1(o,e,i,r,l){let c=new WeakMap;function d(h){const v=l.render.frame,S=h.geometry,g=e.get(h,S);if(c.get(g)!==v&&(e.update(g),c.set(g,v)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),c.get(h)!==v&&(i.update(h.instanceMatrix,o.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,o.ARRAY_BUFFER),c.set(h,v))),h.isSkinnedMesh){const M=h.skeleton;c.get(M)!==v&&(M.update(),c.set(M,v))}return g}function p(){c=new WeakMap}function m(h){const v=h.target;v.removeEventListener("dispose",m),r.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:d,dispose:p}}const e1={[G_]:"LINEAR_TONE_MAPPING",[V_]:"REINHARD_TONE_MAPPING",[k_]:"CINEON_TONE_MAPPING",[X_]:"ACES_FILMIC_TONE_MAPPING",[j_]:"AGX_TONE_MAPPING",[q_]:"NEUTRAL_TONE_MAPPING",[W_]:"CUSTOM_TONE_MAPPING"};function n1(o,e,i,r,l){const c=new Gi(e,i,{type:o,depthBuffer:r,stencilBuffer:l}),d=new Gi(e,i,{type:va,depthBuffer:!1,stencilBuffer:!1}),p=new Fn;p.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Tn([0,2,0,0,2,0],2));const m=new Qy({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new wi(p,m),v=new mv(-1,1,1,-1,0,1);let S=null,g=null,M=!1,T,w=null,y=[],x=!1;this.setSize=function(C,L){c.setSize(C,L),d.setSize(C,L);for(let U=0;U<y.length;U++){const V=y[U];V.setSize&&V.setSize(C,L)}},this.setEffects=function(C){y=C,x=y.length>0&&y[0].isRenderPass===!0;const L=c.width,U=c.height;for(let V=0;V<y.length;V++){const F=y[V];F.setSize&&F.setSize(L,U)}},this.begin=function(C,L){if(M||C.toneMapping===Hi&&y.length===0)return!1;if(w=L,L!==null){const U=L.width,V=L.height;(c.width!==U||c.height!==V)&&this.setSize(U,V)}return x===!1&&C.setRenderTarget(c),T=C.toneMapping,C.toneMapping=Hi,!0},this.hasRenderPass=function(){return x},this.end=function(C,L){C.toneMapping=T,M=!0;let U=c,V=d;for(let F=0;F<y.length;F++){const N=y[F];if(N.enabled!==!1&&(N.render(C,V,U,L),N.needsSwap!==!1)){const b=U;U=V,V=b}}if(S!==C.outputColorSpace||g!==C.toneMapping){S=C.outputColorSpace,g=C.toneMapping,m.defines={},be.getTransfer(S)===Fe&&(m.defines.SRGB_TRANSFER="");const F=e1[g];F&&(m.defines[F]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=U.texture,C.setRenderTarget(w),C.render(h,v),w=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.dispose(),d.dispose(),p.dispose(),m.dispose()}}const vv=new zn,Lh=new ko(1,1),xv=new iv,Sv=new Ty,yv=new fv,y_=[],M_=[],E_=new Float32Array(16),b_=new Float32Array(9),T_=new Float32Array(4);function Fs(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=y_[l];if(c===void 0&&(c=new Float32Array(l),y_[l]=c),e!==0){r.toArray(c,0);for(let d=1,p=0;d!==e;++d)p+=i,o[d].toArray(c,p)}return c}function mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function gn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Kc(o,e){let i=M_[e];i===void 0&&(i=new Int32Array(e),M_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function i1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function a1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2fv(this.addr,e),gn(i,e)}}function r1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(mn(i,e))return;o.uniform3fv(this.addr,e),gn(i,e)}}function s1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4fv(this.addr,e),gn(i,e)}}function o1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;T_.set(r),o.uniformMatrix2fv(this.addr,!1,T_),gn(i,r)}}function l1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;b_.set(r),o.uniformMatrix3fv(this.addr,!1,b_),gn(i,r)}}function c1(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;E_.set(r),o.uniformMatrix4fv(this.addr,!1,E_),gn(i,r)}}function u1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function f1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2iv(this.addr,e),gn(i,e)}}function d1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3iv(this.addr,e),gn(i,e)}}function h1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4iv(this.addr,e),gn(i,e)}}function p1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function m1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2uiv(this.addr,e),gn(i,e)}}function g1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3uiv(this.addr,e),gn(i,e)}}function _1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4uiv(this.addr,e),gn(i,e)}}function v1(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Lh.compareFunction=i.isReversedDepthBuffer()?kh:Vh,c=Lh):c=vv,i.setTexture2D(e||c,l)}function x1(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Sv,l)}function S1(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||yv,l)}function y1(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||xv,l)}function M1(o){switch(o){case 5126:return i1;case 35664:return a1;case 35665:return r1;case 35666:return s1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return h1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return y1}}function E1(o,e){o.uniform1fv(this.addr,e)}function b1(o,e){const i=Fs(e,this.size,2);o.uniform2fv(this.addr,i)}function T1(o,e){const i=Fs(e,this.size,3);o.uniform3fv(this.addr,i)}function A1(o,e){const i=Fs(e,this.size,4);o.uniform4fv(this.addr,i)}function R1(o,e){const i=Fs(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function C1(o,e){const i=Fs(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function w1(o,e){const i=Fs(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function D1(o,e){o.uniform1iv(this.addr,e)}function U1(o,e){o.uniform2iv(this.addr,e)}function L1(o,e){o.uniform3iv(this.addr,e)}function N1(o,e){o.uniform4iv(this.addr,e)}function O1(o,e){o.uniform1uiv(this.addr,e)}function P1(o,e){o.uniform2uiv(this.addr,e)}function z1(o,e){o.uniform3uiv(this.addr,e)}function B1(o,e){o.uniform4uiv(this.addr,e)}function F1(o,e,i){const r=this.cache,l=e.length,c=Kc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));let d;this.type===o.SAMPLER_2D_SHADOW?d=Lh:d=vv;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||d,c[p])}function I1(o,e,i){const r=this.cache,l=e.length,c=Kc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Sv,c[d])}function H1(o,e,i){const r=this.cache,l=e.length,c=Kc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||yv,c[d])}function G1(o,e,i){const r=this.cache,l=e.length,c=Kc(i,l);mn(r,c)||(o.uniform1iv(this.addr,c),gn(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||xv,c[d])}function V1(o){switch(o){case 5126:return E1;case 35664:return b1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return w1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return L1;case 35669:case 35673:return N1;case 5125:return O1;case 36294:return P1;case 36295:return z1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return G1}}class k1{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=M1(i.type)}}class X1{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=V1(i.type)}}class W1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const p=l[c];p.setValue(e,i[p.id],r)}}}const Id=/(\w+)(\])?(\[|\.)?/g;function A_(o,e){o.seq.push(e),o.map[e.id]=e}function j1(o,e,i){const r=o.name,l=r.length;for(Id.lastIndex=0;;){const c=Id.exec(r),d=Id.lastIndex;let p=c[1];const m=c[2]==="]",h=c[3];if(m&&(p=p|0),h===void 0||h==="["&&d+2===l){A_(i,h===void 0?new k1(p,o,e):new X1(p,o,e));break}else{let S=i.map[p];S===void 0&&(S=new W1(p),A_(i,S)),i=S}}}class Ic{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const p=e.getActiveUniform(i,d),m=e.getUniformLocation(i,p.name);j1(p,m,this)}const l=[],c=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,d=i.length;c!==d;++c){const p=i[c],m=r[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function R_(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const q1=37297;let Y1=0;function Z1(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let d=l;d<c;d++){const p=d+1;r.push(`${p===e?">":" "} ${p}: ${i[d]}`)}return r.join(`
`)}const C_=new de;function K1(o){be._getMatrix(C_,be.workingColorSpace,o);const e=`mat3( ${C_.elements.map(i=>i.toFixed(4))} )`;switch(be.getTransfer(o)){case Hc:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function w_(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const p=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+Z1(o.getShaderSource(e),p)}else return c}function Q1(o,e){const i=K1(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const J1={[G_]:"Linear",[V_]:"Reinhard",[k_]:"Cineon",[X_]:"ACESFilmic",[j_]:"AgX",[q_]:"Neutral",[W_]:"Custom"};function $1(o,e){const i=J1[e];return i===void 0?(ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Nc=new Q;function tT(){be.getLuminanceCoefficients(Nc);const o=Nc.x.toFixed(4),e=Nc.y.toFixed(4),i=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function nT(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function iT(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),d=c.name;let p=1;c.type===o.FLOAT_MAT2&&(p=2),c.type===o.FLOAT_MAT3&&(p=3),c.type===o.FLOAT_MAT4&&(p=4),i[d]={type:c.type,location:o.getAttribLocation(e,d),locationSize:p}}return i}function Ho(o){return o!==""}function D_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function U_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const aT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(o){return o.replace(aT,sT)}const rT=new Map;function sT(o,e){let i=he[e];if(i===void 0){const r=rT.get(e);if(r!==void 0)i=he[r],ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Nh(i)}const oT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L_(o){return o.replace(oT,lT)}function lT(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function N_(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const cT={[Oc]:"SHADOWMAP_TYPE_PCF",[Io]:"SHADOWMAP_TYPE_VSM"};function uT(o){return cT[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const fT={[Ur]:"ENVMAP_TYPE_CUBE",[Us]:"ENVMAP_TYPE_CUBE",[qc]:"ENVMAP_TYPE_CUBE_UV"};function dT(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":fT[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const hT={[Us]:"ENVMAP_MODE_REFRACTION"};function pT(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":hT[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const mT={[H_]:"ENVMAP_BLENDING_MULTIPLY",[iy]:"ENVMAP_BLENDING_MIX",[ay]:"ENVMAP_BLENDING_ADD"};function gT(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":mT[o.combine]||"ENVMAP_BLENDING_NONE"}function _T(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function vT(o,e,i,r){const l=o.getContext(),c=i.defines;let d=i.vertexShader,p=i.fragmentShader;const m=uT(i),h=dT(i),v=pT(i),S=gT(i),g=_T(i),M=eT(i),T=nT(c),w=l.createProgram();let y,x,C=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ho).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ho).join(`
`),x.length>0&&(x+=`
`)):(y=[N_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),x=[N_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+v:"",i.envMap?"#define "+S:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Hi?"#define TONE_MAPPING":"",i.toneMapping!==Hi?he.tonemapping_pars_fragment:"",i.toneMapping!==Hi?$1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Q1("linearToOutputTexel",i.outputColorSpace),tT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ho).join(`
`)),d=Nh(d),d=D_(d,i),d=U_(d,i),p=Nh(p),p=D_(p,i),p=U_(p,i),d=L_(d),p=L_(p),i.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",i.glslVersion===k0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===k0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=C+y+d,U=C+x+p,V=R_(l,l.VERTEX_SHADER,L),F=R_(l,l.FRAGMENT_SHADER,U);l.attachShader(w,V),l.attachShader(w,F),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function N(G){if(o.debug.checkShaderErrors){const K=l.getProgramInfoLog(w)||"",rt=l.getShaderInfoLog(V)||"",ut=l.getShaderInfoLog(F)||"",et=K.trim(),z=rt.trim(),I=ut.trim();let ct=!0,pt=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,w,V,F);else{const bt=w_(l,V,"vertex"),B=w_(l,F,"fragment");Ce("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+et+`
`+bt+`
`+B)}else et!==""?ie("WebGLProgram: Program Info Log:",et):(z===""||I==="")&&(pt=!1);pt&&(G.diagnostics={runnable:ct,programLog:et,vertexShader:{log:z,prefix:y},fragmentShader:{log:I,prefix:x}})}l.deleteShader(V),l.deleteShader(F),b=new Ic(l,w),D=iT(l,w)}let b;this.getUniforms=function(){return b===void 0&&N(this),b};let D;this.getAttributes=function(){return D===void 0&&N(this),D};let st=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return st===!1&&(st=l.getProgramParameter(w,q1)),st},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=V,this.fragmentShader=F,this}let xT=0;class ST{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new yT(e),i.set(e,r)),r}}class yT{constructor(e){this.id=xT++,this.code=e,this.usedTimes=0}}function MT(o,e,i,r,l,c){const d=new av,p=new ST,m=new Set,h=[],v=new Map,S=r.logarithmicDepthBuffer;let g=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return m.add(b),b===0?"uv":`uv${b}`}function w(b,D,st,G,K){const rt=G.fog,ut=K.geometry,et=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,I=e.get(b.envMap||et,z),ct=I&&I.mapping===qc?I.image.height:null,pt=M[b.type];b.precision!==null&&(g=r.getMaxPrecision(b.precision),g!==b.precision&&ie("WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const bt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,B=bt!==void 0?bt.length:0;let Y=0;ut.morphAttributes.position!==void 0&&(Y=1),ut.morphAttributes.normal!==void 0&&(Y=2),ut.morphAttributes.color!==void 0&&(Y=3);let vt,Rt,Bt,it;if(pt){const Ee=Bi[pt];vt=Ee.vertexShader,Rt=Ee.fragmentShader}else vt=b.vertexShader,Rt=b.fragmentShader,p.update(b),Bt=p.getVertexShaderID(b),it=p.getFragmentShaderID(b);const xt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),kt=K.isInstancedMesh===!0,Kt=K.isBatchedMesh===!0,$t=!!b.map,Ke=!!b.matcap,_e=!!I,pe=!!b.aoMap,we=!!b.lightMap,oe=!!b.bumpMap,Ze=!!b.normalMap,k=!!b.displacementMap,We=!!b.emissiveMap,Me=!!b.metalnessMap,Le=!!b.roughnessMap,jt=b.anisotropy>0,P=b.clearcoat>0,E=b.dispersion>0,q=b.iridescence>0,mt=b.sheen>0,St=b.transmission>0,dt=jt&&!!b.anisotropyMap,Xt=P&&!!b.clearcoatMap,wt=P&&!!b.clearcoatNormalMap,Zt=P&&!!b.clearcoatRoughnessMap,te=q&&!!b.iridescenceMap,Et=q&&!!b.iridescenceThicknessMap,yt=mt&&!!b.sheenColorMap,Ot=mt&&!!b.sheenRoughnessMap,Nt=!!b.specularMap,Pt=!!b.specularColorMap,ce=!!b.specularIntensityMap,j=St&&!!b.transmissionMap,Ct=St&&!!b.thicknessMap,At=!!b.gradientMap,zt=!!b.alphaMap,Mt=b.alphaTest>0,ft=!!b.alphaHash,It=!!b.extensions;let ne=Hi;b.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ne=o.toneMapping);const Pe={shaderID:pt,shaderType:b.type,shaderName:b.name,vertexShader:vt,fragmentShader:Rt,defines:b.defines,customVertexShaderID:Bt,customFragmentShaderID:it,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Kt,batchingColor:Kt&&K._colorsTexture!==null,instancing:kt,instancingColor:kt&&K.instanceColor!==null,instancingMorph:kt&&K.morphTexture!==null,outputColorSpace:xt===null?o.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ns,alphaToCoverage:!!b.alphaToCoverage,map:$t,matcap:Ke,envMap:_e,envMapMode:_e&&I.mapping,envMapCubeUVHeight:ct,aoMap:pe,lightMap:we,bumpMap:oe,normalMap:Ze,displacementMap:k,emissiveMap:We,normalMapObjectSpace:Ze&&b.normalMapType===ly,normalMapTangentSpace:Ze&&b.normalMapType===oy,metalnessMap:Me,roughnessMap:Le,anisotropy:jt,anisotropyMap:dt,clearcoat:P,clearcoatMap:Xt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Zt,dispersion:E,iridescence:q,iridescenceMap:te,iridescenceThicknessMap:Et,sheen:mt,sheenColorMap:yt,sheenRoughnessMap:Ot,specularMap:Nt,specularColorMap:Pt,specularIntensityMap:ce,transmission:St,transmissionMap:j,thicknessMap:Ct,gradientMap:At,opaque:b.transparent===!1&&b.blending===Cs&&b.alphaToCoverage===!1,alphaMap:zt,alphaTest:Mt,alphaHash:ft,combine:b.combine,mapUv:$t&&T(b.map.channel),aoMapUv:pe&&T(b.aoMap.channel),lightMapUv:we&&T(b.lightMap.channel),bumpMapUv:oe&&T(b.bumpMap.channel),normalMapUv:Ze&&T(b.normalMap.channel),displacementMapUv:k&&T(b.displacementMap.channel),emissiveMapUv:We&&T(b.emissiveMap.channel),metalnessMapUv:Me&&T(b.metalnessMap.channel),roughnessMapUv:Le&&T(b.roughnessMap.channel),anisotropyMapUv:dt&&T(b.anisotropyMap.channel),clearcoatMapUv:Xt&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:wt&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&T(b.sheenRoughnessMap.channel),specularMapUv:Nt&&T(b.specularMap.channel),specularColorMapUv:Pt&&T(b.specularColorMap.channel),specularIntensityMapUv:ce&&T(b.specularIntensityMap.channel),transmissionMapUv:j&&T(b.transmissionMap.channel),thicknessMapUv:Ct&&T(b.thicknessMap.channel),alphaMapUv:zt&&T(b.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Ze||jt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ut.attributes.uv&&($t||zt),fog:!!rt,useFog:b.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||ut.attributes.normal===void 0&&Ze===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:Tt,skinning:K.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Y,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&st.length>0,shadowMapType:o.shadowMap.type,toneMapping:ne,decodeVideoTexture:$t&&b.map.isVideoTexture===!0&&be.getTransfer(b.map.colorSpace)===Fe,decodeVideoTextureEmissive:We&&b.emissiveMap.isVideoTexture===!0&&be.getTransfer(b.emissiveMap.colorSpace)===Fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pa,flipSided:b.side===jn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||Kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=m.has(1),Pe.vertexUv2s=m.has(2),Pe.vertexUv3s=m.has(3),m.clear(),Pe}function y(b){const D=[];if(b.shaderID?D.push(b.shaderID):(D.push(b.customVertexShaderID),D.push(b.customFragmentShaderID)),b.defines!==void 0)for(const st in b.defines)D.push(st),D.push(b.defines[st]);return b.isRawShaderMaterial===!1&&(x(D,b),C(D,b),D.push(o.outputColorSpace)),D.push(b.customProgramCacheKey),D.join()}function x(b,D){b.push(D.precision),b.push(D.outputColorSpace),b.push(D.envMapMode),b.push(D.envMapCubeUVHeight),b.push(D.mapUv),b.push(D.alphaMapUv),b.push(D.lightMapUv),b.push(D.aoMapUv),b.push(D.bumpMapUv),b.push(D.normalMapUv),b.push(D.displacementMapUv),b.push(D.emissiveMapUv),b.push(D.metalnessMapUv),b.push(D.roughnessMapUv),b.push(D.anisotropyMapUv),b.push(D.clearcoatMapUv),b.push(D.clearcoatNormalMapUv),b.push(D.clearcoatRoughnessMapUv),b.push(D.iridescenceMapUv),b.push(D.iridescenceThicknessMapUv),b.push(D.sheenColorMapUv),b.push(D.sheenRoughnessMapUv),b.push(D.specularMapUv),b.push(D.specularColorMapUv),b.push(D.specularIntensityMapUv),b.push(D.transmissionMapUv),b.push(D.thicknessMapUv),b.push(D.combine),b.push(D.fogExp2),b.push(D.sizeAttenuation),b.push(D.morphTargetsCount),b.push(D.morphAttributeCount),b.push(D.numDirLights),b.push(D.numPointLights),b.push(D.numSpotLights),b.push(D.numSpotLightMaps),b.push(D.numHemiLights),b.push(D.numRectAreaLights),b.push(D.numDirLightShadows),b.push(D.numPointLightShadows),b.push(D.numSpotLightShadows),b.push(D.numSpotLightShadowsWithMaps),b.push(D.numLightProbes),b.push(D.shadowMapType),b.push(D.toneMapping),b.push(D.numClippingPlanes),b.push(D.numClipIntersection),b.push(D.depthPacking)}function C(b,D){d.disableAll(),D.instancing&&d.enable(0),D.instancingColor&&d.enable(1),D.instancingMorph&&d.enable(2),D.matcap&&d.enable(3),D.envMap&&d.enable(4),D.normalMapObjectSpace&&d.enable(5),D.normalMapTangentSpace&&d.enable(6),D.clearcoat&&d.enable(7),D.iridescence&&d.enable(8),D.alphaTest&&d.enable(9),D.vertexColors&&d.enable(10),D.vertexAlphas&&d.enable(11),D.vertexUv1s&&d.enable(12),D.vertexUv2s&&d.enable(13),D.vertexUv3s&&d.enable(14),D.vertexTangents&&d.enable(15),D.anisotropy&&d.enable(16),D.alphaHash&&d.enable(17),D.batching&&d.enable(18),D.dispersion&&d.enable(19),D.batchingColor&&d.enable(20),D.gradientMap&&d.enable(21),b.push(d.mask),d.disableAll(),D.fog&&d.enable(0),D.useFog&&d.enable(1),D.flatShading&&d.enable(2),D.logarithmicDepthBuffer&&d.enable(3),D.reversedDepthBuffer&&d.enable(4),D.skinning&&d.enable(5),D.morphTargets&&d.enable(6),D.morphNormals&&d.enable(7),D.morphColors&&d.enable(8),D.premultipliedAlpha&&d.enable(9),D.shadowMapEnabled&&d.enable(10),D.doubleSided&&d.enable(11),D.flipSided&&d.enable(12),D.useDepthPacking&&d.enable(13),D.dithering&&d.enable(14),D.transmission&&d.enable(15),D.sheen&&d.enable(16),D.opaque&&d.enable(17),D.pointsUvs&&d.enable(18),D.decodeVideoTexture&&d.enable(19),D.decodeVideoTextureEmissive&&d.enable(20),D.alphaToCoverage&&d.enable(21),b.push(d.mask)}function L(b){const D=M[b.type];let st;if(D){const G=Bi[D];st=Yy.clone(G.uniforms)}else st=b.uniforms;return st}function U(b,D){let st=v.get(D);return st!==void 0?++st.usedTimes:(st=new vT(o,D,b,l),h.push(st),v.set(D,st)),st}function V(b){if(--b.usedTimes===0){const D=h.indexOf(b);h[D]=h[h.length-1],h.pop(),v.delete(b.cacheKey),b.destroy()}}function F(b){p.remove(b)}function N(){p.dispose()}return{getParameters:w,getProgramCacheKey:y,getUniforms:L,acquireProgram:U,releaseProgram:V,releaseShaderCache:F,programs:h,dispose:N}}function ET(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let p=o.get(d);return p===void 0&&(p={},o.set(d,p)),p}function r(d){o.delete(d)}function l(d,p,m){o.get(d)[p]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function bT(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function O_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function P_(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function d(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function p(g,M,T,w,y,x){let C=o[e];return C===void 0?(C={id:g.id,object:g,geometry:M,material:T,materialVariant:d(g),groupOrder:w,renderOrder:g.renderOrder,z:y,group:x},o[e]=C):(C.id=g.id,C.object=g,C.geometry=M,C.material=T,C.materialVariant=d(g),C.groupOrder=w,C.renderOrder=g.renderOrder,C.z=y,C.group=x),e++,C}function m(g,M,T,w,y,x){const C=p(g,M,T,w,y,x);T.transmission>0?r.push(C):T.transparent===!0?l.push(C):i.push(C)}function h(g,M,T,w,y,x){const C=p(g,M,T,w,y,x);T.transmission>0?r.unshift(C):T.transparent===!0?l.unshift(C):i.unshift(C)}function v(g,M){i.length>1&&i.sort(g||bT),r.length>1&&r.sort(M||O_),l.length>1&&l.sort(M||O_)}function S(){for(let g=e,M=o.length;g<M;g++){const T=o[g];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:m,unshift:h,finish:S,sort:v}}function TT(){let o=new WeakMap;function e(r,l){const c=o.get(r);let d;return c===void 0?(d=new P_,o.set(r,[d])):l>=c.length?(d=new P_,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function AT(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Q,color:new Oe};break;case"SpotLight":i={position:new Q,direction:new Q,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Q,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Q,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":i={color:new Oe,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return o[e.id]=i,i}}}function RT(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let CT=0;function wT(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function DT(o){const e=new AT,i=RT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new Q);const l=new Q,c=new $e,d=new $e;function p(h){let v=0,S=0,g=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,T=0,w=0,y=0,x=0,C=0,L=0,U=0,V=0,F=0,N=0;h.sort(wT);for(let D=0,st=h.length;D<st;D++){const G=h[D],K=G.color,rt=G.intensity,ut=G.distance;let et=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Ls?et=G.shadow.map.texture:et=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)v+=K.r*rt,S+=K.g*rt,g+=K.b*rt;else if(G.isLightProbe){for(let z=0;z<9;z++)r.probe[z].addScaledVector(G.sh.coefficients[z],rt);N++}else if(G.isDirectionalLight){const z=e.get(G);if(z.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const I=G.shadow,ct=i.get(G);ct.shadowIntensity=I.intensity,ct.shadowBias=I.bias,ct.shadowNormalBias=I.normalBias,ct.shadowRadius=I.radius,ct.shadowMapSize=I.mapSize,r.directionalShadow[M]=ct,r.directionalShadowMap[M]=et,r.directionalShadowMatrix[M]=G.shadow.matrix,C++}r.directional[M]=z,M++}else if(G.isSpotLight){const z=e.get(G);z.position.setFromMatrixPosition(G.matrixWorld),z.color.copy(K).multiplyScalar(rt),z.distance=ut,z.coneCos=Math.cos(G.angle),z.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),z.decay=G.decay,r.spot[w]=z;const I=G.shadow;if(G.map&&(r.spotLightMap[V]=G.map,V++,I.updateMatrices(G),G.castShadow&&F++),r.spotLightMatrix[w]=I.matrix,G.castShadow){const ct=i.get(G);ct.shadowIntensity=I.intensity,ct.shadowBias=I.bias,ct.shadowNormalBias=I.normalBias,ct.shadowRadius=I.radius,ct.shadowMapSize=I.mapSize,r.spotShadow[w]=ct,r.spotShadowMap[w]=et,U++}w++}else if(G.isRectAreaLight){const z=e.get(G);z.color.copy(K).multiplyScalar(rt),z.halfWidth.set(G.width*.5,0,0),z.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=z,y++}else if(G.isPointLight){const z=e.get(G);if(z.color.copy(G.color).multiplyScalar(G.intensity),z.distance=G.distance,z.decay=G.decay,G.castShadow){const I=G.shadow,ct=i.get(G);ct.shadowIntensity=I.intensity,ct.shadowBias=I.bias,ct.shadowNormalBias=I.normalBias,ct.shadowRadius=I.radius,ct.shadowMapSize=I.mapSize,ct.shadowCameraNear=I.camera.near,ct.shadowCameraFar=I.camera.far,r.pointShadow[T]=ct,r.pointShadowMap[T]=et,r.pointShadowMatrix[T]=G.shadow.matrix,L++}r.point[T]=z,T++}else if(G.isHemisphereLight){const z=e.get(G);z.skyColor.copy(G.color).multiplyScalar(rt),z.groundColor.copy(G.groundColor).multiplyScalar(rt),r.hemi[x]=z,x++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=S,r.ambient[2]=g;const b=r.hash;(b.directionalLength!==M||b.pointLength!==T||b.spotLength!==w||b.rectAreaLength!==y||b.hemiLength!==x||b.numDirectionalShadows!==C||b.numPointShadows!==L||b.numSpotShadows!==U||b.numSpotMaps!==V||b.numLightProbes!==N)&&(r.directional.length=M,r.spot.length=w,r.rectArea.length=y,r.point.length=T,r.hemi.length=x,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=U+V-F,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=N,b.directionalLength=M,b.pointLength=T,b.spotLength=w,b.rectAreaLength=y,b.hemiLength=x,b.numDirectionalShadows=C,b.numPointShadows=L,b.numSpotShadows=U,b.numSpotMaps=V,b.numLightProbes=N,r.version=CT++)}function m(h,v){let S=0,g=0,M=0,T=0,w=0;const y=v.matrixWorldInverse;for(let x=0,C=h.length;x<C;x++){const L=h[x];if(L.isDirectionalLight){const U=r.directional[S];U.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(y),S++}else if(L.isSpotLight){const U=r.spot[M];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const U=r.rectArea[T];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),d.identity(),c.copy(L.matrixWorld),c.premultiply(y),d.extractRotation(c),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),T++}else if(L.isPointLight){const U=r.point[g];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(y),g++}else if(L.isHemisphereLight){const U=r.hemi[w];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(y),w++}}}return{setup:p,setupView:m,state:r}}function z_(o){const e=new DT(o),i=[],r=[];function l(v){h.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function d(v){r.push(v)}function p(){e.setup(i)}function m(v){e.setupView(i,v)}const h={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:h,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function UT(o){let e=new WeakMap;function i(l,c=0){const d=e.get(l);let p;return d===void 0?(p=new z_(o),e.set(l,[p])):c>=d.length?(p=new z_(o),d.push(p)):p=d[c],p}function r(){e=new WeakMap}return{get:i,dispose:r}}const LT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,OT=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],PT=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],B_=new $e,Fo=new Q,Hd=new Q;function zT(o,e,i){let r=new lv;const l=new Ue,c=new Ue,d=new nn,p=new Jy,m=new $y,h={},v=i.maxTextureSize,S={[er]:jn,[jn]:er,[pa]:pa},g=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:LT,fragmentShader:NT}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const T=new Fn;T.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new wi(T,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let x=this.type;this.render=function(F,N,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;this.type===FS&&(ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Oc);const D=o.getRenderTarget(),st=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),K=o.state;K.setBlending(ga),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const rt=x!==this.type;rt&&N.traverse(function(ut){ut.material&&(Array.isArray(ut.material)?ut.material.forEach(et=>et.needsUpdate=!0):ut.material.needsUpdate=!0)});for(let ut=0,et=F.length;ut<et;ut++){const z=F[ut],I=z.shadow;if(I===void 0){ie("WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;l.copy(I.mapSize);const ct=I.getFrameExtents();l.multiply(ct),c.copy(I.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ct.x),l.x=c.x*ct.x,I.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ct.y),l.y=c.y*ct.y,I.mapSize.y=c.y));const pt=o.state.buffers.depth.getReversed();if(I.camera._reversedDepth=pt,I.map===null||rt===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Io){if(z.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Gi(l.x,l.y,{format:Ls,type:va,minFilter:wn,magFilter:wn,generateMipmaps:!1}),I.map.texture.name=z.name+".shadowMap",I.map.depthTexture=new ko(l.x,l.y,Fi),I.map.depthTexture.name=z.name+".shadowMapDepth",I.map.depthTexture.format=xa,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=bn,I.map.depthTexture.magFilter=bn}else z.isPointLight?(I.map=new _v(l.x),I.map.depthTexture=new jy(l.x,Vi)):(I.map=new Gi(l.x,l.y),I.map.depthTexture=new ko(l.x,l.y,Vi)),I.map.depthTexture.name=z.name+".shadowMap",I.map.depthTexture.format=xa,this.type===Oc?(I.map.depthTexture.compareFunction=pt?kh:Vh,I.map.depthTexture.minFilter=wn,I.map.depthTexture.magFilter=wn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=bn,I.map.depthTexture.magFilter=bn);I.camera.updateProjectionMatrix()}const bt=I.map.isWebGLCubeRenderTarget?6:1;for(let B=0;B<bt;B++){if(I.map.isWebGLCubeRenderTarget)o.setRenderTarget(I.map,B),o.clear();else{B===0&&(o.setRenderTarget(I.map),o.clear());const Y=I.getViewport(B);d.set(c.x*Y.x,c.y*Y.y,c.x*Y.z,c.y*Y.w),K.viewport(d)}if(z.isPointLight){const Y=I.camera,vt=I.matrix,Rt=z.distance||Y.far;Rt!==Y.far&&(Y.far=Rt,Y.updateProjectionMatrix()),Fo.setFromMatrixPosition(z.matrixWorld),Y.position.copy(Fo),Hd.copy(Y.position),Hd.add(OT[B]),Y.up.copy(PT[B]),Y.lookAt(Hd),Y.updateMatrixWorld(),vt.makeTranslation(-Fo.x,-Fo.y,-Fo.z),B_.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),I._frustum.setFromProjectionMatrix(B_,Y.coordinateSystem,Y.reversedDepth)}else I.updateMatrices(z);r=I.getFrustum(),U(N,b,I.camera,z,this.type)}I.isPointLightShadow!==!0&&this.type===Io&&C(I,b),I.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(D,st,G)};function C(F,N){const b=e.update(w);g.defines.VSM_SAMPLES!==F.blurSamples&&(g.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Gi(l.x,l.y,{format:Ls,type:va})),g.uniforms.shadow_pass.value=F.map.depthTexture,g.uniforms.resolution.value=F.mapSize,g.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(N,null,b,g,w,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(N,null,b,M,w,null)}function L(F,N,b,D){let st=null;const G=b.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(G!==void 0)st=G;else if(st=b.isPointLight===!0?m:p,o.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const K=st.uuid,rt=N.uuid;let ut=h[K];ut===void 0&&(ut={},h[K]=ut);let et=ut[rt];et===void 0&&(et=st.clone(),ut[rt]=et,N.addEventListener("dispose",V)),st=et}if(st.visible=N.visible,st.wireframe=N.wireframe,D===Io?st.side=N.shadowSide!==null?N.shadowSide:N.side:st.side=N.shadowSide!==null?N.shadowSide:S[N.side],st.alphaMap=N.alphaMap,st.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,st.map=N.map,st.clipShadows=N.clipShadows,st.clippingPlanes=N.clippingPlanes,st.clipIntersection=N.clipIntersection,st.displacementMap=N.displacementMap,st.displacementScale=N.displacementScale,st.displacementBias=N.displacementBias,st.wireframeLinewidth=N.wireframeLinewidth,st.linewidth=N.linewidth,b.isPointLight===!0&&st.isMeshDistanceMaterial===!0){const K=o.properties.get(st);K.light=b}return st}function U(F,N,b,D,st){if(F.visible===!1)return;if(F.layers.test(N.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&st===Io)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,F.matrixWorld);const rt=e.update(F),ut=F.material;if(Array.isArray(ut)){const et=rt.groups;for(let z=0,I=et.length;z<I;z++){const ct=et[z],pt=ut[ct.materialIndex];if(pt&&pt.visible){const bt=L(F,pt,D,st);F.onBeforeShadow(o,F,N,b,rt,bt,ct),o.renderBufferDirect(b,null,rt,bt,F,ct),F.onAfterShadow(o,F,N,b,rt,bt,ct)}}}else if(ut.visible){const et=L(F,ut,D,st);F.onBeforeShadow(o,F,N,b,rt,et,null),o.renderBufferDirect(b,null,rt,et,F,null),F.onAfterShadow(o,F,N,b,rt,et,null)}}const K=F.children;for(let rt=0,ut=K.length;rt<ut;rt++)U(K[rt],N,b,D,st)}function V(F){F.target.removeEventListener("dispose",V);for(const b in h){const D=h[b],st=F.target.uuid;st in D&&(D[st].dispose(),delete D[st])}}}function BT(o,e){function i(){let j=!1;const Ct=new nn;let At=null;const zt=new nn(0,0,0,0);return{setMask:function(Mt){At!==Mt&&!j&&(o.colorMask(Mt,Mt,Mt,Mt),At=Mt)},setLocked:function(Mt){j=Mt},setClear:function(Mt,ft,It,ne,Pe){Pe===!0&&(Mt*=ne,ft*=ne,It*=ne),Ct.set(Mt,ft,It,ne),zt.equals(Ct)===!1&&(o.clearColor(Mt,ft,It,ne),zt.copy(Ct))},reset:function(){j=!1,At=null,zt.set(-1,0,0,0)}}}function r(){let j=!1,Ct=!1,At=null,zt=null,Mt=null;return{setReversed:function(ft){if(Ct!==ft){const It=e.get("EXT_clip_control");ft?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),Ct=ft;const ne=Mt;Mt=null,this.setClear(ne)}},getReversed:function(){return Ct},setTest:function(ft){ft?xt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(ft){At!==ft&&!j&&(o.depthMask(ft),At=ft)},setFunc:function(ft){if(Ct&&(ft=vy[ft]),zt!==ft){switch(ft){case kd:o.depthFunc(o.NEVER);break;case Xd:o.depthFunc(o.ALWAYS);break;case Wd:o.depthFunc(o.LESS);break;case Ds:o.depthFunc(o.LEQUAL);break;case jd:o.depthFunc(o.EQUAL);break;case qd:o.depthFunc(o.GEQUAL);break;case Yd:o.depthFunc(o.GREATER);break;case Zd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=ft}},setLocked:function(ft){j=ft},setClear:function(ft){Mt!==ft&&(Mt=ft,Ct&&(ft=1-ft),o.clearDepth(ft))},reset:function(){j=!1,At=null,zt=null,Mt=null,Ct=!1}}}function l(){let j=!1,Ct=null,At=null,zt=null,Mt=null,ft=null,It=null,ne=null,Pe=null;return{setTest:function(Ee){j||(Ee?xt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ee){Ct!==Ee&&!j&&(o.stencilMask(Ee),Ct=Ee)},setFunc:function(Ee,Dn,_i){(At!==Ee||zt!==Dn||Mt!==_i)&&(o.stencilFunc(Ee,Dn,_i),At=Ee,zt=Dn,Mt=_i)},setOp:function(Ee,Dn,_i){(ft!==Ee||It!==Dn||ne!==_i)&&(o.stencilOp(Ee,Dn,_i),ft=Ee,It=Dn,ne=_i)},setLocked:function(Ee){j=Ee},setClear:function(Ee){Pe!==Ee&&(o.clearStencil(Ee),Pe=Ee)},reset:function(){j=!1,Ct=null,At=null,zt=null,Mt=null,ft=null,It=null,ne=null,Pe=null}}}const c=new i,d=new r,p=new l,m=new WeakMap,h=new WeakMap;let v={},S={},g=new WeakMap,M=[],T=null,w=!1,y=null,x=null,C=null,L=null,U=null,V=null,F=null,N=new Oe(0,0,0),b=0,D=!1,st=null,G=null,K=null,rt=null,ut=null;const et=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,I=0;const ct=o.getParameter(o.VERSION);ct.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(ct)[1]),z=I>=1):ct.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),z=I>=2);let pt=null,bt={};const B=o.getParameter(o.SCISSOR_BOX),Y=o.getParameter(o.VIEWPORT),vt=new nn().fromArray(B),Rt=new nn().fromArray(Y);function Bt(j,Ct,At,zt){const Mt=new Uint8Array(4),ft=o.createTexture();o.bindTexture(j,ft),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let It=0;It<At;It++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Ct,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,Mt):o.texImage2D(Ct+It,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Mt);return ft}const it={};it[o.TEXTURE_2D]=Bt(o.TEXTURE_2D,o.TEXTURE_2D,1),it[o.TEXTURE_CUBE_MAP]=Bt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[o.TEXTURE_2D_ARRAY]=Bt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),it[o.TEXTURE_3D]=Bt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),p.setClear(0),xt(o.DEPTH_TEST),d.setFunc(Ds),oe(!1),Ze(B0),xt(o.CULL_FACE),pe(ga);function xt(j){v[j]!==!0&&(o.enable(j),v[j]=!0)}function Tt(j){v[j]!==!1&&(o.disable(j),v[j]=!1)}function kt(j,Ct){return S[j]!==Ct?(o.bindFramebuffer(j,Ct),S[j]=Ct,j===o.DRAW_FRAMEBUFFER&&(S[o.FRAMEBUFFER]=Ct),j===o.FRAMEBUFFER&&(S[o.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Kt(j,Ct){let At=M,zt=!1;if(j){At=g.get(Ct),At===void 0&&(At=[],g.set(Ct,At));const Mt=j.textures;if(At.length!==Mt.length||At[0]!==o.COLOR_ATTACHMENT0){for(let ft=0,It=Mt.length;ft<It;ft++)At[ft]=o.COLOR_ATTACHMENT0+ft;At.length=Mt.length,zt=!0}}else At[0]!==o.BACK&&(At[0]=o.BACK,zt=!0);zt&&o.drawBuffers(At)}function $t(j){return T!==j?(o.useProgram(j),T=j,!0):!1}const Ke={[Rr]:o.FUNC_ADD,[HS]:o.FUNC_SUBTRACT,[GS]:o.FUNC_REVERSE_SUBTRACT};Ke[VS]=o.MIN,Ke[kS]=o.MAX;const _e={[XS]:o.ZERO,[WS]:o.ONE,[jS]:o.SRC_COLOR,[Gd]:o.SRC_ALPHA,[JS]:o.SRC_ALPHA_SATURATE,[KS]:o.DST_COLOR,[YS]:o.DST_ALPHA,[qS]:o.ONE_MINUS_SRC_COLOR,[Vd]:o.ONE_MINUS_SRC_ALPHA,[QS]:o.ONE_MINUS_DST_COLOR,[ZS]:o.ONE_MINUS_DST_ALPHA,[$S]:o.CONSTANT_COLOR,[ty]:o.ONE_MINUS_CONSTANT_COLOR,[ey]:o.CONSTANT_ALPHA,[ny]:o.ONE_MINUS_CONSTANT_ALPHA};function pe(j,Ct,At,zt,Mt,ft,It,ne,Pe,Ee){if(j===ga){w===!0&&(Tt(o.BLEND),w=!1);return}if(w===!1&&(xt(o.BLEND),w=!0),j!==IS){if(j!==y||Ee!==D){if((x!==Rr||U!==Rr)&&(o.blendEquation(o.FUNC_ADD),x=Rr,U=Rr),Ee)switch(j){case Cs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case F0:o.blendFunc(o.ONE,o.ONE);break;case I0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case H0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ce("WebGLState: Invalid blending: ",j);break}else switch(j){case Cs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case F0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case I0:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case H0:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",j);break}C=null,L=null,V=null,F=null,N.set(0,0,0),b=0,y=j,D=Ee}return}Mt=Mt||Ct,ft=ft||At,It=It||zt,(Ct!==x||Mt!==U)&&(o.blendEquationSeparate(Ke[Ct],Ke[Mt]),x=Ct,U=Mt),(At!==C||zt!==L||ft!==V||It!==F)&&(o.blendFuncSeparate(_e[At],_e[zt],_e[ft],_e[It]),C=At,L=zt,V=ft,F=It),(ne.equals(N)===!1||Pe!==b)&&(o.blendColor(ne.r,ne.g,ne.b,Pe),N.copy(ne),b=Pe),y=j,D=!1}function we(j,Ct){j.side===pa?Tt(o.CULL_FACE):xt(o.CULL_FACE);let At=j.side===jn;Ct&&(At=!At),oe(At),j.blending===Cs&&j.transparent===!1?pe(ga):pe(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),c.setMask(j.colorWrite);const zt=j.stencilWrite;p.setTest(zt),zt&&(p.setMask(j.stencilWriteMask),p.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),p.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),We(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?xt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(j){st!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),st=j)}function Ze(j){j!==zS?(xt(o.CULL_FACE),j!==G&&(j===B0?o.cullFace(o.BACK):j===BS?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),G=j}function k(j){j!==K&&(z&&o.lineWidth(j),K=j)}function We(j,Ct,At){j?(xt(o.POLYGON_OFFSET_FILL),(rt!==Ct||ut!==At)&&(rt=Ct,ut=At,d.getReversed()&&(Ct=-Ct),o.polygonOffset(Ct,At))):Tt(o.POLYGON_OFFSET_FILL)}function Me(j){j?xt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function Le(j){j===void 0&&(j=o.TEXTURE0+et-1),pt!==j&&(o.activeTexture(j),pt=j)}function jt(j,Ct,At){At===void 0&&(pt===null?At=o.TEXTURE0+et-1:At=pt);let zt=bt[At];zt===void 0&&(zt={type:void 0,texture:void 0},bt[At]=zt),(zt.type!==j||zt.texture!==Ct)&&(pt!==At&&(o.activeTexture(At),pt=At),o.bindTexture(j,Ct||it[j]),zt.type=j,zt.texture=Ct)}function P(){const j=bt[pt];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(j){Ce("WebGLState:",j)}}function q(){try{o.compressedTexImage3D(...arguments)}catch(j){Ce("WebGLState:",j)}}function mt(){try{o.texSubImage2D(...arguments)}catch(j){Ce("WebGLState:",j)}}function St(){try{o.texSubImage3D(...arguments)}catch(j){Ce("WebGLState:",j)}}function dt(){try{o.compressedTexSubImage2D(...arguments)}catch(j){Ce("WebGLState:",j)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(j){Ce("WebGLState:",j)}}function wt(){try{o.texStorage2D(...arguments)}catch(j){Ce("WebGLState:",j)}}function Zt(){try{o.texStorage3D(...arguments)}catch(j){Ce("WebGLState:",j)}}function te(){try{o.texImage2D(...arguments)}catch(j){Ce("WebGLState:",j)}}function Et(){try{o.texImage3D(...arguments)}catch(j){Ce("WebGLState:",j)}}function yt(j){vt.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),vt.copy(j))}function Ot(j){Rt.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),Rt.copy(j))}function Nt(j,Ct){let At=h.get(Ct);At===void 0&&(At=new WeakMap,h.set(Ct,At));let zt=At.get(j);zt===void 0&&(zt=o.getUniformBlockIndex(Ct,j.name),At.set(j,zt))}function Pt(j,Ct){const zt=h.get(Ct).get(j);m.get(Ct)!==zt&&(o.uniformBlockBinding(Ct,zt,j.__bindingPointIndex),m.set(Ct,zt))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},pt=null,bt={},S={},g=new WeakMap,M=[],T=null,w=!1,y=null,x=null,C=null,L=null,U=null,V=null,F=null,N=new Oe(0,0,0),b=0,D=!1,st=null,G=null,K=null,rt=null,ut=null,vt.set(0,0,o.canvas.width,o.canvas.height),Rt.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),p.reset()}return{buffers:{color:c,depth:d,stencil:p},enable:xt,disable:Tt,bindFramebuffer:kt,drawBuffers:Kt,useProgram:$t,setBlending:pe,setMaterial:we,setFlipSided:oe,setCullFace:Ze,setLineWidth:k,setPolygonOffset:We,setScissorTest:Me,activeTexture:Le,bindTexture:jt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:te,texImage3D:Et,updateUBOMapping:Nt,uniformBlockBinding:Pt,texStorage2D:wt,texStorage3D:Zt,texSubImage2D:mt,texSubImage3D:St,compressedTexSubImage2D:dt,compressedTexSubImage3D:Xt,scissor:yt,viewport:Ot,reset:ce}}function FT(o,e,i,r,l,c,d){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ue,v=new WeakMap;let S;const g=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,E){return M?new OffscreenCanvas(P,E):Vc("canvas")}function w(P,E,q){let mt=1;const St=jt(P);if((St.width>q||St.height>q)&&(mt=q/Math.max(St.width,St.height)),mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const dt=Math.floor(mt*St.width),Xt=Math.floor(mt*St.height);S===void 0&&(S=T(dt,Xt));const wt=E?T(dt,Xt):S;return wt.width=dt,wt.height=Xt,wt.getContext("2d").drawImage(P,0,0,dt,Xt),ie("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+dt+"x"+Xt+")."),wt}else return"data"in P&&ie("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),P;return P}function y(P){return P.generateMipmaps}function x(P){o.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(P,E,q,mt,St=!1){if(P!==null){if(o[P]!==void 0)return o[P];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let dt=E;if(E===o.RED&&(q===o.FLOAT&&(dt=o.R32F),q===o.HALF_FLOAT&&(dt=o.R16F),q===o.UNSIGNED_BYTE&&(dt=o.R8)),E===o.RED_INTEGER&&(q===o.UNSIGNED_BYTE&&(dt=o.R8UI),q===o.UNSIGNED_SHORT&&(dt=o.R16UI),q===o.UNSIGNED_INT&&(dt=o.R32UI),q===o.BYTE&&(dt=o.R8I),q===o.SHORT&&(dt=o.R16I),q===o.INT&&(dt=o.R32I)),E===o.RG&&(q===o.FLOAT&&(dt=o.RG32F),q===o.HALF_FLOAT&&(dt=o.RG16F),q===o.UNSIGNED_BYTE&&(dt=o.RG8)),E===o.RG_INTEGER&&(q===o.UNSIGNED_BYTE&&(dt=o.RG8UI),q===o.UNSIGNED_SHORT&&(dt=o.RG16UI),q===o.UNSIGNED_INT&&(dt=o.RG32UI),q===o.BYTE&&(dt=o.RG8I),q===o.SHORT&&(dt=o.RG16I),q===o.INT&&(dt=o.RG32I)),E===o.RGB_INTEGER&&(q===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),q===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),q===o.UNSIGNED_INT&&(dt=o.RGB32UI),q===o.BYTE&&(dt=o.RGB8I),q===o.SHORT&&(dt=o.RGB16I),q===o.INT&&(dt=o.RGB32I)),E===o.RGBA_INTEGER&&(q===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),q===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),q===o.UNSIGNED_INT&&(dt=o.RGBA32UI),q===o.BYTE&&(dt=o.RGBA8I),q===o.SHORT&&(dt=o.RGBA16I),q===o.INT&&(dt=o.RGBA32I)),E===o.RGB&&(q===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),q===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),E===o.RGBA){const Xt=St?Hc:be.getTransfer(mt);q===o.FLOAT&&(dt=o.RGBA32F),q===o.HALF_FLOAT&&(dt=o.RGBA16F),q===o.UNSIGNED_BYTE&&(dt=Xt===Fe?o.SRGB8_ALPHA8:o.RGBA8),q===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),q===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function U(P,E){let q;return P?E===null||E===Vi||E===Vo?q=o.DEPTH24_STENCIL8:E===Fi?q=o.DEPTH32F_STENCIL8:E===Go&&(q=o.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vi||E===Vo?q=o.DEPTH_COMPONENT24:E===Fi?q=o.DEPTH_COMPONENT32F:E===Go&&(q=o.DEPTH_COMPONENT16),q}function V(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function F(P){const E=P.target;E.removeEventListener("dispose",F),b(E),E.isVideoTexture&&v.delete(E)}function N(P){const E=P.target;E.removeEventListener("dispose",N),st(E)}function b(P){const E=r.get(P);if(E.__webglInit===void 0)return;const q=P.source,mt=g.get(q);if(mt){const St=mt[E.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(P),Object.keys(mt).length===0&&g.delete(q)}r.remove(P)}function D(P){const E=r.get(P);o.deleteTexture(E.__webglTexture);const q=P.source,mt=g.get(q);delete mt[E.__cacheKey],d.memory.textures--}function st(P){const E=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let St=0;St<E.__webglFramebuffer[mt].length;St++)o.deleteFramebuffer(E.__webglFramebuffer[mt][St]);else o.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)o.deleteFramebuffer(E.__webglFramebuffer[mt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=P.textures;for(let mt=0,St=q.length;mt<St;mt++){const dt=r.get(q[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),d.memory.textures--),r.remove(q[mt])}r.remove(P)}let G=0;function K(){G=0}function rt(){const P=G;return P>=l.maxTextures&&ie("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),G+=1,P}function ut(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function et(P,E){const q=r.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const mt=P.image;if(mt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,q.__webglTexture,o.TEXTURE0+E)}function z(P,E){const q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,q.__webglTexture,o.TEXTURE0+E)}function I(P,E){const q=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,E);return}i.bindTexture(o.TEXTURE_3D,q.__webglTexture,o.TEXTURE0+E)}function ct(P,E){const q=r.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){xt(q,P,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,q.__webglTexture,o.TEXTURE0+E)}const pt={[Kd]:o.REPEAT,[ma]:o.CLAMP_TO_EDGE,[Qd]:o.MIRRORED_REPEAT},bt={[bn]:o.NEAREST,[ry]:o.NEAREST_MIPMAP_NEAREST,[oc]:o.NEAREST_MIPMAP_LINEAR,[wn]:o.LINEAR,[cd]:o.LINEAR_MIPMAP_NEAREST,[wr]:o.LINEAR_MIPMAP_LINEAR},B={[cy]:o.NEVER,[py]:o.ALWAYS,[uy]:o.LESS,[Vh]:o.LEQUAL,[fy]:o.EQUAL,[kh]:o.GEQUAL,[dy]:o.GREATER,[hy]:o.NOTEQUAL};function Y(P,E){if(E.type===Fi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wn||E.magFilter===cd||E.magFilter===oc||E.magFilter===wr||E.minFilter===wn||E.minFilter===cd||E.minFilter===oc||E.minFilter===wr)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,pt[E.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,pt[E.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,pt[E.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,bt[E.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,bt[E.minFilter]),E.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,B[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bn||E.minFilter!==oc&&E.minFilter!==wr||E.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function vt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",F));const mt=E.source;let St=g.get(mt);St===void 0&&(St={},g.set(mt,St));const dt=ut(E);if(dt!==P.__cacheKey){St[dt]===void 0&&(St[dt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,q=!0),St[dt].usedTimes++;const Xt=St[P.__cacheKey];Xt!==void 0&&(St[P.__cacheKey].usedTimes--,Xt.usedTimes===0&&D(E)),P.__cacheKey=dt,P.__webglTexture=St[dt].texture}return q}function Rt(P,E,q){return Math.floor(Math.floor(P/q)/E)}function Bt(P,E,q,mt){const dt=P.updateRanges;if(dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,q,mt,E.data);else{dt.sort((Et,yt)=>Et.start-yt.start);let Xt=0;for(let Et=1;Et<dt.length;Et++){const yt=dt[Xt],Ot=dt[Et],Nt=yt.start+yt.count,Pt=Rt(Ot.start,E.width,4),ce=Rt(yt.start,E.width,4);Ot.start<=Nt+1&&Pt===ce&&Rt(Ot.start+Ot.count-1,E.width,4)===Pt?yt.count=Math.max(yt.count,Ot.start+Ot.count-yt.start):(++Xt,dt[Xt]=Ot)}dt.length=Xt+1;const wt=o.getParameter(o.UNPACK_ROW_LENGTH),Zt=o.getParameter(o.UNPACK_SKIP_PIXELS),te=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let Et=0,yt=dt.length;Et<yt;Et++){const Ot=dt[Et],Nt=Math.floor(Ot.start/4),Pt=Math.ceil(Ot.count/4),ce=Nt%E.width,j=Math.floor(Nt/E.width),Ct=Pt,At=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ce),o.pixelStorei(o.UNPACK_SKIP_ROWS,j),i.texSubImage2D(o.TEXTURE_2D,0,ce,j,Ct,At,q,mt,E.data)}P.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,wt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Zt),o.pixelStorei(o.UNPACK_SKIP_ROWS,te)}}function it(P,E,q){let mt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=o.TEXTURE_3D);const St=vt(P,E),dt=E.source;i.bindTexture(mt,P.__webglTexture,o.TEXTURE0+q);const Xt=r.get(dt);if(dt.version!==Xt.__version||St===!0){i.activeTexture(o.TEXTURE0+q);const wt=be.getPrimaries(be.workingColorSpace),Zt=E.colorSpace===$a?null:be.getPrimaries(E.colorSpace),te=E.colorSpace===$a||wt===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Et=w(E.image,!1,l.maxTextureSize);Et=Le(E,Et);const yt=c.convert(E.format,E.colorSpace),Ot=c.convert(E.type);let Nt=L(E.internalFormat,yt,Ot,E.colorSpace,E.isVideoTexture);Y(mt,E);let Pt;const ce=E.mipmaps,j=E.isVideoTexture!==!0,Ct=Xt.__version===void 0||St===!0,At=dt.dataReady,zt=V(E,Et);if(E.isDepthTexture)Nt=U(E.format===Dr,E.type),Ct&&(j?i.texStorage2D(o.TEXTURE_2D,1,Nt,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,Nt,Et.width,Et.height,0,yt,Ot,null));else if(E.isDataTexture)if(ce.length>0){j&&Ct&&i.texStorage2D(o.TEXTURE_2D,zt,Nt,ce[0].width,ce[0].height);for(let Mt=0,ft=ce.length;Mt<ft;Mt++)Pt=ce[Mt],j?At&&i.texSubImage2D(o.TEXTURE_2D,Mt,0,0,Pt.width,Pt.height,yt,Ot,Pt.data):i.texImage2D(o.TEXTURE_2D,Mt,Nt,Pt.width,Pt.height,0,yt,Ot,Pt.data);E.generateMipmaps=!1}else j?(Ct&&i.texStorage2D(o.TEXTURE_2D,zt,Nt,Et.width,Et.height),At&&Bt(E,Et,yt,Ot)):i.texImage2D(o.TEXTURE_2D,0,Nt,Et.width,Et.height,0,yt,Ot,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){j&&Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,Nt,ce[0].width,ce[0].height,Et.depth);for(let Mt=0,ft=ce.length;Mt<ft;Mt++)if(Pt=ce[Mt],E.format!==Ci)if(yt!==null)if(j){if(At)if(E.layerUpdates.size>0){const It=p_(Pt.width,Pt.height,E.format,E.type);for(const ne of E.layerUpdates){const Pe=Pt.data.subarray(ne*It/Pt.data.BYTES_PER_ELEMENT,(ne+1)*It/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,ne,Pt.width,Pt.height,1,yt,Pe)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,0,Pt.width,Pt.height,Et.depth,yt,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Mt,Nt,Pt.width,Pt.height,Et.depth,0,Pt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?At&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Mt,0,0,0,Pt.width,Pt.height,Et.depth,yt,Ot,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Mt,Nt,Pt.width,Pt.height,Et.depth,0,yt,Ot,Pt.data)}else{j&&Ct&&i.texStorage2D(o.TEXTURE_2D,zt,Nt,ce[0].width,ce[0].height);for(let Mt=0,ft=ce.length;Mt<ft;Mt++)Pt=ce[Mt],E.format!==Ci?yt!==null?j?At&&i.compressedTexSubImage2D(o.TEXTURE_2D,Mt,0,0,Pt.width,Pt.height,yt,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,Mt,Nt,Pt.width,Pt.height,0,Pt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?At&&i.texSubImage2D(o.TEXTURE_2D,Mt,0,0,Pt.width,Pt.height,yt,Ot,Pt.data):i.texImage2D(o.TEXTURE_2D,Mt,Nt,Pt.width,Pt.height,0,yt,Ot,Pt.data)}else if(E.isDataArrayTexture)if(j){if(Ct&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,Nt,Et.width,Et.height,Et.depth),At)if(E.layerUpdates.size>0){const Mt=p_(Et.width,Et.height,E.format,E.type);for(const ft of E.layerUpdates){const It=Et.data.subarray(ft*Mt/Et.data.BYTES_PER_ELEMENT,(ft+1)*Mt/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ft,Et.width,Et.height,1,yt,Ot,It)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,yt,Ot,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Nt,Et.width,Et.height,Et.depth,0,yt,Ot,Et.data);else if(E.isData3DTexture)j?(Ct&&i.texStorage3D(o.TEXTURE_3D,zt,Nt,Et.width,Et.height,Et.depth),At&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,yt,Ot,Et.data)):i.texImage3D(o.TEXTURE_3D,0,Nt,Et.width,Et.height,Et.depth,0,yt,Ot,Et.data);else if(E.isFramebufferTexture){if(Ct)if(j)i.texStorage2D(o.TEXTURE_2D,zt,Nt,Et.width,Et.height);else{let Mt=Et.width,ft=Et.height;for(let It=0;It<zt;It++)i.texImage2D(o.TEXTURE_2D,It,Nt,Mt,ft,0,yt,Ot,null),Mt>>=1,ft>>=1}}else if(ce.length>0){if(j&&Ct){const Mt=jt(ce[0]);i.texStorage2D(o.TEXTURE_2D,zt,Nt,Mt.width,Mt.height)}for(let Mt=0,ft=ce.length;Mt<ft;Mt++)Pt=ce[Mt],j?At&&i.texSubImage2D(o.TEXTURE_2D,Mt,0,0,yt,Ot,Pt):i.texImage2D(o.TEXTURE_2D,Mt,Nt,yt,Ot,Pt);E.generateMipmaps=!1}else if(j){if(Ct){const Mt=jt(Et);i.texStorage2D(o.TEXTURE_2D,zt,Nt,Mt.width,Mt.height)}At&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,yt,Ot,Et)}else i.texImage2D(o.TEXTURE_2D,0,Nt,yt,Ot,Et);y(E)&&x(mt),Xt.__version=dt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,q){if(E.image.length!==6)return;const mt=vt(P,E),St=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+q);const dt=r.get(St);if(St.version!==dt.__version||mt===!0){i.activeTexture(o.TEXTURE0+q);const Xt=be.getPrimaries(be.workingColorSpace),wt=E.colorSpace===$a?null:be.getPrimaries(E.colorSpace),Zt=E.colorSpace===$a||Xt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const te=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let ft=0;ft<6;ft++)!te&&!Et?yt[ft]=w(E.image[ft],!0,l.maxCubemapSize):yt[ft]=Et?E.image[ft].image:E.image[ft],yt[ft]=Le(E,yt[ft]);const Ot=yt[0],Nt=c.convert(E.format,E.colorSpace),Pt=c.convert(E.type),ce=L(E.internalFormat,Nt,Pt,E.colorSpace),j=E.isVideoTexture!==!0,Ct=dt.__version===void 0||mt===!0,At=St.dataReady;let zt=V(E,Ot);Y(o.TEXTURE_CUBE_MAP,E);let Mt;if(te){j&&Ct&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ce,Ot.width,Ot.height);for(let ft=0;ft<6;ft++){Mt=yt[ft].mipmaps;for(let It=0;It<Mt.length;It++){const ne=Mt[It];E.format!==Ci?Nt!==null?j?At&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,0,0,ne.width,ne.height,Nt,ne.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,ce,ne.width,ne.height,0,ne.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,0,0,ne.width,ne.height,Nt,Pt,ne.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,ce,ne.width,ne.height,0,Nt,Pt,ne.data)}}}else{if(Mt=E.mipmaps,j&&Ct){Mt.length>0&&zt++;const ft=jt(yt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ce,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Et){j?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,yt[ft].width,yt[ft].height,Nt,Pt,yt[ft].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ce,yt[ft].width,yt[ft].height,0,Nt,Pt,yt[ft].data);for(let It=0;It<Mt.length;It++){const Pe=Mt[It].image[ft].image;j?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,0,0,Pe.width,Pe.height,Nt,Pt,Pe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,ce,Pe.width,Pe.height,0,Nt,Pt,Pe.data)}}else{j?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Nt,Pt,yt[ft]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ce,Nt,Pt,yt[ft]);for(let It=0;It<Mt.length;It++){const ne=Mt[It];j?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,0,0,Nt,Pt,ne.image[ft]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,ce,Nt,Pt,ne.image[ft])}}}y(E)&&x(o.TEXTURE_CUBE_MAP),dt.__version=St.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Tt(P,E,q,mt,St,dt){const Xt=c.convert(q.format,q.colorSpace),wt=c.convert(q.type),Zt=L(q.internalFormat,Xt,wt,q.colorSpace),te=r.get(E),Et=r.get(q);if(Et.__renderTarget=E,!te.__hasExternalTextures){const yt=Math.max(1,E.width>>dt),Ot=Math.max(1,E.height>>dt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,dt,Zt,yt,Ot,E.depth,0,Xt,wt,null):i.texImage2D(St,dt,Zt,yt,Ot,0,Xt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),We(E)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,St,Et.__webglTexture,0,k(E)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,St,Et.__webglTexture,dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function kt(P,E,q){if(o.bindRenderbuffer(o.RENDERBUFFER,P),E.depthBuffer){const mt=E.depthTexture,St=mt&&mt.isDepthTexture?mt.type:null,dt=U(E.stencilBuffer,St),Xt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;We(E)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,k(E),dt,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,k(E),dt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,dt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,P)}else{const mt=E.textures;for(let St=0;St<mt.length;St++){const dt=mt[St],Xt=c.convert(dt.format,dt.colorSpace),wt=c.convert(dt.type),Zt=L(dt.internalFormat,Xt,wt,dt.colorSpace);We(E)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,k(E),Zt,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,k(E),Zt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Kt(P,E,q){const mt=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const St=r.get(E.depthTexture);if(St.__renderTarget=E,(!St.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),mt){if(St.__webglInit===void 0&&(St.__webglInit=!0,E.depthTexture.addEventListener("dispose",F)),St.__webglTexture===void 0){St.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,St.__webglTexture),Y(o.TEXTURE_CUBE_MAP,E.depthTexture);const te=c.convert(E.depthTexture.format),Et=c.convert(E.depthTexture.type);let yt;E.depthTexture.format===xa?yt=o.DEPTH_COMPONENT24:E.depthTexture.format===Dr&&(yt=o.DEPTH24_STENCIL8);for(let Ot=0;Ot<6;Ot++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,yt,E.width,E.height,0,te,Et,null)}}else et(E.depthTexture,0);const dt=St.__webglTexture,Xt=k(E),wt=mt?o.TEXTURE_CUBE_MAP_POSITIVE_X+q:o.TEXTURE_2D,Zt=E.depthTexture.format===Dr?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===xa)We(E)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Zt,wt,dt,0,Xt):o.framebufferTexture2D(o.FRAMEBUFFER,Zt,wt,dt,0);else if(E.depthTexture.format===Dr)We(E)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Zt,wt,dt,0,Xt):o.framebufferTexture2D(o.FRAMEBUFFER,Zt,wt,dt,0);else throw new Error("Unknown depthTexture format")}function $t(P){const E=r.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const mt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){const St=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",St)};mt.addEventListener("dispose",St),E.__depthDisposeCallback=St}E.__boundDepthTexture=mt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let mt=0;mt<6;mt++)Kt(E.__webglFramebuffer[mt],P,mt);else{const mt=P.texture.mipmaps;mt&&mt.length>0?Kt(E.__webglFramebuffer[0],P,0):Kt(E.__webglFramebuffer,P,0)}else if(q){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=o.createRenderbuffer(),kt(E.__webglDepthbuffer[mt],P,!1);else{const St=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,dt)}}else{const mt=P.texture.mipmaps;if(mt&&mt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),kt(E.__webglDepthbuffer,P,!1);else{const St=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,dt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ke(P,E,q){const mt=r.get(P);E!==void 0&&Tt(mt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),q!==void 0&&$t(P)}function _e(P){const E=P.texture,q=r.get(P),mt=r.get(E);P.addEventListener("dispose",N);const St=P.textures,dt=P.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=E.version,d.memory.textures++),dt){q.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[wt]=[];for(let Zt=0;Zt<E.mipmaps.length;Zt++)q.__webglFramebuffer[wt][Zt]=o.createFramebuffer()}else q.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let wt=0;wt<E.mipmaps.length;wt++)q.__webglFramebuffer[wt]=o.createFramebuffer()}else q.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let wt=0,Zt=St.length;wt<Zt;wt++){const te=r.get(St[wt]);te.__webglTexture===void 0&&(te.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&We(P)===!1){q.__webglMultisampledFramebuffer=o.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let wt=0;wt<St.length;wt++){const Zt=St[wt];q.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,q.__webglColorRenderbuffer[wt]);const te=c.convert(Zt.format,Zt.colorSpace),Et=c.convert(Zt.type),yt=L(Zt.internalFormat,te,Et,Zt.colorSpace,P.isXRRenderTarget===!0),Ot=k(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,yt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,q.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=o.createRenderbuffer(),kt(q.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),Y(o.TEXTURE_CUBE_MAP,E);for(let wt=0;wt<6;wt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)Tt(q.__webglFramebuffer[wt][Zt],P,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Zt);else Tt(q.__webglFramebuffer[wt],P,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(E)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let wt=0,Zt=St.length;wt<Zt;wt++){const te=St[wt],Et=r.get(te);let yt=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(yt,Et.__webglTexture),Y(yt,te),Tt(q.__webglFramebuffer,P,te,o.COLOR_ATTACHMENT0+wt,yt,0),y(te)&&x(yt)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,mt.__webglTexture),Y(wt,E),E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)Tt(q.__webglFramebuffer[Zt],P,E,o.COLOR_ATTACHMENT0,wt,Zt);else Tt(q.__webglFramebuffer,P,E,o.COLOR_ATTACHMENT0,wt,0);y(E)&&x(wt),i.unbindTexture()}P.depthBuffer&&$t(P)}function pe(P){const E=P.textures;for(let q=0,mt=E.length;q<mt;q++){const St=E[q];if(y(St)){const dt=C(P),Xt=r.get(St).__webglTexture;i.bindTexture(dt,Xt),x(dt),i.unbindTexture()}}}const we=[],oe=[];function Ze(P){if(P.samples>0){if(We(P)===!1){const E=P.textures,q=P.width,mt=P.height;let St=o.COLOR_BUFFER_BIT;const dt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=r.get(P),wt=E.length>1;if(wt)for(let te=0;te<E.length;te++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Zt=P.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let te=0;te<E.length;te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[te]);const Et=r.get(E[te]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Et,0)}o.blitFramebuffer(0,0,q,mt,0,0,q,mt,St,o.NEAREST),m===!0&&(we.length=0,oe.length=0,we.push(o.COLOR_ATTACHMENT0+te),P.depthBuffer&&P.resolveDepthBuffer===!1&&(we.push(dt),oe.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,oe)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,we))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let te=0;te<E.length;te++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[te]);const Et=r.get(E[te]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+te,o.TEXTURE_2D,Et,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const E=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function k(P){return Math.min(l.maxSamples,P.samples)}function We(P){const E=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(P){const E=d.render.frame;v.get(P)!==E&&(v.set(P,E),P.update())}function Le(P,E){const q=P.colorSpace,mt=P.format,St=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ns&&q!==$a&&(be.getTransfer(q)===Fe?(mt!==Ci||St!==mi)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",q)),E}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=rt,this.resetTextureUnits=K,this.setTexture2D=et,this.setTexture2DArray=z,this.setTexture3D=I,this.setTextureCube=ct,this.rebindTextures=Ke,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=We,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function IT(o,e){function i(r,l=$a){let c;const d=be.getTransfer(l);if(r===mi)return o.UNSIGNED_BYTE;if(r===Bh)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Fh)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Q_)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===J_)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Z_)return o.BYTE;if(r===K_)return o.SHORT;if(r===Go)return o.UNSIGNED_SHORT;if(r===zh)return o.INT;if(r===Vi)return o.UNSIGNED_INT;if(r===Fi)return o.FLOAT;if(r===va)return o.HALF_FLOAT;if(r===$_)return o.ALPHA;if(r===tv)return o.RGB;if(r===Ci)return o.RGBA;if(r===xa)return o.DEPTH_COMPONENT;if(r===Dr)return o.DEPTH_STENCIL;if(r===ev)return o.RED;if(r===Ih)return o.RED_INTEGER;if(r===Ls)return o.RG;if(r===Hh)return o.RG_INTEGER;if(r===Gh)return o.RGBA_INTEGER;if(r===Pc||r===zc||r===Bc||r===Fc)if(d===Fe)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Pc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===zc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Pc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===zc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Bc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jd||r===$d||r===th||r===eh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Jd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$d)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===th)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===eh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nh||r===ih||r===ah||r===rh||r===sh||r===oh||r===lh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===nh||r===ih)return d===Fe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===ah)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===rh)return c.COMPRESSED_R11_EAC;if(r===sh)return c.COMPRESSED_SIGNED_R11_EAC;if(r===oh)return c.COMPRESSED_RG11_EAC;if(r===lh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===ch||r===uh||r===fh||r===dh||r===hh||r===ph||r===mh||r===gh||r===_h||r===vh||r===xh||r===Sh||r===yh||r===Mh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===ch)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===uh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===dh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ph)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_h)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mh)return d===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Eh||r===bh||r===Th)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Eh)return d===Fe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Th)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ah||r===Rh||r===Ch||r===wh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Ah)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Rh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ch)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===wh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const HT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class VT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new dv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ki({vertexShader:HT,fragmentShader:GT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new wi(new Yc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kT extends Ps{constructor(e,i){super();const r=this;let l=null,c=1,d=null,p="local-floor",m=1,h=null,v=null,S=null,g=null,M=null,T=null;const w=typeof XRWebGLBinding<"u",y=new VT,x={},C=i.getContextAttributes();let L=null,U=null;const V=[],F=[],N=new Ue;let b=null;const D=new pi;D.viewport=new nn;const st=new pi;st.viewport=new nn;const G=[D,st],K=new eM;let rt=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let xt=V[it];return xt===void 0&&(xt=new _d,V[it]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(it){let xt=V[it];return xt===void 0&&(xt=new _d,V[it]=xt),xt.getGripSpace()},this.getHand=function(it){let xt=V[it];return xt===void 0&&(xt=new _d,V[it]=xt),xt.getHandSpace()};function et(it){const xt=F.indexOf(it.inputSource);if(xt===-1)return;const Tt=V[xt];Tt!==void 0&&(Tt.update(it.inputSource,it.frame,h||d),Tt.dispatchEvent({type:it.type,data:it.inputSource}))}function z(){l.removeEventListener("select",et),l.removeEventListener("selectstart",et),l.removeEventListener("selectend",et),l.removeEventListener("squeeze",et),l.removeEventListener("squeezestart",et),l.removeEventListener("squeezeend",et),l.removeEventListener("end",z),l.removeEventListener("inputsourceschange",I);for(let it=0;it<V.length;it++){const xt=F[it];xt!==null&&(F[it]=null,V[it].disconnect(xt))}rt=null,ut=null,y.reset();for(const it in x)delete x[it];e.setRenderTarget(L),M=null,g=null,S=null,l=null,U=null,Bt.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(N.width,N.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){c=it,r.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){p=it,r.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||d},this.setReferenceSpace=function(it){h=it},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return S===null&&w&&(S=new XRWebGLBinding(l,i)),S},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(it){if(l=it,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",et),l.addEventListener("selectstart",et),l.addEventListener("selectend",et),l.addEventListener("squeeze",et),l.addEventListener("squeezestart",et),l.addEventListener("squeezeend",et),l.addEventListener("end",z),l.addEventListener("inputsourceschange",I),C.xrCompatible!==!0&&await i.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(N),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,kt=null,Kt=null;C.depth&&(Kt=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=C.stencil?Dr:xa,kt=C.stencil?Vo:Vi);const $t={colorFormat:i.RGBA8,depthFormat:Kt,scaleFactor:c};S=this.getBinding(),g=S.createProjectionLayer($t),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),U=new Gi(g.textureWidth,g.textureHeight,{format:Ci,type:mi,depthTexture:new ko(g.textureWidth,g.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Tt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Tt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Gi(M.framebufferWidth,M.framebufferHeight,{format:Ci,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),h=null,d=await l.requestReferenceSpace(p),Bt.setContext(l),Bt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function I(it){for(let xt=0;xt<it.removed.length;xt++){const Tt=it.removed[xt],kt=F.indexOf(Tt);kt>=0&&(F[kt]=null,V[kt].disconnect(Tt))}for(let xt=0;xt<it.added.length;xt++){const Tt=it.added[xt];let kt=F.indexOf(Tt);if(kt===-1){for(let $t=0;$t<V.length;$t++)if($t>=F.length){F.push(Tt),kt=$t;break}else if(F[$t]===null){F[$t]=Tt,kt=$t;break}if(kt===-1)break}const Kt=V[kt];Kt&&Kt.connect(Tt)}}const ct=new Q,pt=new Q;function bt(it,xt,Tt){ct.setFromMatrixPosition(xt.matrixWorld),pt.setFromMatrixPosition(Tt.matrixWorld);const kt=ct.distanceTo(pt),Kt=xt.projectionMatrix.elements,$t=Tt.projectionMatrix.elements,Ke=Kt[14]/(Kt[10]-1),_e=Kt[14]/(Kt[10]+1),pe=(Kt[9]+1)/Kt[5],we=(Kt[9]-1)/Kt[5],oe=(Kt[8]-1)/Kt[0],Ze=($t[8]+1)/$t[0],k=Ke*oe,We=Ke*Ze,Me=kt/(-oe+Ze),Le=Me*-oe;if(xt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Le),it.translateZ(Me),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Kt[10]===-1)it.projectionMatrix.copy(xt.projectionMatrix),it.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const jt=Ke+Me,P=_e+Me,E=k-Le,q=We+(kt-Le),mt=pe*_e/P*jt,St=we*_e/P*jt;it.projectionMatrix.makePerspective(E,q,mt,St,jt,P),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function B(it,xt){xt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(xt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(l===null)return;let xt=it.near,Tt=it.far;y.texture!==null&&(y.depthNear>0&&(xt=y.depthNear),y.depthFar>0&&(Tt=y.depthFar)),K.near=st.near=D.near=xt,K.far=st.far=D.far=Tt,(rt!==K.near||ut!==K.far)&&(l.updateRenderState({depthNear:K.near,depthFar:K.far}),rt=K.near,ut=K.far),K.layers.mask=it.layers.mask|6,D.layers.mask=K.layers.mask&-5,st.layers.mask=K.layers.mask&-3;const kt=it.parent,Kt=K.cameras;B(K,kt);for(let $t=0;$t<Kt.length;$t++)B(Kt[$t],kt);Kt.length===2?bt(K,D,st):K.projectionMatrix.copy(D.projectionMatrix),Y(it,K,kt)};function Y(it,xt,Tt){Tt===null?it.matrix.copy(xt.matrixWorld):(it.matrix.copy(Tt.matrixWorld),it.matrix.invert(),it.matrix.multiply(xt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(xt.projectionMatrix),it.projectionMatrixInverse.copy(xt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Dh*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(g===null&&M===null))return m},this.setFoveation=function(it){m=it,g!==null&&(g.fixedFoveation=it),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=it)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(K)},this.getCameraTexture=function(it){return x[it]};let vt=null;function Rt(it,xt){if(v=xt.getViewerPose(h||d),T=xt,v!==null){const Tt=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let kt=!1;Tt.length!==K.cameras.length&&(K.cameras.length=0,kt=!0);for(let _e=0;_e<Tt.length;_e++){const pe=Tt[_e];let we=null;if(M!==null)we=M.getViewport(pe);else{const Ze=S.getViewSubImage(g,pe);we=Ze.viewport,_e===0&&(e.setRenderTargetTextures(U,Ze.colorTexture,Ze.depthStencilTexture),e.setRenderTarget(U))}let oe=G[_e];oe===void 0&&(oe=new pi,oe.layers.enable(_e),oe.viewport=new nn,G[_e]=oe),oe.matrix.fromArray(pe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(pe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(we.x,we.y,we.width,we.height),_e===0&&(K.matrix.copy(oe.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),kt===!0&&K.cameras.push(oe)}const Kt=l.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){S=r.getBinding();const _e=S.getDepthInformation(Tt[0]);_e&&_e.isValid&&_e.texture&&y.init(_e,l.renderState)}if(Kt&&Kt.includes("camera-access")&&w){e.state.unbindTexture(),S=r.getBinding();for(let _e=0;_e<Tt.length;_e++){const pe=Tt[_e].camera;if(pe){let we=x[pe];we||(we=new dv,x[pe]=we);const oe=S.getCameraImage(pe);we.sourceTexture=oe}}}}for(let Tt=0;Tt<V.length;Tt++){const kt=F[Tt],Kt=V[Tt];kt!==null&&Kt!==void 0&&Kt.update(kt,xt,h||d)}vt&&vt(it,xt),xt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:xt}),T=null}const Bt=new gv;Bt.setAnimationLoop(Rt),this.setAnimationLoop=function(it){vt=it},this.dispose=function(){}}}const Tr=new Sa,XT=new $e;function WT(o,e){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function r(y,x){x.color.getRGB(y.fogColor.value,hv(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function l(y,x,C,L,U){x.isMeshBasicMaterial?c(y,x):x.isMeshLambertMaterial?(c(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(c(y,x),S(y,x)):x.isMeshPhongMaterial?(c(y,x),v(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(c(y,x),g(y,x),x.isMeshPhysicalMaterial&&M(y,x,U)):x.isMeshMatcapMaterial?(c(y,x),T(y,x)):x.isMeshDepthMaterial?c(y,x):x.isMeshDistanceMaterial?(c(y,x),w(y,x)):x.isMeshNormalMaterial?c(y,x):x.isLineBasicMaterial?(d(y,x),x.isLineDashedMaterial&&p(y,x)):x.isPointsMaterial?m(y,x,C,L):x.isSpriteMaterial?h(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===jn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===jn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const C=e.get(x),L=C.envMap,U=C.envMapRotation;L&&(y.envMap.value=L,Tr.copy(U),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),y.envMapRotation.value.setFromMatrix4(XT.makeRotationFromEuler(Tr)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function d(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function p(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function m(y,x,C,L){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*C,y.scale.value=L*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function v(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function S(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function g(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function M(y,x,C){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===jn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=C.texture,y.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,x){x.matcap&&(y.matcap.value=x.matcap)}function w(y,x){const C=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(C.matrixWorld),y.nearDistance.value=C.shadow.camera.near,y.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function jT(o,e,i,r){let l={},c={},d=[];const p=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(C,L){const U=L.program;r.uniformBlockBinding(C,U)}function h(C,L){let U=l[C.id];U===void 0&&(T(C),U=v(C),l[C.id]=U,C.addEventListener("dispose",y));const V=L.program;r.updateUBOMapping(C,V);const F=e.render.frame;c[C.id]!==F&&(g(C),c[C.id]=F)}function v(C){const L=S();C.__bindingPointIndex=L;const U=o.createBuffer(),V=C.__size,F=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,V,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,U),U}function S(){for(let C=0;C<p;C++)if(d.indexOf(C)===-1)return d.push(C),C;return Ce("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){const L=l[C.id],U=C.uniforms,V=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let F=0,N=U.length;F<N;F++){const b=Array.isArray(U[F])?U[F]:[U[F]];for(let D=0,st=b.length;D<st;D++){const G=b[D];if(M(G,F,D,V)===!0){const K=G.__offset,rt=Array.isArray(G.value)?G.value:[G.value];let ut=0;for(let et=0;et<rt.length;et++){const z=rt[et],I=w(z);typeof z=="number"||typeof z=="boolean"?(G.__data[0]=z,o.bufferSubData(o.UNIFORM_BUFFER,K+ut,G.__data)):z.isMatrix3?(G.__data[0]=z.elements[0],G.__data[1]=z.elements[1],G.__data[2]=z.elements[2],G.__data[3]=0,G.__data[4]=z.elements[3],G.__data[5]=z.elements[4],G.__data[6]=z.elements[5],G.__data[7]=0,G.__data[8]=z.elements[6],G.__data[9]=z.elements[7],G.__data[10]=z.elements[8],G.__data[11]=0):(z.toArray(G.__data,ut),ut+=I.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,K,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(C,L,U,V){const F=C.value,N=L+"_"+U;if(V[N]===void 0)return typeof F=="number"||typeof F=="boolean"?V[N]=F:V[N]=F.clone(),!0;{const b=V[N];if(typeof F=="number"||typeof F=="boolean"){if(b!==F)return V[N]=F,!0}else if(b.equals(F)===!1)return b.copy(F),!0}return!1}function T(C){const L=C.uniforms;let U=0;const V=16;for(let N=0,b=L.length;N<b;N++){const D=Array.isArray(L[N])?L[N]:[L[N]];for(let st=0,G=D.length;st<G;st++){const K=D[st],rt=Array.isArray(K.value)?K.value:[K.value];for(let ut=0,et=rt.length;ut<et;ut++){const z=rt[ut],I=w(z),ct=U%V,pt=ct%I.boundary,bt=ct+pt;U+=pt,bt!==0&&V-bt<I.storage&&(U+=V-bt),K.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=U,U+=I.storage}}}const F=U%V;return F>0&&(U+=V-F),C.__size=U,C.__cache={},this}function w(C){const L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=48,L.storage=48):C.isMatrix4?(L.boundary=64,L.storage=64):C.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ie("WebGLRenderer: Unsupported uniform value type.",C),L}function y(C){const L=C.target;L.removeEventListener("dispose",y);const U=d.indexOf(L.__bindingPointIndex);d.splice(U,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function x(){for(const C in l)o.deleteBuffer(l[C]);d=[],l={},c={}}return{bind:m,update:h,dispose:x}}const qT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function YT(){return zi===null&&(zi=new Iy(qT,16,16,Ls,va),zi.name="DFG_LUT",zi.minFilter=wn,zi.magFilter=wn,zi.wrapS=ma,zi.wrapT=ma,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class ZT{constructor(e={}){const{canvas:i=gy(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:g=!1,outputBufferType:M=mi}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=d;const w=M,y=new Set([Gh,Hh,Ih]),x=new Set([mi,Vi,Go,Vo,Bh,Fh]),C=new Uint32Array(4),L=new Int32Array(4);let U=null,V=null;const F=[],N=[];let b=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let st=!1;this._outputColorSpace=hi;let G=0,K=0,rt=null,ut=-1,et=null;const z=new nn,I=new nn;let ct=null;const pt=new Oe(0);let bt=0,B=i.width,Y=i.height,vt=1,Rt=null,Bt=null;const it=new nn(0,0,B,Y),xt=new nn(0,0,B,Y);let Tt=!1;const kt=new lv;let Kt=!1,$t=!1;const Ke=new $e,_e=new Q,pe=new nn,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Ze(){return rt===null?vt:1}let k=r;function We(R,W){return i.getContext(R,W)}try{const R={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:S};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Ph}`),i.addEventListener("webglcontextlost",It,!1),i.addEventListener("webglcontextrestored",ne,!1),i.addEventListener("webglcontextcreationerror",Pe,!1),k===null){const W="webgl2";if(k=We(W,R),k===null)throw We(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Ce("WebGLRenderer: "+R.message),R}let Me,Le,jt,P,E,q,mt,St,dt,Xt,wt,Zt,te,Et,yt,Ot,Nt,Pt,ce,j,Ct,At,zt;function Mt(){Me=new Zb(k),Me.init(),Ct=new IT(k,Me),Le=new Gb(k,Me,e,Ct),jt=new BT(k,Me),Le.reversedDepthBuffer&&g&&jt.buffers.depth.setReversed(!0),P=new Jb(k),E=new ET,q=new FT(k,Me,jt,E,Le,Ct,P),mt=new Yb(D),St=new iM(k),At=new Ib(k,St),dt=new Kb(k,St,P,At),Xt=new t1(k,dt,St,At,P),Pt=new $b(k,Le,q),yt=new Vb(E),wt=new MT(D,mt,Me,Le,At,yt),Zt=new WT(D,E),te=new TT,Et=new UT(Me),Nt=new Fb(D,mt,jt,Xt,T,m),Ot=new zT(D,Xt,Le),zt=new jT(k,P,Le,jt),ce=new Hb(k,Me,P),j=new Qb(k,Me,P),P.programs=wt.programs,D.capabilities=Le,D.extensions=Me,D.properties=E,D.renderLists=te,D.shadowMap=Ot,D.state=jt,D.info=P}Mt(),w!==mi&&(b=new n1(w,i.width,i.height,l,c));const ft=new kT(D,k);this.xr=ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=Me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(R){R!==void 0&&(vt=R,this.setSize(B,Y,!1))},this.getSize=function(R){return R.set(B,Y)},this.setSize=function(R,W,ot=!0){if(ft.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,Y=W,i.width=Math.floor(R*vt),i.height=Math.floor(W*vt),ot===!0&&(i.style.width=R+"px",i.style.height=W+"px"),b!==null&&b.setSize(i.width,i.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(B*vt,Y*vt).floor()},this.setDrawingBufferSize=function(R,W,ot){B=R,Y=W,vt=ot,i.width=Math.floor(R*ot),i.height=Math.floor(W*ot),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(w===mi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(it)},this.setViewport=function(R,W,ot,nt){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,W,ot,nt),jt.viewport(z.copy(it).multiplyScalar(vt).round())},this.getScissor=function(R){return R.copy(xt)},this.setScissor=function(R,W,ot,nt){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,W,ot,nt),jt.scissor(I.copy(xt).multiplyScalar(vt).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(R){jt.setScissorTest(Tt=R)},this.setOpaqueSort=function(R){Rt=R},this.setTransparentSort=function(R){Bt=R},this.getClearColor=function(R){return R.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ot=!0){let nt=0;if(R){let J=!1;if(rt!==null){const Dt=rt.texture.format;J=y.has(Dt)}if(J){const Dt=rt.texture.type,Ft=x.has(Dt),Ut=Nt.getClearColor(),Wt=Nt.getClearAlpha(),Yt=Ut.r,ee=Ut.g,re=Ut.b;Ft?(C[0]=Yt,C[1]=ee,C[2]=re,C[3]=Wt,k.clearBufferuiv(k.COLOR,0,C)):(L[0]=Yt,L[1]=ee,L[2]=re,L[3]=Wt,k.clearBufferiv(k.COLOR,0,L))}else nt|=k.COLOR_BUFFER_BIT}W&&(nt|=k.DEPTH_BUFFER_BIT),ot&&(nt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&k.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",It,!1),i.removeEventListener("webglcontextrestored",ne,!1),i.removeEventListener("webglcontextcreationerror",Pe,!1),Nt.dispose(),te.dispose(),Et.dispose(),E.dispose(),mt.dispose(),Xt.dispose(),At.dispose(),zt.dispose(),wt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Nr),ft.removeEventListener("sessionend",Or),Di.stop()};function It(R){R.preventDefault(),W0("WebGLRenderer: Context Lost."),st=!0}function ne(){W0("WebGLRenderer: Context Restored."),st=!1;const R=P.autoReset,W=Ot.enabled,ot=Ot.autoUpdate,nt=Ot.needsUpdate,J=Ot.type;Mt(),P.autoReset=R,Ot.enabled=W,Ot.autoUpdate=ot,Ot.needsUpdate=nt,Ot.type=J}function Pe(R){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ee(R){const W=R.target;W.removeEventListener("dispose",Ee),Dn(W)}function Dn(R){_i(R),E.remove(R)}function _i(R){const W=E.get(R).programs;W!==void 0&&(W.forEach(function(ot){wt.releaseProgram(ot)}),R.isShaderMaterial&&wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ot,nt,J,Dt){W===null&&(W=we);const Ft=J.isMesh&&J.matrixWorld.determinant()<0,Ut=Qo(R,W,ot,nt,J);jt.setMaterial(nt,Ft);let Wt=ot.index,Yt=1;if(nt.wireframe===!0){if(Wt=dt.getWireframeAttribute(ot),Wt===void 0)return;Yt=2}const ee=ot.drawRange,re=ot.attributes.position;let Ht=ee.start*Yt,ue=(ee.start+ee.count)*Yt;Dt!==null&&(Ht=Math.max(Ht,Dt.start*Yt),ue=Math.min(ue,(Dt.start+Dt.count)*Yt)),Wt!==null?(Ht=Math.max(Ht,0),ue=Math.min(ue,Wt.count)):re!=null&&(Ht=Math.max(Ht,0),ue=Math.min(ue,re.count));const je=ue-Ht;if(je<0||je===1/0)return;At.setup(J,nt,Ut,ot,Wt);let qe,Te=ce;if(Wt!==null&&(qe=St.get(Wt),Te=j,Te.setIndex(qe)),J.isMesh)nt.wireframe===!0?(jt.setLineWidth(nt.wireframeLinewidth*Ze()),Te.setMode(k.LINES)):Te.setMode(k.TRIANGLES);else if(J.isLine){let hn=nt.linewidth;hn===void 0&&(hn=1),jt.setLineWidth(hn*Ze()),J.isLineSegments?Te.setMode(k.LINES):J.isLineLoop?Te.setMode(k.LINE_LOOP):Te.setMode(k.LINE_STRIP)}else J.isPoints?Te.setMode(k.POINTS):J.isSprite&&Te.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)kc("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const hn=J._multiDrawStarts,Vt=J._multiDrawCounts,Un=J._multiDrawCount,ae=Wt?St.get(Wt).bytesPerElement:1,Ln=E.get(nt).currentProgram.getUniforms();for(let qn=0;qn<Un;qn++)Ln.setValue(k,"_gl_DrawID",qn),Te.render(hn[qn]/ae,Vt[qn])}else if(J.isInstancedMesh)Te.renderInstances(Ht,je,J.count);else if(ot.isInstancedBufferGeometry){const hn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Vt=Math.min(ot.instanceCount,hn);Te.renderInstances(Ht,je,Vt)}else Te.render(Ht,je)};function Is(R,W,ot){R.transparent===!0&&R.side===pa&&R.forceSinglePass===!1?(R.side=jn,R.needsUpdate=!0,ya(R,W,ot),R.side=er,R.needsUpdate=!0,ya(R,W,ot),R.side=pa):ya(R,W,ot)}this.compile=function(R,W,ot=null){ot===null&&(ot=R),V=Et.get(ot),V.init(W),N.push(V),ot.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(V.pushLight(J),J.castShadow&&V.pushShadow(J))}),R!==ot&&R.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(V.pushLight(J),J.castShadow&&V.pushShadow(J))}),V.setupLights();const nt=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Dt=J.material;if(Dt)if(Array.isArray(Dt))for(let Ft=0;Ft<Dt.length;Ft++){const Ut=Dt[Ft];Is(Ut,ot,J),nt.add(Ut)}else Is(Dt,ot,J),nt.add(Dt)}),V=N.pop(),nt},this.compileAsync=function(R,W,ot=null){const nt=this.compile(R,W,ot);return new Promise(J=>{function Dt(){if(nt.forEach(function(Ft){E.get(Ft).currentProgram.isReady()&&nt.delete(Ft)}),nt.size===0){J(R);return}setTimeout(Dt,10)}Me.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Lr=null;function Yo(R){Lr&&Lr(R)}function Nr(){Di.stop()}function Or(){Di.start()}const Di=new gv;Di.setAnimationLoop(Yo),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){Lr=R,ft.setAnimationLoop(R),R===null?Di.stop():Di.start()},ft.addEventListener("sessionstart",Nr),ft.addEventListener("sessionend",Or),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(st===!0)return;const ot=ft.enabled===!0&&ft.isPresenting===!0,nt=b!==null&&(rt===null||ot)&&b.begin(D,rt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(W),W=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,W,rt),V=Et.get(R,N.length),V.init(W),N.push(V),Ke.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),kt.setFromProjectionMatrix(Ke,Ii,W.reversedDepth),$t=this.localClippingEnabled,Kt=yt.init(this.clippingPlanes,$t),U=te.get(R,F.length),U.init(),F.push(U),ft.enabled===!0&&ft.isPresenting===!0){const Ft=D.xr.getDepthSensingMesh();Ft!==null&&Pr(Ft,W,-1/0,D.sortObjects)}Pr(R,W,0,D.sortObjects),U.finish(),D.sortObjects===!0&&U.sort(Rt,Bt),oe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,oe&&Nt.addToRenderList(U,R),this.info.render.frame++,Kt===!0&&yt.beginShadows();const J=V.state.shadowsArray;if(Ot.render(J,R,W),Kt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(nt&&b.hasRenderPass())===!1){const Ft=U.opaque,Ut=U.transmissive;if(V.setupLights(),W.isArrayCamera){const Wt=W.cameras;if(Ut.length>0)for(let Yt=0,ee=Wt.length;Yt<ee;Yt++){const re=Wt[Yt];an(Ft,Ut,R,re)}oe&&Nt.render(R);for(let Yt=0,ee=Wt.length;Yt<ee;Yt++){const re=Wt[Yt];vi(U,R,re,re.viewport)}}else Ut.length>0&&an(Ft,Ut,R,W),oe&&Nt.render(R),vi(U,R,W)}rt!==null&&K===0&&(q.updateMultisampleRenderTarget(rt),q.updateRenderTargetMipmap(rt)),nt&&b.end(D),R.isScene===!0&&R.onAfterRender(D,R,W),At.resetDefaultState(),ut=-1,et=null,N.pop(),N.length>0?(V=N[N.length-1],Kt===!0&&yt.setGlobalState(D.clippingPlanes,V.state.camera)):V=null,F.pop(),F.length>0?U=F[F.length-1]:U=null};function Pr(R,W,ot,nt){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)V.pushLight(R),R.castShadow&&V.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||kt.intersectsSprite(R)){nt&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ke);const Ft=Xt.update(R),Ut=R.material;Ut.visible&&U.push(R,Ft,Ut,ot,pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||kt.intersectsObject(R))){const Ft=Xt.update(R),Ut=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),pe.copy(Ft.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(Ke)),Array.isArray(Ut)){const Wt=Ft.groups;for(let Yt=0,ee=Wt.length;Yt<ee;Yt++){const re=Wt[Yt],Ht=Ut[re.materialIndex];Ht&&Ht.visible&&U.push(R,Ft,Ht,ot,pe.z,re)}}else Ut.visible&&U.push(R,Ft,Ut,ot,pe.z,null)}}const Dt=R.children;for(let Ft=0,Ut=Dt.length;Ft<Ut;Ft++)Pr(Dt[Ft],W,ot,nt)}function vi(R,W,ot,nt){const{opaque:J,transmissive:Dt,transparent:Ft}=R;V.setupLightsView(ot),Kt===!0&&yt.setGlobalState(D.clippingPlanes,ot),nt&&jt.viewport(z.copy(nt)),J.length>0&&dn(J,W,ot),Dt.length>0&&dn(Dt,W,ot),Ft.length>0&&dn(Ft,W,ot),jt.buffers.depth.setTest(!0),jt.buffers.depth.setMask(!0),jt.buffers.color.setMask(!0),jt.setPolygonOffset(!1)}function an(R,W,ot,nt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(V.state.transmissionRenderTarget[nt.id]===void 0){const Ht=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");V.state.transmissionRenderTarget[nt.id]=new Gi(1,1,{generateMipmaps:!0,type:Ht?va:mi,minFilter:wr,samples:Math.max(4,Le.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace})}const Dt=V.state.transmissionRenderTarget[nt.id],Ft=nt.viewport||z;Dt.setSize(Ft.z*D.transmissionResolutionScale,Ft.w*D.transmissionResolutionScale);const Ut=D.getRenderTarget(),Wt=D.getActiveCubeFace(),Yt=D.getActiveMipmapLevel();D.setRenderTarget(Dt),D.getClearColor(pt),bt=D.getClearAlpha(),bt<1&&D.setClearColor(16777215,.5),D.clear(),oe&&Nt.render(ot);const ee=D.toneMapping;D.toneMapping=Hi;const re=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),V.setupLightsView(nt),Kt===!0&&yt.setGlobalState(D.clippingPlanes,nt),dn(R,ot,nt),q.updateMultisampleRenderTarget(Dt),q.updateRenderTargetMipmap(Dt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ue=0,je=W.length;ue<je;ue++){const qe=W[ue],{object:Te,geometry:hn,material:Vt,group:Un}=qe;if(Vt.side===pa&&Te.layers.test(nt.layers)){const ae=Vt.side;Vt.side=jn,Vt.needsUpdate=!0,Xi(Te,ot,nt,hn,Vt,Un),Vt.side=ae,Vt.needsUpdate=!0,Ht=!0}}Ht===!0&&(q.updateMultisampleRenderTarget(Dt),q.updateRenderTargetMipmap(Dt))}D.setRenderTarget(Ut,Wt,Yt),D.setClearColor(pt,bt),re!==void 0&&(nt.viewport=re),D.toneMapping=ee}function dn(R,W,ot){const nt=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Dt=R.length;J<Dt;J++){const Ft=R[J],{object:Ut,geometry:Wt,group:Yt}=Ft;let ee=Ft.material;ee.allowOverride===!0&&nt!==null&&(ee=nt),Ut.layers.test(ot.layers)&&Xi(Ut,W,ot,Wt,ee,Yt)}}function Xi(R,W,ot,nt,J,Dt){R.onBeforeRender(D,W,ot,nt,J,Dt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(D,W,ot,nt,R,Dt),J.transparent===!0&&J.side===pa&&J.forceSinglePass===!1?(J.side=jn,J.needsUpdate=!0,D.renderBufferDirect(ot,W,nt,J,R,Dt),J.side=er,J.needsUpdate=!0,D.renderBufferDirect(ot,W,nt,J,R,Dt),J.side=pa):D.renderBufferDirect(ot,W,nt,J,R,Dt),R.onAfterRender(D,W,ot,nt,J,Dt)}function ya(R,W,ot){W.isScene!==!0&&(W=we);const nt=E.get(R),J=V.state.lights,Dt=V.state.shadowsArray,Ft=J.state.version,Ut=wt.getParameters(R,J.state,Dt,W,ot),Wt=wt.getProgramCacheKey(Ut);let Yt=nt.programs;nt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,nt.fog=W.fog;const ee=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;nt.envMap=mt.get(R.envMap||nt.environment,ee),nt.envMapRotation=nt.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",Ee),Yt=new Map,nt.programs=Yt);let re=Yt.get(Wt);if(re!==void 0){if(nt.currentProgram===re&&nt.lightsStateVersion===Ft)return Ko(R,Ut),re}else Ut.uniforms=wt.getUniforms(R),R.onBeforeCompile(Ut,D),re=wt.acquireProgram(Ut,Wt),Yt.set(Wt,re),nt.uniforms=Ut.uniforms;const Ht=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=yt.uniform),Ko(R,Ut),nt.needsLights=Hs(R),nt.lightsStateVersion=Ft,nt.needsLights&&(Ht.ambientLightColor.value=J.state.ambient,Ht.lightProbe.value=J.state.probe,Ht.directionalLights.value=J.state.directional,Ht.directionalLightShadows.value=J.state.directionalShadow,Ht.spotLights.value=J.state.spot,Ht.spotLightShadows.value=J.state.spotShadow,Ht.rectAreaLights.value=J.state.rectArea,Ht.ltc_1.value=J.state.rectAreaLTC1,Ht.ltc_2.value=J.state.rectAreaLTC2,Ht.pointLights.value=J.state.point,Ht.pointLightShadows.value=J.state.pointShadow,Ht.hemisphereLights.value=J.state.hemi,Ht.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ht.spotLightMatrix.value=J.state.spotLightMatrix,Ht.spotLightMap.value=J.state.spotLightMap,Ht.pointShadowMatrix.value=J.state.pointShadowMatrix),nt.currentProgram=re,nt.uniformsList=null,re}function Zo(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=Ic.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Ko(R,W){const ot=E.get(R);ot.outputColorSpace=W.outputColorSpace,ot.batching=W.batching,ot.batchingColor=W.batchingColor,ot.instancing=W.instancing,ot.instancingColor=W.instancingColor,ot.instancingMorph=W.instancingMorph,ot.skinning=W.skinning,ot.morphTargets=W.morphTargets,ot.morphNormals=W.morphNormals,ot.morphColors=W.morphColors,ot.morphTargetsCount=W.morphTargetsCount,ot.numClippingPlanes=W.numClippingPlanes,ot.numIntersection=W.numClipIntersection,ot.vertexAlphas=W.vertexAlphas,ot.vertexTangents=W.vertexTangents,ot.toneMapping=W.toneMapping}function Qo(R,W,ot,nt,J){W.isScene!==!0&&(W=we),q.resetTextureUnits();const Dt=W.fog,Ft=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?W.environment:null,Ut=rt===null?D.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ns,Wt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Yt=mt.get(nt.envMap||Ft,Wt),ee=nt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,re=!!ot.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ht=!!ot.morphAttributes.position,ue=!!ot.morphAttributes.normal,je=!!ot.morphAttributes.color;let qe=Hi;nt.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(qe=D.toneMapping);const Te=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,hn=Te!==void 0?Te.length:0,Vt=E.get(nt),Un=V.state.lights;if(Kt===!0&&($t===!0||R!==et)){const sn=R===et&&nt.id===ut;yt.setState(nt,R,sn)}let ae=!1;nt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Un.state.version||Vt.outputColorSpace!==Ut||J.isBatchedMesh&&Vt.batching===!1||!J.isBatchedMesh&&Vt.batching===!0||J.isBatchedMesh&&Vt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Vt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Vt.instancing===!1||!J.isInstancedMesh&&Vt.instancing===!0||J.isSkinnedMesh&&Vt.skinning===!1||!J.isSkinnedMesh&&Vt.skinning===!0||J.isInstancedMesh&&Vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Vt.instancingMorph===!1&&J.morphTexture!==null||Vt.envMap!==Yt||nt.fog===!0&&Vt.fog!==Dt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==yt.numPlanes||Vt.numIntersection!==yt.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==re||Vt.morphTargets!==Ht||Vt.morphNormals!==ue||Vt.morphColors!==je||Vt.toneMapping!==qe||Vt.morphTargetsCount!==hn)&&(ae=!0):(ae=!0,Vt.__version=nt.version);let Ln=Vt.currentProgram;ae===!0&&(Ln=ya(nt,W,J));let qn=!1,xi=!1,Yn=!1;const Ne=Ln.getUniforms(),rn=Vt.uniforms;if(jt.useProgram(Ln.program)&&(qn=!0,xi=!0,Yn=!0),nt.id!==ut&&(ut=nt.id,xi=!0),qn||et!==R){jt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ne.setValue(k,"projectionMatrix",R.projectionMatrix),Ne.setValue(k,"viewMatrix",R.matrixWorldInverse);const Si=Ne.map.cameraPosition;Si!==void 0&&Si.setValue(k,_e.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&Ne.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ne.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),et!==R&&(et=R,xi=!0,Yn=!0)}if(Vt.needsLights&&(Un.state.directionalShadowMap.length>0&&Ne.setValue(k,"directionalShadowMap",Un.state.directionalShadowMap,q),Un.state.spotShadowMap.length>0&&Ne.setValue(k,"spotShadowMap",Un.state.spotShadowMap,q),Un.state.pointShadowMap.length>0&&Ne.setValue(k,"pointShadowMap",Un.state.pointShadowMap,q)),J.isSkinnedMesh){Ne.setOptional(k,J,"bindMatrix"),Ne.setOptional(k,J,"bindMatrixInverse");const sn=J.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ne.setValue(k,"boneTexture",sn.boneTexture,q))}J.isBatchedMesh&&(Ne.setOptional(k,J,"batchingTexture"),Ne.setValue(k,"batchingTexture",J._matricesTexture,q),Ne.setOptional(k,J,"batchingIdTexture"),Ne.setValue(k,"batchingIdTexture",J._indirectTexture,q),Ne.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&Ne.setValue(k,"batchingColorTexture",J._colorsTexture,q));const Nn=ot.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Pt.update(J,ot,Ln),(xi||Vt.receiveShadow!==J.receiveShadow)&&(Vt.receiveShadow=J.receiveShadow,Ne.setValue(k,"receiveShadow",J.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&W.environment!==null&&(rn.envMapIntensity.value=W.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=YT()),xi&&(Ne.setValue(k,"toneMappingExposure",D.toneMappingExposure),Vt.needsLights&&nr(rn,Yn),Dt&&nt.fog===!0&&Zt.refreshFogUniforms(rn,Dt),Zt.refreshMaterialUniforms(rn,nt,vt,Y,V.state.transmissionRenderTarget[R.id]),Ic.upload(k,Zo(Vt),rn,q)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Ic.upload(k,Zo(Vt),rn,q),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ne.setValue(k,"center",J.center),Ne.setValue(k,"modelViewMatrix",J.modelViewMatrix),Ne.setValue(k,"normalMatrix",J.normalMatrix),Ne.setValue(k,"modelMatrix",J.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const sn=nt.uniformsGroups;for(let Si=0,Wi=sn.length;Si<Wi;Si++){const zr=sn[Si];zt.update(zr,Ln),zt.bind(zr,Ln)}}return Ln}function nr(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Hs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(R,W,ot){const nt=E.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),E.get(R.texture).__webglTexture=W,E.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ot,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const ot=E.get(R);ot.__webglFramebuffer=W,ot.__useDefaultFramebuffer=W===void 0};const Ma=k.createFramebuffer();this.setRenderTarget=function(R,W=0,ot=0){rt=R,G=W,K=ot;let nt=null,J=!1,Dt=!1;if(R){const Ut=E.get(R);if(Ut.__useDefaultFramebuffer!==void 0){jt.bindFramebuffer(k.FRAMEBUFFER,Ut.__webglFramebuffer),z.copy(R.viewport),I.copy(R.scissor),ct=R.scissorTest,jt.viewport(z),jt.scissor(I),jt.setScissorTest(ct),ut=-1;return}else if(Ut.__webglFramebuffer===void 0)q.setupRenderTarget(R);else if(Ut.__hasExternalTextures)q.rebindTextures(R,E.get(R.texture).__webglTexture,E.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ee=R.depthTexture;if(Ut.__boundDepthTexture!==ee){if(ee!==null&&E.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Dt=!0);const Yt=E.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?nt=Yt[W][ot]:nt=Yt[W],J=!0):R.samples>0&&q.useMultisampledRTT(R)===!1?nt=E.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?nt=Yt[ot]:nt=Yt,z.copy(R.viewport),I.copy(R.scissor),ct=R.scissorTest}else z.copy(it).multiplyScalar(vt).floor(),I.copy(xt).multiplyScalar(vt).floor(),ct=Tt;if(ot!==0&&(nt=Ma),jt.bindFramebuffer(k.FRAMEBUFFER,nt)&&jt.drawBuffers(R,nt),jt.viewport(z),jt.scissor(I),jt.setScissorTest(ct),J){const Ut=E.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ut.__webglTexture,ot)}else if(Dt){const Ut=W;for(let Wt=0;Wt<R.textures.length;Wt++){const Yt=E.get(R.textures[Wt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,ot,Ut)}}else if(R!==null&&ot!==0){const Ut=E.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,ot)}ut=-1},this.readRenderTargetPixels=function(R,W,ot,nt,J,Dt,Ft,Ut=0){if(!(R&&R.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Wt=Wt[Ft]),Wt){jt.bindFramebuffer(k.FRAMEBUFFER,Wt);try{const Yt=R.textures[Ut],ee=Yt.format,re=Yt.type;if(R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut),!Le.textureFormatReadable(ee)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(re)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-nt&&ot>=0&&ot<=R.height-J&&k.readPixels(W,ot,nt,J,Ct.convert(ee),Ct.convert(re),Dt)}finally{const Yt=rt!==null?E.get(rt).__webglFramebuffer:null;jt.bindFramebuffer(k.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(R,W,ot,nt,J,Dt,Ft,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=E.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(Wt=Wt[Ft]),Wt)if(W>=0&&W<=R.width-nt&&ot>=0&&ot<=R.height-J){jt.bindFramebuffer(k.FRAMEBUFFER,Wt);const Yt=R.textures[Ut],ee=Yt.format,re=Yt.type;if(R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut),!Le.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ht),k.bufferData(k.PIXEL_PACK_BUFFER,Dt.byteLength,k.STREAM_READ),k.readPixels(W,ot,nt,J,Ct.convert(ee),Ct.convert(re),0);const ue=rt!==null?E.get(rt).__webglFramebuffer:null;jt.bindFramebuffer(k.FRAMEBUFFER,ue);const je=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _y(k,je,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ht),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Dt),k.deleteBuffer(Ht),k.deleteSync(je),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ot=0){const nt=Math.pow(2,-ot),J=Math.floor(R.image.width*nt),Dt=Math.floor(R.image.height*nt),Ft=W!==null?W.x:0,Ut=W!==null?W.y:0;q.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,Ft,Ut,J,Dt),jt.unbindTexture()};const Ea=k.createFramebuffer(),ir=k.createFramebuffer();this.copyTextureToTexture=function(R,W,ot=null,nt=null,J=0,Dt=0){let Ft,Ut,Wt,Yt,ee,re,Ht,ue,je;const qe=R.isCompressedTexture?R.mipmaps[Dt]:R.image;if(ot!==null)Ft=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,Wt=ot.isBox3?ot.max.z-ot.min.z:1,Yt=ot.min.x,ee=ot.min.y,re=ot.isBox3?ot.min.z:0;else{const rn=Math.pow(2,-J);Ft=Math.floor(qe.width*rn),Ut=Math.floor(qe.height*rn),R.isDataArrayTexture?Wt=qe.depth:R.isData3DTexture?Wt=Math.floor(qe.depth*rn):Wt=1,Yt=0,ee=0,re=0}nt!==null?(Ht=nt.x,ue=nt.y,je=nt.z):(Ht=0,ue=0,je=0);const Te=Ct.convert(W.format),hn=Ct.convert(W.type);let Vt;W.isData3DTexture?(q.setTexture3D(W,0),Vt=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(q.setTexture2DArray(W,0),Vt=k.TEXTURE_2D_ARRAY):(q.setTexture2D(W,0),Vt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const Un=k.getParameter(k.UNPACK_ROW_LENGTH),ae=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ln=k.getParameter(k.UNPACK_SKIP_PIXELS),qn=k.getParameter(k.UNPACK_SKIP_ROWS),xi=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,qe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,qe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Yt),k.pixelStorei(k.UNPACK_SKIP_ROWS,ee),k.pixelStorei(k.UNPACK_SKIP_IMAGES,re);const Yn=R.isDataArrayTexture||R.isData3DTexture,Ne=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const rn=E.get(R),Nn=E.get(W),sn=E.get(rn.__renderTarget),Si=E.get(Nn.__renderTarget);jt.bindFramebuffer(k.READ_FRAMEBUFFER,sn.__webglFramebuffer),jt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let Wi=0;Wi<Wt;Wi++)Yn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,E.get(R).__webglTexture,J,re+Wi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,E.get(W).__webglTexture,Dt,je+Wi)),k.blitFramebuffer(Yt,ee,Ft,Ut,Ht,ue,Ft,Ut,k.DEPTH_BUFFER_BIT,k.NEAREST);jt.bindFramebuffer(k.READ_FRAMEBUFFER,null),jt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||E.has(R)){const rn=E.get(R),Nn=E.get(W);jt.bindFramebuffer(k.READ_FRAMEBUFFER,Ea),jt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ir);for(let sn=0;sn<Wt;sn++)Yn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,J,re+sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,J),Ne?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nn.__webglTexture,Dt,je+sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Nn.__webglTexture,Dt),J!==0?k.blitFramebuffer(Yt,ee,Ft,Ut,Ht,ue,Ft,Ut,k.COLOR_BUFFER_BIT,k.NEAREST):Ne?k.copyTexSubImage3D(Vt,Dt,Ht,ue,je+sn,Yt,ee,Ft,Ut):k.copyTexSubImage2D(Vt,Dt,Ht,ue,Yt,ee,Ft,Ut);jt.bindFramebuffer(k.READ_FRAMEBUFFER,null),jt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ne?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Vt,Dt,Ht,ue,je,Ft,Ut,Wt,Te,hn,qe.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(Vt,Dt,Ht,ue,je,Ft,Ut,Wt,Te,qe.data):k.texSubImage3D(Vt,Dt,Ht,ue,je,Ft,Ut,Wt,Te,hn,qe):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Dt,Ht,ue,Ft,Ut,Te,hn,qe.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Dt,Ht,ue,qe.width,qe.height,Te,qe.data):k.texSubImage2D(k.TEXTURE_2D,Dt,Ht,ue,Ft,Ut,Te,hn,qe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Un),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ln),k.pixelStorei(k.UNPACK_SKIP_ROWS,qn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,xi),Dt===0&&W.generateMipmaps&&k.generateMipmap(Vt),jt.unbindTexture()},this.initRenderTarget=function(R){E.get(R).__webglFramebuffer===void 0&&q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?q.setTextureCube(R,0):R.isData3DTexture?q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?q.setTexture2DArray(R,0):q.setTexture2D(R,0),jt.unbindTexture()},this.resetState=function(){G=0,K=0,rt=null,jt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=be._getDrawingBufferColorSpace(e),i.unpackColorSpace=be._getUnpackColorSpace()}}const KT=()=>O.jsx("style",{children:`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600&display=swap');
    *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
    :root {
      --bg:#020913; --bg2:#050F1C; --card:#0A1929; --card2:#0D2040;
      --cyan:#00D4FF; --teal:#00FFB3; --blue:#2563EB; --purple:#8B5CF6;
      --text:#E2F0FF; --muted:rgba(180,210,255,0.5);
      --border:rgba(0,212,255,0.12); --border2:rgba(0,212,255,0.28);
    }
    html { scroll-behavior:smooth; overflow-x:hidden; }
    body { background:var(--bg); color:var(--text); font-family:'Outfit',sans-serif; overflow-x:hidden; }
    ::-webkit-scrollbar { width:3px; }
    ::-webkit-scrollbar-track { background:var(--bg); }
    ::-webkit-scrollbar-thumb { background:linear-gradient(var(--cyan),var(--teal)); border-radius:2px; }
    ::selection { background:rgba(0,212,255,0.25); }
    .mono { font-family:'JetBrains Mono',monospace; }

    @keyframes fadeUp    { from{opacity:0;transform:translateY(50px)} to{opacity:1;transform:translateY(0)} }
    @keyframes slideLeft { from{opacity:0;transform:translateX(50px)} to{opacity:1;transform:translateX(0)} }
    @keyframes floatY    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes pulseGlow { 0%,100%{box-shadow:0 0 6px currentColor} 50%{box-shadow:0 0 20px currentColor,0 0 40px currentColor} }
    @keyframes rotateSlow{ to{transform:rotate(360deg)} }
    @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes dataFlow  { 0%{stroke-dashoffset:200;opacity:0} 15%{opacity:1} 85%{opacity:1} 100%{stroke-dashoffset:0;opacity:0} }
    @keyframes nodePulse { 0%,100%{r:5;opacity:.7} 50%{r:8;opacity:1} }
    @keyframes scanPulse { 0%,100%{opacity:.04} 50%{opacity:.08} }

    .animate-float { animation:floatY 5s ease-in-out infinite; }
    .cursor { display:inline-block;width:2px;height:1em;background:var(--cyan);margin-left:3px;animation:blink 1s infinite;vertical-align:text-bottom; }

    .reveal,.reveal-l,.reveal-r {
      opacity:0;transition:opacity .7s ease,transform .7s ease;
    }
    .reveal { transform:translateY(40px); }
    .reveal-l { transform:translateX(-40px); }
    .reveal-r { transform:translateX(40px); }
    .reveal.vis,.reveal-l.vis,.reveal-r.vis { opacity:1;transform:none; }

    .grad { background:linear-gradient(135deg,#00D4FF 0%,#00FFB3 45%,#2563EB 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }

    .btn-p {
      display:inline-flex;align-items:center;gap:8px;
      padding:13px 30px;background:linear-gradient(135deg,#00D4FF,#00FFB3);
      color:#020913;font-weight:700;font-size:.85rem;letter-spacing:.03em;
      border:none;border-radius:6px;cursor:pointer;text-decoration:none;
      transition:all .3s ease;position:relative;overflow:hidden;
    }
    .btn-p:hover { box-shadow:0 0 30px rgba(0,212,255,.5),0 0 60px rgba(0,255,179,.2);transform:translateY(-2px); }

    .btn-o {
      display:inline-flex;align-items:center;gap:8px;
      padding:12px 30px;background:transparent;color:var(--cyan);
      font-weight:600;font-size:.85rem;border:1px solid rgba(0,212,255,.4);border-radius:6px;
      cursor:pointer;text-decoration:none;transition:all .3s ease;
    }
    .btn-o:hover { background:rgba(0,212,255,.08);border-color:var(--cyan);transform:translateY(-2px); }

    .btn-g {
      display:inline-flex;align-items:center;gap:6px;
      padding:8px 18px;background:rgba(0,212,255,.06);color:var(--cyan);
      font-size:.78rem;border:1px solid rgba(0,212,255,.2);border-radius:4px;
      cursor:pointer;text-decoration:none;transition:all .2s;
    }
    .btn-g:hover { background:rgba(0,212,255,.12);border-color:rgba(0,212,255,.4); }

    .card {
      background:var(--card);border:1px solid var(--border);border-radius:14px;
      transition:transform .3s,box-shadow .3s,border-color .3s;
    }
    .card:hover { transform:translateY(-5px);box-shadow:0 20px 50px rgba(0,0,0,.4),0 0 30px rgba(0,212,255,.07);border-color:var(--border2); }

    .nav-a {
      position:relative;color:var(--muted);text-decoration:none;
      font-size:.8rem;font-weight:500;letter-spacing:.04em;
      transition:color .2s;font-family:'JetBrains Mono',monospace;
    }
    .nav-a::after { content:'';position:absolute;bottom:-3px;left:0;width:0;height:1px;background:var(--cyan);transition:width .3s; }
    .nav-a:hover,.nav-a.on { color:var(--cyan); }
    .nav-a:hover::after,.nav-a.on::after { width:100%; }

    .s-label {
      font-family:'JetBrains Mono',monospace;font-size:.68rem;font-weight:500;
      color:var(--teal);letter-spacing:.25em;text-transform:uppercase;
      display:flex;align-items:center;gap:12px;
    }
    .s-label::before { content:'';display:block;width:30px;height:1px;background:var(--teal); }

    .stag {
      display:inline-flex;align-items:center;
      padding:4px 12px;border-radius:20px;
      background:rgba(0,212,255,.05);border:1px solid rgba(0,212,255,.15);
      font-family:'JetBrains Mono',monospace;font-size:.7rem;color:var(--cyan);
      transition:all .2s;
    }
    .stag:hover { background:rgba(0,212,255,.1);border-color:rgba(0,212,255,.4);box-shadow:0 0 10px rgba(0,212,255,.12); }

    .ptrack { height:3px;background:rgba(0,212,255,.1);border-radius:2px;overflow:hidden; }
    .pfill {
      height:100%;border-radius:2px;
      background:linear-gradient(90deg,var(--cyan),var(--teal));
      box-shadow:0 0 8px rgba(0,212,255,.5);
      transition:width 1.4s cubic-bezier(.34,1.56,.64,1);
    }

    .grid-bg {
      position:absolute;inset:0;pointer-events:none;
      background-image:linear-gradient(rgba(0,212,255,.025) 1px,transparent 1px),
                       linear-gradient(90deg,rgba(0,212,255,.025) 1px,transparent 1px);
      background-size:60px 60px;
    }
    .noise {
      position:fixed;inset:0;pointer-events:none;z-index:1;opacity:.018;
      background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-size:180px;
    }
    .orb { position:absolute;border-radius:50%;pointer-events:none;filter:blur(80px);opacity:.1; }

    .form-inp {
      width:100%;padding:13px 16px;
      background:rgba(0,212,255,.04);border:1px solid rgba(0,212,255,.15);
      border-radius:8px;color:var(--text);font-family:'Outfit',sans-serif;font-size:.9rem;
      transition:border-color .2s,box-shadow .2s;outline:none;
    }
    .form-inp:focus { border-color:rgba(0,212,255,.5);box-shadow:0 0 0 3px rgba(0,212,255,.08); }
    .form-inp::placeholder { color:rgba(180,210,255,.3); }

    .tdot { width:10px;height:10px;border-radius:50%;background:var(--cyan);box-shadow:0 0 12px var(--cyan);flex-shrink:0; }
    .tline { width:1px;flex:1;background:linear-gradient(var(--border2),transparent);margin-top:8px; }

    .badge {
      display:inline-flex;align-items:center;gap:5px;
      padding:3px 10px;border-radius:20px;
      background:linear-gradient(135deg,rgba(0,212,255,.15),rgba(0,255,179,.1));
      border:1px solid rgba(0,212,255,.3);
      font-family:'JetBrains Mono',monospace;font-size:.62rem;font-weight:600;
      color:var(--cyan);letter-spacing:.1em;
    }
  `});function QT(){const o=xn.useRef(null);return xn.useEffect(()=>{if(!o.current)return;const e=window.innerWidth,i=window.innerHeight,r=new ZT({antialias:!0,alpha:!0});r.setSize(e,i),r.setPixelRatio(Math.min(devicePixelRatio,1.5)),o.current.appendChild(r.domElement);const l=new Ny,c=new pi(65,e/i,.1,500);c.position.z=28;const d=160,p=new Float32Array(d*3),m=[];for(let N=0;N<d;N++)p[N*3]=(Math.random()-.5)*90,p[N*3+1]=(Math.random()-.5)*70,p[N*3+2]=(Math.random()-.5)*50,m.push({x:(Math.random()-.5)*.008,y:(Math.random()-.5)*.008,z:(Math.random()-.5)*.003});const h=new Fn;h.setAttribute("position",new gi(p,3));const v=new Wy(h,new uv({size:.22,color:54527,transparent:!0,opacity:.75,sizeAttenuation:!0}));l.add(v);const S=new Float32Array(d*d*6),g=new Fn;g.setAttribute("position",new gi(S,3)),l.add(new Xy(g,new cv({color:54527,transparent:!0,opacity:.06})));const M=(N,b,D,st,G)=>{const K=new wi(new Yh(N,b,8,100),new Xc({color:D,transparent:!0,opacity:.05}));return K.rotation.x=st,K.rotation.y=G,l.add(K),K},T=[M(22,.05,54527,Math.PI/2.5,0),M(15,.04,65459,Math.PI/4,Math.PI/6),M(9,.03,2450411,-Math.PI/3,Math.PI/5)],w=new wi(new qh(4,1),new Xc({color:54527,wireframe:!0,transparent:!0,opacity:.04}));w.position.set(14,5,-8),l.add(w);let y=0,x=0,C=0;const L=()=>{let N=0;for(let b=0;b<d;b++)for(let D=b+1;D<d;D++){const st=p[b*3]-p[D*3],G=p[b*3+1]-p[D*3+1],K=p[b*3+2]-p[D*3+2];Math.sqrt(st*st+G*G+K*K)<15&&(S[N++]=p[b*3],S[N++]=p[b*3+1],S[N++]=p[b*3+2],S[N++]=p[D*3],S[N++]=p[D*3+1],S[N++]=p[D*3+2])}g.attributes.position.needsUpdate=!0,g.setDrawRange(0,N/3)},U=()=>{requestAnimationFrame(U),y++;for(let N=0;N<d;N++)p[N*3]+=m[N].x,p[N*3+1]+=m[N].y,p[N*3+2]+=m[N].z,Math.abs(p[N*3])>45&&(m[N].x*=-1),Math.abs(p[N*3+1])>35&&(m[N].y*=-1),Math.abs(p[N*3+2])>25&&(m[N].z*=-1);h.attributes.position.needsUpdate=!0,y%20===0&&L(),T[0].rotation.z+=6e-4,T[1].rotation.z-=4e-4,T[1].rotation.x+=2e-4,T[2].rotation.y+=5e-4,w.rotation.y+=.003,w.rotation.x+=.001,c.position.x+=(x*3-c.position.x)*.02,c.position.y+=(-C*2-c.position.y)*.02,c.lookAt(l.position),r.render(l,c)};U();const V=()=>{const N=innerWidth,b=innerHeight;c.aspect=N/b,c.updateProjectionMatrix(),r.setSize(N,b)},F=N=>{x=N.clientX/innerWidth-.5,C=N.clientY/innerHeight-.5};return window.addEventListener("resize",V),window.addEventListener("mousemove",F),()=>{window.removeEventListener("resize",V),window.removeEventListener("mousemove",F),o.current?.removeChild(r.domElement),r.dispose()}},[]),O.jsx("div",{ref:o,style:{position:"fixed",inset:0,zIndex:0,pointerEvents:"none"}})}function JT(){const o=[{x:45,l:"API",c:"#00D4FF"},{x:165,l:"Airflow",c:"#00FFB3"},{x:285,l:"Kafka",c:"#F59E0B"},{x:405,l:"Spark",c:"#EF4444"},{x:525,l:"Cassandra",c:"#8B5CF6"},{x:645,l:"Grafana",c:"#06B6D4"}];return O.jsx("div",{style:{overflowX:"auto"},children:O.jsx("svg",{width:"700",height:"120",viewBox:"0 0 700 120",style:{minWidth:580},children:o.map((e,i)=>O.jsxs("g",{children:[i<o.length-1&&O.jsxs(O.Fragment,{children:[O.jsx("line",{x1:e.x+24,y1:70,x2:o[i+1].x-24,y2:70,stroke:"rgba(0,212,255,.12)",strokeWidth:"1"}),O.jsx("line",{x1:e.x+24,y1:70,x2:o[i+1].x-24,y2:70,stroke:e.c,strokeWidth:"1.5",strokeDasharray:"80",style:{animation:`dataFlow ${1.2+i*.2}s ease-in-out ${i*.28}s infinite`}}),O.jsx("polygon",{points:`${o[i+1].x-28},66 ${o[i+1].x-20},70 ${o[i+1].x-28},74`,fill:"rgba(0,212,255,.35)"})]}),O.jsx("circle",{cx:e.x,cy:70,r:"23",fill:`${e.c}18`,stroke:e.c,strokeWidth:"1.5"}),O.jsx("circle",{cx:e.x,cy:70,r:"23",fill:"none",stroke:e.c,strokeWidth:".5",strokeDasharray:"4 2",style:{animation:`rotateSlow ${8+i}s linear infinite`,transformOrigin:`${e.x}px 70px`}}),O.jsx("circle",{cx:e.x,cy:70,r:"4",fill:e.c,style:{animation:`nodePulse 2s ${i*.3}s ease-in-out infinite`}}),O.jsx("text",{x:e.x,y:104,textAnchor:"middle",fill:e.c,fontSize:"9.5",fontFamily:"JetBrains Mono,monospace",fontWeight:"500",children:e.l})]},e.l))})})}const $T=["home","about","skills","projects","experience","contact"];function tA({active:o}){const[e,i]=xn.useState(!1);return xn.useEffect(()=>{const r=()=>i(scrollY>60);return window.addEventListener("scroll",r),()=>window.removeEventListener("scroll",r)},[]),O.jsxs("nav",{style:{position:"fixed",top:0,left:0,right:0,zIndex:200,padding:"0 40px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between",background:e?"rgba(2,9,19,.93)":"transparent",backdropFilter:e?"blur(20px)":"none",borderBottom:e?"1px solid var(--border)":"1px solid transparent",transition:"all .4s ease"},children:[O.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[O.jsx("div",{style:{width:32,height:32,border:"1px solid var(--cyan)",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",background:"linear-gradient(135deg,rgba(0,212,255,.12),transparent)"},children:O.jsx("span",{className:"mono",style:{color:"var(--cyan)",fontSize:".82rem",fontWeight:700},children:"HZ"})}),O.jsxs("div",{children:[O.jsx("div",{style:{fontSize:".82rem",fontWeight:700,lineHeight:1},children:"Hamza Zekri"}),O.jsx("div",{className:"mono",style:{fontSize:".58rem",color:"var(--teal)",lineHeight:1.3},children:"Data Engineer"})]})]}),O.jsx("div",{style:{display:"flex",gap:26,alignItems:"center"},children:$T.map((r,l)=>O.jsxs("a",{href:`#${r}`,className:`nav-a${o===r?" on":""}`,children:[O.jsxs("span",{style:{color:"var(--teal)",fontSize:".62rem",marginRight:3},children:["0",l+1,"."]}),r]},r))}),O.jsx("a",{href:"#contact",className:"btn-g",children:"Hire Me →"})]})}function eA(o,e=65,i=2200){const[r,l]=xn.useState(""),[c,d]=xn.useState(0),[p,m]=xn.useState(0),[h,v]=xn.useState(!1);return xn.useEffect(()=>{const S=o[c];let g;return!h&&p<S.length?g=setTimeout(()=>m(M=>M+1),e):!h&&p===S.length?g=setTimeout(()=>v(!0),i):h&&p>0?g=setTimeout(()=>m(M=>M-1),e/2):(v(!1),d(M=>(M+1)%o.length)),l(S.slice(0,p)),()=>clearTimeout(g)},[p,h,c,o,e,i]),r}function nA(){const o=eA(["Big Data Engineer","Real-Time Pipeline Architect","Distributed Systems Builder","Cloud & DevOps Enthusiast"]);return O.jsxs("section",{id:"home",style:{minHeight:"100vh",position:"relative",zIndex:2,display:"flex",alignItems:"center",padding:"80px 40px 40px",overflow:"hidden"},children:[O.jsx("div",{className:"grid-bg"}),O.jsx("div",{className:"orb",style:{width:500,height:500,background:"var(--cyan)",top:"-120px",left:"-80px"}}),O.jsx("div",{className:"orb",style:{width:400,height:400,background:"var(--purple)",bottom:"0",right:"-60px"}}),O.jsxs("div",{style:{maxWidth:1100,margin:"0 auto",width:"100%",display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center"},children:[O.jsxs("div",{children:[O.jsx("div",{className:"s-label",style:{marginBottom:20,opacity:0,animation:"fadeUp .6s .1s ease forwards"},children:"Available for opportunities"}),O.jsxs("h1",{style:{fontWeight:900,lineHeight:1,marginBottom:14,fontSize:"clamp(3rem,5.5vw,5.5rem)"},children:[O.jsx("span",{style:{display:"block",opacity:0,animation:"fadeUp .7s .2s ease forwards",color:"rgba(226,240,255,.45)",fontSize:".55em",fontWeight:300,marginBottom:4},children:"Hi, I'm"}),O.jsx("span",{className:"grad",style:{display:"block",opacity:0,animation:"fadeUp .7s .35s ease forwards"},children:"Hamza"}),O.jsx("span",{style:{display:"block",opacity:0,animation:"fadeUp .7s .5s ease forwards"},children:"Zekri"})]}),O.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:22,opacity:0,animation:"fadeUp .7s .65s ease forwards"},children:[O.jsx("div",{style:{width:3,height:28,background:"linear-gradient(var(--cyan),var(--teal))",borderRadius:2}}),O.jsx("span",{className:"mono",style:{fontSize:"clamp(.82rem,1.4vw,.98rem)",color:"var(--cyan)"},children:o}),O.jsx("span",{className:"cursor"})]}),O.jsxs("p",{style:{color:"var(--muted)",lineHeight:1.85,fontSize:".93rem",maxWidth:480,marginBottom:36,opacity:0,animation:"fadeUp .7s .8s ease forwards"},children:["Master's student in ",O.jsx("strong",{style:{color:"var(--text)"},children:"Big Data & Cloud Computing"})," at Faculté des Sciences Ain Chock, Casablanca. I design scalable real-time data pipelines, distributed systems, and cloud-native architectures that work at production scale."]}),O.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",opacity:0,animation:"fadeUp .7s .95s ease forwards"},children:[O.jsx("a",{href:"#projects",className:"btn-p",children:"View Projects →"}),O.jsx("a",{href:"#contact",className:"btn-o",children:"Contact Me"}),O.jsx("a",{href:"mailto:hamzazekri18@gmail.com",className:"btn-g",children:"↓ Resume"})]}),O.jsx("div",{style:{display:"flex",gap:36,marginTop:48,opacity:0,animation:"fadeUp .7s 1.1s ease forwards"},children:[["3+","Projects"],["6+","Frameworks"],["2","Years Exp"]].map(([e,i])=>O.jsxs("div",{children:[O.jsx("div",{className:"grad",style:{fontSize:"2.2rem",fontWeight:900,lineHeight:1},children:e}),O.jsx("div",{className:"mono",style:{fontSize:".62rem",color:"var(--muted)",letterSpacing:".12em",marginTop:3},children:i})]},i))})]}),O.jsxs("div",{style:{opacity:0,animation:"slideLeft .9s .5s ease forwards"},children:[O.jsxs("div",{className:"card animate-float",style:{padding:30,marginBottom:18},children:[O.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:22},children:[O.jsx("div",{style:{display:"flex",gap:6},children:["#FF5F57","#FEBC2E","#28C840"].map(e=>O.jsx("div",{style:{width:10,height:10,borderRadius:"50%",background:e}},e))}),O.jsx("span",{className:"mono",style:{fontSize:".65rem",color:"var(--muted)"},children:"realtime_pipeline.py"})]}),O.jsxs("div",{className:"mono",style:{fontSize:".72rem",lineHeight:2.1,color:"var(--muted)"},children:[O.jsxs("div",{children:[O.jsx("span",{style:{color:"#8B5CF6"},children:"from"})," ",O.jsx("span",{style:{color:"var(--teal)"},children:"pipeline"})," ",O.jsx("span",{style:{color:"#8B5CF6"},children:"import"})," DataStream"]}),O.jsxs("div",{style:{marginTop:4},children:[O.jsx("span",{style:{color:"#8B5CF6"},children:"async def"})," ",O.jsx("span",{style:{color:"var(--cyan)"},children:"run_pipeline"}),O.jsx("span",{style:{color:"var(--text)"},children:"():"})]}),O.jsxs("div",{style:{paddingLeft:22},children:[O.jsx("span",{style:{color:"var(--teal)"},children:"stream"})," = DataStream(",O.jsx("span",{style:{color:"#F59E0B"},children:'"kafka://broker:9092"'}),")"]}),O.jsxs("div",{style:{paddingLeft:22},children:[O.jsx("span",{style:{color:"var(--teal)"},children:"spark"})," = stream.",O.jsx("span",{style:{color:"var(--cyan)"},children:"structured_streaming"}),"()"]}),O.jsxs("div",{style:{paddingLeft:22},children:[O.jsx("span",{style:{color:"var(--teal)"},children:"result"})," = spark.",O.jsx("span",{style:{color:"var(--cyan)"},children:"process"}),"().",O.jsx("span",{style:{color:"var(--cyan)"},children:"to_cassandra"}),"()"]}),O.jsx("div",{style:{paddingLeft:22,color:"#10B981"},children:"# → Prometheus monitoring active ✓"}),O.jsxs("div",{style:{paddingLeft:22},children:[O.jsx("span",{style:{color:"#8B5CF6"},children:"return"})," result.",O.jsx("span",{style:{color:"var(--cyan)"},children:"stream"}),"()"]})]}),O.jsxs("div",{style:{marginTop:20,paddingTop:18,borderTop:"1px solid var(--border)",display:"flex",alignItems:"center",gap:8},children:[O.jsx("div",{style:{width:7,height:7,borderRadius:"50%",background:"#10B981",boxShadow:"0 0 10px #10B981",animation:"pulseGlow 2s infinite",color:"#10B981"}}),O.jsx("span",{className:"mono",style:{fontSize:".66rem",color:"#10B981"},children:"Pipeline running — 2,847 events/sec"})]})]}),O.jsxs("div",{className:"card",style:{padding:"22px 20px"},children:[O.jsx("div",{className:"mono",style:{fontSize:".62rem",color:"var(--teal)",marginBottom:14,letterSpacing:".15em"},children:"SYSTEM ARCHITECTURE"}),O.jsx(JT,{})]})]})]}),O.jsxs("div",{style:{position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:6,opacity:.4},children:[O.jsx("span",{className:"mono",style:{fontSize:".58rem",letterSpacing:".2em",color:"var(--cyan)"},children:"SCROLL"}),O.jsx("div",{style:{width:1,height:36,background:"linear-gradient(var(--cyan),transparent)",animation:"floatY 2s infinite"}})]})]})}function iA(){const o=[{icon:"⚡",title:"Data Engineering",desc:"Scalable ETL pipelines and data infrastructure"},{icon:"🌐",title:"Distributed Systems",desc:"Kafka, Spark, fault-tolerant architectures"},{icon:"☁️",title:"Cloud & DevOps",desc:"Kubernetes, Docker, cloud-native deployments"},{icon:"📡",title:"Real-Time Processing",desc:"Streaming with low-latency guarantees"},{icon:"🤖",title:"ML Pipelines",desc:"Preprocessing to model training at scale"},{icon:"📊",title:"Observability",desc:"Prometheus, Grafana, metrics & alerting"}];return O.jsx("section",{id:"about",style:{padding:"130px 40px",position:"relative",zIndex:2},children:O.jsx("div",{style:{maxWidth:1100,margin:"0 auto"},children:O.jsxs("div",{className:"reveal",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"start"},children:[O.jsxs("div",{children:[O.jsx("div",{className:"s-label",style:{marginBottom:14},children:"01. about me"}),O.jsxs("h2",{style:{fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800,marginBottom:24,lineHeight:1.1},children:["Who I ",O.jsx("span",{className:"grad",children:"Am"})]}),O.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16},children:["I'm a passionate Master's student in <b>Big Data & Cloud Computing</b> at Faculté des Sciences Ain Chock, Casablanca. I specialize in designing and building data systems that scale.","My focus is <b>real-time data engineering</b> — from event streaming with Kafka, distributed processing with Spark, workflow orchestration with Airflow, to Kubernetes deployments in production-like environments.","Every system I build is <b>observable, resilient, and production-ready</b>, with proper monitoring, data modeling, and performance at its core."].map((e,i)=>O.jsx("p",{style:{color:"var(--muted)",lineHeight:1.85,fontSize:".9rem"},dangerouslySetInnerHTML:{__html:e.replace(/<b>/g,'<b style="color:var(--text)">').replace(/<\/b>/g,"</b>")}},i))}),O.jsx("div",{style:{marginTop:24,display:"flex",flexWrap:"wrap",gap:8},children:["📍 Casablanca, Morocco","🎓 Master's 2024–2026","📧 hamzazekri18@gmail.com","🌍 Open to Remote"].map(e=>O.jsx("span",{className:"stag",children:e},e))}),O.jsxs("div",{style:{marginTop:24,display:"flex",gap:12},children:[O.jsx("a",{href:"https://linkedin.com/in/hamza-zekri-20088a238/",target:"_blank",rel:"noreferrer",className:"btn-o",style:{padding:"9px 20px",fontSize:".78rem"},children:"LinkedIn"}),O.jsx("a",{href:"https://github.com/hzekrii",target:"_blank",rel:"noreferrer",className:"btn-o",style:{padding:"9px 20px",fontSize:".78rem"},children:"GitHub"})]})]}),O.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14},children:o.map(({icon:e,title:i,desc:r})=>O.jsxs("div",{className:"card",style:{padding:20},children:[O.jsx("div",{style:{fontSize:"1.4rem",marginBottom:10},children:e}),O.jsx("div",{style:{fontWeight:700,fontSize:".86rem",marginBottom:6},children:i}),O.jsx("div",{style:{color:"var(--muted)",fontSize:".77rem",lineHeight:1.6},children:r})]},i))})]})})})}const aA=[{icon:"⚡",label:"Big Data & Engineering",color:"#00D4FF",items:[{n:"Apache Kafka",v:90},{n:"Apache Spark/PySpark",v:88},{n:"Apache Airflow",v:85},{n:"Hadoop",v:75},{n:"ETL Pipelines",v:90},{n:"Data Modeling",v:82}]},{icon:"☁️",label:"DevOps & Cloud",color:"#00FFB3",items:[{n:"Docker",v:92},{n:"Kubernetes",v:80},{n:"Linux",v:85},{n:"Git & CI",v:88},{n:"Nginx",v:75},{n:"REST APIs",v:88}]},{icon:"📈",label:"Monitoring & Observability",color:"#F59E0B",items:[{n:"Prometheus",v:85},{n:"Grafana",v:85},{n:"Kafka Exporter",v:80},{n:"Node Exporter",v:75},{n:"JMX",v:70}]},{icon:"🗄️",label:"Databases",color:"#8B5CF6",items:[{n:"Apache Cassandra",v:85},{n:"PostgreSQL",v:88},{n:"MySQL",v:85},{n:"MongoDB",v:78},{n:"GCS",v:70}]},{icon:"🤖",label:"Data Science & ML",color:"#EF4444",items:[{n:"Python / Pandas",v:92},{n:"NumPy",v:88},{n:"Scikit-learn",v:80},{n:"Matplotlib/Seaborn",v:82},{n:"Data Preprocessing",v:88}]},{icon:"🌐",label:"Web Development",color:"#06B6D4",items:[{n:"Django",v:78},{n:"Laravel / PHP",v:82},{n:"Angular / Vue.js",v:75},{n:"GraphQL",v:70},{n:"JavaScript",v:80}]}];function rA(){const[o,e]=xn.useState(!1),i=xn.useRef(null);return xn.useEffect(()=>{const r=new IntersectionObserver(([l])=>{l.isIntersecting&&e(!0)},{threshold:.15});return i.current&&r.observe(i.current),()=>r.disconnect()},[]),O.jsx("section",{id:"skills",ref:i,style:{padding:"130px 40px",position:"relative",zIndex:2,background:"linear-gradient(180deg,transparent,rgba(0,212,255,.015),transparent)"},children:O.jsxs("div",{style:{maxWidth:1100,margin:"0 auto"},children:[O.jsxs("div",{className:"reveal",style:{textAlign:"center",marginBottom:70},children:[O.jsx("div",{className:"s-label",style:{justifyContent:"center",marginBottom:14},children:"02. capabilities"}),O.jsxs("h2",{style:{fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800,marginBottom:14},children:["Tech ",O.jsx("span",{className:"grad",children:"Stack"})]}),O.jsx("p",{style:{color:"var(--muted)",maxWidth:500,margin:"0 auto",lineHeight:1.7,fontSize:".9rem"},children:"Tools I use to design, build, and monitor data systems at scale."})]}),O.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(308px,1fr))",gap:22},children:aA.map(({icon:r,label:l,color:c,items:d})=>O.jsxs("div",{className:"card reveal",style:{padding:26},children:[O.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:22},children:[O.jsx("div",{style:{width:40,height:40,borderRadius:8,border:`1px solid ${c}30`,background:`${c}10`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"},children:r}),O.jsxs("div",{children:[O.jsx("div",{style:{fontWeight:700,fontSize:".86rem"},children:l}),O.jsxs("div",{className:"mono",style:{fontSize:".6rem",color:"var(--muted)",marginTop:1},children:[d.length," technologies"]})]})]}),d.map(({n:p,v:m})=>O.jsxs("div",{style:{marginBottom:12},children:[O.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:5},children:[O.jsx("span",{style:{fontSize:".78rem"},children:p}),O.jsxs("span",{className:"mono",style:{fontSize:".65rem",color:"var(--muted)"},children:[m,"%"]})]}),O.jsx("div",{className:"ptrack",children:O.jsx("div",{className:"pfill",style:{width:o?`${m}%`:"0%"}})})]},p))]},l))})]})})}const sA=[{id:"01",feat:!0,emoji:"🚀",color:"#00D4FF",title:"Real-Time Data Streaming Pipeline",period:"Jan – Feb 2026",type:"Personal Project",short:"End-to-end distributed Data Engineering pipeline for real-time ingestion, transformation, and analysis at scale. Fully containerized with Docker.",long:"Designed a complete streaming architecture that ingests user data from an external REST API via Apache Airflow DAGs, streams events through Apache Kafka, processes them with Spark Structured Streaming in micro-batches, and persists results in Apache Cassandra. Full monitoring with Prometheus and Grafana, all containerized with Docker Compose.",arch:"API → Airflow DAG → Kafka Topic → Spark Streaming → Cassandra → Prometheus → Grafana",stack:["Apache Kafka","Spark Structured Streaming","Apache Airflow","Apache Cassandra","Prometheus","Grafana","Docker Compose","ZooKeeper","Schema Registry"],highlights:["Real-time event ingestion & streaming with Kafka","Distributed micro-batch processing with Spark","Automated workflow orchestration via Airflow DAGs","Highly available NoSQL storage with Cassandra","Full observability — Prometheus scraping + Grafana dashboards","Containerized multi-service deployment with Docker Compose"],metrics:["2,847 events/s","99.9% uptime","6 services","Real-time"],github:"https://github.com/Hzekrii/realtime_data_streaming"},{id:"02",feat:!1,emoji:"☸️",color:"#00FFB3",title:"Web App Orchestration with Kubernetes",period:"May – Jun 2025",type:"Academic Project",short:"Deployed and orchestrated a containerized web application with full K8s infrastructure, autoscaling, and load balancing.",long:"Built a production-like Kubernetes environment using Minikube, deploying a multi-container web app with namespace isolation, resource limits, and health checks. Configured HPA policies and tested autoscaling under load. Nginx handles reverse proxy and traffic distribution.",arch:"Docker → Kubernetes Cluster → Pods + HPA → Nginx Ingress → Service Mesh",stack:["Kubernetes","Docker","Minikube","Nginx","Linux","kubectl"],highlights:["Scalable & fault-tolerant K8s cluster architecture","Local cloud simulation with Minikube","Horizontal Pod Autoscaling configuration & testing","Nginx reverse proxy for dynamic traffic routing","Namespace isolation and resource quota management"],metrics:["Auto-scaling","HA setup","3+ pods","Load balanced"],github:"https://github.com/Hzekrii/docker-kubernetes-load-balancer"},{id:"03",feat:!1,emoji:"🌦️",color:"#8B5CF6",title:"Weather Data Pipeline",period:"Dec 2024 – Jan 2025",type:"Academic Project",short:"Automated ETL pipeline for collecting, transforming, and storing meteorological data with statistical analysis and dual data warehouse storage.",long:"Automated pipeline that calls a weather API on schedule via Airflow, retrieves JSON payloads, cleans and transforms data using Pandas and NumPy, applies statistical analysis and feature engineering, then loads results into PostgreSQL and Google Cloud Storage.",arch:"Weather API → Airflow DAG → Python ETL → PostgreSQL + GCS → Seaborn Visualization",stack:["Python","Apache Airflow","Pandas","NumPy","Scikit-learn","PostgreSQL","GCS","Docker","Seaborn"],highlights:["Scheduled real-time API data ingestion","Automated ETL with Airflow DAGs","Data cleaning & statistical analysis with Pandas","ML-ready feature engineering with Scikit-learn","Dual storage backend: PostgreSQL + GCS","Visual analytics and reporting with Seaborn"],metrics:["Daily refresh","Auto ETL","2 backends","ML ready"],github:"https://github.com/Hzekrii/Weather-Data-Pipeline"}];function oA({p:o,delay:e}){const[i,r]=xn.useState(!1);return O.jsxs("div",{className:"card reveal",style:{borderColor:o.feat?`${o.color}30`:"var(--border)",position:"relative",overflow:"hidden"},children:[o.feat&&O.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${o.color},transparent)`}}),O.jsx("div",{style:{position:"absolute",top:-60,right:-60,width:200,height:200,borderRadius:"50%",background:o.color,opacity:.03,filter:"blur(40px)",pointerEvents:"none"}}),O.jsxs("div",{style:{padding:"30px 30px 26px"},children:[O.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18,gap:12},children:[O.jsxs("div",{style:{display:"flex",gap:14,alignItems:"flex-start"},children:[O.jsx("div",{style:{width:46,height:46,borderRadius:10,flexShrink:0,background:`${o.color}12`,border:`1px solid ${o.color}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem"},children:o.emoji}),O.jsxs("div",{children:[O.jsxs("div",{style:{display:"flex",gap:8,marginBottom:5,flexWrap:"wrap",alignItems:"center"},children:[O.jsxs("span",{className:"mono",style:{color:o.color,fontSize:".62rem",letterSpacing:".15em"},children:[o.id," / ",o.type]}),o.feat&&O.jsx("span",{className:"badge",children:"⭐ FEATURED"})]}),O.jsx("h3",{style:{fontWeight:800,fontSize:"1.03rem",lineHeight:1.25},children:o.title})]})]}),O.jsx("span",{className:"mono",style:{fontSize:".66rem",color:"var(--muted)",whiteSpace:"nowrap",flexShrink:0},children:o.period})]}),O.jsx("div",{style:{display:"flex",gap:7,marginBottom:16,flexWrap:"wrap"},children:o.metrics.map(l=>O.jsx("span",{style:{padding:"3px 9px",borderRadius:4,background:`${o.color}0D`,border:`1px solid ${o.color}20`,fontFamily:"JetBrains Mono,monospace",fontSize:".62rem",color:o.color},children:l},l))}),O.jsx("p",{style:{color:"var(--muted)",fontSize:".87rem",lineHeight:1.75,marginBottom:16},children:i?o.long:o.short}),O.jsxs("div",{style:{background:"rgba(0,0,0,.35)",borderRadius:8,padding:"10px 14px",marginBottom:18,border:"1px solid rgba(0,212,255,.07)"},children:[O.jsx("span",{className:"mono",style:{fontSize:".58rem",color:o.color,display:"block",marginBottom:4,letterSpacing:".15em"},children:"ARCHITECTURE"}),O.jsx("span",{className:"mono",style:{fontSize:".68rem",color:"rgba(200,230,255,.6)",lineHeight:1.6,display:"block",wordBreak:"break-word"},children:o.arch})]}),O.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:7,marginBottom:i?18:22},children:o.stack.map(l=>O.jsx("span",{className:"stag",style:{borderColor:`${o.color}20`,color:o.color},children:l},l))}),i&&O.jsx("ul",{style:{listStyle:"none",marginBottom:22},children:o.highlights.map(l=>O.jsxs("li",{style:{display:"flex",gap:10,marginBottom:7,alignItems:"flex-start"},children:[O.jsx("span",{style:{color:o.color,marginTop:4,fontSize:".68rem"},children:"▹"}),O.jsx("span",{style:{fontSize:".82rem",color:"var(--muted)",lineHeight:1.65},children:l})]},l))}),O.jsxs("div",{style:{display:"flex",gap:10},children:[O.jsx("a",{href:o.github,target:"_blank",rel:"noreferrer",className:"btn-p",style:{padding:"9px 20px",fontSize:".74rem"},children:"GitHub →"}),O.jsx("button",{className:"btn-o",style:{padding:"8px 20px",fontSize:".74rem"},onClick:()=>r(!i),children:i?"Show Less":"View Details"})]})]})]})}function lA(){return O.jsx("section",{id:"projects",style:{padding:"130px 40px",position:"relative",zIndex:2,background:"linear-gradient(180deg,transparent,rgba(37,99,235,.025),transparent)"},children:O.jsxs("div",{style:{maxWidth:1100,margin:"0 auto"},children:[O.jsxs("div",{className:"reveal",style:{marginBottom:70},children:[O.jsx("div",{className:"s-label",style:{marginBottom:14},children:"03. work"}),O.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:20},children:[O.jsxs("h2",{style:{fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800},children:["Featured ",O.jsx("span",{className:"grad",children:"Projects"})]}),O.jsx("p",{style:{color:"var(--muted)",maxWidth:380,lineHeight:1.7,fontSize:".88rem"},children:"Systems designed to ingest, process, and visualize data at scale — from real-time streaming to cloud orchestration."})]})]}),O.jsx("div",{style:{display:"grid",gap:26},children:sA.map((o,e)=>O.jsx(oA,{p:o,delay:e*.1},o.id))})]})})}const F_=[{year:"2024 – 2026",title:"Master — Big Data & Cloud Computing",place:"Faculté des Sciences Ain Chock, Casablanca",icon:"🎓",tags:["Kafka","Spark","Kubernetes","Hadoop","Airflow"]},{year:"2023 – 2024",title:"Licence — Génie Logicielle",place:"Faculté des Sciences, Agadir",icon:"📘",tags:["Software Eng.","Web Dev","Databases"]},{year:"2021 – 2023",title:"DUT — Génie Informatique",place:"École Supérieure de Technologie, Safi",icon:"🖥️",tags:["Algorithms","OOP","Java","Networks"]},{year:"2020 – 2021",title:"Baccalauréat Sciences Physiques",place:"Lycée Al Arak",icon:"🏫",tags:["Physics","Maths","Chemistry"]}],I_=[{year:"Jan – Jul 2023",title:"Projet de Fin d'Études",company:"SOSIPO",color:"#00D4FF",desc:"Built a full administrative and accounting platform with Laravel, Bootstrap & JavaScript. Implemented automated billing, expense management, and reporting.",tags:["Laravel","Bootstrap","JavaScript","MySQL","PHP"]},{year:"Mar – Jun 2023",title:"Stage de Fin d'Études",company:"DEVOSOFT",color:"#00FFB3",desc:"Designed a drag-and-drop interface for an LMS platform using JavaScript and Laravel. Improved admin UX and simplified course content management workflows.",tags:["JavaScript","Laravel","jQuery","PHP","UX"]}];function cA(){return O.jsx("section",{id:"experience",style:{padding:"130px 40px",position:"relative",zIndex:2},children:O.jsxs("div",{style:{maxWidth:1100,margin:"0 auto"},children:[O.jsxs("div",{className:"reveal",style:{textAlign:"center",marginBottom:70},children:[O.jsx("div",{className:"s-label",style:{justifyContent:"center",marginBottom:14},children:"04. background"}),O.jsxs("h2",{style:{fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800},children:["Experience & ",O.jsx("span",{className:"grad",children:"Education"})]})]}),O.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:60},children:[O.jsxs("div",{className:"reveal-l",children:[O.jsxs("h3",{style:{fontWeight:700,fontSize:"1.05rem",marginBottom:30,display:"flex",alignItems:"center",gap:10},children:[O.jsx("span",{style:{color:"var(--teal)"},children:"🎓"})," Education"]}),F_.map((o,e)=>O.jsxs("div",{style:{display:"flex",gap:18,paddingBottom:28},children:[O.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[O.jsx("div",{className:"tdot"}),e<F_.length-1&&O.jsx("div",{className:"tline"})]}),O.jsxs("div",{children:[O.jsx("span",{className:"mono",style:{fontSize:".65rem",color:"var(--teal)",letterSpacing:".1em"},children:o.year}),O.jsx("h4",{style:{fontWeight:700,fontSize:".9rem",margin:"4px 0 3px"},children:o.title}),O.jsx("p",{style:{fontSize:".78rem",color:"var(--muted)",marginBottom:9},children:o.place}),O.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:o.tags.map(i=>O.jsx("span",{className:"stag",style:{fontSize:".6rem",padding:"2px 9px"},children:i},i))})]})]},o.year))]}),O.jsxs("div",{className:"reveal-r",children:[O.jsxs("h3",{style:{fontWeight:700,fontSize:"1.05rem",marginBottom:30,display:"flex",alignItems:"center",gap:10},children:[O.jsx("span",{style:{color:"var(--cyan)"},children:"💼"})," Work Experience"]}),I_.map((o,e)=>O.jsxs("div",{style:{display:"flex",gap:18,paddingBottom:32},children:[O.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[O.jsx("div",{className:"tdot",style:{background:o.color,boxShadow:`0 0 12px ${o.color}`}}),e<I_.length-1&&O.jsx("div",{className:"tline"})]}),O.jsxs("div",{children:[O.jsx("span",{className:"mono",style:{fontSize:".65rem",color:o.color,letterSpacing:".1em"},children:o.year}),O.jsx("h4",{style:{fontWeight:700,fontSize:".9rem",margin:"4px 0 2px"},children:o.title}),O.jsx("span",{style:{fontSize:".8rem",color:o.color,fontWeight:600},children:o.company}),O.jsx("p",{style:{fontSize:".8rem",color:"var(--muted)",margin:"9px 0 11px",lineHeight:1.7},children:o.desc}),O.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:o.tags.map(i=>O.jsx("span",{className:"stag",style:{fontSize:".6rem",padding:"2px 9px",borderColor:`${o.color}20`,color:o.color},children:i},i))})]})]},o.year)),O.jsxs("div",{className:"card",style:{padding:22,borderColor:"rgba(0,255,179,.2)",background:"rgba(0,255,179,.025)",marginTop:8},children:[O.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:8},children:[O.jsx("div",{style:{width:7,height:7,borderRadius:"50%",background:"#10B981",boxShadow:"0 0 8px #10B981",color:"#10B981",animation:"pulseGlow 2s infinite"}}),O.jsx("span",{className:"mono",style:{fontSize:".68rem",color:"#10B981",fontWeight:600},children:"CURRENTLY"})]}),O.jsxs("p",{style:{fontSize:".83rem",color:"var(--text)",lineHeight:1.65},children:["Master 2 — Big Data & Cloud Computing",O.jsx("br",{}),O.jsx("span",{style:{color:"var(--muted)",fontSize:".78rem"},children:"Building real-time data systems and distributed architectures."})]})]})]})]})]})})}function uA(){const[o,e]=xn.useState({name:"",email:"",subject:"",msg:""}),[i,r]=xn.useState(!1),l=()=>{!o.name||!o.email||!o.msg||(window.open(`mailto:hamzazekri18@gmail.com?subject=${encodeURIComponent(o.subject||`Portfolio contact from ${o.name}`)}&body=${encodeURIComponent(`Name: ${o.name}
Email: ${o.email}

${o.msg}`)}`),r(!0),setTimeout(()=>r(!1),4e3))},c=[{icon:"📧",label:"Email",val:"hamzazekri18@gmail.com",href:"mailto:hamzazekri18@gmail.com",color:"#00D4FF"},{icon:"📍",label:"Location",val:"Casablanca, Morocco 🇲🇦",href:null,color:"#00FFB3"},{icon:"💼",label:"LinkedIn",val:"hamza-zekri-20088a238",href:"https://linkedin.com/in/hamza-zekri-20088a238/",color:"#2563EB"},{icon:"🐙",label:"GitHub",val:"github.com/hzekrii",href:"https://github.com/hzekrii",color:"#8B5CF6"}];return O.jsx("section",{id:"contact",style:{padding:"130px 40px 80px",position:"relative",zIndex:2},children:O.jsxs("div",{style:{maxWidth:1100,margin:"0 auto"},children:[O.jsxs("div",{className:"reveal",style:{textAlign:"center",marginBottom:70},children:[O.jsx("div",{className:"s-label",style:{justifyContent:"center",marginBottom:14},children:"05. contact"}),O.jsxs("h2",{style:{fontSize:"clamp(2rem,3.5vw,3rem)",fontWeight:800,marginBottom:14},children:["Let's ",O.jsx("span",{className:"grad",children:"Connect"})]}),O.jsx("p",{style:{color:"var(--muted)",maxWidth:500,margin:"0 auto",lineHeight:1.7,fontSize:".9rem"},children:"Open to internship opportunities, project collaborations, and conversations about Data Engineering and Big Data."})]}),O.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.4fr",gap:50,alignItems:"start"},children:[O.jsxs("div",{className:"reveal-l",children:[O.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12,marginBottom:24},children:c.map(({icon:d,label:p,val:m,href:h,color:v})=>O.jsxs("div",{className:"card",style:{padding:"16px 18px",cursor:h?"pointer":"default",display:"flex",alignItems:"center",gap:14},onClick:()=>h&&window.open(h,"_blank"),children:[O.jsx("div",{style:{width:36,height:36,borderRadius:8,flexShrink:0,background:`${v}12`,border:`1px solid ${v}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"},children:d}),O.jsxs("div",{children:[O.jsx("div",{className:"mono",style:{fontSize:".6rem",color:v,letterSpacing:".12em"},children:p}),O.jsx("div",{style:{fontSize:".82rem",marginTop:2},children:m})]}),h&&O.jsx("div",{style:{marginLeft:"auto",color:v,opacity:.5,fontSize:".78rem"},children:"→"})]},p))}),O.jsxs("div",{className:"card",style:{padding:22,textAlign:"center",background:"linear-gradient(135deg,rgba(0,212,255,.06),rgba(0,255,179,.03))",borderColor:"rgba(0,212,255,.2)"},children:[O.jsx("div",{style:{fontSize:"1.8rem",marginBottom:8},children:"🚀"}),O.jsx("div",{style:{fontWeight:700,marginBottom:6},children:"Available for hire"}),O.jsx("div",{style:{fontSize:".78rem",color:"var(--muted)",lineHeight:1.6},children:"Looking for internship or full-time roles in Data Engineering, Big Data, or Cloud."}),O.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:6,marginTop:14},children:[O.jsx("div",{style:{width:7,height:7,borderRadius:"50%",background:"#10B981",boxShadow:"0 0 8px #10B981",color:"#10B981",animation:"pulseGlow 2s infinite"}}),O.jsx("span",{className:"mono",style:{fontSize:".66rem",color:"#10B981"},children:"Open to opportunities"})]})]})]}),O.jsx("div",{className:"reveal-r",children:O.jsxs("div",{className:"card",style:{padding:34},children:[O.jsx("h3",{style:{fontWeight:700,fontSize:"1rem",marginBottom:22},children:"Send a Message"}),O.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12},children:[["NAME","Your name","name","text"],["EMAIL","your@email.com","email","email"]].map(([d,p,m,h])=>O.jsxs("div",{children:[O.jsx("label",{className:"mono",style:{fontSize:".6rem",color:"var(--teal)",display:"block",marginBottom:6,letterSpacing:".1em"},children:d}),O.jsx("input",{className:"form-inp",type:h,placeholder:p,value:o[m],onChange:v=>e({...o,[m]:v.target.value})})]},m))}),O.jsxs("div",{style:{marginBottom:12},children:[O.jsx("label",{className:"mono",style:{fontSize:".6rem",color:"var(--teal)",display:"block",marginBottom:6,letterSpacing:".1em"},children:"SUBJECT"}),O.jsx("input",{className:"form-inp",placeholder:"What's this about?",value:o.subject,onChange:d=>e({...o,subject:d.target.value})})]}),O.jsxs("div",{style:{marginBottom:22},children:[O.jsx("label",{className:"mono",style:{fontSize:".6rem",color:"var(--teal)",display:"block",marginBottom:6,letterSpacing:".1em"},children:"MESSAGE"}),O.jsx("textarea",{className:"form-inp",rows:5,placeholder:"Tell me about your project or opportunity...",style:{resize:"vertical"},value:o.msg,onChange:d=>e({...o,msg:d.target.value})})]}),O.jsx("button",{className:"btn-p",style:{width:"100%",justifyContent:"center"},onClick:l,children:i?"✓ Message Sent!":"Send Message →"}),O.jsxs("p",{style:{fontSize:".72rem",color:"var(--muted)",textAlign:"center",marginTop:12},children:["Or reach me at"," ",O.jsx("a",{href:"mailto:hamzazekri18@gmail.com",style:{color:"var(--cyan)",textDecoration:"none"},children:"hamzazekri18@gmail.com"})]})]})})]})]})})}function fA(){return O.jsxs("footer",{style:{borderTop:"1px solid var(--border)",padding:"28px 40px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",zIndex:2,flexWrap:"wrap",gap:14},children:[O.jsxs("div",{children:[O.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[O.jsx("div",{style:{width:6,height:6,borderRadius:"50%",background:"var(--cyan)",boxShadow:"0 0 8px var(--cyan)"}}),O.jsx("span",{className:"mono",style:{fontSize:".7rem",color:"var(--cyan)",fontWeight:600},children:"HZ.dev"})]}),O.jsx("span",{className:"mono",style:{fontSize:".65rem",color:"rgba(180,210,255,.3)"},children:"© 2026 Hamza Zekri — Data Engineer & Big Data Enthusiast"})]}),O.jsx("div",{style:{display:"flex",gap:16},children:[["GitHub","https://github.com/hzekrii"],["LinkedIn","https://linkedin.com/in/hamza-zekri-20088a238/"],["Email","mailto:hamzazekri18@gmail.com"]].map(([o,e])=>O.jsx("a",{href:e,target:"_blank",rel:"noreferrer",style:{color:"var(--muted)",textDecoration:"none",fontSize:".78rem",transition:"color .2s"},onMouseEnter:i=>i.target.style.color="var(--cyan)",onMouseLeave:i=>i.target.style.color="var(--muted)",children:o},o))}),O.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[O.jsx("div",{style:{width:6,height:6,borderRadius:"50%",background:"#10B981",color:"#10B981",animation:"pulseGlow 2s infinite"}}),O.jsx("span",{className:"mono",style:{fontSize:".66rem",color:"#10B981"},children:"Available for hire"})]})]})}function dA(){const[o,e]=xn.useState("home");return xn.useEffect(()=>{const i=document.querySelectorAll("section[id]"),r=new IntersectionObserver(c=>c.forEach(d=>{d.isIntersecting&&e(d.target.id)}),{threshold:.35}),l=new IntersectionObserver(c=>c.forEach(d=>{d.isIntersecting&&d.target.classList.add("vis")}),{threshold:.1});return i.forEach(c=>r.observe(c)),document.querySelectorAll(".reveal,.reveal-l,.reveal-r").forEach(c=>l.observe(c)),()=>{r.disconnect(),l.disconnect()}},[]),o}function hA(){const o=dA();return O.jsxs(O.Fragment,{children:[O.jsx(KT,{}),O.jsx(QT,{}),O.jsx("div",{className:"noise"}),O.jsx(tA,{active:o}),O.jsxs("main",{children:[O.jsx(nA,{}),O.jsx(iA,{}),O.jsx(rA,{}),O.jsx(lA,{}),O.jsx(cA,{}),O.jsx(uA,{})]}),O.jsx(fA,{})]})}PS.createRoot(document.getElementById("root")).render(O.jsx(xn.StrictMode,{children:O.jsx(hA,{})}));
