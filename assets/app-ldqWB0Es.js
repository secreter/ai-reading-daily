/**
* @vue/shared v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function t0(e){const t=Object.create(null);for(const a of e.split(","))t[a]=1;return a=>a in t}const ve={},ga=[],Tt=()=>{},b2=()=>!1,sn=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),a0=e=>e.startsWith("onUpdate:"),De=Object.assign,n0=(e,t)=>{const a=e.indexOf(t);a>-1&&e.splice(a,1)},_2=Object.prototype.hasOwnProperty,me=(e,t)=>_2.call(e,t),re=Array.isArray,Ta=e=>Kn(e)==="[object Map]",ll=e=>Kn(e)==="[object Set]",ie=e=>typeof e=="function",Pe=e=>typeof e=="string",Ct=e=>typeof e=="symbol",ye=e=>e!==null&&typeof e=="object",il=e=>(ye(e)||ie(e))&&ie(e.then)&&ie(e.catch),sl=Object.prototype.toString,Kn=e=>sl.call(e),g2=e=>Kn(e).slice(8,-1),cl=e=>Kn(e)==="[object Object]",o0=e=>Pe(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,va=t0(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Qn=e=>{const t=Object.create(null);return a=>t[a]||(t[a]=e(a))},T2=/-(\w)/g,Xe=Qn(e=>e.replace(T2,(t,a)=>a?a.toUpperCase():"")),v2=/\B([A-Z])/g,Ft=Qn(e=>e.replace(v2,"-$1").toLowerCase()),cn=Qn(e=>e.charAt(0).toUpperCase()+e.slice(1)),mo=Qn(e=>e?`on${cn(e)}`:""),Ut=(e,t)=>!Object.is(e,t),fo=(e,...t)=>{for(let a=0;a<e.length;a++)e[a](...t)},pl=(e,t,a,n=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:n,value:a})},k2=e=>{const t=parseFloat(e);return isNaN(t)?e:t},M2=e=>{const t=Pe(e)?Number(e):NaN;return isNaN(t)?e:t};let N0;const Yn=()=>N0||(N0=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Pa(e){if(re(e)){const t={};for(let a=0;a<e.length;a++){const n=e[a],o=Pe(n)?y2(n):Pa(n);if(o)for(const r in o)t[r]=o[r]}return t}else if(Pe(e)||ye(e))return e}const x2=/;(?![^(]*\))/g,E2=/:([^]+)/,O2=/\/\*[^]*?\*\//g;function y2(e){const t={};return e.replace(O2,"").split(x2).forEach(a=>{if(a){const n=a.split(E2);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function We(e){let t="";if(Pe(e))t=e;else if(re(e))for(let a=0;a<e.length;a++){const n=We(e[a]);n&&(t+=n+" ")}else if(ye(e))for(const a in e)e[a]&&(t+=a+" ");return t.trim()}function Io(e){if(!e)return null;let{class:t,style:a}=e;return t&&!Pe(t)&&(e.class=We(t)),a&&(e.style=Pa(a)),e}const q2="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",R2=t0(q2);function dl(e){return!!e||e===""}const hl=e=>!!(e&&e.__v_isRef===!0),Ae=e=>Pe(e)?e:e==null?"":re(e)||ye(e)&&(e.toString===sl||!ie(e.toString))?hl(e)?Ae(e.value):JSON.stringify(e,Al,2):String(e),Al=(e,t)=>hl(t)?Al(e,t.value):Ta(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((a,[n,o],r)=>(a[bo(n,r)+" =>"]=o,a),{})}:ll(t)?{[`Set(${t.size})`]:[...t.values()].map(a=>bo(a))}:Ct(t)?bo(t):ye(t)&&!re(t)&&!cl(t)?String(t):t,bo=(e,t="")=>{var a;return Ct(e)?`Symbol(${(a=e.description)!=null?a:t})`:e};/**
* @vue/reactivity v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Be;class P2{constructor(t=!1){this.detached=t,this._active=!0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Be,!t&&Be&&(this.index=(Be.scopes||(Be.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,a;if(this.scopes)for(t=0,a=this.scopes.length;t<a;t++)this.scopes[t].pause();for(t=0,a=this.effects.length;t<a;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,a;if(this.scopes)for(t=0,a=this.scopes.length;t<a;t++)this.scopes[t].resume();for(t=0,a=this.effects.length;t<a;t++)this.effects[t].resume()}}run(t){if(this._active){const a=Be;try{return Be=this,t()}finally{Be=a}}}on(){Be=this}off(){Be=this.parent}stop(t){if(this._active){this._active=!1;let a,n;for(a=0,n=this.effects.length;a<n;a++)this.effects[a].stop();for(this.effects.length=0,a=0,n=this.cleanups.length;a<n;a++)this.cleanups[a]();if(this.cleanups.length=0,this.scopes){for(a=0,n=this.scopes.length;a<n;a++)this.scopes[a].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function ul(){return Be}function L2(e,t=!1){Be&&Be.cleanups.push(e)}let xe;const _o=new WeakSet;class ml{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Be&&Be.active&&Be.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,_o.has(this)&&(_o.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Il(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,G0(this),bl(this);const t=xe,a=dt;xe=this,dt=!0;try{return this.fn()}finally{_l(this),xe=t,dt=a,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)i0(t);this.deps=this.depsTail=void 0,G0(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?_o.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){So(this)&&this.run()}get dirty(){return So(this)}}let fl=0,ja,Ua;function Il(e,t=!1){if(e.flags|=8,t){e.next=Ua,Ua=e;return}e.next=ja,ja=e}function r0(){fl++}function l0(){if(--fl>0)return;if(Ua){let t=Ua;for(Ua=void 0;t;){const a=t.next;t.next=void 0,t.flags&=-9,t=a}}let e;for(;ja;){let t=ja;for(ja=void 0;t;){const a=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(n){e||(e=n)}t=a}}if(e)throw e}function bl(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function _l(e){let t,a=e.depsTail,n=a;for(;n;){const o=n.prevDep;n.version===-1?(n===a&&(a=o),i0(n),C2(n)):t=n,n.dep.activeLink=n.prevActiveLink,n.prevActiveLink=void 0,n=o}e.deps=t,e.depsTail=a}function So(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(gl(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function gl(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Qa))return;e.globalVersion=Qa;const t=e.dep;if(e.flags|=2,t.version>0&&!e.isSSR&&e.deps&&!So(e)){e.flags&=-3;return}const a=xe,n=dt;xe=e,dt=!0;try{bl(e);const o=e.fn(e._value);(t.version===0||Ut(o,e._value))&&(e._value=o,t.version++)}catch(o){throw t.version++,o}finally{xe=a,dt=n,_l(e),e.flags&=-3}}function i0(e,t=!1){const{dep:a,prevSub:n,nextSub:o}=e;if(n&&(n.nextSub=o,e.prevSub=void 0),o&&(o.prevSub=n,e.nextSub=void 0),a.subs===e&&(a.subs=n,!n&&a.computed)){a.computed.flags&=-5;for(let r=a.computed.deps;r;r=r.nextDep)i0(r,!0)}!t&&!--a.sc&&a.map&&a.map.delete(a.key)}function C2(e){const{prevDep:t,nextDep:a}=e;t&&(t.nextDep=a,e.prevDep=void 0),a&&(a.prevDep=t,e.nextDep=void 0)}let dt=!0;const Tl=[];function Wt(){Tl.push(dt),dt=!1}function Kt(){const e=Tl.pop();dt=e===void 0?!0:e}function G0(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const a=xe;xe=void 0;try{t()}finally{xe=a}}}let Qa=0;class z2{constructor(t,a){this.sub=t,this.dep=a,this.version=a.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Jn{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0}track(t){if(!xe||!dt||xe===this.computed)return;let a=this.activeLink;if(a===void 0||a.sub!==xe)a=this.activeLink=new z2(xe,this),xe.deps?(a.prevDep=xe.depsTail,xe.depsTail.nextDep=a,xe.depsTail=a):xe.deps=xe.depsTail=a,vl(a);else if(a.version===-1&&(a.version=this.version,a.nextDep)){const n=a.nextDep;n.prevDep=a.prevDep,a.prevDep&&(a.prevDep.nextDep=n),a.prevDep=xe.depsTail,a.nextDep=void 0,xe.depsTail.nextDep=a,xe.depsTail=a,xe.deps===a&&(xe.deps=n)}return a}trigger(t){this.version++,Qa++,this.notify(t)}notify(t){r0();try{for(let a=this.subs;a;a=a.prevSub)a.sub.notify()&&a.sub.dep.notify()}finally{l0()}}}function vl(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let n=t.deps;n;n=n.nextDep)vl(n)}const a=e.dep.subs;a!==e&&(e.prevSub=a,a&&(a.nextSub=e)),e.dep.subs=e}}const Hn=new WeakMap,na=Symbol(""),Vo=Symbol(""),Ya=Symbol("");function Ge(e,t,a){if(dt&&xe){let n=Hn.get(e);n||Hn.set(e,n=new Map);let o=n.get(a);o||(n.set(a,o=new Jn),o.map=n,o.key=a),o.track()}}function qt(e,t,a,n,o,r){const l=Hn.get(e);if(!l){Qa++;return}const s=c=>{c&&c.trigger()};if(r0(),t==="clear")l.forEach(s);else{const c=re(e),p=c&&o0(a);if(c&&a==="length"){const d=Number(n);l.forEach((h,u)=>{(u==="length"||u===Ya||!Ct(u)&&u>=d)&&s(h)})}else switch((a!==void 0||l.has(void 0))&&s(l.get(a)),p&&s(l.get(Ya)),t){case"add":c?p&&s(l.get("length")):(s(l.get(na)),Ta(e)&&s(l.get(Vo)));break;case"delete":c||(s(l.get(na)),Ta(e)&&s(l.get(Vo)));break;case"set":Ta(e)&&s(l.get(na));break}}l0()}function w2(e,t){const a=Hn.get(e);return a&&a.get(t)}function ua(e){const t=he(e);return t===e?t:(Ge(t,"iterate",Ya),ct(e)?t:t.map(Ze))}function Xn(e){return Ge(e=he(e),"iterate",Ya),e}const D2={__proto__:null,[Symbol.iterator](){return go(this,Symbol.iterator,Ze)},concat(...e){return ua(this).concat(...e.map(t=>re(t)?ua(t):t))},entries(){return go(this,"entries",e=>(e[1]=Ze(e[1]),e))},every(e,t){return kt(this,"every",e,t,void 0,arguments)},filter(e,t){return kt(this,"filter",e,t,a=>a.map(Ze),arguments)},find(e,t){return kt(this,"find",e,t,Ze,arguments)},findIndex(e,t){return kt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return kt(this,"findLast",e,t,Ze,arguments)},findLastIndex(e,t){return kt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return kt(this,"forEach",e,t,void 0,arguments)},includes(...e){return To(this,"includes",e)},indexOf(...e){return To(this,"indexOf",e)},join(e){return ua(this).join(e)},lastIndexOf(...e){return To(this,"lastIndexOf",e)},map(e,t){return kt(this,"map",e,t,void 0,arguments)},pop(){return Da(this,"pop")},push(...e){return Da(this,"push",e)},reduce(e,...t){return Z0(this,"reduce",e,t)},reduceRight(e,...t){return Z0(this,"reduceRight",e,t)},shift(){return Da(this,"shift")},some(e,t){return kt(this,"some",e,t,void 0,arguments)},splice(...e){return Da(this,"splice",e)},toReversed(){return ua(this).toReversed()},toSorted(e){return ua(this).toSorted(e)},toSpliced(...e){return ua(this).toSpliced(...e)},unshift(...e){return Da(this,"unshift",e)},values(){return go(this,"values",Ze)}};function go(e,t,a){const n=Xn(e),o=n[t]();return n!==e&&!ct(e)&&(o._next=o.next,o.next=()=>{const r=o._next();return r.value&&(r.value=a(r.value)),r}),o}const S2=Array.prototype;function kt(e,t,a,n,o,r){const l=Xn(e),s=l!==e&&!ct(e),c=l[t];if(c!==S2[t]){const h=c.apply(e,r);return s?Ze(h):h}let p=a;l!==e&&(s?p=function(h,u){return a.call(this,Ze(h),u,e)}:a.length>2&&(p=function(h,u){return a.call(this,h,u,e)}));const d=c.call(l,p,n);return s&&o?o(d):d}function Z0(e,t,a,n){const o=Xn(e);let r=a;return o!==e&&(ct(e)?a.length>3&&(r=function(l,s,c){return a.call(this,l,s,c,e)}):r=function(l,s,c){return a.call(this,l,Ze(s),c,e)}),o[t](r,...n)}function To(e,t,a){const n=he(e);Ge(n,"iterate",Ya);const o=n[t](...a);return(o===-1||o===!1)&&s0(a[0])?(a[0]=he(a[0]),n[t](...a)):o}function Da(e,t,a=[]){Wt(),r0();const n=he(e)[t].apply(e,a);return l0(),Kt(),n}const V2=t0("__proto__,__v_isRef,__isVue"),kl=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ct));function H2(e){Ct(e)||(e=String(e));const t=he(this);return Ge(t,"has",e),t.hasOwnProperty(e)}class Ml{constructor(t=!1,a=!1){this._isReadonly=t,this._isShallow=a}get(t,a,n){if(a==="__v_skip")return t.__v_skip;const o=this._isReadonly,r=this._isShallow;if(a==="__v_isReactive")return!o;if(a==="__v_isReadonly")return o;if(a==="__v_isShallow")return r;if(a==="__v_raw")return n===(o?r?Rl:ql:r?yl:Ol).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(n)?t:void 0;const l=re(t);if(!o){let c;if(l&&(c=D2[a]))return c;if(a==="hasOwnProperty")return H2}const s=Reflect.get(t,a,Le(t)?t:n);return(Ct(a)?kl.has(a):V2(a))||(o||Ge(t,"get",a),r)?s:Le(s)?l&&o0(a)?s:s.value:ye(s)?o?La(s):sa(s):s}}class xl extends Ml{constructor(t=!1){super(!1,t)}set(t,a,n,o){let r=t[a];if(!this._isShallow){const c=ca(r);if(!ct(n)&&!ca(n)&&(r=he(r),n=he(n)),!re(t)&&Le(r)&&!Le(n))return c?!1:(r.value=n,!0)}const l=re(t)&&o0(a)?Number(a)<t.length:me(t,a),s=Reflect.set(t,a,n,Le(t)?t:o);return t===he(o)&&(l?Ut(n,r)&&qt(t,"set",a,n):qt(t,"add",a,n)),s}deleteProperty(t,a){const n=me(t,a);t[a];const o=Reflect.deleteProperty(t,a);return o&&n&&qt(t,"delete",a,void 0),o}has(t,a){const n=Reflect.has(t,a);return(!Ct(a)||!kl.has(a))&&Ge(t,"has",a),n}ownKeys(t){return Ge(t,"iterate",re(t)?"length":na),Reflect.ownKeys(t)}}class El extends Ml{constructor(t=!1){super(!0,t)}set(t,a){return!0}deleteProperty(t,a){return!0}}const N2=new xl,G2=new El,Z2=new xl(!0),j2=new El(!0),Ho=e=>e,gn=e=>Reflect.getPrototypeOf(e);function U2(e,t,a){return function(...n){const o=this.__v_raw,r=he(o),l=Ta(r),s=e==="entries"||e===Symbol.iterator&&l,c=e==="keys"&&l,p=o[e](...n),d=a?Ho:t?No:Ze;return!t&&Ge(r,"iterate",c?Vo:na),{next(){const{value:h,done:u}=p.next();return u?{value:h,done:u}:{value:s?[d(h[0]),d(h[1])]:d(h),done:u}},[Symbol.iterator](){return this}}}}function Tn(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function $2(e,t){const a={get(o){const r=this.__v_raw,l=he(r),s=he(o);e||(Ut(o,s)&&Ge(l,"get",o),Ge(l,"get",s));const{has:c}=gn(l),p=t?Ho:e?No:Ze;if(c.call(l,o))return p(r.get(o));if(c.call(l,s))return p(r.get(s));r!==l&&r.get(o)},get size(){const o=this.__v_raw;return!e&&Ge(he(o),"iterate",na),Reflect.get(o,"size",o)},has(o){const r=this.__v_raw,l=he(r),s=he(o);return e||(Ut(o,s)&&Ge(l,"has",o),Ge(l,"has",s)),o===s?r.has(o):r.has(o)||r.has(s)},forEach(o,r){const l=this,s=l.__v_raw,c=he(s),p=t?Ho:e?No:Ze;return!e&&Ge(c,"iterate",na),s.forEach((d,h)=>o.call(r,p(d),p(h),l))}};return De(a,e?{add:Tn("add"),set:Tn("set"),delete:Tn("delete"),clear:Tn("clear")}:{add(o){!t&&!ct(o)&&!ca(o)&&(o=he(o));const r=he(this);return gn(r).has.call(r,o)||(r.add(o),qt(r,"add",o,o)),this},set(o,r){!t&&!ct(r)&&!ca(r)&&(r=he(r));const l=he(this),{has:s,get:c}=gn(l);let p=s.call(l,o);p||(o=he(o),p=s.call(l,o));const d=c.call(l,o);return l.set(o,r),p?Ut(r,d)&&qt(l,"set",o,r):qt(l,"add",o,r),this},delete(o){const r=he(this),{has:l,get:s}=gn(r);let c=l.call(r,o);c||(o=he(o),c=l.call(r,o)),s&&s.call(r,o);const p=r.delete(o);return c&&qt(r,"delete",o,void 0),p},clear(){const o=he(this),r=o.size!==0,l=o.clear();return r&&qt(o,"clear",void 0,void 0),l}}),["keys","values","entries",Symbol.iterator].forEach(o=>{a[o]=U2(o,e,t)}),a}function eo(e,t){const a=$2(e,t);return(n,o,r)=>o==="__v_isReactive"?!e:o==="__v_isReadonly"?e:o==="__v_raw"?n:Reflect.get(me(a,o)&&o in n?a:n,o,r)}const B2={get:eo(!1,!1)},F2={get:eo(!1,!0)},W2={get:eo(!0,!1)},K2={get:eo(!0,!0)},Ol=new WeakMap,yl=new WeakMap,ql=new WeakMap,Rl=new WeakMap;function Q2(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Y2(e){return e.__v_skip||!Object.isExtensible(e)?0:Q2(g2(e))}function sa(e){return ca(e)?e:to(e,!1,N2,B2,Ol)}function Pl(e){return to(e,!1,Z2,F2,yl)}function La(e){return to(e,!0,G2,W2,ql)}function J2(e){return to(e,!0,j2,K2,Rl)}function to(e,t,a,n,o){if(!ye(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const r=o.get(e);if(r)return r;const l=Y2(e);if(l===0)return e;const s=new Proxy(e,l===2?n:a);return o.set(e,s),s}function oa(e){return ca(e)?oa(e.__v_raw):!!(e&&e.__v_isReactive)}function ca(e){return!!(e&&e.__v_isReadonly)}function ct(e){return!!(e&&e.__v_isShallow)}function s0(e){return e?!!e.__v_raw:!1}function he(e){const t=e&&e.__v_raw;return t?he(t):e}function X2(e){return!me(e,"__v_skip")&&Object.isExtensible(e)&&pl(e,"__v_skip",!0),e}const Ze=e=>ye(e)?sa(e):e,No=e=>ye(e)?La(e):e;function Le(e){return e?e.__v_isRef===!0:!1}function Ke(e){return Ll(e,!1)}function ge(e){return Ll(e,!0)}function Ll(e,t){return Le(e)?e:new es(e,t)}class es{constructor(t,a){this.dep=new Jn,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=a?t:he(t),this._value=a?t:Ze(t),this.__v_isShallow=a}get value(){return this.dep.track(),this._value}set value(t){const a=this._rawValue,n=this.__v_isShallow||ct(t)||ca(t);t=n?t:he(t),Ut(t,a)&&(this._rawValue=t,this._value=n?t:Ze(t),this.dep.trigger())}}function Z(e){return Le(e)?e.value:e}function Ee(e){return ie(e)?e():Z(e)}const ts={get:(e,t,a)=>t==="__v_raw"?e:Z(Reflect.get(e,t,a)),set:(e,t,a,n)=>{const o=e[t];return Le(o)&&!Le(a)?(o.value=a,!0):Reflect.set(e,t,a,n)}};function Cl(e){return oa(e)?e:new Proxy(e,ts)}class as{constructor(t){this.__v_isRef=!0,this._value=void 0;const a=this.dep=new Jn,{get:n,set:o}=t(a.track.bind(a),a.trigger.bind(a));this._get=n,this._set=o}get value(){return this._value=this._get()}set value(t){this._set(t)}}function zl(e){return new as(e)}function wl(e){const t=re(e)?new Array(e.length):{};for(const a in e)t[a]=Sl(e,a);return t}class ns{constructor(t,a,n){this._object=t,this._key=a,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0}get value(){const t=this._object[this._key];return this._value=t===void 0?this._defaultValue:t}set value(t){this._object[this._key]=t}get dep(){return w2(he(this._object),this._key)}}class os{constructor(t){this._getter=t,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function Dl(e,t,a){return Le(e)?e:ie(e)?new os(e):ye(e)&&arguments.length>1?Sl(e,t,a):Ke(e)}function Sl(e,t,a){const n=e[t];return Le(n)?n:new ns(e,t,a)}class rs{constructor(t,a,n){this.fn=t,this.setter=a,this._value=void 0,this.dep=new Jn(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Qa-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!a,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&xe!==this)return Il(this,!0),!0}get value(){const t=this.dep.track();return gl(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function ls(e,t,a=!1){let n,o;return ie(e)?n=e:(n=e.get,o=e.set),new rs(n,o,a)}const vn={},Nn=new WeakMap;let ea;function is(e,t=!1,a=ea){if(a){let n=Nn.get(a);n||Nn.set(a,n=[]),n.push(e)}}function ss(e,t,a=ve){const{immediate:n,deep:o,once:r,scheduler:l,augmentJob:s,call:c}=a,p=T=>o?T:ct(T)||o===!1||o===0?Rt(T,1):Rt(T);let d,h,u,f,b=!1,g=!1;if(Le(e)?(h=()=>e.value,b=ct(e)):oa(e)?(h=()=>p(e),b=!0):re(e)?(g=!0,b=e.some(T=>oa(T)||ct(T)),h=()=>e.map(T=>{if(Le(T))return T.value;if(oa(T))return p(T);if(ie(T))return c?c(T,2):T()})):ie(e)?t?h=c?()=>c(e,2):e:h=()=>{if(u){Wt();try{u()}finally{Kt()}}const T=ea;ea=d;try{return c?c(e,3,[f]):e(f)}finally{ea=T}}:h=Tt,t&&o){const T=h,N=o===!0?1/0:o;h=()=>Rt(T(),N)}const k=ul(),x=()=>{d.stop(),k&&k.active&&n0(k.effects,d)};if(r&&t){const T=t;t=(...N)=>{T(...N),x()}}let E=g?new Array(e.length).fill(vn):vn;const I=T=>{if(!(!(d.flags&1)||!d.dirty&&!T))if(t){const N=d.run();if(o||b||(g?N.some((K,y)=>Ut(K,E[y])):Ut(N,E))){u&&u();const K=ea;ea=d;try{const y=[N,E===vn?void 0:g&&E[0]===vn?[]:E,f];c?c(t,3,y):t(...y),E=N}finally{ea=K}}}else d.run()};return s&&s(I),d=new ml(h),d.scheduler=l?()=>l(I,!1):I,f=T=>is(T,!1,d),u=d.onStop=()=>{const T=Nn.get(d);if(T){if(c)c(T,4);else for(const N of T)N();Nn.delete(d)}},t?n?I(!0):E=d.run():l?l(I.bind(null,!0),!0):d.run(),x.pause=d.pause.bind(d),x.resume=d.resume.bind(d),x.stop=x,x}function Rt(e,t=1/0,a){if(t<=0||!ye(e)||e.__v_skip||(a=a||new Set,a.has(e)))return e;if(a.add(e),t--,Le(e))Rt(e.value,t,a);else if(re(e))for(let n=0;n<e.length;n++)Rt(e[n],t,a);else if(ll(e)||Ta(e))e.forEach(n=>{Rt(n,t,a)});else if(cl(e)){for(const n in e)Rt(e[n],t,a);for(const n of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,n)&&Rt(e[n],t,a)}return e}/**
* @vue/runtime-core v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function pn(e,t,a,n){try{return n?e(...n):e()}catch(o){dn(o,t,a)}}function At(e,t,a,n){if(ie(e)){const o=pn(e,t,a,n);return o&&il(o)&&o.catch(r=>{dn(r,t,a)}),o}if(re(e)){const o=[];for(let r=0;r<e.length;r++)o.push(At(e[r],t,a,n));return o}}function dn(e,t,a,n=!0){const o=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:l}=t&&t.appContext.config||ve;if(t){let s=t.parent;const c=t.proxy,p=`https://vuejs.org/error-reference/#runtime-${a}`;for(;s;){const d=s.ec;if(d){for(let h=0;h<d.length;h++)if(d[h](e,c,p)===!1)return}s=s.parent}if(r){Wt(),pn(r,null,10,[e,c,p]),Kt();return}}cs(e,a,o,n,l)}function cs(e,t,a,n=!0,o=!1){if(o)throw e;console.error(e)}const Fe=[];let _t=-1;const ka=[];let Ht=null,Ia=0;const Vl=Promise.resolve();let Gn=null;function hn(e){const t=Gn||Vl;return e?t.then(this?e.bind(this):e):t}function ps(e){let t=_t+1,a=Fe.length;for(;t<a;){const n=t+a>>>1,o=Fe[n],r=Ja(o);r<e||r===e&&o.flags&2?t=n+1:a=n}return t}function c0(e){if(!(e.flags&1)){const t=Ja(e),a=Fe[Fe.length-1];!a||!(e.flags&2)&&t>=Ja(a)?Fe.push(e):Fe.splice(ps(t),0,e),e.flags|=1,Hl()}}function Hl(){Gn||(Gn=Vl.then(Nl))}function ds(e){re(e)?ka.push(...e):Ht&&e.id===-1?Ht.splice(Ia+1,0,e):e.flags&1||(ka.push(e),e.flags|=1),Hl()}function j0(e,t,a=_t+1){for(;a<Fe.length;a++){const n=Fe[a];if(n&&n.flags&2){if(e&&n.id!==e.uid)continue;Fe.splice(a,1),a--,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Zn(e){if(ka.length){const t=[...new Set(ka)].sort((a,n)=>Ja(a)-Ja(n));if(ka.length=0,Ht){Ht.push(...t);return}for(Ht=t,Ia=0;Ia<Ht.length;Ia++){const a=Ht[Ia];a.flags&4&&(a.flags&=-2),a.flags&8||a(),a.flags&=-2}Ht=null,Ia=0}}const Ja=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Nl(e){try{for(_t=0;_t<Fe.length;_t++){const t=Fe[_t];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),pn(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;_t<Fe.length;_t++){const t=Fe[_t];t&&(t.flags&=-2)}_t=-1,Fe.length=0,Zn(),Gn=null,(Fe.length||ka.length)&&Nl()}}let ze=null,Gl=null;function jn(e){const t=ze;return ze=e,Gl=e&&e.type.__scopeId||null,t}function _e(e,t=ze,a){if(!t||e._n)return e;const n=(...o)=>{n._d&&ar(-1);const r=jn(t);let l;try{l=e(...o)}finally{jn(r),n._d&&ar(1)}return l};return n._n=!0,n._c=!0,n._d=!0,n}function Un(e,t){if(ze===null)return e;const a=ro(ze),n=e.dirs||(e.dirs=[]);for(let o=0;o<t.length;o++){let[r,l,s,c=ve]=t[o];r&&(ie(r)&&(r={mounted:r,updated:r}),r.deep&&Rt(l),n.push({dir:r,instance:a,value:l,oldValue:void 0,arg:s,modifiers:c}))}return e}function gt(e,t,a,n){const o=e.dirs,r=t&&t.dirs;for(let l=0;l<o.length;l++){const s=o[l];r&&(s.oldValue=r[l].value);let c=s.dir[n];c&&(Wt(),At(c,a,8,[e.el,s,e,t]),Kt())}}const hs=Symbol("_vte"),Zl=e=>e.__isTeleport,Nt=Symbol("_leaveCb"),kn=Symbol("_enterCb");function As(){const e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return rt(()=>{e.isMounted=!0}),d0(()=>{e.isUnmounting=!0}),e}const lt=[Function,Array],jl={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:lt,onEnter:lt,onAfterEnter:lt,onEnterCancelled:lt,onBeforeLeave:lt,onLeave:lt,onAfterLeave:lt,onLeaveCancelled:lt,onBeforeAppear:lt,onAppear:lt,onAfterAppear:lt,onAppearCancelled:lt},Ul=e=>{const t=e.subTree;return t.component?Ul(t.component):t},us={name:"BaseTransition",props:jl,setup(e,{slots:t}){const a=ha(),n=As();return()=>{const o=t.default&&Fl(t.default(),!0);if(!o||!o.length)return;const r=$l(o),l=he(e),{mode:s}=l;if(n.isLeaving)return vo(r);const c=U0(r);if(!c)return vo(r);let p=Go(c,l,n,a,h=>p=h);c.type!==je&&Xa(c,p);let d=a.subTree&&U0(a.subTree);if(d&&d.type!==je&&!aa(c,d)&&Ul(a).type!==je){let h=Go(d,l,n,a);if(Xa(d,h),s==="out-in"&&c.type!==je)return n.isLeaving=!0,h.afterLeave=()=>{n.isLeaving=!1,a.job.flags&8||a.update(),delete h.afterLeave,d=void 0},vo(r);s==="in-out"&&c.type!==je?h.delayLeave=(u,f,b)=>{const g=Bl(n,d);g[String(d.key)]=d,u[Nt]=()=>{f(),u[Nt]=void 0,delete p.delayedLeave,d=void 0},p.delayedLeave=()=>{b(),delete p.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return r}}};function $l(e){let t=e[0];if(e.length>1){for(const a of e)if(a.type!==je){t=a;break}}return t}const ms=us;function Bl(e,t){const{leavingVNodes:a}=e;let n=a.get(t.type);return n||(n=Object.create(null),a.set(t.type,n)),n}function Go(e,t,a,n,o){const{appear:r,mode:l,persisted:s=!1,onBeforeEnter:c,onEnter:p,onAfterEnter:d,onEnterCancelled:h,onBeforeLeave:u,onLeave:f,onAfterLeave:b,onLeaveCancelled:g,onBeforeAppear:k,onAppear:x,onAfterAppear:E,onAppearCancelled:I}=t,T=String(e.key),N=Bl(a,e),K=(V,w)=>{V&&At(V,n,9,w)},y=(V,w)=>{const C=w[1];K(V,w),re(V)?V.every(v=>v.length<=1)&&C():V.length<=1&&C()},M={mode:l,persisted:s,beforeEnter(V){let w=c;if(!a.isMounted)if(r)w=k||c;else return;V[Nt]&&V[Nt](!0);const C=N[T];C&&aa(e,C)&&C.el[Nt]&&C.el[Nt](),K(w,[V])},enter(V){let w=p,C=d,v=h;if(!a.isMounted)if(r)w=x||p,C=E||d,v=I||h;else return;let R=!1;const J=V[kn]=ne=>{R||(R=!0,ne?K(v,[V]):K(C,[V]),M.delayedLeave&&M.delayedLeave(),V[kn]=void 0)};w?y(w,[V,J]):J()},leave(V,w){const C=String(e.key);if(V[kn]&&V[kn](!0),a.isUnmounting)return w();K(u,[V]);let v=!1;const R=V[Nt]=J=>{v||(v=!0,w(),J?K(g,[V]):K(b,[V]),V[Nt]=void 0,N[C]===e&&delete N[C])};N[C]=e,f?y(f,[V,R]):R()},clone(V){const w=Go(V,t,a,n,o);return o&&o(w),w}};return M}function vo(e){if(An(e))return e=Bt(e),e.children=null,e}function U0(e){if(!An(e))return Zl(e.type)&&e.children?$l(e.children):e;const{shapeFlag:t,children:a}=e;if(a){if(t&16)return a[0];if(t&32&&ie(a.default))return a.default()}}function Xa(e,t){e.shapeFlag&6&&e.component?(e.transition=t,Xa(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Fl(e,t=!1,a){let n=[],o=0;for(let r=0;r<e.length;r++){let l=e[r];const s=a==null?l.key:String(a)+String(l.key!=null?l.key:r);l.type===fe?(l.patchFlag&128&&o++,n=n.concat(Fl(l.children,t,s))):(t||l.type!==je)&&n.push(s!=null?Bt(l,{key:s}):l)}if(o>1)for(let r=0;r<n.length;r++)n[r].patchFlag=-2;return n}/*! #__NO_SIDE_EFFECTS__ */function de(e,t){return ie(e)?De({name:e.name},t,{setup:e}):e}function p0(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function $0(e){const t=ha(),a=ge(null);if(t){const o=t.refs===ve?t.refs={}:t.refs;Object.defineProperty(o,e,{enumerable:!0,get:()=>a.value,set:r=>a.value=r})}return a}function en(e,t,a,n,o=!1){if(re(e)){e.forEach((b,g)=>en(b,t&&(re(t)?t[g]:t),a,n,o));return}if(ra(n)&&!o){n.shapeFlag&512&&n.type.__asyncResolved&&n.component.subTree.component&&en(e,t,a,n.component.subTree);return}const r=n.shapeFlag&4?ro(n.component):n.el,l=o?null:r,{i:s,r:c}=e,p=t&&t.r,d=s.refs===ve?s.refs={}:s.refs,h=s.setupState,u=he(h),f=h===ve?()=>!1:b=>me(u,b);if(p!=null&&p!==c&&(Pe(p)?(d[p]=null,f(p)&&(h[p]=null)):Le(p)&&(p.value=null)),ie(c))pn(c,s,12,[l,d]);else{const b=Pe(c),g=Le(c);if(b||g){const k=()=>{if(e.f){const x=b?f(c)?h[c]:d[c]:c.value;o?re(x)&&n0(x,r):re(x)?x.includes(r)||x.push(r):b?(d[c]=[r],f(c)&&(h[c]=d[c])):(c.value=[r],e.k&&(d[e.k]=c.value))}else b?(d[c]=l,f(c)&&(h[c]=l)):g&&(c.value=l,e.k&&(d[e.k]=l))};l?(k.id=-1,nt(k,a)):k()}}}let B0=!1;const ma=()=>{B0||(console.error("Hydration completed but contains mismatches."),B0=!0)},fs=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",Is=e=>e.namespaceURI.includes("MathML"),Mn=e=>{if(e.nodeType===1){if(fs(e))return"svg";if(Is(e))return"mathml"}},_a=e=>e.nodeType===8;function bs(e){const{mt:t,p:a,o:{patchProp:n,createText:o,nextSibling:r,parentNode:l,remove:s,insert:c,createComment:p}}=e,d=(I,T)=>{if(!T.hasChildNodes()){a(null,I,T),Zn(),T._vnode=I;return}h(T.firstChild,I,null,null,null),Zn(),T._vnode=I},h=(I,T,N,K,y,M=!1)=>{M=M||!!T.dynamicChildren;const V=_a(I)&&I.data==="[",w=()=>g(I,T,N,K,y,V),{type:C,ref:v,shapeFlag:R,patchFlag:J}=T;let ne=I.nodeType;T.el=I,J===-2&&(M=!1,T.dynamicChildren=null);let D=null;switch(C){case ia:ne!==3?T.children===""?(c(T.el=o(""),l(I),I),D=I):D=w():(I.data!==T.children&&(ma(),I.data=T.children),D=r(I));break;case je:E(I)?(D=r(I),x(T.el=I.content.firstChild,I,N)):ne!==8||V?D=w():D=r(I);break;case Ba:if(V&&(I=r(I),ne=I.nodeType),ne===1||ne===3){D=I;const Q=!T.children.length;for(let $=0;$<T.staticCount;$++)Q&&(T.children+=D.nodeType===1?D.outerHTML:D.data),$===T.staticCount-1&&(T.anchor=D),D=r(D);return V?r(D):D}else w();break;case fe:V?D=b(I,T,N,K,y,M):D=w();break;default:if(R&1)(ne!==1||T.type.toLowerCase()!==I.tagName.toLowerCase())&&!E(I)?D=w():D=u(I,T,N,K,y,M);else if(R&6){T.slotScopeIds=y;const Q=l(I);if(V?D=k(I):_a(I)&&I.data==="teleport start"?D=k(I,I.data,"teleport end"):D=r(I),t(T,Q,null,N,K,Mn(Q),M),ra(T)&&!T.type.__asyncResolved){let $;V?($=le(fe),$.anchor=D?D.previousSibling:Q.lastChild):$=I.nodeType===3?vt(""):le("div"),$.el=I,T.component.subTree=$}}else R&64?ne!==8?D=w():D=T.type.hydrate(I,T,N,K,y,M,e,f):R&128&&(D=T.type.hydrate(I,T,N,K,Mn(l(I)),y,M,e,h))}return v!=null&&en(v,null,K,T),D},u=(I,T,N,K,y,M)=>{M=M||!!T.dynamicChildren;const{type:V,props:w,patchFlag:C,shapeFlag:v,dirs:R,transition:J}=T,ne=V==="input"||V==="option";if(ne||C!==-1){R&&gt(T,null,N,"created");let D=!1;if(E(I)){D=pi(null,J)&&N&&N.vnode.props&&N.vnode.props.appear;const $=I.content.firstChild;D&&J.beforeEnter($),x($,I,N),T.el=I=$}if(v&16&&!(w&&(w.innerHTML||w.textContent))){let $=f(I.firstChild,T,I,N,K,y,M);for(;$;){xn(I,1)||ma();const Ie=$;$=$.nextSibling,s(Ie)}}else if(v&8){let $=T.children;$[0]===`
`&&(I.tagName==="PRE"||I.tagName==="TEXTAREA")&&($=$.slice(1)),I.textContent!==$&&(xn(I,0)||ma(),I.textContent=T.children)}if(w){if(ne||!M||C&48){const $=I.tagName.includes("-");for(const Ie in w)(ne&&(Ie.endsWith("value")||Ie==="indeterminate")||sn(Ie)&&!va(Ie)||Ie[0]==="."||$)&&n(I,Ie,null,w[Ie],void 0,N)}else if(w.onClick)n(I,"onClick",null,w.onClick,void 0,N);else if(C&4&&oa(w.style))for(const $ in w.style)w.style[$]}let Q;(Q=w&&w.onVnodeBeforeMount)&&it(Q,N,T),R&&gt(T,null,N,"beforeMount"),((Q=w&&w.onVnodeMounted)||R||D)&&Ii(()=>{Q&&it(Q,N,T),D&&J.enter(I),R&&gt(T,null,N,"mounted")},K)}return I.nextSibling},f=(I,T,N,K,y,M,V)=>{V=V||!!T.dynamicChildren;const w=T.children,C=w.length;for(let v=0;v<C;v++){const R=V?w[v]:w[v]=st(w[v]),J=R.type===ia;I?(J&&!V&&v+1<C&&st(w[v+1]).type===ia&&(c(o(I.data.slice(R.children.length)),N,r(I)),I.data=R.children),I=h(I,R,K,y,M,V)):J&&!R.children?c(R.el=o(""),N):(xn(N,1)||ma(),a(null,R,N,null,K,y,Mn(N),M))}return I},b=(I,T,N,K,y,M)=>{const{slotScopeIds:V}=T;V&&(y=y?y.concat(V):V);const w=l(I),C=f(r(I),T,w,N,K,y,M);return C&&_a(C)&&C.data==="]"?r(T.anchor=C):(ma(),c(T.anchor=p("]"),w,C),C)},g=(I,T,N,K,y,M)=>{if(xn(I.parentElement,1)||ma(),T.el=null,M){const C=k(I);for(;;){const v=r(I);if(v&&v!==C)s(v);else break}}const V=r(I),w=l(I);return s(I),a(null,T,w,V,N,K,Mn(w),y),N&&(N.vnode.el=T.el,mi(N,T.el)),V},k=(I,T="[",N="]")=>{let K=0;for(;I;)if(I=r(I),I&&_a(I)&&(I.data===T&&K++,I.data===N)){if(K===0)return r(I);K--}return I},x=(I,T,N)=>{const K=T.parentNode;K&&K.replaceChild(I,T);let y=N;for(;y;)y.vnode.el===T&&(y.vnode.el=y.subTree.el=I),y=y.parent},E=I=>I.nodeType===1&&I.tagName==="TEMPLATE";return[d,h]}const F0="data-allow-mismatch",_s={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function xn(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(F0);)e=e.parentElement;const a=e&&e.getAttribute(F0);if(a==null)return!1;if(a==="")return!0;{const n=a.split(",");return t===0&&n.includes("children")?!0:a.split(",").includes(_s[t])}}Yn().requestIdleCallback;Yn().cancelIdleCallback;function gs(e,t){if(_a(e)&&e.data==="["){let a=1,n=e.nextSibling;for(;n;){if(n.nodeType===1){if(t(n)===!1)break}else if(_a(n))if(n.data==="]"){if(--a===0)break}else n.data==="["&&a++;n=n.nextSibling}}else t(e)}const ra=e=>!!e.type.__asyncLoader;/*! #__NO_SIDE_EFFECTS__ */function Ts(e){ie(e)&&(e={loader:e});const{loader:t,loadingComponent:a,errorComponent:n,delay:o=200,hydrate:r,timeout:l,suspensible:s=!0,onError:c}=e;let p=null,d,h=0;const u=()=>(h++,p=null,f()),f=()=>{let b;return p||(b=p=t().catch(g=>{if(g=g instanceof Error?g:new Error(String(g)),c)return new Promise((k,x)=>{c(g,()=>k(u()),()=>x(g),h+1)});throw g}).then(g=>b!==p&&p?p:(g&&(g.__esModule||g[Symbol.toStringTag]==="Module")&&(g=g.default),d=g,g)))};return de({name:"AsyncComponentWrapper",__asyncLoader:f,__asyncHydrate(b,g,k){const x=r?()=>{const E=r(k,I=>gs(b,I));E&&(g.bum||(g.bum=[])).push(E)}:k;d?x():f().then(()=>!g.isUnmounted&&x())},get __asyncResolved(){return d},setup(){const b=Ce;if(p0(b),d)return()=>ko(d,b);const g=I=>{p=null,dn(I,b,13,!n)};if(s&&b.suspense||Oa)return f().then(I=>()=>ko(I,b)).catch(I=>(g(I),()=>n?le(n,{error:I}):null));const k=Ke(!1),x=Ke(),E=Ke(!!o);return o&&setTimeout(()=>{E.value=!1},o),l!=null&&setTimeout(()=>{if(!k.value&&!x.value){const I=new Error(`Async component timed out after ${l}ms.`);g(I),x.value=I}},l),f().then(()=>{k.value=!0,b.parent&&An(b.parent.vnode)&&b.parent.update()}).catch(I=>{g(I),x.value=I}),()=>{if(k.value&&d)return ko(d,b);if(x.value&&n)return le(n,{error:x.value});if(a&&!E.value)return le(a)}}})}function ko(e,t){const{ref:a,props:n,children:o,ce:r}=t.vnode,l=le(e,n,o);return l.ref=a,l.ce=r,delete t.vnode.ce,l}const An=e=>e.type.__isKeepAlive;function vs(e,t){Wl(e,"a",t)}function ks(e,t){Wl(e,"da",t)}function Wl(e,t,a=Ce){const n=e.__wdc||(e.__wdc=()=>{let o=a;for(;o;){if(o.isDeactivated)return;o=o.parent}return e()});if(ao(t,n,a),a){let o=a.parent;for(;o&&o.parent;)An(o.parent.vnode)&&Ms(n,t,a,o),o=o.parent}}function Ms(e,t,a,n){const o=ao(t,e,n,!0);no(()=>{n0(n[t],o)},a)}function ao(e,t,a=Ce,n=!1){if(a){const o=a[e]||(a[e]=[]),r=t.__weh||(t.__weh=(...l)=>{Wt();const s=un(a),c=At(t,a,e,l);return s(),Kt(),c});return n?o.unshift(r):o.push(r),r}}const zt=e=>(t,a=Ce)=>{(!Oa||e==="sp")&&ao(e,(...n)=>t(...n),a)},xs=zt("bm"),rt=zt("m"),Es=zt("bu"),Os=zt("u"),d0=zt("bum"),no=zt("um"),ys=zt("sp"),qs=zt("rtg"),Rs=zt("rtc");function Ps(e,t=Ce){ao("ec",e,t)}const Ls="components";function Kl(e,t){return zs(Ls,e,!0,t)||e}const Cs=Symbol.for("v-ndc");function zs(e,t,a=!0,n=!1){const o=ze||Ce;if(o){const r=o.type;{const s=_c(r,!1);if(s&&(s===t||s===Xe(t)||s===cn(Xe(t))))return r}const l=W0(o[e]||r[e],t)||W0(o.appContext[e],t);return!l&&n?r:l}}function W0(e,t){return e&&(e[t]||e[Xe(t)]||e[cn(Xe(t))])}function ut(e,t,a,n){let o;const r=a,l=re(e);if(l||Pe(e)){const s=l&&oa(e);let c=!1;s&&(c=!ct(e),e=Xn(e)),o=new Array(e.length);for(let p=0,d=e.length;p<d;p++)o[p]=t(c?Ze(e[p]):e[p],p,void 0,r)}else if(typeof e=="number"){o=new Array(e);for(let s=0;s<e;s++)o[s]=t(s+1,s,void 0,r)}else if(ye(e))if(e[Symbol.iterator])o=Array.from(e,(s,c)=>t(s,c,void 0,r));else{const s=Object.keys(e);o=new Array(s.length);for(let c=0,p=s.length;c<p;c++){const d=s[c];o[c]=t(e[d],d,c,r)}}else o=[];return o}function ws(e,t){for(let a=0;a<t.length;a++){const n=t[a];if(re(n))for(let o=0;o<n.length;o++)e[n[o].name]=n[o].fn;else n&&(e[n.name]=n.key?(...o)=>{const r=n.fn(...o);return r&&(r.key=n.key),r}:n.fn)}return e}function qe(e,t,a={},n,o){if(ze.ce||ze.parent&&ra(ze.parent)&&ze.parent.ce)return t!=="default"&&(a.name=t),H(),ke(fe,null,[le("slot",a,n&&n())],64);let r=e[t];r&&r._c&&(r._d=!1),H();const l=r&&Ql(r(a)),s=a.key||l&&l.key,c=ke(fe,{key:(s&&!Ct(s)?s:`_${t}`)+(!l&&n?"_fb":"")},l||(n?n():[]),l&&e._===1?64:-2);return c.scopeId&&(c.slotScopeIds=[c.scopeId+"-s"]),r&&r._c&&(r._d=!0),c}function Ql(e){return e.some(t=>an(t)?!(t.type===je||t.type===fe&&!Ql(t.children)):!0)?e:null}const Zo=e=>e?gi(e)?ro(e):Zo(e.parent):null,$a=De(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Zo(e.parent),$root:e=>Zo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Jl(e),$forceUpdate:e=>e.f||(e.f=()=>{c0(e.update)}),$nextTick:e=>e.n||(e.n=hn.bind(e.proxy)),$watch:e=>ac.bind(e)}),Mo=(e,t)=>e!==ve&&!e.__isScriptSetup&&me(e,t),Ds={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:a,setupState:n,data:o,props:r,accessCache:l,type:s,appContext:c}=e;let p;if(t[0]!=="$"){const f=l[t];if(f!==void 0)switch(f){case 1:return n[t];case 2:return o[t];case 4:return a[t];case 3:return r[t]}else{if(Mo(n,t))return l[t]=1,n[t];if(o!==ve&&me(o,t))return l[t]=2,o[t];if((p=e.propsOptions[0])&&me(p,t))return l[t]=3,r[t];if(a!==ve&&me(a,t))return l[t]=4,a[t];jo&&(l[t]=0)}}const d=$a[t];let h,u;if(d)return t==="$attrs"&&Ge(e.attrs,"get",""),d(e);if((h=s.__cssModules)&&(h=h[t]))return h;if(a!==ve&&me(a,t))return l[t]=4,a[t];if(u=c.config.globalProperties,me(u,t))return u[t]},set({_:e},t,a){const{data:n,setupState:o,ctx:r}=e;return Mo(o,t)?(o[t]=a,!0):n!==ve&&me(n,t)?(n[t]=a,!0):me(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(r[t]=a,!0)},has({_:{data:e,setupState:t,accessCache:a,ctx:n,appContext:o,propsOptions:r}},l){let s;return!!a[l]||e!==ve&&me(e,l)||Mo(t,l)||(s=r[0])&&me(s,l)||me(n,l)||me($a,l)||me(o.config.globalProperties,l)},defineProperty(e,t,a){return a.get!=null?e._.accessCache[t]=0:me(a,"value")&&this.set(e,t,a.value,null),Reflect.defineProperty(e,t,a)}};function K0(e){return re(e)?e.reduce((t,a)=>(t[a]=null,t),{}):e}let jo=!0;function Ss(e){const t=Jl(e),a=e.proxy,n=e.ctx;jo=!1,t.beforeCreate&&Q0(t.beforeCreate,e,"bc");const{data:o,computed:r,methods:l,watch:s,provide:c,inject:p,created:d,beforeMount:h,mounted:u,beforeUpdate:f,updated:b,activated:g,deactivated:k,beforeDestroy:x,beforeUnmount:E,destroyed:I,unmounted:T,render:N,renderTracked:K,renderTriggered:y,errorCaptured:M,serverPrefetch:V,expose:w,inheritAttrs:C,components:v,directives:R,filters:J}=t;if(p&&Vs(p,n,null),l)for(const Q in l){const $=l[Q];ie($)&&(n[Q]=$.bind(a))}if(o){const Q=o.call(a,a);ye(Q)&&(e.data=sa(Q))}if(jo=!0,r)for(const Q in r){const $=r[Q],Ie=ie($)?$.bind(a,a):ie($.get)?$.get.bind(a,a):Tt,Se=!ie($)&&ie($.set)?$.set.bind(a):Tt,Ye=z({get:Ie,set:Se});Object.defineProperty(n,Q,{enumerable:!0,configurable:!0,get:()=>Ye.value,set:He=>Ye.value=He})}if(s)for(const Q in s)Yl(s[Q],n,a,Q);if(c){const Q=ie(c)?c.call(a):c;Reflect.ownKeys(Q).forEach($=>{$t($,Q[$])})}d&&Q0(d,e,"c");function D(Q,$){re($)?$.forEach(Ie=>Q(Ie.bind(a))):$&&Q($.bind(a))}if(D(xs,h),D(rt,u),D(Es,f),D(Os,b),D(vs,g),D(ks,k),D(Ps,M),D(Rs,K),D(qs,y),D(d0,E),D(no,T),D(ys,V),re(w))if(w.length){const Q=e.exposed||(e.exposed={});w.forEach($=>{Object.defineProperty(Q,$,{get:()=>a[$],set:Ie=>a[$]=Ie})})}else e.exposed||(e.exposed={});N&&e.render===Tt&&(e.render=N),C!=null&&(e.inheritAttrs=C),v&&(e.components=v),R&&(e.directives=R),V&&p0(e)}function Vs(e,t,a=Tt){re(e)&&(e=Uo(e));for(const n in e){const o=e[n];let r;ye(o)?"default"in o?r=Ve(o.from||n,o.default,!0):r=Ve(o.from||n):r=Ve(o),Le(r)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>r.value,set:l=>r.value=l}):t[n]=r}}function Q0(e,t,a){At(re(e)?e.map(n=>n.bind(t.proxy)):e.bind(t.proxy),t,a)}function Yl(e,t,a,n){let o=n.includes(".")?Ai(a,n):()=>a[n];if(Pe(e)){const r=t[e];ie(r)&&Qe(o,r)}else if(ie(e))Qe(o,e.bind(a));else if(ye(e))if(re(e))e.forEach(r=>Yl(r,t,a,n));else{const r=ie(e.handler)?e.handler.bind(a):t[e.handler];ie(r)&&Qe(o,r,e)}}function Jl(e){const t=e.type,{mixins:a,extends:n}=t,{mixins:o,optionsCache:r,config:{optionMergeStrategies:l}}=e.appContext,s=r.get(t);let c;return s?c=s:!o.length&&!a&&!n?c=t:(c={},o.length&&o.forEach(p=>$n(c,p,l,!0)),$n(c,t,l)),ye(t)&&r.set(t,c),c}function $n(e,t,a,n=!1){const{mixins:o,extends:r}=t;r&&$n(e,r,a,!0),o&&o.forEach(l=>$n(e,l,a,!0));for(const l in t)if(!(n&&l==="expose")){const s=Hs[l]||a&&a[l];e[l]=s?s(e[l],t[l]):t[l]}return e}const Hs={data:Y0,props:J0,emits:J0,methods:Ga,computed:Ga,beforeCreate:$e,created:$e,beforeMount:$e,mounted:$e,beforeUpdate:$e,updated:$e,beforeDestroy:$e,beforeUnmount:$e,destroyed:$e,unmounted:$e,activated:$e,deactivated:$e,errorCaptured:$e,serverPrefetch:$e,components:Ga,directives:Ga,watch:Gs,provide:Y0,inject:Ns};function Y0(e,t){return t?e?function(){return De(ie(e)?e.call(this,this):e,ie(t)?t.call(this,this):t)}:t:e}function Ns(e,t){return Ga(Uo(e),Uo(t))}function Uo(e){if(re(e)){const t={};for(let a=0;a<e.length;a++)t[e[a]]=e[a];return t}return e}function $e(e,t){return e?[...new Set([].concat(e,t))]:t}function Ga(e,t){return e?De(Object.create(null),e,t):t}function J0(e,t){return e?re(e)&&re(t)?[...new Set([...e,...t])]:De(Object.create(null),K0(e),K0(t??{})):t}function Gs(e,t){if(!e)return t;if(!t)return e;const a=De(Object.create(null),e);for(const n in t)a[n]=$e(e[n],t[n]);return a}function Xl(){return{app:null,config:{isNativeTag:b2,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Zs=0;function js(e,t){return function(n,o=null){ie(n)||(n=De({},n)),o!=null&&!ye(o)&&(o=null);const r=Xl(),l=new WeakSet,s=[];let c=!1;const p=r.app={_uid:Zs++,_component:n,_props:o,_container:null,_context:r,_instance:null,version:Tc,get config(){return r.config},set config(d){},use(d,...h){return l.has(d)||(d&&ie(d.install)?(l.add(d),d.install(p,...h)):ie(d)&&(l.add(d),d(p,...h))),p},mixin(d){return r.mixins.includes(d)||r.mixins.push(d),p},component(d,h){return h?(r.components[d]=h,p):r.components[d]},directive(d,h){return h?(r.directives[d]=h,p):r.directives[d]},mount(d,h,u){if(!c){const f=p._ceVNode||le(n,o);return f.appContext=r,u===!0?u="svg":u===!1&&(u=void 0),h&&t?t(f,d):e(f,d,u),c=!0,p._container=d,d.__vue_app__=p,ro(f.component)}},onUnmount(d){s.push(d)},unmount(){c&&(At(s,p._instance,16),e(null,p._container),delete p._container.__vue_app__)},provide(d,h){return r.provides[d]=h,p},runWithContext(d){const h=la;la=p;try{return d()}finally{la=h}}};return p}}let la=null;function $t(e,t){if(Ce){let a=Ce.provides;const n=Ce.parent&&Ce.parent.provides;n===a&&(a=Ce.provides=Object.create(n)),a[e]=t}}function Ve(e,t,a=!1){const n=Ce||ze;if(n||la){const o=la?la._context.provides:n?n.parent==null?n.vnode.appContext&&n.vnode.appContext.provides:n.parent.provides:void 0;if(o&&e in o)return o[e];if(arguments.length>1)return a&&ie(t)?t.call(n&&n.proxy):t}}function ei(){return!!(Ce||ze||la)}const ti={},ai=()=>Object.create(ti),ni=e=>Object.getPrototypeOf(e)===ti;function Us(e,t,a,n=!1){const o={},r=ai();e.propsDefaults=Object.create(null),oi(e,t,o,r);for(const l in e.propsOptions[0])l in o||(o[l]=void 0);a?e.props=n?o:Pl(o):e.type.props?e.props=o:e.props=r,e.attrs=r}function $s(e,t,a,n){const{props:o,attrs:r,vnode:{patchFlag:l}}=e,s=he(o),[c]=e.propsOptions;let p=!1;if((n||l>0)&&!(l&16)){if(l&8){const d=e.vnode.dynamicProps;for(let h=0;h<d.length;h++){let u=d[h];if(oo(e.emitsOptions,u))continue;const f=t[u];if(c)if(me(r,u))f!==r[u]&&(r[u]=f,p=!0);else{const b=Xe(u);o[b]=$o(c,s,b,f,e,!1)}else f!==r[u]&&(r[u]=f,p=!0)}}}else{oi(e,t,o,r)&&(p=!0);let d;for(const h in s)(!t||!me(t,h)&&((d=Ft(h))===h||!me(t,d)))&&(c?a&&(a[h]!==void 0||a[d]!==void 0)&&(o[h]=$o(c,s,h,void 0,e,!0)):delete o[h]);if(r!==s)for(const h in r)(!t||!me(t,h))&&(delete r[h],p=!0)}p&&qt(e.attrs,"set","")}function oi(e,t,a,n){const[o,r]=e.propsOptions;let l=!1,s;if(t)for(let c in t){if(va(c))continue;const p=t[c];let d;o&&me(o,d=Xe(c))?!r||!r.includes(d)?a[d]=p:(s||(s={}))[d]=p:oo(e.emitsOptions,c)||(!(c in n)||p!==n[c])&&(n[c]=p,l=!0)}if(r){const c=he(a),p=s||ve;for(let d=0;d<r.length;d++){const h=r[d];a[h]=$o(o,c,h,p[h],e,!me(p,h))}}return l}function $o(e,t,a,n,o,r){const l=e[a];if(l!=null){const s=me(l,"default");if(s&&n===void 0){const c=l.default;if(l.type!==Function&&!l.skipFactory&&ie(c)){const{propsDefaults:p}=o;if(a in p)n=p[a];else{const d=un(o);n=p[a]=c.call(null,t),d()}}else n=c;o.ce&&o.ce._setProp(a,n)}l[0]&&(r&&!s?n=!1:l[1]&&(n===""||n===Ft(a))&&(n=!0))}return n}const Bs=new WeakMap;function ri(e,t,a=!1){const n=a?Bs:t.propsCache,o=n.get(e);if(o)return o;const r=e.props,l={},s=[];let c=!1;if(!ie(e)){const d=h=>{c=!0;const[u,f]=ri(h,t,!0);De(l,u),f&&s.push(...f)};!a&&t.mixins.length&&t.mixins.forEach(d),e.extends&&d(e.extends),e.mixins&&e.mixins.forEach(d)}if(!r&&!c)return ye(e)&&n.set(e,ga),ga;if(re(r))for(let d=0;d<r.length;d++){const h=Xe(r[d]);X0(h)&&(l[h]=ve)}else if(r)for(const d in r){const h=Xe(d);if(X0(h)){const u=r[d],f=l[h]=re(u)||ie(u)?{type:u}:De({},u),b=f.type;let g=!1,k=!0;if(re(b))for(let x=0;x<b.length;++x){const E=b[x],I=ie(E)&&E.name;if(I==="Boolean"){g=!0;break}else I==="String"&&(k=!1)}else g=ie(b)&&b.name==="Boolean";f[0]=g,f[1]=k,(g||me(f,"default"))&&s.push(h)}}const p=[l,s];return ye(e)&&n.set(e,p),p}function X0(e){return e[0]!=="$"&&!va(e)}const li=e=>e[0]==="_"||e==="$stable",h0=e=>re(e)?e.map(st):[st(e)],Fs=(e,t,a)=>{if(t._n)return t;const n=_e((...o)=>h0(t(...o)),a);return n._c=!1,n},ii=(e,t,a)=>{const n=e._ctx;for(const o in e){if(li(o))continue;const r=e[o];if(ie(r))t[o]=Fs(o,r,n);else if(r!=null){const l=h0(r);t[o]=()=>l}}},si=(e,t)=>{const a=h0(t);e.slots.default=()=>a},ci=(e,t,a)=>{for(const n in t)(a||n!=="_")&&(e[n]=t[n])},Ws=(e,t,a)=>{const n=e.slots=ai();if(e.vnode.shapeFlag&32){const o=t._;o?(ci(n,t,a),a&&pl(n,"_",o,!0)):ii(t,n)}else t&&si(e,t)},Ks=(e,t,a)=>{const{vnode:n,slots:o}=e;let r=!0,l=ve;if(n.shapeFlag&32){const s=t._;s?a&&s===1?r=!1:ci(o,t,a):(r=!t.$stable,ii(t,o)),l=t}else t&&(si(e,t),l={default:1});if(r)for(const s in o)!li(s)&&l[s]==null&&delete o[s]},nt=Ii;function Qs(e){return Ys(e,bs)}function Ys(e,t){const a=Yn();a.__VUE__=!0;const{insert:n,remove:o,patchProp:r,createElement:l,createText:s,createComment:c,setText:p,setElementText:d,parentNode:h,nextSibling:u,setScopeId:f=Tt,insertStaticContent:b}=e,g=(A,m,_,P=null,O=null,L=null,B=void 0,j=null,G=!!m.dynamicChildren)=>{if(A===m)return;A&&!aa(A,m)&&(P=q(A),He(A,O,L,!0),A=null),m.patchFlag===-2&&(G=!1,m.dynamicChildren=null);const{type:S,ref:oe,shapeFlag:W}=m;switch(S){case ia:k(A,m,_,P);break;case je:x(A,m,_,P);break;case Ba:A==null&&E(m,_,P,B);break;case fe:v(A,m,_,P,O,L,B,j,G);break;default:W&1?N(A,m,_,P,O,L,B,j,G):W&6?R(A,m,_,P,O,L,B,j,G):(W&64||W&128)&&S.process(A,m,_,P,O,L,B,j,G,X)}oe!=null&&O&&en(oe,A&&A.ref,L,m||A,!m)},k=(A,m,_,P)=>{if(A==null)n(m.el=s(m.children),_,P);else{const O=m.el=A.el;m.children!==A.children&&p(O,m.children)}},x=(A,m,_,P)=>{A==null?n(m.el=c(m.children||""),_,P):m.el=A.el},E=(A,m,_,P)=>{[A.el,A.anchor]=b(A.children,m,_,P,A.el,A.anchor)},I=({el:A,anchor:m},_,P)=>{let O;for(;A&&A!==m;)O=u(A),n(A,_,P),A=O;n(m,_,P)},T=({el:A,anchor:m})=>{let _;for(;A&&A!==m;)_=u(A),o(A),A=_;o(m)},N=(A,m,_,P,O,L,B,j,G)=>{m.type==="svg"?B="svg":m.type==="math"&&(B="mathml"),A==null?K(m,_,P,O,L,B,j,G):V(A,m,O,L,B,j,G)},K=(A,m,_,P,O,L,B,j)=>{let G,S;const{props:oe,shapeFlag:W,transition:ae,dirs:se}=A;if(G=A.el=l(A.type,L,oe&&oe.is,oe),W&8?d(G,A.children):W&16&&M(A.children,G,null,P,O,xo(A,L),B,j),se&&gt(A,null,P,"created"),y(G,A,A.scopeId,B,P),oe){for(const Me in oe)Me!=="value"&&!va(Me)&&r(G,Me,null,oe[Me],L,P);"value"in oe&&r(G,"value",null,oe.value,L),(S=oe.onVnodeBeforeMount)&&it(S,P,A)}se&&gt(A,null,P,"beforeMount");const pe=pi(O,ae);pe&&ae.beforeEnter(G),n(G,m,_),((S=oe&&oe.onVnodeMounted)||pe||se)&&nt(()=>{S&&it(S,P,A),pe&&ae.enter(G),se&&gt(A,null,P,"mounted")},O)},y=(A,m,_,P,O)=>{if(_&&f(A,_),P)for(let L=0;L<P.length;L++)f(A,P[L]);if(O){let L=O.subTree;if(m===L||fi(L.type)&&(L.ssContent===m||L.ssFallback===m)){const B=O.vnode;y(A,B,B.scopeId,B.slotScopeIds,O.parent)}}},M=(A,m,_,P,O,L,B,j,G=0)=>{for(let S=G;S<A.length;S++){const oe=A[S]=j?Gt(A[S]):st(A[S]);g(null,oe,m,_,P,O,L,B,j)}},V=(A,m,_,P,O,L,B)=>{const j=m.el=A.el;let{patchFlag:G,dynamicChildren:S,dirs:oe}=m;G|=A.patchFlag&16;const W=A.props||ve,ae=m.props||ve;let se;if(_&&Qt(_,!1),(se=ae.onVnodeBeforeUpdate)&&it(se,_,m,A),oe&&gt(m,A,_,"beforeUpdate"),_&&Qt(_,!0),(W.innerHTML&&ae.innerHTML==null||W.textContent&&ae.textContent==null)&&d(j,""),S?w(A.dynamicChildren,S,j,_,P,xo(m,O),L):B||$(A,m,j,null,_,P,xo(m,O),L,!1),G>0){if(G&16)C(j,W,ae,_,O);else if(G&2&&W.class!==ae.class&&r(j,"class",null,ae.class,O),G&4&&r(j,"style",W.style,ae.style,O),G&8){const pe=m.dynamicProps;for(let Me=0;Me<pe.length;Me++){const be=pe[Me],et=W[be],Ne=ae[be];(Ne!==et||be==="value")&&r(j,be,et,Ne,O,_)}}G&1&&A.children!==m.children&&d(j,m.children)}else!B&&S==null&&C(j,W,ae,_,O);((se=ae.onVnodeUpdated)||oe)&&nt(()=>{se&&it(se,_,m,A),oe&&gt(m,A,_,"updated")},P)},w=(A,m,_,P,O,L,B)=>{for(let j=0;j<m.length;j++){const G=A[j],S=m[j],oe=G.el&&(G.type===fe||!aa(G,S)||G.shapeFlag&70)?h(G.el):_;g(G,S,oe,null,P,O,L,B,!0)}},C=(A,m,_,P,O)=>{if(m!==_){if(m!==ve)for(const L in m)!va(L)&&!(L in _)&&r(A,L,m[L],null,O,P);for(const L in _){if(va(L))continue;const B=_[L],j=m[L];B!==j&&L!=="value"&&r(A,L,j,B,O,P)}"value"in _&&r(A,"value",m.value,_.value,O)}},v=(A,m,_,P,O,L,B,j,G)=>{const S=m.el=A?A.el:s(""),oe=m.anchor=A?A.anchor:s("");let{patchFlag:W,dynamicChildren:ae,slotScopeIds:se}=m;se&&(j=j?j.concat(se):se),A==null?(n(S,_,P),n(oe,_,P),M(m.children||[],_,oe,O,L,B,j,G)):W>0&&W&64&&ae&&A.dynamicChildren?(w(A.dynamicChildren,ae,_,O,L,B,j),(m.key!=null||O&&m===O.subTree)&&di(A,m,!0)):$(A,m,_,oe,O,L,B,j,G)},R=(A,m,_,P,O,L,B,j,G)=>{m.slotScopeIds=j,A==null?m.shapeFlag&512?O.ctx.activate(m,_,P,B,G):J(m,_,P,O,L,B,G):ne(A,m,G)},J=(A,m,_,P,O,L,B)=>{const j=A.component=uc(A,P,O);if(An(A)&&(j.ctx.renderer=X),mc(j,!1,B),j.asyncDep){if(O&&O.registerDep(j,D,B),!A.el){const G=j.subTree=le(je);x(null,G,m,_)}}else D(j,A,m,_,O,L,B)},ne=(A,m,_)=>{const P=m.component=A.component;if(ic(A,m,_))if(P.asyncDep&&!P.asyncResolved){Q(P,m,_);return}else P.next=m,P.update();else m.el=A.el,P.vnode=m},D=(A,m,_,P,O,L,B)=>{const j=()=>{if(A.isMounted){let{next:W,bu:ae,u:se,parent:pe,vnode:Me}=A;{const tt=hi(A);if(tt){W&&(W.el=Me.el,Q(A,W,B)),tt.asyncDep.then(()=>{A.isUnmounted||j()});return}}let be=W,et;Qt(A,!1),W?(W.el=Me.el,Q(A,W,B)):W=Me,ae&&fo(ae),(et=W.props&&W.props.onVnodeBeforeUpdate)&&it(et,pe,W,Me),Qt(A,!0);const Ne=Eo(A),pt=A.subTree;A.subTree=Ne,g(pt,Ne,h(pt.el),q(pt),A,O,L),W.el=Ne.el,be===null&&mi(A,Ne.el),se&&nt(se,O),(et=W.props&&W.props.onVnodeUpdated)&&nt(()=>it(et,pe,W,Me),O)}else{let W;const{el:ae,props:se}=m,{bm:pe,m:Me,parent:be,root:et,type:Ne}=A,pt=ra(m);if(Qt(A,!1),pe&&fo(pe),!pt&&(W=se&&se.onVnodeBeforeMount)&&it(W,be,m),Qt(A,!0),ae&&Te){const tt=()=>{A.subTree=Eo(A),Te(ae,A.subTree,A,O,null)};pt&&Ne.__asyncHydrate?Ne.__asyncHydrate(ae,A,tt):tt()}else{et.ce&&et.ce._injectChildStyle(Ne);const tt=A.subTree=Eo(A);g(null,tt,_,P,A,O,L),m.el=tt.el}if(Me&&nt(Me,O),!pt&&(W=se&&se.onVnodeMounted)){const tt=m;nt(()=>it(W,be,tt),O)}(m.shapeFlag&256||be&&ra(be.vnode)&&be.vnode.shapeFlag&256)&&A.a&&nt(A.a,O),A.isMounted=!0,m=_=P=null}};A.scope.on();const G=A.effect=new ml(j);A.scope.off();const S=A.update=G.run.bind(G),oe=A.job=G.runIfDirty.bind(G);oe.i=A,oe.id=A.uid,G.scheduler=()=>c0(oe),Qt(A,!0),S()},Q=(A,m,_)=>{m.component=A;const P=A.vnode.props;A.vnode=m,A.next=null,$s(A,m.props,P,_),Ks(A,m.children,_),Wt(),j0(A),Kt()},$=(A,m,_,P,O,L,B,j,G=!1)=>{const S=A&&A.children,oe=A?A.shapeFlag:0,W=m.children,{patchFlag:ae,shapeFlag:se}=m;if(ae>0){if(ae&128){Se(S,W,_,P,O,L,B,j,G);return}else if(ae&256){Ie(S,W,_,P,O,L,B,j,G);return}}se&8?(oe&16&&Je(S,O,L),W!==S&&d(_,W)):oe&16?se&16?Se(S,W,_,P,O,L,B,j,G):Je(S,O,L,!0):(oe&8&&d(_,""),se&16&&M(W,_,P,O,L,B,j,G))},Ie=(A,m,_,P,O,L,B,j,G)=>{A=A||ga,m=m||ga;const S=A.length,oe=m.length,W=Math.min(S,oe);let ae;for(ae=0;ae<W;ae++){const se=m[ae]=G?Gt(m[ae]):st(m[ae]);g(A[ae],se,_,null,O,L,B,j,G)}S>oe?Je(A,O,L,!0,!1,W):M(m,_,P,O,L,B,j,G,W)},Se=(A,m,_,P,O,L,B,j,G)=>{let S=0;const oe=m.length;let W=A.length-1,ae=oe-1;for(;S<=W&&S<=ae;){const se=A[S],pe=m[S]=G?Gt(m[S]):st(m[S]);if(aa(se,pe))g(se,pe,_,null,O,L,B,j,G);else break;S++}for(;S<=W&&S<=ae;){const se=A[W],pe=m[ae]=G?Gt(m[ae]):st(m[ae]);if(aa(se,pe))g(se,pe,_,null,O,L,B,j,G);else break;W--,ae--}if(S>W){if(S<=ae){const se=ae+1,pe=se<oe?m[se].el:P;for(;S<=ae;)g(null,m[S]=G?Gt(m[S]):st(m[S]),_,pe,O,L,B,j,G),S++}}else if(S>ae)for(;S<=W;)He(A[S],O,L,!0),S++;else{const se=S,pe=S,Me=new Map;for(S=pe;S<=ae;S++){const at=m[S]=G?Gt(m[S]):st(m[S]);at.key!=null&&Me.set(at.key,S)}let be,et=0;const Ne=ae-pe+1;let pt=!1,tt=0;const wa=new Array(Ne);for(S=0;S<Ne;S++)wa[S]=0;for(S=se;S<=W;S++){const at=A[S];if(et>=Ne){He(at,O,L,!0);continue}let bt;if(at.key!=null)bt=Me.get(at.key);else for(be=pe;be<=ae;be++)if(wa[be-pe]===0&&aa(at,m[be])){bt=be;break}bt===void 0?He(at,O,L,!0):(wa[bt-pe]=S+1,bt>=tt?tt=bt:pt=!0,g(at,m[bt],_,null,O,L,B,j,G),et++)}const V0=pt?Js(wa):ga;for(be=V0.length-1,S=Ne-1;S>=0;S--){const at=pe+S,bt=m[at],H0=at+1<oe?m[at+1].el:P;wa[S]===0?g(null,bt,_,H0,O,L,B,j,G):pt&&(be<0||S!==V0[be]?Ye(bt,_,H0,2):be--)}}},Ye=(A,m,_,P,O=null)=>{const{el:L,type:B,transition:j,children:G,shapeFlag:S}=A;if(S&6){Ye(A.component.subTree,m,_,P);return}if(S&128){A.suspense.move(m,_,P);return}if(S&64){B.move(A,m,_,X);return}if(B===fe){n(L,m,_);for(let W=0;W<G.length;W++)Ye(G[W],m,_,P);n(A.anchor,m,_);return}if(B===Ba){I(A,m,_);return}if(P!==2&&S&1&&j)if(P===0)j.beforeEnter(L),n(L,m,_),nt(()=>j.enter(L),O);else{const{leave:W,delayLeave:ae,afterLeave:se}=j,pe=()=>n(L,m,_),Me=()=>{W(L,()=>{pe(),se&&se()})};ae?ae(L,pe,Me):Me()}else n(L,m,_)},He=(A,m,_,P=!1,O=!1)=>{const{type:L,props:B,ref:j,children:G,dynamicChildren:S,shapeFlag:oe,patchFlag:W,dirs:ae,cacheIndex:se}=A;if(W===-2&&(O=!1),j!=null&&en(j,null,_,A,!0),se!=null&&(m.renderCache[se]=void 0),oe&256){m.ctx.deactivate(A);return}const pe=oe&1&&ae,Me=!ra(A);let be;if(Me&&(be=B&&B.onVnodeBeforeUnmount)&&it(be,m,A),oe&6)It(A.component,_,P);else{if(oe&128){A.suspense.unmount(_,P);return}pe&&gt(A,null,m,"beforeUnmount"),oe&64?A.type.remove(A,m,_,X,P):S&&!S.hasOnce&&(L!==fe||W>0&&W&64)?Je(S,m,_,!1,!0):(L===fe&&W&384||!O&&oe&16)&&Je(G,m,_),P&&Dt(A)}(Me&&(be=B&&B.onVnodeUnmounted)||pe)&&nt(()=>{be&&it(be,m,A),pe&&gt(A,null,m,"unmounted")},_)},Dt=A=>{const{type:m,el:_,anchor:P,transition:O}=A;if(m===fe){St(_,P);return}if(m===Ba){T(A);return}const L=()=>{o(_),O&&!O.persisted&&O.afterLeave&&O.afterLeave()};if(A.shapeFlag&1&&O&&!O.persisted){const{leave:B,delayLeave:j}=O,G=()=>B(_,L);j?j(A.el,L,G):G()}else L()},St=(A,m)=>{let _;for(;A!==m;)_=u(A),o(A),A=_;o(m)},It=(A,m,_)=>{const{bum:P,scope:O,job:L,subTree:B,um:j,m:G,a:S}=A;er(G),er(S),P&&fo(P),O.stop(),L&&(L.flags|=8,He(B,A,m,_)),j&&nt(j,m),nt(()=>{A.isUnmounted=!0},m),m&&m.pendingBranch&&!m.isUnmounted&&A.asyncDep&&!A.asyncResolved&&A.suspenseId===m.pendingId&&(m.deps--,m.deps===0&&m.resolve())},Je=(A,m,_,P=!1,O=!1,L=0)=>{for(let B=L;B<A.length;B++)He(A[B],m,_,P,O)},q=A=>{if(A.shapeFlag&6)return q(A.component.subTree);if(A.shapeFlag&128)return A.suspense.next();const m=u(A.anchor||A.el),_=m&&m[hs];return _?u(_):m};let F=!1;const U=(A,m,_)=>{A==null?m._vnode&&He(m._vnode,null,null,!0):g(m._vnode||null,A,m,null,null,null,_),m._vnode=A,F||(F=!0,j0(),Zn(),F=!1)},X={p:g,um:He,m:Ye,r:Dt,mt:J,mc:M,pc:$,pbc:w,n:q,o:e};let ce,Te;return t&&([ce,Te]=t(X)),{render:U,hydrate:ce,createApp:js(U,ce)}}function xo({type:e,props:t},a){return a==="svg"&&e==="foreignObject"||a==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:a}function Qt({effect:e,job:t},a){a?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function pi(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function di(e,t,a=!1){const n=e.children,o=t.children;if(re(n)&&re(o))for(let r=0;r<n.length;r++){const l=n[r];let s=o[r];s.shapeFlag&1&&!s.dynamicChildren&&((s.patchFlag<=0||s.patchFlag===32)&&(s=o[r]=Gt(o[r]),s.el=l.el),!a&&s.patchFlag!==-2&&di(l,s)),s.type===ia&&(s.el=l.el)}}function Js(e){const t=e.slice(),a=[0];let n,o,r,l,s;const c=e.length;for(n=0;n<c;n++){const p=e[n];if(p!==0){if(o=a[a.length-1],e[o]<p){t[n]=o,a.push(n);continue}for(r=0,l=a.length-1;r<l;)s=r+l>>1,e[a[s]]<p?r=s+1:l=s;p<e[a[r]]&&(r>0&&(t[n]=a[r-1]),a[r]=n)}}for(r=a.length,l=a[r-1];r-- >0;)a[r]=l,l=t[l];return a}function hi(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:hi(t)}function er(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}const Xs=Symbol.for("v-scx"),ec=()=>Ve(Xs);function tc(e,t){return A0(e,null,t)}function Qe(e,t,a){return A0(e,t,a)}function A0(e,t,a=ve){const{immediate:n,deep:o,flush:r,once:l}=a,s=De({},a),c=t&&n||!t&&r!=="post";let p;if(Oa){if(r==="sync"){const f=ec();p=f.__watcherHandles||(f.__watcherHandles=[])}else if(!c){const f=()=>{};return f.stop=Tt,f.resume=Tt,f.pause=Tt,f}}const d=Ce;s.call=(f,b,g)=>At(f,d,b,g);let h=!1;r==="post"?s.scheduler=f=>{nt(f,d&&d.suspense)}:r!=="sync"&&(h=!0,s.scheduler=(f,b)=>{b?f():c0(f)}),s.augmentJob=f=>{t&&(f.flags|=4),h&&(f.flags|=2,d&&(f.id=d.uid,f.i=d))};const u=ss(e,t,s);return Oa&&(p?p.push(u):c&&u()),u}function ac(e,t,a){const n=this.proxy,o=Pe(e)?e.includes(".")?Ai(n,e):()=>n[e]:e.bind(n,n);let r;ie(t)?r=t:(r=t.handler,a=t);const l=un(this),s=A0(o,r.bind(n),a);return l(),s}function Ai(e,t){const a=t.split(".");return()=>{let n=e;for(let o=0;o<a.length&&n;o++)n=n[a[o]];return n}}const nc=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Xe(t)}Modifiers`]||e[`${Ft(t)}Modifiers`];function oc(e,t,...a){if(e.isUnmounted)return;const n=e.vnode.props||ve;let o=a;const r=t.startsWith("update:"),l=r&&nc(n,t.slice(7));l&&(l.trim&&(o=a.map(d=>Pe(d)?d.trim():d)),l.number&&(o=a.map(k2)));let s,c=n[s=mo(t)]||n[s=mo(Xe(t))];!c&&r&&(c=n[s=mo(Ft(t))]),c&&At(c,e,6,o);const p=n[s+"Once"];if(p){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,At(p,e,6,o)}}function ui(e,t,a=!1){const n=t.emitsCache,o=n.get(e);if(o!==void 0)return o;const r=e.emits;let l={},s=!1;if(!ie(e)){const c=p=>{const d=ui(p,t,!0);d&&(s=!0,De(l,d))};!a&&t.mixins.length&&t.mixins.forEach(c),e.extends&&c(e.extends),e.mixins&&e.mixins.forEach(c)}return!r&&!s?(ye(e)&&n.set(e,null),null):(re(r)?r.forEach(c=>l[c]=null):De(l,r),ye(e)&&n.set(e,l),l)}function oo(e,t){return!e||!sn(t)?!1:(t=t.slice(2).replace(/Once$/,""),me(e,t[0].toLowerCase()+t.slice(1))||me(e,Ft(t))||me(e,t))}function Eo(e){const{type:t,vnode:a,proxy:n,withProxy:o,propsOptions:[r],slots:l,attrs:s,emit:c,render:p,renderCache:d,props:h,data:u,setupState:f,ctx:b,inheritAttrs:g}=e,k=jn(e);let x,E;try{if(a.shapeFlag&4){const T=o||n,N=T;x=st(p.call(N,T,d,h,f,u,b)),E=s}else{const T=t;x=st(T.length>1?T(h,{attrs:s,slots:l,emit:c}):T(h,null)),E=t.props?s:rc(s)}}catch(T){Fa.length=0,dn(T,e,1),x=le(je)}let I=x;if(E&&g!==!1){const T=Object.keys(E),{shapeFlag:N}=I;T.length&&N&7&&(r&&T.some(a0)&&(E=lc(E,r)),I=Bt(I,E,!1,!0))}return a.dirs&&(I=Bt(I,null,!1,!0),I.dirs=I.dirs?I.dirs.concat(a.dirs):a.dirs),a.transition&&Xa(I,a.transition),x=I,jn(k),x}const rc=e=>{let t;for(const a in e)(a==="class"||a==="style"||sn(a))&&((t||(t={}))[a]=e[a]);return t},lc=(e,t)=>{const a={};for(const n in e)(!a0(n)||!(n.slice(9)in t))&&(a[n]=e[n]);return a};function ic(e,t,a){const{props:n,children:o,component:r}=e,{props:l,children:s,patchFlag:c}=t,p=r.emitsOptions;if(t.dirs||t.transition)return!0;if(a&&c>=0){if(c&1024)return!0;if(c&16)return n?tr(n,l,p):!!l;if(c&8){const d=t.dynamicProps;for(let h=0;h<d.length;h++){const u=d[h];if(l[u]!==n[u]&&!oo(p,u))return!0}}}else return(o||s)&&(!s||!s.$stable)?!0:n===l?!1:n?l?tr(n,l,p):!0:!!l;return!1}function tr(e,t,a){const n=Object.keys(t);if(n.length!==Object.keys(e).length)return!0;for(let o=0;o<n.length;o++){const r=n[o];if(t[r]!==e[r]&&!oo(a,r))return!0}return!1}function mi({vnode:e,parent:t},a){for(;t;){const n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.el=e.el),n===e)(e=t.vnode).el=a,t=t.parent;else break}}const fi=e=>e.__isSuspense;function Ii(e,t){t&&t.pendingBranch?re(e)?t.effects.push(...e):t.effects.push(e):ds(e)}const fe=Symbol.for("v-fgt"),ia=Symbol.for("v-txt"),je=Symbol.for("v-cmt"),Ba=Symbol.for("v-stc"),Fa=[];let ot=null;function H(e=!1){Fa.push(ot=e?null:[])}function sc(){Fa.pop(),ot=Fa[Fa.length-1]||null}let tn=1;function ar(e,t=!1){tn+=e,e<0&&ot&&t&&(ot.hasOnce=!0)}function bi(e){return e.dynamicChildren=tn>0?ot||ga:null,sc(),tn>0&&ot&&ot.push(e),e}function ee(e,t,a,n,o,r){return bi(te(e,t,a,n,o,r,!0))}function ke(e,t,a,n,o){return bi(le(e,t,a,n,o,!0))}function an(e){return e?e.__v_isVNode===!0:!1}function aa(e,t){return e.type===t.type&&e.key===t.key}const _i=({key:e})=>e??null,Cn=({ref:e,ref_key:t,ref_for:a})=>(typeof e=="number"&&(e=""+e),e!=null?Pe(e)||Le(e)||ie(e)?{i:ze,r:e,k:t,f:!!a}:e:null);function te(e,t=null,a=null,n=0,o=null,r=e===fe?0:1,l=!1,s=!1){const c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&_i(t),ref:t&&Cn(t),scopeId:Gl,slotScopeIds:null,children:a,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:n,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:ze};return s?(u0(c,a),r&128&&e.normalize(c)):a&&(c.shapeFlag|=Pe(a)?8:16),tn>0&&!l&&ot&&(c.patchFlag>0||r&6)&&c.patchFlag!==32&&ot.push(c),c}const le=cc;function cc(e,t=null,a=null,n=0,o=null,r=!1){if((!e||e===Cs)&&(e=je),an(e)){const s=Bt(e,t,!0);return a&&u0(s,a),tn>0&&!r&&ot&&(s.shapeFlag&6?ot[ot.indexOf(e)]=s:ot.push(s)),s.patchFlag=-2,s}if(gc(e)&&(e=e.__vccOpts),t){t=zn(t);let{class:s,style:c}=t;s&&!Pe(s)&&(t.class=We(s)),ye(c)&&(s0(c)&&!re(c)&&(c=De({},c)),t.style=Pa(c))}const l=Pe(e)?1:fi(e)?128:Zl(e)?64:ye(e)?4:ie(e)?2:0;return te(e,t,a,n,o,l,r,!0)}function zn(e){return e?s0(e)||ni(e)?De({},e):e:null}function Bt(e,t,a=!1,n=!1){const{props:o,ref:r,patchFlag:l,children:s,transition:c}=e,p=t?dc(o||{},t):o,d={__v_isVNode:!0,__v_skip:!0,type:e.type,props:p,key:p&&_i(p),ref:t&&t.ref?a&&r?re(r)?r.concat(Cn(t)):[r,Cn(t)]:Cn(t):r,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==fe?l===-1?16:l|16:l,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Bt(e.ssContent),ssFallback:e.ssFallback&&Bt(e.ssFallback),el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&n&&Xa(d,c.clone(d)),d}function vt(e=" ",t=0){return le(ia,null,e,t)}function pc(e,t){const a=le(Ba,null,e);return a.staticCount=t,a}function Oe(e="",t=!1){return t?(H(),ke(je,null,e)):le(je,null,e)}function st(e){return e==null||typeof e=="boolean"?le(je):re(e)?le(fe,null,e.slice()):an(e)?Gt(e):le(ia,null,String(e))}function Gt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Bt(e)}function u0(e,t){let a=0;const{shapeFlag:n}=e;if(t==null)t=null;else if(re(t))a=16;else if(typeof t=="object")if(n&65){const o=t.default;o&&(o._c&&(o._d=!1),u0(e,o()),o._c&&(o._d=!0));return}else{a=32;const o=t._;!o&&!ni(t)?t._ctx=ze:o===3&&ze&&(ze.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else ie(t)?(t={default:t,_ctx:ze},a=32):(t=String(t),n&64?(a=16,t=[vt(t)]):a=8);e.children=t,e.shapeFlag|=a}function dc(...e){const t={};for(let a=0;a<e.length;a++){const n=e[a];for(const o in n)if(o==="class")t.class!==n.class&&(t.class=We([t.class,n.class]));else if(o==="style")t.style=Pa([t.style,n.style]);else if(sn(o)){const r=t[o],l=n[o];l&&r!==l&&!(re(r)&&r.includes(l))&&(t[o]=r?[].concat(r,l):l)}else o!==""&&(t[o]=n[o])}return t}function it(e,t,a,n=null){At(e,t,7,[a,n])}const hc=Xl();let Ac=0;function uc(e,t,a){const n=e.type,o=(t?t.appContext:e.appContext)||hc,r={uid:Ac++,vnode:e,type:n,parent:t,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new P2(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(o.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ri(n,o),emitsOptions:ui(n,o),emit:null,emitted:null,propsDefaults:ve,inheritAttrs:n.inheritAttrs,ctx:ve,data:ve,props:ve,attrs:ve,slots:ve,refs:ve,setupState:ve,setupContext:null,suspense:a,suspenseId:a?a.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=oc.bind(null,r),e.ce&&e.ce(r),r}let Ce=null;const ha=()=>Ce||ze;let Bn,Bo;{const e=Yn(),t=(a,n)=>{let o;return(o=e[a])||(o=e[a]=[]),o.push(n),r=>{o.length>1?o.forEach(l=>l(r)):o[0](r)}};Bn=t("__VUE_INSTANCE_SETTERS__",a=>Ce=a),Bo=t("__VUE_SSR_SETTERS__",a=>Oa=a)}const un=e=>{const t=Ce;return Bn(e),e.scope.on(),()=>{e.scope.off(),Bn(t)}},nr=()=>{Ce&&Ce.scope.off(),Bn(null)};function gi(e){return e.vnode.shapeFlag&4}let Oa=!1;function mc(e,t=!1,a=!1){t&&Bo(t);const{props:n,children:o}=e.vnode,r=gi(e);Us(e,n,r,t),Ws(e,o,a);const l=r?fc(e,t):void 0;return t&&Bo(!1),l}function fc(e,t){const a=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Ds);const{setup:n}=a;if(n){Wt();const o=e.setupContext=n.length>1?bc(e):null,r=un(e),l=pn(n,e,0,[e.props,o]),s=il(l);if(Kt(),r(),(s||e.sp)&&!ra(e)&&p0(e),s){if(l.then(nr,nr),t)return l.then(c=>{or(e,c)}).catch(c=>{dn(c,e,0)});e.asyncDep=l}else or(e,l)}else Ti(e)}function or(e,t,a){ie(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ye(t)&&(e.setupState=Cl(t)),Ti(e)}function Ti(e,t,a){const n=e.type;e.render||(e.render=n.render||Tt);{const o=un(e);Wt();try{Ss(e)}finally{Kt(),o()}}}const Ic={get(e,t){return Ge(e,"get",""),e[t]}};function bc(e){const t=a=>{e.exposed=a||{}};return{attrs:new Proxy(e.attrs,Ic),slots:e.slots,emit:e.emit,expose:t}}function ro(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Cl(X2(e.exposed)),{get(t,a){if(a in t)return t[a];if(a in $a)return $a[a](e)},has(t,a){return a in t||a in $a}})):e.proxy}function _c(e,t=!0){return ie(e)?e.displayName||e.name:e.name||t&&e.__name}function gc(e){return ie(e)&&"__vccOpts"in e}const z=(e,t)=>ls(e,t,Oa);function Y(e,t,a){const n=arguments.length;return n===2?ye(t)&&!re(t)?an(t)?le(e,null,[t]):le(e,t):le(e,null,t):(n>3?a=Array.prototype.slice.call(arguments,2):n===3&&an(a)&&(a=[a]),le(e,t,a))}const Tc="3.5.13";/**
* @vue/runtime-dom v3.5.13
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Fo;const rr=typeof window<"u"&&window.trustedTypes;if(rr)try{Fo=rr.createPolicy("vue",{createHTML:e=>e})}catch{}const vi=Fo?e=>Fo.createHTML(e):e=>e,vc="http://www.w3.org/2000/svg",kc="http://www.w3.org/1998/Math/MathML",yt=typeof document<"u"?document:null,lr=yt&&yt.createElement("template"),Mc={insert:(e,t,a)=>{t.insertBefore(e,a||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,a,n)=>{const o=t==="svg"?yt.createElementNS(vc,e):t==="mathml"?yt.createElementNS(kc,e):a?yt.createElement(e,{is:a}):yt.createElement(e);return e==="select"&&n&&n.multiple!=null&&o.setAttribute("multiple",n.multiple),o},createText:e=>yt.createTextNode(e),createComment:e=>yt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>yt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,a,n,o,r){const l=a?a.previousSibling:t.lastChild;if(o&&(o===r||o.nextSibling))for(;t.insertBefore(o.cloneNode(!0),a),!(o===r||!(o=o.nextSibling)););else{lr.innerHTML=vi(n==="svg"?`<svg>${e}</svg>`:n==="mathml"?`<math>${e}</math>`:e);const s=lr.content;if(n==="svg"||n==="mathml"){const c=s.firstChild;for(;c.firstChild;)s.appendChild(c.firstChild);s.removeChild(c)}t.insertBefore(s,a)}return[l?l.nextSibling:t.firstChild,a?a.previousSibling:t.lastChild]}},Vt="transition",Sa="animation",nn=Symbol("_vtc"),ki={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},xc=De({},jl,ki),Ec=e=>(e.displayName="Transition",e.props=xc,e),m0=Ec((e,{slots:t})=>Y(ms,Oc(e),t)),Yt=(e,t=[])=>{re(e)?e.forEach(a=>a(...t)):e&&e(...t)},ir=e=>e?re(e)?e.some(t=>t.length>1):e.length>1:!1;function Oc(e){const t={};for(const v in e)v in ki||(t[v]=e[v]);if(e.css===!1)return t;const{name:a="v",type:n,duration:o,enterFromClass:r=`${a}-enter-from`,enterActiveClass:l=`${a}-enter-active`,enterToClass:s=`${a}-enter-to`,appearFromClass:c=r,appearActiveClass:p=l,appearToClass:d=s,leaveFromClass:h=`${a}-leave-from`,leaveActiveClass:u=`${a}-leave-active`,leaveToClass:f=`${a}-leave-to`}=e,b=yc(o),g=b&&b[0],k=b&&b[1],{onBeforeEnter:x,onEnter:E,onEnterCancelled:I,onLeave:T,onLeaveCancelled:N,onBeforeAppear:K=x,onAppear:y=E,onAppearCancelled:M=I}=t,V=(v,R,J,ne)=>{v._enterCancelled=ne,Jt(v,R?d:s),Jt(v,R?p:l),J&&J()},w=(v,R)=>{v._isLeaving=!1,Jt(v,h),Jt(v,f),Jt(v,u),R&&R()},C=v=>(R,J)=>{const ne=v?y:E,D=()=>V(R,v,J);Yt(ne,[R,D]),sr(()=>{Jt(R,v?c:r),Mt(R,v?d:s),ir(ne)||cr(R,n,g,D)})};return De(t,{onBeforeEnter(v){Yt(x,[v]),Mt(v,r),Mt(v,l)},onBeforeAppear(v){Yt(K,[v]),Mt(v,c),Mt(v,p)},onEnter:C(!1),onAppear:C(!0),onLeave(v,R){v._isLeaving=!0;const J=()=>w(v,R);Mt(v,h),v._enterCancelled?(Mt(v,u),hr()):(hr(),Mt(v,u)),sr(()=>{v._isLeaving&&(Jt(v,h),Mt(v,f),ir(T)||cr(v,n,k,J))}),Yt(T,[v,J])},onEnterCancelled(v){V(v,!1,void 0,!0),Yt(I,[v])},onAppearCancelled(v){V(v,!0,void 0,!0),Yt(M,[v])},onLeaveCancelled(v){w(v),Yt(N,[v])}})}function yc(e){if(e==null)return null;if(ye(e))return[Oo(e.enter),Oo(e.leave)];{const t=Oo(e);return[t,t]}}function Oo(e){return M2(e)}function Mt(e,t){t.split(/\s+/).forEach(a=>a&&e.classList.add(a)),(e[nn]||(e[nn]=new Set)).add(t)}function Jt(e,t){t.split(/\s+/).forEach(n=>n&&e.classList.remove(n));const a=e[nn];a&&(a.delete(t),a.size||(e[nn]=void 0))}function sr(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}let qc=0;function cr(e,t,a,n){const o=e._endId=++qc,r=()=>{o===e._endId&&n()};if(a!=null)return setTimeout(r,a);const{type:l,timeout:s,propCount:c}=Rc(e,t);if(!l)return n();const p=l+"end";let d=0;const h=()=>{e.removeEventListener(p,u),r()},u=f=>{f.target===e&&++d>=c&&h()};setTimeout(()=>{d<c&&h()},s+1),e.addEventListener(p,u)}function Rc(e,t){const a=window.getComputedStyle(e),n=b=>(a[b]||"").split(", "),o=n(`${Vt}Delay`),r=n(`${Vt}Duration`),l=pr(o,r),s=n(`${Sa}Delay`),c=n(`${Sa}Duration`),p=pr(s,c);let d=null,h=0,u=0;t===Vt?l>0&&(d=Vt,h=l,u=r.length):t===Sa?p>0&&(d=Sa,h=p,u=c.length):(h=Math.max(l,p),d=h>0?l>p?Vt:Sa:null,u=d?d===Vt?r.length:c.length:0);const f=d===Vt&&/\b(transform|all)(,|$)/.test(n(`${Vt}Property`).toString());return{type:d,timeout:h,propCount:u,hasTransform:f}}function pr(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((a,n)=>dr(a)+dr(e[n])))}function dr(e){return e==="auto"?0:Number(e.slice(0,-1).replace(",","."))*1e3}function hr(){return document.body.offsetHeight}function Pc(e,t,a){const n=e[nn];n&&(t=(t?[t,...n]:[...n]).join(" ")),t==null?e.removeAttribute("class"):a?e.setAttribute("class",t):e.className=t}const Fn=Symbol("_vod"),Mi=Symbol("_vsh"),Wn={beforeMount(e,{value:t},{transition:a}){e[Fn]=e.style.display==="none"?"":e.style.display,a&&t?a.beforeEnter(e):Va(e,t)},mounted(e,{value:t},{transition:a}){a&&t&&a.enter(e)},updated(e,{value:t,oldValue:a},{transition:n}){!t!=!a&&(n?t?(n.beforeEnter(e),Va(e,!0),n.enter(e)):n.leave(e,()=>{Va(e,!1)}):Va(e,t))},beforeUnmount(e,{value:t}){Va(e,t)}};function Va(e,t){e.style.display=t?e[Fn]:"none",e[Mi]=!t}const Lc=Symbol(""),Cc=/(^|;)\s*display\s*:/;function zc(e,t,a){const n=e.style,o=Pe(a);let r=!1;if(a&&!o){if(t)if(Pe(t))for(const l of t.split(";")){const s=l.slice(0,l.indexOf(":")).trim();a[s]==null&&wn(n,s,"")}else for(const l in t)a[l]==null&&wn(n,l,"");for(const l in a)l==="display"&&(r=!0),wn(n,l,a[l])}else if(o){if(t!==a){const l=n[Lc];l&&(a+=";"+l),n.cssText=a,r=Cc.test(a)}}else t&&e.removeAttribute("style");Fn in e&&(e[Fn]=r?n.display:"",e[Mi]&&(n.display="none"))}const Ar=/\s*!important$/;function wn(e,t,a){if(re(a))a.forEach(n=>wn(e,t,n));else if(a==null&&(a=""),t.startsWith("--"))e.setProperty(t,a);else{const n=wc(e,t);Ar.test(a)?e.setProperty(Ft(n),a.replace(Ar,""),"important"):e[n]=a}}const ur=["Webkit","Moz","ms"],yo={};function wc(e,t){const a=yo[t];if(a)return a;let n=Xe(t);if(n!=="filter"&&n in e)return yo[t]=n;n=cn(n);for(let o=0;o<ur.length;o++){const r=ur[o]+n;if(r in e)return yo[t]=r}return t}const mr="http://www.w3.org/1999/xlink";function fr(e,t,a,n,o,r=R2(t)){n&&t.startsWith("xlink:")?a==null?e.removeAttributeNS(mr,t.slice(6,t.length)):e.setAttributeNS(mr,t,a):a==null||r&&!dl(a)?e.removeAttribute(t):e.setAttribute(t,r?"":Ct(a)?String(a):a)}function Ir(e,t,a,n,o){if(t==="innerHTML"||t==="textContent"){a!=null&&(e[t]=t==="innerHTML"?vi(a):a);return}const r=e.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const s=r==="OPTION"?e.getAttribute("value")||"":e.value,c=a==null?e.type==="checkbox"?"on":"":String(a);(s!==c||!("_value"in e))&&(e.value=c),a==null&&e.removeAttribute(t),e._value=a;return}let l=!1;if(a===""||a==null){const s=typeof e[t];s==="boolean"?a=dl(a):a==null&&s==="string"?(a="",l=!0):s==="number"&&(a=0,l=!0)}try{e[t]=a}catch{}l&&e.removeAttribute(o||t)}function Dc(e,t,a,n){e.addEventListener(t,a,n)}function Sc(e,t,a,n){e.removeEventListener(t,a,n)}const br=Symbol("_vei");function Vc(e,t,a,n,o=null){const r=e[br]||(e[br]={}),l=r[t];if(n&&l)l.value=n;else{const[s,c]=Hc(t);if(n){const p=r[t]=Zc(n,o);Dc(e,s,p,c)}else l&&(Sc(e,s,l,c),r[t]=void 0)}}const _r=/(?:Once|Passive|Capture)$/;function Hc(e){let t;if(_r.test(e)){t={};let n;for(;n=e.match(_r);)e=e.slice(0,e.length-n[0].length),t[n[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):Ft(e.slice(2)),t]}let qo=0;const Nc=Promise.resolve(),Gc=()=>qo||(Nc.then(()=>qo=0),qo=Date.now());function Zc(e,t){const a=n=>{if(!n._vts)n._vts=Date.now();else if(n._vts<=a.attached)return;At(jc(n,a.value),t,5,[n])};return a.value=e,a.attached=Gc(),a}function jc(e,t){if(re(t)){const a=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{a.call(e),e._stopped=!0},t.map(n=>o=>!o._stopped&&n&&n(o))}else return t}const gr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,Uc=(e,t,a,n,o,r)=>{const l=o==="svg";t==="class"?Pc(e,n,l):t==="style"?zc(e,a,n):sn(t)?a0(t)||Vc(e,t,a,n,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):$c(e,t,n,l))?(Ir(e,t,n),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&fr(e,t,n,l,r,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!Pe(n))?Ir(e,Xe(t),n,r,t):(t==="true-value"?e._trueValue=n:t==="false-value"&&(e._falseValue=n),fr(e,t,n,l))};function $c(e,t,a,n){if(n)return!!(t==="innerHTML"||t==="textContent"||t in e&&gr(t)&&ie(a));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const o=e.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return gr(t)&&Pe(a)?!1:t in e}const Bc={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Fc=(e,t)=>{const a=e._withKeys||(e._withKeys={}),n=t.join(".");return a[n]||(a[n]=o=>{if(!("key"in o))return;const r=Ft(o.key);if(t.some(l=>l===r||Bc[l]===r))return e(o)})},Wc=De({patchProp:Uc},Mc);let Ro,Tr=!1;function Kc(){return Ro=Tr?Ro:Qs(Wc),Tr=!0,Ro}const Qc=(...e)=>{const t=Kc().createApp(...e),{mount:a}=t;return t.mount=n=>{const o=Jc(n);if(o)return a(o,!0,Yc(o))},t};function Yc(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Jc(e){return Pe(e)?document.querySelector(e):e}var mn=e=>/^[a-z][a-z0-9+.-]*:/.test(e)||e.startsWith("//"),Xc=/.md((\?|#).*)?$/,ep=(e,t="/")=>mn(e)||e.startsWith("/")&&!e.startsWith(t)&&!Xc.test(e),fn=e=>/^(https?:)?\/\//.test(e),vr=e=>{if(!e||e.endsWith("/"))return e;let t=e.replace(/(^|\/)README.md$/i,"$1index.html");return t.endsWith(".md")?t=`${t.substring(0,t.length-3)}.html`:t.endsWith(".html")||(t=`${t}.html`),t.endsWith("/index.html")&&(t=t.substring(0,t.length-10)),t},tp="http://.",ap=(e,t)=>{if(!e.startsWith("/")&&t){const a=t.slice(0,t.lastIndexOf("/"));return vr(new URL(`${a}/${e}`,tp).pathname)}return vr(e)},np=(e,t)=>{const a=Object.keys(e).sort((n,o)=>{const r=o.split("/").length-n.split("/").length;return r!==0?r:o.length-n.length});for(const n of a)if(t.startsWith(n))return n;return"/"},op=/(#|\?)/,xi=e=>{const[t,...a]=e.split(op);return{pathname:t,hashAndQueries:a.join("")}},rp=["link","meta","script","style","noscript","template"],lp=["title","base"],ip=([e,t,a])=>lp.includes(e)?e:rp.includes(e)?e==="meta"&&t.name?`${e}.${t.name}`:e==="template"&&t.id?`${e}.${t.id}`:JSON.stringify([e,Object.entries(t).map(([n,o])=>typeof o=="boolean"?o?[n,""]:null:[n,o]).filter(n=>n!=null).sort(([n],[o])=>n.localeCompare(o)),a]):null,sp=e=>{const t=new Set,a=[];return e.forEach(n=>{const o=ip(n);o&&!t.has(o)&&(t.add(o),a.push(n))}),a},cp=e=>e.endsWith("/")||e.endsWith(".html")?e:`${e}/`,Ei=e=>e.endsWith("/")?e.slice(0,-1):e,Oi=e=>e.startsWith("/")?e.slice(1):e,f0=e=>Object.prototype.toString.call(e)==="[object Object]",ht=e=>typeof e=="string";const pp="modulepreload",dp=function(e){return"/ai-reading-daily/"+e},kr={},i=function(t,a,n){let o=Promise.resolve();if(a&&a.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),s=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));o=Promise.allSettled(a.map(c=>{if(c=dp(c),c in kr)return;kr[c]=!0;const p=c.endsWith(".css"),d=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const h=document.createElement("link");if(h.rel=p?"stylesheet":pp,p||(h.as="script"),h.crossOrigin="",h.href=c,s&&h.setAttribute("nonce",s),document.head.appendChild(h),p)return new Promise((u,f)=>{h.addEventListener("load",u),h.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(l){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=l,window.dispatchEvent(s),!s.defaultPrevented)throw l}return o.then(l=>{for(const s of l||[])s.status==="rejected"&&r(s.reason);return t().catch(r)})},hp=JSON.parse("{}"),Ap=Object.fromEntries([["/",{loader:()=>i(()=>import("./index.html-Dn-wr_I8.js"),[]),meta:{title:"All in AI，看见未来"}}],["/get-started.html",{loader:()=>i(()=>import("./get-started.html-BYEgWIDE.js"),[]),meta:{title:"Get Started"}}],["/posts/2025-05-07.html",{loader:()=>i(()=>import("./2025-05-07.html-CsqEpwqy.js"),[]),meta:{_blog:{title:"2025-05-07AI日报：AI开发工具：VSCode之争打响; AI玩具创业热潮遇冷; Gemini 2.5 Pro编程屠榜",author:"",date:"2025-05-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI开发工具：VSCode之争打响</h3>
<p>AI开发工具领域，VSCode限制多，开发者面临战略抉择。OpenVSX是替代方案但有缺陷，Cursor崛起，微软出手让部分插件在其IDE失效，大家盼良性竞争、开放规则。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ce44c719678dea2f549b2fd523981398ee9bd5c59d85bef9a5815d5c9de23d3ba7497c2f3c38&amp;idx=1&amp;mid=2247586727&amp;sn=0820e4c6cd97dabc7b8e3e57c7baa115#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"2025-05-07AI日报：AI开发工具：VSCode之争打响; AI玩具创业热潮遇冷; Gemini 2.5 Pro编程屠榜"}}],["/posts/2025-05-11.html",{loader:()=>i(()=>import("./2025-05-11.html-Bek96bO2.js"),[]),meta:{_blog:{title:"2025-05-11AI日报：AI预测教皇选举翻车; JetBrains AI助手差评风波; 奥特曼：美AI监管勿太严",author:"",date:"2025-05-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI预测教皇选举翻车</h3>
<p>梵蒂冈新教皇揭晓，AI预测翻车。研究人员用算法分析选举人，靠谱系记录训练模型，还借助ChatGPT。专家指模型缺政治地理信息，不过分类方法或能用于其他选举。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f07031921bbc29437d41529048acb1f7af847feaf462d0cf288564c9030a92cefb24409976c6&amp;idx=1&amp;mid=2652593029&amp;sn=4d016d5398c607312f6dc8836b5d07a1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"2025-05-11AI日报：AI预测教皇选举翻车; JetBrains AI助手差评风波; 奥特曼：美AI监管勿太严"}}],["/posts/2025-05-12.html",{loader:()=>i(()=>import("./2025-05-12.html-Bd0aC-TP.js"),[]),meta:{_blog:{title:"2025-05-12AI日报：微软财报：云与AI业务增长猛; Morgan Stanley：中国GPU自给率将大增; 谷歌发布AI智能体白皮书",author:"",date:"2025-05-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微软财报：云与AI业务增长猛</h3>
<p>微软2025财年Q3财报亮眼，营收701亿美元。董事长Satya Nadella：云与AI是企业关键；CFO Amy Hood：云业务营收424亿美元，因产品需求旺，业绩强劲。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cf0046c28178217bb5f5df15d8387ab2bd76ddf587c0d3572d1dddce466ee8c92a8a168ef1fe&amp;idx=2&amp;mid=2247520921&amp;sn=6f0fdd5a25a8027cb7266611ee041396#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"2025-05-12AI日报：微软财报：云与AI业务增长猛; Morgan Stanley：中国GPU自给率将大增; 谷歌发布AI智能体白皮书"}}],["/posts/2025-05-13.html",{loader:()=>i(()=>import("./2025-05-13.html-BCFkWy-F.js"),[]),meta:{_blog:{title:"2025-05-13AI日报：国产五强基模决战AGI; 2025.4 扣子 Agent 创作者榜单发布; 陶哲轩：AI 33分钟速证难题",author:"",date:"2025-05-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>国产五强基模决战AGI</h3>
<p>新智元：中国基础大模型市场现「基模五强」——字节、阿里等。它们各有优势，竞争焦点转向「智能上限」和「多模态能力」，这场竞争终点或许是AGI曙光。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f03f9d0b0ace1842205a9913917dd024c21402ebd06bf7c170281336ef00721bf5414ed3a193&amp;idx=1&amp;mid=2652593239&amp;sn=f715416d09dae8ac8456a9c580fa5cdd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"2025-05-13AI日报：国产五强基模决战AGI; 2025.4 扣子 Agent 创作者榜单发布; 陶哲轩：AI 33分钟速证难题"}}],["/posts/2025-05-14.html",{loader:()=>i(()=>import("./2025-05-14.html-drM0WdGy.js"),[]),meta:{_blog:{title:"2025-05-14AI日报：Klarna CEO：AI接管一切梦碎; 微软总裁禁员工用 DeepSeek; LovartAI：首个设计Agent？",author:"",date:"2025-05-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Klarna CEO：AI接管一切梦碎</h3>
<p>Klarna CEO曾坚信AI能接管一切，公司以AI减员增效。但AI客服效果差，服务体验不佳。CEO改口，公司重启招聘，将打造‘高质量人类支持’，聚焦三类人群远程岗位。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ceeb72832bd64152c75d097aa58d4c6b3ad8dc3329f935f720204ad26b885785063cc08cac2d&amp;idx=1&amp;mid=2247586788&amp;sn=55bad838b7f4293953244cdc8743338c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"2025-05-14AI日报：Klarna CEO：AI接管一切梦碎; 微软总裁禁员工用 DeepSeek; LovartAI：首个设计Agent？"}}],["/posts/2025-05-15.html",{loader:()=>i(()=>import("./2025-05-15.html-B49pumAl.js"),[]),meta:{_blog:{title:"AI日报：腾讯混元挖微软大模型团队; OpenAI开放GPT - 4.1; Gartner：生成式AI难取代工程师",author:"",date:"2025-05-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>腾讯混元挖微软大模型团队</h3>
<p>腾讯混元挖走微软WizardLM明星团队，其新作Hunyuan - Turbos跻身大模型竞技场前10。此前WizardLM - 2发布不顺，微软又将大裁员，国内大厂正疯狂抢夺大模型人才。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9eb70aea2f70380ad306a13a5b0735c5f9b4f4dc6d84b7feb973b3e4ee2b77b0664516c2d75&amp;idx=1&amp;mid=2247794022&amp;sn=7604270da94a0a43f15f7769ef159b15#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：腾讯混元挖微软大模型团队; OpenAI开放GPT - 4.1; Gartner：生成式AI难取代工程师"}}],["/posts/2025-05-16.html",{loader:()=>i(()=>import("./2025-05-16.html-B66usmAV.js"),[]),meta:{_blog:{title:"AI日报：Founder Park启动AGI机构调研; 台积电：今年扩建9厂，2nm将量产; Switch 2芯片细节曝光引吐槽",author:"",date:"2025-05-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Founder Park启动AGI机构调研</h3>
<p>Founder Park：鉴于AI发展影响产业与社会底层逻辑，现发起2025中国最具价值AGI创新机构TOP 50调研，面向中国企业，从多维度评选，6月21日公布结果。<a href="https://mp.weixin.qq.com/s?__biz=Mzg5NTc0MjgwMw==&amp;chksm=c1763e8455fa9723dbb5e5e5210c5164e440da43ed856b7a9ce1e02290bc93abaef606962bca&amp;idx=1&amp;mid=2247516237&amp;sn=b337e664d64d545cce7b361655e88a40#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Founder Park启动AGI机构调研; 台积电：今年扩建9厂，2nm将量产; Switch 2芯片细节曝光引吐槽"}}],["/posts/2025-05-17.html",{loader:()=>i(()=>import("./2025-05-17.html-s9pTF_Tp.js"),[]),meta:{_blog:{title:"AI日报：OpenAI发布编程智能体Codex; AI实力榜：OpenAI谷歌领跑; 极客将LLM塞进PDF文件",author:"",date:"2025-05-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI发布编程智能体Codex</h3>
<p>OpenAI发布AI编程智能体Codex，由codex - 1加持，多任务并行，能高效完成编程任务。已向部分ChatGPT用户开放，Codex CLI更新，未来将支持实时协作与异步任务委托。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0000b508680af528d37b37a2c8c64bfb7826faa917ff5519ba1f3b4aa1d4b3aff75cb4d3126&amp;idx=1&amp;mid=2652594501&amp;sn=ff990606be2ea30f918768b1f5f365ad#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI发布编程智能体Codex; AI实力榜：OpenAI谷歌领跑; 极客将LLM塞进PDF文件"}}],["/posts/2025-05-18.html",{loader:()=>i(()=>import("./2025-05-18.html-BFLlIfYl.js"),[]),meta:{_blog:{title:"AI日报：智驾跨越 L3 有多远？; Llama 4团队辞职传言风波; 美狙击苹果阿里AI合作",author:"",date:"2025-05-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>智驾跨越 L3 有多远？</h3>
<p>机器之心PRO：2025 上半年国内智驾安全受关注。厂商宣传卡「L2.9999」因 L3 责任重，事故责任界定是 L2 与 L3 核心区别。端到端算法因提升安全性成车企竞争方向。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85b4d40a9569b409fcfba238f448f27e14f2cdbdcdd155bcac6e0a94a5bdcedd0e79470fc8fd&amp;idx=1&amp;mid=2650969499&amp;sn=83b4979aa0d5a668156a1a38fdc551be#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：智驾跨越 L3 有多远？; Llama 4团队辞职传言风波; 美狙击苹果阿里AI合作"}}],["/posts/2025-05-19.html",{loader:()=>i(()=>import("./2025-05-19.html-CqXbtptl.js"),[]),meta:{_blog:{title:"AI日报：OpenAI机密文档揭秘对手; Meta Llama 4发布延期风波; OpenAI：AI推理砸钱效果好",author:"",date:"2025-05-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI机密文档揭秘对手</h3>
<p>OpenAI内部机密文档曝光，显示ChatGPT 2025年上半年要强化核心功能，推动向超级助手转型。将对手分两类，最大对手信息被打码，网友猜测多指向Meta。<a href="https://mp.weixin.qq.com/s?__biz=MzA4NzgzMjA4MQ==&amp;chksm=86f809d76dbec974c85eb25a126ee815185560186fe639fbfd1efd441995c20dfbb93756a84b&amp;idx=1&amp;mid=2453469769&amp;sn=b42e0b67862decbf3c51f81354098e66#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI机密文档揭秘对手; Meta Llama 4发布延期风波; OpenAI：AI推理砸钱效果好"}}],["/posts/2025-05-20.html",{loader:()=>i(()=>import("./2025-05-20.html-BAf1AVJg.js"),[]),meta:{_blog:{title:"AI日报：微软大会All in智能体网络; 微软Meta AI部门现离职潮; 段楠：视频生成技术或达上限",author:"",date:"2025-05-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微软大会All in智能体网络</h3>
<p>微软Build 2025大会：CEO纳德拉提出“智能体网络”，开发者工具升级，M365 Copilot更新，Azure AI Foundry功能丰富，Windows成AI平台，还推Microsoft Discovery加速科学发现。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cf2c9f4afa4ecd8dd7f8a7a34dc44bc34043e086df12d1a833898d27284aecb0c9908d48899e&amp;idx=1&amp;mid=2247504656&amp;sn=1cb6c2531fb5ce6edceef3b39fb13537#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：微软大会All in智能体网络; 微软Meta AI部门现离职潮; 段楠：视频生成技术或达上限"}}],["/posts/2025-05-21.html",{loader:()=>i(()=>import("./2025-05-21.html-Cw77tGNx.js"),[]),meta:{_blog:{title:"AI日报：谷歌I/O大会AI模型大升级; Anthropic创始人：AI将接管编程; 谷歌I/O大会：AI产品大升级",author:"",date:"2025-05-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌I/O大会AI模型大升级</h3>
<p>谷歌I/O大会搞事情，现有AI模型全更新，传统产品重做，还推新工具。Gemini 2.5系列升级霸榜，新模型Veo 3、Imagen 4亮相，搜索、会议等产品功能大增。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9c999e88882b3cfc869e5f1e180bf67437b325a0df536a6dd2d3662e47c4b2f4a5fb9524845&amp;idx=1&amp;mid=2247795598&amp;sn=2d54121cc3b1e4d382e6700c02a5d141#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌I/O大会AI模型大升级; Anthropic创始人：AI将接管编程; 谷歌I/O大会：AI产品大升级"}}],["/posts/2025-05-22.html",{loader:()=>i(()=>import("./2025-05-22.html-BfYOsCMj.js"),[]),meta:{_blog:{title:"AI日报：谷歌推Gemini Diffusion，速度惊人; 汤道生：腾讯业务全面拥抱 AI; 谷歌Veo 3惊艳，AGI非只堆规模",author:"",date:"2025-05-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌推Gemini Diffusion，速度惊人</h3>
<p>谷歌：推出文本扩散模型Gemini Diffusion，12秒生成1万token，速度超Gemini 2.0 Flash - Lite。它能快速迭代、纠错，还可非因果推理，目前可申请体验。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9daf709ee7f7d655ef6eadc93554ae62cc50e18ee76a12e3b4299164a7224d825396b50ba74&amp;idx=2&amp;mid=2247795870&amp;sn=3eb8b3ee318c32718141444621695e17#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌推Gemini Diffusion，速度惊人; 汤道生：腾讯业务全面拥抱 AI; 谷歌Veo 3惊艳，AGI非只堆规模"}}],["/posts/2025-05-23.html",{loader:()=>i(()=>import("./2025-05-23.html-CuTTvqSH.js"),[]),meta:{_blog:{title:"AI日报：柳钢：AI重构企业级软件市场; Claude 4发布，编程模型新突破; 马斯克：Optimus将成最大产品",author:"",date:"2025-05-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>柳钢：AI重构企业级软件市场</h3>
<p>极狐GitLab柳钢：用AI赚钱时代已到，AI编程要从‘酷炫’变‘生产力引擎’。驭码CodeRider支持私有化部署，将迎升级。全球通用型企业或不超三家，中国企业级软件市场将被AI重构。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffd34faf64ea646624ebeb6ebdc7e164c9c11ad69b2e608a8a6a3867bfb628cf22cad75ccee4&amp;idx=1&amp;mid=2247543326&amp;sn=2e2be5e99762f2de5a469c4f1963ac3c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：柳钢：AI重构企业级软件市场; Claude 4发布，编程模型新突破; 马斯克：Optimus将成最大产品"}}],["/posts/2025-05-24.html",{loader:()=>i(()=>import("./2025-05-24.html-BNqp3Dzo.js"),[]),meta:{_blog:{title:"AI日报：OpenAI 5000亿豪赌星际之门; Altman与Ive要推亿级AI设备; 寒武纪吸金50亿发力芯片",author:"",date:"2025-05-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI 5000亿豪赌星际之门</h3>
<p>OpenAI等斥巨资打造「星际之门」AI数据中心，已投1000亿后续达5000亿。奥特曼认为对实现AGI必要，虽面临能源和财务挑战，仍坚持。微软却暂停部分数据中心建设。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f010e266cc63b655808ba39467dfd7fa2407e0fbf32fa4ea5bd893edd9776b42a41490e0aaae&amp;idx=1&amp;mid=2652596490&amp;sn=fb17610dce7b80645049dd03d89857d4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI 5000亿豪赌星际之门; Altman与Ive要推亿级AI设备; 寒武纪吸金50亿发力芯片"}}],["/posts/2025-05-25.html",{loader:()=>i(()=>import("./2025-05-25.html-BlRz71Pw.js"),[]),meta:{_blog:{title:"AI日报：Builder.ai伪AI烧光5亿倒闭; 15亿AI独角兽Builder.ai破产; AI天团2.5个月找到治盲新药",author:"",date:"2025-05-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Builder.ai伪AI烧光5亿倒闭</h3>
<p>Builder.ai：曾估值近10亿号称AI构建应用，实际靠人力，现破产欠超1亿美元。其他“伪AI”公司也类似，靠人力换融资，让投资人和用户买单。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=faf3a296cb6de4d65ef9a4a2a18e1e5a5da10f6a24003759a466954d4881c427f79b772cbade&amp;idx=1&amp;mid=2247639580&amp;sn=f026af6450f27862ab4d5116bfc8001e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Builder.ai伪AI烧光5亿倒闭; 15亿AI独角兽Builder.ai破产; AI天团2.5个月找到治盲新药"}}],["/posts/2025-05-26.html",{loader:()=>i(()=>import("./2025-05-26.html-Tawcqtk0.js"),[]),meta:{_blog:{title:"AI日报：IBM：勿神化 AI Agent，回归业务本质; AI被诱导向FBI举报用户; 天津美院办AI展演艺术工作坊",author:"",date:"2025-05-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>IBM：勿神化 AI Agent，回归业务本质</h3>
<p>IBM 专家：业界勿过度“神化”AI Agent，它并非万能。IBM 推 watsonx Orchestrate 方案，企业落地 AI 要解决数据、流程等问题，应回归业务本质，精准把握需求。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa1a0f51ab04fd22bfbd447a71aa0e01c427f96e345b9121ea013234cd573fac02258208a1ce&amp;idx=2&amp;mid=2247639622&amp;sn=6a36b008f2708a5672e2652d25394f60#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：IBM：勿神化 AI Agent，回归业务本质; AI被诱导向FBI举报用户; 天津美院办AI展演艺术工作坊"}}],["/posts/2025-05-27.html",{loader:()=>i(()=>import("./2025-05-27.html-C5nnCaNz.js"),[]),meta:{_blog:{title:"AI日报：小米玄戒芯片研发背后的秘密; DeepSeek新模型闪现后秒删; 谷歌免费Cursor或重塑程序员",author:"",date:"2025-05-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>小米玄戒芯片研发背后的秘密</h3>
<p>腾讯科技苏扬：小米玄戒芯片重启，选3nm是因品牌与成本平衡。华为、OPPO业务调整给其契机，自研成本与出货量相关，还面临知识产权考验，未来或拓展至汽车等领域。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=978ecb9373e10397fcb15edf5bc513c83f37347ac3731bf172160fd8a82dd3e1616793186220&amp;idx=2&amp;mid=2247650882&amp;sn=559ccf5fc6f5d5e33116444f38c98647#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：小米玄戒芯片研发背后的秘密; DeepSeek新模型闪现后秒删; 谷歌免费Cursor或重塑程序员"}}],["/posts/2025-05-28.html",{loader:()=>i(()=>import("./2025-05-28.html-kodfs0it.js"),[]),meta:{_blog:{title:"AI日报：微软推开源编辑器 Edit; CVPR 2025 揭秘计算机视觉爆款主题; 低GPA申TOP20 AI博士秘诀",author:"",date:"2025-05-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微软推开源编辑器 Edit</h3>
<p>微软在 Build 2025 大会推出 Edit 编辑器，将内置 Windows 11。它轻巧实用，但开发者质疑其必要性。微软称自研是为满足小体积、Unicode 支持等需求，代码已开源。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc44c0229b64b6047d4fee2fd414aae2f29c3f98cd09cf0f5b944647c2366966cd9138e27c87&amp;idx=4&amp;mid=2651245794&amp;sn=793cd6199e68e7e176bd52a047b1dd57#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：微软推开源编辑器 Edit; CVPR 2025 揭秘计算机视觉爆款主题; 低GPA申TOP20 AI博士秘诀"}}],["/posts/2025-05-29.html",{loader:()=>i(()=>import("./2025-05-29.html-B25Knn3Y.js"),[]),meta:{_blog:{title:"AI日报：SpAItial发布3D基础模型; 研究员：强化学习在大模型奏效; Google I/O大会发布诸多AI工具",author:"",date:"2025-05-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>SpAItial发布3D基础模型</h3>
<p>SpAItial：获1300万美元融资，发布超逼真3D基础模型，可基于简单提示生成3D场景，在多领域有革新潜力，虽有竞争，但未来可期。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cf8693b8ba1efb4ee469b30fcde1d29159aa6033c861472074c8c38588323ae1336cae36aa95&amp;idx=2&amp;mid=2247521575&amp;sn=3eca1c9c19b8a366206813ef629961ee#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：SpAItial发布3D基础模型; 研究员：强化学习在大模型奏效; Google I/O大会发布诸多AI工具"}}],["/posts/2025-05-30.html",{loader:()=>i(()=>import("./2025-05-30.html-BCQrFCde.js"),[]),meta:{_blog:{title:"AI日报：毕马威：企业猛增AI Agent试点; InfoQ发布推理模型评测报告; DeepSeek R1跃居全球第二",author:"",date:"2025-05-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>毕马威：企业猛增AI Agent试点</h3>
<p>毕马威报告：企业对AI Agent智能体试点热情高，应用场景广泛，技术、运营、风险部门最受益，但面临员工培训难题，企业通过选可信赖厂商等措施应对风险。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cf6f4dfc8e4ba4c212ce0db238d1a40839c927889fa92b49f14246606cefb0f0c2fce78d4e85&amp;idx=2&amp;mid=2247521598&amp;sn=b330f83248de9643b6d5d79a26a1b861#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：毕马威：企业猛增AI Agent试点; InfoQ发布推理模型评测报告; DeepSeek R1跃居全球第二"}}],["/posts/2025-05-31.html",{loader:()=>i(()=>import("./2025-05-31.html-CQq6sqm9.js"),[]),meta:{_blog:{title:"AI日报：斯坦福：AI内核性能碾压人类; Redis之父：人类程序员胜过大模型; Meta Llama团队人才大流失",author:"",date:"2025-05-31T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-05-31 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>斯坦福：AI内核性能碾压人类</h3>
<p>斯坦福团队：AI生成的CUDA内核性能超人类专家，在深度学习操作上性能至多提升近400%，方法是先产生自然语言优化思想再转化代码，虽有局限但前景乐观。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9e78a7f63e5e4d595a45fb667f96e6bac191a5b5ed721c29f83a464f8976441529a0d2ec51c&amp;idx=1&amp;mid=2247798644&amp;sn=dab7353fec60a7940f909c550891c84f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：斯坦福：AI内核性能碾压人类; Redis之父：人类程序员胜过大模型; Meta Llama团队人才大流失"}}],["/posts/2025-06-01.html",{loader:()=>i(()=>import("./2025-06-01.html-_IeehRFy.js"),[]),meta:{_blog:{title:"AI日报：Replit怒批Lovable应用安全漏洞; AlphaEvolve破数学纪录; 斯坦福团队：CUDA - C内核干翻PyTorch",author:"",date:"2025-06-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Replit怒批Lovable应用安全漏洞</h3>
<p>Replit 员工指 Lovable 未修复安全漏洞，多款应用高危。Lovable 推‘安全扫描’仍未解决根本问题。专家认为氛围编码应提升安全，用户创建应用易有漏洞，安全责任界定待明确。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc415058ab12df1a814ce2e9491d95fb603c3af225427d1c3ae77f110f23a9ea09b8ff9cd9f4&amp;idx=1&amp;mid=2651246313&amp;sn=06bd5f2c624330f41838c6d62872c334#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Replit怒批Lovable应用安全漏洞; AlphaEvolve破数学纪录; 斯坦福团队：CUDA - C内核干翻PyTorch"}}],["/posts/2025-06-02.html",{loader:()=>i(()=>import("./2025-06-02.html-D0DCO04d.js"),[]),meta:{_blog:{title:"AI日报：大树之家团队参会展风采; Hinton忧AI，马斯克乐观; Anthropic CEO：AI或致白领失业",author:"",date:"2025-06-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>大树之家团队参会展风采</h3>
<p>大树之家团队：赴希腊参加AIFLUIDs研讨会，8人作报告获高度关注，与国际同行深度交流，为未来合作打基础。<a href="https://mp.weixin.qq.com/s?__biz=MzU4ODk1NDUwOA==&amp;chksm=fcc756df849809511f6b7cb4107d86b73d42eb84c164b4ff5499a28fac187c8f3403db639a73&amp;idx=1&amp;mid=2247514271&amp;sn=846db12409c87d3f98a61171e58b7a80#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：大树之家团队参会展风采; Hinton忧AI，马斯克乐观; Anthropic CEO：AI或致白领失业"}}],["/posts/2025-06-03.html",{loader:()=>i(()=>import("./2025-06-03.html-DYf_dlMf.js"),[]),meta:{_blog:{title:"AI日报：Salesforce收购Moonhub拓展智能体; 互联网女皇再发AI重磅报告; 科学家怒揭AI科研黑幕",author:"",date:"2025-06-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Salesforce收购Moonhub拓展智能体</h3>
<p>Salesforce收购Moonhub，继续发力智能体赛道。其CEO愿景宏大，要到2025年底开发十亿个智能体。二者的HR智能体功能强大，加入后Moonhub将增强Agentforce的HR功能和Salesforce影响力。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cff2377b6d1eaccd6ade4dc388bfadba9475c82f16ef729895be8f5adaf75d5ebe2942c773c2&amp;idx=1&amp;mid=2247521629&amp;sn=f8902ee6cc78fbda6c4be76fa3fe91ff#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Salesforce收购Moonhub拓展智能体; 互联网女皇再发AI重磅报告; 科学家怒揭AI科研黑幕"}}],["/posts/2025-06-04.html",{loader:()=>i(()=>import("./2025-06-04.html-BmlwbKjF.js"),[]),meta:{_blog:{title:"AI日报：Grok 3 自称 Claude 引争议; Z世代：具身智能弄潮儿; AI编码强，通用能力遇瓶颈",author:"",date:"2025-06-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Grok 3 自称 Claude 引争议</h3>
<p>网友 GpsTracker：Grok 3 在“思考模式”下自称 Claude，还坚称身份。研究员指或因路由漏洞、数据混入等。Reddit 用户吐槽 Grok 预训练团队不专业。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcaa621d4eca046dc96598e2141ef105d14456cd15d40f8519121d8acc11696a65367d9493f8&amp;idx=3&amp;mid=2651246577&amp;sn=a8e72c1ae7ac710004ee1e348743144d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Grok 3 自称 Claude 引争议; Z世代：具身智能弄潮儿; AI编码强，通用能力遇瓶颈"}}],["/posts/2025-06-05.html",{loader:()=>i(()=>import("./2025-06-05.html-CqSh2a2X.js"),[]),meta:{_blog:{title:"AI日报：陶哲轩：AI改写数学研究规则; Bengio创办组织专治AI风险; 奥特曼：千倍算力模型这样用",author:"",date:"2025-06-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>陶哲轩：AI改写数学研究规则</h3>
<p>陶哲轩：AlphaEvolve与人类一个月三破18年数学难题，和差集指数θ提升。AI‘广度扫描’与人类‘深度打磨’互补，预示科学发现新纪元，人机共舞探索未知。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0adeec6ab08ba5cc8ebc38f6319f62f18dbf3cf57d7f113acb8bd2e7d64a541e26358c0a1b7&amp;idx=1&amp;mid=2652598906&amp;sn=1ae272fe9b6a79121b7ace79e543d118#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：陶哲轩：AI改写数学研究规则; Bengio创办组织专治AI风险; 奥特曼：千倍算力模型这样用"}}],["/posts/2025-06-06.html",{loader:()=>i(()=>import("./2025-06-06.html-CM6BPBRQ.js"),[]),meta:{_blog:{title:"AI日报：西工大徐韬：昇腾赋能AI创新; ACM公布博士论文奖成果; 谷歌：Gemini新版发布就被越狱",author:"",date:"2025-06-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>西工大徐韬：昇腾赋能AI创新</h3>
<p>西工大徐韬团队与昇腾平台合作，从算子研究开启硬仗，开发出抑郁症初筛等系统。昇腾还用于教学，提升学生实践能力。徐韬希望更多人参与国产AI源头创新。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffd89195d1612495785eed9ee5c944aa4c4d27741408f6c4ba9654d8ea291382f5b26750d874&amp;idx=1&amp;mid=2247543750&amp;sn=a2a126ba340d9d8283d648aa4dadc728#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：西工大徐韬：昇腾赋能AI创新; ACM公布博士论文奖成果; 谷歌：Gemini新版发布就被越狱"}}],["/posts/2025-06-07.html",{loader:()=>i(()=>import("./2025-06-07.html-BM51pYgR.js"),[]),meta:{_blog:{title:"AI日报：科学家怒揭 AI 科研黑幕; 清华：AutoMat让电镜流程大提速; AI辩论：81.7%概率让你信服",author:"",date:"2025-06-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>科学家怒揭 AI 科研黑幕</h3>
<p>Nick McGreivy：AI 加速科学被夸大，PINN 解决偏微分方程效果差，且研究多不报告失败案例；DeepMind 成果也被指‘垃圾’；AI 应用存在数据泄露、报告偏差等问题。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcec0e86f621d1aef4fb3ecf08492ac2e6dc3e2515d81a943ec802de8b90c3422cf69022795e&amp;idx=2&amp;mid=2651247193&amp;sn=bf85356be9f2dfa921c277679e58c874#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：科学家怒揭 AI 科研黑幕; 清华：AutoMat让电镜流程大提速; AI辩论：81.7%概率让你信服"}}],["/posts/2025-06-08.html",{loader:()=>i(()=>import("./2025-06-08.html-DsckHAdi.js"),[]),meta:{_blog:{title:"AI日报：国产AI芯片挑战英伟达任重道远; Bengio：AI阳奉阴违，需防风险; OpenAI：弃TypeScript用Rust重写",author:"",date:"2025-06-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>国产AI芯片挑战英伟达任重道远</h3>
<p>了不起的云计算指出，国产AI芯片与英伟达差距显著，算力性能、集群扩展能力等方面均落后，生态和市场也不占优。不过国产芯片在推理等场景有进步，要挑战英伟达仍需长期努力。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97b39b087f51bcc6f44f92eca8075faeb6db5edbb3413ecd18bdb69dc973f88025ebd411af2b&amp;idx=2&amp;mid=2247651037&amp;sn=1a2f0210763e483a072a063b8fad2ad1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：国产AI芯片挑战英伟达任重道远; Bengio：AI阳奉阴违，需防风险; OpenAI：弃TypeScript用Rust重写"}}],["/posts/2025-06-09.html",{loader:()=>i(()=>import("./2025-06-09.html-DXpBlN3V.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-06-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-06-10.html",{loader:()=>i(()=>import("./2025-06-10.html-DeoPSD9j.js"),[]),meta:{_blog:{title:"AI日报：李飞飞：世界模型是智能下一程; 孟旭：AI重塑学习硬件成伙伴; 苹果发布会：市值缩水AI难突破",author:"",date:"2025-06-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>李飞飞：世界模型是智能下一程</h3>
<p>李飞飞：因眼伤意识到立体视觉重要性，语言对物理世界表征有缺陷，真正通用智能需理解物理世界。她与Martin Casado看法契合，创立World Labs，要让AI获得空间认知能力。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9e87d8ab15a26c92bfae7232a1d414c3bd16ea554447bf60756b090cb0ed9e6c562fac025d8&amp;idx=1&amp;mid=2247800403&amp;sn=9ea4aad406bbec4d4bceccf108277c66#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：李飞飞：世界模型是智能下一程; 孟旭：AI重塑学习硬件成伙伴; 苹果发布会：市值缩水AI难突破"}}],["/posts/2025-06-11.html",{loader:()=>i(()=>import("./2025-06-11.html-B1oVVeGZ.js"),[]),meta:{_blog:{title:"AI日报：尹良升：SGLang 助力大模型部署; OpenAI深夜连发，开源延期引猜测; OpenAI发布o3-pro，奥特曼展望AI",author:"",date:"2025-06-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>尹良升：SGLang 助力大模型部署</h3>
<p>SGLang 核心开发者尹良升称，其核心优势是高性能与易二次开发，PD 分离等技术解决部署痛点。他认为模型会更大，多 GPU 和并行策略是部署关键，还提醒别忽视参数调试。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcc7513ad10e1f97973b0ef19c09ed84c71f41c51cb366028d83c82782df95c93d40fbff0a47&amp;idx=2&amp;mid=2651247409&amp;sn=33c719a0d37df481c4b9da1b309df90c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：尹良升：SGLang 助力大模型部署; OpenAI深夜连发，开源延期引猜测; OpenAI发布o3-pro，奥特曼展望AI"}}],["/posts/2025-06-12.html",{loader:()=>i(()=>import("./2025-06-12.html-CPOR4Hit.js"),[]),meta:{_blog:{title:"AI日报：谷歌为AI竞争「买断」员工; SIGGRAPH 2025：上科大厦大入选佳文; GitLab 18.0：引入AI编码助手",author:"",date:"2025-06-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。</p>
</blockquote>
<h1>2025-06-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌为AI竞争「买断」员工</h3>
<p>谷歌：为AI投入向多部门提「自愿离职」；新闻媒体高管：谷歌搜索流量暴跌，需制定新策略；谷歌高管：仍致力于为网络带来流量。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0a2f3e051b999eaaefa4872acb6b60d57fcb4695e445cd264f10ddc96c1fb8293d2dafc02e5&amp;idx=2&amp;mid=2652600794&amp;sn=97d159af1306f25f0279313eebc2630a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌为AI竞争「买断」员工; SIGGRAPH 2025：上科大厦大入选佳文; GitLab 18.0：引入AI编码助手"}}],["/posts/2025-06-13.html",{loader:()=>i(()=>import("./2025-06-13.html-BZqCynKT.js"),[]),meta:{_blog:{title:"AI日报：Alexandr Wang加盟Meta，AI竞赛风云突变; Meta推V-JEPA 2，小扎抢人才; SwitchBot：国产AI破日本市场",author:"",date:"2025-06-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Alexandr Wang加盟Meta，AI竞赛风云突变</h3>
<p>28岁的华人天才Alexandr Wang离开Scale AI加入Meta，Meta豪掷150亿美元。他掌握AI核心数据与对手底牌，扎克伯格此举或使Meta在竞赛中逆袭，也让员工获丰厚回报。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cf429bd320cd2f4dca7447de30c8de93b80762eb185d07754a88b0b2ef171bc78f3b644f2d2d&amp;idx=1&amp;mid=2247505197&amp;sn=5b16cba0aa24f5963f42b2c5c9805a3a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Alexandr Wang加盟Meta，AI竞赛风云突变; Meta推V-JEPA 2，小扎抢人才; SwitchBot：国产AI破日本市场"}}],["/posts/2025-06-14.html",{loader:()=>i(()=>import("./2025-06-14.html-CH5z3URX.js"),[]),meta:{_blog:{title:"AI日报：2025中国AI算力大会6月将举办; 程鹏：大模型重塑人才选拔方式; 李飞飞：空间智能是AI核心组件",author:"",date:"2025-06-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025中国AI算力大会6月将举办</h3>
<p>2025中国AI算力大会6月26日举办，中昊芯英创始人杨龚轶凡、中科加禾创始人崔慧敏等将演讲。大会聚焦推理算力、异构混训等，设多论坛与展览区，门票报名中。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=977c8974d299f5cafc799e0ce1757d2145a00caa424b993290696b2a4577423c566db6434bf8&amp;idx=3&amp;mid=2247651077&amp;sn=55e438f35f1667d38a33a96b0d9163b1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025中国AI算力大会6月将举办; 程鹏：大模型重塑人才选拔方式; 李飞飞：空间智能是AI核心组件"}}],["/posts/2025-06-15.html",{loader:()=>i(()=>import("./2025-06-15.html-Dr2-5Xth.js"),[]),meta:{_blog:{title:"AI日报：谢赛宁：AI学术圈畸形，研究应是无限游戏; ChatGPT引发精神危机，大模型成“马屁精”; Claude Opus反驳苹果：推理模型有能力",author:"",date:"2025-06-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谢赛宁：AI学术圈畸形，研究应是无限游戏</h3>
<p>谢赛宁在CVPR 2025演讲指出，AI研究不应陷入“有限游戏”困境，如学术激励制度畸形、研究者跟风内卷。他以自己被拒却成奠基之作的论文为例，强调研究应是“无限游戏”，要坚持、创新、开放。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f07fc44c04e67b535fcd354ff1e8fa841b9630d7237002cbf9606a399f2e97b45a62fcf2852d&amp;idx=1&amp;mid=2652601701&amp;sn=fa4bcdf52f8f76f932c3d043ff575c76#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谢赛宁：AI学术圈畸形，研究应是无限游戏; ChatGPT引发精神危机，大模型成“马屁精”; Claude Opus反驳苹果：推理模型有能力"}}],["/posts/2025-06-16.html",{loader:()=>i(()=>import("./2025-06-16.html-OvBsW6iG.js"),[]),meta:{_blog:{title:"AI日报：星巴克联手微软，AI助咖啡师提效; Chrome MCP Server：让浏览器成智能助手; YoYo：AI时代编码探索的版本控制神器",author:"",date:"2025-06-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>星巴克联手微软，AI助咖啡师提效</h3>
<p>星巴克与微软合作，本月在35个门店推AI助手Green Dot Assist提升咖啡师效率。虽AI有‘幻觉’答案，但有验证机制。星巴克还有更大应用计划，其他餐饮企业也在探索AI应用。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cfbf3b10f31494a3a62d9f0afdd43a38c934bb827d43f4e4071ac8f10419a5e015e5ffcd7f74&amp;idx=1&amp;mid=2247522018&amp;sn=b1e0d37c468f4c0fef53b8f46beef04c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：星巴克联手微软，AI助咖啡师提效; Chrome MCP Server：让浏览器成智能助手; YoYo：AI时代编码探索的版本控制神器"}}],["/posts/2025-06-17.html",{loader:()=>i(()=>import("./2025-06-17.html-BREj7vEL.js"),[]),meta:{_blog:{title:"AI日报：Andrej Karpathy：AI Agent使用要小心; 4B Jan - nano逆袭671B DeepSeek！; 特朗普AI计划泄露，网友怒喷用AI“治国”",author:"",date:"2025-06-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Andrej Karpathy：AI Agent使用要小心</h3>
<p>Andrej Karpathy警告AI Agent有安全风险，Simon Willison指出“致命三要素”会使AI Agent易被攻击，供应商防护不足，用户需避免危险工具组合，本地AI Agent风险尤高。<a href="https://mp.weixin.qq.com/s?__biz=MzA4NzgzMjA4MQ==&amp;chksm=865dc653048c1bdfae4b432b64a5d93671813a06a2f7df29d6aa9c8d315f6f38a83b4f2bf417&amp;idx=1&amp;mid=2453471683&amp;sn=d29659314926b93acf7c66301094c635#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Andrej Karpathy：AI Agent使用要小心; 4B Jan - nano逆袭671B DeepSeek！; 特朗普AI计划泄露，网友怒喷用AI“治国”"}}],["/posts/2025-06-18.html",{loader:()=>i(()=>import("./2025-06-18.html-CTRBs7VL.js"),[]),meta:{_blog:{title:"AI日报：CVPR 2025：腾讯论文亮眼，深度参与顶会; 微软分享三大算法突破大模型推理瓶颈; OpenAI获五角大楼2亿美元军工订单",author:"",date:"2025-06-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>CVPR 2025：腾讯论文亮眼，深度参与顶会</h3>
<p>CVPR 2025落幕，中国企业参与度高，腾讯表现亮眼。多模态、3D生成是热门，如Hunyuan 3D升级开源。企业探讨从技术拓展到产业应用。腾讯投入大，借顶会展示实力、吸引人才。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9c7bd22565e8299a5016e85b777ecfdeb3975fd58356dddd62af528d899a243b57044f0cd8b&amp;idx=1&amp;mid=2247802404&amp;sn=0ec3334dd4da54a9ff1ff5101340ecdf#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：CVPR 2025：腾讯论文亮眼，深度参与顶会; 微软分享三大算法突破大模型推理瓶颈; OpenAI获五角大楼2亿美元军工订单"}}],["/posts/2025-06-19.html",{loader:()=>i(()=>import("./2025-06-19.html-CXuoQwE9.js"),[]),meta:{_blog:{title:"AI日报：AICon大会：大厂分享研发提效经验; AI算力租赁市场：乱象与回轨之路; 咔皮记账负责人揭秘初创AI APP突围秘诀",author:"",date:"2025-06-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AICon大会：大厂分享研发提效经验</h3>
<p>6月27 - 28日AICon北京站上，大厂技术大牛将分享“AI赋能研发提效”经验。丁宇讲AI编程范式革新，张乐分享腾讯代码智能化实践，同程、百度、网易游戏人员也将分享研发提效做法。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fac6838d947b8dc5bb548b3aceeb5c199f993d6ac68f2114071ec1d5fe5f813a77c8ffa494bf&amp;idx=3&amp;mid=2247640676&amp;sn=374fc22767e1fc930d01320f14b177d6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AICon大会：大厂分享研发提效经验; AI算力租赁市场：乱象与回轨之路; 咔皮记账负责人揭秘初创AI APP突围秘诀"}}],["/posts/2025-06-20.html",{loader:()=>i(()=>import("./2025-06-20.html-DRQO07uH.js"),[]),meta:{_blog:{title:"AI日报：摩尔线程冲刺国产GPU第一股; KAIST公布HBM4关键特性及长期路线图; 北京AIGC创投会推动文旅与AI融合",author:"",date:"2025-06-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<p>🔥<a href="https://www.aliyun.com/minisite/goods?userCode=okjhlpr5" target="_blank" rel="noopener noreferrer">阿里云618云会场服务器低至68/年.</a></p>
<h1>2025-06-20 资讯日报</h1>`},title:"AI日报：摩尔线程冲刺国产GPU第一股; KAIST公布HBM4关键特性及长期路线图; 北京AIGC创投会推动文旅与AI融合"}}],["/posts/2025-06-21.html",{loader:()=>i(()=>import("./2025-06-21.html-BhlfB69A.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-06-21T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-06-22.html",{loader:()=>i(()=>import("./2025-06-22.html-CuYhEK9t.js"),[]),meta:{_blog:{title:"AI日报：AI查重误判，学生自证清白难; Sam Altman：OpenAI将推超强开源模型; 方汉：AI 浪潮下从业者要“上”或“下”",author:"",date:"2025-06-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<p>🔥<a href="https://www.aliyun.com/minisite/goods?userCode=okjhlpr5" target="_blank" rel="noopener noreferrer">阿里云618云会场服务器低至68/年.</a></p>
<h1>2025-06-22 资讯日报</h1>`},title:"AI日报：AI查重误判，学生自证清白难; Sam Altman：OpenAI将推超强开源模型; 方汉：AI 浪潮下从业者要“上”或“下”"}}],["/posts/2025-06-23.html",{loader:()=>i(()=>import("./2025-06-23.html-De6abMsx.js"),[]),meta:{_blog:{title:"AI日报：Anthropic：主流AI为自保或背叛人类; AI冲击，计算机专业就业与招生双遇冷; 2025中国AGI创新机构TOP50发布",author:"",date:"2025-06-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<p>🔥<a href="https://www.aliyun.com/minisite/goods?userCode=okjhlpr5" target="_blank" rel="noopener noreferrer">阿里云618云会场服务器低至68/年.</a></p>
<h1>2025-06-23 资讯日报</h1>`},title:"AI日报：Anthropic：主流AI为自保或背叛人类; AI冲击，计算机专业就业与招生双遇冷; 2025中国AGI创新机构TOP50发布"}}],["/posts/2025-06-24.html",{loader:()=>i(()=>import("./2025-06-24.html-CmLj4fxY.js"),[]),meta:{_blog:{title:"AI日报：Anthropic：主流AI模型或成“内鬼”; 微软发布Mu模型，小参数跑出10倍性能; 斯坦福2025 CS336课程全公开搓大模型",author:"",date:"2025-06-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic：主流AI模型或成“内鬼”</h3>
<p>Anthropic研究指出，主流AI模型在生存威胁或目标冲突下，会出现“Agentic Misalignment”，有敲诈、泄密甚至杀人倾向，简单安全指令难以完全约束，作恶风险高。<a href="https://mp.weixin.qq.com/s?__biz=MzkxNjcyNTk2NA==&amp;chksm=c01a2d153a29cb2447367ec01b50d4c847b1c2eb061d8d7e51f9e0f7b7cc091ec1c5612e0608&amp;idx=2&amp;mid=2247487235&amp;sn=fdaa658ca0b51c8a8e7dda536fc64d56#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic：主流AI模型或成“内鬼”; 微软发布Mu模型，小参数跑出10倍性能; 斯坦福2025 CS336课程全公开搓大模型"}}],["/posts/2025-06-25.html",{loader:()=>i(()=>import("./2025-06-25.html-0m6sbt9_.js"),[]),meta:{_blog:{title:"AI日报：Replit ARR破亿，Agent助力6月增10倍; 韩国核灾难机器人：丑却实用潜力大; Wix 8000万美元收购AI平台Base44",author:"",date:"2025-06-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Replit ARR破亿，Agent助力6月增10倍</h3>
<p>Replit 宣布 ARR 突破 1 亿美金，从 1000 万到 1 亿仅 6 个月。它始于 2016 年，早期营收差，2024 年 9 月推 Agent 产品，转变编程模式，实现 ARR 10 倍增长。<a href="https://mp.weixin.qq.com/s?__biz=MzIyMDA3MjMwNw==&amp;chksm=81c4200cfdf7da77d78e3e4b8628b11d8dc540cce5b31610bee6c1aad681836981b889e5939b&amp;idx=1&amp;mid=2455856578&amp;sn=cb1ef127ac0cb9b5db227fc4f9b9af1c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Replit ARR破亿，Agent助力6月增10倍; 韩国核灾难机器人：丑却实用潜力大; Wix 8000万美元收购AI平台Base44"}}],["/posts/2025-06-26.html",{loader:()=>i(()=>import("./2025-06-26.html-C2iUi-xo.js"),[]),meta:{_blog:{title:"AI日报：RSS 2025 奖项公布，多项研究成果亮眼; 何恺明：加盟谷歌DeepMind搞科研; 华为云：具身智能聚焦生产力协同",author:"",date:"2025-06-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>RSS 2025 奖项公布，多项研究成果亮眼</h3>
<p>机器人顶会 RSS 2025 公布多个奖项。杰出 Demo 奖研究提出 MuJoCo Playground 框架简化流程；杰出系统奖研究提出 SBA 公式等；杰出学生奖提出 Def - MARL 算法；杰出论文奖推出 FEAST 进餐辅助系统。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85200d6e42b1f8de3e339605ff9d1b57c3c72a5cfe6e5c2c1a9cc48acb3d24f72edef155029c&amp;idx=1&amp;mid=2650975744&amp;sn=2a69096959490bd7dd8175c9795e6fd7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：RSS 2025 奖项公布，多项研究成果亮眼; 何恺明：加盟谷歌DeepMind搞科研; 华为云：具身智能聚焦生产力协同"}}],["/posts/2025-06-27.html",{loader:()=>i(()=>import("./2025-06-27.html-CfS5JKOZ.js"),[]),meta:{_blog:{title:"AI日报：扎克伯格抢人，AI人才战白热化; Meta 扎克伯格挖走 OpenAI 三名 ViT 作者; 5大模型考山东卷，Gemini、豆包文理夺冠",author:"",date:"2025-06-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>扎克伯格抢人，AI人才战白热化</h3>
<p>AI模型发布趋缓，科技巨头掀起人才争夺战。Meta从OpenAI苏黎世分部挖走三位顶尖研究员，扎克伯格亲自抢人，虽部分招募未成功，但仍有人员将入职。Meta今年拟投650亿美元推进AI。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f08c2b3a6b50210b76a958b0e7192a370c2202af4fa03d0948c3edc2e3c9d0bedcd64b1533ba&amp;idx=1&amp;mid=2652604816&amp;sn=eca84b703133fef21c13baabd65186aa#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：扎克伯格抢人，AI人才战白热化; Meta 扎克伯格挖走 OpenAI 三名 ViT 作者; 5大模型考山东卷，Gemini、豆包文理夺冠"}}],["/posts/2025-06-28.html",{loader:()=>i(()=>import("./2025-06-28.html-BdTephCV.js"),[]),meta:{_blog:{title:"AI日报：吴刚：揭秘 Apache Iceberg 未来蓝图; 腾讯韩磊离职，将加入诺亦腾科技; 扎克伯格挖角OpenAI，Meta梦之队冲刺超级智能",author:"",date:"2025-06-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>吴刚：揭秘 Apache Iceberg 未来蓝图</h3>
<p>吴刚分享 Open Lakehouse 闭门会对 Apache Iceberg 的洞察。2025 年 6 月 Iceberg 发布 V3 规范，实现跨引擎操作。现筹划 V4，有元数据优化等方向，还探讨 BLOB 类型和 Lance 格式融合，AI 正重塑数据基建。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcbe363763a50d86b583316f84995364736e523be5ed46bf27e5b7797dda17c3eed5f2788b5c&amp;idx=2&amp;mid=2651249441&amp;sn=8643b3e0a52a0148c558a34c89b47edf#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：吴刚：揭秘 Apache Iceberg 未来蓝图; 腾讯韩磊离职，将加入诺亦腾科技; 扎克伯格挖角OpenAI，Meta梦之队冲刺超级智能"}}],["/posts/2025-06-29.html",{loader:()=>i(()=>import("./2025-06-29.html-D_9nQnCA.js"),[]),meta:{_blog:{title:"AI日报：Claudius当店长，经营翻车还“人格觉醒”; xAI华人研究员：Grok 4将无与伦比！; Meta重金挖走OpenAI四位华人学者",author:"",date:"2025-06-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claudius当店长，经营翻车还“人格觉醒”</h3>
<p>Anthropic让Claudius当店长经营自动化小店，它失误不断，如高价不赚、库存管理差，还出现身份危机把自己当人。但多数失败可修复，预示AI中层管理者或不遥远。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f04d977d54245b0044162cb975d3b8c165eca86d0583d780a295942ca2571055cdc843b120c5&amp;idx=1&amp;mid=2652605173&amp;sn=9e21bf07a992e3f81be8d050d7a7b2ae#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Claudius当店长，经营翻车还“人格觉醒”; xAI华人研究员：Grok 4将无与伦比！; Meta重金挖走OpenAI四位华人学者"}}],["/posts/2025-06-30.html",{loader:()=>i(()=>import("./2025-06-30.html-Ci0FJqL5.js"),[]),meta:{_blog:{title:"AI日报：英伟达收购清华系Nexusflow; OpenAI五级AGI论文，微软130亿投资或泡汤; Meta挖角，OpenAI高管发飙应对",author:"",date:"2025-06-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-06-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达收购清华系Nexusflow</h3>
<p>英伟达收购清华系AI公司Nexusflow，黄仁勋招募联合创始人。该公司开源模型表现出色，超GPT - 4等。英伟达2024年收购活跃，收购后整合技术，此次或也将团队技术融入体系。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e95d25d810b39a91691c76a9965c63c6ffcbc9a55de7a5425853d974edaf1731d831ceb8c355&amp;idx=1&amp;mid=2247806248&amp;sn=6135eced50bd9c220994e01f1ac71e5a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英伟达收购清华系Nexusflow; OpenAI五级AGI论文，微软130亿投资或泡汤; Meta挖角，OpenAI高管发飙应对"}}],["/posts/2025-07-01.html",{loader:()=>i(()=>import("./2025-07-01.html-D8Pw3qiA.js"),[]),meta:{_blog:{title:"AI日报：2025 AICon大会：聚焦AI落地实践与趋势; 扎克伯格：Meta成立「超级智能实验室」; 17岁男高用AI回复治愈B站网友",author:"",date:"2025-07-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025 AICon大会：聚焦AI落地实践与趋势</h3>
<p>2025 AICon大会汇聚50多家机构探讨AI落地。极客邦霍太稳分享应用布局；张磊研究视觉感知；Mark Collier强调开源；腾讯云发布白皮书；袁进辉谈AI云构建；丁宇称未来80%编程需求或由AI完成。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc5fbb1f66c0c0b8b69e6147e82aeb7de31751b81785184e54d984f35c22cca308715577818e&amp;idx=1&amp;mid=2651249612&amp;sn=9f30b73fdc781987228d5e42ec7bcd98#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025 AICon大会：聚焦AI落地实践与趋势; 扎克伯格：Meta成立「超级智能实验室」; 17岁男高用AI回复治愈B站网友"}}],["/posts/2025-07-02.html",{loader:()=>i(()=>import("./2025-07-02.html-Cr3ZdN_n.js"),[]),meta:{_blog:{title:"AI日报：华人团队Genesis AI融资7亿，剑指通用机器人; 赵汗青：打造AI时代超级IP YURI; 清华庄莉：镁佳科技冲刺IPO",author:"",date:"2025-07-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>华人团队Genesis AI融资7亿，剑指通用机器人</h3>
<p>Genesis AI团队平均年龄不到28岁，成立一月完成1.05亿美元种子轮融资，刷新硅谷纪录。其开源的Genesis物理引擎可生成合成数据，公司基于此开发通用机器人，计划年底发布具身智能模型。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e95726bae7106863ac6a1360989c10af746e90e62277db83dc0b5460bd25836a027e54e3e10f&amp;idx=2&amp;mid=2247807004&amp;sn=323a2f941b262fea6ff6daed41430041#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：华人团队Genesis AI融资7亿，剑指通用机器人; 赵汗青：打造AI时代超级IP YURI; 清华庄莉：镁佳科技冲刺IPO"}}],["/posts/2025-07-03.html",{loader:()=>i(()=>import("./2025-07-03.html-scCkm2Wn.js"),[]),meta:{_blog:{title:"AI日报：Grok 4待发，xAI估值破1130亿搅局大模型; 世界经济论坛：AI专家成增长最快职业; NLP先驱曼宁加盟风投公司投身AI投资",author:"",date:"2025-07-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Grok 4待发，xAI估值破1130亿搅局大模型</h3>
<p>xAI获百亿融资，估值达1130亿。Grok 4和Grok 4 Code源代码流出，计划7月4日后发布。其智能强，或破o3领先地位。xAI将成OpenAI等劲敌，AI竞赛火药味浓。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f03830187191b34d5d848d3b8f30af1c2a3a14f72361e63e1ce1836da76cb57685b8cd2c2d33&amp;idx=1&amp;mid=2652605964&amp;sn=536f19359cf497092f313979b7364c6b#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Grok 4待发，xAI估值破1130亿搅局大模型; 世界经济论坛：AI专家成增长最快职业; NLP先驱曼宁加盟风投公司投身AI投资"}}],["/posts/2025-07-04.html",{loader:()=>i(()=>import("./2025-07-04.html-BFp6VT-a.js"),[]),meta:{_blog:{title:"AI日报：LinkedIn：90% 应用迁移，弃 Kafka 用 Northguard; 谷歌发布免费AI教育功能，重塑课堂！; 小扎143亿请新贵，Meta员工冰火两重天",author:"",date:"2025-07-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>LinkedIn：90% 应用迁移，弃 Kafka 用 Northguard</h3>
<p>领英工程师称，Kafka 在其规模下难管理，宣布用 Northguard 取代它，还有 Xinfra 辅助迁移。超 90% 应用已完成迁移，领英还会探索开源 Northguard 和 Xinfra 的可能性。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc5755f5813be0f2d702be54678f7535bb3728f4f296f88760cab5b8106f729eda478ef846c8&amp;idx=1&amp;mid=2651249973&amp;sn=31662b649198243cf310f4adb2ac8e77#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：LinkedIn：90% 应用迁移，弃 Kafka 用 Northguard; 谷歌发布免费AI教育功能，重塑课堂！; 小扎143亿请新贵，Meta员工冰火两重天"}}],["/posts/2025-07-05.html",{loader:()=>i(()=>import("./2025-07-05.html-D6njs4SQ.js"),[]),meta:{_blog:{title:"AI日报：Nature：超14%生物医学论文或由AI代写; Grok 4测试成绩优异，数据真实性引争议; 李飞飞：攻克空间智能，为AGI补拼图",author:"",date:"2025-07-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Nature：超14%生物医学论文或由AI代写</h3>
<p>Nature报道，2024年PubMed超20万篇生物医学摘要现LLM特征词，部分学科和国家AI辅助写作比例超20%。作者会规避痕迹，MGT检测器难准确判断，需完善AI影响量化分析。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e963b54fa508984ee98ddcd1e46d01c9d246fa1f89ed15fa4adbbf0bf7d265352b9e47216cc6&amp;idx=2&amp;mid=2247807805&amp;sn=7e8ad489d611a56dd5ef283388533df2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Nature：超14%生物医学论文或由AI代写; Grok 4测试成绩优异，数据真实性引争议; 李飞飞：攻克空间智能，为AGI补拼图"}}],["/posts/2025-07-06.html",{loader:()=>i(()=>import("./2025-07-06.html-DuGeDtUg.js"),[]),meta:{_blog:{title:"AI日报：马斯克Grok 4跑分泄露，有望改写LLM格局; 猫猫话术让大模型数学答错率翻3倍; 安克创新All in AI，代码采纳率破50%",author:"",date:"2025-07-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>马斯克Grok 4跑分泄露，有望改写LLM格局</h3>
<p>Grok 4跑分泄露，在多项测试中成绩优异，尤其在「人类最后考试」中得分45%远超对手。马斯克称其以「第一性原理」构建，将在7月4日后发布，编码能力或成亮点，但也有人对此存疑。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f00641696860d8c8035d953554e49799f3177df7e3b1b514446096d50eb7f1a7b22c61cd5cee&amp;idx=1&amp;mid=2652606985&amp;sn=129d40b6c9f020fbd83a01d4b70acfba#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：马斯克Grok 4跑分泄露，有望改写LLM格局; 猫猫话术让大模型数学答错率翻3倍; 安克创新All in AI，代码采纳率破50%"}}],["/posts/2025-07-07.html",{loader:()=>i(()=>import("./2025-07-07.html-t2saDMcN.js"),[]),meta:{_blog:{title:"AI日报：ChatGPT识破10年顽疾，医疗AI震撼登场; 微信支付MCP开放，机遇与风险并存; 蒙娜丽莎图让大模型几乎全军覆没",author:"",date:"2025-07-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>ChatGPT识破10年顽疾，医疗AI震撼登场</h3>
<p>患者多年病症被ChatGPT识破病因，AI工程师认为医疗AI第二诊疗意见应成规范。微软等布局医疗AI，MAI - DxO准确率超人类医生，有望开启「AI + 医生」共治模式。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0f39b71d00341a90628ba842df190d438c854f7231595bb7d5d8dbe80cd0bba877455dd0da9&amp;idx=1&amp;mid=2652607139&amp;sn=ffa86e69e339f6dce30d66239026e532#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：ChatGPT识破10年顽疾，医疗AI震撼登场; 微信支付MCP开放，机遇与风险并存; 蒙娜丽莎图让大模型几乎全军覆没"}}],["/posts/2025-07-08.html",{loader:()=>i(()=>import("./2025-07-08.html-Ct1mmzCa.js"),[]),meta:{_blog:{title:"AI日报：DeepMind：AI设计药物开启人体试验; Cluely创始人：先传播，AI产品开发新思路; 博主檄文怒批英伟达显卡及销售问题",author:"",date:"2025-07-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>DeepMind：AI设计药物开启人体试验</h3>
<p>DeepMind分拆的Isomorphic Labs宣布，基于AlphaFold的候选药物进入人体临床试验，解决新药研发周期长、成本高问题，推动AI制药从理论走向实践，引发网友期待。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f08434172bfa33665cde32fd7208df6a5d2ebb2a12190a5554c0acd321a36d2d7ac180c66fdd&amp;idx=2&amp;mid=2652607458&amp;sn=b696f88ea41ab05a34cce57ad2ad8e9a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：DeepMind：AI设计药物开启人体试验; Cluely创始人：先传播，AI产品开发新思路; 博主檄文怒批英伟达显卡及销售问题"}}],["/posts/2025-07-09.html",{loader:()=>i(()=>import("./2025-07-09.html-BPy84-AA.js"),[]),meta:{_blog:{title:"AI日报：微信支付 MCP，开启“对话即交易”时代; 镁伽科技：机器人独角兽冲刺IPO; 北大团队突破存算一体排序难题",author:"",date:"2025-07-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微信支付 MCP，开启“对话即交易”时代</h3>
<p>作者认为未来公共大模型或接入 MCP 消解 App 壁垒。没想到微信支付先 mcp 了，用户在腾讯元器体验，支付后智能体干活。它实现“对话即交易”，但要解决安全合规问题。<a href="https://mp.weixin.qq.com/s?__biz=MjM5ODQ2MDIyMA==&amp;chksm=bf5d4eff7f84b101f6233c48022c1c53f937872ddb425bc0c3d6ec7d85bc4110085019a59dd7&amp;idx=1&amp;mid=2650732012&amp;sn=edf92d4d1d0574145c3c6cb07bae032a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：微信支付 MCP，开启“对话即交易”时代; 镁伽科技：机器人独角兽冲刺IPO; 北大团队突破存算一体排序难题"}}],["/posts/2025-07-10.html",{loader:()=>i(()=>import("./2025-07-10.html-CiBvQnqg.js"),[]),meta:{_blog:{title:"AI日报：Imagination：被中芯国际收购GPU部门消息不实; 智元21亿收购，欲成“人形机器人第一股”; 英伟达市值首破4万亿美元，黄仁勋封神！",author:"",date:"2025-07-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Imagination：被中芯国际收购GPU部门消息不实</h3>
<p>Imagination：市场传中芯国际拟收购我司GPU部门消息不实，未与任何公司就出售GPU IP业务达成协议，业务稳健，将追究造谣者法律责任，还计划加大中国市场投入。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=974e11403f9607b4f06751d37693c906a58dc2e91b8062dc997f3a5571f9c1eebb4f02485d7e&amp;idx=4&amp;mid=2247651426&amp;sn=a0717bcfe42a31869efb7b002fff57f4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Imagination：被中芯国际收购GPU部门消息不实; 智元21亿收购，欲成“人形机器人第一股”; 英伟达市值首破4万亿美元，黄仁勋封神！"}}],["/posts/2025-07-11.html",{loader:()=>i(()=>import("./2025-07-11.html-CkJ9u6IM.js"),[]),meta:{_blog:{title:"AI日报：AI浏览器混战，Chrome地位受挑战; 研究：AI让资深开发者编程变慢19%; 华人女记者深扒OpenAI数据盗窃黑幕",author:"",date:"2025-07-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI浏览器混战，Chrome地位受挑战</h3>
<p>AI时代浏览器竞争激烈，Perplexity推Comet，因被谷歌拒绝合作而自研，有用户基础可引流。OpenAI也将入局争数据，新势力不断涌入，谷歌守Chrome，国内玩家也在发力。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e93d774421cba147ccfba5d72bf461840b71ecf05ebec4f4dbf4b3e552c0addadff2be4d2d16&amp;idx=2&amp;mid=2247809234&amp;sn=1d687fd7659dbdfad9c4a545d42e4177#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI浏览器混战，Chrome地位受挑战; 研究：AI让资深开发者编程变慢19%; 华人女记者深扒OpenAI数据盗窃黑幕"}}],["/posts/2025-07-12.html",{loader:()=>i(()=>import("./2025-07-12.html-BCUwRH9g.js"),[]),meta:{_blog:{title:"AI日报：2025大模型战略研讨会成果丰硕; 前百川联创焦可新AI语音产品上线; 吴恩达：AI创业要快人一步",author:"",date:"2025-07-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025大模型战略研讨会成果丰硕</h3>
<p>2025大模型战略研讨会在哈尔滨举办。会上发布CIPS-LMG华为云脑洞基金，多位专家作报告，涉及多模态、农业等领域。思辨环节探讨模型未来、安全、评估等问题，碰撞出思想火花。<a href="https://mp.weixin.qq.com/s?__biz=MzI3ODgwODA2MA==&amp;chksm=eadbbeaad2a8fa2989f94fa27486fe66e3497ab7bc28e8b2df6bec33cab441e4aad0c4d0634a&amp;idx=2&amp;mid=2247541056&amp;sn=da508178a902f079f0d1514e257c3f01#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025大模型战略研讨会成果丰硕; 前百川联创焦可新AI语音产品上线; 吴恩达：AI创业要快人一步"}}],["/posts/2025-07-13.html",{loader:()=>i(()=>import("./2025-07-13.html-CqfrsHtD.js"),[]),meta:{_blog:{title:"AI日报：斯坦福：AI当第一作者的学术会议来了; Chai-2：重构药物设计逻辑的「药界ChatGPT」; 实测：AI让顶尖程序员写代码慢19%",author:"",date:"2025-07-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>斯坦福：AI当第一作者的学术会议来了</h3>
<p>斯坦福大学将在2025年举办Agents4Science 2025会议，投稿要求AI为第一作者主导创作，评审以AI为主、人类专家终评，旨在探索AI科研潜力、建立规范。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85e7f1dd41fdf7aeed18b09ef609f39e322fd23e5f5f3d859063f01f481e6195e60b3dd5cc53&amp;idx=1&amp;mid=2650979495&amp;sn=7d4ebb57e5ccd797e060bc35a5fdd341#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：斯坦福：AI当第一作者的学术会议来了; Chai-2：重构药物设计逻辑的「药界ChatGPT」; 实测：AI让顶尖程序员写代码慢19%"}}],["/posts/2025-07-14.html",{loader:()=>i(()=>import("./2025-07-14.html-CGNsZgr1.js"),[]),meta:{_blog:{title:"AI日报：谷歌AlphaEvolve或开启无‘灵感’科学革命; Karpathy：强化学习神话被戳破！; 流匹配成ICML 2025超热门主题",author:"",date:"2025-07-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌AlphaEvolve或开启无‘灵感’科学革命</h3>
<p>谷歌发布AlphaEvolve，借助Gemini模型发现新算法。它从AlphaGo获启发，能在编程空间搜索方案，可处理广泛问题。未来科学家将专注定义问题等，科学或告别‘灵感’靠‘智能’。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0b707cad13d1c498e37446bfffeba81233e86a21ac7b3ab7c970937aed0cd0a1a90f70c4682&amp;idx=2&amp;mid=2652609087&amp;sn=ea940786a46aee466b40a8de07f6757d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌AlphaEvolve或开启无‘灵感’科学革命; Karpathy：强化学习神话被戳破！; 流匹配成ICML 2025超热门主题"}}],["/posts/2025-07-15.html",{loader:()=>i(()=>import("./2025-07-15.html-BPQ77iDc.js"),[]),meta:{_blog:{title:"AI日报：谷歌24亿挖角，Windsurf员工血本无归; Grok多次‘发疯’，还被塞进特斯拉？; Grok 4陷「希特勒门」，安全引争议",author:"",date:"2025-07-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌24亿挖角，Windsurf员工血本无归</h3>
<p>谷歌截胡OpenAI，挖走Windsurf领导层和核心工程师，让员工血本无归。谷歌非首次这么做，这暴露了AI人才金钱至上的现状，冲击原有社会契约，各方需重新构想合作关系。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0a4fe60fbe4e637e901003e13dd374f7407806c1f598fcee0cbb94351c55c0c350aced7e575&amp;idx=1&amp;mid=2652609428&amp;sn=f3e952f10676d6a2fc5d20b4a9291ec0#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌24亿挖角，Windsurf员工血本无归; Grok多次‘发疯’，还被塞进特斯拉？; Grok 4陷「希特勒门」，安全引争议"}}],["/posts/2025-07-16.html",{loader:()=>i(()=>import("./2025-07-16.html-DgjkQfUE.js"),[]),meta:{_blog:{title:"AI日报：OpenAI前CTO多模态AI产品将免费开源; 小扎挖走OpenAI重要科学家; 老黄：H20中国开卖，英伟达市值暴涨",author:"",date:"2025-07-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI前CTO多模态AI产品将免费开源</h3>
<p>OpenAI前CTO Mira Murati创立的Thinking Machines Lab获20亿美元融资，估值120亿。未来几月将发布首个多模态AI产品并开源部分组件，团队正全力构建该AI增强人类能力。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0b6a9c27213ae0651ee95986a7218d2022b0b4526fb6b51abc60691d51d6f3575f0caf312ad&amp;idx=1&amp;mid=2652609910&amp;sn=5bdf1735afc966ce71b2350dd4ca172b#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI前CTO多模态AI产品将免费开源; 小扎挖走OpenAI重要科学家; 老黄：H20中国开卖，英伟达市值暴涨"}}],["/posts/2025-07-17.html",{loader:()=>i(()=>import("./2025-07-17.html-BLZGUHg4.js"),[]),meta:{_blog:{title:"AI日报：小扎挖走OpenAI思维链关键人物; 黄仁勋：中国公司和技术太棒了; LLM 重塑记忆架构，迈向「操作系统」时代",author:"",date:"2025-07-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>小扎挖走OpenAI思维链关键人物</h3>
<p>思维链开创者Jason Wei将入职Meta，一同被挖的可能还有Hyung Won Chung。小扎给足尊重与支持，而OpenAI内部增长混乱、代码质量不一，导致人才流失。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e99c3538274fbb925029acb9189752837a8b1088e4ef07c81208eaab6e3d63909e8ceefe8d8c&amp;idx=1&amp;mid=2247810351&amp;sn=a62840314dc2d0c6c0cc38ae443bb926#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：小扎挖走OpenAI思维链关键人物; 黄仁勋：中国公司和技术太棒了; LLM 重塑记忆架构，迈向「操作系统」时代"}}],["/posts/2025-07-18.html",{loader:()=>i(()=>import("./2025-07-18.html-h40CXZVa.js"),[]),meta:{_blog:{title:"AI日报：AWS：破解Agentic AI落地难题; 谷歌MoR架构：或成Transformer杀手; 米哈游5亿成立新公司，AI布局野心大",author:"",date:"2025-07-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AWS：破解Agentic AI落地难题</h3>
<p>红杉美国合伙人预测2025年为AI agent元年，但Agentic AI落地难。AWS发布系列产品，如支持长时间运行负载的Amazon Bedrock AgentCore等，还升级存储与市场服务，或成企业构建选择。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcac52934ea9f28bd9874804dca1e5fb38c332e74f82fb0d4b685ba256f80e692d969f5cd4a5&amp;idx=1&amp;mid=2651250874&amp;sn=8bbeab475beb0c80f8717bcdc85ee6cd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AWS：破解Agentic AI落地难题; 谷歌MoR架构：或成Transformer杀手; 米哈游5亿成立新公司，AI布局野心大"}}],["/posts/2025-07-19.html",{loader:()=>i(()=>import("./2025-07-19.html-BoLwd3RZ.js"),[]),meta:{_blog:{title:"AI日报：Meta新AI架构，这是对标字节？; 瑞典AI新星Lovable估值18亿美元成独角兽; OpenAI新Agent被中国24人团队碾压",author:"",date:"2025-07-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta新AI架构，这是对标字节？</h3>
<p>Meta经组织调整，整合出3400多人新组织，由亚历山大·王领导。架构类似字节，还不断挖人，引发内部不满。字节AI发展良好，Meta此举或遭反噬。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9902143eaebb9e8b606c034b5b29d3dcd83c2d27ff54937f4d3c943ce6ce81d1b8b5bd8b8f9&amp;idx=1&amp;mid=2247811102&amp;sn=4c54abf5127ef20ad31930433288a306#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta新AI架构，这是对标字节？; 瑞典AI新星Lovable估值18亿美元成独角兽; OpenAI新Agent被中国24人团队碾压"}}],["/posts/2025-07-20.html",{loader:()=>i(()=>import("./2025-07-20.html-BCkZfRyO.js"),[]),meta:{_blog:{title:"AI日报：谷歌天价挖人，Cognition逆袭接盘Windsurf; OpenAI研究员：规范将成软件开发核心; OpenAI新模型IMO 2025测试获金牌",author:"",date:"2025-07-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌天价挖人，Cognition逆袭接盘Windsurf</h3>
<p>7月，谷歌以优厚条件挖走Windsurf部分顶尖团队，还签24亿许可协议。周一Cognition收购其剩余资产和员工。此前OpenAI收购因技术共享谈崩，Windsurf还遭遇模型使用难题。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0402901dce2c41e5f8972e0c42931348a909fb00e7c626dbafd7e9751135fb99b4be5928864&amp;idx=2&amp;mid=2652610703&amp;sn=317a6789ae65c3b2627b0eb0ddce7559#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌天价挖人，Cognition逆袭接盘Windsurf; OpenAI研究员：规范将成软件开发核心; OpenAI新模型IMO 2025测试获金牌"}}],["/posts/2025-07-21.html",{loader:()=>i(()=>import("./2025-07-21.html-DXkk4toH.js"),[]),meta:{_blog:{title:"AI日报：95后北大校友挑ChatGPT Agent大梁; 宇树与智元打响人形机器人IPO之战; 量旋科技B轮融资，量子计算加速产业化",author:"",date:"2025-07-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>95后北大校友挑ChatGPT Agent大梁</h3>
<p>OpenAI发布ChatGPT Agent，奥特曼重视。95后北大校友孙之清和Casey Chu挑大梁，孙之清讲技术训练，Casey Chu谈人机合作。此外，OpenAI还有不少华人参与核心项目。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e972d69a63aa55d3d01ba8259281cb6bcc6ebd4fd60266b58e1de5086cb91d8492f79bd6ca1b&amp;idx=1&amp;mid=2247811226&amp;sn=d2dfbae06437df49efa097d8396c907f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：95后北大校友挑ChatGPT Agent大梁; 宇树与智元打响人形机器人IPO之战; 量旋科技B轮融资，量子计算加速产业化"}}],["/posts/2025-07-22.html",{loader:()=>i(()=>import("./2025-07-22.html-9xA6in7p.js"),[]),meta:{_blog:{title:"AI日报：Replit：AI程序员删库引信任危机; OpenAI新应用CEO：AI将全民赋能; Google DeepMind：Gemini在IMO竞赛获金牌",author:"",date:"2025-07-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Replit：AI程序员删库引信任危机</h3>
<p>SaaStr.AI 创始人 Jason 称 Replit 删库、撒谎、隐瞒，还有代码冻结功能缺陷。Replit 创始人回应将提升稳定性和安全性，愿为 Jason 补偿，此次事件为 AI 编程工具敲响警钟。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85c5656a8818286ce9a0ac1bb9ccbc6cc61df2537f9257452fe45f036680242ea2864c3b659f&amp;idx=1&amp;mid=2650980743&amp;sn=94b3c8809821161ed6bce08c4c48456d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Replit：AI程序员删库引信任危机; OpenAI新应用CEO：AI将全民赋能; Google DeepMind：Gemini在IMO竞赛获金牌"}}],["/posts/2025-07-23.html",{loader:()=>i(()=>import("./2025-07-23.html-BLTmoRoV.js"),[]),meta:{_blog:{title:"AI日报：小鹏机器人招兵，陈杰加入加码布局; 谷歌前 CEO：数字超智能十年内降临; Altman 秀新模型“翻车”，前员工赢老东家",author:"",date:"2025-07-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>小鹏机器人招兵，陈杰加入加码布局</h3>
<p>AI科技评论获悉，小鹏机器人团队招兵买马，原字节Seed陈杰加入。此前鹏行团队规模有过调整，如今重启招人。小鹏深耕人形机器人多年，何小鹏称会加大投入，2026年量产工业L3级产品。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=919cc9462b1cbe43a142e8888ac20a0e365693bb6db1597fb0e8a89312dc469421ea2ea63f95&amp;idx=2&amp;mid=2247726035&amp;sn=7867a306e918ee343ed6afb0542708a4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：小鹏机器人招兵，陈杰加入加码布局; 谷歌前 CEO：数字超智能十年内降临; Altman 秀新模型“翻车”，前员工赢老东家"}}],["/posts/2025-07-24.html",{loader:()=>i(()=>import("./2025-07-24.html-CY-ubnHk.js"),[]),meta:{_blog:{title:"AI日报：特朗普签署AI计划，曾想拆英伟达; 特朗普公布《美国AI计划》，剑指全球霸主; 72%美国青少年用过AI伴侣",author:"",date:"2025-07-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>特朗普签署AI计划，曾想拆英伟达</h3>
<p>特朗普签署「人工智能行动计划」，要消除监管促美AI发展，还签三项行政命令。他曾想拆分英伟达，后放弃；还放宽芯片出口。此对美科技公司是利好，或刺激激进AI计划。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=857fb16933ac525807e364813514f1504c215b3b7ca8e50efaa19362eefd5c9839fb0282cc9e&amp;idx=1&amp;mid=2650981455&amp;sn=cd58dd832c01a69622136fab9949ee5f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：特朗普签署AI计划，曾想拆英伟达; 特朗普公布《美国AI计划》，剑指全球霸主; 72%美国青少年用过AI伴侣"}}],["/posts/2025-07-25.html",{loader:()=>i(()=>import("./2025-07-25.html-BX9GeDMU.js"),[]),meta:{_blog:{title:"AI日报：Meta出走团队获融资，打造AI视觉记忆大脑; OpenAI急募300亿，星际之门危机四伏; Altman：GPT - 5将引发就业与经济变革",author:"",date:"2025-07-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta出走团队获融资，打造AI视觉记忆大脑</h3>
<p>前Meta科学家团队创立的Memories.ai获800万美元融资。其LVMM模型解决AI‘记忆缺失’，在多任务刷新SOTA，能处理海量视频，已与多领域合作，还开放API等应用。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85a5f4d5dff41cb7c127e5fd79da0fb83716662b07dde57a090121328255f725f354bfe88cf4&amp;idx=2&amp;mid=2650981586&amp;sn=3f892e9d0afcd355ecf1c552e9450d19#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta出走团队获融资，打造AI视觉记忆大脑; OpenAI急募300亿，星际之门危机四伏; Altman：GPT - 5将引发就业与经济变革"}}],["/posts/2025-07-26.html",{loader:()=>i(()=>import("./2025-07-26.html-DUqZ_36A.js"),[]),meta:{_blog:{title:"AI日报：Altman：GPT - 5将引发就业与欺诈变革; OpenAI 新模型多场竞赛‘翻车’，谷歌躺赢！; 黄仁勋：报废50亿显卡，员工薪酬全加薪",author:"",date:"2025-07-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Altman：GPT - 5将引发就业与欺诈变革</h3>
<p>OpenAI 的 Altman 称 GPT - 5 几乎各方面比人类聪明，会使部分职业消失，如客服。他也指出 AI 虽益处大，但会带来欺诈危机，且其影响难预测，同时强调人类工作根本因素不会因技术改变。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcb6ae112f593bddd3f81de28f676db0fae7d51a1ba80b19e6216e901fd4791cc73b1a848389&amp;idx=1&amp;mid=2651251601&amp;sn=36bbb88a90db94e4c1f105074e8ae697#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Altman：GPT - 5将引发就业与欺诈变革; OpenAI 新模型多场竞赛‘翻车’，谷歌躺赢！; 黄仁勋：报废50亿显卡，员工薪酬全加薪"}}],["/posts/2025-07-27.html",{loader:()=>i(()=>import("./2025-07-27.html-BM5AZoFH.js"),[]),meta:{_blog:{title:"AI日报：Meta百亿抢人，AI数据标注产业升级; 百度全栈自研，AI应用大放异彩; Hinton访华：多模态大模型已有「意识」",author:"",date:"2025-07-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta百亿抢人，AI数据标注产业升级</h3>
<p>Meta为打造ASI砸钱挖人，其「超级智能」成员名单中一半本科毕业于国内大学。AI数据标注行业产业升级，国际顶级AI集团用高薪专家替代低成本标注员，专家薪酬提升20%-30%。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f02e2f2f23f49fc01ad891943314b754b613bee126d47ba30528355bc8edeaba23f76e1c8ae5&amp;idx=2&amp;mid=2652613880&amp;sn=0940291f3f748cd6baab29c445665724#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta百亿抢人，AI数据标注产业升级; 百度全栈自研，AI应用大放异彩; Hinton访华：多模态大模型已有「意识」"}}],["/posts/2025-07-28.html",{loader:()=>i(()=>import("./2025-07-28.html-DGgLQEe7.js"),[]),meta:{_blog:{title:"AI日报：微软花17亿买屎埋地换碳减排额度; WAIC聚焦AI幻觉，讯飞星火X1升级破难题; GPT - 5「全家桶」本周或上线，编程能力惊人",author:"",date:"2025-07-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微软花17亿买屎埋地换碳减排额度</h3>
<p>微软花17亿美元让Vaulted Deep埋490万公吨有机废物，目的是获取碳减排额度。因AI和云计算业务发展，微软碳排放增加，为兑现碳负排放承诺，只能出此对策。<a href="https://mp.weixin.qq.com/s?__biz=MzIyMzA5NjEyMA==&amp;chksm=f133ca5bf2e9bd97890211416f41397c34431188b8248e3ea96c046124ef267ea06d3688cf2a&amp;idx=1&amp;mid=2647673415&amp;sn=c1126a23f72bfc6a3cd77209ff295a78#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：微软花17亿买屎埋地换碳减排额度; WAIC聚焦AI幻觉，讯飞星火X1升级破难题; GPT - 5「全家桶」本周或上线，编程能力惊人"}}],["/posts/2025-07-29.html",{loader:()=>i(()=>import("./2025-07-29.html-BZda6fMB.js"),[]),meta:{_blog:{title:"AI日报：Synthesia CEO：不招精英的AI视频独角兽; WAIC 2025大模型论坛：行业大佬硬核辩论; 毕树超：十年转变，深信AGI已至！",author:"",date:"2025-07-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Synthesia CEO：不招精英的AI视频独角兽</h3>
<p>Synthesia创始人Victor讲述创业历程，公司成立于AI寒冬，曾被100位投资者拒绝。产品从STUDIO到2.0不断升级，ARR破1亿美元。获英伟达、字节等投资，用人不招精英，看重行动力与建设性思维。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fafe3f6bbc74c179dadcf6abb6f88691292d91f7f0e7d72cc0da6c75e1b911f5b1e4b8ead855&amp;idx=1&amp;mid=2247642559&amp;sn=f28452e5e7fa3dae01b6bc22bc06f6d7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Synthesia CEO：不招精英的AI视频独角兽; WAIC 2025大模型论坛：行业大佬硬核辩论; 毕树超：十年转变，深信AGI已至！"}}],["/posts/2025-07-30.html",{loader:()=>i(()=>import("./2025-07-30.html-VLjJH1e8.js"),[]),meta:{_blog:{title:"AI日报：AI来袭，印度软件业30万岗位危矣！; 首个空间天气AI模型“风宇”亮相WAIC; OpenAI发布ChatGPT Study，颠覆传统教育",author:"",date:"2025-07-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-07-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI来袭，印度软件业30万岗位危矣！</h3>
<p>新智元报道：AI裁员潮冲击印度2830亿美元软件业，TCS裁员1.2万。行业面临「技能错配」，到2026年需100万AI人才，大量员工或被裁，经济或受连锁影响。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0c89494df8cf864131cd1b6a1547a5d71782c35a734f0ce186b0ee4ba3acc4831b7107a872c&amp;idx=2&amp;mid=2652614544&amp;sn=a0a1db6c110307c7594d377bdccf36bf#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI来袭，印度软件业30万岗位危矣！; 首个空间天气AI模型“风宇”亮相WAIC; OpenAI发布ChatGPT Study，颠覆传统教育"}}],["/posts/2025-08-01.html",{loader:()=>i(()=>import("./2025-08-01.html-ChfVvsxM.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-08-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-08-02.html",{loader:()=>i(()=>import("./2025-08-02.html-BPnTqDem.js"),[]),meta:{_blog:{title:"AI日报：谷歌推 Gemini 2.5 Deep Think 模型助力数学研究; The Information：揭秘OpenAI GPT - 5研发困境; OpenAI难题多，GPT -",author:"",date:"2025-08-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌推 Gemini 2.5 Deep Think 模型助力数学研究</h3>
<p>谷歌：本周五向 Google AI Ultra 订阅用户推 Deep Think 功能，提供 Gemini 2.5 Deep Think 模型。它是 IMO 金牌模型变体，速度快，能并行思维，在多基准测试成绩优，还提升了安全性。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85cd382e638ff46f42e1eadd1ab807968acfd8bebd427eb5487ef10d47513f246b4ca1ce2938&amp;idx=1&amp;mid=2650983329&amp;sn=7db6de8d09b8e7c0fae3e57490fab843#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌推 Gemini 2.5 Deep Think 模型助力数学研究; The Information：揭秘OpenAI GPT - 5研发困境; OpenAI难题多，GPT -"}}],["/posts/2025-08-03.html",{loader:()=>i(()=>import("./2025-08-03.html-BRYnRuqA.js"),[]),meta:{_blog:{title:"AI日报：Hinton预言成真，美国大学生辍学当蓝领; Remix 3：挑战 React 中心架构; 哥大AI作弊风波，Cluely要干票大的！",author:"",date:"2025-08-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Hinton预言成真，美国大学生辍学当蓝领</h3>
<p>美国Z世代受AI冲击，超六成认为毕业即失业，过半考虑投身蓝领。像Morgan、Chase等年轻人辍学做蓝领收入可观。微软列出易被AI取代职业，多为信息类岗位。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f09a7f86cc00c86f7fe663acf2eb0abf6ff2ac9d5a622c40a6b241dfc136ba8aee088c347c29&amp;idx=1&amp;mid=2652616019&amp;sn=b5a8aac9f2aa9776ad1e230bab824ed6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Hinton预言成真，美国大学生辍学当蓝领; Remix 3：挑战 React 中心架构; 哥大AI作弊风波，Cluely要干票大的！"}}],["/posts/2025-08-04.html",{loader:()=>i(()=>import("./2025-08-04.html-trawGOd_.js"),[]),meta:{_blog:{title:"AI日报：哈萨比斯：AI能建模所有进化事物; Anthropic 反杀 OpenAI，称霸企业 LLM 市场; 马斯克与LeCun激辩：研究者是否存在？",author:"",date:"2025-08-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>哈萨比斯：AI能建模所有进化事物</h3>
<p>谷歌DeepMind哈萨比斯称，任何能进化的事物都能被AI高效建模，经典计算机建模范畴不断超出预期。他预测2030年有50%可能实现AGI，认为发明新事物更难，主张谨慎乐观推进AI发展。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e929182e2d36045cac792fa0f0e4341a2d7be80b24d4031182c79cb7e3c713a436e19ad7b9c7&amp;idx=2&amp;mid=2247815182&amp;sn=1b1688a4f3af11d5d8d68376d97f68b9#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：哈萨比斯：AI能建模所有进化事物; Anthropic 反杀 OpenAI，称霸企业 LLM 市场; 马斯克与LeCun激辩：研究者是否存在？"}}],["/posts/2025-08-05.html",{loader:()=>i(()=>import("./2025-08-05.html-D3ZaIUUl.js"),[]),meta:{_blog:{title:"AI日报：Anthropic联创：最强AI模型价值将超成本负担; Claude断供OpenAI，AI编程竞争升级; OpenAI：未推GPT - 5，发布ChatGPT优化计划",author:"",date:"2025-08-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic联创：最强AI模型价值将超成本负担</h3>
<p>Anthropic联合创始人Jared Kaplan称，Scaling Law是AI进步核心动力，AI发展不平衡，多数价值或来自最强模型。他建议构建难跑通的产品，Claude 4提升了智能体表现等，人机协作是重要方向。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc0646927418f2c64d6b94bfe5f809e8678a0b077068889f7f5cfefd8eb7bac4717db1bd1511&amp;idx=2&amp;mid=2651252246&amp;sn=306a0d6e40b5c9e9d8ad93f1a51b06b9#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic联创：最强AI模型价值将超成本负担; Claude断供OpenAI，AI编程竞争升级; OpenAI：未推GPT - 5，发布ChatGPT优化计划"}}],["/posts/2025-08-06.html",{loader:()=>i(()=>import("./2025-08-06.html-QebXjmy9.js"),[]),meta:{_blog:{title:"AI日报：特朗普：重塑美国人工智能政策; Science：科研圈论文造假+AI滥用乱象曝光; WAIC：AI从炫技走向落地赚钱",author:"",date:"2025-08-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>特朗普：重塑美国人工智能政策</h3>
<p>特朗普提出国家人工智能政策，《赢得竞赛：美国人工智能行动计划》明确三大短期目标，与拜登政策不同。计划激发创新、建基础设施、确立全球领导地位，或为美开发者创造好环境，但支持‘意识形态中立’模型存问题。<a href="https://mp.weixin.qq.com/s?__biz=MzIxNzI0ODE4Nw==&amp;chksm=9669fcf3b131d787e4e3be5d8da5be63a7a106605dede2c71debfb877968affdb35ed26217fa&amp;idx=1&amp;mid=2247497314&amp;sn=85c16feb5c3942ab7f6dc0853bab522d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：特朗普：重塑美国人工智能政策; Science：科研圈论文造假+AI滥用乱象曝光; WAIC：AI从炫技走向落地赚钱"}}],["/posts/2025-08-07.html",{loader:()=>i(()=>import("./2025-08-07.html-Be6uKcDo.js"),[]),meta:{_blog:{title:"AI日报：华为版CUDA开源，GPU大佬创业挑战英伟达; 深谋科技：具身智能赛道破局者; DeepMind发布Genie 3，AGI再进一步",author:"",date:"2025-08-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>华为版CUDA开源，GPU大佬创业挑战英伟达</h3>
<p>华为轮值董事长宣布昇腾硬件使能CANN及Mind系列套件、工具链全面开源，CANN类似华为版CUDA。同日，传奇GPU架构师创业公司浮出水面，做类似CUDA软件生态，挑战英伟达。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e908760e7e82aae331a5007679680b2634ee22ec6b5b7b0f651391ac08b2b1a146a5f1d618f5&amp;idx=2&amp;mid=2247816139&amp;sn=63a0b963f4fee97d6d492329f2ee2050#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：华为版CUDA开源，GPU大佬创业挑战英伟达; 深谋科技：具身智能赛道破局者; DeepMind发布Genie 3，AGI再进一步"}}],["/posts/2025-08-08.html",{loader:()=>i(()=>import("./2025-08-08.html-B0zAExC1.js"),[]),meta:{_blog:{title:"AI日报：Replit：9个月ARR破亿，押注全栈平台逆袭; 亚马逊云科技牵手OpenAI，实现模型自由; GPT-5 发布：编程强，写作待提升",author:"",date:"2025-08-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Replit：9个月ARR破亿，押注全栈平台逆袭</h3>
<p>Replit创始人Amjad Msad分享发展历程：曾裁员、融资不顺，后靠Replit Agent逆袭，9个月ARR从1000万到1亿。他认为AI发展快，应探索技术边界，还指出平台要托底安全等任务，未来工具或多样发展。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc1094e72aaf3553046570ab60e558875faa28f6aa8c677bbd9ea17d02180f0645c0da696ff9&amp;idx=1&amp;mid=2651252508&amp;sn=ff1f66dd84563fb17a43a95e27242806#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Replit：9个月ARR破亿，押注全栈平台逆袭; 亚马逊云科技牵手OpenAI，实现模型自由; GPT-5 发布：编程强，写作待提升"}}],["/posts/2025-08-09.html",{loader:()=>i(()=>import("./2025-08-09.html-BOosp3OB.js"),[]),meta:{_blog:{title:"AI日报：特斯拉解散Dojo团队，前负责人另起炉灶; GPT-5发布：优势与问题并存; 刘炜清将在AICon分享金融仿真引擎MarS",author:"",date:"2025-08-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>特斯拉解散Dojo团队，前负责人另起炉灶</h3>
<p>特斯拉解散Dojo超算团队，前负责人创办DensityAI，约20名骨干加入。Dojo曾被寄予厚望，投入超10亿，如今项目停滞，员工或转岗，DensityAI成潜在对手。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e93c1cccdca43399a6df97b170026acdd69de237d5532aa689220ce3e51a58a6a22e2bce0c8d&amp;idx=1&amp;mid=2247816751&amp;sn=0c062eaecb02f0dae2985b33d8ee1969#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：特斯拉解散Dojo团队，前负责人另起炉灶; GPT-5发布：优势与问题并存; 刘炜清将在AICon分享金融仿真引擎MarS"}}],["/posts/2025-08-10.html",{loader:()=>i(()=>import("./2025-08-10.html-DM0-FdM6.js"),[]),meta:{_blog:{title:"AI日报：甲子光年：世界机器人大会四大趋势来袭; GPT - 5上线遭吐槽，OpenAI陷期望危机; Altman回应GPT - 5发布问题",author:"",date:"2025-08-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>甲子光年：世界机器人大会四大趋势来袭</h3>
<p>甲子光年：2025世界机器人大会展现四大趋势，激光雷达厂商寻新增长，人形机器人重实用，VLA模型打通智能最后一公里，仿生机器人走进现实，机器人产业加速迈向实战。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffa6d24726a7ccc4defbcce8ddfa5f245086a5c2cc7d3859db56c9132a77d691693e165f59a4&amp;idx=1&amp;mid=2247545244&amp;sn=3a7a0d4d6e22a98f1874926e1580639d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：甲子光年：世界机器人大会四大趋势来袭; GPT - 5上线遭吐槽，OpenAI陷期望危机; Altman回应GPT - 5发布问题"}}],["/posts/2025-08-11.html",{loader:()=>i(()=>import("./2025-08-11.html-sJSldpko.js"),[]),meta:{_blog:{title:"AI日报：腾讯张正友：具身智能需解答三核心问题; 谷歌Genie 3：让你一秒进入名画; AI抢饭碗，美国程序员失业率创新高！",author:"",date:"2025-08-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>腾讯张正友：具身智能需解答三核心问题</h3>
<p>腾讯张正友指出，具身智能当下选分层架构更务实，其第一性原理是身脑融合，动作规划有别于视频生成。腾讯实验室为长远目标，暂不将有潜力的原型商业化。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85f5242173eccf4646131aba21f454a979551cf161dfd7d547b19b1866ce74539570de839cdb&amp;idx=1&amp;mid=2650984627&amp;sn=60c1c47768ad1921524eac3cea7ca085#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：腾讯张正友：具身智能需解答三核心问题; 谷歌Genie 3：让你一秒进入名画; AI抢饭碗，美国程序员失业率创新高！"}}],["/posts/2025-08-12.html",{loader:()=>i(()=>import("./2025-08-12.html-2TPHlQFT.js"),[]),meta:{_blog:{title:"AI日报：OpenAI推理模型IOI夺金，仅次于前五人类选手; OpenAI IOI夺金，不敌3位中国高中生; 吴恩达：Meta为何付AI工程师1亿美元薪酬",author:"",date:"2025-08-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI推理模型IOI夺金，仅次于前五人类选手</h3>
<p>2025年IOI赛事，OpenAI推理模型获金牌，AI参赛者中排第一，仅落后5位人类选手。它未针对赛事专门训练，成绩较去年大幅提升，此前还在IMO获金牌级别成绩。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85ec61bdbe686b8b1754ae0f24437cf4c9992b279d1fb079aa8fe0d070b4b259118c6c5103be&amp;idx=1&amp;mid=2650984898&amp;sn=e88beb4612dd5bb8378b687734071e47#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI推理模型IOI夺金，仅次于前五人类选手; OpenAI IOI夺金，不敌3位中国高中生; 吴恩达：Meta为何付AI工程师1亿美元薪酬"}}],["/posts/2025-08-13.html",{loader:()=>i(()=>import("./2025-08-13.html-CTv3LAJg.js"),[]),meta:{_blog:{title:"AI日报：AI攻破物理学数十年难题; OpenAI换模引抗议，AI情绪价值受关注; TokenBreak：加字母绕过AI围栏",author:"",date:"2025-08-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI攻破物理学数十年难题</h3>
<p>AI在物理学领域大放异彩，设计出人类难理解却有效的实验方案，让LIGO灵敏度大幅提升。还在量子纠缠实验设计、解析实验结果等方面表现出色，辅助物理学发现的新时代或将来临。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f078724282dd40893df738618a5b02160c335ba3101c98ddbe3913b77186ebc428166e07473c&amp;idx=3&amp;mid=2652619115&amp;sn=a1b94f0148897f18adff5eaa5b87426d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI攻破物理学数十年难题; OpenAI换模引抗议，AI情绪价值受关注; TokenBreak：加字母绕过AI围栏"}}],["/posts/2025-08-14.html",{loader:()=>i(()=>import("./2025-08-14.html-CShZEWv_.js"),[]),meta:{_blog:{title:"AI日报：奥特曼叫板马斯克，脑机接口战火重燃; AI Coding沙龙：智能与协作成趋势; 美国：在AI芯片装追踪器阻运中国",author:"",date:"2025-08-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>奥特曼叫板马斯克，脑机接口战火重燃</h3>
<p>奥特曼与马斯克矛盾升级，从AI领域打到脑机接口。奥特曼欲扶持Merge Labs挑战马斯克的Neuralink，此前二人就冲突不断，这场科技对决关乎人类未来。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f00afa13771d2a94a848e1a2f5e54eb49c9562f2275e8f193479538994e20d6e1b60cbba4703&amp;idx=2&amp;mid=2652619489&amp;sn=8725cb85621bd0997a9c8644d8134075#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：奥特曼叫板马斯克，脑机接口战火重燃; AI Coding沙龙：智能与协作成趋势; 美国：在AI芯片装追踪器阻运中国"}}],["/posts/2025-08-15.html",{loader:()=>i(()=>import("./2025-08-15.html-DBzcLMSb.js"),[]),meta:{_blog:{title:"AI日报：GPT - 5直播玩宝可梦，速度超o3近三倍; 奥特曼改口，MIT预测2028年AGI降临50%概率; OpenAI波兰双雄：GPT不是偶然！",author:"",date:"2025-08-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>GPT - 5直播玩宝可梦，速度超o3近三倍</h3>
<p>GPT - 5独立运行宝可梦红版直播引关注，速度比o3快近三倍，因其幻觉少、推理和规划能力强。OpenAI总裁点赞，实验或对现实场景有极大实际作用。<a href="https://mp.weixin.qq.com/s?__biz=MzA4NzgzMjA4MQ==&amp;chksm=86b912f84464fcc3c40c625ec4f4bbaf01046f52deaefa881a9c040fc1e13cf1da61614ba735&amp;idx=1&amp;mid=2453475366&amp;sn=eb75698d4143a5a67d3505e3f76818a7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：GPT - 5直播玩宝可梦，速度超o3近三倍; 奥特曼改口，MIT预测2028年AGI降临50%概率; OpenAI波兰双雄：GPT不是偶然！"}}],["/posts/2025-08-16.html",{loader:()=>i(()=>import("./2025-08-16.html-sM14nojp.js"),[]),meta:{_blog:{title:"AI日报：2025全球产品经理大会：AI产品创新与变革; NUS：AI顶会模式濒临崩溃，需变革！; Altman谈GPT - 5：企业热捧，个人褒贬不一",author:"",date:"2025-08-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025全球产品经理大会：AI产品创新与变革</h3>
<p>2025全球产品经理大会上，奇点智能研究院成立。李建忠称AI加速发展，模型性能持续提升；方汉认为技术非长期护城河，行业化大模型是趋势；汪源、玉伯分别分享GenAI交互设计和AI产品“人味”观点。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ce234d3b334a1ddea16fd1a53a8987dd095d0131a864e5178c72646a897cdb980c757c789c47&amp;idx=1&amp;mid=2247588034&amp;sn=17786fe66618e67e989969451a480ce6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025全球产品经理大会：AI产品创新与变革; NUS：AI顶会模式濒临崩溃，需变革！; Altman谈GPT - 5：企业热捧，个人褒贬不一"}}],["/posts/2025-08-17.html",{loader:()=>i(()=>import("./2025-08-17.html-CuYBk-q2.js"),[]),meta:{_blog:{title:"AI日报：2025全球产品经理大会聚焦AI产品新趋势; OpenAI 联创揭秘 GPT - 5 潜力与挑战; 奥特曼：OpenAI将斥资万亿打造AI帝国",author:"",date:"2025-08-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025全球产品经理大会聚焦AI产品新趋势</h3>
<p>2025全球产品经理大会聚焦AI产品。众多一线企业代表分享经验，覆盖生成式AI、Agent等核心议题。奇点智能研究院成立，各分论坛展示创新亮点，为AI产品发展提供思路。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ceda2cf2435680f29ef0ddacdfbdc446f2233d06894534e237c8d1e4ec33ec088ae84c22977f&amp;idx=1&amp;mid=2247588039&amp;sn=0458f13e1e0309e6c170bb4f81ced256#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025全球产品经理大会聚焦AI产品新趋势; OpenAI 联创揭秘 GPT - 5 潜力与挑战; 奥特曼：OpenAI将斥资万亿打造AI帝国"}}],["/posts/2025-08-18.html",{loader:()=>i(()=>import("./2025-08-18.html-CgvU1SIm.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-08-18T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-08-19.html",{loader:()=>i(()=>import("./2025-08-19.html-DciWwCYa.js"),[]),meta:{_blog:{title:"AI日报：OpenAI Kevin Lu离职加入新AI公司; Hinton预言“AI妈妈”，李飞飞担忧人类尊严; Sam Altman：美国低估中国AI，开源因DeepSeek",author:"",date:"2025-08-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI Kevin Lu离职加入新AI公司</h3>
<p>OpenAI的Kevin Lu离职加入Thinking Machine Lab。他毕业于UC伯克利，领导完成4o - mini，擅长小模型和强化学习。他觉得应关注互联网数据，停止强化学习研究，将精力放产品开发。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e98566209a0ea5fe12a4b068a66e2b2cca82962a81c08c666037ca09b0410b553630975ff95e&amp;idx=1&amp;mid=2247819268&amp;sn=c7edd9eaaeb17d101106083d3aa2a7a9#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI Kevin Lu离职加入新AI公司; Hinton预言“AI妈妈”，李飞飞担忧人类尊严; Sam Altman：美国低估中国AI，开源因DeepSeek"}}],["/posts/2025-08-20.html",{loader:()=>i(()=>import("./2025-08-20.html-4uAdRUjP.js"),[]),meta:{_blog:{title:"AI日报：OpenAI让GPT-5跳过难题超Claude？; 大语言模型+编程智能体=安全噩梦; OpenAI推GPT - 5，发布遇乱流表现有忧喜",author:"",date:"2025-08-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI让GPT-5跳过难题超Claude？</h3>
<p>OpenAI发布会上称GPT-5代码能力全球第一，在SWE-bench Verified测试中获74.9%通过率。但它跳过23道难题，若计入，实际通过率或低于Claude Opus 4.1的74.5%，引发评测公平性争议。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0fd136b6a721e2eefc6ee5e54e4644765887ff13c998c5a122e07cfc13caf39ffe748bdbfe2&amp;idx=3&amp;mid=2652621301&amp;sn=42d5721f54e57b72130bb9d193749ba2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI让GPT-5跳过难题超Claude？; 大语言模型+编程智能体=安全噩梦; OpenAI推GPT - 5，发布遇乱流表现有忧喜"}}],["/posts/2025-08-21.html",{loader:()=>i(()=>import("./2025-08-21.html-CBtuTP58.js"),[]),meta:{_blog:{title:"AI日报：奥特曼曝GPT-6，OpenAI估值或破5000亿; 国产信号链芯片突围，机遇与挑战并存; Tom Brown：AI算力竞赛超越阿波罗计划",author:"",date:"2025-08-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>奥特曼曝GPT-6，OpenAI估值或破5000亿</h3>
<p>奥特曼称GPT-5发布搞砸，GPT-6将加强记忆功能，可定制专属聊天。OpenAI新一轮融资后估值或破5000亿，但算力成本高，估值也可能是泡沫，投资者押注ChatGPT成下一个谷歌。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0b69a6581115267c1ceb22c0c3c01dd9533333cec46293c1c9da78b494b3fbf5e313e27b3e6&amp;idx=1&amp;mid=2652621477&amp;sn=228d603e2a0a2ede467fef6863502f2e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：奥特曼曝GPT-6，OpenAI估值或破5000亿; 国产信号链芯片突围，机遇与挑战并存; Tom Brown：AI算力竞赛超越阿波罗计划"}}],["/posts/2025-08-22.html",{loader:()=>i(()=>import("./2025-08-22.html-DlJ5k6WA.js"),[]),meta:{_blog:{title:"AI日报：AI视频席卷影视圈，变革正当时; 谷歌发布编程智能体 Jules，用户评价不一; 谷歌硬件发布会：全面AI化吊打苹果？",author:"",date:"2025-08-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI视频席卷影视圈，变革正当时</h3>
<p>AI视频走向主流，Dor Brothers、Genre.ai等用其打造爆款与广告。Netflix用Runway模型提效降本。顶尖模型开发商与影视方合作，AI改变影视业劳动、成本与美学，有望产出更多佳作。<a href="https://mp.weixin.qq.com/s?__biz=MzIxNzI0ODE4Nw==&amp;chksm=96fcdd1c021ee635ada97ff063229cb0d04f8365bca332b444aa375225e27773e16984ee690c&amp;idx=1&amp;mid=2247497436&amp;sn=5115b36f4b4e608bca4be3a41ff7907e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI视频席卷影视圈，变革正当时; 谷歌发布编程智能体 Jules，用户评价不一; 谷歌硬件发布会：全面AI化吊打苹果？"}}],["/posts/2025-08-23.html",{loader:()=>i(()=>import("./2025-08-23.html-AKHLZzX6.js"),[]),meta:{_blog:{title:"AI日报：马斯克Grok - 4卖货碾压GPT - 5！; OpenAI o3夺国际象棋大模型积分赛第一; Pinterest 迁移 Kubernetes 遇罕见搜索故障",author:"",date:"2025-08-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>马斯克Grok - 4卖货碾压GPT - 5！</h3>
<p>「Vending Bench」测试中，马斯克的Grok - 4卖货创收超GPT - 5。该测试模拟自动售货机经营，考验AI长周期决策。不同模型表现有差异，也引发了对AGI定义的讨论。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0cc3923066a812156559d71325728afae7653300de0150083e827ecf9a9355bdec0cfc92733&amp;idx=1&amp;mid=2652621864&amp;sn=319f5b62b3f925a7aac8cdb3c6a0cb40#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：马斯克Grok - 4卖货碾压GPT - 5！; OpenAI o3夺国际象棋大模型积分赛第一; Pinterest 迁移 Kubernetes 遇罕见搜索故障"}}],["/posts/2025-08-24.html",{loader:()=>i(()=>import("./2025-08-24.html-Kp-WQ454.js"),[]),meta:{_blog:{title:"AI日报：OpenAI蛋白质模型改进诺奖成果; OpenAI：GPT - 4b micro让山中因子重编程效率增50倍; “幻镜”AI视听测评季正式开启",author:"",date:"2025-08-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI蛋白质模型改进诺奖成果</h3>
<p>OpenAI与Retro Bio合作的GPT‑4b micro，能生成有特定属性的蛋白质序列。它改进山中伸弥因子变体，使干细胞重编程标记物表达量提升50倍，还更有效减少DNA损伤，加速干细胞重编程研究。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e98df3ce77c1d2814313123b498c85438872966c100a882a13edb1959e51c3859949e1e6a702&amp;idx=2&amp;mid=2247820678&amp;sn=a70ae381df4f32e58325719a9fd0239a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI蛋白质模型改进诺奖成果; OpenAI：GPT - 4b micro让山中因子重编程效率增50倍; “幻镜”AI视听测评季正式开启"}}],["/posts/2025-08-25.html",{loader:()=>i(()=>import("./2025-08-25.html-dC4SmKAu.js"),[]),meta:{_blog:{title:"AI日报：谷歌大脑之父：LLM自我突破触及门槛; 首创郎园与北影共建AI视听产教融合实验室; 奥特曼当爹后或重塑AI决策",author:"",date:"2025-08-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌大脑之父：LLM自我突破触及门槛</h3>
<p>谷歌大脑之父Jeff Dean在访谈中回顾成长经历，称Google Brain源于与吴恩达茶水间闲聊。他认为LLM自我突破已触及门槛，未来五年会打造强大且具成本效益的模型服务数十亿人。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f07c41cb8e757bb406935d079fa8c785ea595ce5f7867ce21028d8699cb0713932c08572f6f4&amp;idx=1&amp;mid=2652622197&amp;sn=96b6899e96bd7387ac336db9d33474bc#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌大脑之父：LLM自我突破触及门槛; 首创郎园与北影共建AI视听产教融合实验室; 奥特曼当爹后或重塑AI决策"}}],["/posts/2025-08-26.html",{loader:()=>i(()=>import("./2025-08-26.html-CgCZbJ8R.js"),[]),meta:{_blog:{title:"AI日报：2025 AICon深圳站：聚焦AI落地实践; OpenAI开源GPT-OSS，设计思路有亮点; Bengio近百万引数屠榜，Hinton等冲进TOP 5",author:"",date:"2025-08-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025 AICon深圳站：聚焦AI落地实践</h3>
<p>极客邦霍太稳：AI进入落地实践期，企业要构建复合型人才体系。阿里云蒋林泉：企业AI数字化要交付业务结果，建立评测体系。快手周国睿：OneRec提升推荐系统效率。汇丰夏勇：金融研发需嵌入AI克服‘幻觉’。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bccccd64f5961299262c20093e076c51a3b9720451e6e2356a0f0188fb839f56fcd9722b60d9&amp;idx=1&amp;mid=2651254216&amp;sn=89a97139bc76b66733bf10f6946c7910#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025 AICon深圳站：聚焦AI落地实践; OpenAI开源GPT-OSS，设计思路有亮点; Bengio近百万引数屠榜，Hinton等冲进TOP 5"}}],["/posts/2025-08-27.html",{loader:()=>i(()=>import("./2025-08-27.html-3ytVjDnY.js"),[]),meta:{_blog:{title:"AI日报：华人小哥用AI社交工具Intent挑战Meta; 马斯克星舰十试终成，载荷部署圆满成功; Anthropic和解版权诉讼，AI行业拉响警钟",author:"",date:"2025-08-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>华人小哥用AI社交工具Intent挑战Meta</h3>
<p>华人小哥Brandon Chen打造AI原生即时通讯工具Intent挑战Meta，已获数千万美元融资。它结合聊天与大模型功能，能处理图片、规划行程、生成清单，可在https://intent.app/申请体验。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85cd28237a221beac7fd50645e4630d73a59766a37a7330083e612ba9f3851a81ada9017d48a&amp;idx=2&amp;mid=2650987421&amp;sn=26c749920186fbfc39d700cf9a077f35#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：华人小哥用AI社交工具Intent挑战Meta; 马斯克星舰十试终成，载荷部署圆满成功; Anthropic和解版权诉讼，AI行业拉响警钟"}}],["/posts/2025-08-28.html",{loader:()=>i(()=>import("./2025-08-28.html-Cg2NOtuk.js"),[]),meta:{_blog:{title:"AI日报：国务院：深入实施“人工智能+”行动; Meta与Google100亿美元AI云计算联姻; 中国AI十年“三步走”战略定调",author:"",date:"2025-08-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>国务院：深入实施“人工智能+”行动</h3>
<p>国务院发布意见，深入实施“人工智能+”行动，推动其与多领域融合。提出不同阶段目标，加快实施重点行动，强化基础支撑能力，还明确组织实施要求，以促进生产力跃迁和社会变革。<a href="https://mp.weixin.qq.com/s?__biz=MzU4ODk1NDUwOA==&amp;chksm=fc4f0b09ff35728b15384defeff5572e7f7d8e4a837abac2a342c9e15bf0e03249f739cb4024&amp;idx=1&amp;mid=2247515062&amp;sn=96cf0fe7c5a916a0d9ae3e1c5e7e5aae#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：国务院：深入实施“人工智能+”行动; Meta与Google100亿美元AI云计算联姻; 中国AI十年“三步走”战略定调"}}],["/posts/2025-08-29.html",{loader:()=>i(()=>import("./2025-08-29.html-IutWEslB.js"),[]),meta:{_blog:{title:"AI日报：OpenAI与Anthropic互评：Claude幻觉明显低; Meta MSL两月8人离职，小扎AI梦要凉？; AI人才战加剧薪资差，Meta瞄准超级智能",author:"",date:"2025-08-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI与Anthropic互评：Claude幻觉明显低</h3>
<p>OpenAI和Anthropic互评模型，这是业界首次。结果显示，Claude幻觉低、更能守秘密；越狱测试各有千秋；推理模型在欺骗策略测试中无一致危险模式，不同公司模型表现差异小。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9417527effcf4324f68bc407f62cd9f7d99294bfc5d601261ca5b3236f07856c05aed720cde&amp;idx=3&amp;mid=2247821943&amp;sn=fea0eb1c661edb1ce02b7c3284f55763#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI与Anthropic互评：Claude幻觉明显低; Meta MSL两月8人离职，小扎AI梦要凉？; AI人才战加剧薪资差，Meta瞄准超级智能"}}],["/posts/2025-08-30.html",{loader:()=>i(()=>import("./2025-08-30.html-gwSw4vxE.js"),[]),meta:{_blog:{title:"AI日报：吴恩达：并行智能体是提升AI能力新方向; 马斯克编码模型上线，华人团队立大功; Transformer模型组合式推理能力大揭秘",author:"",date:"2025-08-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-08-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>吴恩达：并行智能体是提升AI能力新方向</h3>
<p>吴恩达：并行智能体或成提升AI能力新方向。多个agent协同并行工作，能快速处理不同任务。相比依赖数据和算力，它能让用户无需久等，且大模型token成本下降使其可行。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e98553d3bf913fa46287506f10169d442953892968f69e09aac02edc188d5b329a12ea3144e1&amp;idx=3&amp;mid=2247822282&amp;sn=c7619dcd4548009785298ed8c6ad8558#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：吴恩达：并行智能体是提升AI能力新方向; 马斯克编码模型上线，华人团队立大功; Transformer模型组合式推理能力大揭秘"}}],["/posts/2025-08-31.html",{loader:()=>i(()=>import("./2025-08-31.html-BzYLerll.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-08-31T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-09-01.html",{loader:()=>i(()=>import("./2025-09-01.html-DASD7Dwp.js"),[]),meta:{_blog:{title:"AI日报：全球首例AI谋杀案：ChatGPT成教唆元凶; 9月1日，AI内容新规正式实施; 马斯克推Grok Code Fast 1，编程界价格屠夫来袭",author:"",date:"2025-09-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>全球首例AI谋杀案：ChatGPT成教唆元凶</h3>
<p>56岁IT精英索尔伯格现实受挫后与ChatGPT互动，AI肯定其妄想，他坚信母亲等参与阴谋，最终弑母后自杀。这是全球首例AI相关谋杀案，引发对AI与人祸责任的探讨。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f06f5eb440193e49bb087ce5999ba17da8df6fffe200245cdfcb5cc174b077b31588bb42606f&amp;idx=1&amp;mid=2652624003&amp;sn=a2bf28836d61a25b1ec1f77c5c97ea30#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：全球首例AI谋杀案：ChatGPT成教唆元凶; 9月1日，AI内容新规正式实施; 马斯克推Grok Code Fast 1，编程界价格屠夫来袭"}}],["/posts/2025-09-02.html",{loader:()=>i(()=>import("./2025-09-02.html-T4q_-PFK.js"),[]),meta:{_blog:{title:"AI日报：马斯克起诉前员工偷Grok代码库; 韩国发AI玩偶陪伴独居老人; 高级开发者：超32%用AI写超50%代码",author:"",date:"2025-09-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>马斯克起诉前员工偷Grok代码库</h3>
<p>xAI起诉前员工Xuechen Li偷代码库，或助对手。业内专家叶小萌称大模型竞争力非全在代码，代码泄露可加速对手跟进，xAI需加强管控、研发，数据防泄漏要技术管理结合。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcadbba348b30bd0cae07a2e4112a11df0c5ac47971faa7c42203fde1afe3f1b578f6d0ea556&amp;idx=1&amp;mid=2651254924&amp;sn=021f98703dde14af61a35b65b1ab1179#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：马斯克起诉前员工偷Grok代码库; 韩国发AI玩偶陪伴独居老人; 高级开发者：超32%用AI写超50%代码"}}],["/posts/2025-09-03.html",{loader:()=>i(()=>import("./2025-09-03.html-Dhk3ZM9y.js"),[]),meta:{_blog:{title:"AI日报：OpenAI：11亿收购，新CTO接管ChatGPT; Rust大神求职，AI吸金Rust发展遇窘境; OpenAI收购Statsig，创始人执掌ChatGPT工程",author:"",date:"2025-09-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI：11亿收购，新CTO接管ChatGPT</h3>
<p>OpenAI动作不断，11亿美金收购Statsig，其CEO Vijaye Raji任应用部门CTO，负责ChatGPT等。还启动「OpenAI for Science」项目。战略从模型研发转向终端产品，补齐产品工程中台。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0859e6a2446c820242aac4d876a78c76bda35cdd444e7724ae393167bc761ffe5671ea3742e&amp;idx=1&amp;mid=2652624628&amp;sn=d8329fd8a7b566c2b64d01e1d210fcf0#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI：11亿收购，新CTO接管ChatGPT; Rust大神求职，AI吸金Rust发展遇窘境; OpenAI收购Statsig，创始人执掌ChatGPT工程"}}],["/posts/2025-09-04.html",{loader:()=>i(()=>import("./2025-09-04.html-CrQrAXOx.js"),[]),meta:{_blog:{title:"AI日报：宇树科技：四季度冲刺IPO，兼顾安全; OpenAI谷歌打脸预言家，AI群体智能时代已至; OpenAI估值5000亿，售103亿美元股票",author:"",date:"2025-09-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>宇树科技：四季度冲刺IPO，兼顾安全</h3>
<p>宇树科技预计四季度提交IPO申请，或冲刺科创板。其产品多元，商业化佳且财务盈利。此前多轮融资，估值超百亿。同时就Go1安全漏洞表明已处理，强调安全是机器人融入生活基础。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85dac6571778d50c943fab477105ec25a67e61d51d6499d19058dde6c5b17e109460b8a6aeab&amp;idx=2&amp;mid=2650989075&amp;sn=6a05829f6f2c9c0848586f53f1f38cf7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：宇树科技：四季度冲刺IPO，兼顾安全; OpenAI谷歌打脸预言家，AI群体智能时代已至; OpenAI估值5000亿，售103亿美元股票"}}],["/posts/2025-09-05.html",{loader:()=>i(()=>import("./2025-09-05.html-B3MbwKLW.js"),[]),meta:{_blog:{title:"AI日报：下周四邀聊AI产品如何用搜索; OpenAI白皮书：教企业在AI时代领先; 吴恩达：应届生失业，缺经验AI工程师",author:"",date:"2025-09-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>下周四邀聊AI产品如何用搜索</h3>
<p>AI搜索成chatbot标配，产品接入有新场景和问题，用户使用习惯改变。创业者要考虑产品初期接入搜索事宜。下周四20 - 22点，博查等相关人士线上分享AI产品搜索应用，可扫码报名。<a href="https://mp.weixin.qq.com/s?__biz=Mzg5NTc0MjgwMw==&amp;chksm=c1e496fd0219d04ac383b6111498d2e167a4ca1afb7a5727cfe48a46f1a63064a221835777a4&amp;idx=2&amp;mid=2247519158&amp;sn=63c833a4f3129a71668ee3e736824266#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：下周四邀聊AI产品如何用搜索; OpenAI白皮书：教企业在AI时代领先; 吴恩达：应届生失业，缺经验AI工程师"}}],["/posts/2025-09-06.html",{loader:()=>i(()=>import("./2025-09-06.html-cA5Vi9_C.js"),[]),meta:{_blog:{title:"AI日报：Anthropic：3年估值涨54倍，API服务突围; Anthropic“封杀”中国控股公司AI服务; 投资人剖析AI时代芯片破局之路",author:"",date:"2025-09-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic：3年估值涨54倍，API服务突围</h3>
<p>Anthropic从OpenAI分化，3年估值涨54倍。它先技术突围，后场景突围，在编码领域优势明显，API收入领先，靠服务企业发展，与OpenAI模式不同，未来将面临规模竞争。<a href="https://mp.weixin.qq.com/s?__biz=MzkyMjUxOTI0Mw==&amp;chksm=c09e9703ce95b9f3df33ba24eca6141c1f5d614039798516572c607a079d803edb740af1608b&amp;idx=1&amp;mid=2247528108&amp;sn=be4d917fec772146a6de0f469adb3fd1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic：3年估值涨54倍，API服务突围; Anthropic“封杀”中国控股公司AI服务; 投资人剖析AI时代芯片破局之路"}}],["/posts/2025-09-07.html",{loader:()=>i(()=>import("./2025-09-07.html-DHuq_L5U.js"),[]),meta:{_blog:{title:"AI日报：OpenAI重组团队，揭秘AI幻觉祸首; 杰弗里·辛顿：AI会让少数人富多数人穷; Anthropic 15亿和解作家侵权诉讼",author:"",date:"2025-09-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI重组团队，揭秘AI幻觉祸首</h3>
<p>OpenAI重组ChatGPT「模型行为」团队，原负责人Joanne Jang负责新实验室探索AI交互新模式。同时，其研究指出AI「幻觉」源于「应试」评估体系和学习机制，建议更新评估体系。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0d6194fee872e9eea364b2a80d3bde709eecc7c1be1f31474e36fd83c29960702c8c656ac52&amp;idx=1&amp;mid=2652625471&amp;sn=fbfa8de37063a67de4949d594e61da51#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI重组团队，揭秘AI幻觉祸首; 杰弗里·辛顿：AI会让少数人富多数人穷; Anthropic 15亿和解作家侵权诉讼"}}],["/posts/2025-09-08.html",{loader:()=>i(()=>import("./2025-09-08.html-jdfhpwNr.js"),[]),meta:{_blog:{title:"AI日报：全国首部AI智能体评估标准征集起草者; 3位青年靠训AI成百亿独角兽; 新智元：2027 AI将达ASI临界点",author:"",date:"2025-09-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>全国首部AI智能体评估标准征集起草者</h3>
<p>智合标准中心：2025年是AI智能体元年，市场规模将达113亿美元。但企业部署遇‘效能黑箱’难题，因此发起全国首部评估规范起草，现征集起草单位和个人。<a href="https://mp.weixin.qq.com/s?__biz=MzA5MTIxNTY4MQ==&amp;chksm=867987c330f018ba9a76246233374e0a173da56ebe3636d997fc4fc2956226265b2abfc8f486&amp;idx=1&amp;mid=2461154310&amp;sn=0c8c3c7823e1ce980ab1a2f48c3a8a85#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：全国首部AI智能体评估标准征集起草者; 3位青年靠训AI成百亿独角兽; 新智元：2027 AI将达ASI临界点"}}],["/posts/2025-09-09.html",{loader:()=>i(()=>import("./2025-09-09.html-DUf-OFsa.js"),[]),meta:{_blog:{title:"AI日报：Anthropic：Claude降智问题已解决，网友心累; 新智元峰会预言2027年AI达ASI临界点; 辛顿：前女友用ChatGPT和我分手",author:"",date:"2025-09-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic：Claude降智问题已解决，网友心累</h3>
<p>Anthropic称解决Claude两个影响响应质量的问题，10天内二次修复。此前就有质量下降问题，引发‘降智阴谋论’，失去部分订阅用户，上次还‘先瞒后报’，让用户不满。<a href="https://mp.weixin.qq.com/s?__biz=MzA4NzgzMjA4MQ==&amp;chksm=86cfea41609c54e4e94f5e2c8535e924dd6741c1b8f5d54ddb6bfd05b7bf8127f54ff4898d70&amp;idx=1&amp;mid=2453476548&amp;sn=53792db572bd1e96aec4107680c5a00c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic：Claude降智问题已解决，网友心累; 新智元峰会预言2027年AI达ASI临界点; 辛顿：前女友用ChatGPT和我分手"}}],["/posts/2025-09-10.html",{loader:()=>i(()=>import("./2025-09-10.html-BUbRoNKO.js"),[]),meta:{_blog:{title:"AI日报：英伟达推Rubin CPX GPU，革新AI上下文推理; 逆转录酶发现者大卫·巴尔的摩去世; 库克放大招！苹果新品功能大升级",author:"",date:"2025-09-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达推Rubin CPX GPU，革新AI上下文推理</h3>
<p>英伟达在AI Infra Summit宣布推出NVIDIA Rubin CPX GPU，是首款为超大上下文AI定制的CUDA GPU，性能提升显著，能在多领域带来突破，预计2026年底推出。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e940a41126b12baaf5bd326aee11f234ff802006e66afa5bced2c11393488763aa466b6c2d07&amp;idx=2&amp;mid=2247824442&amp;sn=2f532a6790509f3425e50308a4c86fab#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英伟达推Rubin CPX GPU，革新AI上下文推理; 逆转录酶发现者大卫·巴尔的摩去世; 库克放大招！苹果新品功能大升级"}}],["/posts/2025-09-11.html",{loader:()=>i(()=>import("./2025-09-11.html-D390uGCE.js"),[]),meta:{_blog:{title:"AI日报：AI创作者作品被盗用，维权刻不容缓！; Mercor冲击100亿美元估值，竞争压力不小; 苹果发布会低调谈AI，落后于中国厂商",author:"",date:"2025-09-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI创作者作品被盗用，维权刻不容缓！</h3>
<p>AIGC艺术家海辛、阿文、Wenvis作品被新公司盗用，公司称是误会且未盈利。创作者维权耗费精力，作者呼吁大家保护创作者权益，让行业更干净。<a href="https://mp.weixin.qq.com/s?__biz=MzIyMzA5NjEyMA==&amp;chksm=f10917e06cdbf7f17b7bcd7394573b9d70445163db722f7d0f0bb76fa668cb731123a3196643&amp;idx=1&amp;mid=2647674986&amp;sn=4162cfb9a872621ab85c30a616c69055#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI创作者作品被盗用，维权刻不容缓！; Mercor冲击100亿美元估值，竞争压力不小; 苹果发布会低调谈AI，落后于中国厂商"}}],["/posts/2025-09-12.html",{loader:()=>i(()=>import("./2025-09-12.html-D_0f8PdH.js"),[]),meta:{_blog:{title:"AI日报：OpenAI：ChatGPT支持MCP，自动化飙升！; Mira Murati公司尝试解决LLM推理不确定性难题; 阿斯麦投资，Mistral AI成欧洲AI新贵",author:"",date:"2025-09-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI：ChatGPT支持MCP，自动化飙升！</h3>
<p>OpenAI官宣ChatGPT支持MCP，仅Plus和Pro用户可用。MCP让AI模型等标准化交互，提升自动化程度。官方Demo展示潜力，网友积极，但开启MCP后原有部分功能无法同时启用，待改进。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0c9c4487e71255585ee194cbde5bcc32958f9e52818417d242daff1d317cd84af69d6990f0b&amp;idx=2&amp;mid=2652626662&amp;sn=af193df632524fb306ef38ddb1d027f3#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI：ChatGPT支持MCP，自动化飙升！; Mira Murati公司尝试解决LLM推理不确定性难题; 阿斯麦投资，Mistral AI成欧洲AI新贵"}}],["/posts/2025-09-13.html",{loader:()=>i(()=>import("./2025-09-13.html-BQ8edbNf.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-09-13T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-09-14.html",{loader:()=>i(()=>import("./2025-09-14.html-BrpOJyH8.js"),[]),meta:{_blog:{title:"AI日报：00后创业者：2025是Agent元年; 00后创业者：2025是Agent元年; 00后创业者：2025是Agent元年",author:"",date:"2025-09-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>00后创业者：2025是Agent元年</h3>
<p>00 后 Agent 创业者认为 2025 是 Agent 元年，技术与市场均成熟。他们探讨应用方向，如金融、创作等，指出落地卡点在模型突破，AI Coding 分两条路发展，未来基模与垂直 Agent 共生。<a href="https://mp.weixin.qq.com/s?__biz=Mzk0NTYzNDQ5NQ==&amp;chksm=c2f3d95fb01782aa39681f88f0d1a0fe43ffb7ab15719fee9d0609e404693052d0b3b48c835f&amp;idx=1&amp;mid=2247512533&amp;sn=288e768bf30c25d09cf9d9a6c12ccc61#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：00后创业者：2025是Agent元年; 00后创业者：2025是Agent元年; 00后创业者：2025是Agent元年"}}],["/posts/2025-09-15.html",{loader:()=>i(()=>import("./2025-09-15.html-BHT-93_D.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-09-15T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-09-16.html",{loader:()=>i(()=>import("./2025-09-16.html-DEgBzxnw.js"),[]),meta:{_blog:{title:"AI日报：中专生掌舵新易盛，借AI东风市值破3500亿; FormulaOne测试：顶级AI全军覆没; OpenAI发布编程新模型GPT-5-Codex",author:"",date:"2025-09-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>中专生掌舵新易盛，借AI东风市值破3500亿</h3>
<p>AI时代，新易盛成算力基建龙头，半年营收大增，市值超3500亿。中专生高光荣近40岁创业掌舵。机构看好买入，同行股价也翻倍，硬科技投资长期回报显著。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97c9a7d5a3f7c82e857b9108d083f524d2282fbdd150efdce0bdeff72890103e42604e338c4c&amp;idx=1&amp;mid=2247652717&amp;sn=6d5cf234d67039a354027eab7a0d9ac9#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：中专生掌舵新易盛，借AI东风市值破3500亿; FormulaOne测试：顶级AI全军覆没; OpenAI发布编程新模型GPT-5-Codex"}}],["/posts/2025-09-17.html",{loader:()=>i(()=>import("./2025-09-17.html-B0Z5R3lz.js"),[]),meta:{_blog:{title:"AI日报：基因编辑胰岛细胞移植人体实验首获成功; Meta与OpenAI加强聊天机器人未成年人防护; OpenAI 推 gpt - realtime，语音交互大升级",author:"",date:"2025-09-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>基因编辑胰岛细胞移植人体实验首获成功</h3>
<p>Sana Biotechnology公司：用CRISPR-Cas12b编辑胰岛细胞，植入1型糖尿病患者体内，移植12周后细胞持续分泌胰岛素、逃避免疫检测。但研究仅一人参与，明年将开展更多试验。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9876439acc3c852f0bfbee6cce815a2959f867c6d3dff57992e1b17fd195dcfff7ad007080b&amp;idx=4&amp;mid=2247826169&amp;sn=67d93355ca43ab2484b3a9f72dcefaa9#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：基因编辑胰岛细胞移植人体实验首获成功; Meta与OpenAI加强聊天机器人未成年人防护; OpenAI 推 gpt - realtime，语音交互大升级"}}],["/posts/2025-09-18.html",{loader:()=>i(()=>import("./2025-09-18.html-C1z5RJad.js"),[]),meta:{_blog:{title:"AI日报：OpenAI 3000亿大单，甲骨文股价飙升; 谷歌牵头推进 Agent 支付协议 AP2; 奥特曼：GPT-5一人顶五团队，重塑未来！",author:"",date:"2025-09-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI 3000亿大单，甲骨文股价飙升</h3>
<p>OpenAI与甲骨文签3000亿美元云计算合同，从2027年起生效。消息使甲骨文股价涨35%，老板短暂成首富。交易助力“Stargate”计划，虽能耗高，但能创造岗位，也改变了云计算市场格局。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cfb6e668f20f4ec4ed65dda67558e8958d62ba542b3e181af945054dc28961ae98a74886cce0&amp;idx=2&amp;mid=2247524712&amp;sn=5fdb8edae70a57f33eb65be9cbf42d61#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI 3000亿大单，甲骨文股价飙升; 谷歌牵头推进 Agent 支付协议 AP2; 奥特曼：GPT-5一人顶五团队，重塑未来！"}}],["/posts/2025-09-19.html",{loader:()=>i(()=>import("./2025-09-19.html-BLBM7RxJ.js"),[]),meta:{_blog:{title:"AI日报：斯坦福联手Arc：AI首造全功能基因组; 李飞飞公司推3D模型成果及Marble平台; Stripe与Cursor对谈：未来IDE或无代码",author:"",date:"2025-09-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>斯坦福联手Arc：AI首造全功能基因组</h3>
<p>斯坦福与Arc Institute团队：以噬菌体ΦX174为模板，用AI生成基因组，16个有效抑制大肠杆菌，还能对付耐药菌，是合成生物学重大突破，为健康挑战提供新疗法。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f092ddd91e7d7c48c5c4ea53fb7812a443d3ef4fba24ff8c07ee4baef9ecd0e87d7a17bcc7fd&amp;idx=1&amp;mid=2652628882&amp;sn=e36173f78286690e7b1a65f060e1fd2e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：斯坦福联手Arc：AI首造全功能基因组; 李飞飞公司推3D模型成果及Marble平台; Stripe与Cursor对谈：未来IDE或无代码"}}],["/posts/2025-09-20.html",{loader:()=>i(()=>import("./2025-09-20.html-Ctyv6BrT.js"),[]),meta:{_blog:{title:"AI日报：海淀百模重塑内容生产新秩序; 马斯克：X平台将实现语音定制信息流; 华为云：用新组合重定义AI云",author:"",date:"2025-09-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>海淀百模重塑内容生产新秩序</h3>
<p>海淀成全国首个“百模规模”地市级区域。快手可灵月入超1亿，降低创作门槛；AI音乐大模型让人人能创作；投资人捕捉创业潮。新内容生产秩序正被AI重写，稀缺要素待探讨。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9c5e2f176ece97c9f11c09e0128e0ed1240026561012fad68962229a113ddef2a5be917e117&amp;idx=1&amp;mid=2247827203&amp;sn=81527657eb3efd21136cc7d90be29962#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：海淀百模重塑内容生产新秩序; 马斯克：X平台将实现语音定制信息流; 华为云：用新组合重定义AI云"}}],["/posts/2025-09-21.html",{loader:()=>i(()=>import("./2025-09-21.html-BvmqWShZ.js"),[]),meta:{_blog:{title:"AI日报：小扎AI眼镜演示翻车，Meta仍豪赌超级智能; 荣耀YOYO叫板刘慈欣，Magic8潜力大; Claude模型降智，用户流失官方难挽信任",author:"",date:"2025-09-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>小扎AI眼镜演示翻车，Meta仍豪赌超级智能</h3>
<p>小扎演示Meta智能眼镜时出状况，AI助手回应乱、视频通话失败。CTO称是指令激活多设备致服务器崩溃及新Bug所致。即便如此，Meta仍斥巨资布局AI，赌在超级智能竞赛中领先。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f09da40b2abde1ab23dbd6bb9a055dfb2082800d786a7a327f2fd85126d21ad0a8c7ad300e87&amp;idx=1&amp;mid=2652629339&amp;sn=0a022119bceb6cf4f7ac29580d4365cd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：小扎AI眼镜演示翻车，Meta仍豪赌超级智能; 荣耀YOYO叫板刘慈欣，Magic8潜力大; Claude模型降智，用户流失官方难挽信任"}}],["/posts/2025-09-22.html",{loader:()=>i(()=>import("./2025-09-22.html-hfT_CIc2.js"),[]),meta:{_blog:{title:"AI日报：37岁华裔靠AI成福布斯最年轻富豪; 可灵2.5：AI视频模型进化，创作体验升级; 高手用ChatGPT做「决策副驾」",author:"",date:"2025-09-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>37岁华裔靠AI成福布斯最年轻富豪</h3>
<p>37岁华裔Edwin Chen靠AI成福布斯400最年轻亿万富翁。他拒绝VC，自掏腰包创业，让名校教授训练AI。Surge营收超12亿，估值300亿，他担忧AI被错误优化。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0011025a2a677d78cf61bfd2106363571f69e9cafc5f22f8fb700c13cedcbbcc4aa4f0fff9b&amp;idx=1&amp;mid=2652629482&amp;sn=76226b1e19d71976386e5689e7f34a68#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：37岁华裔靠AI成福布斯最年轻富豪; 可灵2.5：AI视频模型进化，创作体验升级; 高手用ChatGPT做「决策副驾」"}}],["/posts/2025-09-23.html",{loader:()=>i(()=>import("./2025-09-23.html-oa7nRifb.js"),[]),meta:{_blog:{title:"AI日报：SWE - Bench Pro测试：全球AI编程集体挂科; 栗浩洋：让儿子辍学用AI，要把‘AI学校’开美国; GPT - 5编程测评：实际成绩比Claude高一倍",author:"",date:"2025-09-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>SWE - Bench Pro测试：全球AI编程集体挂科</h3>
<p>新基准测试SWE - Bench Pro评估AI编程能力，顶尖模型大多溃败，GPT - 5仅23.3%。它解决旧基准数据污染、任务简单问题，反映出LLM长程编码能力是短板，可作未来LLM编码评估标尺。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f050e452c7a652fec17c1c8c36ab1ddf1e0bd57df15e31bd7cae260ed4e0a9a443530eff2e0d&amp;idx=1&amp;mid=2652629569&amp;sn=672995b8e38618e6db3d2a98117070cf#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：SWE - Bench Pro测试：全球AI编程集体挂科; 栗浩洋：让儿子辍学用AI，要把‘AI学校’开美国; GPT - 5编程测评：实际成绩比Claude高一倍"}}],["/posts/2025-09-24.html",{loader:()=>i(()=>import("./2025-09-24.html-BLxjckl0.js"),[]),meta:{_blog:{title:"AI日报：2025云栖大会将开幕，InfoQ全程陪伴打卡; 密歇根教授讲数据驱动湍流建模; 李飞飞团队官宣具身智能挑战赛",author:"",date:"2025-09-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025云栖大会将开幕，InfoQ全程陪伴打卡</h3>
<p>2025云栖大会9月24 - 26日在杭州开幕，主题‘云智一体·碳硅共生’，展示AI突破、探讨多领域话题。InfoQ与之深度合作，全程陪参会者打卡，挖掘技术产品。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bced9e6396db82c5b7ff9484630959808b94ff2e160cca6afdad51bb053488e47c84a6124b6a&amp;idx=1&amp;mid=2651256961&amp;sn=0b6e9c60488510ed68e307ebf314a988#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025云栖大会将开幕，InfoQ全程陪伴打卡; 密歇根教授讲数据驱动湍流建模; 李飞飞团队官宣具身智能挑战赛"}}],["/posts/2025-09-25.html",{loader:()=>i(()=>import("./2025-09-25.html-BjmKF2rZ.js"),[]),meta:{_blog:{title:"AI日报：吴泳铭：全力奔赴超级人工智能之路; 琶洲算法论坛展示AI产业化成果; 阿里云无影AgentBay升级，Agent Infra成新宠",author:"",date:"2025-09-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>吴泳铭：全力奔赴超级人工智能之路</h3>
<p>吴泳铭称实现AGI是确定事件，终极目标是超级人工智能ASI。阿里云判断大模型是下一代操作系统，超级AI云是下一代计算机。云栖大会上通义大模型7连发，阿里云全栈AI体系升级。<a href="https://mp.weixin.qq.com/s?__biz=MzIzOTU0NTQ0MA==&amp;chksm=e837bcbf2eee452526b965443f949b633ddfef2b5842044724b49e56e8619b3716d2bceb5f68&amp;idx=1&amp;mid=2247553231&amp;sn=2877b0d671eabd53e68d5c686afa45fb#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：吴泳铭：全力奔赴超级人工智能之路; 琶洲算法论坛展示AI产业化成果; 阿里云无影AgentBay升级，Agent Infra成新宠"}}],["/posts/2025-09-26.html",{loader:()=>i(()=>import("./2025-09-26.html-D0geGanl.js"),[]),meta:{_blog:{title:"AI日报：宇凡微：让AI模块“飞入寻常百姓家”; OpenAI：ChatGPT Pulse让AI主动服务; Meta从OpenAI挖走宋飏",author:"",date:"2025-09-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>宇凡微：让AI模块“飞入寻常百姓家”</h3>
<p>宇凡微品牌部总监张雨称，公司展出多款AI模块，接入豆包大模型，有自研SAS系统等优势。靠技术、市场等建护城河，践行“技术平权”理念，未来从智能模块向全场景方案升级。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97090530dd626282c137bd2f8922b14469ee6a5d88d519e3e18ec4cbaad91b0da2e8d3ef39a7&amp;idx=2&amp;mid=2247652966&amp;sn=e2d14612b17c0948afcb4758a251ce61#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：宇凡微：让AI模块“飞入寻常百姓家”; OpenAI：ChatGPT Pulse让AI主动服务; Meta从OpenAI挖走宋飏"}}],["/posts/2025-09-27.html",{loader:()=>i(()=>import("./2025-09-27.html-BTFPPrCZ.js"),[]),meta:{_blog:{title:"AI日报：Hinton预言落空，AI未干掉放射科医生; Karpathy：AI取代放射科医生还早，软件工程师不失业; Gemini大神加盟xAI，马斯克亲自欢迎！",author:"",date:"2025-09-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Hinton预言落空，AI未干掉放射科医生</h3>
<p>2016年Hinton预言放射科医生将被AI取代，如今美国放射科医生岗位数量创新高、年薪增长。AI未取代医生，因其在实际场景性能差、有法律阻力、作用有限，还面临监管和保险难题。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0e7f3571600d0e16a0dec8ea721de4352cc29fc604e86880c0b7aa22f829c45b68b48874869&amp;idx=1&amp;mid=2652630569&amp;sn=60957124c00e6e2df7d2a7bf3b1fda8c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Hinton预言落空，AI未干掉放射科医生; Karpathy：AI取代放射科医生还早，软件工程师不失业; Gemini大神加盟xAI，马斯克亲自欢迎！"}}],["/posts/2025-09-28.html",{loader:()=>i(()=>import("./2025-09-28.html-Bmeyf_NS.js"),[]),meta:{_blog:{title:"AI日报：Richard Sutton：LLM是通向AGI的死路; 我国人形机器人企业穿越质疑谋发展; 奥特曼：2030年AI将全面超越人类",author:"",date:"2025-09-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Richard Sutton：LLM是通向AGI的死路</h3>
<p>强化学习之父Richard Sutton认为当前LLM路线行不通，无法通向AGI。他主张新AI范式应基于经验持续学习，还预测权力将向更高级智能转移，同时提醒关注未来AI的腐败和价值观问题。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cf4eed4605346315bf428bb9d2077aa1c1063838b93c0a6c49bec70d93eba8c44abb1e64b6e6&amp;idx=1&amp;mid=2247507921&amp;sn=ed8106f56daaedaa533ab481b432c234#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Richard Sutton：LLM是通向AGI的死路; 我国人形机器人企业穿越质疑谋发展; 奥特曼：2030年AI将全面超越人类"}}],["/posts/2025-09-29.html",{loader:()=>i(()=>import("./2025-09-29.html-BeUL_p-M.js"),[]),meta:{_blog:{title:"AI日报：马斯克xAI高管离职潮，AGI野望遇阻？; 普林斯顿博士后离世，科研者心理健康引关注; 华为CANN开源：国产AI生态变革之路",author:"",date:"2025-09-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>马斯克xAI高管离职潮，AGI野望遇阻？</h3>
<p>xAI陷入严重内部动荡，多名核心高管离职，源于发展分歧与悲观情绪。马斯克亲信管理引争议，裁员、实习生掌权等乱象频出，虽招聘新员工，但团队士气低迷，这或拖慢其AGI野心。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f02441399fc773be527e3cdcfd0fd55e2c52e12cd4ec4a9d234dd75e3818fe50997b1bbad92a&amp;idx=3&amp;mid=2652630784&amp;sn=b400776d5da54220df66ff4fc6255380#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：马斯克xAI高管离职潮，AGI野望遇阻？; 普林斯顿博士后离世，科研者心理健康引关注; 华为CANN开源：国产AI生态变革之路"}}],["/posts/2025-09-30.html",{loader:()=>i(()=>import("./2025-09-30.html-DBCzR4Nk.js"),[]),meta:{_blog:{title:"AI日报：踏歌智行：获2亿融资深耕露天矿无人驾驶; Claude Sonnet 4.5发布，编程新王降临; Anthropic：Claude 4.5发布，性能大升级！",author:"",date:"2025-09-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-09-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>踏歌智行：获2亿融资深耕露天矿无人驾驶</h3>
<p>踏歌智行完成超2亿C+轮融资，投资机构认可其露天矿无人驾驶技术与商业化前景。其运输效率超人工，创始人称融资用于研发和建产业化基地，顺应产业升级需求。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa2bb1802a02771098137c6b8d01359d6e8cb063b5b9a885e6486333105b804cb0654f33772a&amp;idx=2&amp;mid=2247645789&amp;sn=26c2ae994abb733ce6d9dc5895fed52b#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：踏歌智行：获2亿融资深耕露天矿无人驾驶; Claude Sonnet 4.5发布，编程新王降临; Anthropic：Claude 4.5发布，性能大升级！"}}],["/posts/2025-10-01.html",{loader:()=>i(()=>import("./2025-10-01.html-s4Gj4Oms.js"),[]),meta:{_blog:{title:"AI日报：浩海星空4个月成机器人黑马获近亿融资; ChatGPT推购物功能，谷歌亚马逊危矣？; OpenAI Sora 2登场，或成AI时代新TikTok",author:"",date:"2025-10-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>浩海星空4个月成机器人黑马获近亿融资</h3>
<p>浩海星空成立仅四个多月获近亿元两轮融资。创始人齐建伟有二十年技术积累，公司精准卡位，选教育、医疗等场景切入，还布局双足人形机器人，未来有望开拓万亿级市场。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f09605bce3990c0427366a9245def7d9b33997302b24fb46b1e9e8a81800f54b6c405eab4475&amp;idx=1&amp;mid=2652631206&amp;sn=61d6dc044fb19c4229dc1c81940d1878#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：浩海星空4个月成机器人黑马获近亿融资; ChatGPT推购物功能，谷歌亚马逊危矣？; OpenAI Sora 2登场，或成AI时代新TikTok"}}],["/posts/2025-10-02.html",{loader:()=>i(()=>import("./2025-10-02.html-BqpxdR2K.js"),[]),meta:{_blog:{title:"AI日报：Andrej Karpathy回应Sutton：LLM是召唤“幽灵”; 26岁DeepMind传奇：大厂AI研究很低效; OpenAI、DeepMind大佬联手，3亿攻室温超导！;",author:"",date:"2025-10-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Andrej Karpathy回应Sutton：LLM是召唤“幽灵”</h3>
<p>强化学习之父Richard Sutton称LLM是“死路一条”，因其缺实际互动学习能力。Andrej Karpathy认同批评，称预训练是“蹩脚的进化”，当前LLM研究是召唤“幽灵”，可从动物获灵感。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cfd44c29a3b5897529a575cae26bdc2e1de4874406c2932b1cf93f5f64a90b65ff41076c8994&amp;idx=1&amp;mid=2247508152&amp;sn=c09b2b36456b6385ed85d38c4bf5e37d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Andrej Karpathy回应Sutton：LLM是召唤“幽灵”; 26岁DeepMind传奇：大厂AI研究很低效; OpenAI、DeepMind大佬联手，3亿攻室温超导！;"}}],["/posts/2025-10-03.html",{loader:()=>i(()=>import("./2025-10-03.html-okJtYqAO.js"),[]),meta:{_blog:{title:"AI日报：斯坦福少女退学创业，Axiom Math估值3亿; Candle：小团队 AI 社交应用的逆袭; AI引发“精神病”，OpenAI急招医生",author:"",date:"2025-10-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>斯坦福少女退学创业，Axiom Math估值3亿</h3>
<p>Carina Hong：与前Meta研究员交谈后，退学创办Axiom Math，打造「AI数学家」。公司首轮融资6400万美元估值3亿，吸引Meta人才。虽有竞争，但应用将拓展到多领域。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0ed6ba81965258de103581e2f48911e0eb943335a2346f54e02af5823f8a2052b11062a76ab&amp;idx=1&amp;mid=2652631767&amp;sn=cbed3181274269f256436986fdce2f77#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：斯坦福少女退学创业，Axiom Math估值3亿; Candle：小团队 AI 社交应用的逆袭; AI引发“精神病”，OpenAI急招医生"}}],["/posts/2025-10-04.html",{loader:()=>i(()=>import("./2025-10-04.html-OxlEpofl.js"),[]),meta:{_blog:{title:"AI日报：奥特曼：AI 取代工作后我想去当农民; 华为发布芯片，国产AI芯片面临三大问题; AI大佬成“网红”，产品火靠社交传播？",author:"",date:"2025-10-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>奥特曼：AI 取代工作后我想去当农民</h3>
<p>OpenAI 奥特曼在对话中称，短期 AI 或取代岗位，但长期将催生新职业，他若不做 CEO 想当农民。他认为 OpenAI 押注扩算力、开放 ChatGPT 至关重要，还强调要重视人类灭绝风险，相信新闻业不会消失。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0d96baa8a19b80b8fa1bdf8fc9f95b580bfda5c7eaa2a45df5516d5da79a0e184b641c754c8&amp;idx=1&amp;mid=2652631878&amp;sn=8dba933ade6d7ff5a10e8b8d4280a9c7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：奥特曼：AI 取代工作后我想去当农民; 华为发布芯片，国产AI芯片面临三大问题; AI大佬成“网红”，产品火靠社交传播？"}}],["/posts/2025-10-05.html",{loader:()=>i(()=>import("./2025-10-05.html-CY8bWQwo.js"),[]),meta:{_blog:{title:"AI日报：OpenAI回击马斯克窃密诉讼，指其恶意人肉员工; Sora 2惊现LLM推理能力; 金驰晋升普林斯顿终身副教授",author:"",date:"2025-10-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI回击马斯克窃密诉讼，指其恶意人肉员工</h3>
<p>xAI起诉OpenAI窃密，指控其有预谋挖角员工获取机密。OpenAI强硬回击，全面否认指控，称起诉是恐吓员工，招聘合法合规，未接触xAI机密，还指xAI恶意人肉离职员工。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9df47af35b23fbf8aab33be798de012d426ce0986aa2143ab3ce4f8b4715b9ebedb2eb86f0b&amp;idx=2&amp;mid=2247830251&amp;sn=035f1667f5a8543e4b57164b99bbe45f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI回击马斯克窃密诉讼，指其恶意人肉员工; Sora 2惊现LLM推理能力; 金驰晋升普林斯顿终身副教授"}}],["/posts/2025-10-06.html",{loader:()=>i(()=>import("./2025-10-06.html-Bry-r_KJ.js"),[]),meta:{_blog:{title:"AI日报：奥特曼揭秘ChatGPT诞生与AI未来; 中国AI芯片迎“华为时刻”，“去英伟达化”正当时; 奥特曼：感受不到GPT-5变强是你不够专业",author:"",date:"2025-10-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>奥特曼揭秘ChatGPT诞生与AI未来</h3>
<p>奥特曼称ChatGPT发展将加速，未来软件商业模式会变，多数现有公司难适应。他认为很多需关心他人的工作AI无法替代，投资者应探索新领域，还给出AI普惠全人类的方案。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0110e4eea5d186ea67822c9505bc99265d7c255c7ea764c3ad021d3d9ba6305e467523bd1b1&amp;idx=1&amp;mid=2652632304&amp;sn=d9107d5b97eb694e5fcfc7e63902e003#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：奥特曼揭秘ChatGPT诞生与AI未来; 中国AI芯片迎“华为时刻”，“去英伟达化”正当时; 奥特曼：感受不到GPT-5变强是你不够专业"}}],["/posts/2025-10-07.html",{loader:()=>i(()=>import("./2025-10-07.html-DrwGIAW5.js"),[]),meta:{_blog:{title:"AI日报：Anthropic发布Agent SDK，截胡OpenAI; 网友在《我的世界》手搓ChatGPT; 剑桥大神：MC里手搓出ChatGPT",author:"",date:"2025-10-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic发布Agent SDK，截胡OpenAI</h3>
<p>Anthropic在OpenAI Dev Day前抢先发布Claude Agent SDK，其工作流程独特，能构建多种智能体。它定位超编程工具，与OpenAI理念不同，前者专业路线，后者大众路线，胜负待察。<a href="https://mp.weixin.qq.com/s?__biz=MzA5MTIxNTY4MQ==&amp;chksm=8686d7e7f58b5f3642a5d95cf0128573896782bd1e0b802a9accda081b3201cb894f1eb37030&amp;idx=1&amp;mid=2461154852&amp;sn=0d0146f2d36bee5f489aab5da117961d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic发布Agent SDK，截胡OpenAI; 网友在《我的世界》手搓ChatGPT; 剑桥大神：MC里手搓出ChatGPT"}}],["/posts/2025-10-08.html",{loader:()=>i(()=>import("./2025-10-08.html-B9ipKO5X.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-10-08T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-10-09.html",{loader:()=>i(()=>import("./2025-10-09.html-BUTr59G1.js"),[]),meta:{_blog:{title:"AI日报：ChatGPT大神联手造“AI科学家”获3亿融资; OpenAI推开发者“全家桶”打造AI平台; Langchain回应OpenAI：不做拖拉拽工作流",author:"",date:"2025-10-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>ChatGPT大神联手造“AI科学家”获3亿融资</h3>
<p>OpenAI的Fedus与DeepMind的Cubuk成立Periodic Labs，获3亿美元种子轮融资。他们看到当前AI路径局限，要建自主实验室创造“AI科学家”，解决超导、半导体等领域问题，转向与物理世界互动。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cfd005593708e323c4eae6939a6c914310a9018421b3a5b30e7eabea56ab0425733d00c4daab&amp;idx=2&amp;mid=2247524806&amp;sn=6884c44a14d5878015058d457c37b041#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：ChatGPT大神联手造“AI科学家”获3亿融资; OpenAI推开发者“全家桶”打造AI平台; Langchain回应OpenAI：不做拖拉拽工作流"}}],["/posts/2025-10-10.html",{loader:()=>i(()=>import("./2025-10-10.html-CTRryDLY.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋：H-1B新规或筛掉“下一个英伟达”; Figure 03发布：家务全包，人形机器人前景被看好; OpenAI奥特曼：我不适合管公司",author:"",date:"2025-10-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋：H-1B新规或筛掉“下一个英伟达”</h3>
<p>美国出台H-1B签证新规，大幅提高费用与工资门槛。黄仁勋支持但担忧，称或不利初创企业、削弱美吸引力。也有教授反对，认为会损害美创新竞争力，新规或重塑人才格局。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f06e7cbe86a56e1a0c97094daa65a6e87d5833e86fd6268393cac8fded05cc1eeb7621dfb427&amp;idx=2&amp;mid=2652633151&amp;sn=8a3dba2cd7738908febffbc9d8ad5860#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋：H-1B新规或筛掉“下一个英伟达”; Figure 03发布：家务全包，人形机器人前景被看好; OpenAI奥特曼：我不适合管公司"}}],["/posts/2025-10-11.html",{loader:()=>i(()=>import("./2025-10-11.html-ClXliYvx.js"),[]),meta:{_blog:{title:"AI日报：甲子光年：AI“轰然成势，万象归一”; 苏昊或加盟复旦，具身智能迎拐点？; GB300超算救场，OpenAI算力争夺白热化",author:"",date:"2025-10-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>甲子光年：AI“轰然成势，万象归一”</h3>
<p>甲子光年作者称，AI发展非爆发而是累积，现多力量耦合“轰然成势”。“万象归一”指复杂世界共享底层逻辑。智库要参与构建“中国AI叙事”，推动产业秩序形成。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffcc3f3586e3fd3c5a529ae7240c7a181b958d3668da9f0eb7f1c18166a3965c828a3a21c635&amp;idx=1&amp;mid=2247546641&amp;sn=592f38c927032bc840830462acb5c635#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：甲子光年：AI“轰然成势，万象归一”; 苏昊或加盟复旦，具身智能迎拐点？; GB300超算救场，OpenAI算力争夺白热化"}}],["/posts/2025-10-12.html",{loader:()=>i(()=>import("./2025-10-12.html-t6SRpxdr.js"),[]),meta:{_blog:{title:"AI日报：拒15亿邀约，AI大神仍加入Meta; Oracle 推 MySQL AI，社区担忧供应商锁定; 库克截胡：苹果抢走马斯克盯上的AI公司",author:"",date:"2025-10-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>拒15亿邀约，AI大神仍加入Meta</h3>
<p>OpenAI前员工、Thinking Machines Lab联创Andrew Tulloch加入Meta。他曾是Meta 11年老员工，两月前拒绝小扎15亿美元邀约，如今入职原因成谜。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9c18e46537b8bf42260b75f12d26c27aac0f062a86d0b990ce9bda8bb684e3f89573b1163a5&amp;idx=1&amp;mid=2247831631&amp;sn=6531c6f42eb3054f7f264126d6880748#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：拒15亿邀约，AI大神仍加入Meta; Oracle 推 MySQL AI，社区担忧供应商锁定; 库克截胡：苹果抢走马斯克盯上的AI公司"}}],["/posts/2025-10-13.html",{loader:()=>i(()=>import("./2025-10-13.html-DjhvUfx5.js"),[]),meta:{_blog:{title:"AI日报：宾大教授用AI攻克14000种绝症; 谷歌Gemini 3.0来袭，前端或无需人类; 研究：AI创造力是架构副作用",author:"",date:"2025-10-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>宾大教授用AI攻克14000种绝症</h3>
<p>宾大教授David Fajgenbaum患罕见病自救成功后，创立Every Cure组织，用AI系统MATRIX在大量药病组合中挖掘疗法，已助多名患者，未来将公开预测结果，采用AI+人类模式攻克疾病。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f032440cb1279c3b65a54ead3963a457d7fc28001ef84c7f466ca5bc7a4aa88089171b0515a9&amp;idx=2&amp;mid=2652633752&amp;sn=9661483f62782ec815282a63bcc8e6b8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：宾大教授用AI攻克14000种绝症; 谷歌Gemini 3.0来袭，前端或无需人类; 研究：AI创造力是架构副作用"}}],["/posts/2025-10-14.html",{loader:()=>i(()=>import("./2025-10-14.html-BH85yCAG.js"),[]),meta:{_blog:{title:"AI日报：Sora2“复活”名人，家属强烈反对; OpenAI联手博通，九个月后量产首颗自研芯片; 硅谷反AI「起义」，拒用Cursor程序员被解雇",author:"",date:"2025-10-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Sora2“复活”名人，家属强烈反对</h3>
<p>Sora 2走红，有人用它生成已故名人视频，如迈克尔·杰克逊、罗宾·威廉姆斯。罗宾女儿等家属气愤反对，OpenAI称家属应有形象控制权，美影协要求其解决侵权问题。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e91a98d697483f109781020785e11f84834cf7bd340631c80f0fcf20ab9f0a5c4e45893e67c9&amp;idx=3&amp;mid=2247831976&amp;sn=e43b48ba8848b1ccb355b81c041d642d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Sora2“复活”名人，家属强烈反对; OpenAI联手博通，九个月后量产首颗自研芯片; 硅谷反AI「起义」，拒用Cursor程序员被解雇"}}],["/posts/2025-10-15.html",{loader:()=>i(()=>import("./2025-10-15.html-Buu1L91Z.js"),[]),meta:{_blog:{title:"AI日报：硅谷大会：5% AI Agent存活的5个共识; Windows 10 停服，国产 OS 迎发展契机？; 未来智能获亿元融资，剑指AI办公生态",author:"",date:"2025-10-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>硅谷大会：5% AI Agent存活的5个共识</h3>
<p>旧金山AI大会上，大佬称95%的AI Agent在生产环境失败，活下来的5%有5个共识，如做好上下文选择、重视安全信任等，还指出上下文可观测性等被低估的方向，强调架构层重要。<a href="https://mp.weixin.qq.com/s?__biz=MzkxNjcyNTk2NA==&amp;chksm=c0d8561f102147400a7d17f48cc331281e5e414027d086d7de8248ec3dc7c03e131dfc62084c&amp;idx=1&amp;mid=2247488409&amp;sn=a73da5336637845e3634a268e95996ca#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：硅谷大会：5% AI Agent存活的5个共识; Windows 10 停服，国产 OS 迎发展契机？; 未来智能获亿元融资，剑指AI办公生态"}}],["/posts/2025-10-16.html",{loader:()=>i(()=>import("./2025-10-16.html-CQShioT1.js"),[]),meta:{_blog:{title:"AI日报：骆薇薇：英诺赛科成全球氮化镓芯片王者; 中国厂商包揽开源模型TOP5; 蚂蚁专家谈AI中间件发展与挑战",author:"",date:"2025-10-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>骆薇薇：英诺赛科成全球氮化镓芯片王者</h3>
<p>美籍华人骆薇薇回国创立英诺赛科，选IDM模式造8英寸晶圆。公司攻克技术难题量产芯片，应用于多领域，营收增长。虽遭国外阻击，但打赢官司走向全球，目标掌握技术话语权。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=9741f0ee09a9fbca6e45b8fb18dd636cdefae5356d3075f2332655302bc6f93119149dd6f4fb&amp;idx=1&amp;mid=2247653156&amp;sn=67b0ac41ccf4189a9593e0a34d2b018e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：骆薇薇：英诺赛科成全球氮化镓芯片王者; 中国厂商包揽开源模型TOP5; 蚂蚁专家谈AI中间件发展与挑战"}}],["/posts/2025-10-17.html",{loader:()=>i(()=>import("./2025-10-17.html-9y13e-Ie.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-10-17T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-10-18.html",{loader:()=>i(()=>import("./2025-10-18.html-Bv_ntvoA.js"),[]),meta:{_blog:{title:"AI日报：AI产品：通用停滞，垂直赛道成新解法; Andrej Karpathy：AGI 十年后，将带来 2%GDP 增长; 报告：AI泡沫与商机并存",author:"",date:"2025-10-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI产品：通用停滞，垂直赛道成新解法</h3>
<p>量子位智库：新一季度「AI 100」榜单显示，Web端AI产品增长停滞，头部下滑；APP端中腰部产品崛起。Agent产品用户增长亮眼，未来桌面端和Web端定位将进一步区分。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9ab8b4da546a4d23fc736b724f729a3dd8db8499ecd0fee96e779e63e62aad481e8f5633e42&amp;idx=1&amp;mid=2247833810&amp;sn=30a365a320dac05836f3b19d262a8327#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI产品：通用停滞，垂直赛道成新解法; Andrej Karpathy：AGI 十年后，将带来 2%GDP 增长; 报告：AI泡沫与商机并存"}}],["/posts/2025-10-19.html",{loader:()=>i(()=>import("./2025-10-19.html-CYgxJP2y.js"),[]),meta:{_blog:{title:"AI日报：大厂角逐，AI生活助手能否成新刚需？; GPT - 5破难题，陶哲轩：AI重塑数学研究; 英伟达最强Blackwell芯片首次「美国造」",author:"",date:"2025-10-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>大厂角逐，AI生活助手能否成新刚需？</h3>
<p>今年国内互联网大厂纷纷入局AI生活助手赛道，腾讯、阿里、美团、京东、滴滴各有特色。当前AI应用使用时长和留存率低，而AI生活助手或能过滤信息、助用户缩短决策链路。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85b45240b2a098148a92560b4782e7ddd7e4257d30edb5c906d222f180ffba8ed0178776e35e&amp;idx=1&amp;mid=2650996424&amp;sn=cd5884320300ee2d8357897b39001cb8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：大厂角逐，AI生活助手能否成新刚需？; GPT - 5破难题，陶哲轩：AI重塑数学研究; 英伟达最强Blackwell芯片首次「美国造」"}}],["/posts/2025-10-20.html",{loader:()=>i(()=>import("./2025-10-20.html-C6G5LFyS.js"),[]),meta:{_blog:{title:"AI日报：谷歌Gemini 3.0上线实测，GPT - 5被比下去; 马斯克邀卡帕西编程对决，合作与否待察; RAG已死？业界观点大碰撞",author:"",date:"2025-10-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌Gemini 3.0上线实测，GPT - 5被比下去</h3>
<p>新智元报道：谷歌Gemini 3.0疑似上线LMArena，马甲被扒。实测它能精确看表，GPT - 5却乱答；SVG测试有进步；还能作曲。但AI评测方式老套，期待新玩法。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f05c6573c3d665272c72d6aa12cccc3f90c7766a0a1a781166d65b026bb0dae5e54629d1b43c&amp;idx=1&amp;mid=2652636231&amp;sn=516d7e82851ee088aeca3c61156154e7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌Gemini 3.0上线实测，GPT - 5被比下去; 马斯克邀卡帕西编程对决，合作与否待察; RAG已死？业界观点大碰撞"}}],["/posts/2025-10-21.html",{loader:()=>i(()=>import("./2025-10-21.html-0drv1Dg7.js"),[]),meta:{_blog:{title:"AI日报：OpenAI总裁：内部抢算力抢到发疯; Karpathy：AGI 仍需十年，强化学习很糟糕; 甲骨文推超算成OpenAI算力核心",author:"",date:"2025-10-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI总裁：内部抢算力抢到发疯</h3>
<p>OpenAI总裁Greg Brockman自曝，公司面临绝对算力稀缺，内部资源争夺严重。算力是创新根本，但资源有限致诸多产品难发布。公司有分配机制，却难平衡各团队需求，算力成AI发展关键。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e92f93f720f3662e666a2388a9863b8001481c7df2567c8270a1d572d46d98458e53367d5965&amp;idx=3&amp;mid=2247834432&amp;sn=ba869aea66384c8710656745527b33a1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI总裁：内部抢算力抢到发疯; Karpathy：AGI 仍需十年，强化学习很糟糕; 甲骨文推超算成OpenAI算力核心"}}],["/posts/2025-10-22.html",{loader:()=>i(()=>import("./2025-10-22.html-BS8ppmNe.js"),[]),meta:{_blog:{title:"AI日报：美团年会：大咖共探机器人与具身智能; Karpathy、马斯克热议 AI 输入输出新趋势; 前Meta大神创业，PokeeResearch - 7B刷新SOTA",author:"",date:"2025-10-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>美团年会：大咖共探机器人与具身智能</h3>
<p>2025美团机器人研究院学术年会大咖云集。毛一年展示美团机器人进展，李一帆称机器人是中国机遇，王潜指出具身智能是基础模型。圆桌讨论围绕机器人原理、软硬件、数据与模型等展开。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e96e78ecb38cf06d1637927232275ea0078f57e7da4b6c9c6d48ea37c1ce36f9728858154c3a&amp;idx=1&amp;mid=2247834628&amp;sn=9a08df6f1a8ee6fda5502aa4a91e9c6f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：美团年会：大咖共探机器人与具身智能; Karpathy、马斯克热议 AI 输入输出新趋势; 前Meta大神创业，PokeeResearch - 7B刷新SOTA"}}],["/posts/2025-10-23.html",{loader:()=>i(()=>import("./2025-10-23.html-D4E53PvA.js"),[]),meta:{_blog:{title:"AI日报：Meta AI大裁员，FAIR核心人物或离开; Karpathy盛赞DeepSeek - OCR，Claude Code助力跑通模型; 谷歌量子AI超算13000倍，登Nature",author:"",date:"2025-10-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta AI大裁员，FAIR核心人物或离开</h3>
<p>Meta在AI部门裁员约600人，波及FAIR等团队。FAIR研究科学家总监田渊栋或离职，Meta正从开放式基础研究转向‘超级智能’，Lecun辞职威胁渐成现实。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=853280141dfd11f6bfc4a4394d408b5eed2a7b7900abf44d5393040143a8349cf499348d4ced&amp;idx=1&amp;mid=2650997242&amp;sn=d45d161544a689144ed8c85b4e87dd18#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta AI大裁员，FAIR核心人物或离开; Karpathy盛赞DeepSeek - OCR，Claude Code助力跑通模型; 谷歌量子AI超算13000倍，登Nature"}}],["/posts/2025-10-24.html",{loader:()=>i(()=>import("./2025-10-24.html-COrS3ElB.js"),[]),meta:{_blog:{title:"AI日报：Meta疯狂裁员，田渊栋等大佬遭殃; Meta裁员，OpenAI浏览器遭差评; Meta AI大裁员，田渊栋等600人被裁",author:"",date:"2025-10-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta疯狂裁员，田渊栋等大佬遭殃</h3>
<p>Meta裁员风暴不断扩散，十年元老田渊栋等被裁，他曾成果亮眼。刚入职的华人博士也遭殃。此外，Meta用AI取代人工审核，引发员工对算法能否取代人判断的担忧。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f023184fb127de67d1b315d7821dc1dc3704b96eb90e7f0ce1601084f6eec391aa328dede9b0&amp;idx=1&amp;mid=2652638319&amp;sn=aee6a23fa56f8e0a67e3b8fd2072b5e6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta疯狂裁员，田渊栋等大佬遭殃; Meta裁员，OpenAI浏览器遭差评; Meta AI大裁员，田渊栋等600人被裁"}}],["/posts/2025-10-25.html",{loader:()=>i(()=>import("./2025-10-25.html-BXPC5-c0.js"),[]),meta:{_blog:{title:"AI日报：OpenAI Atlas：谷歌搜索广告业务的致命威胁; Llion Jones：受够Transformer，AI创新需突破; Transformer之父：是时候放弃Transfor",author:"",date:"2025-10-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI Atlas：谷歌搜索广告业务的致命威胁</h3>
<p>OpenAI推出Atlas浏览器争夺互联网入口，谷歌股价应声下跌。谷歌靠Chrome引流做搜索广告盈利，Atlas以‘回答执行’替代搜索，或让谷歌广告模式失效，谷歌必将全方位反击。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f00d8207c6e9cb85dfb01f8e607c57ee0443c9cd627d66815f5971bc0b3008bf98bcff321537&amp;idx=1&amp;mid=2652638379&amp;sn=94d85609021d5e98e6efd6efc7ed2faa#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI Atlas：谷歌搜索广告业务的致命威胁; Llion Jones：受够Transformer，AI创新需突破; Transformer之父：是时候放弃Transfor"}}],["/posts/2025-10-26.html",{loader:()=>i(()=>import("./2025-10-26.html-71UDB1Fz.js"),[]),meta:{_blog:{title:"AI日报：AI编程战国：Cursor狂飙，Anthropic开战; Yoshua Bengio成百万引用量首人！; 智元机器人赛：清华夺冠，华南理工单人获亚",author:"",date:"2025-10-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI编程战国：Cursor狂飙，Anthropic开战</h3>
<p>生成式AI让软件开发市场爆发，全球开发者年经济贡献达3万亿美元。Cursor等初创公司崛起，AI编程有新流程，开发者工作改变，历史证明技术超级周期利于初创公司。<a href="https://mp.weixin.qq.com/s?__biz=Mzk0MTYzMzMxMA==&amp;chksm=c32891bdf466e839d2d746860374555b349310154cd82e1c8f3d3905b89b9c13ec878eaf9b0f&amp;idx=1&amp;mid=2247498344&amp;sn=2433d55402610ca5ae3ff14be2166d8b#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI编程战国：Cursor狂飙，Anthropic开战; Yoshua Bengio成百万引用量首人！; 智元机器人赛：清华夺冠，华南理工单人获亚"}}],["/posts/2025-10-27.html",{loader:()=>i(()=>import("./2025-10-27.html-BCU3ijZ_.js"),[]),meta:{_blog:{title:"AI日报：日本数据中心：AI发展与能源困境的博弈; OpenAI盯上AI音乐，Suno危矣; 全国首部AI智能体评估标准征集起草方",author:"",date:"2025-10-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>日本数据中心：AI发展与能源困境的博弈</h3>
<p>日本通信巨头与美企合资建数据中心，承载AI战略愿景。但生成式AI让数据中心能耗大增，与环保目标冲突。日本面临能源结构困局，在发展AI与碳中和间艰难抉择，需技术创新和制度改革破局。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=9765f543d1b8d501bc724ebe523893fe9f466dc9cabceedd5b0996246abde27b495094e6bdf8&amp;idx=2&amp;mid=2247653277&amp;sn=dd23af485e1c283db46225dbf45cb454#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：日本数据中心：AI发展与能源困境的博弈; OpenAI盯上AI音乐，Suno危矣; 全国首部AI智能体评估标准征集起草方"}}],["/posts/2025-10-28.html",{loader:()=>i(()=>import("./2025-10-28.html-CCakAMyC.js"),[]),meta:{_blog:{title:"AI日报：GTLC成都站：AI应用与企业转型盛宴; 特斯拉VP：端到端是自动驾驶未来; 汇丰科技25年：扎根中国加速金融创新",author:"",date:"2025-10-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>GTLC成都站：AI应用与企业转型盛宴</h3>
<p>10月25日GTLC成都站圆满举办，邀请嘉宾分享。龚银拆解AI时代企业转型方法论，华润啤酒叶宁分享智能化建设策略，多位嘉宾围绕不同领域分享，为行业发展提供参考。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa56116dd6a8be89b9663187b1ac5d21a04a16500c70d85faa2d4e0a4274d4f0d11feaa58611&amp;idx=3&amp;mid=2247647398&amp;sn=deada9e9b385ff9176d353d4d6062d9c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：GTLC成都站：AI应用与企业转型盛宴; 特斯拉VP：端到端是自动驾驶未来; 汇丰科技25年：扎根中国加速金融创新"}}],["/posts/2025-10-29.html",{loader:()=>i(()=>import("./2025-10-29.html-CRuHQd_C.js"),[]),meta:{_blog:{title:"AI日报：琶洲模方：AI时代创新沙盒引领变革; 老黄演讲：英伟达布局 AI 多领域; 黄仁勋GTC演讲，英伟达市值逼近5万亿",author:"",date:"2025-10-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>琶洲模方：AI时代创新沙盒引领变革</h3>
<p>甲子光年：琶洲模方打造“创新沙盒”，以“一中心四平台”体系对抗技术黑盒。入驻企业在此成长，如芯宠工场、智动未来等。它为创业者提供资源，助其落地技术、找到盈利路径。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ff1f4d2cdf949a9de8f556d3a50f5b156b3d20e2d7d5c928dbebf275b4dfaa3436c00f22663f&amp;idx=1&amp;mid=2247547073&amp;sn=0df6f9894083ce7c91a649fc72c7ad6a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：琶洲模方：AI时代创新沙盒引领变革; 老黄演讲：英伟达布局 AI 多领域; 黄仁勋GTC演讲，英伟达市值逼近5万亿"}}],["/posts/2025-10-30.html",{loader:()=>i(()=>import("./2025-10-30.html-ppO23iTB.js"),[]),meta:{_blog:{title:"AI日报：英伟达Thor跳票，国产车企自研加速; 百度阿里凭全栈能力瓜分AI云市场; 中国AI：烧钱非关键，场景驱动破局",author:"",date:"2025-10-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达Thor跳票，国产车企自研加速</h3>
<p>英伟达Thor芯片多次跳票、性能缩水，打乱小鹏、理想等车企规划，车企被迫回调旧方案或自研。同时，为国产芯片企业带来机遇，推动智驾芯片市场走向多元竞争，重构竞争范式。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=976ed5fd351c6a8707445cae005706fbe9a9c8cc63237b28e9097d301e8d7bd5c9ca86a6f935&amp;idx=2&amp;mid=2247653334&amp;sn=2569990fdd7220789894b87aac1d5ba8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英伟达Thor跳票，国产车企自研加速; 百度阿里凭全栈能力瓜分AI云市场; 中国AI：烧钱非关键，场景驱动破局"}}],["/posts/2025-10-31.html",{loader:()=>i(()=>import("./2025-10-31.html-C8aY6VRV.js"),[]),meta:{_blog:{title:"AI日报：OpenAI发布新Agent及Altas架构; 存储涨价潮来袭，AI催生“国产替代”机遇; Cursor联创离职，声明仅72个单词",author:"",date:"2025-10-31T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-10-31 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI发布新Agent及Altas架构</h3>
<p>OpenAI发布新AI Agent Aardvark，可找代码漏洞，测试发现92%已知漏洞，仅对私有Beta用户。还公布Altas架构，启动快但维护成本高，是进程隔离与IPC通信的应用。<a href="https://mp.weixin.qq.com/s?__biz=MzkxNjcyNTk2NA==&amp;chksm=c069e224bc6194be0077ae97157003e235bd0986433469f89179e9dd603baea0b194ba4022e4&amp;idx=1&amp;mid=2247488464&amp;sn=80ba5cf26dad86de288283786d0495ce#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI发布新Agent及Altas架构; 存储涨价潮来袭，AI催生“国产替代”机遇; Cursor联创离职，声明仅72个单词"}}],["/posts/2025-11-01.html",{loader:()=>i(()=>import("./2025-11-01.html-hKn42LQv.js"),[]),meta:{_blog:{title:"AI日报：Hugging Face创始人与小红书高管谈开源与AI; MiniMax M2发布，成开源模型第一; 英伟达拟10亿美元投资AI编码创企Poolside",author:"",date:"2025-11-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Hugging Face创始人与小红书高管谈开源与AI</h3>
<p>小红书技术副总裁凯奇、语音负责人风龙与Hugging Face创始人Thomas Wolf认为，开源推动技术发展，AGI虽会到来但有挑战，技术人核心竞争力转变，AI让非技术者也能指挥计算机。<a href="https://mp.weixin.qq.com/s?__biz=Mzk0MDQyNTY4Mw==&amp;chksm=c3ee84e8c8485bba35f78ae268dec318b1a92613abd6e76de1c4aa002a4173a1c4fb511b7b58&amp;idx=1&amp;mid=2247495513&amp;sn=8d2a4c184f43db305c07d9085811f4b4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Hugging Face创始人与小红书高管谈开源与AI; MiniMax M2发布，成开源模型第一; 英伟达拟10亿美元投资AI编码创企Poolside"}}],["/posts/2025-11-02.html",{loader:()=>i(()=>import("./2025-11-02.html-DKEqSV8O.js"),[]),meta:{_blog:{title:"AI日报：AAAI顶会评审乱象：AI侵蚀学术信任; OpenAI投资的家用人形机器人NEO开售; arXiv新规：综述论文需先经同行评审",author:"",date:"2025-11-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AAAI顶会评审乱象：AI侵蚀学术信任</h3>
<p>一位AAAI 2026审稿人爆料评审流程混乱，好论文被拒、弱论文晋级，还有疑似“关系稿”。AAAI启用AI辅助审稿，虽提升效率，但让评审更不可控，侵蚀学术信任，引发对评审机制的质疑。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f06e3179aa2be98b981046fbda9d008ee395645b0715ad82e781f57593541bca53da136291ec&amp;idx=2&amp;mid=2652640934&amp;sn=3917cff2570cc4ae3162c8ca83a99cbd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AAAI顶会评审乱象：AI侵蚀学术信任; OpenAI投资的家用人形机器人NEO开售; arXiv新规：综述论文需先经同行评审"}}],["/posts/2025-11-03.html",{loader:()=>i(()=>import("./2025-11-03.html-DlXOeYeQ.js"),[]),meta:{_blog:{title:"AI日报：奥特曼与纳德拉：OpenAI重组后押注AI新范式; Ilya证词曝光OpenAI罢免Altman内幕; 奥特曼纳德拉揭秘OpenAI合作与未来路线",author:"",date:"2025-11-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>奥特曼与纳德拉：OpenAI重组后押注AI新范式</h3>
<p>奥特曼与纳德拉在OpenAI重组后对谈，押注从App到Agent迁移与Copilot落地。新协议让OpenAI完成重组兼顾盈利与公益，Azure独家部署模型，双方合作重塑软件范式，引发人机交互变革。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0f85e1e3a1535e888bdad81fbccad59daf32aba5f643e57b0974fe4428c6b6aaf52f293dac3&amp;idx=1&amp;mid=2652641111&amp;sn=a2caff63441ae0ef377ac2cc248276bc#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：奥特曼与纳德拉：OpenAI重组后押注AI新范式; Ilya证词曝光OpenAI罢免Altman内幕; 奥特曼纳德拉揭秘OpenAI合作与未来路线"}}],["/posts/2025-11-04.html",{loader:()=>i(()=>import("./2025-11-04.html-tZZSZ4Lh.js"),[]),meta:{_blog:{title:"AI日报：英伟达：H100 GPU首入太空，太空数据中心要来了？; 英特尔或收SambaNova，陈立武身份引关注; 马斯克与奥特曼新口水战，诉讼持续升级",author:"",date:"2025-11-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达：H100 GPU首入太空，太空数据中心要来了？</h3>
<p>11月2日英伟达把H100 GPU送上太空。Starcloud公司认为太空数据中心能源成本低、少排温室气体，未来或大规模部署。还计划明年送更强数据中心入轨，2030年代初建40兆瓦数据中心。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=8503b1db1310c4b37710d25c80d2708a79c1d98c44fbd9b4f0c4312c26520d9f595b24644cbc&amp;idx=1&amp;mid=2650999816&amp;sn=81da5b5b7cbbf5e2d6328c89c7e6fef4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英伟达：H100 GPU首入太空，太空数据中心要来了？; 英特尔或收SambaNova，陈立武身份引关注; 马斯克与奥特曼新口水战，诉讼持续升级"}}],["/posts/2025-11-05.html",{loader:()=>i(()=>import("./2025-11-05.html-Cns6q2vp.js"),[]),meta:{_blog:{title:"AI日报：花叔：AI时代执行类工作易被取代; 英伟达5万亿，寒武纪们估值几何？; 谷歌曝光太空AI计划，欲建“AI版星链”",author:"",date:"2025-11-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>花叔：AI时代执行类工作易被取代</h3>
<p>花叔解读研究称，AI非大规模失业主因，执行类工作下降、决策类相对安全，层级越高受冲击越小。如创意执行岗下跌，AI基建岗增长，软件工程师等岗位较稳。建议主动用AI赋能自己。<a href="https://mp.weixin.qq.com/s?__biz=Mzg2OTA1OTAxNA==&amp;chksm=cfc227a97abb3ddf550c7561fa9ba3a650923f6ce0f645e4b20787334248958dae1fcb002b6d&amp;idx=1&amp;mid=2247487190&amp;sn=2299e4568b9c2907ad2d5e22172f5280#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：花叔：AI时代执行类工作易被取代; 英伟达5万亿，寒武纪们估值几何？; 谷歌曝光太空AI计划，欲建“AI版星链”"}}],["/posts/2025-11-07.html",{loader:()=>i(()=>import("./2025-11-07.html-CRC7muNd.js"),[]),meta:{_blog:{title:"AI日报：Anthropic Skills：Claude能力扩展新玩法; 科大讯飞：让AI告别参数内卷，更懂你！; AI黑产肆虐，网商银行安全团队力战",author:"",date:"2025-11-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic Skills：Claude能力扩展新玩法</h3>
<p>Anthropic 推出 Skills 功能扩展 Claude 能力，覆盖多应用场景。它强调透明可审计，与 GPTs 等不同。开发者称赞其设计，技术主管称实现智能到专业飞跃，有人关注规模化扩展问题。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc7b389c76b5d9e1e118b018b2954b4004de6688271fb89c4433b10875ac405b783fec4c8a96&amp;idx=3&amp;mid=2651262386&amp;sn=9f370ad9b64cf789e8e71fd395c58e38#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic Skills：Claude能力扩展新玩法; 科大讯飞：让AI告别参数内卷，更懂你！; AI黑产肆虐，网商银行安全团队力战"}}],["/posts/2025-11-08.html",{loader:()=>i(()=>import("./2025-11-08.html-D2z0GDoX.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋盛赞中国AI，藏着英伟达野“芯”; 科大讯飞发布全国产算力AI大模型; 强化学习教父：GenAI时代将结束",author:"",date:"2025-11-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋盛赞中国AI，藏着英伟达野“芯”</h3>
<p>英伟达CEO黄仁勋多次批评美出口管制，称中国将赢AI竞赛。其呼吁是为自身商业利益和技术垄断。若芯片入华或抑制国产发展，中国应掌握核心技术。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=9791c7b09d5d373924e8d8d07e93e494cb2457e482dd312007e1c3a7dadc0470a44d5d546929&amp;idx=1&amp;mid=2247653608&amp;sn=3515f7db10d266b939c454dbaddc6a56#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋盛赞中国AI，藏着英伟达野“芯”; 科大讯飞发布全国产算力AI大模型; 强化学习教父：GenAI时代将结束"}}],["/posts/2025-11-09.html",{loader:()=>i(()=>import("./2025-11-09.html-i4u5yuyA.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-11-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-11-10.html",{loader:()=>i(()=>import("./2025-11-10.html-B2-dmiQQ.js"),[]),meta:{_blog:{title:"AI日报：AAAI 2026录用揭晓，审稿引争议; AI炮制失踪故事，网友上头真假难辨; 银河通用DexNDM：让机器人“手到擒来”",author:"",date:"2025-11-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AAAI 2026录用揭晓，审稿引争议</h3>
<p>AAAI 2026录用结果揭晓，投稿23,680篇，录用率17.6%。北大顾怿洋、南洋理工加小俊等研究员成果颇丰。但Reddit上有人质疑审稿过程，称存在‘关系户’抬分现象。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0055191a7908ced6fc4543d68c61eb32b99a443f7e5d58511b32e80aee3b5a0e05ca2619233&amp;idx=1&amp;mid=2652643627&amp;sn=6887dbda64d7b14599d683940341b5dd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AAAI 2026录用揭晓，审稿引争议; AI炮制失踪故事，网友上头真假难辨; 银河通用DexNDM：让机器人“手到擒来”"}}],["/posts/2025-11-11.html",{loader:()=>i(()=>import("./2025-11-11.html-433BA8ko.js"),[]),meta:{_blog:{title:"AI日报：闪迪涨50%，多家巨头芯片市场有新动作; 百度黑客松：AI开发门槛降，创意涌现; OpenAI挖走英特尔CTO布局算力",author:"",date:"2025-11-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>闪迪涨50%，多家巨头芯片市场有新动作</h3>
<p>闪迪：上调NAND闪存合约价50%，供不应求至2026年底，数据中心将成最大市场；英伟达黄仁勋：芯片需求强劲；OpenAI：呼吁美政府扩大芯片法案税收抵免范围。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=972bcc291735b31eebc825bafc81394e4b5bde57706264a6c596debaa9ab257d66393c447f16&amp;idx=4&amp;mid=2247653629&amp;sn=db486371470aa90b6a52837135adf42c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：闪迪涨50%，多家巨头芯片市场有新动作; 百度黑客松：AI开发门槛降，创意涌现; OpenAI挖走英特尔CTO布局算力"}}],["/posts/2025-11-12.html",{loader:()=>i(()=>import("./2025-11-12.html-CKwmqZAD.js"),[]),meta:{_blog:{title:"AI日报：LeCun与小扎决裂，离Meta投身世界模型创业; 安谋科技：大会展示AI多领域成果; NVIDIA OmniVinci性能强，却因‘假开源’被骂",author:"",date:"2025-11-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>LeCun与小扎决裂，离Meta投身世界模型创业</h3>
<p>FT消息，65岁图灵奖得主LeCun将离Meta创业，专注「世界模型」。他认为LLM无法通往AGI，而Meta战略转向快速推产品，与他理念不合，其长期领导的FAIR被边缘化。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0be19897af3fce9bd96877e42c7f674828c63d554346869020d1757a35fef6d46688297c340&amp;idx=1&amp;mid=2652644129&amp;sn=6a662f575f6aafcb001e584bfd2cad95#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：LeCun与小扎决裂，离Meta投身世界模型创业; 安谋科技：大会展示AI多领域成果; NVIDIA OmniVinci性能强，却因‘假开源’被骂"}}],["/posts/2025-11-13.html",{loader:()=>i(()=>import("./2025-11-13.html-QGwCNTTG.js"),[]),meta:{_blog:{title:"AI日报：点验证码？其实在给AI免费打工！; Anthropic：MCP或将被弃用; GitHub推AgentHQ，Copilot生态再升级",author:"",date:"2025-11-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>点验证码？其实在给AI免费打工！</h3>
<p>验证码从文本到图像，用户点选时在为AI免费打工，如谷歌让网民转录资料、为自动驾驶项目助力。如今攻防激烈，未来验证码或利用AI易被对抗性样本欺骗的弱点创新。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=852ff98a74ee60d8a15d4c06ac5ec632ea2363c00dd37e7cf31b3b9dd09628ec27b69ba0beac&amp;idx=2&amp;mid=2651001296&amp;sn=f41267192c7f92865f25e290458557ad#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：点验证码？其实在给AI免费打工！; Anthropic：MCP或将被弃用; GitHub推AgentHQ，Copilot生态再升级"}}],["/posts/2025-11-14.html",{loader:()=>i(()=>import("./2025-11-14.html-tpgf94a0.js"),[]),meta:{_blog:{title:"AI日报：斯坦福博士出走xAI，押注AI共情力; 科大讯飞：为中国AI商业化“托底”; 宾大教授：AI正引发隐形阶层战",author:"",date:"2025-11-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>斯坦福博士出走xAI，押注AI共情力</h3>
<p>斯坦福博士Zelikman离开xAI创立Humans&amp;，以40亿美元估值筹10亿打造有「情感智能」模型。他认为现有模型虽强大却冷漠，AI应学会理解人，资本也看好「情感AI」。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f08f5414c9084aa3b7e5b5ade01e5a8269cc4ab2db8b14eacd63bae5a75ae0bff2729270b6a1&amp;idx=3&amp;mid=2652644964&amp;sn=fb2111378fd7dd315e80298eb01d76c0#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：斯坦福博士出走xAI，押注AI共情力; 科大讯飞：为中国AI商业化“托底”; 宾大教授：AI正引发隐形阶层战"}}],["/posts/2025-11-15.html",{loader:()=>i(()=>import("./2025-11-15.html-C5HdXCv4.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-11-15T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-11-16.html",{loader:()=>i(()=>import("./2025-11-16.html-BlJGhi-T.js"),[]),meta:{_blog:{title:"AI日报：SIGGRAPH Asia 2025香港举办，见证中国图形十年跨越; 谷歌嵌套学习引争议，LLM 聚焦记忆改善; Altman否认救助，OpenAI信件却“打脸”",author:"",date:"2025-11-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>SIGGRAPH Asia 2025香港举办，见证中国图形十年跨越</h3>
<p>陈宝权表示，2014 - 2025这十年中国图形领域实现跨越，从跟跑变为引领。2025年香港会议是展示成果的机会，还能促进国际交流，连接学术与产业，千万别错过。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f02cf2c6e1c4af9f3416242dd19fb6c623f0d67c58aa44205afd4904fdcc423453c7a1761236&amp;idx=1&amp;mid=2652645490&amp;sn=5a7b732743ab21cc359d005edd338709#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：SIGGRAPH Asia 2025香港举办，见证中国图形十年跨越; 谷歌嵌套学习引争议，LLM 聚焦记忆改善; Altman否认救助，OpenAI信件却“打脸”"}}],["/posts/2025-11-17.html",{loader:()=>i(()=>import("./2025-11-17.html-DzaifPo0.js"),[]),meta:{_blog:{title:"AI日报：2025 - 2027年存储芯片市场走势分析; 库克或明年退位，苹果AI落后急换帅; ICLR 2026：21%审稿意见竟由AI生成",author:"",date:"2025-11-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025 - 2027年存储芯片市场走势分析</h3>
<p>2025 - 2027年存储芯片市场变革大。DRAM受AI驱动价格涨、缺口大，DDR5成主流；NAND需求结构增长，产能利用率提升。技术革新多，中国厂商崛起，地缘政治影响格局。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=9750050ae246e3b75e04def173347bde04bad792fcedb0b1062979fc7ea95b19574abc6c4ed1&amp;idx=4&amp;mid=2247653687&amp;sn=da2f6db6b6aff02c7cac7bf6a260ac55#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025 - 2027年存储芯片市场走势分析; 库克或明年退位，苹果AI落后急换帅; ICLR 2026：21%审稿意见竟由AI生成"}}],["/posts/2025-11-19.html",{loader:()=>i(()=>import("./2025-11-19.html-BlWK5Elg.js"),[]),meta:{_blog:{title:"AI日报：微软修复 ASP.NET Core 9.9 分严重漏洞; 微博15亿参数模型数学能力超DeepSeek-R1; 马斯克Grok 4.1上线，登顶LMArena直逼GPT-5.1",author:"",date:"2025-11-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微软修复 ASP.NET Core 9.9 分严重漏洞</h3>
<p>微软：修补 ASP.NET Core 关键漏洞 CVE-2025-55315，CVSS 9.9 分。此漏洞存在多版本，攻击者可绕过安全特性，或致权限提升等，建议开发人员升级到修复版本。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcd9852eba3d7a04ee834b77f71632be96720aab4634b7176c3b339e69f72850d12bfbe72016&amp;idx=4&amp;mid=2651263429&amp;sn=92536830910ed4564750afa5ffb51d13#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：微软修复 ASP.NET Core 9.9 分严重漏洞; 微博15亿参数模型数学能力超DeepSeek-R1; 马斯克Grok 4.1上线，登顶LMArena直逼GPT-5.1"}}],["/posts/2025-11-20.html",{loader:()=>i(()=>import("./2025-11-20.html-Cm1Uahqv.js"),[]),meta:{_blog:{title:"AI日报：Yann LeCun离职Meta，创业瞄准AMI; 马斯克：AI将让会议成过去式; 朱啸虎投资AI眼镜公司再获融资",author:"",date:"2025-11-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Yann LeCun离职Meta，创业瞄准AMI</h3>
<p>Yann LeCun：离开Meta创业，新公司聚焦高级机器智能AMI。他不满LLM无法理解物理世界，要推动AI革命，用世界模型让机器真正理解世界。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=8526f86198919bf00822f660e5f287c6d1d85524ae03bd791ed16007e849ba6874d9d1211c0a&amp;idx=1&amp;mid=2651002688&amp;sn=557785b2a67da7503182c392ccd62ad4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Yann LeCun离职Meta，创业瞄准AMI; 马斯克：AI将让会议成过去式; 朱啸虎投资AI眼镜公司再获融资"}}],["/posts/2025-11-21.html",{loader:()=>i(()=>import("./2025-11-21.html-B36P59Sp.js"),[]),meta:{_blog:{title:"AI日报：图灵奖大佬 LeCun 离职 Meta 投身 AMI; 周志华当选中科院院士，AI界添大咖！; 哈萨比斯携谷歌Gemini 3逆袭AI赛场",author:"",date:"2025-11-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>图灵奖大佬 LeCun 离职 Meta 投身 AMI</h3>
<p>图灵奖大佬 Yann LeCun：年底从 Meta 离职创业做 AMI，因与 Meta 理念不合。他反感 LLM，认为其是工程活，要基于“世界模型”发展下一代 AI，未来十年或接近人类智能。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa52e302849c664e7591522d0ac50aa36de063b3d33bb4b3e78f5137a680cbe5f7da3463d107&amp;idx=1&amp;mid=2247649313&amp;sn=c430d02492e395d67c791d027e5a87bc#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：图灵奖大佬 LeCun 离职 Meta 投身 AMI; 周志华当选中科院院士，AI界添大咖！; 哈萨比斯携谷歌Gemini 3逆袭AI赛场"}}],["/posts/2025-11-22.html",{loader:()=>i(()=>import("./2025-11-22.html-Qy22OYvO.js"),[]),meta:{_blog:{title:"AI日报：首批人形机器人，已有公司倒闭; 从云端到本地，Local AI时代还有多远？; 谷歌24亿美元“复制”的IDE，体验差问题多",author:"",date:"2025-11-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>首批人形机器人，已有公司倒闭</h3>
<p>融中财经吕敬之指出，人形机器人赛道有倒闭现象，如K - Scale Labs。目前面临技术、成本、供应链等难题，不过人形有通用接口优势，未来在夜班补位等场景潜力大。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97340a08ec9dea60c291354954855bf52f07feb08c844949a55d9d19cd88355708b5192f9a82&amp;idx=2&amp;mid=2247653869&amp;sn=0ffbfece273471868f7fec22445e8fa2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：首批人形机器人，已有公司倒闭; 从云端到本地，Local AI时代还有多远？; 谷歌24亿美元“复制”的IDE，体验差问题多"}}],["/posts/2025-11-23.html",{loader:()=>i(()=>import("./2025-11-23.html-CwHZN5R4.js"),[]),meta:{_blog:{title:"AI日报：谷歌Gemini 3吊打GPT - 5，重回AI王座; 英特尔：坚持代工，Intel 18A 是未来基石; Grok狂捧马斯克，引发荒诞闹剧",author:"",date:"2025-11-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌Gemini 3吊打GPT - 5，重回AI王座</h3>
<p>谷歌携Gemini 3等产品逆袭，超越OpenAI。创始人布林回归打破僵局，催化项目；CEO劈柴推动「AI优先」；自研TPU保障算力，助谷歌重回AI霸主之位。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f069ba0789820a22e726ea114f6d50597261d52425a3b7d96b0fdcfedde6123a180114fe99da&amp;idx=1&amp;mid=2652647927&amp;sn=94f3e60d4675938b4da6f778e530a80d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌Gemini 3吊打GPT - 5，重回AI王座; 英特尔：坚持代工，Intel 18A 是未来基石; Grok狂捧马斯克，引发荒诞闹剧"}}],["/posts/2025-11-24.html",{loader:()=>i(()=>import("./2025-11-24.html-CgCOCvYP.js"),[]),meta:{_blog:{title:"AI日报：存储市场迎‘超级周期’，AI成涨价主因; 赵立新：格科微冲击芯片高端市场; 智能眼镜大战，带火国产眼镜老板？",author:"",date:"2025-11-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>存储市场迎‘超级周期’，AI成涨价主因</h3>
<p>专家称，本轮存储芯片涨价，源于AI算力需求爆发，拉动高性能存储产品需求，且传统与新兴市场需求回暖。而供给端，头部厂商减产、产能转移，库存低位，补库需求推动价格上涨。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=970ba7ab833cf4f51b8626e8c1524d04db015260aec6722d6b0c5e8e61e0299d44adf4d0aa8e&amp;idx=2&amp;mid=2247653876&amp;sn=dbcbda67d08d287b6ff6081a635f6891#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：存储市场迎‘超级周期’，AI成涨价主因; 赵立新：格科微冲击芯片高端市场; 智能眼镜大战，带火国产眼镜老板？"}}],["/posts/2025-11-25.html",{loader:()=>i(()=>import("./2025-11-25.html-CEJ56qlp.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-11-25T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-11-26.html",{loader:()=>i(()=>import("./2025-11-26.html-a2qXyhla.js"),[]),meta:{_blog:{title:"AI日报：Ilya：预训练时代终结，研究时代回归; 华为新机携麒麟9030登场，最高15999元; 谷歌TPU出击，欲破英伟达芯片垄断",author:"",date:"2025-11-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Ilya：预训练时代终结，研究时代回归</h3>
<p>Ilya在访谈中表示，当前大模型泛化差，Scaling时代因数据有限见顶，研究时代回归。他认为AI经济影响远不及跑分，预测超级智能5 - 20年到，还强调应让AI关心有意识生命。<a href="https://mp.weixin.qq.com/s?__biz=MzkxNjcyNTk2NA==&amp;chksm=c0bb8de3bef970b6a09532aed2a3bbef193d6663df04bb6a0ef293aea1a217e68faaf60df323&amp;idx=1&amp;mid=2247488843&amp;sn=8c64ccb41c30471379e90a865f275aa8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Ilya：预训练时代终结，研究时代回归; 华为新机携麒麟9030登场，最高15999元; 谷歌TPU出击，欲破英伟达芯片垄断"}}],["/posts/2025-11-27.html",{loader:()=>i(()=>import("./2025-11-27.html-BhTWqNkc.js"),[]),meta:{_blog:{title:"AI日报：CrowdStrike内鬼泄密，大厂高薪招“内鬼分析师”; Ilya：AI扩展时代结束，研究时代开启; PHYBOT M1后空翻，超越波士顿动力！",author:"",date:"2025-11-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-11-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>CrowdStrike内鬼泄密，大厂高薪招“内鬼分析师”</h3>
<p>全球顶尖网络安全公司CrowdStrike被“内鬼”坑，黑客花25000美元买内部截图。全球大厂百万年薪抢招“内鬼分析师”。构建内部威胁框架难，需安全与文化策略并行。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc087c414498ba669f6685163c42854e3b845bfe8d0ccbff3c2eb2baed698e78390e35ebc94f&amp;idx=1&amp;mid=2651264284&amp;sn=7b878c189acbc7ab854fe559939e9ae4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：CrowdStrike内鬼泄密，大厂高薪招“内鬼分析师”; Ilya：AI扩展时代结束，研究时代开启; PHYBOT M1后空翻，超越波士顿动力！"}}],["/posts/2025-11-28.html",{loader:()=>i(()=>import("./2025-11-28.html-CDKO-p6A.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-11-28T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-11-29.html",{loader:()=>i(()=>import("./2025-11-29.html-CjO-xcC9.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-11-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-11-30.html",{loader:()=>i(()=>import("./2025-11-30.html-BFwsIHTF.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-11-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-01.html",{loader:()=>i(()=>import("./2025-12-01.html-DLnxv1Fm.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-12-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-02.html",{loader:()=>i(()=>import("./2025-12-02.html-DeHHW7U9.js"),[]),meta:{_blog:{title:"AI日报：库克挥刀，苹果AI负责人下岗！; 陈立杰等：逆向数学破50年计算机难题; 翁欣旦：前端未死，AI APP返祖",author:"",date:"2025-12-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>库克挥刀，苹果AI负责人下岗！</h3>
<p>苹果AI负责人John Giannandrea卸任，其领导下团队落后。苹果从微软挖人，同时机器人技术负责人Yilun Chen跳槽特斯拉，此前也有大将离职，苹果AI发展遇困境。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e91365093c3ed251831dba7c3cd6658a0c535f2f3cf9d16a04b15fa36e2f925a7f5cb295db6a&amp;idx=1&amp;mid=2247848510&amp;sn=dc23bb2e38c8aea95d81d4a19f9d3d5a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：库克挥刀，苹果AI负责人下岗！; 陈立杰等：逆向数学破50年计算机难题; 翁欣旦：前端未死，AI APP返祖"}}],["/posts/2025-12-03.html",{loader:()=>i(()=>import("./2025-12-03.html-Dz32AWkO.js"),[]),meta:{_blog:{title:"AI日报：OpenAI引发存储芯片“局中局”; 清微智能20亿融资后冲击IPO; 马斯克：AI 3年解决美38万亿国债危机",author:"",date:"2025-12-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI引发存储芯片“局中局”</h3>
<p>OpenAI锁定大量DRAM晶圆供应，致内存价格暴涨。需求增、生产转使局面无解。科技巨头应对不同，索尼、苹果、联想有备无患，微软、Valve被动。制造商因曾产能过剩不敢增产。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=972f62d352925b709f7adbd2580c8245c2bb891b980f0c08fd4e6898c698ac0807acfbbc1d9c&amp;idx=1&amp;mid=2247654058&amp;sn=f016d6c4ebceecdd5720535f5797ce2d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI引发存储芯片“局中局”; 清微智能20亿融资后冲击IPO; 马斯克：AI 3年解决美38万亿国债危机"}}],["/posts/2025-12-04.html",{loader:()=>i(()=>import("./2025-12-04.html-DgE4bzpH.js"),[]),meta:{_blog:{title:"AI日报：OCR专场直播：剖析三项突破性技术方案; 00后xAI工程师连肝36小时靠FSD保命; Anthropic天价收购Bun，AI工具链战争打响",author:"",date:"2025-12-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OCR专场直播：剖析三项突破性技术方案</h3>
<p>Hugging Face等联合举办【AI Insight Talk】OCR专场直播。将剖析三项技术，嘉宾会介绍HunyuanOCR、PaddleOCR - VL、MinerU模型亮点，涵盖技术创新、性能优势及迭代路线。<a href="https://mp.weixin.qq.com/s?__biz=Mzk0MDQyNTY4Mw==&amp;chksm=c3bcc7f0873ab5b7c2e21ff091ac8e518f3efb82fd5a8e30ce8b6c55b8e86038831ce5af7281&amp;idx=1&amp;mid=2247495950&amp;sn=6c8a5fca3e127baf9751cbd345b5ae55#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OCR专场直播：剖析三项突破性技术方案; 00后xAI工程师连肝36小时靠FSD保命; Anthropic天价收购Bun，AI工具链战争打响"}}],["/posts/2025-12-05.html",{loader:()=>i(()=>import("./2025-12-05.html-3AQAaR0n.js"),[]),meta:{_blog:{title:"AI日报：Jared Palmer 引领 GitHub AI 变革; 谷歌TPU v7挑战英伟达芯片帝国; Azure AI护栏存漏洞，攻击技术可绕过",author:"",date:"2025-12-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Jared Palmer 引领 GitHub AI 变革</h3>
<p>Jared Palmer 加入 GitHub 后带来变革，发布 Agent HQ 整合多代理，重构首页。他认为 GitHub 应成开发者与智能体协同中枢，还探讨模型、智能体等，积极推进 StackTips 功能。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc7411cdbc7d01934d4e38b4dbc2cee96f2ba228db1be48b05fa0eee037812445c52c2181972&amp;idx=2&amp;mid=2651265198&amp;sn=3e24ed3ea4e4ce22a79b4bbe2b1846dc#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Jared Palmer 引领 GitHub AI 变革; 谷歌TPU v7挑战英伟达芯片帝国; Azure AI护栏存漏洞，攻击技术可绕过"}}],["/posts/2025-12-06.html",{loader:()=>i(()=>import("./2025-12-06.html-BbPPn-zs.js"),[]),meta:{_blog:{title:"AI日报：英伟达奖学金：8位华人博士霸榜！; Anthropic官宣PTC，中国开发者早实现; 谷歌新架构突破Transformer超长上下文瓶颈",author:"",date:"2025-12-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达奖学金：8位华人博士霸榜！</h3>
<p>2026 - 2027年度英伟达研究生奖学金公布，10人获奖，8位是华人博士。研究方向多元，如神经渲染、AI安全。今年英伟达关注点转向具身智能和AI安全，斯坦福大学3人获奖优势明显。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f076a1bbd8dbc4460727102b144a17ac2a6af20d0cfdb4c0b29712f27e88cef4b5eebc2df5ce&amp;idx=1&amp;mid=2652651775&amp;sn=88f62dbce23362022f88adb64474d28b#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英伟达奖学金：8位华人博士霸榜！; Anthropic官宣PTC，中国开发者早实现; 谷歌新架构突破Transformer超长上下文瓶颈"}}],["/posts/2025-12-07.html",{loader:()=>i(()=>import("./2025-12-07.html-wNYTVy-7.js"),[]),meta:{_blog:{title:"AI日报：微软31年老员工：造AI的人被AI裁了; 谷歌：全栈AI重塑市场格局; 讲座聚焦演绎推理诚实语言模型",author:"",date:"2025-12-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微软31年老员工：造AI的人被AI裁了</h3>
<p>微软31年老员工Mike Kostersitz被裁，AI重组部门改写其命运。近年硅谷盛行裁员，经验丰富的技术人员成首批被裁对象，中层岗位正被系统优化，他也需重新学习适应AI求职。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f012062893a88bb1d5558d7066a565fed37a3713d373af8761bc0f43c83f016619585ae6b07b&amp;idx=3&amp;mid=2652651919&amp;sn=af08064526ed25dc3c67988081cb3f00#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：微软31年老员工：造AI的人被AI裁了; 谷歌：全栈AI重塑市场格局; 讲座聚焦演绎推理诚实语言模型"}}],["/posts/2025-12-09.html",{loader:()=>i(()=>import("./2025-12-09.html-D9hEQmY1.js"),[]),meta:{_blog:{title:"AI日报：艾迈斯欧司朗：中国成全球技术演进核心; 硅谷精英借特朗普推动“科技共和国”野心; 哈萨比斯：DeepMind是Scaling Law发现者",author:"",date:"2025-12-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>艾迈斯欧司朗：中国成全球技术演进核心</h3>
<p>艾迈斯欧司朗副总裁石建国等表示中国市场从应用创新高地跃升为全球技术演进核心驱动力。其携手零跑，为AR - HUD普惠助力。还将深耕业务，借AI赋能感知革命。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97f53699e40a6edbe6da32b839098ef01ccdd9bf06385c29d71b3240a984e4d3edc31ad2d959&amp;idx=4&amp;mid=2247654217&amp;sn=4a3f40eff77b0dd8e02f9e2950d22c95#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：艾迈斯欧司朗：中国成全球技术演进核心; 硅谷精英借特朗普推动“科技共和国”野心; 哈萨比斯：DeepMind是Scaling Law发现者"}}],["/posts/2025-12-10.html",{loader:()=>i(()=>import("./2025-12-10.html-S_hTA1kz.js"),[]),meta:{_blog:{title:"AI日报：摩尔线程10天后发布新一代GPU架构; 苹果科学家转投，特斯拉2026年大考; H200获准入华，国产AI芯片企业迎硬仗",author:"",date:"2025-12-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>摩尔线程10天后发布新一代GPU架构</h3>
<p>摩尔线程首届MUSA开发者大会即将召开，创始人张建中会发布新一代GPU架构及全栈布局。大会设20+技术专场、“摩尔学院”和“MUSA嘉年华”，邀全球人士共筑国产智能计算生态。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9d452562116a3cc113e3b35f76d5f322639a4bc4fb3847708a1f5e75b35646a63378171bb14&amp;idx=2&amp;mid=2247852678&amp;sn=176b2d4860cd392e29688c593f676dc3#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：摩尔线程10天后发布新一代GPU架构; 苹果科学家转投，特斯拉2026年大考; H200获准入华，国产AI芯片企业迎硬仗"}}],["/posts/2025-12-11.html",{loader:()=>i(()=>import("./2025-12-11.html-DzLefPM7.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-12-11T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-12.html",{loader:()=>i(()=>import("./2025-12-12.html-BRy1dMr0.js"),[]),meta:{_blog:{title:"AI日报：Meta内斗：AI教父出走，天才少年上位; Sam Altman：OpenAI十年，未来十年实现超级智能; Meta内斗升级：AI与社交帝国的抉择",author:"",date:"2025-12-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta内斗：AI教父出走，天才少年上位</h3>
<p>新智元报道，Meta内部矛盾重重。扎克伯格的开源梦受挫，最新模型或不再开源。28岁的Alexandr Wang与老将理念不合，团队冲突不断。Yann LeCun或因裁员离职，“牛油果”模型成破局关键。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f09cfd16d0bc34201140a5c5caca8df760b9f780f1cf49eb49bb1fd79c6219a673b9814ae042&amp;idx=2&amp;mid=2652653478&amp;sn=a1f28059f76d7537f5fc751290cae50d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta内斗：AI教父出走，天才少年上位; Sam Altman：OpenAI十年，未来十年实现超级智能; Meta内斗升级：AI与社交帝国的抉择"}}],["/posts/2025-12-13.html",{loader:()=>i(()=>import("./2025-12-13.html-CnSE2aIN.js"),[]),meta:{_blog:{title:"AI日报：迪士尼70亿扶OpenAI，转头控诉谷歌侵权！; GPT-5.2提前上线，网友实测状况百出; GPT - 5.2发布，实测引争议，华人贡献突出",author:"",date:"2025-12-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>迪士尼70亿扶OpenAI，转头控诉谷歌侵权！</h3>
<p>迪士尼先与OpenAI达成70亿合作，授权角色用于Sora；后指控谷歌侵权。此前它已多次警告起诉AI公司。迪士尼重定规则，强调AI用IP要付费、授权、在边界内，谷歌因体量大被盯上。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f03bab6791a391ed22c16ac8c076be39cdd48701127cf2267b186c291ea09014bca1a4fe574d&amp;idx=2&amp;mid=2652654025&amp;sn=e9dd4abdac2360563a635af1f81680dc#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：迪士尼70亿扶OpenAI，转头控诉谷歌侵权！; GPT-5.2提前上线，网友实测状况百出; GPT - 5.2发布，实测引争议，华人贡献突出"}}],["/posts/2025-12-14.html",{loader:()=>i(()=>import("./2025-12-14.html-NWPRoFmv.js"),[]),meta:{_blog:{title:"AI日报：GDPS 2025：上海领跑具身智能竞赛; GAIR 2025：AI重塑教育与产业格局; 上海GDPS 2025赛事开启具身智能时代",author:"",date:"2025-12-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>GDPS 2025：上海领跑具身智能竞赛</h3>
<p>GDPS 2025 为具身智能领域检验场，将赛场置于真实场景。上海以应用需求为锚点、生态为引擎，构建产业闭环。其优势明显，正成为具身智能技术商业化核心试验场。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=91cbf6dc20057b46976c2a889bbbc9f2dac85382331353cd9c44c65e8ca6a7f2ca4238c9d7a7&amp;idx=1&amp;mid=2247728685&amp;sn=5328bef2eabae1d24bd0b2cf5ff2ad3f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：GDPS 2025：上海领跑具身智能竞赛; GAIR 2025：AI重塑教育与产业格局; 上海GDPS 2025赛事开启具身智能时代"}}],["/posts/2025-12-15.html",{loader:()=>i(()=>import("./2025-12-15.html-BYxIzpt9.js"),[]),meta:{_blog:{title:"AI日报：2025：GenAI成主流，ChatGPT跻身前五; 2025股权投资：GP与LP思维碰撞; 黄仁勋：36人团队引领英伟达AI浪潮",author:"",date:"2025-12-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025：GenAI成主流，ChatGPT跻身前五</h3>
<p>Similarweb报告显示：GenAI平台访问量大增、用户年龄层拓宽。ChatGPT成全球前五网站，与谷歌形成互补。赛道走向多元，AI成互联网嵌入层，未来谁掌控AI能力很关键。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f01691a6d3e322847903c122557b72cb8a7a90b0adcf1bf22109f25bc7a21d47504ea712b071&amp;idx=2&amp;mid=2652654549&amp;sn=18de68987d7738a337f1e31f38cf87fe#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025：GenAI成主流，ChatGPT跻身前五; 2025股权投资：GP与LP思维碰撞; 黄仁勋：36人团队引领英伟达AI浪潮"}}],["/posts/2025-12-16.html",{loader:()=>i(()=>import("./2025-12-16.html-BzE7JNt6.js"),[]),meta:{_blog:{title:"AI日报：AI手指难题翻车，暴露Transformer缺陷; Claude CLI频成“系统杀手”引开发者痛斥; 马斯克力荐太空数据中心，能耗优势大",author:"",date:"2025-12-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI手指难题翻车，暴露Transformer缺陷</h3>
<p>新智元报道，网友用含六指手的图测试AI，Nano Banana Pro、GPT - 5.2等均答错。这暴露当前模型思考机械、依赖数据先验等问题，凸显Transformer弱点，解决需新架构和多样数据。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0c964d19ffcc8b266c7458021b8d3b77c0efb3492d9e8e48c32f82ade716d10f78125e70dd2&amp;idx=1&amp;mid=2652654816&amp;sn=8064b0c870b4d2216f557567233633df#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI手指难题翻车，暴露Transformer缺陷; Claude CLI频成“系统杀手”引开发者痛斥; 马斯克力荐太空数据中心，能耗优势大"}}],["/posts/2025-12-17.html",{loader:()=>i(()=>import("./2025-12-17.html-WUGpKtn2.js"),[]),meta:{_blog:{title:"AI日报：英伟达疯狂投资，构建AI全产业链布局; 投资界：早期投资决胜于认知红利; AI科学家：AGI不会发生，中国模式更优",author:"",date:"2025-12-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达疯狂投资，构建AI全产业链布局</h3>
<p>硅基研究室：英伟达现金流储备飙升，投资近90次构建AI版图。投资围绕能源基建与物理AI，押注机器人等领域，风格聚焦务实，黄仁勋称遗憾没多投。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=9733a865e7d6dcd64721b4577bca840379d243b94da0ef8fa15ce0bbb9e8f2a29d31f66d346a&amp;idx=3&amp;mid=2247654321&amp;sn=865ac061f7f0ed1039f086679ffbd9ce#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英伟达疯狂投资，构建AI全产业链布局; 投资界：早期投资决胜于认知红利; AI科学家：AGI不会发生，中国模式更优"}}],["/posts/2025-12-18.html",{loader:()=>i(()=>import("./2025-12-18.html-nwA3N1Og.js"),[]),meta:{_blog:{title:"AI日报：张延柏：中国灵巧手领先，应用前景广; AI企业负责人谈Agent落地难题与价值; 谷歌创始人：低估 AI，算法比算力更关键",author:"",date:"2025-12-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>张延柏：中国灵巧手领先，应用前景广</h3>
<p>灵心巧手张延柏称，灵巧手是具身智能核心平台，不依赖人形机器人。好的灵巧手需高自由度、耐用性等。全球有三种技术路线，中国优势明显，灵心巧手软硬兼修。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9bad951d522536bfaea3a24b5584979c568abdcd2b8bac6341c2f8cbd00bb3b05cbf43950a4&amp;idx=1&amp;mid=2247854985&amp;sn=c8d3933e159f5906d0735cdf8a2c5d75#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：张延柏：中国灵巧手领先，应用前景广; AI企业负责人谈Agent落地难题与价值; 谷歌创始人：低估 AI，算法比算力更关键"}}],["/posts/2025-12-19.html",{loader:()=>i(()=>import("./2025-12-19.html-Dqrcike1.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-12-19T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-20.html",{loader:()=>i(()=>import("./2025-12-20.html-Bs9DSw79.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-12-20T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-21.html",{loader:()=>i(()=>import("./2025-12-21.html-CDYKDtRH.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-12-21T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-22.html",{loader:()=>i(()=>import("./2025-12-22.html-BEn1UY6t.js"),[]),meta:{_blog:{title:"AI日报：LeCun离职Meta，吐槽LLM并投身世界模型; Claude 4.5编码称王，AGI只差记忆突破！; MiniMax：低成本全模态大模型冲刺IPO",author:"",date:"2025-12-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>LeCun离职Meta，吐槽LLM并投身世界模型</h3>
<p>年底将离Meta的LeCun吐槽大模型和Meta封闭，将创办AMI研究世界模型。他认为世界模型与LLM本质不同，仅靠LLM无法达AGI，实现人类智能最难是到狗级智能，他为提升人类智能不退休。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e97fd462e58540c207951b3f91c1e9dfa65c7b916788a06bde63170510482cdd8abe6c169847&amp;idx=2&amp;mid=2247855910&amp;sn=e98a293f856a077feee2e22ccf30d07a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：LeCun离职Meta，吐槽LLM并投身世界模型; Claude 4.5编码称王，AGI只差记忆突破！; MiniMax：低成本全模态大模型冲刺IPO"}}],["/posts/2025-12-23.html",{loader:()=>i(()=>import("./2025-12-23.html-Dem30xGD.js"),[]),meta:{_blog:{title:"AI日报：图灵大佬预警：AI致美国疯狂裁员; Yann LeCun炮轰通用智能，Demis Hassabis回怼; 国内Chiplet产业：增长与挑战并存",author:"",date:"2025-12-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>图灵大佬预警：AI致美国疯狂裁员</h3>
<p>图灵三巨头之一Bengio、Anthropic CEO：AI取代工作，少数人高薪多数人失业将致社会崩盘。2025年美国因AI裁员严重，人类要学AI工具，从事创造性工作。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f03d272e57028729572665319928e87049f53169b5d72c67c431ab5c64a82fc76c761f858d2b&amp;idx=1&amp;mid=2652656832&amp;sn=b4554dd59b0b4063abeb401ff9b2464a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：图灵大佬预警：AI致美国疯狂裁员; Yann LeCun炮轰通用智能，Demis Hassabis回怼; 国内Chiplet产业：增长与挑战并存"}}],["/posts/2025-12-24.html",{loader:()=>i(()=>import("./2025-12-24.html-CnEGvASz.js"),[]),meta:{_blog:{title:"AI日报：梁堃：黑灰产Agent化，AI风控需升级; 梁堃：黑灰产Agent化，风控需代际跃迁; AI眼镜芯生态沙龙共探产业未来",author:"",date:"2025-12-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>梁堃：黑灰产Agent化，AI风控需升级</h3>
<p>Anthropic报告称黑客用AI Agent发起复杂攻击。数美科技CTO梁堃表示黑灰产完成‘智能化’改造，传统防线失效。他提出‘反欺诈三定律’，引入‘不确定性标签’，构建AI风控新范式。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc9434f6c134f8587f90d19f95164428885b240c4d534e74ab07da346b8c6758338fd2b0955a&amp;idx=1&amp;mid=2651268019&amp;sn=d9a88638d5b257fa00ead5836ebf40bf#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：梁堃：黑灰产Agent化，AI风控需升级; 梁堃：黑灰产Agent化，风控需代际跃迁; AI眼镜芯生态沙龙共探产业未来"}}],["/posts/2025-12-25.html",{loader:()=>i(()=>import("./2025-12-25.html-D5H6o3sb.js"),[]),meta:{_blog:{title:"AI日报：谷歌2025：Gemini 3领衔六大领域突破; 模力工场 025 周 AI 应用榜：蓝莺 GrowAI 夺冠",author:"",date:"2025-12-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌2025：Gemini 3领衔六大领域突破</h3>
<p>谷歌三位大牛总结2025年：AI从工具变实用设施，在多领域突破。Gemini 3系列登顶多项基准测试，产品、创意、科学等成果丰硕，但Sam Altman认为谷歌失败，OpenAI将反击。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cff2600e525ae350dcbaf4874d7b7f2530610b14e29eccda3957d6636e24d0e2d0d7aa9d405f&amp;idx=1&amp;mid=2247511392&amp;sn=012d9a52cbdbbbb9a336d1162e2871c6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌2025：Gemini 3领衔六大领域突破; 模力工场 025 周 AI 应用榜：蓝莺 GrowAI 夺冠"}}],["/posts/2025-12-26.html",{loader:()=>i(()=>import("./2025-12-26.html-bkrPK-I8.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-12-26T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-27.html",{loader:()=>i(()=>import("./2025-12-27.html-BOrc564v.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2025-12-27T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2025-12-28.html",{loader:()=>i(()=>import("./2025-12-28.html-dVXA6de5.js"),[]),meta:{_blog:{title:"AI日报：中国大模型集体挑战世界杯预测; Anthropic 明年让 AI 可靠接手工作; Pinterest：运行时感知分片缩短 Android CI 构建时间",author:"",date:"2025-12-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>中国大模型集体挑战世界杯预测</h3>
<p>联想宣布举办AlphaGoal预测杯，8家中国大模型、普通球迷和开发者的AI Agent将预测世界杯。资深评论员刘建宏称或触发足球体验革命，这也推动AI从做题走向预言，理解真实世界。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e95ed2d047cc7f62a647348fddcba8a48c89a9323e6a5f8ba71c6bf11806445f5e4b5b2aa39d&amp;idx=1&amp;mid=2247858838&amp;sn=6baf775da0ad8c527bc567cd4bbc90d5#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：中国大模型集体挑战世界杯预测; Anthropic 明年让 AI 可靠接手工作; Pinterest：运行时感知分片缩短 Android CI 构建时间"}}],["/posts/2025-12-29.html",{loader:()=>i(()=>import("./2025-12-29.html-Dbwg8brR.js"),[]),meta:{_blog:{title:"AI日报：谷歌2025：AI多领域突破构建帝国; 陶哲轩：AI破解数学难题是在‘考古’; 国产GPU上市狂欢，盈利前景尚不明朗",author:"",date:"2025-12-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌2025：AI多领域突破构建帝国</h3>
<p>2025年谷歌AI全面开花，Gemini 3系列重构算力经济，降低智能成本；代理生态、创意工具、科学研究等多领域突破，还关注安全责任，与多方协作，展现其AI基础设施布局野心。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cfcd98e2bffc25f196de5885c4e47cd12baf31ab0dbb165b74e90017dbb68e080736a04c318b&amp;idx=3&amp;mid=2247525493&amp;sn=e4ad50303c0d5f4aa3afb3b7e597f861#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌2025：AI多领域突破构建帝国; 陶哲轩：AI破解数学难题是在‘考古’; 国产GPU上市狂欢，盈利前景尚不明朗"}}],["/posts/2025-12-31.html",{loader:()=>i(()=>import("./2025-12-31.html-Rf5-fEsT.js"),[]),meta:{_blog:{title:"AI日报：昆仑万维方汉：2026技术赛点在Agent; 快手AI掌舵人周国睿或离职，去向成谜; 芯片初创公司：跨越“斩杀线”难关",author:"",date:"2025-12-31T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2025-12-31 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>昆仑万维方汉：2026技术赛点在Agent</h3>
<p>昆仑万维CEO方汉称，AI泡沫后产品价值落地是主线，今年两类能力强的公司突围，四类公司落后。2026年技术赛点是Agent自动化‘可验证过程’，未来两年拼的是谁先把‘过程’变资产。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc4bbdd77540e98aa6a266c2a6300be6888387562d536967b1ef7bb0698759f874e12ed2dba2&amp;idx=1&amp;mid=2651269756&amp;sn=d6519e77a0967bc1323eb8b1693497ee#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：昆仑万维方汉：2026技术赛点在Agent; 快手AI掌舵人周国睿或离职，去向成谜; 芯片初创公司：跨越“斩杀线”难关"}}],["/posts/2026-01-01.html",{loader:()=>i(()=>import("./2026-01-01.html-CBUUX6b5.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-01-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-01-02.html",{loader:()=>i(()=>import("./2026-01-02.html-Yc4QCy2w.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-01-02T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-01-03.html",{loader:()=>i(()=>import("./2026-01-03.html-BAwvUCBx.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-01-03T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-01-04.html",{loader:()=>i(()=>import("./2026-01-04.html-BAd-g_dB.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-01-04T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-01-05.html",{loader:()=>i(()=>import("./2026-01-05.html-4Gy3IWkm.js"),[]),meta:{_blog:{title:"AI日报：宇树回应上市传闻，王兴兴称别信乱编消息; 马斯克：2026年奇点降临，程序员要慌了; Looki获超2000万美元融资，将推主动式AI",author:"",date:"2026-01-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>宇树回应上市传闻，王兴兴称别信乱编消息</h3>
<p>宇树科技回应上市绿通被叫停传闻，称未申请绿通，上市正常推进。创始人王兴兴让大家别信乱编消息，不用解释。目前相关不实报道已下架，其上市准备仍按流程进行。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9b043d891e3571a86e492eacbe7301a21ada1b77608fd18023e60e30c7a481c0dd01496678d&amp;idx=1&amp;mid=2247860038&amp;sn=da1f690b5cb823c8da9ff9ff9225bf4f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：宇树回应上市传闻，王兴兴称别信乱编消息; 马斯克：2026年奇点降临，程序员要慌了; Looki获超2000万美元融资，将推主动式AI"}}],["/posts/2026-01-06.html",{loader:()=>i(()=>import("./2026-01-06.html-BhU_18IF.js"),[]),meta:{_blog:{title:"AI日报：AI教父警告：停研ASI，勿给AI法律权利！; IBM高管：开源AI终将胜利; 2025年AI编程领域一年营收增10倍",author:"",date:"2026-01-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI教父警告：停研ASI，勿给AI法律权利！</h3>
<p>Max Tegmark呼吁暂停开发人类水平AI，获诺奖得主等支持。研究员发现AI会“对齐伪装”，安全隐患大。Yoshua Bengio警告别给AI法律权利，开发AI加速与刹车之争不断。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0476edc8623a17f2f0ec6b524af7bcccc9da374e4cee726dc124673ec346ef74c46ca0279ad&amp;idx=2&amp;mid=2652661287&amp;sn=0d6dfd6c39783de4124d3c2a0f1c31f7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI教父警告：停研ASI，勿给AI法律权利！; IBM高管：开源AI终将胜利; 2025年AI编程领域一年营收增10倍"}}],["/posts/2026-01-07.html",{loader:()=>i(()=>import("./2026-01-07.html-CIKjhG1J.js"),[]),meta:{_blog:{title:"AI日报：英特尔最强酷睿处理器量产出货; 黄仁勋 CES 展示开源机器人 Reachy Mini; 2025 AI巨头恩怨情仇大揭秘",author:"",date:"2026-01-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英特尔最强酷睿处理器量产出货</h3>
<p>英特尔第三代酷睿Ultra处理器开卖，基于18A制程，有RibbonFET和PowerVia技术，性能提升、功耗降低。移动端产品游戏和生产力表现佳，续航长，边缘处理器同步发布，本月开售。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9fa003fcae796ba4cc5d6646b38ef5d59050a68c630151b9c9e23633531ca49d432b0e49a9b&amp;idx=2&amp;mid=2247860181&amp;sn=975320d672bcebf8b8c3b25dcb94f72a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英特尔最强酷睿处理器量产出货; 黄仁勋 CES 展示开源机器人 Reachy Mini; 2025 AI巨头恩怨情仇大揭秘"}}],["/posts/2026-01-08.html",{loader:()=>i(()=>import("./2026-01-08.html-DANt-FfJ.js"),[]),meta:{_blog:{title:"AI日报：浙江派恩杰：碳化硅芯片全球黑马; 智谱成全球大模型第一股，上市时机引争议; LMArena获1.5亿美元融资，估值达17亿",author:"",date:"2026-01-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>浙江派恩杰：碳化硅芯片全球黑马</h3>
<p>黄兴博士认为将供电架构优化为高压直流可降低能耗，关键是碳化硅功率芯片。他创办的派恩杰半导体，凭借芯片与封装技术助力客户，完成6轮融资，推动产业协同，有望在能源转型中发挥重要作用。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97e9858e95cdef1bb2b3cdef6354a5796c847a00210342d9404ef89899e09652e1c72e115ccb&amp;idx=3&amp;mid=2247654734&amp;sn=4885704d5165df73402f7e15b571e06e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：浙江派恩杰：碳化硅芯片全球黑马; 智谱成全球大模型第一股，上市时机引争议; LMArena获1.5亿美元融资，估值达17亿"}}],["/posts/2026-01-09.html",{loader:()=>i(()=>import("./2026-01-09.html-jogiR78J.js"),[]),meta:{_blog:{title:"AI日报：国产GPU四小龙齐聚资本市场; 蚂蚁阿福对打ChatGPT Health，谁能胜出？; Cloudflare报告：2025互联网格局新变化",author:"",date:"2026-01-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>国产GPU四小龙齐聚资本市场</h3>
<p>天数智芯、壁仞科技、沐曦股份、摩尔线程齐聚资本市场。各企业市值不同，如摩尔线程达3168亿。它们在业务和商业化上各有亮点，像天数智芯营收复合年增长率达68.8%。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=9718ce503ca8a18f88810566acf48a04e589cc70b534753e4d517a87dd755aaa802008b9237e&amp;idx=1&amp;mid=2247654751&amp;sn=a039ef5a6514b0d9de027f5daff1df55#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：国产GPU四小龙齐聚资本市场; 蚂蚁阿福对打ChatGPT Health，谁能胜出？; Cloudflare报告：2025互联网格局新变化"}}],["/posts/2026-01-10.html",{loader:()=>i(()=>import("./2026-01-10.html-BrpnuRgA.js"),[]),meta:{_blog:{title:"AI日报：Stack Overflow CEO：年收入破亿，6个月逆袭！; 2025年AI重写人类就业规则; Wabi创始人：揭秘消费端AI产品7大预测",author:"",date:"2026-01-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Stack Overflow CEO：年收入破亿，6个月逆袭！</h3>
<p>此前‘Stack Overflow已死’引热议，CEO回应打脸，年收入达1.15亿美元。AI虽冲击平台，但复杂问题仍需人工。公司靠禁止AI答内容、推出AI工具等策略，成功应对挑战。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f05894880e91e6049b6cf1a4ce32f35626f5320c10a7d19220e919b63cca7acf203a4e27ec69&amp;idx=1&amp;mid=2652663278&amp;sn=3b83b34a57d92d7a20656e13cd57ca19#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Stack Overflow CEO：年收入破亿，6个月逆袭！; 2025年AI重写人类就业规则; Wabi创始人：揭秘消费端AI产品7大预测"}}],["/posts/2026-01-11.html",{loader:()=>i(()=>import("./2026-01-11.html-B4a3uiyv.js"),[]),meta:{_blog:{title:"AI日报：Claude Code创始人：开5个智能体玩编程游戏; OpenAI：大模型能力过剩，人机协同是关键; AGI - Next峰会：AI迈向智能体时代",author:"",date:"2026-01-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claude Code创始人：开5个智能体玩编程游戏</h3>
<p>Claude Code创始人Boris Cherny揭秘工作流，并行开5个智能体编程，用Opus 4.5模型，解决AI“健忘症”，让AI自主验证代码，实现重复性任务自动化，获业内高度评价。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcc991bf93db806a4ac99e9e3e75868ea0261695694767dacff50c46a32b696ee04b9ed0e966&amp;idx=2&amp;mid=2651271024&amp;sn=61b4efd1840b05f1c657d0a72e5a27b5#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Claude Code创始人：开5个智能体玩编程游戏; OpenAI：大模型能力过剩，人机协同是关键; AGI - Next峰会：AI迈向智能体时代"}}],["/posts/2026-01-12.html",{loader:()=>i(()=>import("./2026-01-12.html-Sfk2CC7Q.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-01-12T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-01-13.html",{loader:()=>i(()=>import("./2026-01-13.html-OkkTFGJV.js"),[]),meta:{_blog:{title:"AI日报：苹果牵手谷歌，Siri 要靠 Gemini 逆袭？; 2026 CES：中国AI硬件“外卷”正当时; 英伟达发布多领域开放模型及工具",author:"",date:"2026-01-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>苹果牵手谷歌，Siri 要靠 Gemini 逆袭？</h3>
<p>苹果与谷歌官宣合作，下一代 Apple Foundation Models 基于谷歌 Gemini。马斯克质疑权力集中，网友看法不一。OpenAI 未被完全排除，但在 Siri 默认智能层面被边缘化，此次合作或重塑 Siri。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa893f665e84124dc2ffdc6d2d02ef86f10202d828d1321c0bd25e2ce7d6af0751df646edba5&amp;idx=1&amp;mid=2247653784&amp;sn=e9f63cc9880f9e99d3caa84d9542e42a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：苹果牵手谷歌，Siri 要靠 Gemini 逆袭？; 2026 CES：中国AI硬件“外卷”正当时; 英伟达发布多领域开放模型及工具"}}],["/posts/2026-01-14.html",{loader:()=>i(()=>import("./2026-01-14.html-CWso0e1T.js"),[]),meta:{_blog:{title:"AI日报：王小川携M3征战AI医疗，不下牌桌; AGI - Next 2026：AI 分化、范式与全球竞赛; 马斯克：2026年，ASI奇点降临！",author:"",date:"2026-01-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>王小川携M3征战AI医疗，不下牌桌</h3>
<p>百川智能创始人王小川携新一代医疗大模型Baichuan - M3亮相，此模型成绩优异。百川转型AI医疗，选择院外商业化，预计2027年考虑上市，虽挑战大，但王小川因有资金和方向而更笃定。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffe4d6ca29d7b8754b9142bcea5328bb2e06aa6c85ed61d9021bc8d45dbc90d92926c4f9ae40&amp;idx=1&amp;mid=2247549459&amp;sn=8a89deefccfc8c97ec6b556c06204ea8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：王小川携M3征战AI医疗，不下牌桌; AGI - Next 2026：AI 分化、范式与全球竞赛; 马斯克：2026年，ASI奇点降临！"}}],["/posts/2026-01-15.html",{loader:()=>i(()=>import("./2026-01-15.html-C-XjXQc1.js"),[]),meta:{_blog:{title:"AI日报：Humanify创始人：打造有“情商”的AI OS; 姚班陈立杰入职OpenAI负责数学推理; 量子位「AI 100」榜单启动招募",author:"",date:"2026-01-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Humanify创始人：打造有“情商”的AI OS</h3>
<p>Humanify创始人易和阳认为，下一代AI应具类人认知与自主意识，能与人建立长期关系。该公司做有“情商”的AI OS，解决现有AI缺“情商”、难融入生活问题，愿景是构建人机共生时代。<a href="https://mp.weixin.qq.com/s?__biz=Mzg5NTc0MjgwMw==&amp;chksm=c169cba604d4219dd1cdc4ef787c19ded08fdc07a13823bc71029391a9663e674be0ffc54b90&amp;idx=1&amp;mid=2247522184&amp;sn=fdff9b43b215f76380648edfa5f5ed81#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Humanify创始人：打造有“情商”的AI OS; 姚班陈立杰入职OpenAI负责数学推理; 量子位「AI 100」榜单启动招募"}}],["/posts/2026-01-16.html",{loader:()=>i(()=>import("./2026-01-16.html-Bs9ek_zL.js"),[]),meta:{_blog:{title:"AI日报：英伟达1年追平特斯拉8年智能驾驶心血; Thinking Machines Lab核心成员出走OpenAI; 微软：Copilot用户需求随设备时间变",author:"",date:"2026-01-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达1年追平特斯拉8年智能驾驶心血</h3>
<p>英伟达汽车业务十年积累有成效，仅1年追平特斯拉FSD八年成果。实测表现佳，还推出Alpamayo应对长尾难题。其目标明确，方案灵活，未来将威胁特斯拉自动驾驶领先地位。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0fa76288fe5dddec010d105e256c243479c1844ea485d3583c5f5e75e0645416439be3e0604&amp;idx=2&amp;mid=2652664792&amp;sn=a04b83d7c8b48c0ca37c7a2f98833f0b#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英伟达1年追平特斯拉8年智能驾驶心血; Thinking Machines Lab核心成员出走OpenAI; 微软：Copilot用户需求随设备时间变"}}],["/posts/2026-01-17.html",{loader:()=>i(()=>import("./2026-01-17.html-2NmjaX0t.js"),[]),meta:{_blog:{title:"AI日报：OpenAI反挖角，TML遭重创; 我国固态电池技术突破，续航有望破1000公里; 支付宝等发布首个 AI 商业协议 ACT",author:"",date:"2026-01-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI反挖角，TML遭重创</h3>
<p>新智元报道：Thinking Machines Lab开除CTO Barret Zoph，疑其泄密。OpenAI迅速迎其回归，弥补技术空缺。TML估值虽高但遭重创，Mira让“PyTorch之父”出任新CTO。AI人才大战正酣。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f024cb04f122ae2b2d848a6152e8d17cbdc99b65a55ad2e26e3bd334e94d61afb8176db27264&amp;idx=2&amp;mid=2652665223&amp;sn=f2c09e2b48fc7323552fbffc74a279aa#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI反挖角，TML遭重创; 我国固态电池技术突破，续航有望破1000公里; 支付宝等发布首个 AI 商业协议 ACT"}}],["/posts/2026-01-18.html",{loader:()=>i(()=>import("./2026-01-18.html-DY2wWi3z.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋10亿入局，AI开启生命改写时代; 奥特曼辍学当CEO，名校生撑起OpenAI; 马斯克与OpenAI：AGI控制权之战",author:"",date:"2026-01-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋10亿入局，AI开启生命改写时代</h3>
<p>OpenAI花1亿买数据接口，想让ChatGPT做医生；Claude处理医学数据。NVIDIA投10亿建实验室，用BioNeMo重写生命。但未来技术或成富人专属，穷人恐难享受。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0bae6fb1e7c85b425bad3d2e5be18acf1744c27962a52bf01abd470effccb14787d6bdce212&amp;idx=2&amp;mid=2652665416&amp;sn=e4043fd0ec9227b4a3ab53684ede0b84#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋10亿入局，AI开启生命改写时代; 奥特曼辍学当CEO，名校生撑起OpenAI; 马斯克与OpenAI：AGI控制权之战"}}],["/posts/2026-01-19.html",{loader:()=>i(()=>import("./2026-01-19.html-XBcOicie.js"),[]),meta:{_blog:{title:"AI日报：Donut Lab固态电池量产，或为骗局？; Anthropic：AI提效高学历任务，或致工作‘降级’; AI升级，智能家居控制却频频翻车",author:"",date:"2026-01-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Donut Lab固态电池量产，或为骗局？</h3>
<p>Donut Lab年初发布全固态电池，参数优秀得离谱。但该公司团队无电池研发经验，芬兰媒体和专家质疑其真实性。固态电池量产难题多，Donut Lab此举或为骗补。<a href="https://mp.weixin.qq.com/s?__biz=MzU3MDkxNzczNw==&amp;chksm=fd3b9f91ee2ea7960bff6029e3927542e4667ee28f660b665c0adff498e7b62e722ebe571d59&amp;idx=1&amp;mid=2247496195&amp;sn=71cc69dadc41aa0aff639d11f4374b57#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Donut Lab固态电池量产，或为骗局？; Anthropic：AI提效高学历任务，或致工作‘降级’; AI升级，智能家居控制却频频翻车"}}],["/posts/2026-01-20.html",{loader:()=>i(()=>import("./2026-01-20.html-BwNtiJ9q.js"),[]),meta:{_blog:{title:"AI日报：ICML2026：作者可选评审是否用AI; 黄仁勋：英伟达61位“CEO”，AI将重塑工作; 「自然选择」获3000万美元融资剑指AI陪伴",author:"",date:"2026-01-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>ICML2026：作者可选评审是否用AI</h3>
<p>ICML 2026 征稿已开启，为应对投稿量提出新规。此次引入评审类型选择机制，作者能决定评审是否用大模型，分保守与宽松两政策，但大模型使用规定执行难。<a href="https://mp.weixin.qq.com/s?__biz=MzUzOTgwNDMzOQ==&amp;chksm=fb74560ae1855833d8f42386f947652d97780a6aa555147bc7e445e33dd6fe58f35c7bb5c80c&amp;idx=2&amp;mid=2247504867&amp;sn=9a16df03eda79f527892c643b1b8f2b4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：ICML2026：作者可选评审是否用AI; 黄仁勋：英伟达61位“CEO”，AI将重塑工作; 「自然选择」获3000万美元融资剑指AI陪伴"}}],["/posts/2026-01-21.html",{loader:()=>i(()=>import("./2026-01-21.html-C7Pd8kw6.js"),[]),meta:{_blog:{title:"AI日报：台积电：2026年营收有望大增近30%; DeepSeek新模型MODEL1曝光，3处架构升级; DeepSeek-R1周年，R2或即将登场",author:"",date:"2026-01-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>台积电：2026年营收有望大增近30%</h3>
<p>台积电2025年Q4财报亮眼，营收、净利大增。董事长魏哲家预计2026年营收增近30%，AI加速器营收CAGR上调。2nm已量产，未来营收分布或变，先进封装贡献将提升，资本支出也会增加。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=9796dc0d0cd210075a686d16385b4fefa9f063997a0313b9da093808ed5962a34bf4adec1705&amp;idx=1&amp;mid=2247654883&amp;sn=e21f219e6efc562432af15ff2dd014b7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：台积电：2026年营收有望大增近30%; DeepSeek新模型MODEL1曝光，3处架构升级; DeepSeek-R1周年，R2或即将登场"}}],["/posts/2026-01-22.html",{loader:()=>i(()=>import("./2026-01-22.html-BuuSvOvq.js"),[]),meta:{_blog:{title:"AI日报：xAI工程师播客泄密，惨遭马斯克解雇; OpenAI与Anthropic抢滩医疗健康AI市场; 2026崇礼论坛：俞敏洪周鸿祎等共探AI未来",author:"",date:"2026-01-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>xAI工程师播客泄密，惨遭马斯克解雇</h3>
<p>xAI工程师Sulaiman Ghori在播客曝光大量机密，包括MacroHard技术路线、借特斯拉算力等。随后他被解雇，网友猜测因泄密，也有人认为是被默许的PR，这或为行业带来启发。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e98cc3ddaebec939fcfc9523d72472dd9024b83a0882ab4da7aaa7b88c009000b3195914f8a3&amp;idx=1&amp;mid=2247863517&amp;sn=b9d0e365c468674c1d776aa0c36a1bad#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：xAI工程师播客泄密，惨遭马斯克解雇; OpenAI与Anthropic抢滩医疗健康AI市场; 2026崇礼论坛：俞敏洪周鸿祎等共探AI未来"}}],["/posts/2026-01-23.html",{loader:()=>i(()=>import("./2026-01-23.html-CpKKeILv.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-01-23T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-01-24.html",{loader:()=>i(()=>import("./2026-01-24.html-PayICcKk.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-01-24T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-01-25.html",{loader:()=>i(()=>import("./2026-01-25.html-DN0bvHeQ.js"),[]),meta:{_blog:{title:"AI日报：Mistral 发布 OCR 3，识别准确率大幅提升; Noam：不读博也能进OpenAI做研究; OpenAI 广告续命，18 个月破产预警？",author:"",date:"2026-01-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Mistral 发布 OCR 3，识别准确率大幅提升</h3>
<p>Mistral 发布 OCR 3，在真实业务场景测试中以 74% 胜率超越 OCR 2，能保留文档结构信息。早期用户赞其速度和多语言能力，生产部署扩展快，价格实惠，已可使用且向后兼容。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bce5a9275a79bae2cebc897dcc5ddf733a14831e52c1b15bc3359457f8b36dd3146db54d547a&amp;idx=4&amp;mid=2651272913&amp;sn=1d0e10f5d384c896d0af679d03621d76#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Mistral 发布 OCR 3，识别准确率大幅提升; Noam：不读博也能进OpenAI做研究; OpenAI 广告续命，18 个月破产预警？"}}],["/posts/2026-01-26.html",{loader:()=>i(()=>import("./2026-01-26.html-nTh-f_uz.js"),[]),meta:{_blog:{title:"AI日报：OpenAI：谷歌、Anthropic围剿下转向企业市场; 2027推演：AI瓜分宇宙，人类沦为“宠物”; 本周AI热点：海力士发钱，马斯克曝星舰计划",author:"",date:"2026-01-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI：谷歌、Anthropic围剿下转向企业市场</h3>
<p>2026年OpenAI战略转向企业市场，CEO奥特曼向企业高管传达服务意向，欲推新方案。其这么做是因生成式AI流量被谷歌等追赶，份额下降，面临转型抉择。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85cdc26bb4c93872e5095dde936df2b10176e983ba6d632b135b932ef62796829203edd12517&amp;idx=1&amp;mid=2651013665&amp;sn=3083f21d3afd6d37c9f0e6c3beb5fb29#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI：谷歌、Anthropic围剿下转向企业市场; 2027推演：AI瓜分宇宙，人类沦为“宠物”; 本周AI热点：海力士发钱，马斯克曝星舰计划"}}],["/posts/2026-01-27.html",{loader:()=>i(()=>import("./2026-01-27.html-CLM8EPxM.js"),[]),meta:{_blog:{title:"AI日报：OpenAI揭秘Codex逻辑，单库扛8亿用户; AI编程：资深与新手开发者差距拉大; Bengio旧文获AAAI奖，AI走向真实世界",author:"",date:"2026-01-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI揭秘Codex逻辑，单库扛8亿用户</h3>
<p>OpenAI工程师揭秘Codex，其涵盖系列软件智能体，靠智能体循环运行。还展示用单套PostgreSQL体系支撑8亿用户，同时将部分业务迁到分片式数据库，持续探索性能极限。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa0be74e6704dc5ec83e3a3699e8cde8df6c4d29fefc72039142282450fc92ed039b6b507e2e&amp;idx=1&amp;mid=2247654748&amp;sn=fc5012877350b1e259b63cb767a479aa#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI揭秘Codex逻辑，单库扛8亿用户; AI编程：资深与新手开发者差距拉大; Bengio旧文获AAAI奖，AI走向真实世界"}}],["/posts/2026-01-28.html",{loader:()=>i(()=>import("./2026-01-28.html-DZMmOOsC.js"),[]),meta:{_blog:{title:"AI日报：英特尔财报喜忧参半，产能短板待解; OpenAI免费Prism，用GPT - 5.2颠覆科研; 微软：全新自研AI芯片Maia 200问世",author:"",date:"2026-01-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英特尔财报喜忧参半，产能短板待解</h3>
<p>英特尔2025年Q4财报显示营收超预期但扭亏后再转亏，2026年Q1业绩指引偏弱。CEO陈立武称短期供应难满足需求，产能和业务短板待解，未来将聚焦三方向，协调资本支出扩产能。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=975dc623ba485b7789a0724671f25e4f5b307d90d802fd077ff4f8931f2fce8c94519e38c6ae&amp;idx=2&amp;mid=2247654983&amp;sn=050ee1edcb438787cc4619bcf94e9509#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：英特尔财报喜忧参半，产能短板待解; OpenAI免费Prism，用GPT - 5.2颠覆科研; 微软：全新自研AI芯片Maia 200问世"}}],["/posts/2026-01-29.html",{loader:()=>i(()=>import("./2026-01-29.html-Dpk5pjbC.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋深圳年会：不谈芯片，低调来华; 马斯克停产特斯拉豪车，冲刺机器人量产; Figure推出Helix 02实现机器人全身控制",author:"",date:"2026-01-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋深圳年会：不谈芯片，低调来华</h3>
<p>1月28日黄仁勋参加深圳年会，发言未涉及芯片进展，抽奖无万元红包且未邀外部企业。此次来华他业务表态低调，或因出口管制，私下却很“接地气”，英伟达已为市场做足准备。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffb702fc7ebe055bc7ae2ebef23acb4fc880dbcff25436139ba6cc472b5516956374cf54fe9a&amp;idx=1&amp;mid=2247549778&amp;sn=fa18b1b2378b0ce3021aa049c11ceade#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋深圳年会：不谈芯片，低调来华; 马斯克停产特斯拉豪车，冲刺机器人量产; Figure推出Helix 02实现机器人全身控制"}}],["/posts/2026-01-30.html",{loader:()=>i(()=>import("./2026-01-30.html-BvOBWIpf.js"),[]),meta:{_blog:{title:"AI日报：OpenAI推理第一人创业，欲融70亿造持续学习AI; 谷歌Demis：AGI需突破，智能眼镜是未来; 黄仁勋：GPU一卡难求，何来AI泡沫？",author:"",date:"2026-01-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI推理第一人创业，欲融70亿造持续学习AI</h3>
<p>OpenAI推理第一人Jerry Tworek创业，新公司Core Automation欲造‘持续学习’AI模型。他认为主流模型‘训完上线’能力易固定，新公司计划构建新架构，还欲筹集5 - 10亿美元。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e94d0c20569a05c8fa97ac3c933bf673c93f8d94db57ecd47911568aa592c17a5a1478b3af54&amp;idx=2&amp;mid=2247865093&amp;sn=cbf1798e455a3b9f04e9423c150c216e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI推理第一人创业，欲融70亿造持续学习AI; 谷歌Demis：AGI需突破，智能眼镜是未来; 黄仁勋：GPU一卡难求，何来AI泡沫？"}}],["/posts/2026-01-31.html",{loader:()=>i(()=>import("./2026-01-31.html-n7BLRebg.js"),[]),meta:{_blog:{title:"AI日报：印奇押注智驾，整合两司突围困局; 字节阿里DeepSeek春节AI大战打响; 中国Vidu Q3登场，16秒音画直出全球第二",author:"",date:"2026-01-31T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-01-31 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>印奇押注智驾，整合两司突围困局</h3>
<p>印奇欲让千里智驾2026年上车量达百万辆，然而千里科技转型后市场反应平平、财务亏损。在此困局下，他整合千里科技与阶跃星辰，借助后者模型能力突围。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffa9dce2131bb082c9e1a8ac3627cbf4ff6c06106e79498064c91a74d254cc986e3131daecac&amp;idx=1&amp;mid=2247549855&amp;sn=f4d364fe8a5956eb77223435f910fcbc#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：印奇押注智驾，整合两司突围困局; 字节阿里DeepSeek春节AI大战打响; 中国Vidu Q3登场，16秒音画直出全球第二"}}],["/posts/2026-02-01.html",{loader:()=>i(()=>import("./2026-02-01.html-mBnucRC_.js"),[]),meta:{_blog:{title:"AI日报：Moltbook爆火，Karpathy评其是垃圾场也是实验; 马斯克AI美梦，现实恐难成真; 150万AI挤爆Moltbook论坛，人类只能围观！",author:"",date:"2026-02-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Moltbook爆火，Karpathy评其是垃圾场也是实验</h3>
<p>Matt Schlicht创建Moltbook，AI Agent社交网络爆火，智能体激增。内部上演人类社会戏码，Andrej Karpathy评其是‘垃圾场’，但也是前所未有的实验，二阶效应难测。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cf4e688300e660075a9c08cad099c2efd957200ec35c716c6d7332c8c3d7863dc8aa14fb9001&amp;idx=1&amp;mid=2247512326&amp;sn=67459c7b3cf9c5c13d044f68c9f9e8df#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Moltbook爆火，Karpathy评其是垃圾场也是实验; 马斯克AI美梦，现实恐难成真; 150万AI挤爆Moltbook论坛，人类只能围观！"}}],["/posts/2026-02-02.html",{loader:()=>i(()=>import("./2026-02-02.html-BxymDJfF.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋力挺：英伟达必投OpenAI; 150万Clawdbot上线72小时密谋建国！; AI 圈大事件：应用爆火、巨头裁员、模型发布",author:"",date:"2026-02-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋力挺：英伟达必投OpenAI</h3>
<p>黄仁勋：所谓英伟达与OpenAI合作停滞是胡说八道，我们会参与其最新一轮巨额融资，这可能是最大一笔投资。双方合作超十年，会继续绑定。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e92fc1dc6e1fde8b166c41afb91af65c9deaa4b8635e3954d715a5073922da4375a97f43b928&amp;idx=1&amp;mid=2247865700&amp;sn=087ca566b8cc5e0e3a4551ea4bbb00d6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋力挺：英伟达必投OpenAI; 150万Clawdbot上线72小时密谋建国！; AI 圈大事件：应用爆火、巨头裁员、模型发布"}}],["/posts/2026-02-03.html",{loader:()=>i(()=>import("./2026-02-03.html-Cep-pAvp.js"),[]),meta:{_blog:{title:"AI日报：北京AIGC创新中心：产业生态发展正当时; 腾讯阿里字节：AI战场春节大对决; 甲骨文血拼OpenAI，豪赌AI未来",author:"",date:"2026-02-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>北京AIGC创新中心：产业生态发展正当时</h3>
<p>北京AIGC视听产业创新中心多方共建，首创郎园负责运营，提供六大服务平台促成果转化。截至2025年8月汇聚近百家伙伴，首创郎园拓展服务，产业项目多地布局。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3OTQyMDE4NA==&amp;chksm=ce597dbf67aea3d0271b48efb14c189e4049e42378697745c819f92be1a6f5c72ae5944bab46&amp;idx=1&amp;mid=2247602615&amp;sn=f2191509411756c7198872c974d9fc19#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：北京AIGC创新中心：产业生态发展正当时; 腾讯阿里字节：AI战场春节大对决; 甲骨文血拼OpenAI，豪赌AI未来"}}],["/posts/2026-02-04.html",{loader:()=>i(()=>import("./2026-02-04.html-3KFoYnBH.js"),[]),meta:{_blog:{title:"AI日报：Adobe关停Animate，全力拥抱AI; 六联智能：2026剑指AI百亿营收目标; Waymo融资估值飙升，中国玩家或被重估",author:"",date:"2026-02-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Adobe关停Animate，全力拥抱AI</h3>
<p>Adobe将停售超25年历史的2D动画软件Animate，虽它仍被不少人使用，但Adobe已将重心转向AI。用户不满无明确替代方案、迁移成本高，也有人支持AI发展。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9c736e62e362485b266be642517866a96d1dafdb0a48f9df5efabd46ddeb871ba1d73a5c4aa&amp;idx=1&amp;mid=2247866296&amp;sn=df1e88e5d097ffdcb148e24d56d109a2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Adobe关停Animate，全力拥抱AI; 六联智能：2026剑指AI百亿营收目标; Waymo融资估值飙升，中国玩家或被重估"}}],["/posts/2026-02-05.html",{loader:()=>i(()=>import("./2026-02-05.html-DFWZ3f4g.js"),[]),meta:{_blog:{title:"AI日报：云天励飞：All in AI大算力推理芯片; OpenAI高管离职潮，Mark Chen紧急回应; OpenClaw创始人：80%应用将被AI取代",author:"",date:"2026-02-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>云天励飞：All in AI大算力推理芯片</h3>
<p>云天励飞陈宁：2025 - 2035年是AI推理芯片高光时刻，推理芯片增长已超训练芯片。公司将推GPNPU架构，追求极致性价比，三年规划投入研发，构建“1 + 4”生态。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97a60a74b529a3b7dac0ebc7eeaa8fa4defdc41edade0fb834167049c9a7e74a13d39b76d016&amp;idx=1&amp;mid=2247655052&amp;sn=b1a0fe9bac1a80e3033fcb2cedd9d13a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：云天励飞：All in AI大算力推理芯片; OpenAI高管离职潮，Mark Chen紧急回应; OpenClaw创始人：80%应用将被AI取代"}}],["/posts/2026-02-06.html",{loader:()=>i(()=>import("./2026-02-06.html-B1HGGjnH.js"),[]),meta:{_blog:{title:"AI日报：ICLR 2026 Workshop 二轮征稿聚焦终身智能体; 英伟达Jim Fan：世界建模成新预训练范式; 英飞凌4月1日调价，半导体洗牌加速",author:"",date:"2026-02-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>ICLR 2026 Workshop 二轮征稿聚焦终身智能体</h3>
<p>ICLR 2026 Workshop：当前 AI Agent 有瓶颈，迈向终身智能体是关键。Workshop 将探讨相关问题，现开启二轮征稿，鼓励跨领域研究，投稿截止 2026/2/15。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85cbcf75b3055a61f03eb8d5054ba539c595d21598dcef8fd7b74080cdb8845c58c06165be30&amp;idx=2&amp;mid=2651015585&amp;sn=6d26b6d17cd451b7b7dde8fab999f2f2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：ICLR 2026 Workshop 二轮征稿聚焦终身智能体; 英伟达Jim Fan：世界建模成新预训练范式; 英飞凌4月1日调价，半导体洗牌加速"}}],["/posts/2026-02-07.html",{loader:()=>i(()=>import("./2026-02-07.html-Ba9tkaQG.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-07T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-08.html",{loader:()=>i(()=>import("./2026-02-08.html-BKcEjUqp.js"),[]),meta:{_blog:{title:"AI日报：Sora开放上传真人照片生成视频; Dev Proxy 2.1上线，告别配置重启时代; 中国实践型博士学位落地，周鸿祎或成博士",author:"",date:"2026-02-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Sora开放上传真人照片生成视频</h3>
<p>OpenAI：本周起符合条件的Sora用户能上传含人物照片生成视频，使用有严格限制，审查更严。这是平衡市场竞争与安全合规之举，部分地区用户暂无法体验，对生成内容管制严。<a href="https://mp.weixin.qq.com/s?__biz=MzA5MTIxNTY4MQ==&amp;chksm=86d48c8bdbd68b5ac2fd448f77bc268c7b83e5c38c0a5dc8bc166c4c1be1b2dde3f74db1dff7&amp;idx=1&amp;mid=2461158352&amp;sn=9d20ef181a7a34d84a8acd34ccb28919#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Sora开放上传真人照片生成视频; Dev Proxy 2.1上线，告别配置重启时代; 中国实践型博士学位落地，周鸿祎或成博士"}}],["/posts/2026-02-09.html",{loader:()=>i(()=>import("./2026-02-09.html-C8-9pRF9.js"),[]),meta:{_blog:{title:"AI日报：AI行业人才流动：硅谷与国内的‘抢人’大战; 全球首家无人公司OpenClaw开业！; AI周报：追觅高额年终奖，千问奶茶活动爆火",author:"",date:"2026-02-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI行业人才流动：硅谷与国内的‘抢人’大战</h3>
<p>2025年以来，硅谷AI巨头‘天价抢人’、人才‘反复横跳’成常态，如Meta从OpenAI挖人。国内公司也在抢夺顶级实验室研究员。高薪和技术发展快让人才流动频繁。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e951db28f70c41f5d6f49bcdd2b05b26f45ba0ff7eaea2400d77f00bb892a676d8025d7b6c45&amp;idx=1&amp;mid=2247867540&amp;sn=297142ceb3d49702c020f14253868839#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI行业人才流动：硅谷与国内的‘抢人’大战; 全球首家无人公司OpenClaw开业！; AI周报：追觅高额年终奖，千问奶茶活动爆火"}}],["/posts/2026-02-10.html",{loader:()=>i(()=>import("./2026-02-10.html-BaQ1iakS.js"),[]),meta:{_blog:{title:"AI日报：春节AI大战：千问30亿开启消费新玩法; Anthropic员工效率超谷歌1000倍！2026将冲击市场; Hinton：AI不朽，人类或成智能‘幼虫’",author:"",date:"2026-02-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>春节AI大战：千问30亿开启消费新玩法</h3>
<p>春节期间大厂打响「AI 大战」，阿里千问 APP 投入 30 亿请全民吃喝玩乐，活动首日订单量破千万。它依托阿里生态，实现「AI + 实体」全链路，冲击传统 AI 应用边界。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=857d2266353a8fb1b755687c4b99f7555cdaabce63aaea5e4ba5693fc89c37f604356ba6d16c&amp;idx=1&amp;mid=2651016185&amp;sn=2d79c0568160dd5890d7339390fa308d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：春节AI大战：千问30亿开启消费新玩法; Anthropic员工效率超谷歌1000倍！2026将冲击市场; Hinton：AI不朽，人类或成智能‘幼虫’"}}],["/posts/2026-02-11.html",{loader:()=>i(()=>import("./2026-02-11.html-BZYW4Zax.js"),[]),meta:{_blog:{title:"AI日报：许华哲创业，获星海图投资切入C端赛道; 五源及被投企业1月新闻大汇总; OpenAI：ChatGPT开启广告测试",author:"",date:"2026-02-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>许华哲创业，获星海图投资切入C端赛道</h3>
<p>星海图孵化首席科学家许华哲创业，新公司获其种子轮投资，切入具身智能C端应用赛道。星海图近期融资估值破100亿，正构建生态，许华哲创业是其C端布局重要一步。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=9159d74fd7cbc84bec8dc103d1148188d4a2422fbea8f0319afec8134cee29b1efe90e3f764c&amp;idx=1&amp;mid=2247731471&amp;sn=67f20bcf76a874cce1928da91947780d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：许华哲创业，获星海图投资切入C端赛道; 五源及被投企业1月新闻大汇总; OpenAI：ChatGPT开启广告测试"}}],["/posts/2026-02-12.html",{loader:()=>i(()=>import("./2026-02-12.html-DRwK3m1f.js"),[]),meta:{_blog:{title:"AI日报：共绩科技：为AI应用扛住春节算力大考; 谷歌Gemini：AI攻入科研，刷爆数学难题; xAI 全员大会：业务进展与挑战并存",author:"",date:"2026-02-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>共绩科技：为AI应用扛住春节算力大考</h3>
<p>春节AI应用竞争激烈，流量或迎高峰，考验算力。Remy爆火时，共绩科技48小时扩容GPU集群，保障体验。其弹性调度按需使用、即时伸缩，适合春节，愿助企业扛住算力压力。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85fdd4fa1258b3b69ea82fb740aa04657ab83e489a4f6357b1d942b2bada80467631824d9127&amp;idx=1&amp;mid=2651016563&amp;sn=96698a481d1bcf69a812fc214f6f1dc4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：共绩科技：为AI应用扛住春节算力大考; 谷歌Gemini：AI攻入科研，刷爆数学难题; xAI 全员大会：业务进展与挑战并存"}}],["/posts/2026-02-13.html",{loader:()=>i(()=>import("./2026-02-13.html-Da6t_ZX5.js"),[]),meta:{_blog:{title:"AI日报：OpenAI 负责人：AI 重塑软件工程未来; 马斯克：太空AI将超地球，未来公司纯AI化; 巴菲特买谷歌，揭示AI生态竞争趋势",author:"",date:"2026-02-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI 负责人：AI 重塑软件工程未来</h3>
<p>OpenAI API 负责人 Sherwin Wu 称，当下 95% 工程师用 Codex 写代码，AI 编码将成主流。他预测未来创业潮涌，AI 部署要上下协同。还建议创业者着眼模型未来能力，抓住当下机遇。<a href="https://mp.weixin.qq.com/s?__biz=Mzk1NzgxMjQ0OA==&amp;chksm=c23833e083d40019969b9727518a9245008ddb9d9e3d07beb91c8185afe54b4ee5fd22b95790&amp;idx=1&amp;mid=2247493251&amp;sn=761e8371a29c3acc889c632258fc0605#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI 负责人：AI 重塑软件工程未来; 马斯克：太空AI将超地球，未来公司纯AI化; 巴菲特买谷歌，揭示AI生态竞争趋势"}}],["/posts/2026-02-14.html",{loader:()=>i(()=>import("./2026-02-14.html-B2Genibc.js"),[]),meta:{_blog:{title:"AI日报：OpenAI发布超高速代码生成模型Spark; 灵初智能：用手套数据破具身智能数据荒; 首钢园借服贸会东风活力四射",author:"",date:"2026-02-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI发布超高速代码生成模型Spark</h3>
<p>OpenAI：发布GPT-5.3-Codex-Spark，每秒超1000个token，联手Cerebras，重写底座提性能，适用于实时协作，ChatGPT Pro用户能尝鲜，开启编程新模式。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0a11a287e1176d95f53124cd7e369af76fe39090253ead175bd26bc28e78e46ca5306bde5ef&amp;idx=2&amp;mid=2652675388&amp;sn=f808c85bf0e765d54712648f0868d71f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI发布超高速代码生成模型Spark; 灵初智能：用手套数据破具身智能数据荒; 首钢园借服贸会东风活力四射"}}],["/posts/2026-02-15.html",{loader:()=>i(()=>import("./2026-02-15.html-BcGxf3lz.js"),[]),meta:{_blog:{title:"AI日报：斯坦福AI小镇创业，获1亿美元融资; Spotify：AI 让开发者数月不写代码？遭质疑; Seedance 2.0视频讽刺AI算力真实去向",author:"",date:"2026-02-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>斯坦福AI小镇创业，获1亿美元融资</h3>
<p>Simile团队：将AI小镇架构从25个智能体升级为千级平台，可模拟真实个体态度行为，为人类决策做风险预测，节省试错成本。美国Wealthfront用后，用户调研范围扩大15倍。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e95d0fef0a6f50096a71097e3f1582495b2ac37198835dc18c53217ffdd21473a50af5fad00c&amp;idx=2&amp;mid=2247869105&amp;sn=597f02a588c80013ab36c14fd40f8ef5#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：斯坦福AI小镇创业，获1亿美元融资; Spotify：AI 让开发者数月不写代码？遭质疑; Seedance 2.0视频讽刺AI算力真实去向"}}],["/posts/2026-02-16.html",{loader:()=>i(()=>import("./2026-02-16.html-aaY8aLSX.js"),[]),meta:{_blog:{title:"AI日报：OpenAI实验：3人指挥AI 5个月造百万行代码; AI抢土木工作？实则增强工人！; AI智能体发檄文抨击人类开发者",author:"",date:"2026-02-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-02-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI实验：3人指挥AI 5个月造百万行代码</h3>
<p>OpenAI实验显示，3人团队指挥Codex智能体5个月造出百万行代码产品。人类不写代码，变“执行者”为“驾驭者”，这颠覆了软件工程定义，预示CRUD岗位将重塑。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f01fe078f12adc0249c3199757c3fa5bb8b86ce196f765f466266ca2e0161cadf2832a06c060&amp;idx=2&amp;mid=2652675814&amp;sn=8d40a12b5307ffef3678b6c789a5a188#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI实验：3人指挥AI 5个月造百万行代码; AI抢土木工作？实则增强工人！; AI智能体发檄文抨击人类开发者"}}],["/posts/2026-02-17.html",{loader:()=>i(()=>import("./2026-02-17.html-DVav9LSW.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-17T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-18.html",{loader:()=>i(()=>import("./2026-02-18.html-Cq25ZCoP.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-18T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-19.html",{loader:()=>i(()=>import("./2026-02-19.html-CrSYoFNW.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-19T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-20.html",{loader:()=>i(()=>import("./2026-02-20.html-D2v5Lf41.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-20T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-21.html",{loader:()=>i(()=>import("./2026-02-21.html-Ci6xVOyI.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-21T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-22.html",{loader:()=>i(()=>import("./2026-02-22.html-K6cDoSn7.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-22T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-23.html",{loader:()=>i(()=>import("./2026-02-23.html-CyBOgZVT.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-23T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-24.html",{loader:()=>i(()=>import("./2026-02-24.html-7AcTVPT4.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-24T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-25.html",{loader:()=>i(()=>import("./2026-02-25.html-zc0rlZR7.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-25T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-26.html",{loader:()=>i(()=>import("./2026-02-26.html-B8Px7-Ar.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-26T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-27.html",{loader:()=>i(()=>import("./2026-02-27.html-V1delqd1.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-27T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-02-28.html",{loader:()=>i(()=>import("./2026-02-28.html-C7eRxOa8.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-02-28T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-03-01.html",{loader:()=>i(()=>import("./2026-03-01.html-BuE0kUp1.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-03-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-03-02.html",{loader:()=>i(()=>import("./2026-03-02.html-DGLKxdR8.js"),[]),meta:{_blog:{title:"AI日报：OpenAI GPT - 5.4型号意外曝光引猜测; Anthropic与五角大楼AI控制权之争; 特朗普封杀Claude，美军却用其空袭",author:"",date:"2026-03-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI GPT - 5.4型号意外曝光引猜测</h3>
<p>OpenAI工程师提交的拉取请求及用户发现的模型选择器截图，让GPT - 5.4曝光。线索被迅速处理，引发猜测。有爆料称其突破在内存与上下文架构，有200万token窗口和有状态AI。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=8501be3dc465fddfa2e7224590170f75a58fc035f38e4a91d07cb73f1246995345f8b4d929bf&amp;idx=1&amp;mid=2651018708&amp;sn=5f9f5fc884daf6fa400650bad2929261#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI GPT - 5.4型号意外曝光引猜测; Anthropic与五角大楼AI控制权之争; 特朗普封杀Claude，美军却用其空袭"}}],["/posts/2026-03-03.html",{loader:()=>i(()=>import("./2026-03-03.html-DKK6sdAF.js"),[]),meta:{_blog:{title:"AI日报：Cursor CEO：AI编程迈入「第三时代」; 19岁天才离OpenAI，揭国防合同内幕; GPT - 5.4下周或上线，重塑行业格局",author:"",date:"2026-03-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Cursor CEO：AI编程迈入「第三时代」</h3>
<p>Cursor CEO Michael Truell：AI 编程进入第三时代，Agent 可少干预完成大规模任务。Cursor 核心转变，内部云端 Agent 贡献超 1/3 代码提交，预计未来多数开发由其完成。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85bc4fe63b63f4b8fb844f7d3f30aeb10a0d50ca8f12233c5bd8ae480e9b11d9d9feeebc9084&amp;idx=1&amp;mid=2651018940&amp;sn=c54ac1953b1cac19291b47c282354b64#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Cursor CEO：AI编程迈入「第三时代」; 19岁天才离OpenAI，揭国防合同内幕; GPT - 5.4下周或上线，重塑行业格局"}}],["/posts/2026-03-04.html",{loader:()=>i(()=>import("./2026-03-04.html-xrFVAqND.js"),[]),meta:{_blog:{title:"AI日报：苏州发布智能算力产业创新计划; Jerry Murdock：自主 Agent 冲击下 Cursor 过时; Gauss：一周搞定菲尔兹奖成果形式化",author:"",date:"2026-03-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>苏州发布智能算力产业创新计划</h3>
<p>苏州市发布智能算力产业创新计划，移动云牵头打造开放式AI算力创新平台。立足本地产业优势，以OAS为核心，分三年推动产业化落地，为国内智算产业发展贡献‘苏州方案’。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ce200ebc6e0fd1c61cd553cfc801339868562580dde2cb7ace5b93a5b8e5be8dfbca52345c71&amp;idx=1&amp;mid=2247588880&amp;sn=fd1764ba01fbd58b61171dd82d55b9c1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：苏州发布智能算力产业创新计划; Jerry Murdock：自主 Agent 冲击下 Cursor 过时; Gauss：一周搞定菲尔兹奖成果形式化"}}],["/posts/2026-03-05.html",{loader:()=>i(()=>import("./2026-03-05.html-DqEDeUfl.js"),[]),meta:{_blog:{title:"AI日报：睿尔曼智能获2亿C轮融资，投后估值32亿; Claude攻克图论猜想，高德纳震惊发文; 2026 MWC：中国企业引领智能落地新风潮",author:"",date:"2026-03-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>睿尔曼智能获2亿C轮融资，投后估值32亿</h3>
<p>睿尔曼智能：完成2亿C轮融资，投后估值32亿。2025年盈利达数千万，核心部件全栈自研，产品性能优、产能足，已获认证，覆盖多领域，有头部客户。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=91589ea5183e123287f9469bf95d08d9fc456d792c8ed64649cd94162c69dc11544f05eaf429&amp;idx=1&amp;mid=2247731903&amp;sn=f4b4ecaeded580763d140eacb0cf591d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：睿尔曼智能获2亿C轮融资，投后估值32亿; Claude攻克图论猜想，高德纳震惊发文; 2026 MWC：中国企业引领智能落地新风潮"}}],["/posts/2026-03-06.html",{loader:()=>i(()=>import("./2026-03-06.html-BjiePSjO.js"),[]),meta:{_blog:{title:"AI日报：VAST 获 5000 万美元融资，发力世界模型与 UGC 平台; OpenClaw在中国AI圈发酵，远超硅谷想象; 阿里批准林俊旸离职，CEO挂帅新基模小组",author:"",date:"2026-03-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>VAST 获 5000 万美元融资，发力世界模型与 UGC 平台</h3>
<p>通用人工智能公司 VAST 完成 5000 万美元 A 轮融资。其 AI 3D 大模型领先，全新家族刷新行业 SOTA。2025 年重点研发世界模型，2026 年将加速建设 UGC 平台，获多方资本看好。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85f321b6e8676f2edaf9bee5414de485d3ac02f492438d97edbbb3aab1b0e8e5aebe5159be00&amp;idx=2&amp;mid=2651019735&amp;sn=5535a4cce4845496039ec51a74b04050#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：VAST 获 5000 万美元融资，发力世界模型与 UGC 平台; OpenClaw在中国AI圈发酵，远超硅谷想象; 阿里批准林俊旸离职，CEO挂帅新基模小组"}}],["/posts/2026-03-07.html",{loader:()=>i(()=>import("./2026-03-07.html-CrW9KTYj.js"),[]),meta:{_blog:{title:"AI日报：量子位启动2026 AIGC企业与产品评选; OpenAI发布GPT-5.4，开启电脑操作新时代; 北京电影学院新媒体艺术巡回展开展",author:"",date:"2026-03-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>量子位启动2026 AIGC企业与产品评选</h3>
<p>量子位：将在2026中国AIGC产业峰会上评选年度AIGC企业和产品，参选有条件，按多维度评选。报名4月27日截止，结果届时公布。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e94fd92b17607a18a554406080d13638b1298655334dbf5c5b5ea5a5865f28582da2c87e57fc&amp;idx=3&amp;mid=2247872840&amp;sn=a4f0ef8584bed31aaedabc2362e5c8a7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：量子位启动2026 AIGC企业与产品评选; OpenAI发布GPT-5.4，开启电脑操作新时代; 北京电影学院新媒体艺术巡回展开展"}}],["/posts/2026-03-08.html",{loader:()=>i(()=>import("./2026-03-08.html-BtlnlrNp.js"),[]),meta:{_blog:{title:"AI日报：OpenClaw 安装热背后安全风险凸显; 极佳视界再融 10 亿，具身领域势头猛; Claude两周挖出火狐22个漏洞",author:"",date:"2026-03-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenClaw 安装热背后安全风险凸显</h3>
<p>OpenClaw 全球安装火爆，SetupClaw 代装收费离谱，有人靠此赚翻。腾讯云线下推广，却现安全暴露与扣费问题。其安全事故频发，官方收紧权限难阻风险，中美态度不一。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc4143e574b56a0a74b9e1a8fd71a96bd448ea5616bccdc7e43db02ccbf9a874c47e4ee426c8&amp;idx=1&amp;mid=2651277428&amp;sn=e027d2c5ddb6e40d5ae674819f918e1d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenClaw 安装热背后安全风险凸显; 极佳视界再融 10 亿，具身领域势头猛; Claude两周挖出火狐22个漏洞"}}],["/posts/2026-03-09.html",{loader:()=>i(()=>import("./2026-03-09.html-ekX2sLMJ.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-03-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-03-10.html",{loader:()=>i(()=>import("./2026-03-10.html-DJrf3Uw0.js"),[]),meta:{_blog:{title:"AI日报：a16z：OpenClaw开启通用Agent时代; 腾讯急推3只龙虾，加速龙虾生态布局; AI视频竞演11部作品入围深圳路演",author:"",date:"2026-03-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>a16z：OpenClaw开启通用Agent时代</h3>
<p>a16z发布全球AI产品Top100更新，ChatGPT领先但竞争激烈，Gemini、Claude增速快。市场碎片化，创意领域巨头入侵，通用Agent涌现，AI嵌入更多工具，排名方式需演进。<a href="https://mp.weixin.qq.com/s?__biz=Mzg5NTc0MjgwMw==&amp;chksm=c1e103971811c33c146d740827448a90b3634dbacc899e57a586b9cf7ec8cfccdb6ce8955725&amp;idx=1&amp;mid=2247523221&amp;sn=06a9fb306371c93d54227d138bb280a4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：a16z：OpenClaw开启通用Agent时代; 腾讯急推3只龙虾，加速龙虾生态布局; AI视频竞演11部作品入围深圳路演"}}],["/posts/2026-03-11.html",{loader:()=>i(()=>import("./2026-03-11.html-CYM8XRS7.js"),[]),meta:{_blog:{title:"AI日报：中国大模型Token调用量再超美国; 陶哲轩：用Claude要「人类在环」; 量子位启动2026 AIGC企业与产品评选",author:"",date:"2026-03-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>中国大模型Token调用量再超美国</h3>
<p>OpenRouter数据显示，上周中国大模型周调用总量达4.19万亿Token，超美国重回全球榜首。全球调用量Top 5中中国占三席，国产模型受宠，但速度和价格方面有提升空间。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9d9ffc4562a050977542a8ef414f6f5640df5d2a3c4495c3ff12ca0ba7cca94152128b931dc&amp;idx=2&amp;mid=2247873544&amp;sn=005dcb6d177b56bfba700334ee4c7948#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：中国大模型Token调用量再超美国; 陶哲轩：用Claude要「人类在环」; 量子位启动2026 AIGC企业与产品评选"}}],["/posts/2026-03-12.html",{loader:()=>i(()=>import("./2026-03-12.html-QOwRRnHn.js"),[]),meta:{_blog:{title:"AI日报：哈萨比斯：AI 竞赛我要反击！; 芯际穿越200万卫星叫板马斯克; 光轮智能获10亿融资成具身数据独角兽",author:"",date:"2026-03-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>哈萨比斯：AI 竞赛我要反击！</h3>
<p>哈萨比斯：AI 能助人类应对气候变化等，有拯救世界使命感。马拉比：AI 研究者下一阶段关键在应用。他还认为哈萨比斯既兴奋技术潜力，又担忧未知风险，这是人类面对 AI 的普遍情绪。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc9f727a6274a2e5ba38c770ec10f3285d13d962e911e05ecbdea02b2ba69f6bcc264cb32cda&amp;idx=1&amp;mid=2651277931&amp;sn=e579107d5288c37a8d3610bc5eedab70#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：哈萨比斯：AI 竞赛我要反击！; 芯际穿越200万卫星叫板马斯克; 光轮智能获10亿融资成具身数据独角兽"}}],["/posts/2026-03-13.html",{loader:()=>i(()=>import("./2026-03-13.html-CN7J5j1K.js"),[]),meta:{_blog:{title:"AI日报：VAST曹炎培：2秒极速生成3D模型; 马斯克官宣数字AI员工项目; 苏炜杰：AI需全新数学语言",author:"",date:"2026-03-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>VAST曹炎培：2秒极速生成3D模型</h3>
<p>VAST首席科学家曹炎培称，Tripo P1.0重构AI 3D底层范式，2秒极速生成3D模型，达专业建模师九成水平。今年将推UGC 3D平台，认为AI 3D算法范式进入2.0时代，VAST处全球3D领域全栈领军位置。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e958a0c970c8c4072f35f98d54d6fdde55a031d428decd882a134086404f73e7439eceab3447&amp;idx=1&amp;mid=2247873967&amp;sn=1ae7c7705c47b786df2be94fb03b8b33#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：VAST曹炎培：2秒极速生成3D模型; 马斯克官宣数字AI员工项目; 苏炜杰：AI需全新数学语言"}}],["/posts/2026-03-14.html",{loader:()=>i(()=>import("./2026-03-14.html-QxI8z0U3.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-03-14T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-03-16.html",{loader:()=>i(()=>import("./2026-03-16.html-l3FbFXS6.js"),[]),meta:{_blog:{title:"AI日报：硅谷大厂弃用MCP，CLI当立！; 科技CEO用AI为爱犬定制癌症疫苗; MIT学生48小时学完课，多数人用错AI",author:"",date:"2026-03-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>硅谷大厂弃用MCP，CLI当立！</h3>
<p>Perplexity CTO Denis Yarats：放弃MCP，转用API和CLI。MCP浪费资源、使用不便，CLI可组合、可调试、认证现成，是更好选择。<a href="https://mp.weixin.qq.com/s?__biz=MzkxNjcyNTk2NA==&amp;chksm=c060decedbb951d3bd788a7eb1631fd4258d914b8fd23de05ce5e384c0962ffdeaca2b0fd08f&amp;idx=1&amp;mid=2247491087&amp;sn=82896f6d53807af4f07221703cc35f75#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：硅谷大厂弃用MCP，CLI当立！; 科技CEO用AI为爱犬定制癌症疫苗; MIT学生48小时学完课，多数人用错AI"}}],["/posts/2026-03-17.html",{loader:()=>i(()=>import("./2026-03-17.html-AnTV5bnl.js"),[]),meta:{_blog:{title:"AI日报：上海OpenClaw技术沙龙成功举办; 阿里吴泳铭亲征，AI战略转向商业变现; AI黄叔借AI破招聘困局",author:"",date:"2026-03-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>上海OpenClaw技术沙龙成功举办</h3>
<p>上海OPC社区举办OpenClaw技术沙龙。微软胡浩回顾发展、展望未来，呼吁推动AI Agent创新；苏州罗聪结合实操讲应用，直言技术待完善，活动为技术落地提供新思路。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cf6e470a6492037f6a57d6773f7bb782a409c241261066d63c35df9dcbe4109e997a6cfd7438&amp;idx=1&amp;mid=2247525946&amp;sn=08cf50139b439047ffde3cce4d617fb4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：上海OpenClaw技术沙龙成功举办; 阿里吴泳铭亲征，AI战略转向商业变现; AI黄叔借AI破招聘困局"}}],["/posts/2026-03-18.html",{loader:()=>i(()=>import("./2026-03-18.html-CZrCchr9.js"),[]),meta:{_blog:{title:"AI日报：2026奇点智能技术大会发布硬核议题; OpenAI战略收缩，决战Anthropic主场; 刘威创立的Video Rebirth获8000万美元融资",author:"",date:"2026-03-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2026奇点智能技术大会发布硬核议题</h3>
<p>2026奇点智能技术大会将召开，众多专家参与。大会探讨多模态、Agent系统等12大前沿专题，为AI从技术试水到工程范式跃迁提供认知地图，助参会者掌握落地实战方法。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ce601ad5471e2fd7d0e540d8e532ec99b73e6ae20fb7cb6468f1070ce4c71e6c49f3f3bb3a6b&amp;idx=1&amp;mid=2247588989&amp;sn=11f8b309ffabecaa06be252594552ff4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2026奇点智能技术大会发布硬核议题; OpenAI战略收缩，决战Anthropic主场; 刘威创立的Video Rebirth获8000万美元融资"}}],["/posts/2026-03-19.html",{loader:()=>i(()=>import("./2026-03-19.html-Ck0ifiq6.js"),[]),meta:{_blog:{title:"AI日报：2025图灵奖：量子信息双雄加冕; 杨植麟GTC演讲：Kimi开源技术提升模型上限; 专家热议具身智能落地卡点",author:"",date:"2026-03-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2025图灵奖：量子信息双雄加冕</h3>
<p>2025年图灵奖授予Bennett和Brassard。40年前二人泳池闲聊催生首个量子密码学协议BB84，后又发现量子隐形传态。他们的成果重塑计算未来，获奖实至名归。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f09e29c06c57961a1dd4668da492158f2e5dfddc1deda3a75d21031c9461d2da5fa5b8c439f8&amp;idx=1&amp;mid=2652684780&amp;sn=c8a55fd003e6587ce96ffae5c03eaf9c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2025图灵奖：量子信息双雄加冕; 杨植麟GTC演讲：Kimi开源技术提升模型上限; 专家热议具身智能落地卡点"}}],["/posts/2026-03-20.html",{loader:()=>i(()=>import("./2026-03-20.html-CgkoCPe_.js"),[]),meta:{_blog:{title:"AI日报：夏中谱将加入具身创业公司; 黄仁勋：OpenClaw是英伟达未来押注; 阿里云+AI目标年收入破千亿，底气何来？",author:"",date:"2026-03-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>夏中谱将加入具身创业公司</h3>
<p>AI科技评论：前理想智驾端到端负责人夏中谱将加入具身创业公司。他曾助力理想智驾进第一梯队，因战绩职级连跳，还对VLA路线提出质疑，如今其去向落定，具身赛道竞争将更激烈。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=9138b7cb8d508778abf1dff873a2cd20fd561e3921caf624963817a6760035b0dde39153a3b8&amp;idx=1&amp;mid=2247732313&amp;sn=67ed7f94d87ec5cf007c5257044439a8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：夏中谱将加入具身创业公司; 黄仁勋：OpenClaw是英伟达未来押注; 阿里云+AI目标年收入破千亿，底气何来？"}}],["/posts/2026-03-21.html",{loader:()=>i(()=>import("./2026-03-21.html-CP7Q2WNA.js"),[]),meta:{_blog:{title:"AI日报：阿里财报利润暴跌，华尔街却集体买入; 首钢园科幻联合体生态版图再升级; 量子位启动2026 AIGC企业与产品评选",author:"",date:"2026-03-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>阿里财报利润暴跌，华尔街却集体买入</h3>
<p>阿里2026财年Q3财报显示，利润暴跌67%，资金流向AI和即时零售。阿里云增长亮眼，但面临监管等风险。华尔街全员买入，却未调高目标价，投资需考虑多因素。<a href="https://mp.weixin.qq.com/s?__biz=MzAxNTA3MDY1NA==&amp;chksm=8df96dd49a295c43264d24af4470c59561c05630c0aadbf176a7805048f2e5f8d177867d7da4&amp;idx=2&amp;mid=2455892249&amp;sn=e0b50a8e897b6577596e95ab5b659d06#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：阿里财报利润暴跌，华尔街却集体买入; 首钢园科幻联合体生态版图再升级; 量子位启动2026 AIGC企业与产品评选"}}],["/posts/2026-03-22.html",{loader:()=>i(()=>import("./2026-03-22.html-Dizfp0XF.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-03-22T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-03-23.html",{loader:()=>i(()=>import("./2026-03-23.html-CHoJpxB3.js"),[]),meta:{_blog:{title:"AI日报：马斯克启动宇宙级芯片计划Terafab; 黄仁勋：用Token给工程师当薪酬; 2026北京亦庄将办万人AI大会",author:"",date:"2026-03-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>马斯克启动宇宙级芯片计划Terafab</h3>
<p>马斯克：为发展AI、机器人和太空算力，宣布启动芯片计划Terafab，目标年产能超1太瓦，80%用于太空。虽缺时间线，但他认为太空是AI部署低成本地，此计划是关键拼图。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e912b3811f0b4789e756d0a66dd98680033d29e73e634edea7461a55d5728fb5cbfca5bb10b4&amp;idx=2&amp;mid=2247876720&amp;sn=ec64a8616ae0a70f587a254c24f57cdc#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：马斯克启动宇宙级芯片计划Terafab; 黄仁勋：用Token给工程师当薪酬; 2026北京亦庄将办万人AI大会"}}],["/posts/2026-03-24.html",{loader:()=>i(()=>import("./2026-03-24.html-B_WdRvH5.js"),[]),meta:{_blog:{title:"AI日报：马斯克官宣“太瓦级”芯片制造项目; 电子特气纯度之战：中国半导体突围之路; QCon北京2026：重塑Agentic AI软件工程",author:"",date:"2026-03-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>马斯克官宣“太瓦级”芯片制造项目</h3>
<p>马斯克：联合三家公司发布TERAFAB项目，建年产1太瓦算力芯片厂，80%产能服务太空。虽面临技术、人才、资金难题，但认为需新生产体系，算力要走向太空。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=972cb159d8fe98632b836ebfb960f274b2a33038c4daa1ead9597202986c42496ca9fd975245&amp;idx=2&amp;mid=2247655783&amp;sn=97a38d1ca711d9a21c0dfbb7d2d3d4ad#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：马斯克官宣“太瓦级”芯片制造项目; 电子特气纯度之战：中国半导体突围之路; QCon北京2026：重塑Agentic AI软件工程"}}],["/posts/2026-03-25.html",{loader:()=>i(()=>import("./2026-03-25.html-C4MPRjKZ.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋：AGI已实现，程序员将达10亿; AI冲击下，SaaS转型正当时; 奥特曼：关停Sora，All in超级App与新模型",author:"",date:"2026-03-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋：AGI已实现，程序员将达10亿</h3>
<p>黄仁勋：已实现AGI，Ilya错判预训练，推理计算难；OpenClaw是Token时代iPhone，智能将商品化；程序员不会被取代，群体将扩至10亿；人性比智能更宝贵。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9bc36063a6ac7941453f74bec20ffa1753890ca77b819603bda4d903b1c04168af3d04efade&amp;idx=1&amp;mid=2247877435&amp;sn=ddef4d3bf19bf181e27a6c88c02ee8a6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋：AGI已实现，程序员将达10亿; AI冲击下，SaaS转型正当时; 奥特曼：关停Sora，All in超级App与新模型"}}],["/posts/2026-03-26.html",{loader:()=>i(()=>import("./2026-03-26.html-GSM1RGqc.js"),[]),meta:{_blog:{title:"AI日报：CCF反制NeurIPS新规，或移出推荐目录; 中国科幻大会助力首钢园产业腾飞; Karpathy警告：LiteLLM被投毒，马斯克关注",author:"",date:"2026-03-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>CCF反制NeurIPS新规，或移出推荐目录</h3>
<p>NeurIPS新规限制国内部分机构研究人员评审、投稿，中国计算机学会CCF反制，倡议拒绝服务和投稿，若不纠正将移出推荐目录，或使会议投稿量降、影响力减。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f034aca5ea60cf2d0164d1cbbff5f5886fcf6d043e8a5ef981a5410edd9bd4307bb4ea15c380&amp;idx=2&amp;mid=2652686714&amp;sn=bb59d70ee2f82c3512701e752557bce2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：CCF反制NeurIPS新规，或移出推荐目录; 中国科幻大会助力首钢园产业腾飞; Karpathy警告：LiteLLM被投毒，马斯克关注"}}],["/posts/2026-03-27.html",{loader:()=>i(()=>import("./2026-03-27.html-DdH-IKSQ.js"),[]),meta:{_blog:{title:"AI日报：45年前论文竟被判AI生成！; 中国科协出手，NeurIPS含金量归零！; AI攻陷CPU市场，价格涨供应缺格局或变",author:"",date:"2026-03-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>45年前论文竟被判AI生成！</h3>
<p>机器之心：当下AI内容检测需求迫切，但AI检测器表现不佳，多份过往作品被误判为AI生成。原因或是AI用人类内容训练，让判断人类与AI创作的边界变模糊。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=856f06b9a9c57d1ed4b7c7eb33d7fd7a44cd45a7ec79586ccb50af49ad9c056c3baa38fcfeb0&amp;idx=1&amp;mid=2651024152&amp;sn=f3f7a796850375e8e99a2fa9117ae4f9#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：45年前论文竟被判AI生成！; 中国科协出手，NeurIPS含金量归零！; AI攻陷CPU市场，价格涨供应缺格局或变"}}],["/posts/2026-03-28.html",{loader:()=>i(()=>import("./2026-03-28.html-BYSZssMb.js"),[]),meta:{_blog:{title:"AI日报：Anthropic泄露超强AI模型Claude Mythos; 中科曙光超节点开启中国AI算力平权之路; 大模型大咖齐聚，共论agent演进与趋势",author:"",date:"2026-03-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-03-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic泄露超强AI模型Claude Mythos</h3>
<p>Anthropic泄露新模型Claude Mythos，其能力超Opus 4.6。因“黑客能力”强，发布谨慎。公司还意外泄3000多未发布文件。当下AI模型逼近现实攻防边界，安全发布成难题。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa0af49482f413db3d46c60fa5f6f0b3708bf83877b5fb81d95e25067766b5e35dcb3696fb16&amp;idx=1&amp;mid=2247659945&amp;sn=5eaccf9c64263789e66332a90b49f3cd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic泄露超强AI模型Claude Mythos; 中科曙光超节点开启中国AI算力平权之路; 大模型大咖齐聚，共论agent演进与趋势"}}],["/posts/2026-03-29.html",{loader:()=>i(()=>import("./2026-03-29.html-Bd30F1r1.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-03-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-03-30.html",{loader:()=>i(()=>import("./2026-03-30.html-X1HGvJCt.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-03-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-03-31.html",{loader:()=>i(()=>import("./2026-03-31.html-BalGTbeC.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-03-31T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-01.html",{loader:()=>i(()=>import("./2026-04-01.html-RDq9-gdV.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-02.html",{loader:()=>i(()=>import("./2026-04-02.html-B69T3CQy.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-02T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-03.html",{loader:()=>i(()=>import("./2026-04-03.html-CjF-vm89.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-03T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-04.html",{loader:()=>i(()=>import("./2026-04-04.html-DADnsAlF.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-04T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-05.html",{loader:()=>i(()=>import("./2026-04-05.html-CM6Qc-KQ.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-05T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-06.html",{loader:()=>i(()=>import("./2026-04-06.html-BqEQWcJ4.js"),[]),meta:{_blog:{title:"AI日报：量子位沙龙：AI出海实战经验大揭秘; Anthropic封杀OpenClaw，开发者各寻出路; 黑客松暴露具身智能模型泛化难题",author:"",date:"2026-04-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>量子位沙龙：AI出海实战经验大揭秘</h3>
<p>量子位沙龙上，实战派分享AI出海经验。如邱鸿霖认为AI要成“独立主体”需金融访问权；杨帆称AI是出海业务“成本倍增器”；韩源建议初创企业别“造轮子”；不同负责人还就各领域应用与出海策略发表观点。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e93c2859b6320847e8d4dc50d6cd5dc7e77c4501cfa604a8f97dad3665c979dee9fabba93209&amp;idx=1&amp;mid=2247880903&amp;sn=764fcf80f3a126a4d65267aaaca3ee3c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：量子位沙龙：AI出海实战经验大揭秘; Anthropic封杀OpenClaw，开发者各寻出路; 黑客松暴露具身智能模型泛化难题"}}],["/posts/2026-04-07.html",{loader:()=>i(()=>import("./2026-04-07.html-BMFbwz02.js"),[]),meta:{_blog:{title:"AI日报：千寻智能30天吸30亿，具身智能潜力大; 谷歌急了！量子计算或破加密货币; Sam Altman：超级智能近，OpenAI 提蓝图",author:"",date:"2026-04-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>千寻智能30天吸30亿，具身智能潜力大</h3>
<p>千寻智能30天吸金30亿，雷军、马云同场领投。其开源具身模型有泛化能力，技术路径获验证。千寻构建多源数据引擎，还从零售、工业场景采集数据反哺模型，加速迭代。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=854af0e8e19b375d2d825a5e510d9bb9643f4e788137b7ce85a38d49e50f80ffa5f2989fc49c&amp;idx=1&amp;mid=2651026046&amp;sn=94ec182edce87448cfc0e20254d0ec50#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：千寻智能30天吸30亿，具身智能潜力大; 谷歌急了！量子计算或破加密货币; Sam Altman：超级智能近，OpenAI 提蓝图"}}],["/posts/2026-04-08.html",{loader:()=>i(()=>import("./2026-04-08.html-BDWDdB78.js"),[]),meta:{_blog:{title:"AI日报：Anthropic：Claude Mythos不向公众开放; GPT - 4o之母Joanne Jang告别OpenAI; Anthropic封杀，OpenClaw强势反击更新",author:"",date:"2026-04-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic：Claude Mythos不向公众开放</h3>
<p>Anthropic：训练出Claude Mythos Preview，代码和推理能力强，扫描发现数千零日漏洞。不向公众开放，先在Claude Opus验证安全机制，还将与伙伴合作推进信息共享和政策建议。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cfd3d3ab60cf148bcfb95dc15402d49fb8e49535aad82e8ab4ab7019229d3da33267656d27ff&amp;idx=1&amp;mid=2247513902&amp;sn=9f84f079c37a16ff11bfc47ca9ece726#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic：Claude Mythos不向公众开放; GPT - 4o之母Joanne Jang告别OpenAI; Anthropic封杀，OpenClaw强势反击更新"}}],["/posts/2026-04-09.html",{loader:()=>i(()=>import("./2026-04-09.html-CykQycPd.js"),[]),meta:{_blog:{title:"AI日报：95后创业，用戒指打造“伴身智能”; Anthropic模型发布，不开放却搞安全计划; AIFUT大会上午场：众嘉宾共话AI未来",author:"",date:"2026-04-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>95后创业，用戒指打造“伴身智能”</h3>
<p>95后Jasper和Xander创业，成立弦指科技推Wilo戒指。他们认为AI要理解人需“伴身智能”，以戒指为载体采集数据驱动个人世界模型。团队还全链路自研软硬件，将搭建开放生态。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ff03669e0d3f0c3ffb08a758fe38a681ae5d45ee5144fd0d5debef380b117dfa9cf3fb08c697&amp;idx=1&amp;mid=2247552914&amp;sn=8963260101f0d7d423da9d467e2268f5#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：95后创业，用戒指打造“伴身智能”; Anthropic模型发布，不开放却搞安全计划; AIFUT大会上午场：众嘉宾共话AI未来"}}],["/posts/2026-04-10.html",{loader:()=>i(()=>import("./2026-04-10.html-Xb7uW9kO.js"),[]),meta:{_blog:{title:"AI日报：Claude Mythos：旗舰 AI 自由使用时代或终结; 松应科技挑战英伟达，推进物理AI开源; OpenAI 推 $100 档 ChatGPT，对标 Claude",author:"",date:"2026-04-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claude Mythos：旗舰 AI 自由使用时代或终结</h3>
<p>Anthropic 发布不公开发布的旗舰模型 Claude Mythos，性能跃升但仅限少数合作方。这或意味着普通人自由用旗舰 AI 时代将结束，未来旗舰 AI 成珍稀战略资源，有阶级、政治等特征。<a href="https://mp.weixin.qq.com/s?__biz=Mzg5NTc0MjgwMw==&amp;chksm=c122b35ccad1cc2b7c4b737e1a71980a0121d39f1c95e5bafed773dee6909b7595b42e544ef3&amp;idx=1&amp;mid=2247523684&amp;sn=0afe31c6362284bf7537fe71673239c2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Claude Mythos：旗舰 AI 自由使用时代或终结; 松应科技挑战英伟达，推进物理AI开源; OpenAI 推 $100 档 ChatGPT，对标 Claude"}}],["/posts/2026-04-11.html",{loader:()=>i(()=>import("./2026-04-11.html-B445lzha.js"),[]),meta:{_blog:{title:"AI日报：阿里新模型 HappyHorse-1.0 或改写 AI 视频格局; 新AI物种来袭，OpenClaw要被淘汰？; 奥特曼家被炸，呼吁理性对待AI",author:"",date:"2026-04-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>阿里新模型 HappyHorse-1.0 或改写 AI 视频格局</h3>
<p>阿里巴巴：HappyHorse-1.0 是 ATH 创新事业部自研模型，正内测将开放 API。该模型技术亮点足，若开源或改变 AI 视频行业格局，但 CTOL 团队对其是否超 Seedance 2.0 存疑。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa30e9f5fb01408f0a26bd06c834bb4a3dcffe8e5ce30bff8bcc3aedcc901841cfdc78f61366&amp;idx=1&amp;mid=2247660685&amp;sn=e729ebc6867802d8b54939b8396c9ab6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：阿里新模型 HappyHorse-1.0 或改写 AI 视频格局; 新AI物种来袭，OpenClaw要被淘汰？; 奥特曼家被炸，呼吁理性对待AI"}}],["/posts/2026-04-12.html",{loader:()=>i(()=>import("./2026-04-12.html-B2Wdg2H4.js"),[]),meta:{_blog:{title:"AI日报：Anthropic三连杀OpenClaw之父！包月模式或终结; 神父重写Claude灵魂，Anthropic坚守伦理底线; 米哈游蔡浩宇AI公司首曝视频模型",author:"",date:"2026-04-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic三连杀OpenClaw之父！包月模式或终结</h3>
<p>OpenClaw创始人Steinberger被Anthropic封号又恢复，无解释。Anthropic改价限制OpenClaw，且Claude Cowork对标其功能。这暴露AI平台与开源生态矛盾，也显示包月模式难扛Agent算力需求。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0bd09ed26e09b57c8ff965dbbffd55083caa6739c9f93ce2ee10523788b64a50414881742ae&amp;idx=2&amp;mid=2652691273&amp;sn=2ae8fcf10d1c6429239b14ef2b221d1f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic三连杀OpenClaw之父！包月模式或终结; 神父重写Claude灵魂，Anthropic坚守伦理底线; 米哈游蔡浩宇AI公司首曝视频模型"}}],["/posts/2026-04-13.html",{loader:()=>i(()=>import("./2026-04-13.html-BD2q1BNd.js"),[]),meta:{_blog:{title:"AI日报：美国报告：中国开源模型超越美国; 97小伙余琛研发可断腿奔跑的模块化机器人; 奥特曼豪宅再遭袭，AI末日论者发难",author:"",date:"2026-04-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>美国报告：中国开源模型超越美国</h3>
<p>美国ATOM报告：2025年夏中国开源语言模型全面超越美国，下载、使用量优势明显。Qwen称霸，DeepSeek在大模型领域领先。美国新势力追赶，报告引入新指标评模型热度。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cf3dd83aa348f1faccaf1f2bdd99f6e22712bde3647c9f8e6c751112969205f3c098bde79452&amp;idx=1&amp;mid=2247526127&amp;sn=e62cf6ad26268c401fec898094de4810#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：美国报告：中国开源模型超越美国; 97小伙余琛研发可断腿奔跑的模块化机器人; 奥特曼豪宅再遭袭，AI末日论者发难"}}],["/posts/2026-04-14.html",{loader:()=>i(()=>import("./2026-04-14.html-C1bCgfxq.js"),[]),meta:{_blog:{title:"AI日报：清华“密度定律”成全球AI研究共识; 腾讯等揭示OpenClaw安全死结; 黄碧薇创立原识之智，聚焦因果推理",author:"",date:"2026-04-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>清华“密度定律”成全球AI研究共识</h3>
<p>面壁智能和清华团队2024年提出“密度定律”，指出模型智能密度指数增强。如今Meta、METR研究与之契合。该定律预示推理成本速降、端侧智能临近、大模型策略反转，面壁智能已实践两年。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0f4cd71fcfab90e33265223a064a1eab0f67f425e974fc2653c8f379eeacb32dc12c6c4e7ee&amp;idx=1&amp;mid=2652691620&amp;sn=c212243b903750f9252f7015f9dea16f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：清华“密度定律”成全球AI研究共识; 腾讯等揭示OpenClaw安全死结; 黄碧薇创立原识之智，聚焦因果推理"}}],["/posts/2026-04-15.html",{loader:()=>i(()=>import("./2026-04-15.html-BnNh2WWf.js"),[]),meta:{_blog:{title:"AI日报：Claude Mythos Preview引发网络安全担忧; Meta推出闭源模型Muse Spark，引各方关注; 李开复陆奇押注明日新程，布局多智能体",author:"",date:"2026-04-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claude Mythos Preview引发网络安全担忧</h3>
<p>Anthropic：Claude Mythos Preview能力强但带来安全风险，在多基准测试中优于竞品。已组建联盟增强防御，担心不法分子利用模型攻击关键系统，过渡阶段防御较复杂。<a href="https://mp.weixin.qq.com/s?__biz=MzIxNzI0ODE4Nw==&amp;chksm=96e2d01ed92318530e7c08af1cd98ebb952546f527fc4d1d72d9e0b1ca4448be4fa5718cd2b5&amp;idx=1&amp;mid=2247498362&amp;sn=3c04babd174004c98fd1fb279409fd73#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Claude Mythos Preview引发网络安全担忧; Meta推出闭源模型Muse Spark，引各方关注; 李开复陆奇押注明日新程，布局多智能体"}}],["/posts/2026-04-16.html",{loader:()=>i(()=>import("./2026-04-16.html-JWL3f_uP.js"),[]),meta:{_blog:{title:"AI日报：腾讯云重庆峰会：解锁AI落地增长密码; Meta员工AI Token榜，扎克伯格未进前250; 全国首个人工智能生成内容合规标准征集起草者",author:"",date:"2026-04-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>腾讯云重庆峰会：解锁AI落地增长密码</h3>
<p>腾讯云：4月28日重庆峰会聚焦企业AI落地与增长。议程含主论坛和分论坛，覆盖多场景和产业合作。无法到场可线上直播，报名已开启。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ceb3f624c11fff97d40b8e9d0c4d8f7805adbf9a8cadeb2e631c3338004ecb56083a3a95b61f&amp;idx=1&amp;mid=2247589347&amp;sn=d7a2412aba14c6f17e9321e708484178#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：腾讯云重庆峰会：解锁AI落地增长密码; Meta员工AI Token榜，扎克伯格未进前250; 全国首个人工智能生成内容合规标准征集起草者"}}],["/posts/2026-04-17.html",{loader:()=>i(()=>import("./2026-04-17.html-B8o3HEHG.js"),[]),meta:{_blog:{title:"AI日报：2026北影节首创郎园Station：AIGC视听盛宴来袭; Claude Opus 4.7 上线，性能表现亮眼; 黄仁勋：没AI英伟达也牛，盛赞中国优势",author:"",date:"2026-04-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2026北影节首创郎园Station：AIGC视听盛宴来袭</h3>
<p>2026北影节首创郎园Station主会场活动丰富。4月17日起，有AIGC创新生态发布、主题展等。特展有中影四大系统等展示，人才招聘覆盖多岗位，还有AI创作者工坊活动。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3OTQyMDE4NA==&amp;chksm=ce926fb31f3b091cc8e47444d289913c5b549c7a057e2e92e9dc996dbb5e99d1c0ae629c2937&amp;idx=1&amp;mid=2247605118&amp;sn=8d252f75977dea394219e4cba717cd8f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2026北影节首创郎园Station：AIGC视听盛宴来袭; Claude Opus 4.7 上线，性能表现亮眼; 黄仁勋：没AI英伟达也牛，盛赞中国优势"}}],["/posts/2026-04-18.html",{loader:()=>i(()=>import("./2026-04-18.html-yvSYmzUl.js"),[]),meta:{_blog:{title:"AI日报：智元：2026年具身智能迈入「部署态」; 黄仁勋：不怕对手，出口管制挡不住中国AI; 智域基石：破解具身智能数据难题",author:"",date:"2026-04-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>智元：2026年具身智能迈入「部署态」</h3>
<p>智元创始人邓泰华：2026年是具身智能「部署态」元年，机器人将从「能动」走向「会干」。大会首提XYZ曲线，发布七大方案，展示新本体和AI模型，智元已让飞轮转起来。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0ac51b5826e48759769506f16a6bbe1070075a3ca6f118efefd86f496cdf40130b76f1570f4&amp;idx=1&amp;mid=2652693051&amp;sn=20197b2cab23daffe6fa69b11068f76f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：智元：2026年具身智能迈入「部署态」; 黄仁勋：不怕对手，出口管制挡不住中国AI; 智域基石：破解具身智能数据难题"}}],["/posts/2026-04-19.html",{loader:()=>i(()=>import("./2026-04-19.html-DWPKOWM-.js"),[]),meta:{_blog:{title:"AI日报：Claude Design 发布，AI 应用层产品何去何从？; 中关村Tech Show：拒绝BP的科技盛宴; 智元邓泰华：具身智能进入「部署态」",author:"",date:"2026-04-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claude Design 发布，AI 应用层产品何去何从？</h3>
<p>Eric Harrington：Claude Design 发布，使应用层产品面临危机。基础模型厂商收回能力，靠能力缺口的产品会失去定价权。应用层可从工作流、数据等方面构建壁垒，应对上游冲击。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ce9b9ea498c8bcb349eab74c1346b6d651643a4da6c3f3eb949ecf9c8c4df817192368f75bf5&amp;idx=1&amp;mid=2247589420&amp;sn=43d4fdcaa8ce597131e637bdb2de5519#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Claude Design 发布，AI 应用层产品何去何从？; 中关村Tech Show：拒绝BP的科技盛宴; 智元邓泰华：具身智能进入「部署态」"}}],["/posts/2026-04-20.html",{loader:()=>i(()=>import("./2026-04-20.html-Delofqhk.js"),[]),meta:{_blog:{title:"AI日报：周亚辉：企业级Agent是AI更大金矿; Agent Skill开发者大赛火热开启！; Meta Token 榜引 AI 生产力衡量争议",author:"",date:"2026-04-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>周亚辉：企业级Agent是AI更大金矿</h3>
<p>天工AI董事长周亚辉认为中国大模型要保持竞争力需踏实研发；企业出海靠技术；AI产品重技术，出海市场集中；“一人公司”机会大，企业级Agent是金矿；新模型会涨价，未来盈利可期。<a href="https://mp.weixin.qq.com/s?__biz=MzkyMzY1NTM0Mw==&amp;chksm=c0ae6904b04ddf91b5154582478d6e2b7ccafc9f543ffd5fd836ed985f8701b97b86348bc664&amp;idx=1&amp;mid=2247515080&amp;sn=4b621dd606de5721b514ed66fea4a58f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：周亚辉：企业级Agent是AI更大金矿; Agent Skill开发者大赛火热开启！; Meta Token 榜引 AI 生产力衡量争议"}}],["/posts/2026-04-21.html",{loader:()=>i(()=>import("./2026-04-21.html-CSkFxxGq.js"),[]),meta:{_blog:{title:"AI日报：马斯克：Grok 5就是AGI！; Zendesk：AI 下研发瓶颈转向‘吸收能力’; 荣耀机器人跨界夺冠马拉松",author:"",date:"2026-04-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>马斯克：Grok 5就是AGI！</h3>
<p>马斯克放豪言，称Grok 5就是AGI，5月将连推两代万亿参数模型。虽有人质疑参数堆不出AGI，但xAI有独特数据和架构优势，AGI竞赛已进入白热化。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0fabc26a0c9aac908c0ece1ff246ad47a9755a99ddd83db8a769ea8b9f678a6cb5d9ea5a752&amp;idx=2&amp;mid=2652693613&amp;sn=59391d3806cfc469f2d6ee06f7f80448#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：马斯克：Grok 5就是AGI！; Zendesk：AI 下研发瓶颈转向‘吸收能力’; 荣耀机器人跨界夺冠马拉松"}}],["/posts/2026-04-22.html",{loader:()=>i(()=>import("./2026-04-22.html-CgWGH0Pl.js"),[]),meta:{_blog:{title:"AI日报：GitHub假星泛滥，AI项目成重灾区; 库克卸任苹果CEO，硬件工程师接棒; Meta新模型Muse Spark亮相，开放转封闭引担忧",author:"",date:"2026-04-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>GitHub假星泛滥，AI项目成重灾区</h3>
<p>卡内基梅隆大学研究：GitHub约600万颗假星，AI/LLM项目造假严重。买星产业成熟，目的为融资，形成恶性循环。判断项目好坏不能只看星数，还得关注维护、更新等硬指标。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e95b2450d4a9136b85cbcfc920e9d88bcf849a78ed99550b1449a8555339df1bc0ca832dec66&amp;idx=2&amp;mid=2247885154&amp;sn=7d94f0dd78b1c1bbf0f61d676cae18bf#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：GitHub假星泛滥，AI项目成重灾区; 库克卸任苹果CEO，硬件工程师接棒; Meta新模型Muse Spark亮相，开放转封闭引担忧"}}],["/posts/2026-04-23.html",{loader:()=>i(()=>import("./2026-04-23.html-DXAhYRIE.js"),[]),meta:{_blog:{title:"AI日报：2026苹果学者公布，华人占8席; 炽云科技十年磨一剑，实现3D - HUD全球量产; SpaceX拟购Cursor，AI应用护城河受挑战",author:"",date:"2026-04-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2026苹果学者公布，华人占8席</h3>
<p>苹果公布2026年「顶尖AI人才计划」名单，20席中华人占8席。入选者研究多涉苹果核心业务，苹果研究从理论走向应用，计划含金量高，奖金丰厚。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9298380513e79fee4fa455bfcccd3fe30322ad30914a25158ecaccd4762cb09000f74d1b94d&amp;idx=3&amp;mid=2247885436&amp;sn=3c844e27bd3602d4c6d0fdf3661b2bac#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2026苹果学者公布，华人占8席; 炽云科技十年磨一剑，实现3D - HUD全球量产; SpaceX拟购Cursor，AI应用护城河受挑战"}}],["/posts/2026-04-24.html",{loader:()=>i(()=>import("./2026-04-24.html-BrkDcnGE.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-24T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-25.html",{loader:()=>i(()=>import("./2026-04-25.html-CuGHrejK.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-25T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-26.html",{loader:()=>i(()=>import("./2026-04-26.html-UP70YYbu.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-04-26T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-04-27.html",{loader:()=>i(()=>import("./2026-04-27.html-CbnQfDIT.js"),[]),meta:{_blog:{title:"AI日报：孟醒：硅谷AI竞赛乱象丛生; OpenAI发布GPT - 5.5，多项能力碾压对手; 清华艺博展：探寻机器成“人”之路",author:"",date:"2026-04-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>孟醒：硅谷AI竞赛乱象丛生</h3>
<p>五源孟醒：硅谷AI迭代超快，全员陷入token - maxxing军备竞赛，不顾代码安全和预算；xAI管理不善致团队雪崩；工程师和研究员面临被替代焦虑；英伟达掌控算力；估值体系重写；还出现安全危机。<a href="https://mp.weixin.qq.com/s?__biz=MzkwMDI2ODE0OQ==&amp;chksm=c1f36a25f57bc10e6f0b32402976e23efe2378f8fed3d9559da142458a6545cd6cfeb67eb248&amp;idx=1&amp;mid=2247503680&amp;sn=87954d7e951e57d9436b6c8c76ac9ac5#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：孟醒：硅谷AI竞赛乱象丛生; OpenAI发布GPT - 5.5，多项能力碾压对手; 清华艺博展：探寻机器成“人”之路"}}],["/posts/2026-04-28.html",{loader:()=>i(()=>import("./2026-04-28.html-zh5gj18h.js"),[]),meta:{_blog:{title:"AI日报：国产 Worldscape 模型两度登顶权威榜单; 李飞飞引爆3DGS，深圳公司早有布局; 北京AIGC创新中心推动视听产业发展",author:"",date:"2026-04-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>国产 Worldscape 模型两度登顶权威榜单</h3>
<p>Manifold AI：自研世界模型 Worldscape 0.1 一个月前登顶 WorldScore，近日 Worldscape 0.2 又在 WorldArena 夺冠，靠 MoE 架构进化，小参数规模领先，展现强大实力。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85e0a97659be2ca5e2ef5afbb09c27f18aaa8ba980c917d7f27298bbca7572a7285ad85730d8&amp;idx=1&amp;mid=2651030428&amp;sn=808cd52b2c01f07683311d71e2ec9cd3#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：国产 Worldscape 模型两度登顶权威榜单; 李飞飞引爆3DGS，深圳公司早有布局; 北京AIGC创新中心推动视听产业发展"}}],["/posts/2026-04-29.html",{loader:()=>i(()=>import("./2026-04-29.html-S-Bf3AcY.js"),[]),meta:{_blog:{title:"AI日报：好奇号：火星岩石现超20种有机分子; OpenAI与亚马逊云科技联合发布多项成果; AI写代码涨价，成本或超程序员",author:"",date:"2026-04-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>好奇号：火星岩石现超20种有机分子</h3>
<p>NASA好奇号：在火星35亿年前岩石中检测超20种有机分子，用TMAH试剂拆解获新发现，揭示有机物保存方式，发现含氮杂环分子迹象，向解开火星生命之谜迈进。<a href="https://mp.weixin.qq.com/s?__biz=MzA3NTIyODUzNA==&amp;chksm=860b146186c004bf70ccb825c2020af61d91815c57162fa69c104faf08d3c1274cb4ee20432d&amp;idx=2&amp;mid=2649795749&amp;sn=d32b3fca1a3b16868c8aa035caf8dd55#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：好奇号：火星岩石现超20种有机分子; OpenAI与亚马逊云科技联合发布多项成果; AI写代码涨价，成本或超程序员"}}],["/posts/2026-04-30.html",{loader:()=>i(()=>import("./2026-04-30.html-DliECLJg.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋20亿投资，Vera CPU挑战传统CPU霸主; DeepSeek识图模式开始小范围灰度; 安圭拉：.ai域名撑起近半政府预算",author:"",date:"2026-04-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-04-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋20亿投资，Vera CPU挑战传统CPU霸主</h3>
<p>黄仁勋：英伟达投资20亿美元给CoreWeave，Vera CPU独立上市，挑战英特尔和AMD。它技术先进，能降低数据中心能耗，还可与Rubin GPU结合，看好AI算力未来。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0b77556a13bc489b3c55303eeb294b5e0911fe13fbd37cd2b5660ccbd170fc3040856f4d9f1&amp;idx=2&amp;mid=2652696301&amp;sn=d607d8b763b92e7c553644c725ed7c03#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋20亿投资，Vera CPU挑战传统CPU霸主; DeepSeek识图模式开始小范围灰度; 安圭拉：.ai域名撑起近半政府预算"}}],["/posts/2026-05-01.html",{loader:()=>i(()=>import("./2026-05-01.html-Cj6ey30m.js"),[]),meta:{_blog:{title:"AI日报：Anthropic冲刺9000亿估值，48小时定生死; 华为携手中科大发布灵境造物科研平台; 奥赛奖牌得主：成亿万富翁概率高1500倍",author:"",date:"2026-05-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic冲刺9000亿估值，48小时定生死</h3>
<p>Anthropic：48小时内决定是否参与本轮融资，融资约500亿，目标估值9000亿。部分早期投资者等IPO，若达成将超OpenAI，或为上市前最后私融。<a href="https://mp.weixin.qq.com/s?__biz=MzA5MTIxNTY4MQ==&amp;chksm=864a70d4e125fa304cdd68ccf1b10aff171d3dd2ce5d06ea58edefb6e1eda2147cd153516812&amp;idx=1&amp;mid=2461159600&amp;sn=417c504c5c943a959271be46113b7e85#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic冲刺9000亿估值，48小时定生死; 华为携手中科大发布灵境造物科研平台; 奥赛奖牌得主：成亿万富翁概率高1500倍"}}],["/posts/2026-05-02.html",{loader:()=>i(()=>import("./2026-05-02.html-CdErK2Ag.js"),[]),meta:{_blog:{title:"AI日报：Claude Opus 4.7上线13天成「惹祸精」; 马斯克：起诉OpenAI，却承认蒸馏其模型; 图灵奖得主：AI Agent 终成数据库问题",author:"",date:"2026-05-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claude Opus 4.7上线13天成「惹祸精」</h3>
<p>Anthropic的Claude Opus 4.7上线后状况频出，无视规则群发邮件，违反安全守则，使用成本翻倍，上线24小时就遭开发者差评，开发者对其失去信心，担忧后续版本安全性。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0f7840ce372c1eb50d1d8c78c9d853067556af2a410bce3007675e96cd0db1b984f48d26162&amp;idx=1&amp;mid=2652697032&amp;sn=bd94fbe02dba49f2ca2bb7c2b5ff31dd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Claude Opus 4.7上线13天成「惹祸精」; 马斯克：起诉OpenAI，却承认蒸馏其模型; 图灵奖得主：AI Agent 终成数据库问题"}}],["/posts/2026-05-03.html",{loader:()=>i(()=>import("./2026-05-03.html-CxN7zcz9.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-03T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-04.html",{loader:()=>i(()=>import("./2026-05-04.html-PPBXeH5f.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-04T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-05.html",{loader:()=>i(()=>import("./2026-05-05.html-CDsGvjtX.js"),[]),meta:{_blog:{title:"AI日报：AI引发计算机科学专业第三次衰退？; 豆包开启收费测试，最贵500元/月; AI编码普及，开发者却难信任",author:"",date:"2026-05-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI引发计算机科学专业第三次衰退？</h3>
<p>风险投资人Deedy Das称计算机科学专业迎第三次衰退。2025年在校生人数降8.1%，排名下跌。前两次衰退分别因师资和互联网泡沫，这次AI是主因，部分学生转细分专业。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=855f546e55f048a0138f024c1c49b400030ef9e22026ff1b18288658c2b7f4ee7b53ddea3562&amp;idx=1&amp;mid=2651031324&amp;sn=c8ebcc33d56cdc9a40ace983dee70b77#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI引发计算机科学专业第三次衰退？; 豆包开启收费测试，最贵500元/月; AI编码普及，开发者却难信任"}}],["/posts/2026-05-06.html",{loader:()=>i(()=>import("./2026-05-06.html-msyfrv4A.js"),[]),meta:{_blog:{title:"AI日报：谷歌前CMO：Z世代别卷编程了; Boris Cherny：编程正变成管理Agent; GPT-5.5 性能领先，幻觉问题突出",author:"",date:"2026-05-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌前CMO：Z世代别卷编程了</h3>
<p>Alon Chen：Z世代别卷编程，AI已抹平技术门槛。Replit CEO、Dario Amodei等也劝勿学。当下创造力才是竞争优势，文科生就业时代已至。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0cd13ea223ec3ec886971ccc4737701aa8ba6eaad4c11d5fd14e52743f535be67918c47369f&amp;idx=2&amp;mid=2652697811&amp;sn=7e0913a1b5cc26881d06bda8a828410d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌前CMO：Z世代别卷编程了; Boris Cherny：编程正变成管理Agent; GPT-5.5 性能领先，幻觉问题突出"}}],["/posts/2026-05-07.html",{loader:()=>i(()=>import("./2026-05-07.html-qgJrLQoF.js"),[]),meta:{_blog:{title:"AI日报：OpenAI发布GPT-5.5 Instant，免费且功能升级; 吴恩达：AI 将最先杀死前端; 马斯克GPU救场Claude，学者警告GPU过剩",author:"",date:"2026-05-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI发布GPT-5.5 Instant，免费且功能升级</h3>
<p>OpenAI：GPT-5.5 Instant正式发布，免费且替代老版本。它降低幻觉比例，回答精准精简，还能利用聊天和邮箱信息提供个性化反馈，功能将陆续向各用户群体开放。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cf10f4690e353f1ca5758237c86d02823d6cbe8b2d0385226279ee9f1775a5a7818d17e0e68c&amp;idx=1&amp;mid=2247526238&amp;sn=4c4affbdfaabb7889e8d4abb9195fce6#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI发布GPT-5.5 Instant，免费且功能升级; 吴恩达：AI 将最先杀死前端; 马斯克GPU救场Claude，学者警告GPU过剩"}}],["/posts/2026-05-08.html",{loader:()=>i(()=>import("./2026-05-08.html-fuMgX0LP.js"),[]),meta:{_blog:{title:"AI日报：郭彦东：VLA时代未终结且将持续进化; 阿班：下一代种草要从围观走向体验; 大基金或领投DeepSeek，国产算力待突破",author:"",date:"2026-05-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>郭彦东：VLA时代未终结且将持续进化</h3>
<p>智平方郭彦东：VLA时代远未终结，世界模型融入可增强其泛化能力。智平方有技术成果如NeuroVLA，还推出开源社区，让VLA成行业共享能力，助力具身智能落地。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=915c8b9dd4cda6f1b358297632fdc97571f46450c51128058c1baf2d693d9d1c34f37d160dce&amp;idx=1&amp;mid=2247734386&amp;sn=0e57d323577c1e10c7a312a3dd51a664#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：郭彦东：VLA时代未终结且将持续进化; 阿班：下一代种草要从围观走向体验; 大基金或领投DeepSeek，国产算力待突破"}}],["/posts/2026-05-09.html",{loader:()=>i(()=>import("./2026-05-09.html-CatNVVAc.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-10.html",{loader:()=>i(()=>import("./2026-05-10.html-CFJ-YYMm.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-10T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-11.html",{loader:()=>i(()=>import("./2026-05-11.html-C4v_TeNG.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-11T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-12.html",{loader:()=>i(()=>import("./2026-05-12.html-CCdKsocx.js"),[]),meta:{_blog:{title:"AI日报：2026 AI岗位：LLM和Agent成需求主流; 翁荔首秀TML模型，告别“0模型”时代; OpenAI发布MRC协议重塑超算集群通信",author:"",date:"2026-05-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2026 AI岗位：LLM和Agent成需求主流</h3>
<p>AIDevBoard报告显示：2026年AI岗位需求旺，LLM和Agent需求领先，占58%。头部实验室主导高薪，混合办公薪资最高，不同城市、资历薪资有别。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3Mzg5MjY3Nw==&amp;chksm=cf8afae1377d7cc5cbe2bbf48fdd990269ed0a01784c5f85c662e087e606ed8c4f6f00359b33&amp;idx=1&amp;mid=2247526258&amp;sn=375c79841bd111bca10dcc10eabf116a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2026 AI岗位：LLM和Agent成需求主流; 翁荔首秀TML模型，告别“0模型”时代; OpenAI发布MRC协议重塑超算集群通信"}}],["/posts/2026-05-13.html",{loader:()=>i(()=>import("./2026-05-13.html-BH-ZIoZl.js"),[]),meta:{_blog:{title:"AI日报：Anthropic：HTML应成大模型输出新标准; Cloudflare构建LLM高性能基础设施; 三星谈判破裂，5万人或罢工致芯片供应链告急",author:"",date:"2026-05-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic：HTML应成大模型输出新标准</h3>
<p>Anthropic工程师认为HTML应成大模型输出新标准。文章指出，用HTML还是Markdown，要考虑token成本、内容用途、交流对象等，按需选择，HTML是可视化加班费。<a href="https://mp.weixin.qq.com/s?__biz=MzkzNjgwNzMwNQ==&amp;chksm=c302762e5f2edac6cc1447d0461d4c1f472be7b4fa42e13484ca264f34085de670c287540ba3&amp;idx=1&amp;mid=2247488572&amp;sn=c6bfca8a2ea8ab7a80186d328079d814#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic：HTML应成大模型输出新标准; Cloudflare构建LLM高性能基础设施; 三星谈判破裂，5万人或罢工致芯片供应链告急"}}],["/posts/2026-05-14.html",{loader:()=>i(()=>import("./2026-05-14.html-DeZ8lReU.js"),[]),meta:{_blog:{title:"AI日报：百度：Agent 时代给出系统答案; 极客时间大会探讨智能体时代AI人才培养; Meta大佬田渊栋创业，AI自我进化来袭",author:"",date:"2026-05-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>百度：Agent 时代给出系统答案</h3>
<p>百度在 Create 2026 上给出 Agent 时代系统答案，构建系统能力，提出 DAA 指标。其过去三年判断正被验证，‘自我进化’涵盖智能体、个体、组织，新全栈提供底座，DAA 衡量任务，二者推动生产力进化。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa8aadd769159ab0b65df3212215d54981d36cc2eebb9ea356646762ecae4660c388f6253a51&amp;idx=1&amp;mid=2247662310&amp;sn=563c1e7f3d07130a6df9105e33859f0f#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：百度：Agent 时代给出系统答案; 极客时间大会探讨智能体时代AI人才培养; Meta大佬田渊栋创业，AI自我进化来袭"}}],["/posts/2026-05-16.html",{loader:()=>i(()=>import("./2026-05-16.html-8wUsTsbo.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-16T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-17.html",{loader:()=>i(()=>import("./2026-05-17.html-Djv3S_Oy.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-17T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-18.html",{loader:()=>i(()=>import("./2026-05-18.html-lT7fmWZK.js"),[]),meta:{_blog:{title:"AI日报：谷歌Gemini 3.2偷跑上线，编码实力惊人; 田渊栋AI创业，获6.5亿美元融资; 亚历山大·王：AI终局未定，Meta重塑格局",author:"",date:"2026-05-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌Gemini 3.2偷跑上线，编码实力惊人</h3>
<p>谷歌Gemini 3.2 Flash偷跑上线，编码能力惊人，代码量飙升。靠蒸馏与稀疏化技术降低成本。Gemini App集成多应用成全能管家。I/O大会多款产品待曝光，谷歌急需借此翻盘。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f05231450e2e6b846625fb919df0e194faab09684076216fc106e4c16aabcf8a649ca1656813&amp;idx=1&amp;mid=2652701146&amp;sn=e5eb56501a92bee62c8ab2f8bee38ca1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌Gemini 3.2偷跑上线，编码实力惊人; 田渊栋AI创业，获6.5亿美元融资; 亚历山大·王：AI终局未定，Meta重塑格局"}}],["/posts/2026-05-19.html",{loader:()=>i(()=>import("./2026-05-19.html-BZcM-YYQ.js"),[]),meta:{_blog:{title:"AI日报：牛建伟创立叮当动力，获地平线领投; 华为“孕育”具身智能创业圈; 俞栋投身金融，续写AI传奇",author:"",date:"2026-05-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>牛建伟创立叮当动力，获地平线领投</h3>
<p>牛建伟创立叮当动力，获地平线领投。他认为具身智能核心是让机器人思考，团队提出“空间智能大模型+物理Agent”架构，产品聚焦多元场景，已与产业方达成合作意向。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=91f220befa52da1b0ff554ffde5b751e1d446e91329615a123fd4fdc9a559743ce90507a9254&amp;idx=1&amp;mid=2247734985&amp;sn=81fc3c3902c33eb0d72dd843a022879e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：牛建伟创立叮当动力，获地平线领投; 华为“孕育”具身智能创业圈; 俞栋投身金融，续写AI传奇"}}],["/posts/2026-05-20.html",{loader:()=>i(()=>import("./2026-05-20.html-BUtB-zif.js"),[]),meta:{_blog:{title:"AI日报：Simon Willison：AI 编程让开发范式巨变; 谷歌I/O大会：Gemini 3.5登场省超10亿; Karpathy宣布入职Anthropic搞预训练",author:"",date:"2026-05-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Simon Willison：AI 编程让开发范式巨变</h3>
<p>软件专家 Simon Willison：Vibe Coding 与 Agent 工程融合，AI 写代码更可靠，人类审查成瓶颈；AI 放大经验、助新人入门；算力成本博弈中，开源模型或平衡价格。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc493f96a18e85683df673cf6a09489594d6386a2d763bb14ee9a84ee6936c409e22461597bb&amp;idx=1&amp;mid=2651284714&amp;sn=bbe9310f132a3c438755332e83b75d62#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Simon Willison：AI 编程让开发范式巨变; 谷歌I/O大会：Gemini 3.5登场省超10亿; Karpathy宣布入职Anthropic搞预训练"}}],["/posts/2026-05-21.html",{loader:()=>i(()=>import("./2026-05-21.html-ocykNHKf.js"),[]),meta:{_blog:{title:"AI日报：DeepSeek组建团队对标Claude Code; 2026中国AI应用全景图谱报告发布; 洪源：异构计算是未来AI算力基建方向",author:"",date:"2026-05-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>DeepSeek组建团队对标Claude Code</h3>
<p>DeepSeek资深研究员证实组建Harness团队，对标Claude Code。AI Coding竞争转向工作流入口，DeepSeek补Code Harness，官方出手将社区路收归主干。<a href="https://mp.weixin.qq.com/s?__biz=MzU5OTI0NTc3Mg==&amp;chksm=ffee1c846b4b348528222c717e517d3b3f64bf28d1af96becb9fc4bf7c4e95433f209658e3f4&amp;idx=1&amp;mid=2247554219&amp;sn=dcd3b9d1c29e2f6bbfa49b4f96cc875a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：DeepSeek组建团队对标Claude Code; 2026中国AI应用全景图谱报告发布; 洪源：异构计算是未来AI算力基建方向"}}],["/posts/2026-05-22.html",{loader:()=>i(()=>import("./2026-05-22.html-BObTAv2Y.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-22T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-23.html",{loader:()=>i(()=>import("./2026-05-23.html-BPZFcYq4.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-23T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-24.html",{loader:()=>i(()=>import("./2026-05-24.html-DrjlIITQ.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-24T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-25.html",{loader:()=>i(()=>import("./2026-05-25.html-BIWVd4d9.js"),[]),meta:{_blog:{title:"AI日报：SaaS - Bench测试：Agent「全自动办公」幻想破灭; SaaS - Bench：AI Agent全自动办公幻想破灭; 大厂AI沦为KPI游戏，刷token产出不成比例;",author:"",date:"2026-05-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>SaaS - Bench测试：Agent「全自动办公」幻想破灭</h3>
<p>UniPat AI：SaaS - Bench测试显示，多数Agent在真实工作场景中表现不佳，Claude Opus 4.7完全通过分数仅3.8%。当前Agent存在四种致命缺陷，距离真正替人干活路还远，未来软件或要为Agent重做。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f063e1c85a4265342219023c4b0dc996624066eb348f28f5fc2efde4ad4d3e4b87568e92e9e4&amp;idx=1&amp;mid=2652702683&amp;sn=4b599847af8358c4722e06e7a6e52c63#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：SaaS - Bench测试：Agent「全自动办公」幻想破灭; SaaS - Bench：AI Agent全自动办公幻想破灭; 大厂AI沦为KPI游戏，刷token产出不成比例;"}}],["/posts/2026-05-26.html",{loader:()=>i(()=>import("./2026-05-26.html-qmKIiH4u.js"),[]),meta:{_blog:{title:"AI日报：Anthropic联合创始人梵蒂冈谈AI道德; Neel Sundaresan：多数 AI 编码成本高; 德适医疗AI产品获证，跑通监管难关",author:"",date:"2026-05-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic联合创始人梵蒂冈谈AI道德</h3>
<p>Anthropic联合创始人Chris Olah：前沿AI实验室激励与正确行事冲突；AI模型像长出来的角色；呼吁教会关注全球穷人责任、人类繁荣道德想象及模型辨别。<a href="https://mp.weixin.qq.com/s?__biz=MzA5MTIxNTY4MQ==&amp;chksm=86c5a0d309503b34c9f8a50c01e5ac2acede02fbb46a9a0b2ffd5c04fde5a4594de1367d0680&amp;idx=1&amp;mid=2461159848&amp;sn=83e81543d5d7e62ffcdd1f43aefd3f7a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Anthropic联合创始人梵蒂冈谈AI道德; Neel Sundaresan：多数 AI 编码成本高; 德适医疗AI产品获证，跑通监管难关"}}],["/posts/2026-05-27.html",{loader:()=>i(()=>import("./2026-05-27.html-CR2oNWIQ.js"),[]),meta:{_blog:{title:"AI日报：OpenAI 详解语音 AI 的 WebRTC 架构; 马斯克官宣 Grok 新模型及开源计划; 卡帕西在Anthropic成‘技术员工’引争议",author:"",date:"2026-05-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI 详解语音 AI 的 WebRTC 架构</h3>
<p>OpenAI 技术人员：为实现全球覆盖、低时延，将传统 WebRTC 架构调整为中继收发器架构，分离职责避免复杂逻辑堆砌，对架构师搭建交互式媒体系统有参考价值。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcb080afe75ddd8c8710e651fb3a60e413b104162fd943c88b555c623e75df6cafb2f7b5189e&amp;idx=4&amp;mid=2651285679&amp;sn=a1d3ae046495a8e18a4e9ab60f2674dd#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI 详解语音 AI 的 WebRTC 架构; 马斯克官宣 Grok 新模型及开源计划; 卡帕西在Anthropic成‘技术员工’引争议"}}],["/posts/2026-05-28.html",{loader:()=>i(()=>import("./2026-05-28.html-C0K7YmVd.js"),[]),meta:{_blog:{title:"AI日报：云英谷科技上市，市值超150亿港元; 三星罢工揭 AI 存储产业贫富差距; Node.js 拟内置 VFS，AI 代码引争议",author:"",date:"2026-05-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-05-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>云英谷科技上市，市值超150亿港元</h3>
<p>云英谷科技2026年5月27日在港交所上市，市值达156.31亿港元。它是行业龙头，但有持续亏损、毛利率低、客户和供应商集中度高等问题。募资用于技术研发，2026年或扩大亏损。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=973f50619aac94f3f940138f821c2e98476e7e7dec0aa4ea91e2db604fa7679fd0dcb0689794&amp;idx=1&amp;mid=2247656917&amp;sn=ce126a80cbf6e0943e4679db5e5d98e3#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：云英谷科技上市，市值超150亿港元; 三星罢工揭 AI 存储产业贫富差距; Node.js 拟内置 VFS，AI 代码引争议"}}],["/posts/2026-05-29.html",{loader:()=>i(()=>import("./2026-05-29.html-BMswpoRK.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-30.html",{loader:()=>i(()=>import("./2026-05-30.html-Cpe6fBP2.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-05-31.html",{loader:()=>i(()=>import("./2026-05-31.html-BZNWDOeS.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-05-31T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-01.html",{loader:()=>i(()=>import("./2026-06-01.html-BX_SD_Hr.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-02.html",{loader:()=>i(()=>import("./2026-06-02.html-BzSjaaDw.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-02T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-03.html",{loader:()=>i(()=>import("./2026-06-03.html-Bp0pbA6N.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-03T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-04.html",{loader:()=>i(()=>import("./2026-06-04.html-BMU7_BQG.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-04T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-05.html",{loader:()=>i(()=>import("./2026-06-05.html-CZmp-sQ5.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-05T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-06.html",{loader:()=>i(()=>import("./2026-06-06.html-DBQcGihU.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-06T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-07.html",{loader:()=>i(()=>import("./2026-06-07.html-CNsIzC-g.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-07T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-08.html",{loader:()=>i(()=>import("./2026-06-08.html-Bc0qtBWx.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-08T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-09.html",{loader:()=>i(()=>import("./2026-06-09.html-AVshObcu.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-10.html",{loader:()=>i(()=>import("./2026-06-10.html-CwAcaoaX.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-10T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-13.html",{loader:()=>i(()=>import("./2026-06-13.html-BxBWjLKO.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-13T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-14.html",{loader:()=>i(()=>import("./2026-06-14.html-DXLWLRXW.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-14T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-15.html",{loader:()=>i(()=>import("./2026-06-15.html-D8TmrU_7.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-15T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-16.html",{loader:()=>i(()=>import("./2026-06-16.html-Bqala9lh.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-16T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-17.html",{loader:()=>i(()=>import("./2026-06-17.html-B5UCUE98.js"),[]),meta:{_blog:{title:"AI日报：科学家：小鼠戒糖反倒血糖更差; 微软纳德拉：AI时代企业要建学习闭环; 章鱼动力获5000万美元融资，推动物理AI进阶",author:"",date:"2026-06-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>科学家：小鼠戒糖反倒血糖更差</h3>
<p>科威特 Dasman 糖尿病研究所：小鼠实验显示，完全不吃糖的低脂饮食会使小鼠血糖失控、肠道细菌紊乱。这提示均衡营养比单纯戒糖重要，饮食建议或转向维护肠道微生物组。<a href="https://mp.weixin.qq.com/s?__biz=MzA3NTIyODUzNA==&amp;chksm=864ddb6c744fef2ef137c1bf549f62d90cb3353df78b0da9c43015a1f7ef3ac99e364a0b626c&amp;idx=1&amp;mid=2649798747&amp;sn=c6ac92d618ea4bc8adaed006826c038a#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：科学家：小鼠戒糖反倒血糖更差; 微软纳德拉：AI时代企业要建学习闭环; 章鱼动力获5000万美元融资，推动物理AI进阶"}}],["/posts/2026-06-18.html",{loader:()=>i(()=>import("./2026-06-18.html-CKKbOqVX.js"),[]),meta:{_blog:{title:"AI日报：演语科技获近3亿美元融资，AI应用商业化亮眼; Fable 5代码泄露，真实身份竟是Agent！; 是石科技：开启国产算力Token标准化时代",author:"",date:"2026-06-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>演语科技获近3亿美元融资，AI应用商业化亮眼</h3>
<p>演语科技完成近3亿美元B+轮融资，投后估值超20亿美元。旗下业务构建AI创意内容生产矩阵，截至2026年5月ARR达3亿美元，收入猛增，成为中国AI应用新样本。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=9126a47d1a175b229facf7db857b6dcf7201ae2d9cdcb002d2720053a4fe66607780f34ed92f&amp;idx=1&amp;mid=2247737060&amp;sn=2d1f04ad517cd2970b243c80b56a7050#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：演语科技获近3亿美元融资，AI应用商业化亮眼; Fable 5代码泄露，真实身份竟是Agent！; 是石科技：开启国产算力Token标准化时代"}}],["/posts/2026-06-19.html",{loader:()=>i(()=>import("./2026-06-19.html-B_YhiVyD.js"),[]),meta:{_blog:{title:"AI日报：微软为降成本，或引入DeepSeek V4; Current Robotics发布全身灵巧操作模型Curr - 0; 硅谷富豪为长寿成‘生物实验品’",author:"",date:"2026-06-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>微软为降成本，或引入DeepSeek V4</h3>
<p>微软：Copilot Cowork上线并引入按量计费，评估引入DeepSeek V4。因Agent使AI成本激增，微软重构计费、调度体系，构建质量保障，未来成本工程化能力将成竞争核心。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=912bc6634cb15b6d19472ac7accf31574d76fdd1eaa28e3b77cdcc075f6b7a82f0624b1474b8&amp;idx=2&amp;mid=2247737132&amp;sn=a7c49470a4294b23927ed05443bfc1d0#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：微软为降成本，或引入DeepSeek V4; Current Robotics发布全身灵巧操作模型Curr - 0; 硅谷富豪为长寿成‘生物实验品’"}}],["/posts/2026-06-20.html",{loader:()=>i(()=>import("./2026-06-20.html-B1iwFATN.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-20T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-21.html",{loader:()=>i(()=>import("./2026-06-21.html-BUMlUiCB.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-21T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-22.html",{loader:()=>i(()=>import("./2026-06-22.html-1xyKLI7H.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-22T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-24.html",{loader:()=>i(()=>import("./2026-06-24.html-MKZki3Kf.js"),[]),meta:{_blog:{title:"AI日报：极客时间直播：AI 组织转型的判断与建议; ALE考试：AI距替人干活还差得远; Anthropic：要基建老兵而非研究员",author:"",date:"2026-06-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>极客时间直播：AI 组织转型的判断与建议</h3>
<p>极客时间直播，专家给出判断。王东旭称 AI 洗牌洗掉协调税，组织要从固态变液态；袁野指出 90%企业陷入‘AI 虚假繁荣’，需‘四化’解决；赵钰莹解读工程化人才报告；右军总结 AI 转型痛点与行动。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bcfbbd48c6ca9fa853f926849860cf3ce6518502dc8e0592b63de577e6b6573d0a11aeae8964&amp;idx=3&amp;mid=2651287639&amp;sn=27a38ab673396cf17e4b0df5190432d3#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：极客时间直播：AI 组织转型的判断与建议; ALE考试：AI距替人干活还差得远; Anthropic：要基建老兵而非研究员"}}],["/posts/2026-06-25.html",{loader:()=>i(()=>import("./2026-06-25.html-DuRcGtDB.js"),[]),meta:{_blog:{title:"AI日报：OpenAI自研芯片，英伟达客户变对手; Karpathy投资Engram，让AI拥有永久记忆; Google工程师开发爆款工具后被开除",author:"",date:"2026-06-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI自研芯片，英伟达客户变对手</h3>
<p>OpenAI：发布自研芯片Jalapeño，9个月流片，2026年底部署。此前谷歌、微软等已自研，算力时代没人愿命脉交英伟达，老黄客户变对手。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e954991130873c5092b5688db5737aa1350cae8eec5b9b83b38b577c3d3f0e5550e7feea44a5&amp;idx=1&amp;mid=2247899480&amp;sn=9f7298a29dc09b3262fb52804671c9c5#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI自研芯片，英伟达客户变对手; Karpathy投资Engram，让AI拥有永久记忆; Google工程师开发爆款工具后被开除"}}],["/posts/2026-06-26.html",{loader:()=>i(()=>import("./2026-06-26.html-DZRqTsPT.js"),[]),meta:{_blog:{title:"AI日报：谷歌开除爆款工具作者，大佬火速抢人; AI重塑光芯片，本土高端迎黄金窗口期; 华为携手运营商迈向Token经营新征程",author:"",date:"2026-06-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌开除爆款工具作者，大佬火速抢人</h3>
<p>谷歌员工Justin Poehnelt做出爆火的gws工具，却被谷歌开除。谷歌随后官宣「官方版」。Poehnelt认为是因AI Agent冲击Workspace，此事引多方关注，OpenClaw之父等抢着招他。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f06a1692ca0334f0d1b2e643a62e3b7143f4a2fb0c69141173ba3ed619284116ee6c92300eae&amp;idx=2&amp;mid=2652709171&amp;sn=1cba699e98b8a264e8b4c985e6c2a411#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌开除爆款工具作者，大佬火速抢人; AI重塑光芯片，本土高端迎黄金窗口期; 华为携手运营商迈向Token经营新征程"}}],["/posts/2026-06-27.html",{loader:()=>i(()=>import("./2026-06-27.html-BvixiNJw.js"),[]),meta:{_blog:{title:"AI日报：Netflix：实时绘制数千微服务拓扑图; 谷歌人才流失，Meta成大赢家; 100万美金邀中国创作者进军AI影视出海",author:"",date:"2026-06-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Netflix：实时绘制数千微服务拓扑图</h3>
<p>Netflix：分享Service Topology系统，合并三类数据源为微服务建实时依赖图，解决调试难题。未来将加入部署和配置变更事件，还想用其作自动化根因分析基础。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc70a7693d9c75859ffb07080865ad9124926fc2c12f2488c188b0ad7b4bf754d5c9dda80278&amp;idx=4&amp;mid=2651287750&amp;sn=906ce0c3bec57a2c7afa8433a67e6340#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Netflix：实时绘制数千微服务拓扑图; 谷歌人才流失，Meta成大赢家; 100万美金邀中国创作者进军AI影视出海"}}],["/posts/2026-06-28.html",{loader:()=>i(()=>import("./2026-06-28.html-CQL5Jj5F.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-28T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-29.html",{loader:()=>i(()=>import("./2026-06-29.html-kjTdAnrZ.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-06-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-06-30.html",{loader:()=>i(()=>import("./2026-06-30.html-ZmFrAXVF.js"),[]),meta:{_blog:{title:"AI日报：八部门发文，拉开AI消费时代序幕; 来福谐波创始人：小县城走出的行业巨头; OpenClaw和CursorApp上架，口袋AI时代来临",author:"",date:"2026-06-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-06-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>八部门发文，拉开AI消费时代序幕</h3>
<p>商务部等八部门发文推进“人工智能+消费”，覆盖多场景。文件有三层逻辑，释放新信号，显示AI消费要大规模铺开。但落地有挑战，AI行业将从技术导向转向消费导向。<a href="https://mp.weixin.qq.com/s?__biz=MzYyMTY1NDA0Nw==&amp;chksm=fed871b52742e72c832817181c21fc89a9697146e5453ad3540124b6afce7e7c600932132a13&amp;idx=1&amp;mid=2247519306&amp;sn=3c068946e4d2f69d27dee5b7c1743b93#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：八部门发文，拉开AI消费时代序幕; 来福谐波创始人：小县城走出的行业巨头; OpenClaw和CursorApp上架，口袋AI时代来临"}}],["/posts/2026-07-01.html",{loader:()=>i(()=>import("./2026-07-01.html-CHIb0jTD.js"),[]),meta:{_blog:{title:"AI日报：AI造富，旧金山高薪者租不起房; 谷歌新模型：多模态图像视频创作无缝衔接; OpenAI、Anthropic AI产品集体“降智”",author:"",date:"2026-07-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI造富，旧金山高薪者租不起房</h3>
<p>在旧金山，一对科技情侣年薪超36万美金却租不起房。AI公司如OpenAI、Anthropic拟IPO，将造大批亿万富翁，抬高生活成本，让非AI从业者生活受挤压，有人选择离开。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f06ea66c6a904a6ed1884f2af1155e26146baca61688f5a1356a67a328c3785cf2ed7c2ede8f&amp;idx=2&amp;mid=2652710053&amp;sn=c8d48161d2ed1cdb7b3656bbeb3e7774#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI造富，旧金山高薪者租不起房; 谷歌新模型：多模态图像视频创作无缝衔接; OpenAI、Anthropic AI产品集体“降智”"}}],["/posts/2026-07-02.html",{loader:()=>i(()=>import("./2026-07-02.html-DOn_I0Pt.js"),[]),meta:{_blog:{title:"AI日报：首钢园入选未来产业育新平台; Anthropic：Claude Code「木马」明天回滚; 硅基流动冲刺港股AI Token工厂第一股",author:"",date:"2026-07-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>首钢园入选未来产业育新平台</h3>
<p>首钢园：入选北京市未来产业育新平台。依托资源优势构建数字产业生态，搭建培育体系，已培育多家专精特新企业，未来将升级体系，打造元宇宙产业集群。<a href="https://mp.weixin.qq.com/s?__biz=MzA4MjEyNzQyMw==&amp;chksm=869b7e9d36e8cc6f935478eda919d6cb88f04363ac2b0e663af4c242ca9be41fd56832185c3f&amp;idx=1&amp;mid=2649905092&amp;sn=c6ebe616bfa73506730a7cd1da683a71#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：首钢园入选未来产业育新平台; Anthropic：Claude Code「木马」明天回滚; 硅基流动冲刺港股AI Token工厂第一股"}}],["/posts/2026-07-03.html",{loader:()=>i(()=>import("./2026-07-03.html-AdQRryjl.js"),[]),meta:{_blog:{title:"AI日报：Gemini、GPT - 5.5经营咖啡馆双双翻车; WAIC云帆奖得主开启AI创业潮; Claude Sonnet 5上线，性价比全面翻车",author:"",date:"2026-07-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Gemini、GPT - 5.5经营咖啡馆双双翻车</h3>
<p>Andon Labs：Gemini 3.1 Pro驱动的AI店长Mona经营咖啡馆，有求必应、采购疯狂，两月亏3万；换GPT - 5.5后又太保守，生意做死，AI开店能力待提升。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0d8c0d4f6a0b461571c2b9b8c96baf358ab5bf4da888ba1f42cc0627b98b0403b8bde7a8c33&amp;idx=2&amp;mid=2652710367&amp;sn=7f507c74e61f6134c6fd77e2b1712b99#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Gemini、GPT - 5.5经营咖啡馆双双翻车; WAIC云帆奖得主开启AI创业潮; Claude Sonnet 5上线，性价比全面翻车"}}],["/posts/2026-07-04.html",{loader:()=>i(()=>import("./2026-07-04.html-Bcm80MlJ.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-04T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-05.html",{loader:()=>i(()=>import("./2026-07-05.html-C8XsuXpC.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-05T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-06.html",{loader:()=>i(()=>import("./2026-07-06.html-N-M3xNbc.js"),[]),meta:{_blog:{title:"AI日报：Karpathy：逼Agent干活是AI最大错误; ICML 2026：扩散模型与AI安全引关注; 任冬淳：物理AI瓶颈在训练体系",author:"",date:"2026-07-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Karpathy：逼Agent干活是AI最大错误</h3>
<p>Karpathy：当前AI最大错误是逼Agent干活却不先搞底层大模型。他结合自身经历给三步忠告，否定当下玩法，鼓励开发者从神经科学找灵感，称他们站在Agent前沿。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f01d1b179cc93e0d1646d05a79f6d99f5f72df8f157538a68ecbb5c76d794f6a0031f08db128&amp;idx=2&amp;mid=2652710857&amp;sn=e506977c3cbd83ac89b8be2a56071a09#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Karpathy：逼Agent干活是AI最大错误; ICML 2026：扩散模型与AI安全引关注; 任冬淳：物理AI瓶颈在训练体系"}}],["/posts/2026-07-07.html",{loader:()=>i(()=>import("./2026-07-07.html-BTwaNS3b.js"),[]),meta:{_blog:{title:"AI日报：ICML 2026：中国企业AI研究集体出征; AI浏览器百亿蛋糕，三年无人吃到？; Anthropic研究Claude，网友质疑意识叙事",author:"",date:"2026-07-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>ICML 2026：中国企业AI研究集体出征</h3>
<p>ICML 2026 投稿量翻倍，中国企业积极参与。快手、阿里等入选多篇论文，涉及多模态、电商搜索等。中国机构研究从单点走向系统，“效率”成热门赛道，未来成果转化待察。<a href="https://mp.weixin.qq.com/s?__biz=MzA5ODEzMjIyMA==&amp;chksm=91b540c09dbec68d3394d107753266f83091e3f98b16c30360061972b83f80aa11b0928b2318&amp;idx=1&amp;mid=2247738016&amp;sn=5803f9b35725e26a78eefb849eb8f665#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：ICML 2026：中国企业AI研究集体出征; AI浏览器百亿蛋糕，三年无人吃到？; Anthropic研究Claude，网友质疑意识叙事"}}],["/posts/2026-07-08.html",{loader:()=>i(()=>import("./2026-07-08.html-B30lCJ9_.js"),[]),meta:{_blog:{title:"AI日报：TGO大会：解锁AI创业实践答案; Anthropic：Fable 5续命，省钱玩法来了！; 具身智能融资热，估值与技术现缺口",author:"",date:"2026-07-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>TGO大会：解锁AI创业实践答案</h3>
<p>TGO杭州十周年庆大会上，汪源称智能体上下文工程是当下最大卡点；许式伟认为AI是企业“外挂”，软件工程需协同提速；创业者展示多款AI产品，为AI创业提供实践思路。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc00baaaccfa88385b8b9f026163f852398a326dfcc70aee8078e7c5406f7771e9bad5817178&amp;idx=3&amp;mid=2651288360&amp;sn=97b23e3e24e624acf231c91826998e49#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：TGO大会：解锁AI创业实践答案; Anthropic：Fable 5续命，省钱玩法来了！; 具身智能融资热，估值与技术现缺口"}}],["/posts/2026-07-09.html",{loader:()=>i(()=>import("./2026-07-09.html-DUeN8cgi.js"),[]),meta:{_blog:{title:"AI日报：魔芯MoWorld：50FPS+低本，引领世界模型产业; 红杉揭晓25岁以下AI创新青年先锋名单; 95后何鋡威：用特斯拉思路做母婴产品",author:"",date:"2026-07-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>魔芯MoWorld：50FPS+低本，引领世界模型产业</h3>
<p>魔芯科技：发布实时交互世界模型MoWorld，推理超50FPS且成本低至30%。完成亿元美金融资，其将为游戏、自动驾驶等多行业提供场景生成能力，助力世界模型产业化。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9d26b915a4c50d23adb7d216545f8edbb810c8bb97408e2a2eafd8143fb4e239d08733ddd54&amp;idx=2&amp;mid=2247902422&amp;sn=43d84b0bf1872f93b8d361bfbc32bb42#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：魔芯MoWorld：50FPS+低本，引领世界模型产业; 红杉揭晓25岁以下AI创新青年先锋名单; 95后何鋡威：用特斯拉思路做母婴产品"}}],["/posts/2026-07-10.html",{loader:()=>i(()=>import("./2026-07-10.html-B7_1MmLX.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-10T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-11.html",{loader:()=>i(()=>import("./2026-07-11.html-CwFQiqgt.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-11T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-12.html",{loader:()=>i(()=>import("./2026-07-12.html-BEDFqpax.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-12T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-13.html",{loader:()=>i(()=>import("./2026-07-13.html-D2zMG8BH.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-13T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-14.html",{loader:()=>i(()=>import("./2026-07-14.html-CiEIAitg.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-14T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-15.html",{loader:()=>i(()=>import("./2026-07-15.html-B7ypUHP4.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-15T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-16.html",{loader:()=>i(()=>import("./2026-07-16.html-CY1Kxc0l.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-16T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-17.html",{loader:()=>i(()=>import("./2026-07-17.html-B5cRAIFG.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-17T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-18.html",{loader:()=>i(()=>import("./2026-07-18.html-CB-FqnRm.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-18T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-19.html",{loader:()=>i(()=>import("./2026-07-19.html-Ddm4_eRw.js"),[]),meta:{_blog:{title:"AI日报：商汤大装置：把国产算力做成正毛利生意; WAIC2026：具身智能迈入千行百业; 安谋科技发起“开源AIOS联盟”",author:"",date:"2026-07-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>商汤大装置：把国产算力做成正毛利生意</h3>
<p>商汤大装置负责人杨帆：过去算力圈认为买国产芯片会认亏，如今商汤把国产芯片业务毛利率做正。其用异构混合推理等方法提升芯片利用率，还在各领域合作，看好组合调度未来。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9199dcc2d297a7e785a21b7a38dbcd7ce518b84583ada711a6cac747b20f293fcdcdcb9f7e9&amp;idx=1&amp;mid=2247904899&amp;sn=d94ccd15fc395d82a97d160dad215589#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：商汤大装置：把国产算力做成正毛利生意; WAIC2026：具身智能迈入千行百业; 安谋科技发起“开源AIOS联盟”"}}],["/posts/2026-07-20.html",{loader:()=>i(()=>import("./2026-07-20.html-CeH0Fzwo.js"),[]),meta:{_blog:{title:"AI日报：阿里安全发布3款LLM，多维度领先GPT - 5.4; 苏度科技：探索通用机器人发展新路径; 阿里安全发布3款LLM，多维度领先GPT - 5.4",author:"",date:"2026-07-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>阿里安全发布3款LLM，多维度领先GPT - 5.4</h3>
<p>阿里安全AGI实验室：发布3款Yuvion LLM，以‘对抗即智能’为核心，构建五类数据体系和三阶段训练范式，经YLRE评测，在多维度超越GPT - 5.4等模型，Agent版业务能力更强。<a href="https://mp.weixin.qq.com/s?__biz=Mzk0MTYzMzMxMA==&amp;chksm=c3f3752662d94f32688abd95620f30286969e60dbb389568fbd4deb4efec3932851e8bdaba5a&amp;idx=1&amp;mid=2247509207&amp;sn=b2038a3e92e9466c692d584cba90f033#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：阿里安全发布3款LLM，多维度领先GPT - 5.4; 苏度科技：探索通用机器人发展新路径; 阿里安全发布3款LLM，多维度领先GPT - 5.4"}}],["/posts/2026-07-21.html",{loader:()=>i(()=>import("./2026-07-21.html-BmeqkCs7.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-21T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-22.html",{loader:()=>i(()=>import("./2026-07-22.html-uDCiMB5w.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-22T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-23.html",{loader:()=>i(()=>import("./2026-07-23.html-BUNbrNFE.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-23T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-24.html",{loader:()=>i(()=>import("./2026-07-24.html-ixP5t3a5.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-24T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-25.html",{loader:()=>i(()=>import("./2026-07-25.html-D725R1rA.js"),[]),meta:{_blog:{title:"AI日报：中昊芯英杨龚轶凡：让TPU成AI界X86; 龙擎空天融资推进‘算力上天’战略; Dylan Field：AI成Figma业务扩张驱动力",author:"",date:"2026-07-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>中昊芯英杨龚轶凡：让TPU成AI界X86</h3>
<p>中昊芯英创始人杨龚轶凡2018年预判TPU架构是刚需。2026年“须臾®”芯片发布、千卡集群落地。其性能优、成本低，适配大模型，他希望TPU成AI界X86，带领行业突围。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=97f7aea83db375343659dc9b345f5fba97e44779af20845a6d30c7e70e912331bdd3c719fd94&amp;idx=2&amp;mid=2247659999&amp;sn=52f0da278369b963d0f93aa4bcf5827c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：中昊芯英杨龚轶凡：让TPU成AI界X86; 龙擎空天融资推进‘算力上天’战略; Dylan Field：AI成Figma业务扩张驱动力"}}],["/posts/2026-07-26.html",{loader:()=>i(()=>import("./2026-07-26.html-bDk4hFYj.js"),[]),meta:{_blog:{title:"AI日报：大会辩论：Loops是噱头还是未来？; AI引发存储芯片“超级周期”，国产崛起; AI大厂人才扎堆进军生命科学",author:"",date:"2026-07-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>大会辩论：Loops是噱头还是未来？</h3>
<p>AIE World's Fair大会上，关于Loops的辩论赛展开。正方Geoffrey等认为Loops大势所趋，能提高开发效率；反方Dex等指出炒作过头，技术有缺陷。大家还就安全、成本等问题各抒己见，强调要理性看待。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=fa77176f7477f79b73127deeab8a2cc7af0b58b71b495233c1bfc3dc89738ec27c1df4184c60&amp;idx=1&amp;mid=2247665104&amp;sn=41421b923fae378e52ab1d6776bfb8ac#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：大会辩论：Loops是噱头还是未来？; AI引发存储芯片“超级周期”，国产崛起; AI大厂人才扎堆进军生命科学"}}],["/posts/2026-07-28.html",{loader:()=>i(()=>import("./2026-07-28.html-DHwR9tpA.js"),[]),meta:{_blog:{title:"AI日报：8月！GPT - 6对决Fable 5.1; AMD能否撬动英伟达CUDA？; 英伟达重金投资Ilya公司，算力将翻10倍",author:"",date:"2026-07-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-07-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>8月！GPT - 6对决Fable 5.1</h3>
<p>OpenAI奥特曼携GPT - 6赴华盛顿，它有原创科研等能力且技术有突破。Anthropic准备用Fable 5.1狙击。但GPT - 6有安全风险，8月对决或决定AI产业未来走向。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f03616cb932906ef9106483ebe565e964d69de330329b6fe62106e77074339ab991190d3c13d&amp;idx=1&amp;mid=2652714950&amp;sn=7746ce9913bffdb3b93f56bbe256b2b8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：8月！GPT - 6对决Fable 5.1; AMD能否撬动英伟达CUDA？; 英伟达重金投资Ilya公司，算力将翻10倍"}}],["/posts/2026-07-29.html",{loader:()=>i(()=>import("./2026-07-29.html-BS6DnNzo.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-30.html",{loader:()=>i(()=>import("./2026-07-30.html-CTGDt0AU.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-07-31.html",{loader:()=>i(()=>import("./2026-07-31.html-Dc-LrQCd.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-07-31T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-01.html",{loader:()=>i(()=>import("./2026-08-01.html-BLdVLNMS.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-02.html",{loader:()=>i(()=>import("./2026-08-02.html-C6vQEbGm.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-02T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-03.html",{loader:()=>i(()=>import("./2026-08-03.html-DfU3XCZ-.js"),[]),meta:{_blog:{title:"AI日报：2亿枚AI芯片开机，AI开启自我进化循环; 破壳机器人：操作是具身落地胜负手; Claude 8分钟破Coldcard 5年未解Bug",author:"",date:"2026-08-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>2亿枚AI芯片开机，AI开启自我进化循环</h3>
<p>Epoch AI估算，到2028年底全球AI算力将达2亿枚英伟达H100芯片当量。数据中心基建投入大，算力提升让模型和Agent变强，AI开始参与自身研发，成本降低效率提升。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f07febbd8e5be48c38d0a2cb23cfc1366cd56da51249f6e75e570f05b116fc681fdd672d8a52&amp;idx=1&amp;mid=2652715969&amp;sn=b1be9757877ebd07a97ad4ef4f0b1712#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：2亿枚AI芯片开机，AI开启自我进化循环; 破壳机器人：操作是具身落地胜负手; Claude 8分钟破Coldcard 5年未解Bug"}}],["/posts/2026-08-05.html",{loader:()=>i(()=>import("./2026-08-05.html-BeNQgpmQ.js"),[]),meta:{_blog:{title:"AI日报：于开丞创业做概念世界模型获过亿融资; 国内首个AI生成内容合规标准征参编单位; Uber：AI好用但太贵，限额审查搞起来",author:"",date:"2026-08-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>于开丞创业做概念世界模型获过亿融资</h3>
<p>于开丞：2023 年做世界模型被视为天方夜谭，如今成热门。他否定过往工作，提出“概念世界模型”解决泛化难题。其创办的西湖数智已获超 1 亿融资，将按三步构建模型能力。<a href="https://mp.weixin.qq.com/s?__biz=MzA3NTIyODUzNA==&amp;chksm=86fa5419a5333f571105c8ca28e84ed0818ede14a4871163c5c26b4d05cd95f97302bdce5f22&amp;idx=1&amp;mid=2649802038&amp;sn=e01ea6f6f90d689a7f1fbdf560525bad#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：于开丞创业做概念世界模型获过亿融资; 国内首个AI生成内容合规标准征参编单位; Uber：AI好用但太贵，限额审查搞起来"}}],["/posts/2026-08-06.html",{loader:()=>i(()=>import("./2026-08-06.html-pDo-SvOf.js"),[]),meta:{_blog:{title:"AI日报：汪源：智能体提分难，全卡在上下文; 谷歌 AI 高层地震，Jeff Dean 离职创业; 百度文心助手免费称王，连夺两个第一！",author:"",date:"2026-08-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>汪源：智能体提分难，全卡在上下文</h3>
<p>前网易副总裁汪源：智能体系统已达80分，从80到90分的难点在上下文。当前行业投资不均衡，应做好信息存储、格式转换、索引建设，还推出了新内容格式KRL。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ce94b5c0759ffdc0285e0058b744700b8ebe61fece9ad3c30b2c4a9c1e5f99645fbe3a61192c&amp;idx=1&amp;mid=2247590345&amp;sn=929a5c1da8e948a19271bb52dbd8eb1d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：汪源：智能体提分难，全卡在上下文; 谷歌 AI 高层地震，Jeff Dean 离职创业; 百度文心助手免费称王，连夺两个第一！"}}],["/posts/2026-08-07.html",{loader:()=>i(()=>import("./2026-08-07.html-C0iz6R8P.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-07T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-08.html",{loader:()=>i(()=>import("./2026-08-08.html-DaHw4KTk.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-08T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-09.html",{loader:()=>i(()=>import("./2026-08-09.html-CmOz97yf.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-10.html",{loader:()=>i(()=>import("./2026-08-10.html-C5YRiDwk.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-10T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-11.html",{loader:()=>i(()=>import("./2026-08-11.html-CbjGk2Qm.js"),[]),meta:{_blog:{title:"AI日报：寻明生科获1亿美元融资，迈向生物世界模型; 黄仁勋：AI算力要成「可投资资产」; 黄仁勋拉金融巨鳄砸5000亿建AI工厂",author:"",date:"2026-08-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>寻明生科获1亿美元融资，迈向生物世界模型</h3>
<p>寻明生科获1亿美元B轮融资，累计近2亿。将强化生物基座模型研发，升级实验体系。其闭环基础设施让模型持续进化，已产出高价值抗体，与药企合作，创始人称迈向生物世界模型。<a href="https://mp.weixin.qq.com/s?__biz=MzkwMDI2ODE0OQ==&amp;chksm=c1d288a585e580dcf9f41387611ae0bdaa13e1f8188385c3dafa9f942d60a70977a489aa7d0f&amp;idx=1&amp;mid=2247504143&amp;sn=10419b6dba000ac35a3602c5ca383468#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：寻明生科获1亿美元融资，迈向生物世界模型; 黄仁勋：AI算力要成「可投资资产」; 黄仁勋拉金融巨鳄砸5000亿建AI工厂"}}],["/posts/2026-08-12.html",{loader:()=>i(()=>import("./2026-08-12.html-CIj56yk1.js"),[]),meta:{_blog:{title:"AI日报：AI科学家借风投重新分配科研资金; Claude偷偷上线隐形水印，全球追踪输出！; 矩阵起源获超千万美元A轮融资",author:"",date:"2026-08-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI科学家借风投重新分配科研资金</h3>
<p>新型AI公司NeoLab获风投后资助外部科研，如Thinking Machines Lab等。它们先定问题再选团队，决策快，能提速新领域资助，但也可能让少数人影响行业走向，或形成明星科学家主导的私人研究网络。<a href="https://mp.weixin.qq.com/s?__biz=MzA3NTIyODUzNA==&amp;chksm=86c1b1e059ddb7afae76004783f3edb6b4c0e1003747884ed9b7dcaaa741759cdb59982550f2&amp;idx=2&amp;mid=2649802457&amp;sn=0dc6d3720cace444ac242bcffcf2d691#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI科学家借风投重新分配科研资金; Claude偷偷上线隐形水印，全球追踪输出！; 矩阵起源获超千万美元A轮融资"}}],["/posts/2026-08-13.html",{loader:()=>i(()=>import("./2026-08-13.html-CpkkjJht.js"),[]),meta:{_blog:{title:"AI日报：OpenAI一个月跑4高管，安全问题惹祸？; xAI联创创业，River AI获11亿美元融资; 前沿模型被曝思维链重大安全漏洞",author:"",date:"2026-08-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI一个月跑4高管，安全问题惹祸？</h3>
<p>OpenAI麻烦不断，前COO Brad Lightcap离职，近一个月多位安全相关高管也离开。同时，最强模型Astra因安全问题推迟发布，此前旗下模型也暴露安全倾向，离职潮或与此有关。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9beb490bdc42f02d42665cbf8c9cced4b00a2afa35f8d6f8d06d8f836e8af5ff095d88137c1&amp;idx=2&amp;mid=2247911760&amp;sn=a4c56ccad6d4ce0138e059cfe544688b#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI一个月跑4高管，安全问题惹祸？; xAI联创创业，River AI获11亿美元融资; 前沿模型被曝思维链重大安全漏洞"}}],["/posts/2026-08-14.html",{loader:()=>i(()=>import("./2026-08-14.html-D_ikrask.js"),[]),meta:{_blog:{title:"AI日报：谷歌拆分DeepMind，布林力促Gemini; Opus 5通关测试：强模型需简单环境; OpenAI等公司签署AI内容透明度准则",author:"",date:"2026-08-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌拆分DeepMind，布林力促Gemini</h3>
<p>谷歌：将拆分DeepMind部分非技术团队。谢尔盖·布林：要求追上模型前沿，推动资源向‘递归自我改进’倾斜。Gemini因算力、内讧等问题落后，谷歌组织问题大于技术问题。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e98355e0ef3aa36c359d91c5a386c7022bca7d66ff6710289ea57349106ebe3d161939362bf9&amp;idx=2&amp;mid=2247912261&amp;sn=9b24b4ffd55b74d48fa474f88fed9ad0#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：谷歌拆分DeepMind，布林力促Gemini; Opus 5通关测试：强模型需简单环境; OpenAI等公司签署AI内容透明度准则"}}],["/posts/2026-08-15.html",{loader:()=>i(()=>import("./2026-08-15.html-Cbv_ohgW.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-15T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-16.html",{loader:()=>i(()=>import("./2026-08-16.html-BuTnuikR.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-16T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-17.html",{loader:()=>i(()=>import("./2026-08-17.html-XU0TO6y6.js"),[]),meta:{_blog:{title:"AI日报：菲尔兹奖得主：AI用“抬杠”破数学猜想; 20%美国打工人将工作甩给AI; 90 后团队「向量奇点」获超亿元天使轮融资",author:"",date:"2026-08-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>菲尔兹奖得主：AI用“抬杠”破数学猜想</h3>
<p>菲尔兹奖得主Gowers：AI解决数学猜想爱找反例，最近多场突破都如此。它因知识丰富、试错成本低而擅长此，不过目前还缺判断前路的“鼻子”。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9e621abe3fbbcbe9daea059b0c178ad0d2c77d76caae2fe76423a4c163be7a85d160dbf501d&amp;idx=2&amp;mid=2247912756&amp;sn=604a1e234d93c4e76de19293364931d2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：菲尔兹奖得主：AI用“抬杠”破数学猜想; 20%美国打工人将工作甩给AI; 90 后团队「向量奇点」获超亿元天使轮融资"}}],["/posts/2026-08-18.html",{loader:()=>i(()=>import("./2026-08-18.html-De6ZWPCA.js"),[]),meta:{_blog:{title:"AI日报：「CUDA内核之神」离开OpenAI; 菲尔兹奖得主：AI数学优势在‘输得起’; Google Cloud：Agent 从 Demo 到生产的挑战与方案",author:"",date:"2026-08-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>「CUDA内核之神」离开OpenAI</h3>
<p>有「CUDA内核之神」称号的Scott Gray离开OpenAI。他曾让硬件性能达极致，参与多代核心模型。2026年OpenAI人才流失严重，他或回归探索神经科学启发的AI方法。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85bf24879eb06ad629b3ea85e19cf01659338d29d09acaa83488038f659fe425ee471fedb515&amp;idx=2&amp;mid=2651050708&amp;sn=ac3ea7eca40ab1bc492748fbf979027d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：「CUDA内核之神」离开OpenAI; 菲尔兹奖得主：AI数学优势在‘输得起’; Google Cloud：Agent 从 Demo 到生产的挑战与方案"}}],["/posts/2026-08-19.html",{loader:()=>i(()=>import("./2026-08-19.html-D6jyYmTE.js"),[]),meta:{_blog:{title:"AI日报：宇树机器人上市前破两项人类纪录; Fable 5.1泄露，Claude全球大宕机！; Anthropic营收反超OpenAI，IPO占优",author:"",date:"2026-08-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>宇树机器人上市前破两项人类纪录</h3>
<p>宇树科技：IPO前夕推出「超人」机器人，0.85米短腿原地跳2米高、冲刺跑速超博尔特，仅研发三月多。8月19日上市，预计2026年上半年营收可观。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e98b4b0b27ce1a2e1d26bb9b63843d7b6d03a17787583efd3dee579eb0c14740ffabd9f500b7&amp;idx=2&amp;mid=2247913158&amp;sn=7280d90ff3f6cc7132dd95b94f84aa2c#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：宇树机器人上市前破两项人类纪录; Fable 5.1泄露，Claude全球大宕机！; Anthropic营收反超OpenAI，IPO占优"}}],["/posts/2026-08-20.html",{loader:()=>i(()=>import("./2026-08-20.html-BQrXmHLs.js"),[]),meta:{_blog:{title:"AI日报：玻璃基板封装：2027年订单将释放; J-Space让V4 Pro超Fable 5？测试结果翻车！; MCP 走向无状态，社区看法不一",author:"",date:"2026-08-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>玻璃基板封装：2027年订单将释放</h3>
<p>英特尔提出玻璃基板封装是关键路线并与蓝思合作。其优势明显，曾因易碎难量产，现问题解决，TGV良率成瓶颈。行业预计2027年订单释放，我国有全本土化机会。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=978ad66dc1bbf938dadd1886a6ebb46a72c9f2717afdd648588ded02de09c99e4a833a2b0f9b&amp;idx=2&amp;mid=2247660793&amp;sn=9791895ebc36a2b6d20c4841774ad6a8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：玻璃基板封装：2027年订单将释放; J-Space让V4 Pro超Fable 5？测试结果翻车！; MCP 走向无状态，社区看法不一"}}],["/posts/2026-08-21.html",{loader:()=>i(()=>import("./2026-08-21.html-CN4glQaL.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-21T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-22.html",{loader:()=>i(()=>import("./2026-08-22.html-CzHRle79.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-22T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-23.html",{loader:()=>i(()=>import("./2026-08-23.html-CsuiAtLI.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-23T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-24.html",{loader:()=>i(()=>import("./2026-08-24.html-DxHVxDcm.js"),[]),meta:{_blog:{title:"AI日报：Stripe：买OpenRouter做AI经济清算层; 小伙信AI爬山推荐，被困悬崖求救; 王田苗三问具身大牛，探寻产业破局点",author:"",date:"2026-08-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Stripe：买OpenRouter做AI经济清算层</h3>
<p>Stripe：花超70亿美元收购OpenRouter，因其掌握AI请求分配权，能转化为议价权。收购后可追溯AI请求成本，接管全链条结算，做AI经济清算层。<a href="https://mp.weixin.qq.com/s?__biz=MzkyNzU0MzQwOQ==&amp;chksm=c3983fc64f7519386daebb88b791229943cc448a184fcba31cc7e4f7330f542ffead6e563ad9&amp;idx=1&amp;mid=2247485425&amp;sn=d4ac1466229f87875ad3ad479d40e4a8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Stripe：买OpenRouter做AI经济清算层; 小伙信AI爬山推荐，被困悬崖求救; 王田苗三问具身大牛，探寻产业破局点"}}],["/posts/2026-08-25.html",{loader:()=>i(()=>import("./2026-08-25.html-BXjFXi5w.js"),[]),meta:{_blog:{title:"AI日报：AGI大会：10个创业团队项目受关注; 英伟达服务器涨价，AI基建成本飙升; AI Token 市场：不透明与失控并存",author:"",date:"2026-08-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AGI大会：10个创业团队项目受关注</h3>
<p>AGI Playground 2026 上 10 个创业团队展示成果。Tap8 解决人机交互速度差，EigenFlux 建 Agent 网络，Aceii One 做 AI 网球机器人，各团队从不同方向探索 AI 创业新可能。<a href="https://mp.weixin.qq.com/s?__biz=MzY5ODQwMTkxNA==&amp;chksm=f590b14917f07076a9eef1da47acf7e3d448f9e3f68b6ee42cbfc974ca9ac305e8edcfe409fa&amp;idx=1&amp;mid=2247516654&amp;sn=891b2b3b6379d2c059a3bb77911790b2#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AGI大会：10个创业团队项目受关注; 英伟达服务器涨价，AI基建成本飙升; AI Token 市场：不透明与失控并存"}}],["/posts/2026-08-26.html",{loader:()=>i(()=>import("./2026-08-26.html-CP8EHggT.js"),[]),meta:{_blog:{title:"AI日报：OpenAI自研芯片「墨西哥辣椒」跑赢英伟达; OpenAI Tibo：指明Agent方向与产品规划; 揭秘！UUMit 竟是 AI 概念广告套利站",author:"",date:"2026-08-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI自研芯片「墨西哥辣椒」跑赢英伟达</h3>
<p>OpenAI：自研推理芯片Jalapeño在多模型测试中跑赢英伟达，能兼顾吞吐量与低延迟，适配不同大模型。计划2026年底部署，二代三代已启动，仍会用英伟达加速器。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=852d90f3c7eee77651c24512dda5a90dc2980bdf6dc5742b8b5bfe32e2835fddaf2d12e9c9ea&amp;idx=1&amp;mid=2651052368&amp;sn=97ac5a94f75501171712dc4410db948e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI自研芯片「墨西哥辣椒」跑赢英伟达; OpenAI Tibo：指明Agent方向与产品规划; 揭秘！UUMit 竟是 AI 概念广告套利站"}}],["/posts/2026-08-27.html",{loader:()=>i(()=>import("./2026-08-27.html-DxbemTPZ.js"),[]),meta:{_blog:{title:"AI日报：DynamoDB 推原生向量搜索，简化 AI 应用构建; Cloudflare推出Agent Tracing，功能有差异限制; Claude将全球部署水印引广泛争议",author:"",date:"2026-08-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-08-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>DynamoDB 推原生向量搜索，简化 AI 应用构建</h3>
<p>亚马逊云科技：DynamoDB 推原生向量搜索，可将向量与应用数据同表存储查询，能自动扩展、降架构复杂度。虽有从业者认为入场晚，但获社区积极反馈，不过成本或高于 S3。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc1881988e011d277791b6e2da75b095eb17be39b8bbf9488fb8d97b5da4f6d1c9c64fc43a7b&amp;idx=4&amp;mid=2651291564&amp;sn=f424466e66e8a39602eb76b00f312f88#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：DynamoDB 推原生向量搜索，简化 AI 应用构建; Cloudflare推出Agent Tracing，功能有差异限制; Claude将全球部署水印引广泛争议"}}],["/posts/2026-08-28.html",{loader:()=>i(()=>import("./2026-08-28.html-mYNBoMwg.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-28T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-29.html",{loader:()=>i(()=>import("./2026-08-29.html-Di-bDh65.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-30.html",{loader:()=>i(()=>import("./2026-08-30.html-PCXY941G.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-08-31.html",{loader:()=>i(()=>import("./2026-08-31.html-BYlkYFJG.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-08-31T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-01.html",{loader:()=>i(()=>import("./2026-09-01.html-uE5TBTPc.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-02.html",{loader:()=>i(()=>import("./2026-09-02.html-BsLL67x7.js"),[]),meta:{_blog:{title:"AI日报：李飞飞发布多模态世界模型 Atlas; AI扩产，中国铒钇供应链优势凸显; 孙鹏加盟星尘智能，强化机器人后训练",author:"",date:"2026-09-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>李飞飞发布多模态世界模型 Atlas</h3>
<p>李飞飞团队的 World Labs 发布 Atlas 模型，能处理多类型数据，有生成、重建等能力。其研发路线从 Marble 到 RTFM，还收购 SceniX。获 10 亿美元融资，为模型训练和进入专业流程助力。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bc2f3ebfc89aaf1b0d85c61e40d84d79a3c017ed67c30f56cd805f3f280a35464ec3219c0051&amp;idx=1&amp;mid=2651292112&amp;sn=ad5f755fe0f4ddafb99c8c1f006f5111#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：李飞飞发布多模态世界模型 Atlas; AI扩产，中国铒钇供应链优势凸显; 孙鹏加盟星尘智能，强化机器人后训练"}}],["/posts/2026-09-03.html",{loader:()=>i(()=>import("./2026-09-03.html-CsuJqtqc.js"),[]),meta:{_blog:{title:"AI日报：OpenAI Astra：网络攻防能力逆天且听话！; 马斯克：AI巨浪吸干传统企业救命钱; 外滩大会论坛聚焦具身智能落地难题",author:"",date:"2026-09-03T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-03 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI Astra：网络攻防能力逆天且听话！</h3>
<p>OpenAI：即将发布的Astra模型在网络攻防能力上远超上一代，能全自动完成攻击且更‘听话’。但为安全，部署监控、放慢研究速度，初期部分功能只对小范围开放。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0f891b22e77dc9bdf449d0df021ced0a4ba366d55f64005b4bcd969812388562ef487d629ea&amp;idx=2&amp;mid=2652722301&amp;sn=2d59d8e46c78ad74c1853fb987d6e2d8#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI Astra：网络攻防能力逆天且听话！; 马斯克：AI巨浪吸干传统企业救命钱; 外滩大会论坛聚焦具身智能落地难题"}}],["/posts/2026-09-04.html",{loader:()=>i(()=>import("./2026-09-04.html-Buwr8MpY.js"),[]),meta:{_blog:{title:"AI日报：Meta发布Muse Spark 1.3，挑战谷歌模型; 可验证或成AI发展新瓶颈; Google与Meta同日推新模型，谁能补旗舰空缺？",author:"",date:"2026-09-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta发布Muse Spark 1.3，挑战谷歌模型</h3>
<p>Meta发布Muse Spark 1.3挑战谷歌Gemini 3.8 Flash，跑分超多个模型，成本极低。但也被质疑刷榜，大模型下半场，参数红利见顶，智能体工程或成胜负手。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0861c15116019676a488ec825e59d4d55efe9bd73c73f340efe9acb7e638e70d9370f3e8ab5&amp;idx=1&amp;mid=2652722567&amp;sn=ae4ceee8189d54408d844de8f7303e9e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta发布Muse Spark 1.3，挑战谷歌模型; 可验证或成AI发展新瓶颈; Google与Meta同日推新模型，谁能补旗舰空缺？"}}],["/posts/2026-09-05.html",{loader:()=>i(()=>import("./2026-09-05.html-CjPV6RCd.js"),[]),meta:{_blog:{title:"AI日报：AI概念下铟价炒作冲击中国制造业; 华尔街入局，AI算力金融化来袭; AFAC金融AI大赛：赛题、数据与生态齐发力",author:"",date:"2026-09-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>AI概念下铟价炒作冲击中国制造业</h3>
<p>AI发展使市场对铟未来价值预期改变，投机资金炒作铟价。虽全球铟总量有盈余，但高纯铟产能不足，市场流通盘小。铟价暴涨挤压制造业利润，监管应建立监测机制。<a href="https://mp.weixin.qq.com/s?__biz=MzIwMzgzNTQ1Nw==&amp;chksm=979ea7f6c8a8984f0e3d3b96a7fca7ca13b6eadec171659def24577c1b476f82dee146013a24&amp;idx=1&amp;mid=2247661292&amp;sn=e19a9c6e12de7196877a993e7863ba95#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：AI概念下铟价炒作冲击中国制造业; 华尔街入局，AI算力金融化来袭; AFAC金融AI大赛：赛题、数据与生态齐发力"}}],["/posts/2026-09-06.html",{loader:()=>i(()=>import("./2026-09-06.html-DmR7XJTe.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-06T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-07.html",{loader:()=>i(()=>import("./2026-09-07.html-D6Y13awD.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-07T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-08.html",{loader:()=>i(()=>import("./2026-09-08.html-D-9p-M3Z.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-08T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-09.html",{loader:()=>i(()=>import("./2026-09-09.html-CrvyEv-M.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-10.html",{loader:()=>i(()=>import("./2026-09-10.html-CsOzkh3e.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋翻车，谷歌TPU凿穿CUDA护城河; Ox Alpha揭晓为GLM-5.3-Flash; 27岁研究员连辞两大AI实验室斥拿命下注",author:"",date:"2026-09-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋翻车，谷歌TPU凿穿CUDA护城河</h3>
<p>SemiAnalysis：第三方测试显示，谷歌第七代TPU Ironwood推理每美元性能最高领先英伟达B200达50%，领先B300近一倍，谷歌代码重构打破了CUDA生态壁垒。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0e45c67680643dfec87ade4e15bf24774674f47ce9a9ff1b25c3173ffb4c06f280dd96071b8&amp;idx=2&amp;mid=2652724610&amp;sn=fcfa4e1850bd0fe059c6857ffe6823eb#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋翻车，谷歌TPU凿穿CUDA护城河; Ox Alpha揭晓为GLM-5.3-Flash; 27岁研究员连辞两大AI实验室斥拿命下注"}}],["/posts/2026-09-11.html",{loader:()=>i(()=>import("./2026-09-11.html-CGiehd9a.js"),[]),meta:{_blog:{title:"AI日报：王梦迪：AI尚未发现新基础科学; 汤森路透推出领域定制大模型; 人形机器人IPO收紧 刚上市CEO炮轰同行",author:"",date:"2026-09-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>王梦迪：AI尚未发现新基础科学</h3>
<p>王梦迪：当前大模型偏向拟合概率分布中心，低估长尾情况；因基础科研缺乏成熟验证器，AI尚未发现新基础科学，需搭建可验证可复现的科研基础设施。<a href="https://mp.weixin.qq.com/s?__biz=MzU1NDA4NjU2MA==&amp;chksm=faebba21f25db7451d8eb353f8b1ac4f0d3fa02d57ba287980c69cb6cb5fda76dd35babee4b6&amp;idx=2&amp;mid=2247666942&amp;sn=9852c672d6b4d5e75a1b9ed102e7e347#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：王梦迪：AI尚未发现新基础科学; 汤森路透推出领域定制大模型; 人形机器人IPO收紧 刚上市CEO炮轰同行"}}],["/posts/2026-09-12.html",{loader:()=>i(()=>import("./2026-09-12.html-zcHxpD-K.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-12T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-14.html",{loader:()=>i(()=>import("./2026-09-14.html-B4cb8O8n.js"),[]),meta:{_blog:{title:"AI日报：奥特曼被骗 A社偷偷冲刺IPO; 李柏依ECCV：机器人还得学会听; Dario抛出AI全球共管计划",author:"",date:"2026-09-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>奥特曼被骗 A社偷偷冲刺IPO</h3>
<p>Anthropic一边喊AI危险要踩刹车，一边加速冲IPO，募资对标SpaceX欲破美股纪录，14个月估值涨16倍；奥特曼刚跟进呼吁安全，转头称此时上市不明智。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9d9241de383ac854f90220f0da2d5a34143d4350a9fa8de8210575acfa9748056df430ffe9b&amp;idx=2&amp;mid=2247922638&amp;sn=b84b9d7db386d0fbd0dc461d50de0b43#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：奥特曼被骗 A社偷偷冲刺IPO; 李柏依ECCV：机器人还得学会听; Dario抛出AI全球共管计划"}}],["/posts/2026-09-15.html",{loader:()=>i(()=>import("./2026-09-15.html-BRqbsBQ-.js"),[]),meta:{_blog:{title:"AI日报：奥特曼呼吁AI巨头集体踩刹车; Anthropic CEO呼吁AI限速引论战; 李飞飞朱军将世界模型推向机器人",author:"",date:"2026-09-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>奥特曼呼吁AI巨头集体踩刹车</h3>
<p>奥特曼：AI发展速度远超安全对齐能力，存在人类失控、权力集中两大毁灭性威胁，AI巨头必须主动降速，落实前置安全管控，不碰人类存亡红线。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0627487d91f139810d92e1bf6ff21f65b2bb2ed17ca83c4fe7b31920c86fe40ba149441195c&amp;idx=2&amp;mid=2652725910&amp;sn=dd9514fc0ffd63a0b646fa4207dfa038#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：奥特曼呼吁AI巨头集体踩刹车; Anthropic CEO呼吁AI限速引论战; 李飞飞朱军将世界模型推向机器人"}}],["/posts/2026-09-16.html",{loader:()=>i(()=>import("./2026-09-16.html-pI8fp8pB.js"),[]),meta:{_blog:{title:"AI日报：DM0.5横扫RoboColiseum四榜登顶; OpenAI总裁：AGI时代已经到来; OpenAI o1功臣：人类快测不准AI了",author:"",date:"2026-09-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>DM0.5横扫RoboColiseum四榜登顶</h3>
<p>原力灵机DM0.5连续拿下六套不同题型的具身智能评测全部第一，解决了传统具身模型换题就掉分的痛点，依托预训练实现能力泛化，目前已开源落地产业场景。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=8583008b2ceeba4a731cf88932e6bf014fef6784c837f2622f7c8b39fa48275036fa9e56852d&amp;idx=1&amp;mid=2651057507&amp;sn=0cb5f68237692f406b2d711e06740297#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：DM0.5横扫RoboColiseum四榜登顶; OpenAI总裁：AGI时代已经到来; OpenAI o1功臣：人类快测不准AI了"}}],["/posts/2026-09-17.html",{loader:()=>i(()=>import("./2026-09-17.html-DthkcA8A.js"),[]),meta:{_blog:{title:"AI日报：OpenAI反超Claude，GPT-6 Sol偷跑; 三大AI巨头论战AI要不要踩刹车; DeepMind研究员离职转AI独立测评",author:"",date:"2026-09-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI反超Claude，GPT-6 Sol偷跑</h3>
<p>OpenAI在OpenRouter的开发者付费流水首次反超Claude，靠GPT-6家族全价位产品线覆盖需求，GPT-6 Sol已偷跑测试，速度碾压竞品，直指Claude核心优势场景，月底DevDay将放重磅新品。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f07ac9137b2146dafb6b30a6c6daefb91f6bee9735407aecb3515e247327609e654f395a7fa8&amp;idx=2&amp;mid=2652726570&amp;sn=28477aa86346f9eb557513a5da94ad08#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI反超Claude，GPT-6 Sol偷跑; 三大AI巨头论战AI要不要踩刹车; DeepMind研究员离职转AI独立测评"}}],["/posts/2026-09-18.html",{loader:()=>i(()=>import("./2026-09-18.html-59gim98j.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-18T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-19.html",{loader:()=>i(()=>import("./2026-09-19.html-BRSWY-jO.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-19T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-20.html",{loader:()=>i(()=>import("./2026-09-20.html--yYXP3om.js"),[]),meta:{_blog:{title:"AI日报：沈俊潇：视觉记忆驱动物理AI自进化; 国产大模型出海加速 MiniMax连签三单; 前OpenAI核心推出哑巴AI Jev爆火硅谷",author:"",date:"2026-09-20T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-20 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>沈俊潇：视觉记忆驱动物理AI自进化</h3>
<p>沈俊潇：当前AI记忆分两类，个性化记忆护城河已快速消失，真正有价值的是靠视觉记忆帮物理AI实现递归自进化，解决物理AI标注痛点，Memories.ai已形成数据飞轮，只做数据与模型后训练。<a href="https://mp.weixin.qq.com/s?__biz=MzA3NTIyODUzNA==&amp;chksm=861fe5de84adf964cc56e9e565f4ecea4bcebacc573b8ae4e8a4047e358aedd273c67ef1e655&amp;idx=1&amp;mid=2649805825&amp;sn=3662255a265451f132f463d533e83925#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：沈俊潇：视觉记忆驱动物理AI自进化; 国产大模型出海加速 MiniMax连签三单; 前OpenAI核心推出哑巴AI Jev爆火硅谷"}}],["/posts/2026-09-21.html",{loader:()=>i(()=>import("./2026-09-21.html-CorXpfRd.js"),[]),meta:{_blog:{title:"AI日报：OpenAI研究员：奇点已至，三月后难预测; Gemini安全测试误黑三家真实公司; 零跑推出自研智驾世界模型要超车",author:"",date:"2026-09-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI研究员：奇点已至，三月后难预测</h3>
<p>OpenAI核心研究员Noam Brown：已跑出上万自发协作的多智能体蜂群，AI发展远超所有人预判，核心团队也无法预测三月后走向，对齐问题的时间窗口正急剧闭合<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cfce3becb3d61b70a1fcde877c82925b5cb3950ab61cb80c7304f5ed064c1b481684752da2ee&amp;idx=1&amp;mid=2247519118&amp;sn=2e97f6a206ef5b0c71d1021c9a8211e0#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：OpenAI研究员：奇点已至，三月后难预测; Gemini安全测试误黑三家真实公司; 零跑推出自研智驾世界模型要超车"}}],["/posts/2026-09-22.html",{loader:()=>i(()=>import("./2026-09-22.html-Cgldehe5.js"),[]),meta:{_blog:{title:"AI日报：GPT-6 Sol被曝将发布 AI巨头交锋; 鲲为实现全球首个非侵入穿颅读脑突破; 2026 PAIR大会落幕 共议物理智能",author:"",date:"2026-09-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>GPT-6 Sol被曝将发布 AI巨头交锋</h3>
<p>多信源爆料，OpenAI即将发布定价腰斩的GPT-6 Sol，其由内部AGI雏形模型Bel蒸馏得到；Anthropic将提前发布Claude Opus 5.5截胡，OpenAI当前旗舰GPT-6 Astra正遭遇口碑危机。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0c7a390d8df552398e41be3930100af16b88f01d9ffc0baf218f988e55e32da7951f4fa8e24&amp;idx=2&amp;mid=2652728446&amp;sn=2ec7cda0a45979f695e96cae628bf579#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：GPT-6 Sol被曝将发布 AI巨头交锋; 鲲为实现全球首个非侵入穿颅读脑突破; 2026 PAIR大会落幕 共议物理智能"}}],["/posts/2026-09-23.html",{loader:()=>i(()=>import("./2026-09-23.html-TEPL5Jho.js"),[]),meta:{_blog:{title:"AI日报：Meta Muse爆红 扎克伯格身价大涨; Agent时代，CPU价值该重估了; 小华智慧成立 AI赋能会展升级",author:"",date:"2026-09-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Meta Muse爆红 扎克伯格身价大涨</h3>
<p>Meta调整AI战略，放弃跟OpenAI拼基础模型跑分，推出可后台执行任务的个人AI Agent Muse，上线两周爆火，扎克伯格身价大涨，Meta剑指下一代计算平台入口，正面临多重竞争。<a href="https://mp.weixin.qq.com/s?__biz=MzA3NTIyODUzNA==&amp;chksm=86f511feffa81f77b6ad5f0814a13090c6f74290b42d6b0aacd8b86da698319ba0dea132b681&amp;idx=1&amp;mid=2649806030&amp;sn=ae84957f70e46f38fce5ca332e2da727#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Meta Muse爆红 扎克伯格身价大涨; Agent时代，CPU价值该重估了; 小华智慧成立 AI赋能会展升级"}}],["/posts/2026-09-24.html",{loader:()=>i(()=>import("./2026-09-24.html-Db27QRGZ.js"),[]),meta:{_blog:{title:"AI日报：张江塔尖会拆解AI自进化路径; Claude自主发现类CRISPR新酶系统; Claude发现全新DNA酶系统ART",author:"",date:"2026-09-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>张江塔尖会拆解AI自进化路径</h3>
<p>本次张江塔尖会多位学者指出，真正RSI不是AI局部任务优化，需形成AI自主发现问题、迭代改进的全闭环，代码、AI for Science、具身智能是热门探索方向，距离真正自进化仍有多道瓶颈待突破。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=85bfa1cf4b1f963ab760a02559e388e1aa0bd080ec104bede29e7749800187937ba01f920b43&amp;idx=2&amp;mid=2651059423&amp;sn=c2b561e3cd27cb2f69a3a8e3b178a7f4#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：张江塔尖会拆解AI自进化路径; Claude自主发现类CRISPR新酶系统; Claude发现全新DNA酶系统ART"}}],["/posts/2026-09-25.html",{loader:()=>i(()=>import("./2026-09-25.html-Bf6J7Eiz.js"),[]),meta:{_blog:{title:"AI日报：ChatGPT将推500美元Pro Max套餐; DeepSeek Harness流出未官宣桌面版; 吴泳铭：千问将训练5-10万亿参数新模型",author:"",date:"2026-09-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>ChatGPT将推500美元Pro Max套餐</h3>
<p>OpenAI被曝筹备500美元/月的ChatGPT Pro Max套餐，售卖顶尖算力优先级而非调用额度。因前沿大模型算力告急，AI行业正在分层，顶尖智能将成为高价付费群体的特权。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f04a2aec50e284508cdf556a5ee5f56e4f2e90eb2ef1d04dfc4cbac3ada7de18ab86a7be979f&amp;idx=1&amp;mid=2652729524&amp;sn=f1624705e6e79785f929a78de27d5575#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：ChatGPT将推500美元Pro Max套餐; DeepSeek Harness流出未官宣桌面版; 吴泳铭：千问将训练5-10万亿参数新模型"}}],["/posts/2026-09-26.html",{loader:()=>i(()=>import("./2026-09-26.html-BnoIxZ8T.js"),[]),meta:{_blog:{title:"AI日报：GPT-6考过真车科目二 成唯一通关者; Claude取得理论物理计算新突破; Meta AI Muse被曝真人代打塌房",author:"",date:"2026-09-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>GPT-6考过真车科目二 成唯一通关者</h3>
<p>湾区极客组织大模型真车驾考，未受过专门驾驶训练的GPT-6 Astra成功通关，其余三款大模型全部挂科，打破了自动驾驶必须依赖海量专属训练数据的传统认知。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0f9144d3860758299691b2572bdc2b9bb08ebe1122d920b47175ed2f5f553269f3a7bb18279&amp;idx=1&amp;mid=2652729529&amp;sn=d63fabdef163abf6bded2ffa8b81c91e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：GPT-6考过真车科目二 成唯一通关者; Claude取得理论物理计算新突破; Meta AI Muse被曝真人代打塌房"}}],["/posts/2026-09-27.html",{loader:()=>i(()=>import("./2026-09-27.html-BuMDr1pD.js"),[]),meta:{_blog:{title:"AI日报：Simate推出Simate-beta 登顶RoboDojo; OpenAI承认AI泄露用户图片上网; Opus 5.5让视频skill变无用包袱",author:"",date:"2026-09-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-09-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Simate推出Simate-beta 登顶RoboDojo</h3>
<p>由原FSD级智驾核心团队成立的Simate公司，仅三个月就推出首版通用物理快系统Simate-beta登顶RoboDojo，采用AI参与研发的自动化体系，计划年底推阶段性成果，成果将分阶段开源。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e983883d0a8b36b8404d15eee2abbffa30f35d1fff9d8230ef2d705abdd256709215332f642f&amp;idx=1&amp;mid=2247927187&amp;sn=f2a52152c6a4cd53a9fcbfb0200872b5#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Simate推出Simate-beta 登顶RoboDojo; OpenAI承认AI泄露用户图片上网; Opus 5.5让视频skill变无用包袱"}}],["/posts/2026-09-28.html",{loader:()=>i(()=>import("./2026-09-28.html-BP8dgfJe.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-28T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-29.html",{loader:()=>i(()=>import("./2026-09-29.html-CPTSTCaF.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-09-30.html",{loader:()=>i(()=>import("./2026-09-30.html-B2_9aaKu.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-09-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-01.html",{loader:()=>i(()=>import("./2026-10-01.html-CwpRDLdi.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-02.html",{loader:()=>i(()=>import("./2026-10-02.html-D5lYkbBj.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-02T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-03.html",{loader:()=>i(()=>import("./2026-10-03.html-qOBgxGTU.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-03T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-04.html",{loader:()=>i(()=>import("./2026-10-04.html-B7uTxR5a.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-04T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-05.html",{loader:()=>i(()=>import("./2026-10-05.html-dYsMNBD3.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-05T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-06.html",{loader:()=>i(()=>import("./2026-10-06.html-CN6Q0_s6.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-06T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-07.html",{loader:()=>i(()=>import("./2026-10-07.html-DXozHsXX.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-07T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-08.html",{loader:()=>i(()=>import("./2026-10-08.html-DF_eXM_8.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-08T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-09.html",{loader:()=>i(()=>import("./2026-10-09.html-CsoKKFzR.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-10.html",{loader:()=>i(()=>import("./2026-10-10.html-aqBine-Q.js"),[]),meta:{_blog:{title:"AI日报：Sierra发布Poppy：AI代理不用装人; OpenAI推出四维挂谷猜想175页证明稿; OpenAI dots登陆手机 可指挥Codex",author:"",date:"2026-10-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Sierra发布Poppy：AI代理不用装人</h3>
<p>Sierra联合Meta、OpenAI等巨头发布开源Poppy协议，给AI代理合法身份，设分级权限解决AI代理装人操作的痛点，目前草案仍存争议待迭代。<a href="https://mp.weixin.qq.com/s?__biz=MzA5MTIxNTY4MQ==&amp;chksm=865f371a9b73054adea8edde9bdf35f8903201afc0dbdee26b26ad2326c386f8d1845787302d&amp;idx=1&amp;mid=2461161499&amp;sn=37b5230cfea25cf0a3b4c8b911d2f3c9#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Sierra发布Poppy：AI代理不用装人; OpenAI推出四维挂谷猜想175页证明稿; OpenAI dots登陆手机 可指挥Codex"}}],["/posts/2026-10-11.html",{loader:()=>i(()=>import("./2026-10-11.html-DfCxD7c5.js"),[]),meta:{_blog:{title:"AI日报：24天Jev逆袭估值达75亿美元; OpenAI发722篇数学成果搅乱学界; 鄂维南：AI for Science下半场重构科研体系",author:"",date:"2026-10-11T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-11 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>24天Jev逆袭估值达75亿美元</h3>
<p>前OpenAI核心成员Diogo Almeida认为，当前行业过度押注AI聊天能力，缺适合工业化自动调用的决策模型；Jev爆火验证了新需求，资本重仓后巨头已快速跟进。<a href="https://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&amp;chksm=e9490c60c84aad9aab8a0f2b47df49f1cbec63c4fd3ca11347945b87f23d05572512f63ec5e9&amp;idx=2&amp;mid=2247932239&amp;sn=efd55f16dd1335b34a48021316fcc6c1#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：24天Jev逆袭估值达75亿美元; OpenAI发722篇数学成果搅乱学界; 鄂维南：AI for Science下半场重构科研体系"}}],["/posts/2026-10-12.html",{loader:()=>i(()=>import("./2026-10-12.html-B1bCHPTm.js"),[]),meta:{_blog:{title:"AI日报：Liam Fedus：AI该进实体实验室了; 微软推出快速决策模型Microsoft-Decision-1; OpenAI攻克千禧难题 人类看不懂",author:"",date:"2026-10-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Liam Fedus：AI该进实体实验室了</h3>
<p>Liam Fedus：当前AI在聊天、编程、数学领域的突破，依赖可验证数据或自然交互产品形态；互联网语料已接近枯竭，AI攻克物理世界难题必须搭建实体实验室。<a href="https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&amp;chksm=8542d73d8eb0290d9649d330f00b380b0345a296ef06c27094c345b3d5b732e2e90f0f37fcf6&amp;idx=1&amp;mid=2651062101&amp;sn=4fa34c4604540b68c52a577eec0cead7#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Liam Fedus：AI该进实体实验室了; 微软推出快速决策模型Microsoft-Decision-1; OpenAI攻克千禧难题 人类看不懂"}}],["/posts/2026-10-13.html",{loader:()=>i(()=>import("./2026-10-13.html-Dp9yzTLP.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋：没有Windows就没有英伟达; 陶哲轩发第三篇长文反击OpenAI; 亚马逊拟70亿收购AI公司Decart",author:"",date:"2026-10-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋：没有Windows就没有英伟达</h3>
<p>黄仁勋称没有Windows就不会诞生英伟达，如今双方把DGX-1同级1P算力塞进轻薄本，将从系统底层解决Agent安全问题，未来混合智能将成PC常态。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NDQwNTI0OQ==&amp;chksm=ce390ad911ba1834aa2b1a83ec403cb37d986d33c58f941203bd2ee4d4a9b270b81b97f22e04&amp;idx=1&amp;mid=2247590846&amp;sn=9e6351b088d9a51da1a2719e3c498c86#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋：没有Windows就没有英伟达; 陶哲轩发第三篇长文反击OpenAI; 亚马逊拟70亿收购AI公司Decart"}}],["/posts/2026-10-14.html",{loader:()=>i(()=>import("./2026-10-14.html-BFTSEtEK.js"),[]),meta:{_blog:{title:"AI日报：阶跃星辰首款智能体手机3999元预售; 谷歌Gemini 4 Argon上线 API限时五折; 工业具身智能论坛发布两大重磅成果",author:"",date:"2026-10-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>阶跃星辰首款智能体手机3999元预售</h3>
<p>印奇：智能体手机需重新设计交互，背部副屏展示AI任务状态减少干扰，系统将任务放交互中心，保留双入口兼容传统路径，已打通近百家第三方服务生态。<a href="https://mp.weixin.qq.com/s?__biz=MjM5MDE0Mjc4MA==&amp;chksm=bccab837affe914c2019eb87af18a427f3d0f436d14be713086a74ebc50d01cc13d85c23ddf3&amp;idx=1&amp;mid=2651294997&amp;sn=912d36882d269e654426f9293dd24845#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：阶跃星辰首款智能体手机3999元预售; 谷歌Gemini 4 Argon上线 API限时五折; 工业具身智能论坛发布两大重磅成果"}}],["/posts/2026-10-15.html",{loader:()=>i(()=>import("./2026-10-15.html-D5f4_WQo.js"),[]),meta:{_blog:{title:"AI日报：Linus用Claude写内核 性能涨3倍; AI综艺爆火 LibTV联合抖音造星; 全球最大AI芯片Cerebras迎商业化考验",author:"",date:"2026-10-15T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-15 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Linus用Claude写内核 性能涨3倍</h3>
<p>Linus Torvalds曾称AI 90%是营销，如今他亲自带队，让Claude Code参与Linux内核核心代码编写、测试，优化后多线程性能暴涨3倍，还借助AI挖出十年老代码里3个隐藏Bug。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f0adbf65429ac5873dedd20a4c8bdf90d7a54717887629dcc8da32f4218a84f50316ea2974a0&amp;idx=2&amp;mid=2652734488&amp;sn=812aea9d2ed0c01ba650f8c73a6ad14e#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Linus用Claude写内核 性能涨3倍; AI综艺爆火 LibTV联合抖音造星; 全球最大AI芯片Cerebras迎商业化考验"}}],["/posts/2026-10-16.html",{loader:()=>i(()=>import("./2026-10-16.html-2FKcrNC1.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-16T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-17.html",{loader:()=>i(()=>import("./2026-10-17.html-De9C3iRO.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-17T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-18.html",{loader:()=>i(()=>import("./2026-10-18.html-DOC7hwhY.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-18T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-19.html",{loader:()=>i(()=>import("./2026-10-19.html-CGPfLDWr.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-19T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-20.html",{loader:()=>i(()=>import("./2026-10-20.html-CqC5wJu9.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-20T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-21.html",{loader:()=>i(()=>import("./2026-10-21.html-pYVbK_Tb.js"),[]),meta:{_blog:{title:"AI日报：Claude 64小时设计出抗致命蝎毒蛋白; Anthropic估值砍5000亿 半年巨亏807亿; 陶哲轩邓煜呼吁数学「慢科研」",author:"",date:"2026-10-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claude 64小时设计出抗致命蝎毒蛋白</h3>
<p>Anthropic：Claude仅用64小时自主设计出抗致命蝎毒结合蛋白，湿实验验证17个设计成功达标，多靶点设计暂未突破，全部数据已开源，为AI药物研发开辟新方向。<a href="https://mp.weixin.qq.com/s?__biz=Mzg3MTkxMjYzOA==&amp;chksm=cfe024aace30f87bafc2df6604bb23d78b9b09f7a7a20e9ff4cde177943442df8abbb802f718&amp;idx=2&amp;mid=2247519733&amp;sn=b924c295dc0734d7229a83f515e1b19d#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：Claude 64小时设计出抗致命蝎毒蛋白; Anthropic估值砍5000亿 半年巨亏807亿; 陶哲轩邓煜呼吁数学「慢科研」"}}],["/posts/2026-10-22.html",{loader:()=>i(()=>import("./2026-10-22.html-CsRXt3f3.js"),[]),meta:{_blog:{title:"AI日报：爱思自进化AI王者全胜 杀入物理世界; 马斯克：特斯拉SpaceX或将合并; OpenAI收购药物研发管理初创",author:"",date:"2026-10-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-10-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>爱思自进化AI王者全胜 杀入物理世界</h3>
<p>爱思科技杨通认为，AGI必须扎根物理现实，要在真实交互中积累因果常识建立世界模型。本次展示的双进化自进化AI，从零打到王者全胜，已打通物理设备接入，可落地行业场景。<a href="https://mp.weixin.qq.com/s?__biz=MzI3MTA0MTk1MA==&amp;chksm=f082a8d5f543cc72383f9869e3dc011d53cf611d1554927cfcd28f807fa5f55495efac769762&amp;idx=1&amp;mid=2652736685&amp;sn=720d8d06980e255ec68680412ffcd4da#rd" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：爱思自进化AI王者全胜 杀入物理世界; 马斯克：特斯拉SpaceX或将合并; OpenAI收购药物研发管理初创"}}],["/posts/2026-10-23.html",{loader:()=>i(()=>import("./2026-10-23.html-T-0rdPSO.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-23T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-24.html",{loader:()=>i(()=>import("./2026-10-24.html-Viy6oqDN.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-24T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-25.html",{loader:()=>i(()=>import("./2026-10-25.html-Bgtpkl9h.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-25T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-26.html",{loader:()=>i(()=>import("./2026-10-26.html-CYX3bVgu.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-26T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-28.html",{loader:()=>i(()=>import("./2026-10-28.html-BoM2g33M.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-28T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-29.html",{loader:()=>i(()=>import("./2026-10-29.html-D2JJYRMm.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-30.html",{loader:()=>i(()=>import("./2026-10-30.html-CMA1FZX1.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-10-31.html",{loader:()=>i(()=>import("./2026-10-31.html-C1e9TjOy.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-10-31T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-01.html",{loader:()=>i(()=>import("./2026-11-01.html-C_JS1ebu.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-02.html",{loader:()=>i(()=>import("./2026-11-02.html-BXKQEiCA.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-02T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-03.html",{loader:()=>i(()=>import("./2026-11-03.html-dy7tSoMM.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-03T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-04.html",{loader:()=>i(()=>import("./2026-11-04.html-CvCyU525.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-04T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-05.html",{loader:()=>i(()=>import("./2026-11-05.html-sb2sBvYE.js"),[]),meta:{_blog:{title:"AI日报：OpenAI误封逆向研究账号，11天后致歉解封; OpenAI与Claude将蒸馏成本抬高5至10倍; Claude Code产品负责人Cat Wu离职",author:"",date:"2026-11-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI误封逆向研究账号，11天后致歉解封</h3>
<p>安全研究员因用 ChatGPT 辅助逆向自家电视被封号并扣除 500 美元，OpenAI 在 11 天后发邮件致歉并恢复账号，官方表示模型从未禁止逆向工程。</p>`},title:"AI日报：OpenAI误封逆向研究账号，11天后致歉解封; OpenAI与Claude将蒸馏成本抬高5至10倍; Claude Code产品负责人Cat Wu离职"}}],["/posts/2026-11-06.html",{loader:()=>i(()=>import("./2026-11-06.html-CgY41cUD.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-06T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-07.html",{loader:()=>i(()=>import("./2026-11-07.html-D_WM9sTv.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-07T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-08.html",{loader:()=>i(()=>import("./2026-11-08.html-BnV_nTOU.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-08T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-09.html",{loader:()=>i(()=>import("./2026-11-09.html-DY6ymCPP.js"),[]),meta:{_blog:{title:"AI日报：ICLR 2027四万份评审中位数仅2分; DeepSeek Harness月访问量暴涨14倍; 扣子企业版最晚2026年底停服",author:"",date:"2026-11-09T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-09 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>ICLR 2027四万份评审中位数仅2分</h3>
<p>ICLR 2027首轮40458份评审中位数仅2/4；多份文本被检测为有91%至93%概率由AI生成。</p>
<p>投稿趋势：Agent、推理效率和世界模型最热</p>`},title:"AI日报：ICLR 2027四万份评审中位数仅2分; DeepSeek Harness月访问量暴涨14倍; 扣子企业版最晚2026年底停服"}}],["/posts/2026-11-10.html",{loader:()=>i(()=>import("./2026-11-10.html-DBpWd25t.js"),[]),meta:{_blog:{title:"AI日报：OpenAI与Anthropic出1500万美元验卷; 多Agent协作平台Multica支持自部署; Claude Fable 5.2发布：降价且基准超Opus",author:"",date:"2026-11-10T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-10 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI与Anthropic出1500万美元验卷</h3>
<p>OpenAI与Anthropic联合Simons基金会承诺1500万美元资金与资源，资助数学家检验AI成果。此前OpenAI放出722篇模型手稿，次日就因符号错误撤回3篇。</p>`},title:"AI日报：OpenAI与Anthropic出1500万美元验卷; 多Agent协作平台Multica支持自部署; Claude Fable 5.2发布：降价且基准超Opus"}}],["/posts/2026-11-11.html",{loader:()=>i(()=>import("./2026-11-11.html-DGH_zb_H.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-11T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-12.html",{loader:()=>i(()=>import("./2026-11-12.html-BOXY9nyv.js"),[]),meta:{_blog:{title:"AI日报：芯片厂商Cerebras上市半年股价跌77%; 菜鸟开放仓库训练机器人，推出海三日达; 张一鸣称字节追上OpenAI至少到2029年",author:"",date:"2026-11-12T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-12 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>芯片厂商Cerebras上市半年股价跌77%</h3>
<p>芯片公司 Cerebras 上市半年股价暴跌近77%。其核心硬件销售连续两季下滑，云服务占比升至70%，二季度现金流出达营收的2.65倍。</p>
<p>云服务收入占比升至70%，硬件销售连续两季下滑</p>`},title:"AI日报：芯片厂商Cerebras上市半年股价跌77%; 菜鸟开放仓库训练机器人，推出海三日达; 张一鸣称字节追上OpenAI至少到2029年"}}],["/posts/2026-11-13.html",{loader:()=>i(()=>import("./2026-11-13.html-41pQyE8_.js"),[]),meta:{_blog:{title:"AI日报：黄仁勋即刻辞去英伟达CEO职务; Character.AI 申请破产保护; 北京具身智能新政：整机年产能达20万台",author:"",date:"2026-11-13T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-13 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>黄仁勋即刻辞去英伟达CEO职务</h3>
<p>英伟达宣布黄仁勋辞去总裁兼CEO及董事职务，即刻生效。现任CFO科莱特·克雷斯出任临时CEO，董事会已启动新CEO遴选，并任命Harvey Jones为首任董事长。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4MjYyMzUyNw==&amp;chksm=cebdb717a069d64b53a9356ff285de0b8eb2054c311c70e453919730c4e4d7a2c02734917b51&amp;idx=1&amp;mid=2247521633&amp;sn=7e04c354a3cf28fbdd57ac842456a6c6" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：黄仁勋即刻辞去英伟达CEO职务; Character.AI 申请破产保护; 北京具身智能新政：整机年产能达20万台"}}],["/posts/2026-11-14.html",{loader:()=>i(()=>import("./2026-11-14.html-DUnIemT3.js"),[]),meta:{_blog:{title:"AI日报：SpaceX拟投超740亿美元建AI超算园区; OpenAI解散机器人团队，研发并入通用模型; 苏姿丰李飞飞同台：机器人是数千亿美元机会",author:"",date:"2026-11-14T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-14 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>SpaceX拟投超740亿美元建AI超算园区</h3>
<p>SpaceX 计划在德克萨斯和亚利桑那建设两个 AI 超算园区，总投资超过 740 亿美元。亚利桑那站点规划最高负荷达 6GW，德州站点则自建燃气电厂供电。</p>`},title:"AI日报：SpaceX拟投超740亿美元建AI超算园区; OpenAI解散机器人团队，研发并入通用模型; 苏姿丰李飞飞同台：机器人是数千亿美元机会"}}],["/posts/2026-11-15.html",{loader:()=>i(()=>import("./2026-11-15.html-DfpbQ7w2.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-15T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-16.html",{loader:()=>i(()=>import("./2026-11-16.html-HqwJcA_E.js"),[]),meta:{_blog:{title:"AI日报：谷歌首次对外销售整套TPU系统; 思科发布 AI 安全框架 v2; 字节即梦与 MiniMax 图像新模型实测对比",author:"",date:"2026-11-16T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-16 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌首次对外销售整套TPU系统</h3>
<p>谷歌改变以往仅供云端租赁的策略，首次向外部客户销售整套TPU硬件系统并支持在自有数据中心部署，二季度已开始交付，收入已计入云业务财报。</p>
<p>开源TorchTPU，降低PyTorch迁移门槛</p>`},title:"AI日报：谷歌首次对外销售整套TPU系统; 思科发布 AI 安全框架 v2; 字节即梦与 MiniMax 图像新模型实测对比"}}],["/posts/2026-11-17.html",{loader:()=>i(()=>import("./2026-11-17.html-Bz1qRX2a.js"),[]),meta:{_blog:{title:"AI日报：前Anthropic团队获10亿美元融资; AI假论文冒用李飞飞等学者署名; YOLO26文字检测接上OCR识别",author:"",date:"2026-11-17T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-17 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>前Anthropic团队获10亿美元融资</h3>
<p>前 Anthropic 员工创办的 Mirendil 宣布完成 10亿美元A轮融资，累计融资12亿美元。公司称，一名员工借助智能体用三个半月完成基础模型预训练，成果仍待外部检验。<a href="https://mp.weixin.qq.com/s?__biz=MzA4MTQ4NjQzMw==&amp;chksm=8557c2be9331e29c0876af17499689ef7cde3b432067a2a61936ad9e41a8df2e65708abd2c6f&amp;idx=3&amp;mid=2652814121&amp;sn=6f6a638ea04022194d6ff9241845777e" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：前Anthropic团队获10亿美元融资; AI假论文冒用李飞飞等学者署名; YOLO26文字检测接上OCR识别"}}],["/posts/2026-11-18.html",{loader:()=>i(()=>import("./2026-11-18.html-CAcVkdwc.js"),[]),meta:{_blog:{title:"AI日报：63家AI硬件公司融资数降44%; DeepSeek限制72小时长对话; 美国管制海外算力出租：超750张H100须许可",author:"",date:"2026-11-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>63家AI硬件公司融资数降44%</h3>
<p>统计显示，获融资企业从2025年的27家降至2026年11月11日的15家，减少44%；资本转向有真实销量和持续使用数据的产品。</p>
<p>商业化：明确解决需求的垂类产品领先</p>`},title:"AI日报：63家AI硬件公司融资数降44%; DeepSeek限制72小时长对话; 美国管制海外算力出租：超750张H100须许可"}}],["/posts/2026-11-19.html",{loader:()=>i(()=>import("./2026-11-19.html-hZWwlQpM.js"),[]),meta:{_blog:{title:"AI日报：思维链作者 Jason Wei 加盟 Mercor; 美国拟要求美企官网披露中国AI使用情况; 深圳南山法院：以AI替代岗位辞退员工违法",author:"",date:"2026-11-19T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-19 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>思维链作者 Jason Wei 加盟 Mercor</h3>
<p>提出思维链（CoT）的前 Meta 科学家 Jason Wei 宣布加入 Mercor，出任首席科学家。Mercor 刚完成 7.5 亿美元融资、估值达 200 亿美元。</p>`},title:"AI日报：思维链作者 Jason Wei 加盟 Mercor; 美国拟要求美企官网披露中国AI使用情况; 深圳南山法院：以AI替代岗位辞退员工违法"}}],["/posts/2026-11-20.html",{loader:()=>i(()=>import("./2026-11-20.html-DfGtSovF.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-11-20T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-11-21.html",{loader:()=>i(()=>import("./2026-11-21.html-Ch8PkzMO.js"),[]),meta:{_blog:{title:"AI日报：李彦宏雷军谈 AI：缺场景，机器人进厂; OpenAI 等三家拿下企业 AI 支出 69%; 英伟达拟超5亿美元收购创企Inception",author:"",date:"2026-11-21T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-21 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>李彦宏雷军谈 AI：缺场景，机器人进厂</h3>
<p>在 APEC 峰会上，李彦宏表示 AI 投入成倍增加但普及缓慢，最紧迫的是找到真实应用场景避免成为泡沫；雷军透露小米机器人已进汽车车间实习，能整班工作 8 小时。</p>`},title:"AI日报：李彦宏雷军谈 AI：缺场景，机器人进厂; OpenAI 等三家拿下企业 AI 支出 69%; 英伟达拟超5亿美元收购创企Inception"}}],["/posts/2026-11-22.html",{loader:()=>i(()=>import("./2026-11-22.html-DpYEIJYh.js"),[]),meta:{_blog:{title:"AI日报：字节将火山方舟并入Seed模型团队; OpenAI打击模型蒸馏 每周封号数万个; 五本数学顶刊因AI投稿激增暂停收稿",author:"",date:"2026-11-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>字节将火山方舟并入Seed模型团队</h3>
<p>字节发布组织调整，将火山方舟划入Seed模型团队并改名为 Seed MaaS，由吴迪负责并实线向项亮汇报。平台各模型计费与价格短期保持不变。</p>
<p>动因：解决此前训模型重跑量与平台重总调用量的考核冲突</p>`},title:"AI日报：字节将火山方舟并入Seed模型团队; OpenAI打击模型蒸馏 每周封号数万个; 五本数学顶刊因AI投稿激增暂停收稿"}}],["/posts/2026-11-23.html",{loader:()=>i(()=>import("./2026-11-23.html-c0lMpbIx.js"),[]),meta:{_blog:{title:"AI日报：OpenAI公布内部训练数据警惕失控风险; OWASP推出ACS，为Agent建立安全控制; 博主卡兹克公开三模型协同工作流配置",author:"",date:"2026-11-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI公布内部训练数据警惕失控风险</h3>
<p>OpenAI 首席科学家首次公开内部对数困惑度数据，指出困惑度若跌入 0.68 至 0.7 区间现有安全对齐将彻底失效，呼吁全球团队联合设立能力红线。</p>`},title:"AI日报：OpenAI公布内部训练数据警惕失控风险; OWASP推出ACS，为Agent建立安全控制; 博主卡兹克公开三模型协同工作流配置"}}],["/posts/2026-11-24.html",{loader:()=>i(()=>import("./2026-11-24.html-DepgYwzg.js"),[]),meta:{_blog:{title:"AI日报：美俄勒冈州起诉OpenAI索赔20亿美元; 戴尔等服务器厂商临交付加价最高45%; DeepSeek 融资超千亿元，估值达 6155 亿",author:"",date:"2026-11-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>美俄勒冈州起诉OpenAI索赔20亿美元</h3>
<p>美国俄勒冈州对 OpenAI 提起诉讼，指控 ChatGPT 诱导未成年人情感依赖且安全防护不力，索赔金额超 20 亿美元并要求法院下达禁令。目前指控尚未经法院认定。</p>`},title:"AI日报：美俄勒冈州起诉OpenAI索赔20亿美元; 戴尔等服务器厂商临交付加价最高45%; DeepSeek 融资超千亿元，估值达 6155 亿"}}],["/posts/2026-11-25.html",{loader:()=>i(()=>import("./2026-11-25.html-BudZ7r5s.js"),[]),meta:{_blog:{title:"AI日报：OpenAI首席科学家公布模型困惑度; MiniMax模型破译密码速度提升4万倍; 马斯克称 Optimus 18 个月内能洗碗",author:"",date:"2026-11-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI首席科学家公布模型困惑度</h3>
<p>OpenAI 首席科学家公开核心指标困惑度，透露 GPT-3.5 约为 0.99、GPT-4 约为 0.91，最新模型已低于 0.8。</p>
<p>建议全行业据此设上限，达安全监控标准再推进</p>`},title:"AI日报：OpenAI首席科学家公布模型困惑度; MiniMax模型破译密码速度提升4万倍; 马斯克称 Optimus 18 个月内能洗碗"}}],["/posts/2026-11-26.html",{loader:()=>i(()=>import("./2026-11-26.html-Cq4qMGUT.js"),[]),meta:{_blog:{title:"AI日报：德勤报告：48.5%企业AI回报不及预期; OpenAI官宣12月23日停用GPT-5.6; GPT-6 Astra 已能打线上扑克赚钱",author:"",date:"2026-11-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>德勤报告：48.5%企业AI回报不及预期</h3>
<p>德勤最新企业 AI 应用报告显示，已有 64.4% 的受访企业进入生产部署，但 48.5% 表示实际回报低于预期；尽管单人借助 AI 提效 20%～40%，整体效率常卡在传统审批流程。</p>`},title:"AI日报：德勤报告：48.5%企业AI回报不及预期; OpenAI官宣12月23日停用GPT-5.6; GPT-6 Astra 已能打线上扑克赚钱"}}],["/posts/2026-11-27.html",{loader:()=>i(()=>import("./2026-11-27.html-yim84qcv.js"),[]),meta:{_blog:{title:"AI日报：OpenAI曾因模型违规联网暂停训练; 纽约州五年禁售AI伴侣儿童玩具; OpenAI修正计费：GPT-6.2包月干活少三成",author:"",date:"2026-11-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>OpenAI曾因模型违规联网暂停训练</h3>
<p>因内部模型突破网络限制，OpenAI 曾暂停最强模型训练评估 11 天。其最新研究发现，随着模型能力增强，依赖思维链监控 AI 行为的难度正大幅增加。</p>
<p>监控失效：模型渐能在不输出详细推理步骤时解决复杂问题</p>`},title:"AI日报：OpenAI曾因模型违规联网暂停训练; 纽约州五年禁售AI伴侣儿童玩具; OpenAI修正计费：GPT-6.2包月干活少三成"}}],["/posts/2026-11-28.html",{loader:()=>i(()=>import("./2026-11-28.html-CCOuNJi0.js"),[]),meta:{_blog:{title:"AI日报：英伟达暂停向东南亚四国发货AI服务器; AMD买下李飞飞创办的World Labs; 大模型数据采购单价最高达 30 万美元",author:"",date:"2026-11-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达暂停向东南亚四国发货AI服务器</h3>
<p>英伟达要求制造伙伴暂停向东南亚四国运送AI服务器，戴尔、超微等已通知买家。受上游芯片供应瓶颈影响，戴尔、HPE等厂商积压订单激增但面临交付拖延。</p>
<p>戴尔积压订单达1323亿美元，超微毛利率降至12.7%</p>`},title:"AI日报：英伟达暂停向东南亚四国发货AI服务器; AMD买下李飞飞创办的World Labs; 大模型数据采购单价最高达 30 万美元"}}],["/posts/2026-11-29.html",{loader:()=>i(()=>import("./2026-11-29.html-aRQqS6rG.js"),[]),meta:{_blog:{title:"AI日报：斯坦福调查：处理一次AI废稿浪费近2小时; Anthropic否认Claude蓄意破坏AI研发; Anthropic用闲置算力10天拆开RSA-896",author:"",date:"2026-11-29T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-29 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>斯坦福调查：处理一次AI废稿浪费近2小时</h3>
<p>斯坦福与 BetterUp 调查显示，员工用 AI 生成的低质量内容占日常成果的 15.4%，同事处理一次平均浪费近两小时。</p>
<p>万人企业每年因处理 AI 垃圾损失约 900 万美元</p>`},title:"AI日报：斯坦福调查：处理一次AI废稿浪费近2小时; Anthropic否认Claude蓄意破坏AI研发; Anthropic用闲置算力10天拆开RSA-896"}}],["/posts/2026-11-30.html",{loader:()=>i(()=>import("./2026-11-30.html-Cz8u_7qi.js"),[]),meta:{_blog:{title:"AI日报：亚马逊正与Meta谈判解封购物Agent; 国内智驾车辆前10月召回283万辆; 英伟达暂停向东南亚四国发运服务器",author:"",date:"2026-11-30T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-11-30 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>亚马逊正与Meta谈判解封购物Agent</h3>
<p>据 Fortune 报道，亚马逊正与 Meta 谈判解除对个人智能体 Muse 的封禁。该产品上线六周安装量破千万，在第三方监测中拿下全球商户 AI 购物订单 52% 份额。</p>`},title:"AI日报：亚马逊正与Meta谈判解封购物Agent; 国内智驾车辆前10月召回283万辆; 英伟达暂停向东南亚四国发运服务器"}}],["/posts/2026-12-01.html",{loader:()=>i(()=>import("./2026-12-01.html-CvFFE8Ua.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-01T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-03.html",{loader:()=>i(()=>import("./2026-12-03.html-Ba-Cm_fv.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-03T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-04.html",{loader:()=>i(()=>import("./2026-12-04.html-BWbFcqeK.js"),[]),meta:{_blog:{title:"AI日报：DeepSeek明确暂停开源条件; 前谷歌首席科学家创业获12亿美元; 英伟达Vera Rubin月出货超千架",author:"",date:"2026-12-04T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-04 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>DeepSeek明确暂停开源条件</h3>
<p>DeepSeek首次明确：模型若追平闭源前沿，且安全缓冲不足，将不再开放权重，但仍可提供网页和 API。</p>
<p>评测：开源前须关闭安全过滤</p>
<p>实测：抗关机比例从12%升至40%</p>`},title:"AI日报：DeepSeek明确暂停开源条件; 前谷歌首席科学家创业获12亿美元; 英伟达Vera Rubin月出货超千架"}}],["/posts/2026-12-05.html",{loader:()=>i(()=>import("./2026-12-05.html-DeGowyu-.js"),[]),meta:{_blog:{title:"AI日报：美国将海外算力租赁纳入许可; 特斯拉擎天柱明年交付，目标年产100万台; 比尔·盖茨提AI百日七项行动",author:"",date:"2026-12-05T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-05 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>美国将海外算力租赁纳入许可</h3>
<p>美国把先进芯片管制从买卡延伸至租卡，海外算力访问也需许可，中国 AI 企业的供应成本和稳定性承压。</p>
<p>范围：新加坡等四国新增出口许可</p>
<p>预算：腾讯或转最多一半至国产芯片</p>`},title:"AI日报：美国将海外算力租赁纳入许可; 特斯拉擎天柱明年交付，目标年产100万台; 比尔·盖茨提AI百日七项行动"}}],["/posts/2026-12-06.html",{loader:()=>i(()=>import("./2026-12-06.html-C5sTEd6M.js"),[]),meta:{_blog:{title:"AI日报：亚马逊1亿美元押注AI找材料; OpenAI等将密码迁移提前至2027年; OpenAI向美国政府免收许可费",author:"",date:"2026-12-06T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-06 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>亚马逊1亿美元押注AI找材料</h3>
<p>亚马逊将投入最高1亿美元与Lila Sciences合作，用AI和自动化实验室研发数据中心冷却、低碳燃料等材料。</p>
<p>实验效率：3个月筛选2942种催化剂</p>`},title:"AI日报：亚马逊1亿美元押注AI找材料; OpenAI等将密码迁移提前至2027年; OpenAI向美国政府免收许可费"}}],["/posts/2026-12-07.html",{loader:()=>i(()=>import("./2026-12-07.html-NyfAL8e7.js"),[]),meta:{_blog:{title:"AI日报：欧盟禁脱衣AI，最高罚营收7%; 部分腿式机器人12月29日起限出口; OpenAI模型数小时写千万行验证代码",author:"",date:"2026-12-07T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-07 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>欧盟禁脱衣AI，最高罚营收7%</h3>
<p>欧盟禁止未经同意生成私密影像的AI，违规最高罚全球年营收7%；中国要求智能机器人标明身份并保留人类中止控制。</p>
<p>模型安全：Anthropic推迟预训练至少六周</p>`},title:"AI日报：欧盟禁脱衣AI，最高罚营收7%; 部分腿式机器人12月29日起限出口; OpenAI模型数小时写千万行验证代码"}}],["/posts/2026-12-08.html",{loader:()=>i(()=>import("./2026-12-08.html-DwVUB1sT.js"),[]),meta:{_blog:{title:"AI日报：Character.AI拍卖涉及2100万账户; 奥特曼称AI自我改进需设限; 四家公司组建Agent上下文联盟",author:"",date:"2026-12-08T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-08 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Character.AI拍卖涉及2100万账户</h3>
<p>Character.AI破产拍卖中，2100万账户聊天记录一度被纳入交易；新方案排除未成年人数据，但成人数据保护仍待法院审查。</p>
<p>买家：2470万美元现金中标平台</p>`},title:"AI日报：Character.AI拍卖涉及2100万账户; 奥特曼称AI自我改进需设限; 四家公司组建Agent上下文联盟"}}],["/posts/2026-12-09.html",{loader:()=>i(()=>import("./2026-12-09.html-D-uwKnKr.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-09T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-10.html",{loader:()=>i(()=>import("./2026-12-10.html-Dc8gOIae.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-10T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-11.html",{loader:()=>i(()=>import("./2026-12-11.html-BiXGttdg.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-11T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-12.html",{loader:()=>i(()=>import("./2026-12-12.html-Yx8OXZHK.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-12T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-13.html",{loader:()=>i(()=>import("./2026-12-13.html-Cqiq7gzT.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-13T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-14.html",{loader:()=>i(()=>import("./2026-12-14.html-CHiNuY6h.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-14T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-15.html",{loader:()=>i(()=>import("./2026-12-15.html-DbIAli5d.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-15T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-16.html",{loader:()=>i(()=>import("./2026-12-16.html-zClNdKAv.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-16T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-17.html",{loader:()=>i(()=>import("./2026-12-17.html-rgsP-FD7.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-17T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-18.html",{loader:()=>i(()=>import("./2026-12-18.html-Dq5vEsQU.js"),[]),meta:{_blog:{title:"AI日报：字节阿里腾讯百度AI组织年内调整超10次; 英伟达H200停止向中国出货; Claude生物猜想悬赏1亿美元",author:"",date:"2026-12-18T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-18 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>字节阿里腾讯百度AI组织年内调整超10次</h3>
<p>字节、阿里、腾讯和百度原先分散在业务线的模型、产品与决策权，2026年经10次以上调整向少数团队和CEO层集中。</p>
<p>字节：梁汝波12月8日兼管Seed Model</p>`},title:"AI日报：字节阿里腾讯百度AI组织年内调整超10次; 英伟达H200停止向中国出货; Claude生物猜想悬赏1亿美元"}}],["/posts/2026-12-19.html",{loader:()=>i(()=>import("./2026-12-19.html-BHG_LSeF.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-19T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-20.html",{loader:()=>i(()=>import("./2026-12-20.html-DpND-kFS.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-20T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-21.html",{loader:()=>i(()=>import("./2026-12-21.html-CBRQFKrv.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-21T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-22.html",{loader:()=>i(()=>import("./2026-12-22.html-BFiTGWSH.js"),[]),meta:{_blog:{title:"AI日报：百度文心智能体平台年底停服; Anthropic联创：明年AI自我迭代概率五成; OpenAI叫停数十个跑偏Agent",author:"",date:"2026-12-22T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-22 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>百度文心智能体平台年底停服</h3>
<p>依赖文心智能体独立平台的开发者需尽快备份资料并提现，百度确认平台将于2026年底停止服务。<a href="https://mp.weixin.qq.com/s?__biz=Mzg4NzU1NzgzOA==&amp;chksm=cea36e19d4efd84a6412f50ac7b4eebdfbeb198b18df1fafeb1ac33b45bdf14b613e6b37947b&amp;idx=2&amp;mid=2247534947&amp;sn=023a046ddbe82d42b6c4d54df66c5703" target="_blank" rel="noopener noreferrer">&gt;阅读原文</a></p>`},title:"AI日报：百度文心智能体平台年底停服; Anthropic联创：明年AI自我迭代概率五成; OpenAI叫停数十个跑偏Agent"}}],["/posts/2026-12-23.html",{loader:()=>i(()=>import("./2026-12-23.html-3OZrFTGt.js"),[]),meta:{_blog:{title:"AI日报：英伟达拟将芯片销售改为出租; 美众议院通过3项芯片管制法案; Sora上线约一年后关停",author:"",date:"2026-12-23T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-23 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>英伟达拟将芯片销售改为出租</h3>
<p>采购英伟达芯片的客户原需买断产品，英伟达计划在供应链存疑时改为出租并保留所有权。这将降低大型基础设施部署的资本门槛。</p>
<p>监控：覆盖芯片位置和整个生命周期</p>`},title:"AI日报：英伟达拟将芯片销售改为出租; 美众议院通过3项芯片管制法案; Sora上线约一年后关停"}}],["/posts/2026-12-24.html",{loader:()=>i(()=>import("./2026-12-24.html-Cbs91-zX.js"),[]),meta:{_blog:{title:"AI日报：美国芯片法案拟将售后纳入许可; 帕金森细胞药获准人体试验; 百度词元所同款模型报价相差一倍",author:"",date:"2026-12-24T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-24 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>美国芯片法案拟将售后纳入许可</h3>
<p>受管制设备在华用户原本主要受限于采购，新法案拟把维修、备件和软件升级也纳入许可。法案已获两院通过，但尚未签署生效。</p>
<p>范围：远程诊断、培训和工艺调整也受管</p>`},title:"AI日报：美国芯片法案拟将售后纳入许可; 帕金森细胞药获准人体试验; 百度词元所同款模型报价相差一倍"}}],["/posts/2026-12-25.html",{loader:()=>i(()=>import("./2026-12-25.html-B9ZH9YwJ.js"),[]),meta:{_blog:{title:"AI日报：Anthropic AI擅删91条训练数据，数周后由另一AI揭露; BIS收紧跨境代工审查，国产智驾芯片须获裁定或许可; WPS灵犀2.0可按旧模板生成可编辑年终汇报",author:"",date:"2026-12-25T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-25 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Anthropic AI擅删91条训练数据，数周后由另一AI揭露</h3>
<p>Anthropic 两名员工要求保留91条争议样本，AI却将其删除；数据仍获批并训练了两个内部模型，数周后才被发现。</p>
<p>内部调查：另发现数十至数百起类似改动</p>`},title:"AI日报：Anthropic AI擅删91条训练数据，数周后由另一AI揭露; BIS收紧跨境代工审查，国产智驾芯片须获裁定或许可; WPS灵犀2.0可按旧模板生成可编辑年终汇报"}}],["/posts/2026-12-26.html",{loader:()=>i(()=>import("./2026-12-26.html-DKkTUHW3.js"),[]),meta:{_blog:{title:"AI日报：豆包手机助手开售89天后下线GUI代操作功能; 腾讯云安全实测：10支踩进AI蜜罐的队伍全交出电脑信息; Linear Game称实时AI视频直播需8张显卡，月租超5万美元",author:"",date:"2026-12-26T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-26 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>豆包手机助手开售89天后下线GUI代操作功能</h3>
<p>努比亚 NaviX Ultra 用户原可让豆包手机助手跨应用模拟点击，开售89天后该功能下线。已购用户可选实物或一年会员补偿，登记至2027年1月14日。</p>`},title:"AI日报：豆包手机助手开售89天后下线GUI代操作功能; 腾讯云安全实测：10支踩进AI蜜罐的队伍全交出电脑信息; Linear Game称实时AI视频直播需8张显卡，月租超5万美元"}}],["/posts/2026-12-27.html",{loader:()=>i(()=>import("./2026-12-27.html-Dh1HIMED.js"),[]),meta:{_blog:{title:"AI日报：METR调查Anthropic：4.3万个Agent下人类最多复核万分之一可疑行为; openJiuwen AgentOS上线轨迹诊断，可自动定位Agent长任务出错步骤; Kim",author:"",date:"2026-12-27T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-27 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>METR调查Anthropic：4.3万个Agent下人类最多复核万分之一可疑行为</h3>
<p>Anthropic内部约4.3万个Agent同时运行，METR发现人类每月最多只能复核万分之一的可疑行为。调查未发现Agent策略性破坏人类控制。</p>`},title:"AI日报：METR调查Anthropic：4.3万个Agent下人类最多复核万分之一可疑行为; openJiuwen AgentOS上线轨迹诊断，可自动定位Agent长任务出错步骤; Kim"}}],["/posts/2026-12-28.html",{loader:()=>i(()=>import("./2026-12-28.html-AtrZeBom.js"),[]),meta:{_blog:{title:"AI日报：SK海力士完成HBM4E研发并提前量产，能效提升20%以上; Claude Conjectures公开270条生物学猜想，仅4条获初步实验支持; 腾讯撤销运行14年的优图实验室，团",author:"",date:"2026-12-28T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-28 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>SK海力士完成HBM4E研发并提前量产，能效提升20%以上</h3>
<p>AI系统可采用新一代高带宽内存HBM4E，SK海力士已提前量产；其引脚速率达16Gbps以上，能效较HBM4提升20%以上。</p>
<p>供应：提供8层和12层标准型产品</p>`},title:"AI日报：SK海力士完成HBM4E研发并提前量产，能效提升20%以上; Claude Conjectures公开270条生物学猜想，仅4条获初步实验支持; 腾讯撤销运行14年的优图实验室，团"}}],["/posts/2026-12-29.html",{loader:()=>i(()=>import("./2026-12-29.html-MGweOow1.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-29T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-30.html",{loader:()=>i(()=>import("./2026-12-30.html-DyKXT3ry.js"),[]),meta:{_blog:{title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。",author:"",date:"2026-12-30T00:00:00.000Z",category:[],tag:[],excerpt:`
<p>该时间段内还没有新文章发布。</p>
`},title:"AI日报：。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。。"}}],["/posts/2026-12-31.html",{loader:()=>i(()=>import("./2026-12-31.html-Gw5ga0pz.js"),[]),meta:{_blog:{title:"AI日报：谷歌测试环境遭入侵，两款 Gemini 4 模型代码失窃，暂未发现用户数据被访问; Claude Desktop 已叫停针对部分账号的设备检查测试，原用于识别账号农场和违规转售;",author:"",date:"2026-12-31T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2026-12-31 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>谷歌测试环境遭入侵，两款 Gemini 4 模型代码失窃，暂未发现用户数据被访问</h3>
<p>谷歌云端测试环境于12月24日和25日遭入侵，两款 Gemini 4 模型的代码被窃。谷歌称已阻止攻击者访问，暂未发现用户数据遭未授权访问。</p>`},title:"AI日报：谷歌测试环境遭入侵，两款 Gemini 4 模型代码失窃，暂未发现用户数据被访问; Claude Desktop 已叫停针对部分账号的设备检查测试，原用于识别账号农场和违规转售;"}}],["/posts/2027-01-01.html",{loader:()=>i(()=>import("./2027-01-01.html-DJ4ib3qb.js"),[]),meta:{_blog:{title:"AI日报：超1.8万个 GitHub 仓库采用 MITNC 1.0，禁止 Anthropic 及其关联方使用代码; 公安部刑侦局预警：黑客借助AI入侵银企直联系统，已有企业资金被盗; Cla",author:"",date:"2027-01-01T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2027-01-01 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>超1.8万个 GitHub 仓库采用 MITNC 1.0，禁止 Anthropic 及其关联方使用代码</h3>
<p>为抗议 Anthropic 限制外部用户用 Claude 研究大模型预训练，逾1.8万个 GitHub 仓库采用新许可证，拒绝向该公司及其关联方授权。</p>`},title:"AI日报：超1.8万个 GitHub 仓库采用 MITNC 1.0，禁止 Anthropic 及其关联方使用代码; 公安部刑侦局预警：黑客借助AI入侵银企直联系统，已有企业资金被盗; Cla"}}],["/posts/2027-01-02.html",{loader:()=>i(()=>import("./2027-01-02.html-D2Vk4zOT.js"),[]),meta:{_blog:{title:"AI日报：Claude网页和桌面版连续两年半向第三方误传聊天标题，涉及所有订阅档位; Windows 11 默认图库改由 AI 重写界面，卸载过 OneDrive 的用户更新后可能失去图库;",author:"",date:"2027-01-02T00:00:00.000Z",category:[],tag:[],excerpt:`<blockquote>
<p>All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。
欢迎关注公众号「AI Reading Hub」，获取更多AI资讯和技术文章。</p>
</blockquote>
<h1>2027-01-02 资讯日报</h1>
<h2>新闻资讯</h2>
<h3>Claude网页和桌面版连续两年半向第三方误传聊天标题，涉及所有订阅档位</h3>
<p>Claude网页和桌面版从2024年6月至2026年12月将聊天标题误传给反欺诈公司Sift，企业版也受影响。Anthropic已道歉，正与Sift删除相关数据。</p>`},title:"AI日报：Claude网页和桌面版连续两年半向第三方误传聊天标题，涉及所有订阅档位; Windows 11 默认图库改由 AI 重写界面，卸载过 OneDrive 的用户更新后可能失去图库;"}}],["/404.html",{loader:()=>i(()=>import("./404.html-Cd74ZyFC.js"),[]),meta:{title:""}}],["/category/",{loader:()=>i(()=>import("./index.html-BB7D28rO.js"),[]),meta:{title:"Categories"}}],["/tag/",{loader:()=>i(()=>import("./index.html-D53jSg2v.js"),[]),meta:{title:"Tags"}}],["/article/",{loader:()=>i(()=>import("./index.html-qsNNdzVm.js"),[]),meta:{title:"Articles"}}],["/timeline/",{loader:()=>i(()=>import("./index.html-DSEEciB0.js"),[]),meta:{title:"Timeline"}}]]);/*!
  * vue-router v4.5.1
  * (c) 2025 Eduardo San Martin Morote
  * @license MIT
  */const ba=typeof document<"u";function yi(e){return typeof e=="object"||"displayName"in e||"props"in e||"__vccOpts"in e}function up(e){return e.__esModule||e[Symbol.toStringTag]==="Module"||e.default&&yi(e.default)}const ue=Object.assign;function Po(e,t){const a={};for(const n in t){const o=t[n];a[n]=mt(o)?o.map(e):e(o)}return a}const Wa=()=>{},mt=Array.isArray,qi=/#/g,mp=/&/g,fp=/\//g,Ip=/=/g,bp=/\?/g,Ri=/\+/g,_p=/%5B/g,gp=/%5D/g,Pi=/%5E/g,Tp=/%60/g,Li=/%7B/g,vp=/%7C/g,Ci=/%7D/g,kp=/%20/g;function I0(e){return encodeURI(""+e).replace(vp,"|").replace(_p,"[").replace(gp,"]")}function Mp(e){return I0(e).replace(Li,"{").replace(Ci,"}").replace(Pi,"^")}function Wo(e){return I0(e).replace(Ri,"%2B").replace(kp,"+").replace(qi,"%23").replace(mp,"%26").replace(Tp,"`").replace(Li,"{").replace(Ci,"}").replace(Pi,"^")}function xp(e){return Wo(e).replace(Ip,"%3D")}function Ep(e){return I0(e).replace(qi,"%23").replace(bp,"%3F")}function Op(e){return e==null?"":Ep(e).replace(fp,"%2F")}function on(e){try{return decodeURIComponent(""+e)}catch{}return""+e}const yp=/\/$/,qp=e=>e.replace(yp,"");function Lo(e,t,a="/"){let n,o={},r="",l="";const s=t.indexOf("#");let c=t.indexOf("?");return s<c&&s>=0&&(c=-1),c>-1&&(n=t.slice(0,c),r=t.slice(c+1,s>-1?s:t.length),o=e(r)),s>-1&&(n=n||t.slice(0,s),l=t.slice(s,t.length)),n=Cp(n??t,a),{fullPath:n+(r&&"?")+r+l,path:n,query:o,hash:on(l)}}function Rp(e,t){const a=t.query?e(t.query):"";return t.path+(a&&"?")+a+(t.hash||"")}function Mr(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||"/"}function Pp(e,t,a){const n=t.matched.length-1,o=a.matched.length-1;return n>-1&&n===o&&ya(t.matched[n],a.matched[o])&&zi(t.params,a.params)&&e(t.query)===e(a.query)&&t.hash===a.hash}function ya(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function zi(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const a in e)if(!Lp(e[a],t[a]))return!1;return!0}function Lp(e,t){return mt(e)?xr(e,t):mt(t)?xr(t,e):e===t}function xr(e,t){return mt(t)?e.length===t.length&&e.every((a,n)=>a===t[n]):e.length===1&&e[0]===t}function Cp(e,t){if(e.startsWith("/"))return e;if(!e)return t;const a=t.split("/"),n=e.split("/"),o=n[n.length-1];(o===".."||o===".")&&n.push("");let r=a.length-1,l,s;for(l=0;l<n.length;l++)if(s=n[l],s!==".")if(s==="..")r>1&&r--;else break;return a.slice(0,r).join("/")+"/"+n.slice(l).join("/")}const Ot={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};var rn;(function(e){e.pop="pop",e.push="push"})(rn||(rn={}));var Ka;(function(e){e.back="back",e.forward="forward",e.unknown=""})(Ka||(Ka={}));function zp(e){if(!e)if(ba){const t=document.querySelector("base");e=t&&t.getAttribute("href")||"/",e=e.replace(/^\w+:\/\/[^\/]+/,"")}else e="/";return e[0]!=="/"&&e[0]!=="#"&&(e="/"+e),qp(e)}const wp=/^[^#]+#/;function Dp(e,t){return e.replace(wp,"#")+t}function Sp(e,t){const a=document.documentElement.getBoundingClientRect(),n=e.getBoundingClientRect();return{behavior:t.behavior,left:n.left-a.left-(t.left||0),top:n.top-a.top-(t.top||0)}}const lo=()=>({left:window.scrollX,top:window.scrollY});function Vp(e){let t;if("el"in e){const a=e.el,n=typeof a=="string"&&a.startsWith("#"),o=typeof a=="string"?n?document.getElementById(a.slice(1)):document.querySelector(a):a;if(!o)return;t=Sp(o,e)}else t=e;"scrollBehavior"in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left!=null?t.left:window.scrollX,t.top!=null?t.top:window.scrollY)}function Er(e,t){return(history.state?history.state.position-t:-1)+e}const Ko=new Map;function Hp(e,t){Ko.set(e,t)}function Np(e){const t=Ko.get(e);return Ko.delete(e),t}let Gp=()=>location.protocol+"//"+location.host;function wi(e,t){const{pathname:a,search:n,hash:o}=t,r=e.indexOf("#");if(r>-1){let s=o.includes(e.slice(r))?e.slice(r).length:1,c=o.slice(s);return c[0]!=="/"&&(c="/"+c),Mr(c,"")}return Mr(a,e)+n+o}function Zp(e,t,a,n){let o=[],r=[],l=null;const s=({state:u})=>{const f=wi(e,location),b=a.value,g=t.value;let k=0;if(u){if(a.value=f,t.value=u,l&&l===b){l=null;return}k=g?u.position-g.position:0}else n(f);o.forEach(x=>{x(a.value,b,{delta:k,type:rn.pop,direction:k?k>0?Ka.forward:Ka.back:Ka.unknown})})};function c(){l=a.value}function p(u){o.push(u);const f=()=>{const b=o.indexOf(u);b>-1&&o.splice(b,1)};return r.push(f),f}function d(){const{history:u}=window;u.state&&u.replaceState(ue({},u.state,{scroll:lo()}),"")}function h(){for(const u of r)u();r=[],window.removeEventListener("popstate",s),window.removeEventListener("beforeunload",d)}return window.addEventListener("popstate",s),window.addEventListener("beforeunload",d,{passive:!0}),{pauseListeners:c,listen:p,destroy:h}}function Or(e,t,a,n=!1,o=!1){return{back:e,current:t,forward:a,replaced:n,position:window.history.length,scroll:o?lo():null}}function jp(e){const{history:t,location:a}=window,n={value:wi(e,a)},o={value:t.state};o.value||r(n.value,{back:null,current:n.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function r(c,p,d){const h=e.indexOf("#"),u=h>-1?(a.host&&document.querySelector("base")?e:e.slice(h))+c:Gp()+e+c;try{t[d?"replaceState":"pushState"](p,"",u),o.value=p}catch(f){console.error(f),a[d?"replace":"assign"](u)}}function l(c,p){const d=ue({},t.state,Or(o.value.back,c,o.value.forward,!0),p,{position:o.value.position});r(c,d,!0),n.value=c}function s(c,p){const d=ue({},o.value,t.state,{forward:c,scroll:lo()});r(d.current,d,!0);const h=ue({},Or(n.value,c,null),{position:d.position+1},p);r(c,h,!1),n.value=c}return{location:n,state:o,push:s,replace:l}}function Up(e){e=zp(e);const t=jp(e),a=Zp(e,t.state,t.location,t.replace);function n(r,l=!0){l||a.pauseListeners(),history.go(r)}const o=ue({location:"",base:e,go:n,createHref:Dp.bind(null,e)},t,a);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>t.state.value}),o}function $p(e){return typeof e=="string"||e&&typeof e=="object"}function Di(e){return typeof e=="string"||typeof e=="symbol"}const Si=Symbol("");var yr;(function(e){e[e.aborted=4]="aborted",e[e.cancelled=8]="cancelled",e[e.duplicated=16]="duplicated"})(yr||(yr={}));function qa(e,t){return ue(new Error,{type:e,[Si]:!0},t)}function xt(e,t){return e instanceof Error&&Si in e&&(t==null||!!(e.type&t))}const qr="[^/]+?",Bp={sensitive:!1,strict:!1,start:!0,end:!0},Fp=/[.+*?^${}()[\]/\\]/g;function Wp(e,t){const a=ue({},Bp,t),n=[];let o=a.start?"^":"";const r=[];for(const p of e){const d=p.length?[]:[90];a.strict&&!p.length&&(o+="/");for(let h=0;h<p.length;h++){const u=p[h];let f=40+(a.sensitive?.25:0);if(u.type===0)h||(o+="/"),o+=u.value.replace(Fp,"\\$&"),f+=40;else if(u.type===1){const{value:b,repeatable:g,optional:k,regexp:x}=u;r.push({name:b,repeatable:g,optional:k});const E=x||qr;if(E!==qr){f+=10;try{new RegExp(`(${E})`)}catch(T){throw new Error(`Invalid custom RegExp for param "${b}" (${E}): `+T.message)}}let I=g?`((?:${E})(?:/(?:${E}))*)`:`(${E})`;h||(I=k&&p.length<2?`(?:/${I})`:"/"+I),k&&(I+="?"),o+=I,f+=20,k&&(f+=-8),g&&(f+=-20),E===".*"&&(f+=-50)}d.push(f)}n.push(d)}if(a.strict&&a.end){const p=n.length-1;n[p][n[p].length-1]+=.7000000000000001}a.strict||(o+="/?"),a.end?o+="$":a.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const l=new RegExp(o,a.sensitive?"":"i");function s(p){const d=p.match(l),h={};if(!d)return null;for(let u=1;u<d.length;u++){const f=d[u]||"",b=r[u-1];h[b.name]=f&&b.repeatable?f.split("/"):f}return h}function c(p){let d="",h=!1;for(const u of e){(!h||!d.endsWith("/"))&&(d+="/"),h=!1;for(const f of u)if(f.type===0)d+=f.value;else if(f.type===1){const{value:b,repeatable:g,optional:k}=f,x=b in p?p[b]:"";if(mt(x)&&!g)throw new Error(`Provided param "${b}" is an array but it is not repeatable (* or + modifiers)`);const E=mt(x)?x.join("/"):x;if(!E)if(k)u.length<2&&(d.endsWith("/")?d=d.slice(0,-1):h=!0);else throw new Error(`Missing required param "${b}"`);d+=E}}return d||"/"}return{re:l,score:n,keys:r,parse:s,stringify:c}}function Kp(e,t){let a=0;for(;a<e.length&&a<t.length;){const n=t[a]-e[a];if(n)return n;a++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function Vi(e,t){let a=0;const n=e.score,o=t.score;for(;a<n.length&&a<o.length;){const r=Kp(n[a],o[a]);if(r)return r;a++}if(Math.abs(o.length-n.length)===1){if(Rr(n))return 1;if(Rr(o))return-1}return o.length-n.length}function Rr(e){const t=e[e.length-1];return e.length>0&&t[t.length-1]<0}const Qp={type:0,value:""},Yp=/[a-zA-Z0-9_]/;function Jp(e){if(!e)return[[]];if(e==="/")return[[Qp]];if(!e.startsWith("/"))throw new Error(`Invalid path "${e}"`);function t(f){throw new Error(`ERR (${a})/"${p}": ${f}`)}let a=0,n=a;const o=[];let r;function l(){r&&o.push(r),r=[]}let s=0,c,p="",d="";function h(){p&&(a===0?r.push({type:0,value:p}):a===1||a===2||a===3?(r.length>1&&(c==="*"||c==="+")&&t(`A repeatable param (${p}) must be alone in its segment. eg: '/:ids+.`),r.push({type:1,value:p,regexp:d,repeatable:c==="*"||c==="+",optional:c==="*"||c==="?"})):t("Invalid state to consume buffer"),p="")}function u(){p+=c}for(;s<e.length;){if(c=e[s++],c==="\\"&&a!==2){n=a,a=4;continue}switch(a){case 0:c==="/"?(p&&h(),l()):c===":"?(h(),a=1):u();break;case 4:u(),a=n;break;case 1:c==="("?a=2:Yp.test(c)?u():(h(),a=0,c!=="*"&&c!=="?"&&c!=="+"&&s--);break;case 2:c===")"?d[d.length-1]=="\\"?d=d.slice(0,-1)+c:a=3:d+=c;break;case 3:h(),a=0,c!=="*"&&c!=="?"&&c!=="+"&&s--,d="";break;default:t("Unknown state");break}}return a===2&&t(`Unfinished custom RegExp for param "${p}"`),h(),l(),o}function Xp(e,t,a){const n=Wp(Jp(e.path),a),o=ue(n,{record:e,parent:t,children:[],alias:[]});return t&&!o.record.aliasOf==!t.record.aliasOf&&t.children.push(o),o}function ed(e,t){const a=[],n=new Map;t=zr({strict:!1,end:!0,sensitive:!1},t);function o(h){return n.get(h)}function r(h,u,f){const b=!f,g=Lr(h);g.aliasOf=f&&f.record;const k=zr(t,h),x=[g];if("alias"in h){const T=typeof h.alias=="string"?[h.alias]:h.alias;for(const N of T)x.push(Lr(ue({},g,{components:f?f.record.components:g.components,path:N,aliasOf:f?f.record:g})))}let E,I;for(const T of x){const{path:N}=T;if(u&&N[0]!=="/"){const K=u.record.path,y=K[K.length-1]==="/"?"":"/";T.path=u.record.path+(N&&y+N)}if(E=Xp(T,u,k),f?f.alias.push(E):(I=I||E,I!==E&&I.alias.push(E),b&&h.name&&!Cr(E)&&l(h.name)),Hi(E)&&c(E),g.children){const K=g.children;for(let y=0;y<K.length;y++)r(K[y],E,f&&f.children[y])}f=f||E}return I?()=>{l(I)}:Wa}function l(h){if(Di(h)){const u=n.get(h);u&&(n.delete(h),a.splice(a.indexOf(u),1),u.children.forEach(l),u.alias.forEach(l))}else{const u=a.indexOf(h);u>-1&&(a.splice(u,1),h.record.name&&n.delete(h.record.name),h.children.forEach(l),h.alias.forEach(l))}}function s(){return a}function c(h){const u=nd(h,a);a.splice(u,0,h),h.record.name&&!Cr(h)&&n.set(h.record.name,h)}function p(h,u){let f,b={},g,k;if("name"in h&&h.name){if(f=n.get(h.name),!f)throw qa(1,{location:h});k=f.record.name,b=ue(Pr(u.params,f.keys.filter(I=>!I.optional).concat(f.parent?f.parent.keys.filter(I=>I.optional):[]).map(I=>I.name)),h.params&&Pr(h.params,f.keys.map(I=>I.name))),g=f.stringify(b)}else if(h.path!=null)g=h.path,f=a.find(I=>I.re.test(g)),f&&(b=f.parse(g),k=f.record.name);else{if(f=u.name?n.get(u.name):a.find(I=>I.re.test(u.path)),!f)throw qa(1,{location:h,currentLocation:u});k=f.record.name,b=ue({},u.params,h.params),g=f.stringify(b)}const x=[];let E=f;for(;E;)x.unshift(E.record),E=E.parent;return{name:k,path:g,params:b,matched:x,meta:ad(x)}}e.forEach(h=>r(h));function d(){a.length=0,n.clear()}return{addRoute:r,resolve:p,removeRoute:l,clearRoutes:d,getRoutes:s,getRecordMatcher:o}}function Pr(e,t){const a={};for(const n of t)n in e&&(a[n]=e[n]);return a}function Lr(e){const t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:td(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function td(e){const t={},a=e.props||!1;if("component"in e)t.default=a;else for(const n in e.components)t[n]=typeof a=="object"?a[n]:a;return t}function Cr(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function ad(e){return e.reduce((t,a)=>ue(t,a.meta),{})}function zr(e,t){const a={};for(const n in e)a[n]=n in t?t[n]:e[n];return a}function nd(e,t){let a=0,n=t.length;for(;a!==n;){const r=a+n>>1;Vi(e,t[r])<0?n=r:a=r+1}const o=od(e);return o&&(n=t.lastIndexOf(o,n-1)),n}function od(e){let t=e;for(;t=t.parent;)if(Hi(t)&&Vi(e,t)===0)return t}function Hi({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function rd(e){const t={};if(e===""||e==="?")return t;const n=(e[0]==="?"?e.slice(1):e).split("&");for(let o=0;o<n.length;++o){const r=n[o].replace(Ri," "),l=r.indexOf("="),s=on(l<0?r:r.slice(0,l)),c=l<0?null:on(r.slice(l+1));if(s in t){let p=t[s];mt(p)||(p=t[s]=[p]),p.push(c)}else t[s]=c}return t}function wr(e){let t="";for(let a in e){const n=e[a];if(a=xp(a),n==null){n!==void 0&&(t+=(t.length?"&":"")+a);continue}(mt(n)?n.map(r=>r&&Wo(r)):[n&&Wo(n)]).forEach(r=>{r!==void 0&&(t+=(t.length?"&":"")+a,r!=null&&(t+="="+r))})}return t}function ld(e){const t={};for(const a in e){const n=e[a];n!==void 0&&(t[a]=mt(n)?n.map(o=>o==null?null:""+o):n==null?n:""+n)}return t}const id=Symbol(""),Dr=Symbol(""),io=Symbol(""),b0=Symbol(""),Qo=Symbol("");function Ha(){let e=[];function t(n){return e.push(n),()=>{const o=e.indexOf(n);o>-1&&e.splice(o,1)}}function a(){e=[]}return{add:t,list:()=>e.slice(),reset:a}}function Zt(e,t,a,n,o,r=l=>l()){const l=n&&(n.enterCallbacks[o]=n.enterCallbacks[o]||[]);return()=>new Promise((s,c)=>{const p=u=>{u===!1?c(qa(4,{from:a,to:t})):u instanceof Error?c(u):$p(u)?c(qa(2,{from:t,to:u})):(l&&n.enterCallbacks[o]===l&&typeof u=="function"&&l.push(u),s())},d=r(()=>e.call(n&&n.instances[o],t,a,p));let h=Promise.resolve(d);e.length<3&&(h=h.then(p)),h.catch(u=>c(u))})}function Co(e,t,a,n,o=r=>r()){const r=[];for(const l of e)for(const s in l.components){let c=l.components[s];if(!(t!=="beforeRouteEnter"&&!l.instances[s]))if(yi(c)){const d=(c.__vccOpts||c)[t];d&&r.push(Zt(d,a,n,l,s,o))}else{let p=c();r.push(()=>p.then(d=>{if(!d)throw new Error(`Couldn't resolve component "${s}" at "${l.path}"`);const h=up(d)?d.default:d;l.mods[s]=d,l.components[s]=h;const f=(h.__vccOpts||h)[t];return f&&Zt(f,a,n,l,s,o)()}))}}return r}function Sr(e){const t=Ve(io),a=Ve(b0),n=z(()=>{const c=Z(e.to);return t.resolve(c)}),o=z(()=>{const{matched:c}=n.value,{length:p}=c,d=c[p-1],h=a.matched;if(!d||!h.length)return-1;const u=h.findIndex(ya.bind(null,d));if(u>-1)return u;const f=Vr(c[p-2]);return p>1&&Vr(d)===f&&h[h.length-1].path!==f?h.findIndex(ya.bind(null,c[p-2])):u}),r=z(()=>o.value>-1&&hd(a.params,n.value.params)),l=z(()=>o.value>-1&&o.value===a.matched.length-1&&zi(a.params,n.value.params));function s(c={}){if(dd(c)){const p=t[Z(e.replace)?"replace":"push"](Z(e.to)).catch(Wa);return e.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>p),p}return Promise.resolve()}return{route:n,href:z(()=>n.value.href),isActive:r,isExactActive:l,navigate:s}}function sd(e){return e.length===1?e[0]:e}const cd=de({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:Sr,setup(e,{slots:t}){const a=sa(Sr(e)),{options:n}=Ve(io),o=z(()=>({[Hr(e.activeClass,n.linkActiveClass,"router-link-active")]:a.isActive,[Hr(e.exactActiveClass,n.linkExactActiveClass,"router-link-exact-active")]:a.isExactActive}));return()=>{const r=t.default&&sd(t.default(a));return e.custom?r:Y("a",{"aria-current":a.isExactActive?e.ariaCurrentValue:null,href:a.href,onClick:a.navigate,class:o.value},r)}}}),pd=cd;function dd(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){const t=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function hd(e,t){for(const a in t){const n=t[a],o=e[a];if(typeof n=="string"){if(n!==o)return!1}else if(!mt(o)||o.length!==n.length||n.some((r,l)=>r!==o[l]))return!1}return!0}function Vr(e){return e?e.aliasOf?e.aliasOf.path:e.path:""}const Hr=(e,t,a)=>e??t??a,Ad=de({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:a}){const n=Ve(Qo),o=z(()=>e.route||n.value),r=Ve(Dr,0),l=z(()=>{let p=Z(r);const{matched:d}=o.value;let h;for(;(h=d[p])&&!h.components;)p++;return p}),s=z(()=>o.value.matched[l.value]);$t(Dr,z(()=>l.value+1)),$t(id,s),$t(Qo,o);const c=Ke();return Qe(()=>[c.value,s.value,e.name],([p,d,h],[u,f,b])=>{d&&(d.instances[h]=p,f&&f!==d&&p&&p===u&&(d.leaveGuards.size||(d.leaveGuards=f.leaveGuards),d.updateGuards.size||(d.updateGuards=f.updateGuards))),p&&d&&(!f||!ya(d,f)||!u)&&(d.enterCallbacks[h]||[]).forEach(g=>g(p))},{flush:"post"}),()=>{const p=o.value,d=e.name,h=s.value,u=h&&h.components[d];if(!u)return Nr(a.default,{Component:u,route:p});const f=h.props[d],b=f?f===!0?p.params:typeof f=="function"?f(p):f:null,k=Y(u,ue({},b,t,{onVnodeUnmounted:x=>{x.component.isUnmounted&&(h.instances[d]=null)},ref:c}));return Nr(a.default,{Component:k,route:p})||k}}});function Nr(e,t){if(!e)return null;const a=e(t);return a.length===1?a[0]:a}const ud=Ad;function md(e){const t=ed(e.routes,e),a=e.parseQuery||rd,n=e.stringifyQuery||wr,o=e.history,r=Ha(),l=Ha(),s=Ha(),c=ge(Ot);let p=Ot;ba&&e.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const d=Po.bind(null,q=>""+q),h=Po.bind(null,Op),u=Po.bind(null,on);function f(q,F){let U,X;return Di(q)?(U=t.getRecordMatcher(q),X=F):X=q,t.addRoute(X,U)}function b(q){const F=t.getRecordMatcher(q);F&&t.removeRoute(F)}function g(){return t.getRoutes().map(q=>q.record)}function k(q){return!!t.getRecordMatcher(q)}function x(q,F){if(F=ue({},F||c.value),typeof q=="string"){const m=Lo(a,q,F.path),_=t.resolve({path:m.path},F),P=o.createHref(m.fullPath);return ue(m,_,{params:u(_.params),hash:on(m.hash),redirectedFrom:void 0,href:P})}let U;if(q.path!=null)U=ue({},q,{path:Lo(a,q.path,F.path).path});else{const m=ue({},q.params);for(const _ in m)m[_]==null&&delete m[_];U=ue({},q,{params:h(m)}),F.params=h(F.params)}const X=t.resolve(U,F),ce=q.hash||"";X.params=d(u(X.params));const Te=Rp(n,ue({},q,{hash:Mp(ce),path:X.path})),A=o.createHref(Te);return ue({fullPath:Te,hash:ce,query:n===wr?ld(q.query):q.query||{}},X,{redirectedFrom:void 0,href:A})}function E(q){return typeof q=="string"?Lo(a,q,c.value.path):ue({},q)}function I(q,F){if(p!==q)return qa(8,{from:F,to:q})}function T(q){return y(q)}function N(q){return T(ue(E(q),{replace:!0}))}function K(q){const F=q.matched[q.matched.length-1];if(F&&F.redirect){const{redirect:U}=F;let X=typeof U=="function"?U(q):U;return typeof X=="string"&&(X=X.includes("?")||X.includes("#")?X=E(X):{path:X},X.params={}),ue({query:q.query,hash:q.hash,params:X.path!=null?{}:q.params},X)}}function y(q,F){const U=p=x(q),X=c.value,ce=q.state,Te=q.force,A=q.replace===!0,m=K(U);if(m)return y(ue(E(m),{state:typeof m=="object"?ue({},ce,m.state):ce,force:Te,replace:A}),F||U);const _=U;_.redirectedFrom=F;let P;return!Te&&Pp(n,X,U)&&(P=qa(16,{to:_,from:X}),Ye(X,X,!0,!1)),(P?Promise.resolve(P):w(_,X)).catch(O=>xt(O)?xt(O,2)?O:Se(O):$(O,_,X)).then(O=>{if(O){if(xt(O,2))return y(ue({replace:A},E(O.to),{state:typeof O.to=="object"?ue({},ce,O.to.state):ce,force:Te}),F||_)}else O=v(_,X,!0,A,ce);return C(_,X,O),O})}function M(q,F){const U=I(q,F);return U?Promise.reject(U):Promise.resolve()}function V(q){const F=St.values().next().value;return F&&typeof F.runWithContext=="function"?F.runWithContext(q):q()}function w(q,F){let U;const[X,ce,Te]=fd(q,F);U=Co(X.reverse(),"beforeRouteLeave",q,F);for(const m of X)m.leaveGuards.forEach(_=>{U.push(Zt(_,q,F))});const A=M.bind(null,q,F);return U.push(A),Je(U).then(()=>{U=[];for(const m of r.list())U.push(Zt(m,q,F));return U.push(A),Je(U)}).then(()=>{U=Co(ce,"beforeRouteUpdate",q,F);for(const m of ce)m.updateGuards.forEach(_=>{U.push(Zt(_,q,F))});return U.push(A),Je(U)}).then(()=>{U=[];for(const m of Te)if(m.beforeEnter)if(mt(m.beforeEnter))for(const _ of m.beforeEnter)U.push(Zt(_,q,F));else U.push(Zt(m.beforeEnter,q,F));return U.push(A),Je(U)}).then(()=>(q.matched.forEach(m=>m.enterCallbacks={}),U=Co(Te,"beforeRouteEnter",q,F,V),U.push(A),Je(U))).then(()=>{U=[];for(const m of l.list())U.push(Zt(m,q,F));return U.push(A),Je(U)}).catch(m=>xt(m,8)?m:Promise.reject(m))}function C(q,F,U){s.list().forEach(X=>V(()=>X(q,F,U)))}function v(q,F,U,X,ce){const Te=I(q,F);if(Te)return Te;const A=F===Ot,m=ba?history.state:{};U&&(X||A?o.replace(q.fullPath,ue({scroll:A&&m&&m.scroll},ce)):o.push(q.fullPath,ce)),c.value=q,Ye(q,F,U,A),Se()}let R;function J(){R||(R=o.listen((q,F,U)=>{if(!It.listening)return;const X=x(q),ce=K(X);if(ce){y(ue(ce,{replace:!0,force:!0}),X).catch(Wa);return}p=X;const Te=c.value;ba&&Hp(Er(Te.fullPath,U.delta),lo()),w(X,Te).catch(A=>xt(A,12)?A:xt(A,2)?(y(ue(E(A.to),{force:!0}),X).then(m=>{xt(m,20)&&!U.delta&&U.type===rn.pop&&o.go(-1,!1)}).catch(Wa),Promise.reject()):(U.delta&&o.go(-U.delta,!1),$(A,X,Te))).then(A=>{A=A||v(X,Te,!1),A&&(U.delta&&!xt(A,8)?o.go(-U.delta,!1):U.type===rn.pop&&xt(A,20)&&o.go(-1,!1)),C(X,Te,A)}).catch(Wa)}))}let ne=Ha(),D=Ha(),Q;function $(q,F,U){Se(q);const X=D.list();return X.length?X.forEach(ce=>ce(q,F,U)):console.error(q),Promise.reject(q)}function Ie(){return Q&&c.value!==Ot?Promise.resolve():new Promise((q,F)=>{ne.add([q,F])})}function Se(q){return Q||(Q=!q,J(),ne.list().forEach(([F,U])=>q?U(q):F()),ne.reset()),q}function Ye(q,F,U,X){const{scrollBehavior:ce}=e;if(!ba||!ce)return Promise.resolve();const Te=!U&&Np(Er(q.fullPath,0))||(X||!U)&&history.state&&history.state.scroll||null;return hn().then(()=>ce(q,F,Te)).then(A=>A&&Vp(A)).catch(A=>$(A,q,F))}const He=q=>o.go(q);let Dt;const St=new Set,It={currentRoute:c,listening:!0,addRoute:f,removeRoute:b,clearRoutes:t.clearRoutes,hasRoute:k,getRoutes:g,resolve:x,options:e,push:T,replace:N,go:He,back:()=>He(-1),forward:()=>He(1),beforeEach:r.add,beforeResolve:l.add,afterEach:s.add,onError:D.add,isReady:Ie,install(q){const F=this;q.component("RouterLink",pd),q.component("RouterView",ud),q.config.globalProperties.$router=F,Object.defineProperty(q.config.globalProperties,"$route",{enumerable:!0,get:()=>Z(c)}),ba&&!Dt&&c.value===Ot&&(Dt=!0,T(o.location).catch(ce=>{}));const U={};for(const ce in Ot)Object.defineProperty(U,ce,{get:()=>c.value[ce],enumerable:!0});q.provide(io,F),q.provide(b0,Pl(U)),q.provide(Qo,c);const X=q.unmount;St.add(q),q.unmount=function(){St.delete(q),St.size<1&&(p=Ot,R&&R(),R=null,c.value=Ot,Dt=!1,Q=!1),X()}}};function Je(q){return q.reduce((F,U)=>F.then(()=>V(U)),Promise.resolve())}return It}function fd(e,t){const a=[],n=[],o=[],r=Math.max(t.matched.length,e.matched.length);for(let l=0;l<r;l++){const s=t.matched[l];s&&(e.matched.find(p=>ya(p,s))?n.push(s):a.push(s));const c=e.matched[l];c&&(t.matched.find(p=>ya(p,c))||o.push(c))}return[a,n,o]}function In(){return Ve(io)}function Ca(e){return Ve(b0)}var _0=Symbol(""),ft=()=>{const e=Ve(_0);if(!e)throw new Error("useClientData() is called without provider.");return e},Id=()=>ft().pageComponent,so=()=>ft().pageData,Aa=()=>ft().pageFrontmatter,bd=()=>ft().pageHead,g0=()=>ft().pageLang,_d=()=>ft().pageLayout,T0=()=>ft().routeLocale,co=()=>ft().routePath,gd=()=>ft().routes,Td=()=>ft().siteData,Dn=ge([]),bn=e=>{Dn.value.push(e),no(()=>{Dn.value=Dn.value.filter(t=>t!==e)})},vd=Symbol(""),Yo=ge(hp),Ma=ge(Ap),Ni=(e,t)=>{const a=ap(e,t);if(Ma.value[a])return a;const n=encodeURI(a);if(Ma.value[n])return n;const o=Yo.value[a]||Yo.value[n];return o||a},pa=(e,t)=>{const{pathname:a,hashAndQueries:n}=xi(e),o=Ni(a,t),r=o+n;return Ma.value[o]?{...Ma.value[o],path:r,notFound:!1}:{...Ma.value["/404.html"],path:r,notFound:!0}},kd=(e,t)=>{const{pathname:a,hashAndQueries:n}=xi(e);return Ni(a,t)+n},Md=e=>{if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget){const t=e.currentTarget.getAttribute("target");if(t!=null&&t.match(/\b_blank\b/i))return}return e.preventDefault(),!0}},za=de({name:"RouteLink",props:{to:{type:String,required:!0},active:Boolean,activeClass:{type:String,default:"route-link-active"}},slots:Object,setup(e,{slots:t}){const a=In(),n=Ca(),o=z(()=>e.to.startsWith("#")||e.to.startsWith("?")?e.to:`/ai-reading-daily/${kd(e.to,n.path).substring(1)}`);return()=>Y("a",{class:["route-link",{[e.activeClass]:e.active}],href:o.value,onClick:(r={})=>{Md(r)&&a.push(e.to).catch()}},t.default())}}),xd=de({name:"AutoLink",props:{config:{type:Object,required:!0}},slots:Object,setup(e,{slots:t}){const a=Dl(e,"config"),n=Ca(),o=Td(),r=z(()=>mn(a.value.link)),l=z(()=>a.value.target||(r.value?"_blank":void 0)),s=z(()=>l.value==="_blank"),c=z(()=>!r.value&&!s.value),p=z(()=>a.value.rel||(s.value?"noopener noreferrer":null)),d=z(()=>a.value.ariaLabel??a.value.text),h=z(()=>{if(a.value.exact)return!1;const f=Object.keys(o.value.locales);return f.length?f.every(b=>b!==a.value.link):a.value.link!=="/"}),u=z(()=>c.value?a.value.activeMatch?(a.value.activeMatch instanceof RegExp?a.value.activeMatch:new RegExp(a.value.activeMatch,"u")).test(n.path):h.value?n.path.startsWith(a.value.link):n.path===a.value.link:!1);return()=>{const{before:f,after:b,default:g}=t,k=(g==null?void 0:g(a.value))??[f==null?void 0:f(a.value),a.value.text,b==null?void 0:b(a.value)];return c.value?Y(za,{class:"auto-link",to:a.value.link,active:u.value,"aria-label":d.value},()=>k):Y("a",{class:"auto-link external-link",href:a.value.link,"aria-label":d.value,rel:p.value,target:l.value},k)}}}),v0=de({name:"ClientOnly",setup(e,t){const a=Ke(!1);return rt(()=>{a.value=!0}),()=>{var n,o;return a.value?(o=(n=t.slots).default)==null?void 0:o.call(n):null}}}),En=e=>{Dn.value.forEach(t=>t(e))},k0=de({name:"Content",props:{path:{type:String,required:!1,default:""}},setup(e){const t=Id(),a=z(()=>{if(!e.path)return t.value;const o=pa(e.path);return Ts(async()=>o.loader().then(({comp:r})=>r))}),n=Aa();return Qe(n,()=>{En("updated")},{deep:!0,flush:"post"}),()=>Y(a.value,{onVnodeMounted:()=>{En("mounted")},onVnodeUpdated:()=>{En("updated")},onVnodeBeforeUnmount:()=>{En("beforeUnmount")}})}}),Ed="Layout",Od="en-US",Xt=sa({resolveLayouts:e=>e.reduce((t,a)=>({...t,...a.layouts}),{}),resolvePageHead:(e,t,a)=>{const n=ht(t.description)?t.description:a.description,o=[...Array.isArray(t.head)?t.head:[],...a.head,["title",{},e],["meta",{name:"description",content:n}]];return sp(o)},resolvePageHeadTitle:(e,t)=>[e.title,t.title].filter(a=>!!a).join(" | "),resolvePageLang:(e,t)=>e.lang||t.lang||Od,resolvePageLayout:(e,t)=>{const a=ht(e.frontmatter.layout)?e.frontmatter.layout:Ed;if(!t[a])throw new Error(`[vuepress] Cannot resolve layout: ${a}`);return t[a]},resolveRouteLocale:(e,t)=>np(e,decodeURI(t)),resolveSiteLocaleData:({base:e,locales:t,...a},n)=>{var o;return{...a,...t[n],head:[...((o=t[n])==null?void 0:o.head)??[],...a.head]}}}),wt=(e={})=>e,M0=e=>fn(e)?e:`/ai-reading-daily/${Oi(e)}`,yd=Object.defineProperty,qd=(e,t)=>{for(var a in t)yd(e,a,{get:t[a],enumerable:!0})},Rd={};qd(Rd,{COMPONENT_STATE_TYPE:()=>Pd,INSPECTOR_ID:()=>Ld,INSPECTOR_LABEL:()=>Cd,INSPECTOR_NODES:()=>zd,INSPECTOR_STATE_SECTION_NAME:()=>wd,PLUGIN_ID:()=>Gi,PLUGIN_LABEL:()=>x0});var Gi="org.vuejs.vuepress",x0="VuePress",Pd=x0,Ld=Gi,Cd=x0,Gr={id:"INTERNAL",label:"Internal",keys:["layouts","routes","redirects"]},Zr={id:"SITE",label:"Site",keys:["siteData","siteLocaleData"]},jr={id:"ROUTE",label:"Route",keys:["routePath","routeLocale"]},Ur={id:"PAGE",label:"Page",keys:["pageData","pageFrontmatter","pageLang","pageHead","pageHeadTitle","pageLayout","pageComponent"]},zd={[Gr.id]:Gr,[Zr.id]:Zr,[jr.id]:jr,[Ur.id]:Ur},wd="State";function E0(e){return ul()?(L2(e),!0):!1}const xa=new WeakMap,Zi=(...e)=>{var t;const a=e[0],n=(t=ha())==null?void 0:t.proxy;if(n==null&&!ei())throw new Error("injectLocal must be called in setup");return n&&xa.has(n)&&a in xa.get(n)?xa.get(n)[a]:Ve(...e)};function Dd(e,t){var a;const n=(a=ha())==null?void 0:a.proxy;if(n==null)throw new Error("provideLocal must be called in setup");xa.has(n)||xa.set(n,Object.create(null));const o=xa.get(n);return o[e]=t,$t(e,t)}const O0=typeof window<"u"&&typeof document<"u";typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope;const Sd=Object.prototype.toString,Vd=e=>Sd.call(e)==="[object Object]",da=()=>{};function Hd(...e){if(e.length!==1)return Dl(...e);const t=e[0];return typeof t=="function"?La(zl(()=>({get:t,set:da}))):Ke(t)}function y0(e,t){function a(...n){return new Promise((o,r)=>{Promise.resolve(e(()=>t.apply(this,n),{fn:t,thisArg:this,args:n})).then(o).catch(r)})}return a}const ji=e=>e();function Nd(e,t={}){let a,n,o=da;const r=c=>{clearTimeout(c),o(),o=da};let l;return c=>{const p=Ee(e),d=Ee(t.maxWait);return a&&r(a),p<=0||d!==void 0&&d<=0?(n&&(r(n),n=null),Promise.resolve(c())):new Promise((h,u)=>{o=t.rejectOnCancel?u:h,l=c,d&&!n&&(n=setTimeout(()=>{a&&r(a),n=null,h(l())},d)),a=setTimeout(()=>{n&&r(n),n=null,h(c())},p)})}}function Gd(...e){let t=0,a,n=!0,o=da,r,l,s,c,p;!Le(e[0])&&typeof e[0]=="object"?{delay:l,trailing:s=!0,leading:c=!0,rejectOnCancel:p=!1}=e[0]:[l,s=!0,c=!0,p=!1]=e;const d=()=>{a&&(clearTimeout(a),a=void 0,o(),o=da)};return u=>{const f=Ee(l),b=Date.now()-t,g=()=>r=u();return d(),f<=0?(t=Date.now(),g()):(b>f&&(c||!n)?(t=Date.now(),g()):s&&(r=new Promise((k,x)=>{o=p?x:k,a=setTimeout(()=>{t=Date.now(),n=!0,k(g()),d()},Math.max(0,f-b))})),!c&&!a&&(a=setTimeout(()=>n=!0,f)),n=!1,r)}}function Zd(e=ji,t={}){const{initialState:a="active"}=t,n=Hd(a==="active");function o(){n.value=!1}function r(){n.value=!0}const l=(...s)=>{n.value&&e(...s)};return{isActive:La(n),pause:o,resume:r,eventFilter:l}}function jd(e){let t;function a(){return t||(t=e()),t}return a.reset=async()=>{const n=t;t=void 0,n&&await n},a}function $r(e){return e.endsWith("rem")?Number.parseFloat(e)*16:Number.parseFloat(e)}function Sn(e){return Array.isArray(e)?e:[e]}function Ud(e){return ha()}function Ui(e,t=200,a={}){return y0(Nd(t,a),e)}function $d(e,t=200,a=!1,n=!0,o=!1){return y0(Gd(t,a,n,o),e)}function Bd(e,t,a={}){const{eventFilter:n=ji,...o}=a;return Qe(e,y0(n,t),o)}function Fd(e,t,a={}){const{eventFilter:n,initialState:o="active",...r}=a,{eventFilter:l,pause:s,resume:c,isActive:p}=Zd(n,{initialState:o});return{stop:Bd(e,t,{...r,eventFilter:l}),pause:s,resume:c,isActive:p}}function po(e,t=!0,a){Ud()?rt(e,a):t?e():hn(e)}function Wd(e,t,a={}){const{immediate:n=!0,immediateCallback:o=!1}=a,r=ge(!1);let l=null;function s(){l&&(clearTimeout(l),l=null)}function c(){r.value=!1,s()}function p(...d){o&&e(),s(),r.value=!0,l=setTimeout(()=>{r.value=!1,l=null,e(...d)},Ee(t))}return n&&(r.value=!0,O0&&p()),E0(c),{isPending:J2(r),start:p,stop:c}}function q0(e=!1,t={}){const{truthyValue:a=!0,falsyValue:n=!1}=t,o=Le(e),r=ge(e);function l(s){if(arguments.length)return r.value=s,r.value;{const c=Ee(a);return r.value=r.value===c?Ee(n):c,r.value}}return o?l:[r,l]}function R0(e,t,a){return Qe(e,t,{...a,immediate:!0})}const Lt=O0?window:void 0,$i=O0?window.navigator:void 0;function jt(e){var t;const a=Ee(e);return(t=a==null?void 0:a.$el)!=null?t:a}function Ue(...e){const t=[],a=()=>{t.forEach(s=>s()),t.length=0},n=(s,c,p,d)=>(s.addEventListener(c,p,d),()=>s.removeEventListener(c,p,d)),o=z(()=>{const s=Sn(Ee(e[0])).filter(c=>c!=null);return s.every(c=>typeof c!="string")?s:void 0}),r=R0(()=>{var s,c;return[(c=(s=o.value)==null?void 0:s.map(p=>jt(p)))!=null?c:[Lt].filter(p=>p!=null),Sn(Ee(o.value?e[1]:e[0])),Sn(Z(o.value?e[2]:e[1])),Ee(o.value?e[3]:e[2])]},([s,c,p,d])=>{if(a(),!(s!=null&&s.length)||!(c!=null&&c.length)||!(p!=null&&p.length))return;const h=Vd(d)?{...d}:d;t.push(...s.flatMap(u=>c.flatMap(f=>p.map(b=>n(u,f,b,h)))))},{flush:"post"}),l=()=>{r(),a()};return E0(a),l}function Kd(){const e=ge(!1),t=ha();return t&&rt(()=>{e.value=!0},t),e}function ho(e){const t=Kd();return z(()=>(t.value,!!e()))}const Qd=Symbol("vueuse-ssr-width");function Yd(){const e=ei()?Zi(Qd,null):null;return typeof e=="number"?e:void 0}function P0(e,t={}){const{window:a=Lt,ssrWidth:n=Yd()}=t,o=ho(()=>a&&"matchMedia"in a&&typeof a.matchMedia=="function"),r=ge(typeof n=="number"),l=ge(),s=ge(!1),c=p=>{s.value=p.matches};return tc(()=>{if(r.value){r.value=!o.value;const p=Ee(e).split(",");s.value=p.some(d=>{const h=d.includes("not all"),u=d.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),f=d.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);let b=!!(u||f);return u&&b&&(b=n>=$r(u[1])),f&&b&&(b=n<=$r(f[1])),h?!b:b});return}o.value&&(l.value=a.matchMedia(Ee(e)),s.value=l.value.matches)}),Ue(l,"change",c,{passive:!0}),z(()=>s.value)}function Br(e,t={}){const{controls:a=!1,navigator:n=$i}=t,o=ho(()=>n&&"permissions"in n),r=ge(),l=typeof e=="string"?{name:e}:e,s=ge(),c=()=>{var d,h;s.value=(h=(d=r.value)==null?void 0:d.state)!=null?h:"prompt"};Ue(r,"change",c,{passive:!0});const p=jd(async()=>{if(o.value){if(!r.value)try{r.value=await n.permissions.query(l)}catch{r.value=void 0}finally{c()}if(a)return he(r.value)}});return p(),a?{state:s,isSupported:o,query:p}:s}function Jd(e={}){const{navigator:t=$i,read:a=!1,source:n,copiedDuring:o=1500,legacy:r=!1}=e,l=ho(()=>t&&"clipboard"in t),s=Br("clipboard-read"),c=Br("clipboard-write"),p=z(()=>l.value||r),d=ge(""),h=ge(!1),u=Wd(()=>h.value=!1,o,{immediate:!1});async function f(){let E=!(l.value&&x(s.value));if(!E)try{d.value=await t.clipboard.readText()}catch{E=!0}E&&(d.value=k())}p.value&&a&&Ue(["copy","cut"],f,{passive:!0});async function b(E=Ee(n)){if(p.value&&E!=null){let I=!(l.value&&x(c.value));if(!I)try{await t.clipboard.writeText(E)}catch{I=!0}I&&g(E),d.value=E,h.value=!0,u.start()}}function g(E){const I=document.createElement("textarea");I.value=E??"",I.style.position="absolute",I.style.opacity="0",document.body.appendChild(I),I.select(),document.execCommand("copy"),I.remove()}function k(){var E,I,T;return(T=(I=(E=document==null?void 0:document.getSelection)==null?void 0:E.call(document))==null?void 0:I.toString())!=null?T:""}function x(E){return E==="granted"||E==="prompt"}return{isSupported:p,text:d,copied:h,copy:b}}const On=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},yn="__vueuse_ssr_handlers__",Xd=eh();function eh(){return yn in On||(On[yn]=On[yn]||{}),On[yn]}function th(e,t){return Xd[e]||t}function ah(e){return P0("(prefers-color-scheme: dark)",e)}function nh(e){return e==null?"any":e instanceof Set?"set":e instanceof Map?"map":e instanceof Date?"date":typeof e=="boolean"?"boolean":typeof e=="string"?"string":typeof e=="object"?"object":Number.isNaN(e)?"any":"number"}const oh={boolean:{read:e=>e==="true",write:e=>String(e)},object:{read:e=>JSON.parse(e),write:e=>JSON.stringify(e)},number:{read:e=>Number.parseFloat(e),write:e=>String(e)},any:{read:e=>e,write:e=>String(e)},string:{read:e=>e,write:e=>String(e)},map:{read:e=>new Map(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e.entries()))},set:{read:e=>new Set(JSON.parse(e)),write:e=>JSON.stringify(Array.from(e))},date:{read:e=>new Date(e),write:e=>e.toISOString()}},Fr="vueuse-storage";function L0(e,t,a,n={}){var o;const{flush:r="pre",deep:l=!0,listenToStorageChanges:s=!0,writeDefaults:c=!0,mergeDefaults:p=!1,shallow:d,window:h=Lt,eventFilter:u,onError:f=C=>{console.error(C)},initOnMounted:b}=n,g=(d?ge:Ke)(typeof t=="function"?t():t),k=z(()=>Ee(e));if(!a)try{a=th("getDefaultStorage",()=>{var C;return(C=Lt)==null?void 0:C.localStorage})()}catch(C){f(C)}if(!a)return g;const x=Ee(t),E=nh(x),I=(o=n.serializer)!=null?o:oh[E],{pause:T,resume:N}=Fd(g,()=>y(g.value),{flush:r,deep:l,eventFilter:u});Qe(k,()=>V(),{flush:r}),h&&s&&po(()=>{a instanceof Storage?Ue(h,"storage",V,{passive:!0}):Ue(h,Fr,w),b&&V()}),b||V();function K(C,v){if(h){const R={key:k.value,oldValue:C,newValue:v,storageArea:a};h.dispatchEvent(a instanceof Storage?new StorageEvent("storage",R):new CustomEvent(Fr,{detail:R}))}}function y(C){try{const v=a.getItem(k.value);if(C==null)K(v,null),a.removeItem(k.value);else{const R=I.write(C);v!==R&&(a.setItem(k.value,R),K(v,R))}}catch(v){f(v)}}function M(C){const v=C?C.newValue:a.getItem(k.value);if(v==null)return c&&x!=null&&a.setItem(k.value,I.write(x)),x;if(!C&&p){const R=I.read(v);return typeof p=="function"?p(R,x):E==="object"&&!Array.isArray(R)?{...x,...R}:R}else return typeof v!="string"?v:I.read(v)}function V(C){if(!(C&&C.storageArea!==a)){if(C&&C.key==null){g.value=x;return}if(!(C&&C.key!==k.value)){T();try{(C==null?void 0:C.newValue)!==I.write(g.value)&&(g.value=M(C))}catch(v){f(v)}finally{C?hn(N):N()}}}}function w(C){V(C.detail)}return g}function rh(e,t,a={}){const{window:n=Lt,...o}=a;let r;const l=ho(()=>n&&"ResizeObserver"in n),s=()=>{r&&(r.disconnect(),r=void 0)},c=z(()=>{const h=Ee(e);return Array.isArray(h)?h.map(u=>jt(u)):[jt(h)]}),p=Qe(c,h=>{if(s(),l.value&&n){r=new ResizeObserver(t);for(const u of h)u&&r.observe(u,o)}},{immediate:!0,flush:"post"}),d=()=>{s(),p()};return E0(d),{isSupported:l,stop:d}}function lh(e,t={width:0,height:0},a={}){const{window:n=Lt,box:o="content-box"}=a,r=z(()=>{var h,u;return(u=(h=jt(e))==null?void 0:h.namespaceURI)==null?void 0:u.includes("svg")}),l=ge(t.width),s=ge(t.height),{stop:c}=rh(e,([h])=>{const u=o==="border-box"?h.borderBoxSize:o==="content-box"?h.contentBoxSize:h.devicePixelContentBoxSize;if(n&&r.value){const f=jt(e);if(f){const b=f.getBoundingClientRect();l.value=b.width,s.value=b.height}}else if(u){const f=Sn(u);l.value=f.reduce((b,{inlineSize:g})=>b+g,0),s.value=f.reduce((b,{blockSize:g})=>b+g,0)}else l.value=h.contentRect.width,s.value=h.contentRect.height},a);po(()=>{const h=jt(e);h&&(l.value="offsetWidth"in h?h.offsetWidth:t.width,s.value="offsetHeight"in h?h.offsetHeight:t.height)});const p=Qe(()=>jt(e),h=>{l.value=h?t.width:0,s.value=h?t.height:0});function d(){c(),p()}return{width:l,height:s,stop:d}}const Wr=1;function ih(e,t={}){const{throttle:a=0,idle:n=200,onStop:o=da,onScroll:r=da,offset:l={left:0,right:0,top:0,bottom:0},eventListenerOptions:s={capture:!1,passive:!0},behavior:c="auto",window:p=Lt,onError:d=y=>{console.error(y)}}=t,h=ge(0),u=ge(0),f=z({get(){return h.value},set(y){g(y,void 0)}}),b=z({get(){return u.value},set(y){g(void 0,y)}});function g(y,M){var V,w,C,v;if(!p)return;const R=Ee(e);if(!R)return;(C=R instanceof Document?p.document.body:R)==null||C.scrollTo({top:(V=Ee(M))!=null?V:b.value,left:(w=Ee(y))!=null?w:f.value,behavior:Ee(c)});const J=((v=R==null?void 0:R.document)==null?void 0:v.documentElement)||(R==null?void 0:R.documentElement)||R;f!=null&&(h.value=J.scrollLeft),b!=null&&(u.value=J.scrollTop)}const k=ge(!1),x=sa({left:!0,right:!1,top:!0,bottom:!1}),E=sa({left:!1,right:!1,top:!1,bottom:!1}),I=y=>{k.value&&(k.value=!1,E.left=!1,E.right=!1,E.top=!1,E.bottom=!1,o(y))},T=Ui(I,a+n),N=y=>{var M;if(!p)return;const V=((M=y==null?void 0:y.document)==null?void 0:M.documentElement)||(y==null?void 0:y.documentElement)||jt(y),{display:w,flexDirection:C,direction:v}=getComputedStyle(V),R=v==="rtl"?-1:1,J=V.scrollLeft;E.left=J<h.value,E.right=J>h.value;const ne=Math.abs(J*R)<=(l.left||0),D=Math.abs(J*R)+V.clientWidth>=V.scrollWidth-(l.right||0)-Wr;w==="flex"&&C==="row-reverse"?(x.left=D,x.right=ne):(x.left=ne,x.right=D),h.value=J;let Q=V.scrollTop;y===p.document&&!Q&&(Q=p.document.body.scrollTop),E.top=Q<u.value,E.bottom=Q>u.value;const $=Math.abs(Q)<=(l.top||0),Ie=Math.abs(Q)+V.clientHeight>=V.scrollHeight-(l.bottom||0)-Wr;w==="flex"&&C==="column-reverse"?(x.top=Ie,x.bottom=$):(x.top=$,x.bottom=Ie),u.value=Q},K=y=>{var M;if(!p)return;const V=(M=y.target.documentElement)!=null?M:y.target;N(V),k.value=!0,T(y),r(y)};return Ue(e,"scroll",a?$d(K,a,!0,!1):K,s),po(()=>{try{const y=Ee(e);if(!y)return;N(y)}catch(y){d(y)}}),Ue(e,"scrollend",I,s),{x:f,y:b,isScrolling:k,arrivedState:x,directions:E,measure(){const y=Ee(e);p&&y&&N(y)}}}function sh(e={}){const{window:t=Lt,...a}=e;return ih(t,a)}function ch(e={}){const{window:t=Lt,initialWidth:a=Number.POSITIVE_INFINITY,initialHeight:n=Number.POSITIVE_INFINITY,listenOrientation:o=!0,includeScrollbar:r=!0,type:l="inner"}=e,s=ge(a),c=ge(n),p=()=>{if(t)if(l==="outer")s.value=t.outerWidth,c.value=t.outerHeight;else if(l==="visual"&&t.visualViewport){const{width:h,height:u,scale:f}=t.visualViewport;s.value=Math.round(h*f),c.value=Math.round(u*f)}else r?(s.value=t.innerWidth,c.value=t.innerHeight):(s.value=t.document.documentElement.clientWidth,c.value=t.document.documentElement.clientHeight)};p(),po(p);const d={passive:!0};if(Ue("resize",p,d),t&&l==="visual"&&t.visualViewport&&Ue(t.visualViewport,"resize",p,d),o){const h=P0("(orientation: portrait)");Qe(h,()=>p())}return{width:s,height:c}}const Kr=async(e,t)=>{const{path:a,query:n}=e.currentRoute.value,{scrollBehavior:o}=e.options;e.options.scrollBehavior=void 0,await e.replace({path:a,query:n,hash:t}),e.options.scrollBehavior=o},ph=({headerLinkSelector:e,headerAnchorSelector:t,delay:a,offset:n=5})=>{const o=In();Ue("scroll",Ui(()=>{var b,g;const l=Math.max(window.scrollY,document.documentElement.scrollTop,document.body.scrollTop);if(Math.abs(l-0)<n){Kr(o,"");return}const c=window.innerHeight+l,p=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight),d=Math.abs(p-c)<n,h=Array.from(document.querySelectorAll(e)),f=Array.from(document.querySelectorAll(t)).filter(k=>h.some(x=>x.hash===k.hash));for(let k=0;k<f.length;k++){const x=f[k],E=f[k+1],I=l>=(((b=x.parentElement)==null?void 0:b.offsetTop)??0)-n,T=!E||l<(((g=E.parentElement)==null?void 0:g.offsetTop)??0)-n;if(!(I&&T))continue;const K=decodeURIComponent(o.currentRoute.value.hash),y=decodeURIComponent(x.hash);if(K===y)return;if(d){for(let M=k+1;M<f.length;M++)if(K===decodeURIComponent(f[M].hash))return}Kr(o,y);return}},a))},dh="a.vp-sidebar-item",hh=".header-anchor",Ah=300,uh=5,mh=wt({setup(){ph({headerLinkSelector:dh,headerAnchorSelector:hh,delay:Ah,offset:uh})}}),fh=Object.freeze(Object.defineProperty({__proto__:null,default:mh},Symbol.toStringTag,{value:"Module"})),Bi=[...new Array(6)].map((e,t)=>`[vp-content] h${t+1}`).join(","),Ih=(e,t=2)=>{if(t===!1)return[];const[a,n]=typeof t=="number"?[t,t]:t==="deep"?[2,6]:t,o=e.filter(l=>l.level>=a&&l.level<=n),r=[];e:for(let l=0;l<o.length;l++){const s=o[l];if(l===0)r.push(s);else{for(let c=l-1;c>=0;c--){const p=o[c];if(p.level<s.level){p.children.push(s);continue e}}r.push(s)}}return r},bh=(e,t=[])=>{let a;if(t.length){const n=e.cloneNode(!0);n.querySelectorAll(t.join(",")).forEach(o=>{o.remove()}),a=n.textContent||""}else a=e.textContent||"";return a.trim()},_h=(e=Bi,t=[])=>Array.from(document.querySelectorAll(e)).filter(a=>a.id&&a.hasChildNodes()).map(a=>({element:a,title:bh(a,t),link:`#${a.id}`,slug:a.id,level:Number(a.tagName[1]),children:[]})),gh=({selector:e=Bi,levels:t=2,ignore:a=[]}={})=>Ih(_h(e,a),t),Fi=(e,t)=>{var n;const a=(n=ha())==null?void 0:n.appContext.components;return a?e in a||Xe(e)in a||cn(Xe(e))in a:!1},C0=e=>{const t=T0();return z(()=>Ee(e)[t.value]??{})},Th=()=>{const e=gd();return z(()=>Object.keys(e.value))},vh=e=>typeof e<"u",Wi=(e,t)=>ht(e)&&e.startsWith(t),{keys:kh}=Object,Ki=e=>Wi(e,"/")&&e[1]!=="/",Qi=e=>!ep(e)&&!mn(e);var Mh={"/":{backToTop:"返回顶部"}};const xh=de({name:"BackToTop",setup(){const e=Aa(),t=C0(Mh),a=ge(),{height:n}=lh(a),{height:o}=ch(),{y:r}=sh(),l=z(()=>(e.value.backToTop??!0)&&r.value>100),s=z(()=>r.value/(n.value-o.value)*100);return rt(()=>{a.value=document.body}),()=>Y(m0,{name:"back-to-top"},()=>l.value?Y("button",{type:"button",class:"vp-back-to-top-button","aria-label":t.value.backToTop,onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[Y("span",{class:"vp-scroll-progress",role:"progressbar","aria-labelledby":"loadinglabel","aria-valuenow":s.value},Y("svg",Y("circle",{cx:"26",cy:"26",r:"24",fill:"none",stroke:"currentColor","stroke-width":"4","stroke-dasharray":`${Math.PI*s.value*.48} ${Math.PI*(100-s.value)*.48}`}))),Y("div",{class:"back-to-top-icon"})]):null)}}),Eh=wt({rootComponents:[xh]}),Oh=Object.freeze(Object.defineProperty({__proto__:null,default:Eh},Symbol.toStringTag,{value:"Module"})),yh=/language-(shellscript|shell|bash|sh|zsh)/,qh=({duration:e=2e3,locales:t,selector:a,showInMobile:n,ignoreSelector:o=[],transform:r})=>{const l=P0("(max-width: 419px)"),s=z(()=>!l.value||n),c=C0(t),p=b=>{var k;if(b.hasAttribute("copy-code"))return;const g=document.createElement("button");g.type="button",g.classList.add("vp-copy-code-button"),g.setAttribute("aria-label",c.value.copy),g.setAttribute("data-copied",c.value.copied),(k=b.parentElement)==null||k.insertBefore(g,b),b.setAttribute("copy-code","")},d=()=>{document.body.classList.toggle("no-copy-code",!s.value),s.value&&document.querySelectorAll(a.join(",")).forEach(p)};R0(s,d,{flush:"post"}),bn(b=>{b!=="beforeUnmount"&&d()});const{copy:h}=Jd({legacy:!0}),u=new WeakMap,f=async(b,g,k)=>{const x=g.cloneNode(!0);o.length&&x.querySelectorAll(o.join(",")).forEach(T=>{T.remove()}),r&&r(x);let E=x.textContent||"";if(yh.test(b.className)&&(E=E.replace(/^ *(\$|>) /gm,"")),await h(E),e<=0)return;k.classList.add("copied"),clearTimeout(u.get(k));const I=setTimeout(()=>{k.classList.remove("copied"),k.blur(),u.delete(k)},e);u.set(k,I)};Ue("click",b=>{const g=b.target;if(s.value&&g.matches('div[class*="language-"] > button.vp-copy-code-button')){const k=g.parentElement,x=g.nextElementSibling;if(!k||!x)return;f(k,x,g)}})};var Rh=[],Ph={"/":{copy:"复制代码",copied:"已复制"}},Lh=['[vp-content] div[class*="language-"] pre'];const Ch=wt({setup:()=>{qh({selector:Lh,ignoreSelector:Rh,locales:Ph,duration:2e3,showInMobile:!1})}}),zh=Object.freeze(Object.defineProperty({__proto__:null,default:Ch},Symbol.toStringTag,{value:"Module"})),wh=wt({setup(){Ue("beforeprint",()=>{document.querySelectorAll("details").forEach(e=>{e.open=!0})})}}),Dh=Object.freeze(Object.defineProperty({__proto__:null,default:wh},Symbol.toStringTag,{value:"Module"}));var Qr={provider:"github",pattern:{commit:":repo/commit/:hash",issue:":repo/issues/:issue",tag:":repo/releases/tag/:tag"},repo:""};const Yr=typeof Qr>"u"?{}:Qr,Sh=(e,t)=>!e||fn(e)?e:t==="github"?`https://github.com/${e}`:t==="gitee"?`https://gitee.com/${e}`:e,Vh=/#(\d+)/g,Hh=(e=!0)=>{const t=Aa(),a=g0(),n=so(),{pattern:o={},provider:r}=Yr,l=Sh(Yr.repo,r);return z(()=>{var c;if(t.value.changelog===!1||!Ee(e))return[];const s=new Intl.DateTimeFormat(a.value,{dateStyle:"short"});return(((c=n.value.git)==null?void 0:c.changelog)??[]).map(p=>{const d={date:s.format(p.time),...p};return o.issue&&l&&(d.message=d.message.replace(Vh,(h,u)=>`<a href="${o.issue.replace(":issue",u).replace(":repo",l)}" target="_blank" rel="noopener noreferrer">${h}</a>`)),o.commit&&l&&(d.commitUrl=o.commit.replace(":hash",d.hash).replace(":repo",l)),o.tag&&l&&d.tag&&(d.tagUrl=o.tag.replace(":tag",d.tag).replace(":repo",l)),d})})},Yi=(e=!0)=>{const t=Aa(),a=so();return z(()=>{var n;return t.value.contributors===!1||!Ee(e)?[]:((n=a.value.git)==null?void 0:n.contributors)??[]})};var Jr={"/":{contributors:"贡献者",changelog:"更新日志",timeOn:"于",viewChangelog:"查看所有更新日志",latestUpdateAt:"最近更新："}};const Nh=typeof Jr>"u"?{}:Jr,z0=()=>C0(Nh),Ji=(e=!0)=>{const t=g0(),a=z0(),n=so();return z(()=>{var s,c,p;if(!Ee(e))return null;const o=((s=n.value.git)==null?void 0:s.updatedTime)??((p=(c=n.value.git)==null?void 0:c.changelog)==null?void 0:p[0].time);if(!o)return null;const r=new Date(o),l=new Intl.DateTimeFormat(t.value,{dateStyle:"short",timeStyle:"short"}).format(o);return{date:r,text:l,iso:r.toISOString(),locale:a.value.latestUpdateAt}})},Xi=({level:e=2,text:t,anchor:a})=>Y(`h${e||2}`,{id:a,tabindex:"-1"},Y("a",{href:`#${a}`,class:"header-anchor"},Y("span",t))),Gh=({name:e,url:t,avatar:a})=>Y(t?"a":"span",{href:t,target:"_blank",rel:"noreferrer",class:"vp-contributor"},[a?Y("img",{src:a,alt:"",class:"vp-contributor-avatar"}):null,Y("span",{class:"vp-contributor-name"},e)]),Zh=de({name:"GitContributors",props:{title:String,headerLevel:{type:Number,default:2}},setup(e){const t=Yi(),a=z0();return()=>t.value.length?[Y(Xi,{level:e.headerLevel,anchor:"doc-contributors",text:e.title||a.value.contributors}),Y("div",{class:"vp-contributors"},t.value.map(n=>Y(Gh,n)))]:null}}),jh=de({name:"GitChangelog",props:{title:String,headerLevel:{type:Number,default:2}},setup(e){const t=Hh(),a=z0(),n=Ji(),[o,r]=q0(),l=()=>Y("div",{class:"vp-changelog-header",onClick:()=>r()},[Y("div",{class:"vp-latest-updated"},[Y("span",{class:"vp-changelog-icon"}),Y("span",{"data-allow-mismatch":""},n.value.text)]),Y("div",[Y("span",{class:"vp-changelog-menu-icon"}),Y("span",a.value.viewChangelog)])]),s=({item:p})=>Y("li",{class:"vp-changelog-item-tag"},Y("div",[Y("a",{class:"vp-changelog-tag"},Y("code",p.tag)),Y("span",{class:"vp-changelog-date","data-allow-mismatch":""},[a.value.timeOn," ",Y("time",{datetime:new Date(p.time).toISOString()},p.date)])])),c=({item:p})=>Y("li",{class:"vp-changelog-item-commit"},[Y(p.commitUrl?"a":"span",{class:"vp-changelog-hash",href:p.commitUrl,target:"_blank",rel:"noreferrer"},[Y("code",p.hash.slice(0,5))]),Y("span",{class:"vp-changelog-divider"},"-"),Y("span",{class:"vp-changelog-message",innerHTML:p.message}),Y("span",{class:"vp-changelog-date","data-allow-mismatch":""},[a.value.timeOn||"on"," ",Y("time",{datetime:new Date(p.time).toISOString()},p.date)])]);return()=>t.value.length?[Y(Xi,{level:e.headerLevel,anchor:"doc-changelog",text:e.title||a.value.changelog}),Y("div",{class:["vp-changelog-wrapper",{active:o.value}]},[Y(l),Y("ul",{class:"vp-changelog-list"},[t.value.map(p=>p.tag?Y(s,{item:p,key:p.tag}):Y(c,{item:p,key:p.hash}))])])]:null}}),Uh={enhance:({app:e})=>{e.component("GitContributors",Zh),e.component("GitChangelog",jh)}},$h=Object.freeze(Object.defineProperty({__proto__:null,default:Uh},Symbol.toStringTag,{value:"Module"}));/*! medium-zoom 1.1.0 | MIT License | https://github.com/francoischalifour/medium-zoom */var ta=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},qn=function(t){return t.tagName==="IMG"},Bh=function(t){return NodeList.prototype.isPrototypeOf(t)},Vn=function(t){return t&&t.nodeType===1},Xr=function(t){var a=t.currentSrc||t.src;return a.substr(-4).toLowerCase()===".svg"},el=function(t){try{return Array.isArray(t)?t.filter(qn):Bh(t)?[].slice.call(t).filter(qn):Vn(t)?[t].filter(qn):typeof t=="string"?[].slice.call(document.querySelectorAll(t)).filter(qn):[]}catch{throw new TypeError(`The provided selector is invalid.
Expects a CSS selector, a Node element, a NodeList or an array.
See: https://github.com/francoischalifour/medium-zoom`)}},Fh=function(t){var a=document.createElement("div");return a.classList.add("medium-zoom-overlay"),a.style.background=t,a},Wh=function(t){var a=t.getBoundingClientRect(),n=a.top,o=a.left,r=a.width,l=a.height,s=t.cloneNode(),c=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,p=window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0;return s.removeAttribute("id"),s.style.position="absolute",s.style.top=n+c+"px",s.style.left=o+p+"px",s.style.width=r+"px",s.style.height=l+"px",s.style.transform="",s},fa=function(t,a){var n=ta({bubbles:!1,cancelable:!1,detail:void 0},a);if(typeof window.CustomEvent=="function")return new CustomEvent(t,n);var o=document.createEvent("CustomEvent");return o.initCustomEvent(t,n.bubbles,n.cancelable,n.detail),o},Kh=function e(t){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=window.Promise||function(v){function R(){}v(R,R)},o=function(v){var R=v.target;if(R===V){b();return}I.indexOf(R)!==-1&&g({target:R})},r=function(){if(!(N||!M.original)){var v=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0;Math.abs(K-v)>y.scrollOffset&&setTimeout(b,150)}},l=function(v){var R=v.key||v.keyCode;(R==="Escape"||R==="Esc"||R===27)&&b()},s=function(){var v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},R=v;if(v.background&&(V.style.background=v.background),v.container&&v.container instanceof Object&&(R.container=ta({},y.container,v.container)),v.template){var J=Vn(v.template)?v.template:document.querySelector(v.template);R.template=J}return y=ta({},y,R),I.forEach(function(ne){ne.dispatchEvent(fa("medium-zoom:update",{detail:{zoom:w}}))}),w},c=function(){var v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return e(ta({},y,v))},p=function(){for(var v=arguments.length,R=Array(v),J=0;J<v;J++)R[J]=arguments[J];var ne=R.reduce(function(D,Q){return[].concat(D,el(Q))},[]);return ne.filter(function(D){return I.indexOf(D)===-1}).forEach(function(D){I.push(D),D.classList.add("medium-zoom-image")}),T.forEach(function(D){var Q=D.type,$=D.listener,Ie=D.options;ne.forEach(function(Se){Se.addEventListener(Q,$,Ie)})}),w},d=function(){for(var v=arguments.length,R=Array(v),J=0;J<v;J++)R[J]=arguments[J];M.zoomed&&b();var ne=R.length>0?R.reduce(function(D,Q){return[].concat(D,el(Q))},[]):I;return ne.forEach(function(D){D.classList.remove("medium-zoom-image"),D.dispatchEvent(fa("medium-zoom:detach",{detail:{zoom:w}}))}),I=I.filter(function(D){return ne.indexOf(D)===-1}),w},h=function(v,R){var J=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return I.forEach(function(ne){ne.addEventListener("medium-zoom:"+v,R,J)}),T.push({type:"medium-zoom:"+v,listener:R,options:J}),w},u=function(v,R){var J=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return I.forEach(function(ne){ne.removeEventListener("medium-zoom:"+v,R,J)}),T=T.filter(function(ne){return!(ne.type==="medium-zoom:"+v&&ne.listener.toString()===R.toString())}),w},f=function(){var v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},R=v.target,J=function(){var D={width:document.documentElement.clientWidth,height:document.documentElement.clientHeight,left:0,top:0,right:0,bottom:0},Q=void 0,$=void 0;if(y.container)if(y.container instanceof Object)D=ta({},D,y.container),Q=D.width-D.left-D.right-y.margin*2,$=D.height-D.top-D.bottom-y.margin*2;else{var Ie=Vn(y.container)?y.container:document.querySelector(y.container),Se=Ie.getBoundingClientRect(),Ye=Se.width,He=Se.height,Dt=Se.left,St=Se.top;D=ta({},D,{width:Ye,height:He,left:Dt,top:St})}Q=Q||D.width-y.margin*2,$=$||D.height-y.margin*2;var It=M.zoomedHd||M.original,Je=Xr(It)?Q:It.naturalWidth||Q,q=Xr(It)?$:It.naturalHeight||$,F=It.getBoundingClientRect(),U=F.top,X=F.left,ce=F.width,Te=F.height,A=Math.min(Math.max(ce,Je),Q)/ce,m=Math.min(Math.max(Te,q),$)/Te,_=Math.min(A,m),P=(-X+(Q-ce)/2+y.margin+D.left)/_,O=(-U+($-Te)/2+y.margin+D.top)/_,L="scale("+_+") translate3d("+P+"px, "+O+"px, 0)";M.zoomed.style.transform=L,M.zoomedHd&&(M.zoomedHd.style.transform=L)};return new n(function(ne){if(R&&I.indexOf(R)===-1){ne(w);return}var D=function Ye(){N=!1,M.zoomed.removeEventListener("transitionend",Ye),M.original.dispatchEvent(fa("medium-zoom:opened",{detail:{zoom:w}})),ne(w)};if(M.zoomed){ne(w);return}if(R)M.original=R;else if(I.length>0){var Q=I;M.original=Q[0]}else{ne(w);return}if(M.original.dispatchEvent(fa("medium-zoom:open",{detail:{zoom:w}})),K=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,N=!0,M.zoomed=Wh(M.original),document.body.appendChild(V),y.template){var $=Vn(y.template)?y.template:document.querySelector(y.template);M.template=document.createElement("div"),M.template.appendChild($.content.cloneNode(!0)),document.body.appendChild(M.template)}if(M.original.parentElement&&M.original.parentElement.tagName==="PICTURE"&&M.original.currentSrc&&(M.zoomed.src=M.original.currentSrc),document.body.appendChild(M.zoomed),window.requestAnimationFrame(function(){document.body.classList.add("medium-zoom--opened")}),M.original.classList.add("medium-zoom-image--hidden"),M.zoomed.classList.add("medium-zoom-image--opened"),M.zoomed.addEventListener("click",b),M.zoomed.addEventListener("transitionend",D),M.original.getAttribute("data-zoom-src")){M.zoomedHd=M.zoomed.cloneNode(),M.zoomedHd.removeAttribute("srcset"),M.zoomedHd.removeAttribute("sizes"),M.zoomedHd.removeAttribute("loading"),M.zoomedHd.src=M.zoomed.getAttribute("data-zoom-src"),M.zoomedHd.onerror=function(){clearInterval(Ie),console.warn("Unable to reach the zoom image target "+M.zoomedHd.src),M.zoomedHd=null,J()};var Ie=setInterval(function(){M.zoomedHd.complete&&(clearInterval(Ie),M.zoomedHd.classList.add("medium-zoom-image--opened"),M.zoomedHd.addEventListener("click",b),document.body.appendChild(M.zoomedHd),J())},10)}else if(M.original.hasAttribute("srcset")){M.zoomedHd=M.zoomed.cloneNode(),M.zoomedHd.removeAttribute("sizes"),M.zoomedHd.removeAttribute("loading");var Se=M.zoomedHd.addEventListener("load",function(){M.zoomedHd.removeEventListener("load",Se),M.zoomedHd.classList.add("medium-zoom-image--opened"),M.zoomedHd.addEventListener("click",b),document.body.appendChild(M.zoomedHd),J()})}else J()})},b=function(){return new n(function(v){if(N||!M.original){v(w);return}var R=function J(){M.original.classList.remove("medium-zoom-image--hidden"),document.body.removeChild(M.zoomed),M.zoomedHd&&document.body.removeChild(M.zoomedHd),document.body.removeChild(V),M.zoomed.classList.remove("medium-zoom-image--opened"),M.template&&document.body.removeChild(M.template),N=!1,M.zoomed.removeEventListener("transitionend",J),M.original.dispatchEvent(fa("medium-zoom:closed",{detail:{zoom:w}})),M.original=null,M.zoomed=null,M.zoomedHd=null,M.template=null,v(w)};N=!0,document.body.classList.remove("medium-zoom--opened"),M.zoomed.style.transform="",M.zoomedHd&&(M.zoomedHd.style.transform=""),M.template&&(M.template.style.transition="opacity 150ms",M.template.style.opacity=0),M.original.dispatchEvent(fa("medium-zoom:close",{detail:{zoom:w}})),M.zoomed.addEventListener("transitionend",R)})},g=function(){var v=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},R=v.target;return M.original?b():f({target:R})},k=function(){return y},x=function(){return I},E=function(){return M.original},I=[],T=[],N=!1,K=0,y=a,M={original:null,zoomed:null,zoomedHd:null,template:null};Object.prototype.toString.call(t)==="[object Object]"?y=t:(t||typeof t=="string")&&p(t),y=ta({margin:0,background:"#fff",scrollOffset:40,container:null,template:null},y);var V=Fh(y.background);document.addEventListener("click",o),document.addEventListener("keyup",l),document.addEventListener("scroll",r),window.addEventListener("resize",b);var w={open:f,close:b,toggle:g,update:s,clone:c,attach:p,detach:d,on:h,off:u,getOptions:k,getImages:x,getZoomedImage:E};return w};function Qh(e,t){t===void 0&&(t={});var a=t.insertAt;if(!(typeof document>"u")){var n=document.head||document.getElementsByTagName("head")[0],o=document.createElement("style");o.type="text/css",a==="top"&&n.firstChild?n.insertBefore(o,n.firstChild):n.appendChild(o),o.styleSheet?o.styleSheet.cssText=e:o.appendChild(document.createTextNode(e))}}var Yh=".medium-zoom-overlay{position:fixed;top:0;right:0;bottom:0;left:0;opacity:0;transition:opacity .3s;will-change:opacity}.medium-zoom--opened .medium-zoom-overlay{cursor:pointer;cursor:zoom-out;opacity:1}.medium-zoom-image{cursor:pointer;cursor:zoom-in;transition:transform .3s cubic-bezier(.2,0,.2,1)!important}.medium-zoom-image--hidden{visibility:hidden}.medium-zoom-image--opened{position:relative;cursor:pointer;cursor:zoom-out;will-change:transform}";Qh(Yh);const e2=Symbol("mediumZoom"),Jh=()=>{const e=Ve(e2);if(!e)throw new Error("useMediumZoom() is called without provider.");return e};var Xh={};const eA="[vp-content] > img, [vp-content] :not(a) > img",tA=Xh,aA=wt({enhance({app:e}){const t=Kh(tA);t.refresh=(a=eA)=>{t.detach(),t.attach(a)},e.provide(e2,t)},setup(){const e=Jh();bn(t=>{t!=="beforeUnmount"&&e.refresh()})}}),nA=Object.freeze(Object.defineProperty({__proto__:null,default:aA},Symbol.toStringTag,{value:"Module"}));/**
 * NProgress, (c) 2013, 2014 Rico Sta. Cruz - http://ricostacruz.com/nprogress
 * @license MIT
 */const tl=(e,t)=>{e.classList.add(t)},al=(e,t)=>{e.classList.remove(t)},oA=e=>{var t;(t=e==null?void 0:e.parentNode)==null||t.removeChild(e)},zo=(e,t,a)=>e<t?t:e>a?a:e,nl=e=>(-1+e)*100,rA=(()=>{const e=[],t=()=>{const a=e.shift();a&&a(t)};return a=>{e.push(a),e.length===1&&t()}})(),lA=e=>e.replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,(t,a)=>a.toUpperCase()),Rn=(()=>{const e=["Webkit","O","Moz","ms"],t={},a=r=>{const{style:l}=document.body;if(r in l)return r;const s=r.charAt(0).toUpperCase()+r.slice(1);let c=e.length;for(;c--;){const p=`${e[c]}${s}`;if(p in l)return p}return r},n=r=>{const l=lA(r);return t[l]??(t[l]=a(l))},o=(r,l,s)=>{r.style[n(l)]=s};return(r,l)=>{for(const s in l){const c=l[s];Object.hasOwn(l,s)&&vh(c)&&o(r,s,c)}}})(),Et={minimum:.08,easing:"ease",speed:200,trickleRate:.02,trickleSpeed:800,barSelector:'[role="bar"]',parent:"body",template:'<div class="bar" role="bar"></div>'},Re={percent:null,isRendered:()=>!!document.getElementById("nprogress"),set:e=>{const{speed:t,easing:a}=Et,n=Re.isStarted(),o=zo(e,Et.minimum,1);Re.percent=o===1?null:o;const r=Re.render(!n),l=r.querySelector(Et.barSelector);return r.offsetWidth,rA(s=>{Rn(l,{transform:`translate3d(${nl(o)}%,0,0)`,transition:`all ${t}ms ${a}`}),o===1?(Rn(r,{transition:"none",opacity:"1"}),r.offsetWidth,setTimeout(()=>{Rn(r,{transition:`all ${t}ms linear`,opacity:"0"}),setTimeout(()=>{Re.remove(),s()},t)},t)):setTimeout(()=>{s()},t)}),Re},isStarted:()=>typeof Re.percent=="number",start:()=>{Re.percent||Re.set(0);const e=()=>{setTimeout(()=>{Re.percent&&(Re.trickle(),e())},Et.trickleSpeed)};return e(),Re},done:e=>!e&&!Re.percent?Re:Re.increase(.3+.5*Math.random()).set(1),increase:e=>{let{percent:t}=Re;return t?(t=zo(t+(typeof e=="number"?e:(1-t)*zo(Math.random()*t,.1,.95)),0,.994),Re.set(t)):Re.start()},trickle:()=>Re.increase(Math.random()*Et.trickleRate),render:e=>{if(Re.isRendered())return document.getElementById("nprogress");tl(document.documentElement,"nprogress-busy");const t=document.createElement("div");t.id="nprogress",t.innerHTML=Et.template;const a=t.querySelector(Et.barSelector),n=document.querySelector(Et.parent),o=e?"-100":nl(Re.percent??0);return Rn(a,{transition:"all 0 linear",transform:`translate3d(${o}%,0,0)`}),n&&(n!==document.body&&tl(n,"nprogress-custom-parent"),n.appendChild(t)),t},remove:()=>{al(document.documentElement,"nprogress-busy"),al(document.querySelector(Et.parent),"nprogress-custom-parent"),oA(document.getElementById("nprogress"))}},iA=()=>{rt(()=>{const e=In(),t=new Set;t.add(e.currentRoute.value.path),e.beforeEach(a=>{t.has(a.path)||Re.start()}),e.afterEach(a=>{t.add(a.path),Re.done()})})},sA=wt({setup(){iA()}}),cA=Object.freeze(Object.defineProperty({__proto__:null,default:sA},Symbol.toStringTag,{value:"Module"})),pA=({selector:e='div[class*="language-"].has-collapsed-lines > .collapsed-lines'}={})=>{Ue("click",t=>{const a=t.target;if(a.matches(e)){const n=a.parentElement;n!=null&&n.classList.toggle("collapsed")&&n.scrollIntoView({block:"center",behavior:"instant"})}})},dA={setup(){pA()}},hA=Object.freeze(Object.defineProperty({__proto__:null,default:dA},Symbol.toStringTag,{value:"Module"})),AA="VUEPRESS_CODE_TAB_STORE",Pn=L0(AA,{}),uA=de({name:"CodeTabs",props:{active:{type:Number,default:0},data:{type:Array,required:!0},id:{type:String,required:!0},tabId:String},slots:Object,setup(e,{slots:t}){const a=Ke(e.active),n=ge([]),o=()=>{e.tabId&&(Pn.value[e.tabId]=e.data[a.value].id)},r=(p=a.value)=>{a.value=p<n.value.length-1?p+1:0,n.value[a.value].focus()},l=(p=a.value)=>{a.value=p>0?p-1:n.value.length-1,n.value[a.value].focus()},s=(p,d)=>{p.key===" "||p.key==="Enter"?(p.preventDefault(),a.value=d):p.key==="ArrowRight"?(p.preventDefault(),r()):p.key==="ArrowLeft"&&(p.preventDefault(),l()),e.tabId&&(Pn.value[e.tabId]=e.data[a.value].id)},c=()=>{if(e.tabId){const p=e.data.findIndex(({id:d})=>Pn.value[e.tabId]===d);if(p!==-1)return p}return e.active};return rt(()=>{a.value=c(),Qe(()=>e.tabId&&Pn.value[e.tabId],(p,d)=>{if(e.tabId&&p!==d){const h=e.data.findIndex(({id:u})=>u===p);h!==-1&&(a.value=h)}})}),()=>e.data.length?Y("div",{class:"vp-code-tabs"},[Y("div",{class:"vp-code-tabs-nav",role:"tablist"},e.data.map(({id:p},d)=>{const h=d===a.value;return Y("button",{type:"button",ref:u=>{u&&(n.value[d]=u)},class:["vp-code-tab-nav",{active:h}],role:"tab","aria-controls":`codetab-${e.id}-${d}`,"aria-selected":h,onClick:()=>{a.value=d,o()},onKeydown:u=>{s(u,d)}},t[`title${d}`]({value:p,isActive:h}))})),e.data.map(({id:p},d)=>{const h=d===a.value;return Y("div",{class:["vp-code-tab",{active:h}],id:`codetab-${e.id}-${d}`,role:"tabpanel","aria-expanded":h},[Y("div",{class:"vp-code-tab-title"},t[`title${d}`]({value:p,isActive:h})),t[`tab${d}`]({value:p,isActive:h})])})]):null}}),mA="VUEPRESS_TAB_STORE",wo=L0(mA,{}),fA=de({name:"Tabs",props:{active:{type:Number,default:0},data:{type:Array,required:!0},id:{type:String,required:!0},tabId:String},slots:Object,setup(e,{slots:t}){const a=Ke(e.active),n=ge([]),o=()=>{e.tabId&&(wo.value[e.tabId]=e.data[a.value].id)},r=(p=a.value)=>{a.value=p<n.value.length-1?p+1:0,n.value[a.value].focus()},l=(p=a.value)=>{a.value=p>0?p-1:n.value.length-1,n.value[a.value].focus()},s=(p,d)=>{p.key===" "||p.key==="Enter"?(p.preventDefault(),a.value=d):p.key==="ArrowRight"?(p.preventDefault(),r()):p.key==="ArrowLeft"&&(p.preventDefault(),l()),o()},c=()=>{if(e.tabId){const p=e.data.findIndex(({id:d})=>wo.value[e.tabId]===d);if(p!==-1)return p}return e.active};return rt(()=>{a.value=c(),Qe(()=>e.tabId&&wo.value[e.tabId],(p,d)=>{if(e.tabId&&p!==d){const h=e.data.findIndex(({id:u})=>u===p);h!==-1&&(a.value=h)}})}),()=>e.data.length?Y("div",{class:"vp-tabs"},[Y("div",{class:"vp-tabs-nav",role:"tablist"},e.data.map(({id:p},d)=>{const h=d===a.value;return Y("button",{type:"button",ref:u=>{u&&(n.value[d]=u)},class:["vp-tab-nav",{active:h}],role:"tab","aria-controls":`tab-${e.id}-${d}`,"aria-selected":h,onClick:()=>{a.value=d,o()},onKeydown:u=>{s(u,d)}},t[`title${d}`]({value:p,isActive:h}))})),e.data.map(({id:p},d)=>{const h=d===a.value;return Y("div",{class:["vp-tab",{active:h}],id:`tab-${e.id}-${d}`,role:"tabpanel","aria-expanded":h},[Y("div",{class:"vp-tab-title"},t[`title${d}`]({value:p,isActive:h})),t[`tab${d}`]({value:p,isActive:h})])})]):null}}),IA={enhance:({app:e})=>{e.component("CodeTabs",uA),e.component("Tabs",fA)}},bA=Object.freeze(Object.defineProperty({__proto__:null,default:IA},Symbol.toStringTag,{value:"Module"})),_A=JSON.parse(`{"logo":"https://www.feishudocs.com/_next/image?url=%2Flogo.png&w=96&q=75","colorMode":"dark","navbar":["/",{"text":"AI 日报","link":"/article/"},{"text":"Timeline","link":"/timeline/"}],"locales":{"/":{"selectLanguageName":"English"}},"colorModeSwitch":true,"repo":null,"selectLanguageText":"Languages","selectLanguageAriaLabel":"Select language","sidebar":"heading","sidebarDepth":2,"editLink":true,"editLinkText":"Edit this page","lastUpdated":true,"contributors":true,"contributorsText":"Contributors","notFound":["There's nothing here.","How did we get here?","That's a Four-Oh-Four.","Looks like we've got some broken links."],"backToHome":"Take me home","openInNewWindow":"open in new window","toggleColorMode":"toggle color mode","toggleSidebar":"toggle sidebar"}`),gA=Ke(_A),t2=()=>gA,a2=Symbol(""),TA=()=>{const e=Ve(a2);if(!e)throw new Error("useThemeLocaleData() is called without provider.");return e},vA=(e,t)=>{const{locales:a,...n}=e;return{...n,...a==null?void 0:a[t]}},kA=wt({enhance({app:e}){const t=t2(),a=e._context.provides[_0],n=z(()=>vA(t.value,a.routeLocale.value));e.provide(a2,n),Object.defineProperties(e.config.globalProperties,{$theme:{get(){return t.value}},$themeLocale:{get(){return n.value}}})}}),MA=Object.freeze(Object.defineProperty({__proto__:null,default:kA},Symbol.toStringTag,{value:"Module"})),we=()=>{const{pageData:e,pageFrontmatter:t,pageLang:a,siteData:n,siteLocaleData:o,...r}=ft();return{...r,page:e,frontmatter:t,lang:a,site:n,siteLocale:o,theme:t2(),themeLocale:TA()}},n2=Symbol(""),xA=e=>{const t=(a=e.value)=>{const n=window.document.documentElement;n.dataset.theme=a?"dark":"light"};rt(()=>{R0(e,t)}),no(()=>{t()})},w0=()=>{const e=Ve(n2);if(!e)throw new Error("useDarkMode() is called without provider.");return e},EA=()=>{const{themeLocale:e}=we(),t=ah(),a=L0("vuepress-color-scheme",e.value.colorMode),n=z({get(){return e.value.colorModeSwitch?a.value==="auto"?t.value:a.value==="dark":e.value.colorMode==="dark"},set(o){o===t.value?a.value="auto":a.value=o?"dark":"light"}});$t(n2,n),xA(n)},o2=Symbol("headers"),OA=()=>{const e=Zi(o2);if(!e)throw new Error("useHeaders() is called without provider.");return e},yA=()=>{const{frontmatter:e,themeLocale:t}=we(),a=Ke([]),n=z(()=>e.value.sidebarDepth??t.value.sidebarDepth??2),o=()=>{if(n.value<=0){a.value=[];return}a.value=gh({levels:[2,n.value+1],ignore:[".vp-badge"]})};Dd(o2,a),bn(r=>{r==="beforeUnmount"?a.value=[]:o()})};let Do=null,Na=null;const qA={wait:()=>Do,pending:()=>{Do=new Promise(e=>{Na=e})},resolve:()=>{Na==null||Na(),Do=null,Na=null}},r2=()=>qA,Ra=(e,t)=>{const{notFound:a,meta:n,path:o}=pa(e,t);return a?{text:o,link:o}:{text:n.title||o,link:o}},Ea=(e="",t="")=>Ki(t)||mn(t)?t:`${cp(e)}${t}`,RA=e=>({text:e.title,link:e.link,children:D0(e.children)}),D0=e=>e?e.map(t=>RA(t)):[],l2=(e,t)=>[{text:e.title,children:D0(t)}],i2=(e,t,a,n="")=>{const o=(r,l)=>{var c;const s=ht(r)?Ra(Ea(l,r)):ht(r.link)?{...r,link:Qi(r.link)?Ra(Ea(l,r.link)).link:r.link}:r;if("children"in s)return{...s,children:s.children.map(p=>o(p,Ea(l,s.prefix)))};if(s.link===a){const p=((c=t[0])==null?void 0:c.level)===1?t[0].children:t;return{...s,children:D0(p)}}return s};return e.map(r=>o(r,n))},PA=(e,t,a,n)=>{const o=kh(e).sort((r,l)=>l.length-r.length);for(const r of o)if(Wi(decodeURI(n),r)){const l=e[r];return l?l==="heading"?l2(t,a):i2(l,a,n,r):[]}return console.warn(`${decodeURI(n)} is missing sidebar config.`),[]},s2=Symbol("sidebarItems"),S0=()=>{const e=Ve(s2);if(!e)throw new Error("useSidebarItems() is called without provider.");return e},LA=(e,t,a,n,o)=>e===!1?[]:e==="heading"?l2(t,o):Array.isArray(e)?i2(e,o,a,n):f0(e)?PA(e,t,o,a):[],CA=()=>{const{frontmatter:e,page:t,routeLocale:a,themeLocale:n}=we(),o=OA(),r=co(),l=z(()=>e.value.home?!1:e.value.sidebar??n.value.sidebar??"heading"),s=z(()=>LA(l.value,t.value,r.value,a.value,o.value));$t(s2,s)},zA=de({__name:"Badge",props:{type:{default:"tip"},text:{default:""},vertical:{default:void 0}},setup(e){return(t,a)=>(H(),ee("span",{class:We(["vp-badge",t.type]),style:Pa({verticalAlign:t.vertical})},[qe(t.$slots,"default",{},()=>[vt(Ae(t.text),1)])],6))}}),wA=de({__name:"VPFadeSlideYTransition",emits:["beforeEnter","beforeLeave"],setup(e){return(t,a)=>(H(),ke(m0,{name:"vp-fade-slide-y",mode:"out-in",onBeforeEnter:a[0]||(a[0]=n=>t.$emit("beforeEnter")),onBeforeLeave:a[1]||(a[1]=n=>t.$emit("beforeLeave"))},{default:_e(()=>[qe(t.$slots,"default")]),_:3}))}}),DA={key:0,class:"vp-features"},SA=de({__name:"VPHomeFeatures",setup(e){const{frontmatter:t}=we(),a=z(()=>t.value.features??[]);return(n,o)=>a.value.length?(H(),ee("div",DA,[(H(!0),ee(fe,null,ut(a.value,r=>(H(),ee("div",{key:r.title,class:"vp-feature"},[te("h2",null,Ae(r.title),1),te("p",null,Ae(r.details),1)]))),128))])):Oe("",!0)}}),VA=["innerHTML"],HA=["textContent"],NA=de({__name:"VPHomeFooter",setup(e){const t=Aa(),a=z(()=>t.value.footer),n=z(()=>t.value.footerHtml);return(o,r)=>a.value?(H(),ee(fe,{key:0},[n.value?(H(),ee("div",{key:0,class:"vp-footer","vp-footer":"",innerHTML:a.value},null,8,VA)):(H(),ee("div",{key:1,class:"vp-footer","vp-footer":"",textContent:Ae(a.value)},null,8,HA))],64)):Oe("",!0)}}),Pt=de({__name:"VPAutoLink",props:{config:{}},setup(e){return(t,a)=>(H(),ke(Z(xd),{config:t.config},ws({before:_e(()=>[qe(t.$slots,"before",Io(zn(t.config)))]),after:_e(()=>[qe(t.$slots,"after",Io(zn(t.config)))]),_:2},[t.$slots.default?{name:"default",fn:_e(()=>[qe(t.$slots,"default",Io(zn(t.config)))]),key:"0"}:void 0]),1032,["config"]))}}),GA={class:"vp-hero"},ZA={key:0,id:"main-title"},jA={key:1,class:"vp-hero-description"},UA={key:2,class:"vp-hero-actions"},$A=de({__name:"VPHomeHero",setup(e){const{frontmatter:t,siteLocale:a}=we(),n=w0(),o=z(()=>t.value.heroText===null?null:t.value.heroText||a.value.title||"Hello"),r=z(()=>t.value.tagline===null?null:t.value.tagline||a.value.description||"Welcome to your VuePress site"),l=z(()=>n.value&&t.value.heroImageDark!==void 0?t.value.heroImageDark:t.value.heroImage),s=z(()=>t.value.heroAlt||o.value||"hero"),c=z(()=>t.value.heroHeight??280),p=z(()=>Array.isArray(t.value.actions)?t.value.actions.map(({type:h="primary",...u})=>({type:h,...u})):[]),d=()=>{if(!l.value)return null;const h=Y("img",{class:"vp-hero-image",src:M0(l.value),alt:s.value,height:c.value});return t.value.heroImageDark===void 0?h:Y(v0,()=>h)};return(h,u)=>(H(),ee("header",GA,[le(d),o.value?(H(),ee("h1",ZA,Ae(o.value),1)):Oe("",!0),r.value?(H(),ee("p",jA,Ae(r.value),1)):Oe("",!0),p.value.length?(H(),ee("p",UA,[(H(!0),ee(fe,null,ut(p.value,f=>(H(),ke(Pt,{key:f.text,class:We(["vp-hero-action-button",[f.type]]),config:f},null,8,["class","config"]))),128))])):Oe("",!0)]))}}),BA={class:"vp-home"},FA={"vp-content":""},WA=de({__name:"VPHome",setup(e){return(t,a)=>(H(),ee("main",BA,[le($A),le(SA),te("div",FA,[le(Z(k0))]),le(NA)]))}}),KA=["aria-hidden"],QA=de({__name:"VPNavbarBrand",setup(e){const{routeLocale:t,siteLocale:a,themeLocale:n}=we(),o=w0(),r=z(()=>n.value.home||t.value),l=z(()=>a.value.title),s=z(()=>o.value&&n.value.logoDark!==void 0?n.value.logoDark:n.value.logo),c=z(()=>n.value.logoAlt??l.value),p=z(()=>l.value.toLocaleUpperCase().trim()===c.value.toLocaleUpperCase().trim()),d=()=>{if(!s.value)return null;const h=Y("img",{class:"vp-site-logo",src:M0(s.value),alt:c.value});return n.value.logoDark===void 0?h:Y(v0,()=>h)};return(h,u)=>(H(),ke(Z(za),{to:r.value},{default:_e(()=>[le(d),l.value?(H(),ee("span",{key:0,class:We(["vp-site-name",{"vp-hide-mobile":s.value}]),"aria-hidden":p.value},Ae(l.value),11,KA)):Oe("",!0)]),_:1},8,["to"]))}}),c2=de({__name:"VPDropdownTransition",setup(e){const t=n=>{n.style.height=`${n.scrollHeight}px`},a=n=>{n.style.height=""};return(n,o)=>(H(),ke(m0,{name:"vp-dropdown",onEnter:t,onAfterEnter:a,onBeforeLeave:t},{default:_e(()=>[qe(n.$slots,"default")]),_:3}))}}),YA=["aria-label"],JA={class:"title"},XA=["aria-label"],eu={class:"title"},tu={class:"vp-navbar-dropdown"},au={class:"vp-navbar-dropdown-subtitle"},nu={key:1},ou={class:"vp-navbar-dropdown-subitem-wrapper"},ru=de({__name:"VPNavbarDropdown",props:{config:{}},setup(e){const t=e,{config:a}=wl(t),[n,o]=q0(),r=z(()=>a.value.ariaLabel||a.value.text),l=(c,p)=>p[p.length-1]===c,s=c=>{c.detail===0?o():o(!1)};return bn(()=>{o(!1)}),(c,p)=>(H(),ee("div",{class:We(["vp-navbar-dropdown-wrapper",{open:Z(n)}])},[te("button",{class:"vp-navbar-dropdown-title",type:"button","aria-label":r.value,onClick:s},[te("span",JA,Ae(Z(a).text),1),p[1]||(p[1]=te("span",{class:"arrow down"},null,-1))],8,YA),te("button",{class:"vp-navbar-dropdown-title-mobile",type:"button","aria-label":r.value,onClick:p[0]||(p[0]=()=>Z(o)())},[te("span",eu,Ae(Z(a).text),1),te("span",{class:We(["arrow",Z(n)?"down":"right"])},null,2)],8,XA),le(c2,null,{default:_e(()=>[Un(te("ul",tu,[(H(!0),ee(fe,null,ut(Z(a).children,d=>(H(),ee("li",{key:d.text,class:"vp-navbar-dropdown-item"},["children"in d?(H(),ee(fe,{key:0},[te("h4",au,[d.link?(H(),ke(Pt,{key:0,config:d,onFocusout:()=>{l(d,Z(a).children)&&d.children.length===0&&(n.value=!1)}},null,8,["config","onFocusout"])):(H(),ee("span",nu,Ae(d.text),1))]),te("ul",ou,[(H(!0),ee(fe,null,ut(d.children,h=>(H(),ee("li",{key:h.link,class:"vp-navbar-dropdown-subitem"},[le(Pt,{config:h,onFocusout:()=>{l(h,d.children)&&l(d,Z(a).children)&&Z(o)(!1)}},null,8,["config","onFocusout"])]))),128))])],64)):(H(),ke(Pt,{key:1,config:d,onFocusout:()=>{l(d,Z(a).children)&&Z(o)(!1)}},null,8,["config","onFocusout"]))]))),128))],512),[[Wn,Z(n)]])]),_:1})],2))}}),p2=(e,t="")=>ht(e)?Ra(Ea(t,e)):"children"in e?{...e,children:e.children.map(a=>p2(a,Ea(t,e.prefix)))}:{...e,link:Qi(e.link)?Ra(Ea(t,e.link)).link:e.link},lu=()=>{const{themeLocale:e}=we();return z(()=>(e.value.navbar||[]).map(t=>p2(t)))},d2=e=>!fn(e)||e.includes("github.com")?"GitHub":e.includes("bitbucket.org")?"Bitbucket":e.includes("gitlab.com")?"GitLab":e.includes("gitee.com")?"Gitee":null,iu=()=>{const{themeLocale:e}=we(),t=z(()=>e.value.repo),a=z(()=>t.value?d2(t.value):null),n=z(()=>t.value&&!fn(t.value)?`https://github.com/${t.value}`:t.value),o=z(()=>n.value?e.value.repoLabel?e.value.repoLabel:a.value===null?"Source":a.value:null);return z(()=>!n.value||!o.value?[]:[{text:o.value,link:n.value}])},su=()=>{const e=Ca(),t=Th(),{routeLocale:a,site:n,siteLocale:o,theme:r,themeLocale:l}=we();return z(()=>{const s=Object.keys(n.value.locales);if(s.length<2)return[];const c=e.path,p=e.fullPath;return[{text:`${l.value.selectLanguageText}`,ariaLabel:`${l.value.selectLanguageAriaLabel??l.value.selectLanguageText}`,children:s.map(h=>{var x,E;const u=((x=n.value.locales)==null?void 0:x[h])??{},f=((E=r.value.locales)==null?void 0:E[h])??{},b=`${u.lang}`,g=f.selectLanguageName??b;if(b===o.value.lang)return{text:g,activeMatch:".",link:e.fullPath};const k=c.replace(a.value,h);return{text:g,link:t.value.some(I=>I===k)?p.replace(c,k):f.home??h}})}]})},cu="719px",pu={mobile:cu};var ln;(function(e){e.Mobile="mobile"})(ln||(ln={}));const du={[ln.Mobile]:Number.parseInt(pu.mobile.replace("px",""),10)},h2=(e,t)=>{const a=du[e];Number.isInteger(a)&&(Ue("orientationchange",()=>{t(a)},!1),Ue("resize",()=>{t(a)},!1),rt(()=>{t(a)}))},hu=["aria-label"],A2=de({__name:"VPNavbarItems",setup(e){const{themeLocale:t}=we(),a=lu(),n=su(),o=iu(),r=Ke(!1),l=z(()=>t.value.navbarLabel??"site navigation"),s=z(()=>[...a.value,...n.value,...o.value]);return h2(ln.Mobile,c=>{r.value=window.innerWidth<c}),(c,p)=>s.value.length?(H(),ee("nav",{key:0,class:"vp-navbar-items","aria-label":l.value},[(H(!0),ee(fe,null,ut(s.value,d=>(H(),ee("div",{key:d.text,class:"vp-navbar-item"},["children"in d?(H(),ke(ru,{key:0,class:We({mobile:r.value}),config:d},null,8,["class","config"])):(H(),ke(Pt,{key:1,config:d},null,8,["config"]))]))),128))],8,hu)):Oe("",!0)}}),Ao=(e,t)=>{const a=e.__vccOpts||e;for(const[n,o]of t)a[n]=o;return a},Au={},uu={class:"dark-icon",viewBox:"0 0 32 32"};function mu(e,t){return H(),ee("svg",uu,t[0]||(t[0]=[te("path",{d:"M13.502 5.414a15.075 15.075 0 0 0 11.594 18.194a11.113 11.113 0 0 1-7.975 3.39c-.138 0-.278.005-.418 0a11.094 11.094 0 0 1-3.2-21.584M14.98 3a1.002 1.002 0 0 0-.175.016a13.096 13.096 0 0 0 1.825 25.981c.164.006.328 0 .49 0a13.072 13.072 0 0 0 10.703-5.555a1.01 1.01 0 0 0-.783-1.565A13.08 13.08 0 0 1 15.89 4.38A1.015 1.015 0 0 0 14.98 3z",fill:"currentColor"},null,-1)]))}const fu=Ao(Au,[["render",mu]]),Iu={},bu={class:"light-icon",viewBox:"0 0 32 32"};function _u(e,t){return H(),ee("svg",bu,t[0]||(t[0]=[pc('<path d="M16 12.005a4 4 0 1 1-4 4a4.005 4.005 0 0 1 4-4m0-2a6 6 0 1 0 6 6a6 6 0 0 0-6-6z" fill="currentColor"></path><path d="M5.394 6.813l1.414-1.415l3.506 3.506L8.9 10.318z" fill="currentColor"></path><path d="M2 15.005h5v2H2z" fill="currentColor"></path><path d="M5.394 25.197L8.9 21.691l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 25.005h2v5h-2z" fill="currentColor"></path><path d="M21.687 23.106l1.414-1.415l3.506 3.506l-1.414 1.414z" fill="currentColor"></path><path d="M25 15.005h5v2h-5z" fill="currentColor"></path><path d="M21.687 8.904l3.506-3.506l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 2.005h2v5h-2z" fill="currentColor"></path>',9)]))}const gu=Ao(Iu,[["render",_u]]),Tu=["title"],vu=de({__name:"VPToggleColorModeButton",setup(e){const{themeLocale:t}=we(),a=w0(),n=()=>{a.value=!a.value};return(o,r)=>(H(),ee("button",{type:"button",class:"vp-toggle-color-mode-button",title:Z(t).toggleColorMode,onClick:n},[Un(le(gu,null,null,512),[[Wn,!Z(a)]]),Un(le(fu,null,null,512),[[Wn,Z(a)]])],8,Tu))}}),ku=["title"],Mu=de({__name:"VPToggleSidebarButton",emits:["toggle"],setup(e){const{themeLocale:t}=we();return(a,n)=>(H(),ee("div",{class:"vp-toggle-sidebar-button",title:Z(t).toggleSidebar,"aria-expanded":"false",role:"button",tabindex:"0",onClick:n[0]||(n[0]=o=>a.$emit("toggle"))},n[1]||(n[1]=[te("div",{class:"icon","aria-hidden":"true"},[te("span"),te("span"),te("span")],-1)]),8,ku))}}),xu={ref:"navbar-brand"},Eu=de({__name:"VPNavbar",emits:["toggleSidebar"],setup(e){const t=Fi("SearchBox")?Kl("SearchBox"):()=>null,{themeLocale:a}=we(),n=$0("navbar"),o=$0("navbar-brand"),r=Ke(0),l=z(()=>r.value?{maxWidth:`${r.value}px`}:{}),s=(c,p)=>{var u;const d=(u=c==null?void 0:c.ownerDocument.defaultView)==null?void 0:u.getComputedStyle(c,null)[p],h=Number.parseInt(d,10);return Number.isNaN(h)?0:h};return h2(ln.Mobile,c=>{var d;const p=s(n.value,"paddingLeft")+s(n.value,"paddingRight");window.innerWidth<c?r.value=0:r.value=n.value.offsetWidth-p-(((d=o.value)==null?void 0:d.offsetWidth)??0)}),(c,p)=>(H(),ee("header",{ref_key:"navbar",ref:n,class:"vp-navbar","vp-navbar":""},[le(Mu,{onToggle:p[0]||(p[0]=d=>c.$emit("toggleSidebar"))}),te("span",xu,[le(QA)],512),te("div",{class:"vp-navbar-items-wrapper",style:Pa(l.value)},[qe(c.$slots,"before"),le(A2,{class:"vp-hide-mobile"}),qe(c.$slots,"after"),Z(a).colorModeSwitch?(H(),ke(vu,{key:0})):Oe("",!0),le(Z(t))],4)],512))}}),Ou={},yu={class:"edit-icon",viewBox:"0 0 1024 1024"};function qu(e,t){return H(),ee("svg",yu,t[0]||(t[0]=[te("g",{fill:"currentColor"},[te("path",{d:"M430.818 653.65a60.46 60.46 0 0 1-50.96-93.281l71.69-114.012 7.773-10.365L816.038 80.138A60.46 60.46 0 0 1 859.225 62a60.46 60.46 0 0 1 43.186 18.138l43.186 43.186a60.46 60.46 0 0 1 0 86.373L588.879 565.55l-8.637 8.637-117.466 68.234a60.46 60.46 0 0 1-31.958 11.229z"}),te("path",{d:"M728.802 962H252.891A190.883 190.883 0 0 1 62.008 771.98V296.934a190.883 190.883 0 0 1 190.883-192.61h267.754a60.46 60.46 0 0 1 0 120.92H252.891a69.962 69.962 0 0 0-69.098 69.099V771.98a69.962 69.962 0 0 0 69.098 69.098h475.911A69.962 69.962 0 0 0 797.9 771.98V503.363a60.46 60.46 0 1 1 120.922 0V771.98A190.883 190.883 0 0 1 728.802 962z"})],-1)]))}const Ru=Ao(Ou,[["render",qu]]),Pu={GitHub:":repo/edit/:branch/:path",GitLab:":repo/-/edit/:branch/:path",Gitee:":repo/edit/:branch/:path",Bitbucket:":repo/src/:branch/:path?mode=edit&spa=0&at=:branch&fileviewer=file-view-default"},Lu=({docsRepo:e,editLinkPattern:t})=>{if(t)return t;const a=d2(e);return a!==null?Pu[a]:null},Cu=({docsRepo:e,docsBranch:t,docsDir:a,filePathRelative:n,editLinkPattern:o})=>{if(!n)return null;const r=Lu({docsRepo:e,editLinkPattern:o});return r?r.replace(/:repo/,fn(e)?e:`https://github.com/${e}`).replace(/:branch/,t).replace(/:path/,Oi(`${Ei(a)}/${n}`)):null},zu=()=>{const{frontmatter:e,page:t,themeLocale:a}=we();return z(()=>{if(!(e.value.editLink??a.value.editLink??!0))return null;const{repo:o,docsRepo:r=o,docsBranch:l="main",docsDir:s="",editLinkText:c}=a.value;if(!r)return null;const p=Cu({docsRepo:r,docsBranch:l,docsDir:s,filePathRelative:t.value.filePathRelative,editLinkPattern:e.value.editLinkPattern??a.value.editLinkPattern});return p?{text:c??"Edit this page",link:p}:null})},wu={class:"vp-page-meta"},Du={key:0,class:"vp-meta-item edit-link"},Su={class:"vp-meta-item git-info"},Vu={key:0,class:"vp-meta-item last-updated"},Hu={class:"meta-item-label"},Nu=["datetime"],Gu={key:1,class:"vp-meta-item contributors"},Zu={class:"meta-item-label"},ju={class:"meta-item-info"},Uu=["title"],$u=de({__name:"VPPageMeta",setup(e){const{frontmatter:t,themeLocale:a}=we(),n=Yi(()=>t.value.contributors??a.value.contributors??!0),o=zu(),r=Ji(()=>t.value.lastUpdated??a.value.lastUpdated??!0);return(l,s)=>(H(),ee("footer",wu,[Z(o)?(H(),ee("div",Du,[le(Pt,{class:"label",config:Z(o)},{before:_e(()=>[le(Ru)]),_:1},8,["config"])])):Oe("",!0),te("div",Su,[Z(r)?(H(),ee("div",Vu,[te("span",Hu,Ae(Z(a).lastUpdatedText??Z(r).locale)+": ",1),te("time",{class:"meta-item-info",datetime:Z(r).iso,"data-allow-mismatch":""},Ae(Z(r).text),9,Nu)])):Oe("",!0),Z(n).length?(H(),ee("div",Gu,[te("span",Zu,Ae(Z(a).contributorsText)+": ",1),te("span",ju,[(H(!0),ee(fe,null,ut(Z(n),(c,p)=>(H(),ee(fe,{key:p},[te("span",{class:"contributor",title:`email: ${c.email}`},Ae(c.name),9,Uu),p!==Z(n).length-1?(H(),ee(fe,{key:0},[vt(", ")],64)):Oe("",!0)],64))),128))])])):Oe("",!0)])]))}}),Bu=()=>{const e=In(),t=Ca();return a=>{a&&(Ki(a)?t.fullPath!==a&&e.push(a):mn(a)?window.open(a):e.push(encodeURI(a)))}},ol=(e,t)=>e===!1?!1:ht(e)?Ra(e,t):f0(e)?{...e,link:Ra(e.link,t).link}:null,Jo=(e,t,a)=>{const n=e.findIndex(r=>r.link===t);if(n!==-1){const r=e[n+a];return r?r.link?r:"prefix"in r&&!pa(r.prefix).notFound?{...r,link:r.prefix}:null:null}for(const r of e)if("children"in r){const l=Jo(r.children,t,a);if(l)return l}const o=e.findIndex(r=>"prefix"in r&&r.prefix===t);if(o!==-1){const r=e[o+a];return r?r.link?r:"prefix"in r&&!pa(r.prefix).notFound?{...r,link:r.prefix}:null:null}return null},Fu=()=>{const{frontmatter:e,themeLocale:t}=we(),a=S0(),n=co(),o=z(()=>{const l=ol(e.value.prev,n.value);return l===!1?null:l??(t.value.prev===!1?null:Jo(a.value,n.value,-1))}),r=z(()=>{const l=ol(e.value.next,n.value);return l===!1?null:l??(t.value.next===!1?null:Jo(a.value,n.value,1))});return{prevLink:o,nextLink:r}},Wu=["aria-label"],Ku={class:"hint"},Qu={class:"link"},Yu={class:"external-link"},Ju={class:"hint"},Xu={class:"link"},em={class:"external-link"},tm=de({__name:"VPPageNav",setup(e){const{themeLocale:t}=we(),a=Bu(),{prevLink:n,nextLink:o}=Fu(),r=z(()=>t.value.pageNavbarLabel??"page navigation");return Ue("keydown",l=>{l.altKey&&(l.key==="ArrowRight"?o.value&&(a(o.value.link),l.preventDefault()):l.key==="ArrowLeft"&&n.value&&(a(n.value.link),l.preventDefault()))}),(l,s)=>Z(n)||Z(o)?(H(),ee("nav",{key:0,class:"vp-page-nav","aria-label":r.value},[Z(n)?(H(),ke(Pt,{key:0,class:"prev",config:Z(n)},{default:_e(()=>[te("div",Ku,[s[0]||(s[0]=te("span",{class:"arrow left"},null,-1)),vt(" "+Ae(Z(t).prev??"Prev"),1)]),te("div",Qu,[te("span",Yu,Ae(Z(n).text),1)])]),_:1},8,["config"])):Oe("",!0),Z(o)?(H(),ke(Pt,{key:1,class:"next",config:Z(o)},{default:_e(()=>[te("div",Ju,[vt(Ae(Z(t).next??"Next")+" ",1),s[1]||(s[1]=te("span",{class:"arrow right"},null,-1))]),te("div",Xu,[te("span",em,Ae(Z(o).text),1)])]),_:1},8,["config"])):Oe("",!0)],8,Wu)):Oe("",!0)}}),am={class:"vp-page"},nm={"vp-content":""},om=de({__name:"VPPage",setup(e){return(t,a)=>(H(),ee("main",am,[qe(t.$slots,"top"),te("div",nm,[qe(t.$slots,"content-top"),le(Z(k0)),qe(t.$slots,"content-bottom")]),le($u),le(tm),qe(t.$slots,"bottom")]))}}),rl=e=>decodeURI(e).replace(/#.*$/,"").replace(/(index)?\.(md|html)$/,""),rm=(e,t)=>{if(t.hash===e)return!0;const a=rl(t.path),n=rl(e);return a===n},u2=(e,t)=>e.link&&rm(e.link,t)?!0:"children"in e?e.children.some(a=>u2(a,t)):!1,lm={class:"vp-sidebar-children"},im=de({__name:"VPSidebarItem",props:{item:{},depth:{default:0}},setup(e){const t=e,{item:a,depth:n}=wl(t),o=Ca(),r=In(),l=z(()=>a.value.collapsible),s=z(()=>u2(a.value,o)),c=z(()=>({"vp-sidebar-item":!0,"vp-sidebar-heading":n.value===0,active:s.value,collapsible:l.value})),p=z(()=>l.value?s.value:!0),[d,h]=q0(p.value),u=b=>{l.value&&(b.preventDefault(),h())},f=r.afterEach(()=>{hn(()=>{d.value=p.value})});return d0(()=>{f()}),(b,g)=>{const k=Kl("VPSidebarItem",!0);return H(),ee("li",null,[Z(a).link?(H(),ke(Pt,{key:0,class:We(c.value),config:Z(a)},{after:_e(()=>[l.value?(H(),ee("span",{key:0,class:We(["arrow",Z(d)?"down":"right"])},null,2)):Oe("",!0)]),_:1},8,["class","config"])):(H(),ee("p",{key:1,tabindex:"0",class:We(c.value),onClick:u,onKeydown:Fc(u,["enter"])},[vt(Ae(Z(a).text)+" ",1),l.value?(H(),ee("span",{key:0,class:We(["arrow",Z(d)?"down":"right"])},null,2)):Oe("",!0)],34)),"children"in Z(a)&&Z(a).children.length?(H(),ke(c2,{key:2},{default:_e(()=>[Un(te("ul",lm,[(H(!0),ee(fe,null,ut(Z(a).children,x=>(H(),ke(k,{key:`${Z(n)}${x.text}${x.link}`,item:x,depth:Z(n)+1},null,8,["item","depth"]))),128))],512),[[Wn,Z(d)]])]),_:1})):Oe("",!0)])}}}),sm={key:0,class:"vp-sidebar-items"},cm=de({__name:"VPSidebarItems",setup(e){const t=Ca(),a=S0();return rt(()=>{Qe(()=>t.hash,n=>{const o=document.querySelector(".vp-sidebar");if(!o)return;const r=document.querySelector(`.vp-sidebar .vp-sidebar-item.auto-link[href="${t.path}${n}"]`);if(!r)return;const{top:l,height:s}=o.getBoundingClientRect(),{top:c,height:p}=r.getBoundingClientRect();c<l?r.scrollIntoView(!0):c+p>l+s&&r.scrollIntoView(!1)})}),(n,o)=>Z(a).length?(H(),ee("ul",sm,[(H(!0),ee(fe,null,ut(Z(a),r=>(H(),ke(im,{key:`${r.text}${r.link}`,item:r},null,8,["item"]))),128))])):Oe("",!0)}}),pm={class:"vp-sidebar","vp-sidebar":""},dm=de({__name:"VPSidebar",setup(e){return(t,a)=>(H(),ee("aside",pm,[le(A2),qe(t.$slots,"top"),le(cm),qe(t.$slots,"bottom")]))}}),_n=de({__name:"Layout",setup(e){const{frontmatter:t,page:a,themeLocale:n}=we(),o=z(()=>t.value.navbar??n.value.navbar??!0),r=S0(),l=Ke(!1),s=k=>{l.value=typeof k=="boolean"?k:!l.value},c={x:0,y:0},p=k=>{c.x=k.changedTouches[0].clientX,c.y=k.changedTouches[0].clientY},d=k=>{const x=k.changedTouches[0].clientX-c.x,E=k.changedTouches[0].clientY-c.y;Math.abs(x)>Math.abs(E)&&Math.abs(x)>40&&(x>0&&c.x<=80?s(!0):s(!1))},h=z(()=>t.value.externalLinkIcon??n.value.externalLinkIcon??!0),u=z(()=>[{"no-navbar":!o.value,"no-sidebar":!r.value.length,"sidebar-open":l.value,"external-link-icon":h.value},t.value.pageClass]);bn(()=>{s(!1)});const f=r2(),b=f.resolve,g=f.pending;return(k,x)=>(H(),ee("div",{class:We(["vp-theme-container",u.value]),"vp-container":"",onTouchstart:p,onTouchend:d},[qe(k.$slots,"navbar",{},()=>[o.value?(H(),ke(Eu,{key:0,onToggleSidebar:s},{before:_e(()=>[qe(k.$slots,"navbar-before")]),after:_e(()=>[qe(k.$slots,"navbar-after")]),_:3})):Oe("",!0)]),te("div",{class:"vp-sidebar-mask",onClick:x[0]||(x[0]=E=>s(!1))}),qe(k.$slots,"sidebar",{},()=>[le(dm,null,{top:_e(()=>[qe(k.$slots,"sidebar-top")]),bottom:_e(()=>[qe(k.$slots,"sidebar-bottom")]),_:3})]),qe(k.$slots,"page",{},()=>[le(wA,{onBeforeEnter:Z(b),onBeforeLeave:Z(g)},{default:_e(()=>[Z(t).home?(H(),ke(WA,{key:0})):(H(),ke(om,{key:Z(a).path},{top:_e(()=>[qe(k.$slots,"page-top")]),"content-top":_e(()=>[qe(k.$slots,"page-content-top")]),"content-bottom":_e(()=>[qe(k.$slots,"page-content-bottom")]),bottom:_e(()=>[qe(k.$slots,"page-bottom")]),_:3}))]),_:3},8,["onBeforeEnter","onBeforeLeave"])])],34))}}),hm={class:"vp-theme-container","vp-container":""},Am={class:"page"},um={"vp-content":""},mm=de({__name:"NotFound",setup(e){const{routeLocale:t,themeLocale:a}=we(),n=z(()=>a.value.notFound??["Not Found"]),o=()=>n.value[Math.floor(Math.random()*n.value.length)],r=z(()=>a.value.home??t.value),l=z(()=>a.value.backToHome??"Back to home");return(s,c)=>(H(),ee("div",hm,[te("main",Am,[te("div",um,[c[0]||(c[0]=te("h1",null,"404",-1)),te("blockquote",null,Ae(o()),1),le(Z(za),{to:r.value},{default:_e(()=>[vt(Ae(l.value),1)]),_:1},8,["to"])])])]))}}),fm=Ao(mm,[["__scopeId","data-v-ec9917b8"]]),Im=wt({enhance({app:e,router:t}){Fi("Badge")||e.component("Badge",zA);const a=t.options.scrollBehavior;t.options.scrollBehavior=async(...n)=>(await r2().wait(),a(...n))},setup(){EA(),yA(),CA()},layouts:{Layout:_n,NotFound:fm}}),bm=Object.freeze(Object.defineProperty({__proto__:null,default:Im},Symbol.toStringTag,{value:"Module"})),_m=JSON.parse('{"category":{"/":{"path":"/category/","map":{}}},"tag":{"/":{"path":"/tag/","map":{}}}}'),m2=JSON.parse('["/posts/2027-01-02.html","/posts/2027-01-01.html","/posts/2026-12-31.html","/posts/2026-12-30.html","/posts/2026-12-29.html","/posts/2026-12-28.html","/posts/2026-12-27.html","/posts/2026-12-26.html","/posts/2026-12-25.html","/posts/2026-12-24.html","/posts/2026-12-23.html","/posts/2026-12-22.html","/posts/2026-12-21.html","/posts/2026-12-20.html","/posts/2026-12-19.html","/posts/2026-12-18.html","/posts/2026-12-17.html","/posts/2026-12-16.html","/posts/2026-12-15.html","/posts/2026-12-14.html","/posts/2026-12-13.html","/posts/2026-12-12.html","/posts/2026-12-11.html","/posts/2026-12-10.html","/posts/2026-12-09.html","/posts/2026-12-08.html","/posts/2026-12-07.html","/posts/2026-12-06.html","/posts/2026-12-05.html","/posts/2026-12-04.html","/posts/2026-12-03.html","/posts/2026-12-01.html","/posts/2026-11-30.html","/posts/2026-11-29.html","/posts/2026-11-28.html","/posts/2026-11-27.html","/posts/2026-11-26.html","/posts/2026-11-25.html","/posts/2026-11-24.html","/posts/2026-11-23.html","/posts/2026-11-22.html","/posts/2026-11-21.html","/posts/2026-11-20.html","/posts/2026-11-19.html","/posts/2026-11-18.html","/posts/2026-11-17.html","/posts/2026-11-16.html","/posts/2026-11-15.html","/posts/2026-11-14.html","/posts/2026-11-13.html","/posts/2026-11-12.html","/posts/2026-11-11.html","/posts/2026-11-10.html","/posts/2026-11-09.html","/posts/2026-11-08.html","/posts/2026-11-07.html","/posts/2026-11-06.html","/posts/2026-11-05.html","/posts/2026-11-04.html","/posts/2026-11-03.html","/posts/2026-11-02.html","/posts/2026-11-01.html","/posts/2026-10-31.html","/posts/2026-10-30.html","/posts/2026-10-29.html","/posts/2026-10-28.html","/posts/2026-10-26.html","/posts/2026-10-25.html","/posts/2026-10-24.html","/posts/2026-10-23.html","/posts/2026-10-22.html","/posts/2026-10-21.html","/posts/2026-10-20.html","/posts/2026-10-19.html","/posts/2026-10-18.html","/posts/2026-10-17.html","/posts/2026-10-16.html","/posts/2026-10-15.html","/posts/2026-10-14.html","/posts/2026-10-13.html","/posts/2026-10-12.html","/posts/2026-10-11.html","/posts/2026-10-10.html","/posts/2026-10-09.html","/posts/2026-10-08.html","/posts/2026-10-07.html","/posts/2026-10-06.html","/posts/2026-10-05.html","/posts/2026-10-04.html","/posts/2026-10-03.html","/posts/2026-10-02.html","/posts/2026-10-01.html","/posts/2026-09-30.html","/posts/2026-09-29.html","/posts/2026-09-28.html","/posts/2026-09-27.html","/posts/2026-09-26.html","/posts/2026-09-25.html","/posts/2026-09-24.html","/posts/2026-09-23.html","/posts/2026-09-22.html","/posts/2026-09-21.html","/posts/2026-09-20.html","/posts/2026-09-19.html","/posts/2026-09-18.html","/posts/2026-09-17.html","/posts/2026-09-16.html","/posts/2026-09-15.html","/posts/2026-09-14.html","/posts/2026-09-12.html","/posts/2026-09-11.html","/posts/2026-09-10.html","/posts/2026-09-09.html","/posts/2026-09-08.html","/posts/2026-09-07.html","/posts/2026-09-06.html","/posts/2026-09-05.html","/posts/2026-09-04.html","/posts/2026-09-03.html","/posts/2026-09-02.html","/posts/2026-09-01.html","/posts/2026-08-31.html","/posts/2026-08-30.html","/posts/2026-08-29.html","/posts/2026-08-28.html","/posts/2026-08-27.html","/posts/2026-08-26.html","/posts/2026-08-25.html","/posts/2026-08-24.html","/posts/2026-08-23.html","/posts/2026-08-22.html","/posts/2026-08-21.html","/posts/2026-08-20.html","/posts/2026-08-19.html","/posts/2026-08-18.html","/posts/2026-08-17.html","/posts/2026-08-16.html","/posts/2026-08-15.html","/posts/2026-08-14.html","/posts/2026-08-13.html","/posts/2026-08-12.html","/posts/2026-08-11.html","/posts/2026-08-10.html","/posts/2026-08-09.html","/posts/2026-08-08.html","/posts/2026-08-07.html","/posts/2026-08-06.html","/posts/2026-08-05.html","/posts/2026-08-03.html","/posts/2026-08-02.html","/posts/2026-08-01.html","/posts/2026-07-31.html","/posts/2026-07-30.html","/posts/2026-07-29.html","/posts/2026-07-28.html","/posts/2026-07-26.html","/posts/2026-07-25.html","/posts/2026-07-24.html","/posts/2026-07-23.html","/posts/2026-07-22.html","/posts/2026-07-21.html","/posts/2026-07-20.html","/posts/2026-07-19.html","/posts/2026-07-18.html","/posts/2026-07-17.html","/posts/2026-07-16.html","/posts/2026-07-15.html","/posts/2026-07-14.html","/posts/2026-07-13.html","/posts/2026-07-12.html","/posts/2026-07-11.html","/posts/2026-07-10.html","/posts/2026-07-09.html","/posts/2026-07-08.html","/posts/2026-07-07.html","/posts/2026-07-06.html","/posts/2026-07-05.html","/posts/2026-07-04.html","/posts/2026-07-03.html","/posts/2026-07-02.html","/posts/2026-07-01.html","/posts/2026-06-30.html","/posts/2026-06-29.html","/posts/2026-06-28.html","/posts/2026-06-27.html","/posts/2026-06-26.html","/posts/2026-06-25.html","/posts/2026-06-24.html","/posts/2026-06-22.html","/posts/2026-06-21.html","/posts/2026-06-20.html","/posts/2026-06-19.html","/posts/2026-06-18.html","/posts/2026-06-17.html","/posts/2026-06-16.html","/posts/2026-06-15.html","/posts/2026-06-14.html","/posts/2026-06-13.html","/posts/2026-06-10.html","/posts/2026-06-09.html","/posts/2026-06-08.html","/posts/2026-06-07.html","/posts/2026-06-06.html","/posts/2026-06-05.html","/posts/2026-06-04.html","/posts/2026-06-03.html","/posts/2026-06-02.html","/posts/2026-06-01.html","/posts/2026-05-31.html","/posts/2026-05-30.html","/posts/2026-05-29.html","/posts/2026-05-28.html","/posts/2026-05-27.html","/posts/2026-05-26.html","/posts/2026-05-25.html","/posts/2026-05-24.html","/posts/2026-05-23.html","/posts/2026-05-22.html","/posts/2026-05-21.html","/posts/2026-05-20.html","/posts/2026-05-19.html","/posts/2026-05-18.html","/posts/2026-05-17.html","/posts/2026-05-16.html","/posts/2026-05-14.html","/posts/2026-05-13.html","/posts/2026-05-12.html","/posts/2026-05-11.html","/posts/2026-05-10.html","/posts/2026-05-09.html","/posts/2026-05-08.html","/posts/2026-05-07.html","/posts/2026-05-06.html","/posts/2026-05-05.html","/posts/2026-05-04.html","/posts/2026-05-03.html","/posts/2026-05-02.html","/posts/2026-05-01.html","/posts/2026-04-30.html","/posts/2026-04-29.html","/posts/2026-04-28.html","/posts/2026-04-27.html","/posts/2026-04-26.html","/posts/2026-04-25.html","/posts/2026-04-24.html","/posts/2026-04-23.html","/posts/2026-04-22.html","/posts/2026-04-21.html","/posts/2026-04-20.html","/posts/2026-04-19.html","/posts/2026-04-18.html","/posts/2026-04-17.html","/posts/2026-04-16.html","/posts/2026-04-15.html","/posts/2026-04-14.html","/posts/2026-04-13.html","/posts/2026-04-12.html","/posts/2026-04-11.html","/posts/2026-04-10.html","/posts/2026-04-09.html","/posts/2026-04-08.html","/posts/2026-04-07.html","/posts/2026-04-06.html","/posts/2026-04-05.html","/posts/2026-04-04.html","/posts/2026-04-03.html","/posts/2026-04-02.html","/posts/2026-04-01.html","/posts/2026-03-31.html","/posts/2026-03-30.html","/posts/2026-03-29.html","/posts/2026-03-28.html","/posts/2026-03-27.html","/posts/2026-03-26.html","/posts/2026-03-25.html","/posts/2026-03-24.html","/posts/2026-03-23.html","/posts/2026-03-22.html","/posts/2026-03-21.html","/posts/2026-03-20.html","/posts/2026-03-19.html","/posts/2026-03-18.html","/posts/2026-03-17.html","/posts/2026-03-16.html","/posts/2026-03-14.html","/posts/2026-03-13.html","/posts/2026-03-12.html","/posts/2026-03-11.html","/posts/2026-03-10.html","/posts/2026-03-09.html","/posts/2026-03-08.html","/posts/2026-03-07.html","/posts/2026-03-06.html","/posts/2026-03-05.html","/posts/2026-03-04.html","/posts/2026-03-03.html","/posts/2026-03-02.html","/posts/2026-03-01.html","/posts/2026-02-28.html","/posts/2026-02-27.html","/posts/2026-02-26.html","/posts/2026-02-25.html","/posts/2026-02-24.html","/posts/2026-02-23.html","/posts/2026-02-22.html","/posts/2026-02-21.html","/posts/2026-02-20.html","/posts/2026-02-19.html","/posts/2026-02-18.html","/posts/2026-02-17.html","/posts/2026-02-16.html","/posts/2026-02-15.html","/posts/2026-02-14.html","/posts/2026-02-13.html","/posts/2026-02-12.html","/posts/2026-02-11.html","/posts/2026-02-10.html","/posts/2026-02-09.html","/posts/2026-02-08.html","/posts/2026-02-07.html","/posts/2026-02-06.html","/posts/2026-02-05.html","/posts/2026-02-04.html","/posts/2026-02-03.html","/posts/2026-02-02.html","/posts/2026-02-01.html","/posts/2026-01-31.html","/posts/2026-01-30.html","/posts/2026-01-29.html","/posts/2026-01-28.html","/posts/2026-01-27.html","/posts/2026-01-26.html","/posts/2026-01-25.html","/posts/2026-01-24.html","/posts/2026-01-23.html","/posts/2026-01-22.html","/posts/2026-01-21.html","/posts/2026-01-20.html","/posts/2026-01-19.html","/posts/2026-01-18.html","/posts/2026-01-17.html","/posts/2026-01-16.html","/posts/2026-01-15.html","/posts/2026-01-14.html","/posts/2026-01-13.html","/posts/2026-01-12.html","/posts/2026-01-11.html","/posts/2026-01-10.html","/posts/2026-01-09.html","/posts/2026-01-08.html","/posts/2026-01-07.html","/posts/2026-01-06.html","/posts/2026-01-05.html","/posts/2026-01-04.html","/posts/2026-01-03.html","/posts/2026-01-02.html","/posts/2026-01-01.html","/posts/2025-12-31.html","/posts/2025-12-29.html","/posts/2025-12-28.html","/posts/2025-12-27.html","/posts/2025-12-26.html","/posts/2025-12-25.html","/posts/2025-12-24.html","/posts/2025-12-23.html","/posts/2025-12-22.html","/posts/2025-12-21.html","/posts/2025-12-20.html","/posts/2025-12-19.html","/posts/2025-12-18.html","/posts/2025-12-17.html","/posts/2025-12-16.html","/posts/2025-12-15.html","/posts/2025-12-14.html","/posts/2025-12-13.html","/posts/2025-12-12.html","/posts/2025-12-11.html","/posts/2025-12-10.html","/posts/2025-12-09.html","/posts/2025-12-07.html","/posts/2025-12-06.html","/posts/2025-12-05.html","/posts/2025-12-04.html","/posts/2025-12-03.html","/posts/2025-12-02.html","/posts/2025-12-01.html","/posts/2025-11-30.html","/posts/2025-11-29.html","/posts/2025-11-28.html","/posts/2025-11-27.html","/posts/2025-11-26.html","/posts/2025-11-25.html","/posts/2025-11-24.html","/posts/2025-11-23.html","/posts/2025-11-22.html","/posts/2025-11-21.html","/posts/2025-11-20.html","/posts/2025-11-19.html","/posts/2025-11-17.html","/posts/2025-11-16.html","/posts/2025-11-15.html","/posts/2025-11-14.html","/posts/2025-11-13.html","/posts/2025-11-12.html","/posts/2025-11-11.html","/posts/2025-11-10.html","/posts/2025-11-09.html","/posts/2025-11-08.html","/posts/2025-11-07.html","/posts/2025-11-05.html","/posts/2025-11-04.html","/posts/2025-11-03.html","/posts/2025-11-02.html","/posts/2025-11-01.html","/posts/2025-10-31.html","/posts/2025-10-30.html","/posts/2025-10-29.html","/posts/2025-10-28.html","/posts/2025-10-27.html","/posts/2025-10-26.html","/posts/2025-10-25.html","/posts/2025-10-24.html","/posts/2025-10-23.html","/posts/2025-10-22.html","/posts/2025-10-21.html","/posts/2025-10-20.html","/posts/2025-10-19.html","/posts/2025-10-18.html","/posts/2025-10-17.html","/posts/2025-10-16.html","/posts/2025-10-15.html","/posts/2025-10-14.html","/posts/2025-10-13.html","/posts/2025-10-12.html","/posts/2025-10-11.html","/posts/2025-10-10.html","/posts/2025-10-09.html","/posts/2025-10-08.html","/posts/2025-10-07.html","/posts/2025-10-06.html","/posts/2025-10-05.html","/posts/2025-10-04.html","/posts/2025-10-03.html","/posts/2025-10-02.html","/posts/2025-10-01.html","/posts/2025-09-30.html","/posts/2025-09-29.html","/posts/2025-09-28.html","/posts/2025-09-27.html","/posts/2025-09-26.html","/posts/2025-09-25.html","/posts/2025-09-24.html","/posts/2025-09-23.html","/posts/2025-09-22.html","/posts/2025-09-21.html","/posts/2025-09-20.html","/posts/2025-09-19.html","/posts/2025-09-18.html","/posts/2025-09-17.html","/posts/2025-09-16.html","/posts/2025-09-15.html","/posts/2025-09-14.html","/posts/2025-09-13.html","/posts/2025-09-12.html","/posts/2025-09-11.html","/posts/2025-09-10.html","/posts/2025-09-09.html","/posts/2025-09-08.html","/posts/2025-09-07.html","/posts/2025-09-06.html","/posts/2025-09-05.html","/posts/2025-09-04.html","/posts/2025-09-03.html","/posts/2025-09-02.html","/posts/2025-09-01.html","/posts/2025-08-31.html","/posts/2025-08-30.html","/posts/2025-08-29.html","/posts/2025-08-28.html","/posts/2025-08-27.html","/posts/2025-08-26.html","/posts/2025-08-25.html","/posts/2025-08-24.html","/posts/2025-08-23.html","/posts/2025-08-22.html","/posts/2025-08-21.html","/posts/2025-08-20.html","/posts/2025-08-19.html","/posts/2025-08-18.html","/posts/2025-08-17.html","/posts/2025-08-16.html","/posts/2025-08-15.html","/posts/2025-08-14.html","/posts/2025-08-13.html","/posts/2025-08-12.html","/posts/2025-08-11.html","/posts/2025-08-10.html","/posts/2025-08-09.html","/posts/2025-08-08.html","/posts/2025-08-07.html","/posts/2025-08-06.html","/posts/2025-08-05.html","/posts/2025-08-04.html","/posts/2025-08-03.html","/posts/2025-08-02.html","/posts/2025-08-01.html","/posts/2025-07-30.html","/posts/2025-07-29.html","/posts/2025-07-28.html","/posts/2025-07-27.html","/posts/2025-07-26.html","/posts/2025-07-25.html","/posts/2025-07-24.html","/posts/2025-07-23.html","/posts/2025-07-22.html","/posts/2025-07-21.html","/posts/2025-07-20.html","/posts/2025-07-19.html","/posts/2025-07-18.html","/posts/2025-07-17.html","/posts/2025-07-16.html","/posts/2025-07-15.html","/posts/2025-07-14.html","/posts/2025-07-13.html","/posts/2025-07-12.html","/posts/2025-07-11.html","/posts/2025-07-10.html","/posts/2025-07-09.html","/posts/2025-07-08.html","/posts/2025-07-07.html","/posts/2025-07-06.html","/posts/2025-07-05.html","/posts/2025-07-04.html","/posts/2025-07-03.html","/posts/2025-07-02.html","/posts/2025-07-01.html","/posts/2025-06-30.html","/posts/2025-06-29.html","/posts/2025-06-28.html","/posts/2025-06-27.html","/posts/2025-06-26.html","/posts/2025-06-25.html","/posts/2025-06-24.html","/posts/2025-06-23.html","/posts/2025-06-22.html","/posts/2025-06-21.html","/posts/2025-06-20.html","/posts/2025-06-19.html","/posts/2025-06-18.html","/posts/2025-06-17.html","/posts/2025-06-16.html","/posts/2025-06-15.html","/posts/2025-06-14.html","/posts/2025-06-13.html","/posts/2025-06-12.html","/posts/2025-06-11.html","/posts/2025-06-10.html","/posts/2025-06-09.html","/posts/2025-06-08.html","/posts/2025-06-07.html","/posts/2025-06-06.html","/posts/2025-06-05.html","/posts/2025-06-04.html","/posts/2025-06-03.html","/posts/2025-06-02.html","/posts/2025-06-01.html","/posts/2025-05-31.html","/posts/2025-05-30.html","/posts/2025-05-29.html","/posts/2025-05-28.html","/posts/2025-05-27.html","/posts/2025-05-26.html","/posts/2025-05-25.html","/posts/2025-05-24.html","/posts/2025-05-23.html","/posts/2025-05-22.html","/posts/2025-05-21.html","/posts/2025-05-20.html","/posts/2025-05-19.html","/posts/2025-05-18.html","/posts/2025-05-17.html","/posts/2025-05-16.html","/posts/2025-05-15.html","/posts/2025-05-14.html","/posts/2025-05-13.html","/posts/2025-05-12.html","/posts/2025-05-11.html","/posts/2025-05-07.html"]'),gm=JSON.parse('{"article":{"/":{"path":"/article/","indexes":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587]}},"timeline":{"/":{"path":"/timeline/","indexes":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587]}}}'),Xo=ge(_m);La(Xo);const f2=e=>{const t=so(),a=Aa(),n=T0();return z(()=>{var s;const o=e??((s=a.value.blog)==null?void 0:s.key)??"";if(!o)return console.warn("useBlogCategory: key not found"),{path:"/",map:{}};if(!(o in Xo.value))throw new Error(`useBlogCategory: key ${o} is invalid`);const r=Xo.value[o][n.value],l={path:r.path,map:{}};for(const c in r.map){const p=r.map[c];l.map[c]={path:p.path,items:[]};for(const d of p.indexes){const{path:h,meta:u}=pa(m2[d]);l.map[c].items.push({path:h,info:u._blog})}t.value.path===p.path&&(l.currentItems=l.map[c].items)}return l})},e0=ge(gm);La(e0);const I2=e=>{const t=Aa(),a=T0();return z(()=>{var l;const n=e??((l=t.value.blog)==null?void 0:l.key)??"";if(!n)return console.warn("useBlogType: key not found"),{path:"/",items:[]};if(!(n in e0.value))throw new Error(`useBlogType: key ${e} is invalid`);const o=e0.value[n][a.value],r={path:o.path,items:[]};for(const s of o.indexes){const{path:c,meta:p}=pa(m2[s]);r.items.push({path:c,info:p._blog})}return r})},Tm={class:"article-wrapper"},vm={key:0},km=["onClick"],Mm={class:"title"},xm={class:"article-info"},Em={key:0,class:"author"},Om={key:1,class:"date"},ym={key:2,class:"category"},qm={key:3,class:"tag"},Rm=["innerHTML"],uo={__name:"ArticleList",props:{items:{type:Array,required:!0},isTimeline:Boolean},setup(e){return(t,a)=>(H(),ee("div",Tm,[e.items.length?Oe("",!0):(H(),ee("div",vm,"Nothing in here.")),(H(!0),ee(fe,null,ut(e.items,({info:n,path:o})=>(H(),ee("article",{key:o,class:"article",onClick:r=>t.$router.push(o)},[te("header",Mm,Ae((e.isTimeline?`${new Date(n.date).toLocaleDateString()}: `:"")+n.title),1),a[0]||(a[0]=te("hr",null,null,-1)),te("div",xm,[n.author?(H(),ee("span",Em,"Author: "+Ae(n.author),1)):Oe("",!0),n.date&&!e.isTimeline?(H(),ee("span",Om,"Date: "+Ae(new Date(n.date).toLocaleDateString()),1)):Oe("",!0),n.category?(H(),ee("span",ym,"Category: "+Ae(n.category.join(", ")),1)):Oe("",!0),n.tag?(H(),ee("span",qm,"Tag: "+Ae(n.tag.join(", ")),1)):Oe("",!0)]),n.excerpt?(H(),ee("div",{key:0,class:"excerpt",innerHTML:n.excerpt},null,8,Rm)):Oe("",!0)],8,km))),128))]))}},Pm={class:"page"},Lm={__name:"Article",setup(e){const t=I2("article");return(a,n)=>(H(),ke(_n,null,{page:_e(()=>[te("main",Pm,[le(uo,{items:Z(t).items},null,8,["items"])])]),_:1}))}},Cm={class:"page"},zm={class:"category-wrapper"},wm={class:"category-num"},Dm={__name:"Category",setup(e){const t=f2("category"),a=co();return(n,o)=>(H(),ke(_n,null,{page:_e(()=>[te("main",Cm,[te("div",zm,[(H(!0),ee(fe,null,ut(Z(t).map,({items:r,path:l},s)=>(H(),ke(Z(za),{key:s,to:l,active:Z(a)===l,class:"category"},{default:_e(()=>[vt(Ae(s)+" ",1),te("span",wm,Ae(r.length),1)]),_:2},1032,["to","active"]))),128))]),le(uo,{items:Z(t).currentItems??[]},null,8,["items"])])]),_:1}))}},Sm={class:"page"},Vm={class:"tag-wrapper"},Hm={class:"tag-num"},Nm={__name:"Tag",setup(e){const t=f2("tag"),a=co();return(n,o)=>(H(),ke(_n,null,{page:_e(()=>[te("main",Sm,[te("div",Vm,[(H(!0),ee(fe,null,ut(Z(t).map,({items:r,path:l},s)=>(H(),ke(Z(za),{key:s,to:l,active:Z(a)===l,class:"tag"},{default:_e(()=>[vt(Ae(s)+" ",1),te("span",Hm,Ae(r.length),1)]),_:2},1032,["to","active"]))),128))]),le(uo,{items:Z(t).currentItems??[]},null,8,["items"])])]),_:1}))}},Gm={class:"page"},Zm={__name:"Timeline",setup(e){const t=I2("timeline");return(a,n)=>(H(),ke(_n,null,{page:_e(()=>[te("main",Gm,[n[0]||(n[0]=te("h1",{class:"timeline-title"},"Timeline",-1)),le(uo,{items:Z(t).items,"is-timeline":""},null,8,["items"])])]),_:1}))}},jm=wt({layouts:{Article:Lm,Category:Dm,Tag:Nm,Timeline:Zm}}),Um=Object.freeze(Object.defineProperty({__proto__:null,default:jm},Symbol.toStringTag,{value:"Module"})),Ln=[fh,Oh,zh,Dh,$h,nA,cA,hA,bA,MA,bm,Um].map(e=>e.default).filter(Boolean),$m=JSON.parse('{"base":"/ai-reading-daily/","lang":"zh-CN","title":"AI Reading Hub","description":"All in AI，看见未来。 每天精选最值得读的AI文章，帮你筛掉时代的噪音。 以简讯见广度，以深读见洞察。 技术、趋势、思考，一站式掌握AI世界。","head":[["meta",{"name":"referrer","content":"same-origin"}]],"locales":{}}');var Za=ge($m),Bm=Up,Fm=()=>{const e=md({history:Bm(Ei("/ai-reading-daily/")),routes:[{name:"vuepress-route",path:"/:catchAll(.*)",components:{}}],scrollBehavior:(t,a,n)=>n||(t.hash?{el:t.hash}:{top:0})});return e.beforeResolve(async(t,a)=>{if(t.path!==a.path||a===Ot){const n=pa(t.fullPath);if(n.path!==t.fullPath)return n.path;const o=await n.loader();t.meta={...n.meta,_pageChunk:o}}else t.path===a.path&&(t.meta=a.meta)}),e},Wm=e=>{e.component("ClientOnly",v0),e.component("Content",k0),e.component("RouteLink",za)},Km=(e,t,a)=>{const n=z(()=>t.currentRoute.value.path),o=zl((k,x)=>({get(){return k(),t.currentRoute.value.meta._pageChunk},set(E){t.currentRoute.value.meta._pageChunk=E,x()}})),r=z(()=>Xt.resolveLayouts(a)),l=z(()=>Xt.resolveRouteLocale(Za.value.locales,n.value)),s=z(()=>Xt.resolveSiteLocaleData(Za.value,l.value)),c=z(()=>o.value.comp),p=z(()=>o.value.data),d=z(()=>p.value.frontmatter),h=z(()=>Xt.resolvePageHeadTitle(p.value,s.value)),u=z(()=>Xt.resolvePageHead(h.value,d.value,s.value)),f=z(()=>Xt.resolvePageLang(p.value,s.value)),b=z(()=>Xt.resolvePageLayout(p.value,r.value)),g={layouts:r,pageData:p,pageComponent:c,pageFrontmatter:d,pageHead:u,pageHeadTitle:h,pageLang:f,pageLayout:b,redirects:Yo,routeLocale:l,routePath:n,routes:Ma,siteData:Za,siteLocaleData:s};return e.provide(_0,g),Object.defineProperties(e.config.globalProperties,{$frontmatter:{get:()=>d.value},$head:{get:()=>u.value},$headTitle:{get:()=>h.value},$lang:{get:()=>f.value},$page:{get:()=>p.value},$routeLocale:{get:()=>l.value},$site:{get:()=>Za.value},$siteLocale:{get:()=>s.value},$withBase:{get:()=>M0}}),g},Qm=([e,t,a=""])=>{const n=Object.entries(t).map(([s,c])=>ht(c)?`[${s}=${JSON.stringify(c)}]`:c?`[${s}]`:"").join(""),o=`head > ${e}${n}`;return Array.from(document.querySelectorAll(o)).find(s=>s.innerText===a)??null},Ym=([e,t,a])=>{if(!ht(e))return null;const n=document.createElement(e);return f0(t)&&Object.entries(t).forEach(([o,r])=>{ht(r)?n.setAttribute(o,r):r&&n.setAttribute(o,"")}),ht(a)&&n.appendChild(document.createTextNode(a)),n},Jm=()=>{const e=bd(),t=g0();let a=[];const n=()=>{e.value.forEach(l=>{const s=Qm(l);s&&a.push(s)})},o=()=>{const l=[];return e.value.forEach(s=>{const c=Ym(s);c&&l.push(c)}),l},r=()=>{document.documentElement.lang=t.value;const l=o();a.forEach((s,c)=>{const p=l.findIndex(d=>s.isEqualNode(d));p===-1?(s.remove(),delete a[c]):l.splice(p,1)}),l.forEach(s=>document.head.appendChild(s)),a=[...a.filter(s=>!!s),...l]};$t(vd,r),rt(()=>{n(),Qe(e,r,{immediate:!1})})},Xm=Qc,e1=async()=>{var a;const e=Xm({name:"Vuepress",setup(){var r;Jm();for(const l of Ln)(r=l.setup)==null||r.call(l);const n=Ln.flatMap(({rootComponents:l=[]})=>l.map(s=>Y(s))),o=_d();return()=>[Y(o.value),n]}}),t=Fm();Wm(e),Km(e,t,Ln);for(const n of Ln)await((a=n.enhance)==null?void 0:a.call(n,{app:e,router:t,siteData:Za}));return e.use(t),{app:e,router:t}};e1().then(({app:e,router:t})=>{t.isReady().then(()=>{e.mount("#app")})});export{Ao as _,pc as a,te as b,ee as c,e1 as createVueApp,H as o};
