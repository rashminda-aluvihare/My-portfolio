import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{A as t,B as n,C as r,D as i,E as a,F as o,I as s,L as c,M as l,N as u,O as d,P as f,R as p,S as m,T as h,_ as g,a as _,b as v,c as y,d as b,f as x,g as S,h as C,i as w,j as T,k as E,l as D,m as O,n as k,o as A,p as j,r as M,s as N,t as ee,u as P,v as F,w as te,x as ne,y as re,z as ie}from"./vendor-react-Dti635wO.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var I=e(n(),1),ae=p(),L=ie(),R=ee();function oe({theme:e=`light`,toggleTheme:t}){let[n,r]=(0,I.useState)(!1),[i,a]=(0,I.useState)(`home`),o=e===`dark`,s=[{label:`Home`,href:`#home`},{label:`About`,href:`#about`},{label:`Experience`,href:`#experience`},{label:`Projects`,href:`#projects`},{label:`Education`,href:`#education`},{label:`Certifications`,href:`#certifications`},{label:`Skills`,href:`#skills`},{label:`Activities`,href:`#activities`},{label:`Blogs`,href:`#blogs`},{label:`Contact`,href:`#contact`}];return(0,I.useEffect)(()=>{let e=()=>{let e=[`home`,`about`,`experience`,`projects`,`education`,`certifications`,`skills`,`activities`,`blogs`,`contact`],t=window.scrollY+200;for(let n of e){let e=document.getElementById(n);if(e){let r=e.offsetTop,i=e.offsetHeight;if(t>=r&&t<r+i){a(n);break}}}};return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[]),(0,I.useEffect)(()=>(n?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[n]),(0,R.jsxs)(`nav`,{className:`portfolio-navbar`,style:{position:`fixed`,top:`18px`,left:`50%`,transform:`translateX(-50%)`,width:`max-content`,maxWidth:`94%`,zIndex:n?99996:1e3,borderRadius:`9999px`,padding:`4px 8px 4px 12px`,background:o?`rgba(14, 14, 17, 0.78)`:`rgba(255, 255, 255, 0.72)`,backdropFilter:`blur(14px)`,WebkitBackdropFilter:`blur(14px)`,border:o?`1px solid rgba(250, 250, 250, 0.12)`:`1px solid rgba(10, 10, 10, 0.08)`,boxShadow:`none`,display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`10px`,transition:`background-color 0.25s ease, border-color 0.25s ease`},children:[(0,R.jsxs)(`div`,{className:`nav-links-desktop`,style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,R.jsx)(`ul`,{style:{display:`flex`,alignItems:`center`,listStyle:`none`,gap:`2px`,margin:0,padding:0},children:s.map(e=>{let t=e.href.substring(1),n=i===t,r=o?n?`#FAFAFA`:`rgba(250, 250, 250, 0.72)`:n?`#0A0A0A`:`rgba(10, 10, 10, 0.72)`;return(0,R.jsx)(`li`,{children:(0,R.jsx)(`a`,{href:e.href,style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,minHeight:`38px`,padding:`0 11px`,borderRadius:`9999px`,color:r,background:n?o?`rgba(250, 250, 250, 0.14)`:`rgba(10, 10, 10, 0.07)`:`transparent`,textDecoration:`none`,fontWeight:n?500:400,fontSize:`0.875rem`,letterSpacing:`-0.01em`,transition:`opacity 0.2s ease, background-color 0.2s ease, color 0.2s ease`,position:`relative`,fontFamily:`var(--font-albert-sans, 'Albert Sans', sans-serif)`,whiteSpace:`nowrap`},onMouseEnter:e=>{e.currentTarget.style.opacity=`0.65`},onMouseLeave:e=>{e.currentTarget.style.opacity=`1`},children:e.label})},e.label)})}),t&&(0,R.jsx)(`button`,{onClick:t,"aria-label":o?`Switch to Light Mode`:`Switch to Dark Mode`,title:o?`Switch to Light Mode`:`Switch to Dark Mode`,style:{display:`flex`,alignItems:`center`,justifyContent:`center`,width:`36px`,height:`36px`,borderRadius:`9999px`,background:o?`rgba(250, 250, 250, 0.08)`:`rgba(255, 255, 255, 0.58)`,border:o?`1px solid rgba(250, 250, 250, 0.10)`:`1px solid rgba(15, 23, 42, 0.06)`,color:o?`#F59E0B`:`rgba(9, 9, 11, 0.78)`,cursor:`pointer`,transition:`transform 0.2s ease, opacity 0.2s ease`,boxShadow:`none`},onMouseEnter:e=>{e.currentTarget.style.transform=`rotate(18deg)`,e.currentTarget.style.opacity=`0.75`},onMouseLeave:e=>{e.currentTarget.style.transform=`none`,e.currentTarget.style.opacity=`1`},children:o?(0,R.jsx)(y,{size:16,strokeWidth:2}):(0,R.jsx)(b,{size:15,strokeWidth:2})}),(0,R.jsx)(`a`,{href:`#contact`,style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,minHeight:`38px`,gap:`6px`,background:o?`#FAFAFA`:`#0A0A0A`,border:o?`1px solid #FAFAFA`:`1px solid #0A0A0A`,color:o?`#09090B`:`#FFFFFF`,textDecoration:`none`,fontSize:`0.855rem`,fontWeight:500,letterSpacing:`-0.015em`,padding:`0 16px`,borderRadius:`9999px`,transition:`transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease`,boxShadow:o?`none`:`0 4px 14px rgba(9, 9, 11, 0.06)`,fontFamily:`var(--font-albert-sans, 'Albert Sans', sans-serif)`,whiteSpace:`nowrap`},onMouseEnter:e=>{e.currentTarget.style.transform=`translateY(-1px)`},onMouseLeave:e=>{e.currentTarget.style.transform=`none`},children:(0,R.jsx)(`span`,{children:`Get in Touch`})})]}),(0,R.jsx)(`div`,{className:`mobile-bar-wrapper`,style:{display:`none`,alignItems:`center`,gap:`8px`},children:(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[t&&(0,R.jsx)(`button`,{onClick:t,"aria-label":o?`Switch to Light Mode`:`Switch to Dark Mode`,style:{background:o?`#1C1C21`:`#F4F4F5`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,border:o?`1px solid #27272A`:`1px solid rgba(9, 9, 11, 0.08)`,cursor:`pointer`,color:o?`#F59E0B`:`#3F3F46`,display:`flex`,alignItems:`center`,justifyContent:`center`,width:`38px`,height:`38px`,borderRadius:`50%`,boxShadow:`0 4px 12px rgba(0, 0, 0, 0.2)`,transition:`all 0.2s ease`},children:o?(0,R.jsx)(y,{size:17,strokeWidth:2.4}):(0,R.jsx)(b,{size:16,strokeWidth:2.3})}),(0,R.jsx)(`button`,{onClick:()=>r(!n),style:{background:n?`#18181B`:o?`#1C1C21`:`rgba(255, 255, 255, 0.92)`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,border:n?`1px solid #18181B`:o?`1px solid #27272A`:`1px solid rgba(9, 9, 11, 0.08)`,cursor:`pointer`,color:n?`#FFFFFF`:o?`#F4F4F5`:`#09090B`,display:`flex`,alignItems:`center`,justifyContent:`center`,width:`38px`,height:`38px`,borderRadius:`50%`,boxShadow:`0 4px 14px rgba(0, 0, 0, 0.25)`,transition:`all 0.25s cubic-bezier(0.16, 1, 0.3, 1)`},"aria-label":`Toggle Navigation Menu`,children:n?(0,R.jsx)(w,{size:19,strokeWidth:2.4}):(0,R.jsx)(x,{size:19,strokeWidth:2.3})})]})}),n&&typeof document<`u`&&(0,L.createPortal)((0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{onClick:()=>r(!1),style:{position:`fixed`,inset:0,background:o?`rgba(6, 13, 21, 0.72)`:`rgba(9, 9, 11, 0.42)`,backdropFilter:`blur(6px)`,WebkitBackdropFilter:`blur(6px)`,zIndex:99990}}),(0,R.jsxs)(`div`,{className:`mobile-drawer-box`,style:{position:`fixed`,top:`64px`,right:`12px`,left:`12px`,maxWidth:`400px`,margin:`0 auto`,maxHeight:`calc(100vh - 80px)`,overflowY:`auto`,background:o?`#141417`:`#FFFFFF`,border:o?`1px solid #27272A`:`1px solid rgba(9, 9, 11, 0.09)`,borderRadius:`20px`,padding:`16px 14px`,boxShadow:o?`0 20px 45px rgba(0, 0, 0, 0.75)`:`0 20px 45px rgba(9, 9, 11, 0.14)`,display:`flex`,flexDirection:`column`,gap:`12px`,zIndex:99995,animation:`modalFadeIn 0.22s ease`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`0 4px 6px`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.76rem`,fontWeight:800,letterSpacing:`0.08em`,color:`#18181B`,textTransform:`uppercase`,fontFamily:`var(--font-display)`},children:`Navigation Menu`}),(0,R.jsxs)(`button`,{onClick:()=>r(!1),"aria-label":`Close menu`,style:{background:o?`rgba(255,255,255,0.06)`:`#F4F4F5`,border:o?`1px solid #27272A`:`1px solid rgba(9, 9, 11, 0.08)`,cursor:`pointer`,color:o?`#A1A1AA`:`#71717A`,display:`inline-flex`,alignItems:`center`,gap:`4px`,fontSize:`0.76rem`,fontWeight:600,padding:`4px 8px`,borderRadius:`8px`,transition:`all 0.15s ease`},children:[(0,R.jsx)(`span`,{children:`Close`}),(0,R.jsx)(w,{size:13})]})]}),(0,R.jsx)(`ul`,{style:{listStyle:`none`,padding:0,margin:0,display:`flex`,flexDirection:`column`,gap:`4px`},children:s.map(e=>{let t=e.href.substring(1),n=i===t;return(0,R.jsx)(`li`,{children:(0,R.jsxs)(`a`,{href:e.href,onClick:()=>r(!1),style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,minHeight:`48px`,color:n?o?`#D4D4D8`:`#18181B`:o?`#F4F4F5`:`#09090B`,fontWeight:n?700:600,textDecoration:`none`,fontSize:`0.98rem`,padding:`10px 16px`,borderRadius:`12px`,background:n?o?`rgba(161, 161, 170, 0.14)`:`rgba(24, 24, 27, 0.09)`:`transparent`,border:n?`1px solid rgba(24, 24, 27, 0.28)`:`1px solid transparent`,fontFamily:`var(--font-display)`,transition:`all 0.15s ease`},children:[(0,R.jsx)(`span`,{children:e.label}),n?(0,R.jsx)(`span`,{style:{width:`8px`,height:`8px`,borderRadius:`50%`,background:o?`#D4D4D8`:`#18181B`,boxShadow:o?`0 0 10px rgba(161, 161, 170, 0.7)`:`0 0 8px rgba(24, 24, 27, 0.5)`}}):(0,R.jsx)(`span`,{style:{color:o?`#71717A`:`#9EB1C4`,fontSize:`0.82rem`},children:`→`})]})},e.label)})}),(0,R.jsx)(`div`,{style:{height:`1px`,background:o?`#27272A`:`rgba(9, 9, 11, 0.08)`,margin:`2px 0`}}),(0,R.jsx)(`a`,{href:`#contact`,onClick:()=>r(!1),style:{display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`8px`,minHeight:`48px`,background:o?`linear-gradient(135deg, #18181B, #27272A)`:`#09090B`,color:`#FFFFFF`,textDecoration:`none`,fontWeight:700,fontSize:`0.96rem`,padding:`12px`,borderRadius:`14px`,textAlign:`center`,fontFamily:`var(--font-display)`,boxShadow:o?`0 4px 16px rgba(24, 24, 27, 0.38)`:`0 6px 18px rgba(9, 9, 11, 0.18)`},children:(0,R.jsx)(`span`,{children:`Get in Touch`})})]})]}),document.body),(0,R.jsx)(`style`,{children:`
        @media (min-width: 1025px) and (max-width: 1240px) {
          nav.portfolio-navbar {
            padding: 4px 8px !important;
            gap: 6px !important;
          }
          nav.portfolio-navbar .nav-links-desktop {
            gap: 5px !important;
          }
          nav.portfolio-navbar .nav-links-desktop ul a {
            padding: 0 7px !important;
            font-size: 0.81rem !important;
          }
        }
        @media (max-width: 1024px) {
          nav.portfolio-navbar {
            top: max(12px, env(safe-area-inset-top)) !important;
            right: 12px !important;
            left: auto !important;
            transform: none !important;
            width: auto !important;
            max-width: max-content !important;
            border-radius: 9999px !important;
            padding: 5px 6px !important;
            box-sizing: border-box !important;
          }
          .nav-links-desktop {
            display: none !important;
          }
          .mobile-bar-wrapper {
            display: flex !important;
            width: auto !important;
            gap: 8px !important;
          }
        }
      `})]})}function se(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function ce(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var le={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},ue={duration:.5,overwrite:!1,delay:0},de,fe,pe,me=1e8,z=1/me,he=Math.PI*2,ge=he/4,_e=0,B=Math.sqrt,ve=Math.cos,ye=Math.sin,V=function(e){return typeof e==`string`},H=function(e){return typeof e==`function`},be=function(e){return typeof e==`number`},U=function(e){return e===void 0},W=function(e){return typeof e==`object`},xe=function(e){return e!==!1},Se=function(){return typeof window<`u`},Ce=function(e){return H(e)||V(e)},we=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Te=Array.isArray,Ee=/random\([^)]+\)/g,De=/,\s*/g,Oe=/(?:-?\.?\d|\.)+/gi,ke=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ae=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,je=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Me=/[+-]=-?[.\d]+/,Ne=/[^,'"\[\]\s]+/gi,Pe=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Fe,Ie,Le,Re,ze={},Be={},Ve,He=function(e){return(Be=bt(e,ze))&&zr},Ue=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},We=function(e,t){return!t&&console.warn(e)},Ge=function(e,t){return e&&(ze[e]=t)&&Be&&(Be[e]=t)||ze},Ke=function(){return 0},qe={suppressEvents:!0,isStart:!0,kill:!1},Je={suppressEvents:!0,kill:!1},Ye={suppressEvents:!0},Xe={},Ze=[],Qe={},$e,et={},tt={},nt=30,rt=[],it=``,at=function(e){var t=e[0],n,r;if(W(t)||H(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=rt.length;r--&&!rt[r].targetTest(t););n=rt[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Yn(e[r],n)))||e.splice(r,1);return e},ot=function(e){return e._gsap||at(rn(e))[0]._gsap},st=function(e,t,n){return(n=e[t])&&H(n)?e[t]():U(n)&&e.getAttribute&&e.getAttribute(t)||n},ct=function(e,t){return(e=e.split(`,`)).forEach(t)||e},lt=function(e){return Math.round(e*1e5)/1e5||0},ut=function(e){return Math.round(e*1e7)/1e7||0},dt=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},ft=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},pt=function(){var e=Ze.length,t=Ze.slice(0),n,r;for(Qe={},Ze.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},mt=function(e){return!!(e._initted||e._startAt||e.add)},ht=function(e,t,n,r){Ze.length&&!fe&&pt(),e.render(t,n,r||!!(fe&&t<0&&mt(e))),Ze.length&&!fe&&pt()},gt=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(Ne).length<2?t:V(e)?e.trim():e},_t=function(e){return e},vt=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yt=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},bt=function(e,t){for(var n in t)e[n]=t[n];return e},xt=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=W(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},St=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Ct=function(e){var t=e.parent||Fe,n=e.keyframes?yt(Te(e.keyframes)):vt;if(xe(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},wt=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Tt=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Et=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Dt=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ot=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},kt=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},At=function(e,t,n,r){return e._startAt&&(fe?e._startAt.revert(Je):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},jt=function e(t){return!t||t._ts&&e(t.parent)},Mt=function(e){return e._repeat?Nt(e._tTime,e=e.duration()+e._rDelay)*e:0},Nt=function(e,t){var n=Math.floor(e=ut(e/t));return e&&n===e?n-1:n},Pt=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ft=function(e){return e._end=ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||z)||0))},It=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=ut(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ft(e),n._dirty||Ot(n,e)),e},Lt=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Pt(e.rawTime(),t),(!t._dur||Zt(0,t.totalDuration(),n)-t._tTime>z)&&t.render(n,!0)),Ot(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-z}},Rt=function(e,t,n,r){return t.parent&&Dt(t),t._start=ut((be(n)?n:!n&&Ht(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Fe?Jt(e,n,t):e._time)+t._delay),t._end=ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Tt(e,t,`_first`,`_last`,e._sort?`_start`:0),Ht(t)||(e._recent=t),r||Lt(e,t),e._ts<0&&It(e,e._tTime),e},zt=function(e,t){return(ze.ScrollTrigger||Ue(`scrollTrigger`,t))&&ze.ScrollTrigger.create(t,e)},Bt=function(e,t,n,r,i){if(ir(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!fe&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&$e!==In.frame)return Ze.push(e),e._lazy=[i,r],1},Vt=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Ht=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Ut=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Vt(e)&&!(!e._initted&&Ht(e))||(e._ts<0||e._dp._ts<0)&&!Ht(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=Zt(0,e._tDur,t),l=Nt(s,o),e._yoyo&&l&1&&(a=1-a),l!==Nt(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||fe||r||e._zTime===z||!t&&e._zTime){if(!e._initted&&Bt(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?z:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&At(e,t,n,!0),e._onUpdate&&!n&&xn(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&xn(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Dt(e,1),!n&&!fe&&(xn(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Wt=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Gt=function(e,t,n,r){var i=e._repeat,a=ut(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:ut(a*(i+1)+e._rDelay*i):a,o>0&&!r&&It(e,e._tTime=e._tDur*o),e.parent&&Ft(e),n||Ot(e.parent,e),e},Kt=function(e){return e instanceof Zn?Ot(e):Gt(e,e._dur)},qt={_start:0,endTime:Ke,totalDuration:Ke},Jt=function e(t,n,r){var i=t.labels,a=t._recent||qt,o=t.duration()>=me?a.endTime(!1):t._dur,s,c,l;return V(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Te(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Yt=function(e,t,n){var r=be(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=xe(s.vars.inherit)&&s.parent;a.immediateRender=xe(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new dr(t[0],a,t[i+1])},Xt=function(e,t){return e||e===0?t(e):t},Zt=function(e,t,n){return n<e?e:n>t?t:n},Qt=function(e,t){return!V(e)||!(t=Pe.exec(e))?``:t[1]},$t=function(e,t,n){return Xt(n,function(n){return Zt(e,t,n)})},en=[].slice,tn=function(e,t){return e&&W(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&W(e[0]))&&!e.nodeType&&e!==Ie},nn=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return V(e)&&!t||tn(e,1)?(r=n).push.apply(r,rn(e)):n.push(e)})||n},rn=function(e,t,n){return pe&&!t&&pe.selector?pe.selector(e):V(e)&&!n&&(Le||!Ln())?en.call((t||Re).querySelectorAll(e),0):Te(e)?nn(e,n):tn(e)?en.call(e,0):e?[e]:[]},an=function(e){return e=rn(e)[0]||We(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return rn(t,n.querySelectorAll?n:n===e?We(`Invalid scope`)||Re.createElement(`div`):e)}},on=function(e){return e.sort(function(){return .5-Math.random()})},sn=function(e){if(H(e))return e;var t=W(e)?e:{each:e},n=Wn(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return V(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,me])[1],!S){for(b=-me;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===me?0:s?f*u/S-.5:r/S|0,b=0,x=me,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):B(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&on(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=Qt(t.amount||t.each)||0,n=n&&f<0?Un(n):n}return f=(p[e]-p.min)/p.max||0,ut(p.b+(n?n(f):f)*p.v)+p.u}},cn=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=ut(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(be(n)?0:Qt(n))}},ln=function(e,t){var n=Te(e),r,i;return!n&&W(e)&&(r=n=e.radius||me,e.values?(e=rn(e.values),(i=!be(e[0]))&&(r*=r)):e=cn(e.increment)),Xt(t,n?H(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=me,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||be(t)?s:s+Qt(t)}:cn(e))},un=function(e,t,n,r){return Xt(Te(e)?!t:n===!0?!!(n=0):!r,function(){return Te(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},dn=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},fn=function(e,t){return function(n){return e(parseFloat(n))+(t||Qt(n))}},pn=function(e,t,n){return vn(e,t,0,1,n)},mn=function(e,t,n){return Xt(n,function(n){return e[~~t(n)]})},hn=function e(t,n,r){var i=n-t;return Te(t)?mn(t,e(0,t.length),n):Xt(r,function(e){return(i+(e-t)%i)%i+t})},gn=function e(t,n,r){var i=n-t,a=i*2;return Te(t)?mn(t,e(0,t.length-1),n):Xt(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},_n=function(e){return e.replace(Ee,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(De);return un(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},vn=function(e,t,n,r,i){var a=t-e,o=r-n;return Xt(i,function(t){return n+((t-e)/a*o||0)})},yn=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=V(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Te(t)&&!Te(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=bt(Te(t)?[]:{},t));if(!u){for(c in n)$n.call(s,t,c,`get`,n[c]);a=function(e){return br(e,s)||(o?t.p:t)}}}return Xt(r,a)},bn=function(e,t,n){var r=e.labels,i=me,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},xn=function(e,t,n){var r=e.vars,i=r[t],a=pe,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&Ze.length&&pt(),o&&(pe=o),l=s?i.apply(c,s):i.call(c),pe=a,l},Sn=function(e){return Dt(e),e.scrollTrigger&&e.scrollTrigger.kill(!!fe),e.progress()<1&&xn(e,`onInterrupt`),e},Cn,wn=[],Tn=function(e){if(e)if(e=!e.name&&e.default||e,Se()||e.headless){var t=e.name,n=H(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Ke,render:br,add:$n,kill:Sr,modifier:xr,rawVars:0},a={targetTest:0,get:0,getSetter:gr,aliases:{},register:0};if(Ln(),e!==r){if(et[t])return;vt(r,vt(St(e,i),a)),bt(r.prototype,bt(i,St(e,a))),et[r.prop=t]=r,e.targetTest&&(rt.push(r),Xe[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Ge(t,r),e.register&&e.register(zr,r,Tr)}else wn.push(e)},En=255,Dn={aqua:[0,En,En],lime:[0,En,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,En],navy:[0,0,128],white:[En,En,En],olive:[128,128,0],yellow:[En,En,0],orange:[En,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[En,0,0],pink:[En,192,203],cyan:[0,En,En],transparent:[En,En,En,0]},On=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*En+.5|0},kn=function(e,t,n){var r=e?be(e)?[e>>16,e>>8&En,e&En]:0:Dn.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Dn[e])r=Dn[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&En,r&En,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&En,e&En]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Oe),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=On(s+1/3,i,a),r[1]=On(s,i,a),r[2]=On(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(ke),n&&r.length<4&&(r[3]=1),r}else r=e.match(Oe)||Dn.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/En,a=r[1]/En,o=r[2]/En,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},An=function(e){var t=[],n=[],r=-1;return e.split(Mn).forEach(function(e){var i=e.match(Ae)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},jn=function(e,t,n){var r=``,i=(e+r).match(Mn),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=kn(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=An(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Mn,`1`).split(Ae),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Mn),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Mn=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Dn)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Nn=/hsl[a]?\(/,Pn=function(e){var t=e.join(` `),n;if(Mn.lastIndex=0,Mn.test(t))return n=Nn.test(t),e[1]=jn(e[1],n),e[0]=jn(e[0],n,An(e[1])),!0},Fn,In=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){Ve&&(!Le&&Se()&&(Ie=Le=window,Re=Ie.document||{},ze.gsap=zr,(Ie.gsapVersions||=[]).push(zr.version),He(Be||Ie.GreenSockGlobals||!Ie.gsap&&Ie||{}),wn.forEach(Tn)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Fn=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Fn=0,l=Ke},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Ln(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Ln=function(){return!Fn&&In.wake()},G={},Rn=/^[\d.\-M][\d.\-,\s]/,zn=/["']/g,Bn=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(zn,``).trim():+c,r=s.substr(o+1).trim();return t},Vn=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Hn=function(e){var t=(e+``).split(`(`),n=G[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Bn(t[1])]:Vn(e).split(`,`).map(gt)):G._CE&&Rn.test(e)?G._CE(``,e):n},Un=function(e){return function(t){return 1-e(1-t)}},Wn=function(e,t){return e&&(H(e)?e:G[e]||Hn(e))||t},Gn=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return ct(e,function(e){for(var t in G[e]=ze[e]=i,G[a=e.toLowerCase()]=n,i)G[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=G[e+`.`+t]=i[t]}),i},Kn=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},qn=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/he*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*ye((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Kn(s);return a=he/a,c.config=function(n,r){return e(t,n,r)},c},Jn=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Kn(r);return i.config=function(n){return e(t,n)},i};ct(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Gn(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),G.Linear.easeNone=G.none=G.Linear.easeIn,Gn(`Elastic`,qn(`in`),qn(`out`),qn()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Gn(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Gn(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Gn(`Circ`,function(e){return-(B(1-e*e)-1)}),Gn(`Sine`,function(e){return e===1?1:-ve(e*ge)+1}),Gn(`Back`,Jn(`in`),Jn(`out`),Jn()),G.SteppedEase=G.steps=ze.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-z;return function(e){return((r*Zt(0,a,e)|0)+i)*n}}},ue.ease=G[`quad.out`],ct(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return it+=e+`,`+e+`Params,`});var Yn=function(e,t){this.id=_e++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:st,this.set=t?t.getSetter:gr},Xn=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Gt(this,+e.duration,1,1),this.data=e.data,pe&&(this._ctx=pe,pe.data.push(this)),Fn||In.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Gt(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Ln(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(It(this,e),!n._dp||n.parent||Lt(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Rt(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===z||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),ht(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Mt(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Mt(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Nt(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-z?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Pt(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-z?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(Zt(-Math.abs(this._delay),i,n),t!==!1),Ft(this),kt(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e)if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ln(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==z,r;if(n)for(this._tTime-=z,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+z){n=!1;break}r=r._next}this.totalTime(t,n)}return this},t.startTime=function(e){if(arguments.length){this._start=ut(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Rt(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(xe(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Pt(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=Ye);var t=fe;return fe=e,mt(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),fe=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Kt(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Kt(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Jt(this,e),xe(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,xe(t)),this._dur||(this._zTime=-z),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-z:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-z,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-z)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=H(e)?e:_t,a=function(){var e=t.then;t.then=null,n&&n(),H(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Sn(this)},e}();vt(Xn.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-z,_prom:0,_ps:!1,_rts:1});var Zn=function(e){ce(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=xe(t.sortChildren),Fe&&Rt(t.parent||Fe,se(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&zt(se(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Yt(0,arguments,this),this},n.from=function(e,t,n){return Yt(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Yt(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Ct(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new dr(e,t,Jt(this,n),1),this},n.call=function(e,t,n){return Rt(this,dr.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new dr(e,n,Jt(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Ct(n).immediateRender=xe(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Ct(r).immediateRender=xe(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:ut(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Fe&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=ut(o%f),o===i?(d=this._repeat,c=a):(_=ut(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Nt(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:ut(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&xn(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=Wt(this,ut(r),ut(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(xn(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-z);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||fe&&mt(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-z:z);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-z)._zTime=c>=r?1:-1,this._ts))return this._start=g,Ft(this),this.render(e,t,n);this._onUpdate&&!t&&xn(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g===this._start||Math.abs(h)!==Math.abs(this._ts))&&(this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Dt(this,1),!t&&!(e<0&&!r)&&(o||r||!i)&&(xn(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(be(t)||(t=Jt(this,t,e)),!(e instanceof Xn)){if(Te(e))return e.forEach(function(e){return n.add(e,t)}),this;if(V(e))return this.addLabel(e,t);if(H(e))e=dr.delayedCall(0,e);else return this}return this===e?this:Rt(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-me);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof dr?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return V(e)?this.removeLabel(e):H(e)?this.killTweensOf(e):(e.parent===this&&Et(this,e),e===this._recent&&(this._recent=this._last),Ot(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ut(In.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Jt(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=dr.delayedCall(0,t||Ke,n);return r.data=`isPause`,this._hasPause=1,Rt(this,r,Jt(this,e))},n.removePause=function(e){var t=this._first;for(e=Jt(this,e);t;)t._start===e&&t.data===`isPause`&&Dt(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)nr!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=rn(e),i=this._first,a=be(t),o;i;)i instanceof dr?ft(i._targets,r)&&(a?(!nr||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Jt(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=dr.to(n,vt({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||z,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&Gt(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,vt({startAt:{time:Jt(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),bn(this,Jt(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),bn(this,Jt(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+z)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=ut(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Ot(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Ot(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=me,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Rt(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=ut(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Gt(n,n===Fe&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Fe._ts&&(ht(Fe,Pt(e,Fe)),$e=In.frame),In.frame>=nt){nt+=le.autoSleep||120;var t=Fe._first;if((!t||!t._ts)&&le.autoSleep&&In._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||In.sleep()}}},t}(Xn);vt(Zn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Qn=function(e,t,n,r,i,a,o){var s=new Tr(this._pt,e,t,0,1,yr,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=_n(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(je)||[];u=je.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?dt(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=je.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Me.test(r)||g)&&(s.e=0),this._pt=s,s},$n=function(e,t,n,r,i,a,o,s,c,l){H(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?H(u)?c?e[t.indexOf(`set`)||!H(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=H(u)?c?mr:pr:fr,p;if(V(r)&&(~r.indexOf(`random(`)&&(r=_n(r)),r.charAt(1)===`=`&&(p=dt(d,r)+(Qt(d)||0),(p||p===0)&&(r=p))),!l||d!==r||rr)return!isNaN(d*r)&&r!==``?(p=new Tr(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?vr:_r,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Ue(t,r),Qn.call(this,e,t,d,r,f,s||le.stringFilter,c))},er=function(e,t,n,r,i){if(H(e)&&(e=cr(e,i,t,n,r)),!W(e)||e.style&&e.nodeType||Te(e)||we(e))return V(e)?cr(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=cr(e[o],i,t,n,r);return a},tr=function(e,t,n,r,i,a){var o,s,c,l;if(et[e]&&(o=new et[e]).init(i,o.rawVars?t[e]:er(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Tr(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Cn))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},nr,rr,ir=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!de,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,ee;if(b&&(!f||!a)&&(a=`none`),t._ease=Wn(a,ue.ease),t._rEase=x&&(Wn(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?ot(g[0]).harness:0,N=k&&i[k.prop],S=St(i,Xe),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?Je:qe),h._lazy=0),o){if(Dt(t._startAt=dr.set(g,vt({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&xe(c),startAt:null,delay:0,onUpdate:l&&function(){return xn(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(fe||!s&&!p)&&t._startAt.revert(Je),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=vt({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&xe(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),Dt(t._startAt=dr.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(fe?t._startAt.revert(Je):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,z,z);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&xe(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||at(g)[C]._gsap,t._ptLookup[C]=j={},Qe[O.id]&&Ze.length&&pt(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Tr(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)et[w]&&(A=tr(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=$n.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(nr=t,Fe.killTweensOf(E,j,t.globalTime(n)),ee=!t.parent,nr=0),t._pt&&c&&(Qe[O.id]=1)}D&&wr(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!ee,f&&n<=0&&b.render(me,!0,!0)},ar=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return rr=1,e.vars[t]=`+=0`,ir(e,o),rr=0,s?We(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&=lt(n)+Qt(u.e),u.b&&=l.s+Qt(u.b)},or=function(e,t){var n=e[0]?ot(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=bt({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},sr=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Te(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},cr=function(e,t,n,r,i){return H(e)?e.call(t,n,r,i):V(e)&&~e.indexOf(`random(`)?_n(e):e},lr=it+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,ur={};ct(lr+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return ur[e]=1}),lr=lr.split(`,`);var dr=function(e){ce(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Ct(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Fe,g=(Te(t)||we(t)?be(t[0]):`length`in n)?[t]:rn(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?at(g):We(`GSAP target `+t+` not found. https://gsap.com`,!le.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Ce(s)||Ce(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Zn({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=se(a),_._start=0,u||Ce(s)||Ce(c)){if(b=g.length,C=u&&sn(u),W(u))for(x in u)~lr.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=St(n,ur),y.stagger=0,T&&(y.easeReverse=T),w&&bt(y,w),S=g[v],y.duration=+cr(s,se(a),v,S,g),y.delay=(+cr(c,se(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=G.none;_.duration()?s=c=0:a.timeline=0}else if(f){Ct(vt(_.vars.defaults,{ease:`none`})),_._ease=Wn(f.ease||n.ease||`none`);var E=0,D,O,k;if(Te(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||sr(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!de&&(nr=se(a),Fe.killTweensOf(g),nr=0),Rt(h,se(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===ut(h._time)&&xe(l)&&jt(se(a))&&h.data!==`nested`)&&(a._tTime=-z,a.render(Math.max(0,-c)||0)),m&&zt(se(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-z&&!o?i:e<z?0:e,c,l,u,d,f,p,m,h;if(!a)Ut(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=ut(s%d),s===i?(u=this._repeat,c=a):(f=ut(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Nt(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(ut(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(Bt(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(xn(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&At(this,e,t,n),xn(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&xn(this,`onRepeat`),(s===this._tDur||!s)&&this._tTime===s&&(o&&!this._onUpdate&&At(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Dt(this,1),!t&&!(o&&!r)&&(s||r||p)&&(xn(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return(!t||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Fn||In.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||ir(this,a),o=this._ease(a/this._dur),ar(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(It(this,0),this.parent||Tt(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Sn(this):this.scrollTrigger&&this.scrollTrigger.kill(!!fe),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,nr&&nr.vars.overwrite!==!0)._first||Sn(this),this.parent&&n!==this.timeline.totalDuration()&&Gt(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?rn(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&wt(r,i))return t===`all`&&(this._pt=0),Sn(this);for(s=this._op=this._op||[],t!==`all`&&(V(t)&&(d={},ct(t,function(e){return d[e]=1}),t=d),t=or(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&((!(`kill`in f.d)||f.d.kill(d)===!0)&&Et(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Sn(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Yt(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Yt(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Fe.killTweensOf(e,t,n)},t}(Xn);vt(dr.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ct(`staggerTo,staggerFrom,staggerFromTo`,function(e){dr[e]=function(){var t=new Zn,n=en.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var fr=function(e,t,n){return e[t]=n},pr=function(e,t,n){return e[t](n)},mr=function(e,t,n,r){return e[t](r.fp,n)},hr=function(e,t,n){return e.setAttribute(t,n)},gr=function(e,t){return H(e[t])?pr:U(e[t])&&e.setAttribute?hr:fr},_r=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},vr=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},yr=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},br=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},xr=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Sr=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Et(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Cr=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},wr=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Tr=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||_r,this.d=o||this,this.set=s||fr,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Cr,this.m=e,this.mt=n,this.tween=t},e}();ct(it+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return Xe[e]=1}),ze.TweenMax=ze.TweenLite=dr,ze.TimelineLite=ze.TimelineMax=Zn,Fe=new Zn({sortChildren:!1,defaults:ue,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),le.stringFilter=Pn;var Er=[],Dr={},Or=[],kr=0,Ar=0,jr=function(e){return(Dr[e]||Or).map(function(e){return e()})},Mr=function(){var e=Date.now(),t=[];e-kr>2&&(jr(`matchMediaInit`),Er.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Ie.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),jr(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),kr=e,jr(`matchMedia`))},Nr=function(){function e(e,t){this.selector=t&&an(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Ar++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){H(e)&&(n=t,t=e,e=H);var r=this,i=function(){var e=pe,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=an(n)),pe=r,a=t.apply(r,arguments),H(a)&&r._r.push(a),pe=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===H?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=pe;pe=null,e(this),pe=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof dr&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Zn?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof dr)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Er.length;r--;)Er[r].id===this.id&&Er.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(Mr):e.removeEventListener(`change`,Mr)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),Pr=function(){function e(e){this.contexts=[],this.scope=e,pe&&pe.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){W(e)||(e={matches:e});var r=new Nr(0,n||this.scope),i=r.conditions={},a,o,s;for(o in pe&&!r.selector&&(r.selector=pe.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Ie.matchMedia(e[o]),a&&(Er.indexOf(r)<0&&Er.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Mr):a.addEventListener(`change`,Mr),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Fr={registerPlugin:function(){[...arguments].forEach(function(e){return Tn(e)})},timeline:function(e){return new Zn(e)},getTweensOf:function(e,t){return Fe.getTweensOf(e,t)},getProperty:function(e,t,n,r){V(e)&&(e=rn(e)[0]);var i=ot(e||{}).get,a=n?_t:gt;return n===`native`&&(n=``),e&&(t?a((et[t]&&et[t].get||i)(e,t,n,r)):function(t,n,r){return a((et[t]&&et[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=rn(e),e.length>1){var r=e.map(function(e){return zr.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=et[t],o=ot(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Cn._pt=0,r.init(e,n?t+n:t,Cn,0,[e]),r.render(1,r),Cn._pt&&br(1,Cn)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=zr.to(e,vt((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Fe.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Wn(e.ease,ue.ease)),xt(ue,e||{})},config:function(e){return xt(le,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!et[e]&&!ze[e]&&We(t+` effect requires `+e+` plugin.`)}),tt[t]=function(e,t,r){return n(rn(e),vt(t||{},i),r)},a&&(Zn.prototype[t]=function(e,n,r){return this.add(tt[t](e,W(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){G[e]=Wn(t)},parseEase:function(e,t){return arguments.length?Wn(e,t):G},getById:function(e){return Fe.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Zn(e),r,i;for(n.smoothChildTiming=xe(e.smoothChildTiming),Fe.remove(n),n._dp=0,n._time=n._tTime=Fe._time,r=Fe._first;r;)i=r._next,(t||!(!r._dur&&r instanceof dr&&r.vars.onComplete===r._targets[0]))&&Rt(n,r,r._start-r._delay),r=i;return Rt(Fe,n,0),n},context:function(e,t){return e?new Nr(e,t):pe},matchMedia:function(e){return new Pr(e)},matchMediaRefresh:function(){return Er.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Mr()},addEventListener:function(e,t){var n=Dr[e]||(Dr[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Dr[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:hn,wrapYoyo:gn,distribute:sn,random:un,snap:ln,normalize:pn,getUnit:Qt,clamp:$t,splitColor:kn,toArray:rn,selector:an,mapRange:vn,pipe:dn,unitize:fn,interpolate:yn,shuffle:on},install:He,effects:tt,ticker:In,updateRoot:Zn.updateRoot,plugins:et,globalTimeline:Fe,core:{PropTween:Tr,globals:Ge,Tween:dr,Timeline:Zn,Animation:Xn,getCache:ot,_removeLinkedListItem:Et,reverting:function(){return fe},context:function(e){return e&&pe&&(pe.data.push(e),e._ctx=pe),pe},suppressOverwrites:function(e){return de=e}}};ct(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Fr[e]=dr[e]}),In.add(Zn.updateRoot),Cn=Fr.to({},{duration:0});var Ir=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Lr=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Ir(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Rr=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(V(n)&&(r={},ct(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}Lr(e,n)}}}},zr=Fr.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)fe?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Rr(`roundProps`,cn),Rr(`modifiers`),Rr(`snap`,ln))||Fr;dr.version=Zn.version=zr.version=`3.15.1`,Ve=1,Se()&&Ln(),G.Power0,G.Power1,G.Power2,G.Power3,G.Power4,G.Linear,G.Quad,G.Cubic,G.Quart,G.Quint,G.Strong,G.Elastic,G.Back,G.SteppedEase,G.Bounce,G.Sine,G.Expo,G.Circ;var Br,Vr,Hr,Ur,Wr,Gr,Kr,qr=function(){return typeof window<`u`},Jr={},Yr=180/Math.PI,Xr=Math.PI/180,Zr=Math.atan2,Qr=1e8,$r=/([A-Z])/g,ei=/(left|right|width|margin|padding|x)/i,ti=/[\s,\(]\S/,ni={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},ri=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ii=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ai=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},oi=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},si=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},ci=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},li=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},ui=function(e,t,n){return e.style[t]=n},di=function(e,t,n){return e.style.setProperty(t,n)},fi=function(e,t,n){return e._gsap[t]=n},pi=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},mi=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},hi=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},gi=`transform`,_i=gi+`Origin`,vi=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Jr&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=ni[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=Li(i,e)}):this.tfm[t]=o.x?o[t]:Li(i,t),t===_i&&(this.tfm.zOrigin=o.zOrigin);else return ni.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(gi)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(_i,n,``)),t=gi}(a||n)&&this.props.push(t,n,a[t])},yi=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},bi=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,i,a;for(i=0;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace($r,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Kr(),(!i||!i.isStart)&&!n[gi]&&(yi(n),r.zOrigin&&n[_i]&&(n[_i]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},xi=function(e,t){var n={target:e,props:[],revert:bi,save:vi};return e._gsap||zr.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Si,Ci=function(e,t){var n=Vr.createElementNS?Vr.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Vr.createElement(e);return n&&n.style?n:Vr.createElement(e)},wi=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace($r,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Ei(n)||n,1)||``},Ti=`O,Moz,ms,Ms,Webkit`.split(`,`),Ei=function(e,t,n){var r=(t||Wr).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Ti[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Ti[i]:``)+e},Di=function(){qr()&&window.document&&(Br=window,Vr=Br.document,Hr=Vr.documentElement,Wr=Ci(`div`)||{style:{}},Ci(`div`),gi=Ei(gi),_i=gi+`Origin`,Wr.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Si=!!Ei(`perspective`),Kr=zr.core.reverting,Ur=1)},Oi=function(e){var t=e.ownerSVGElement,n=Ci(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Hr.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Hr.removeChild(n),i},ki=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Ai=function(e){var t,n;try{t=e.getBBox()}catch{t=Oi(e),n=1}return t&&(t.width||t.height)||n||(t=Oi(e)),t&&!t.width&&!t.x&&!t.y?{x:+ki(e,[`x`,`cx`,`x1`])||0,y:+ki(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},ji=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ai(e))},Mi=function(e,t){if(t){var n=e.style,r;t in Jr&&t!==_i&&(t=gi),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace($r,`-$1`).toLowerCase())):n.removeAttribute(t)}},Ni=function(e,t,n,r,i,a){var o=new Tr(e._pt,t,n,0,1,a?li:ci);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Pi={deg:1,rad:1,turn:1},Fi={grid:1,flex:1},Ii=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Wr.style,c=ei.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Pi[i]||Pi[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&ji(t),(p||o===`%`)&&(Jr[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],lt(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===Vr||!h.appendChild)&&(h=Vr.body),g=h._gsap,g&&p&&g.width&&c&&g.time===In.time&&!g.uncache)return lt(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Mi(t,n)}else(p||o===`%`)&&!Fi[wi(h,`display`)]&&(s.position=wi(t,`position`)),h===t&&(s.position=`static`),h.appendChild(Wr),m=Wr[u],h.removeChild(Wr),s.position=`absolute`;return c&&p&&(g=ot(h),g.time=In.time,g.width=h[u]),lt(f?m*a/d:m&&a?d/m*a:0)},Li=function(e,t,n,r){var i;return Ur||Di(),t in ni&&t!==`transform`&&(t=ni[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),Jr[t]&&t!==`transform`?(i=Yi(e,r),i=t===`transformOrigin`?i.svg?i.origin:Xi(wi(e,_i))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Hi[t]&&Hi[t](e,t,n)||wi(e,t)||st(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Ii(e,t,i,n)+n:i},Ri=function(e,t,n,r){if(!n||n===`none`){var i=Ei(t,e,1),a=i&&wi(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=wi(e,`borderTopColor`))}var o=new Tr(this._pt,e.style,t,0,1,yr),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=wi(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=wi(e,t)||r,m?e.style[t]=m:Mi(e,t)),l=[n,r],Pn(l),n=l[0],r=l[1],d=n.match(Ae)||[],b=r.match(Ae)||[],b.length){for(;u=Ae.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=dt(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Ae.lastIndex-v.length,v||(v=v||le.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Ii(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?li:ci;return Me.test(r)&&(o.e=0),this._pt=o,o},zi={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Bi=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=zi[n]||n,t[1]=zi[r]||r,t.join(` `)},Vi=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Jr[o]&&(s=1,o=o===`transformOrigin`?_i:gi),Mi(n,o);s&&(Mi(n,gi),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,Yi(n,1),a.uncache=1,yi(r)))}},Hi={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Tr(e._pt,t,n,0,0,Vi);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Ui=[1,0,0,1,0,0],Wi={},Gi=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Ki=function(e){var t=wi(e,gi);return Gi(t)?Ui:t.substr(7).match(ke).map(lt)},qi=function(e,t){var n=e._gsap||ot(e),r=e.style,i=Ki(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Ui:i):(i===Ui&&!e.offsetParent&&e!==Hr&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Hr.appendChild(e)),i=Ki(e),s?r.display=s:Mi(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Hr.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},Ji=function(e,t,n,r,i,a){var o=e._gsap,s=i||qi(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Ui&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Ai(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[_i]=`0px 0px`,a&&(Ni(a,o,`xOrigin`,c,y),Ni(a,o,`yOrigin`,l,b),Ni(a,o,`xOffset`,u,o.xOffset),Ni(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},Yi=function(e,t){var n=e._gsap||new Yn(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=wi(e,_i)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,ee,P,F,te,ne,re,ie;return n.svg=!!(e.getCTM&&ji(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[gi]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[gi]===`none`?``:s[gi])),r.scale=r.rotate=r.translate=`none`),S=qi(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),Ji(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Ui&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?Zr(D,E)*Yr:0,_=O||k?Zr(O,k)*Yr+m:0,_&&(p*=Math.abs(Math.cos(_*Xr))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(ie=S[6],ne=S[7],P=S[8],F=S[9],te=S[10],re=S[11],l=S[12],u=S[13],d=S[14],C=Zr(ie,te),h=C*Yr,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+P*T,N=j*w+F*T,ee=ie*w+te*T,P=A*-T+P*w,F=j*-T+F*w,te=ie*-T+te*w,re=ne*-T+re*w,A=M,j=N,ie=ee),C=Zr(-O,te),g=C*Yr,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-P*T,N=D*w-F*T,ee=O*w-te*T,re=k*T+re*w,E=M,D=N,O=ee),C=Zr(D,E),m=C*Yr,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=lt(Math.sqrt(E*E+D*D+O*O)),p=lt(Math.sqrt(j*j+ie*ie)),C=Zr(A,j),_=Math.abs(C)>2e-4?C*Yr:0,y=re?1/(re<0?-re:re):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Gi(wi(e,gi)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=lt(f),n.scaleY=lt(p),n.rotation=lt(m)+o,n.rotationX=lt(h)+o,n.rotationY=lt(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[_i]=Xi(c)),n.xOffset=n.yOffset=0,n.force3D=le.force3D,n.renderTransform=n.svg?ra:Si?na:Qi,n.uncache=0,n},Xi=function(e){return(e=e.split(` `))[0]+` `+e[1]},Zi=function(e,t,n){var r=Qt(t);return lt(parseFloat(t)+parseFloat(Ii(e,`x`,n+`px`,r)))+r},Qi=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,na(e,t)},$i=`0deg`,ea=`0px`,ta=`) `,na=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==$i||l!==$i)){var x=parseFloat(l)*Xr,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Xr,w=Math.cos(x),a=Zi(_,a,S*w*-v),o=Zi(_,o,-Math.sin(x)*-v),s=Zi(_,s,C*w*-v+v)}h!==ea&&(y+=`perspective(`+h+ta),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==ea||o!==ea||s!==ea)&&(y+=s!==ea||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+ta),c!==$i&&(y+=`rotate(`+c+ta),l!==$i&&(y+=`rotateY(`+l+ta),u!==$i&&(y+=`rotateX(`+u+ta),(d!==$i||f!==$i)&&(y+=`skew(`+d+`, `+f+ta),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+ta),_.style[gi]=y||`translate(0, 0)`},ra=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Xr,c*=Xr,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Xr,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=lt(b),x=lt(x),S=lt(S),C=lt(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Ii(f,`x`,a,`px`),y=Ii(f,`y`,o,`px`)),(p||m||h||g)&&(v=lt(v+p-(p*b+m*S)+h),y=lt(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=lt(v+r/100*w.width),y=lt(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[gi]=w)},ia=function(e,t,n,r,i){var a=360,o=V(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?Yr:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Qr)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Qr)%a-~~(s/a)*a)),e._pt=u=new Tr(e._pt,t,n,r,s,ii),u.e=c,u.u=`deg`,e._props.push(n),u},aa=function(e,t){for(var n in t)e[n]=t[n];return e},oa=function(e,t,n){var r=aa({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[gi]=t,o=Yi(n,1),Mi(n,gi),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[gi],a[gi]=t,o=Yi(n,1),a[gi]=c),Jr)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=Qt(c),p=Qt(l),u=f===p?parseFloat(c):Ii(n,s,c,p),d=parseFloat(l),e._pt=new Tr(e._pt,o,s,u,d-u,ri),e._pt.u=p||0,e._props.push(s));aa(o,r)};ct(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Hi[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return Li(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var sa={name:`css`,register:Di,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Ur||Di(),this.styles=this.styles||xi(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(et[m]&&tr(m,t,n,r,e,i)))){if(f=typeof l,p=Hi[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=_n(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Mn.lastIndex=0,Mn.test(c)||(h=Qt(c),g=Qt(l),g?h!==g&&(c=Ii(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],V(c)&&~c.indexOf(`random(`)&&(c=_n(c)),Qt(c+``)||c===`auto`||(c+=le.units[m]||Qt(Li(e,m))||``),(c+``).charAt(1)===`=`&&(c=Li(e,m))):c=Li(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in ni&&(m===`autoAlpha`&&(d===1&&Li(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Ni(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=ni[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in Jr,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=wi(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=wi(e,`perspective`),T?e.style.perspective=T:Mi(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Yi(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Tr(this._pt,o,gi,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Tr(this._pt,b,`scaleY`,b.scaleY,(_?dt(b.scaleY,_+u):u)-b.scaleY||0,ri),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(_i,0,o[_i]),l=Bi(l),b.svg?Ji(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Ni(this,b,`zOrigin`,b.zOrigin,g),Ni(this,o,m,Xi(c),Xi(l)));continue}else if(m===`svgOrigin`){Ji(e,l,1,x,0,this);continue}else if(m in Wi){ia(this,b,m,d,_?dt(d,_+l):l);continue}else if(m===`smoothOrigin`){Ni(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){oa(this,l,e);continue}}else m in o||(m=Ei(m)||m);if(v||(u||u===0)&&(d||d===0)&&!ti.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=Qt(l)||(m in le.units?le.units[m]:h),h!==g&&(d=Ii(e,m,c,g)),this._pt=new Tr(this._pt,v?b:o,m,d,(_?dt(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?si:ri),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=oi):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=ai);else if(m in o)Ri.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Ue(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&wr(this)},render:function(e,t){if(t.tween._time||!Kr())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Li,aliases:ni,getSetter:function(e,t,n){var r=ni[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Jr&&t!==_i&&(e._gsap.x||Li(e,`x`))?n&&Gr===n?t===`scale`?pi:fi:(Gr=n||{})&&(t===`scale`?mi:hi):e.style&&!U(e.style[t])?ui:~t.indexOf(`-`)?di:gr(e,t)},core:{_removeProperty:Mi,_getMatrix:qi}};zr.utils.checkPrefix=Ei,zr.core.getStyleSaver=xi,(function(e,t,n,r){var i=ct(e+`,`+t+`,`+n,function(e){Jr[e]=1});ct(t,function(e){le.units[e]=`deg`,Wi[e]=1}),ni[i[13]]=e+`,`+t,ct(r,function(e){var t=e.split(`:`);ni[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),ct(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){le.units[e]=`px`}),zr.registerPlugin(sa);var ca=zr.registerPlugin(sa)||zr;ca.core.Tween;var la=[`R`,`A`,`S`,`H`,`M`,`I`,`N`,`D`,`A`],ua=`rash_cinematic_preloader_seen`;function da(){if(typeof window>`u`)return!1;try{let e=window.performance?.getEntriesByType?.(`navigation`),t=e&&e[0]?.type===`reload`;return window.sessionStorage.getItem(ua)!==`1`||t}catch{return!0}}function fa({onComplete:e}){let[t,n]=(0,I.useState)(()=>da()),r=(0,I.useRef)(null),i=(0,I.useRef)(null),a=(0,I.useRef)([]),o=(0,I.useRef)([]),s=(0,I.useRef)([]);return(0,I.useLayoutEffect)(()=>{if(!t){document.documentElement.removeAttribute(`data-preloader-active`);return}document.documentElement.setAttribute(`data-preloader-active`,`1`);let e=document.documentElement.style.overflow,n=document.body.style.overflow;document.documentElement.style.overflow=`hidden`,document.body.style.overflow=`hidden`;try{window.sessionStorage.setItem(ua,`1`)}catch{}return()=>{document.documentElement.removeAttribute(`data-preloader-active`),document.documentElement.style.overflow=e,document.body.style.overflow=n}},[t]),(0,I.useEffect)(()=>{if(!t)return;let e=i.current;if(!e)return;let n=e.getContext(`2d`);if(!n)return;let r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=null,o=window.innerWidth,s=window.innerHeight,c=Math.min(window.devicePixelRatio||1,2),l=()=>{o=window.innerWidth,s=window.innerHeight,e.width=Math.floor(o*c),e.height=Math.floor(s*c),n.setTransform(c,0,0,c,0,0)};l();let u=Math.min(Math.floor(o*s/17e3),82),d=[];for(let e=0;e<u;e++)d.push({x:Math.random()*o,y:Math.random()*s,vx:(Math.random()-.5)*.52,vy:(Math.random()-.5)*.52,radius:Math.random()*2+1.2,alpha:Math.random()*.48+.28,sparkle:Math.random()>.78,phase:Math.random()*Math.PI*2});let f=0,p=()=>{f+=.018,n.clearRect(0,0,o,s);for(let e=0;e<d.length;e++){let t=d[e];r||(t.x+=t.vx,t.y+=t.vy,t.x<0&&(t.x=o),t.x>o&&(t.x=0),t.y<0&&(t.y=s),t.y>s&&(t.y=0));for(let r=e+1;r<d.length;r++){let e=d[r],i=Math.hypot(t.x-e.x,t.y-e.y);if(i<130){let r=(1-i/130)*.28;n.strokeStyle=`rgba(244, 244, 245, ${r})`,n.lineWidth=.9,n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(e.x,e.y),n.stroke()}}let i=Math.sin(f+t.phase)*.25+.75;if(n.fillStyle=`rgba(250, 250, 250, ${t.alpha*i*.92})`,n.beginPath(),n.arc(t.x,t.y,t.radius,0,Math.PI*2),n.fill(),t.sparkle&&i>.8){let e=t.radius*3.4;n.strokeStyle=`rgba(255, 255, 255, ${(i-.8)*1.45})`,n.lineWidth=.9,n.beginPath(),n.moveTo(t.x-e,t.y),n.lineTo(t.x+e,t.y),n.moveTo(t.x,t.y-e),n.lineTo(t.x,t.y+e),n.stroke()}}r||(a=window.requestAnimationFrame(p))};return p(),window.addEventListener(`resize`,l,{passive:!0}),()=>{window.removeEventListener(`resize`,l),a!==null&&window.cancelAnimationFrame(a)}},[t]),(0,I.useLayoutEffect)(()=>{if(!t)return;let i=r.current;if(!i)return;let c=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=null,u=()=>{let t=i.getBoundingClientRect(),r=t.width||window.innerWidth,u=a.current.map(e=>{let n=e.getBoundingClientRect();return{x:n.left-t.left,y:n.top-t.top,width:n.width,height:n.height}}),d=u[0].x,f=o.current,p=s.current.filter(Boolean);l=ca.context(()=>{!c&&p.length>0&&p.forEach((e,t)=>{ca.to(e,{x:t%2==0?34:-30,y:t===1?-28:26,scale:t===2?1.07:1.05,duration:4.2+t*.9,repeat:-1,yoyo:!0,ease:`sine.inOut`})});let t=()=>{document.documentElement.removeAttribute(`data-preloader-active`),window.dispatchEvent(new CustomEvent(`portfolio:home-reveal`))},a=()=>{document.documentElement.removeAttribute(`data-preloader-active`),document.documentElement.style.overflow=``,document.body.style.overflow=``,n(!1),typeof e==`function`&&e()};if(c){f.forEach((e,t)=>{ca.set(e,{x:u[t].x,y:u[t].y,opacity:1})}),t(),ca.to(i,{yPercent:-100,duration:.5,delay:.35,ease:`power3.inOut`,onComplete:a});return}let o=u[0].y,s=d,l=u[3].x+u[3].width-u[1].x,m=u[5].x+u[5].width-u[4].x,h=u[8].x+u[8].width-u[6].x,g=[1,2,3],_=[4,5],v=[6,7,8];ca.set(f[0],{x:u[0].x,y:o,opacity:1}),g.forEach(e=>{ca.set(f[e],{x:r-d-l+(u[e].x-u[1].x),y:o,opacity:1})}),_.forEach(e=>{ca.set(f[e],{x:r-d-m+(u[e].x-u[4].x),y:s,opacity:1})}),v.forEach(e=>{ca.set(f[e],{x:d+(u[e].x-u[6].x),y:s,opacity:1})});let y=ca.timeline({onComplete:a});g.forEach(e=>{y.to(f[e],{x:u[e].x,duration:.85,ease:`power2.inOut`},0)}),_.forEach(e=>{y.to(f[e],{y:o,duration:.85,ease:`power2.inOut`},0)}),v.forEach(e=>{y.to(f[e],{x:r-d-h+(u[e].x-u[6].x),duration:.85,ease:`power2.inOut`},0)}),_.forEach(e=>{y.to(f[e],{x:u[e].x,duration:.8,ease:`power2.inOut`},1.05)}),v.forEach(e=>{y.to(f[e],{y:o,duration:.8,ease:`power2.inOut`},1.05)}),v.forEach(e=>{y.to(f[e],{x:u[e].x,duration:.72,ease:`power2.inOut`},2.05)}),y.to(i,{yPercent:-100,duration:1.05,ease:`power3.inOut`},3.2).call(t,null,3.58)},i)},d=!1;return(document.fonts?.ready||Promise.resolve()).then(()=>{d||u()}),()=>{d=!0,l&&l.revert()}},[t,e]),t?(0,R.jsxs)(`div`,{ref:r,className:`cinematic-preloader`,role:`status`,"aria-label":`Loading Rashminda Aluvihare portfolio`,children:[(0,R.jsx)(`div`,{className:`cinematic-preloader__grid`,"aria-hidden":`true`}),(0,R.jsx)(`div`,{ref:e=>{s.current[0]=e},className:`cinematic-preloader__orb cinematic-preloader__orb--1`,"aria-hidden":`true`}),(0,R.jsx)(`div`,{ref:e=>{s.current[1]=e},className:`cinematic-preloader__orb cinematic-preloader__orb--2`,"aria-hidden":`true`}),(0,R.jsx)(`div`,{ref:e=>{s.current[2]=e},className:`cinematic-preloader__orb cinematic-preloader__orb--3`,"aria-hidden":`true`}),(0,R.jsx)(`canvas`,{ref:i,className:`cinematic-preloader__canvas`,"aria-hidden":`true`}),(0,R.jsxs)(`svg`,{className:`cinematic-preloader__grain`,"aria-hidden":`true`,children:[(0,R.jsx)(`filter`,{id:`cinematic-preloader-noise`,children:(0,R.jsx)(`feTurbulence`,{type:`fractalNoise`,baseFrequency:`0.82`,numOctaves:`3`,stitchTiles:`stitch`})}),(0,R.jsx)(`rect`,{width:`100%`,height:`100%`,filter:`url(#cinematic-preloader-noise)`})]}),(0,R.jsx)(`div`,{className:`cinematic-preloader__ghost`,"aria-hidden":`true`,children:la.map((e,t)=>(0,R.jsx)(`span`,{ref:e=>{a.current[t]=e},className:`cinematic-preloader__ghost-char`,children:e},`ghost-${e}-${t}`))}),(0,R.jsx)(`div`,{className:`cinematic-preloader__stage`,"aria-hidden":`true`,children:la.map((e,t)=>(0,R.jsx)(`span`,{ref:e=>{o.current[t]=e},className:`cinematic-preloader__letter`,children:e},`letter-${e}-${t}`))})]}):null}var pa=.085,ma={row1Items:[`RASHMINDA ALUVIHARE`,`RASHMINDA ALUVIHARE`,`RASHMINDA ALUVIHARE`],row2Items:[`SOFTWARE ENGINEERING`,`BUSINESS ANALYSIS`,`BANKING TECHNOLOGY`,`PROJECT MANAGEMENT`,`SOFTWARE ENGINEERING`,`BUSINESS ANALYSIS`],bioPrefix:`Turning business requirements into practical digital solutions for a `,bioHighlight:`better tomorrow.`,domains:[{label:`Software Engineering`,Icon:te},{label:`Business Analysis`,Icon:t},{label:`Banking Technology`,Icon:g},{label:`Project Management`,Icon:v}],primaryCta:{label:`View My Projects`,href:`#projects`},secondaryCta:{label:`Let's Connect`,href:`#contact`},cutoutSrc:`/images/hero-cutout.png`,cutoutAlt:`Rashminda Aluvihare monochrome editorial portrait`};function ha(e){return Math.max(0,Math.min(1,e))}function ga(){let e=(0,I.useRef)(null),t=(0,I.useRef)(null),n=(0,I.useRef)(null),[r,i]=(0,I.useState)(!1),a=(0,I.useRef)(0),o=(0,I.useRef)(0),s=(0,I.useRef)(null),l=(0,I.useRef)(!1);return(0,I.useEffect)(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){i(!0);return}let e=null,t=null,n=()=>{i(!0)};return window.addEventListener(`portfolio:home-reveal`,n),t=window.requestAnimationFrame(()=>{document.documentElement.getAttribute(`data-preloader-active`)!==`1`&&i(!0)}),e=window.setTimeout(n,5500),()=>{window.removeEventListener(`portfolio:home-reveal`,n),t!==null&&window.cancelAnimationFrame(t),e!==null&&window.clearTimeout(e)}},[]),(0,I.useEffect)(()=>{let r=window.matchMedia(`(prefers-reduced-motion: reduce)`);l.current=r.matches;let i=e=>{l.current=e.matches,e.matches&&(t.current&&(t.current.style.transform=`none`),n.current&&(n.current.style.transform=`none`))};typeof r.addEventListener==`function`?r.addEventListener(`change`,i):typeof r.addListener==`function`&&r.addListener(i);let c=()=>{let t=e.current;if(!t)return;let n=t.getBoundingClientRect(),r=Math.max(1,t.offsetHeight*.95);a.current=ha(-n.top/r);let i=n.bottom>window.innerHeight*.45;document.body.classList.toggle(`editorial-intro-in-view`,i)},u=()=>{if(!l.current){let e=a.current,r=o.current,i=r+(e-r)*pa;o.current=Math.abs(e-i)<1e-4?e:i;let s=o.current;t.current&&(t.current.style.transform=`translate3d(${(-s*52).toFixed(3)}vw, 0, 0)`),n.current&&(n.current.style.transform=`translate3d(${(s*38).toFixed(3)}vw, 0, 0)`)}s.current=window.requestAnimationFrame(u)};return c(),s.current=window.requestAnimationFrame(u),window.addEventListener(`scroll`,c,{passive:!0}),window.addEventListener(`resize`,c,{passive:!0}),()=>{window.removeEventListener(`scroll`,c),window.removeEventListener(`resize`,c),s.current!==null&&window.cancelAnimationFrame(s.current),typeof r.removeEventListener==`function`?r.removeEventListener(`change`,i):typeof r.removeListener==`function`&&r.removeListener(i),document.body.classList.remove(`editorial-intro-in-view`)}},[]),(0,R.jsxs)(`section`,{id:`home`,ref:e,className:`editorial-hero${r?` editorial-hero--revealed`:``}`,"aria-label":`Rashminda Aluvihare portfolio home`,children:[(0,R.jsx)(`h1`,{className:`editorial-hero-sr-only`,children:`Rashminda Aluvihare — Business Analyst, Software Engineer & Banking Technology Specialist`}),(0,R.jsxs)(`div`,{className:`editorial-hero-typo-layer`,"aria-hidden":`true`,children:[(0,R.jsx)(`div`,{className:`editorial-hero-row-reveal editorial-hero-row-reveal--1`,children:(0,R.jsx)(`div`,{ref:t,className:`editorial-hero-row editorial-hero-row--1`,children:ma.row1Items.map((e,t)=>(0,R.jsxs)(`span`,{className:`editorial-hero-chunk`,children:[e,t<ma.row1Items.length-1&&(0,R.jsx)(`span`,{className:`editorial-hero-sep`,children:`—`})]},`r1-${t}`))})}),(0,R.jsx)(`div`,{className:`editorial-hero-row-reveal editorial-hero-row-reveal--2`,children:(0,R.jsx)(`div`,{ref:n,className:`editorial-hero-row editorial-hero-row--2`,children:ma.row2Items.map((e,t)=>(0,R.jsxs)(`span`,{className:`editorial-hero-chunk`,children:[e,t<ma.row2Items.length-1&&(0,R.jsx)(`span`,{className:`editorial-hero-sep`,children:`/`})]},`r2-${t}`))})})]}),(0,R.jsx)(`div`,{className:`editorial-hero-cutout-wrap`,children:(0,R.jsx)(`div`,{className:`editorial-hero-cutout-enter`,children:(0,R.jsx)(`img`,{src:ma.cutoutSrc,alt:ma.cutoutAlt,className:`editorial-hero-cutout-img`,loading:`eager`,decoding:`sync`})})}),(0,R.jsx)(`div`,{className:`editorial-hero-info-stage`,children:(0,R.jsxs)(`div`,{className:`editorial-hero-info`,children:[(0,R.jsxs)(`p`,{className:`editorial-hero-bio`,children:[ma.bioPrefix,(0,R.jsxs)(`span`,{className:`editorial-hero-highlight-wrap`,children:[(0,R.jsx)(`strong`,{className:`editorial-hero-bio-strong`,children:ma.bioHighlight}),(0,R.jsx)(`svg`,{className:`editorial-hero-underline`,viewBox:`0 0 180 12`,fill:`none`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:(0,R.jsx)(`path`,{d:`M2 8.5C46 2.5 128 2.2 178 7.5`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`})})]})]}),(0,R.jsx)(`ul`,{className:`editorial-hero-domains`,"aria-label":`Core areas of expertise`,children:ma.domains.map(({label:e,Icon:t})=>(0,R.jsxs)(`li`,{className:`editorial-hero-domain-chip`,children:[(0,R.jsx)(t,{size:14,strokeWidth:1.9,className:`editorial-hero-domain-icon`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{children:e})]},e))}),(0,R.jsxs)(`div`,{className:`editorial-hero-actions`,children:[(0,R.jsxs)(`a`,{href:ma.primaryCta.href,className:`editorial-hero-btn editorial-hero-btn--primary`,children:[(0,R.jsx)(`span`,{children:ma.primaryCta.label}),(0,R.jsx)(c,{size:15,"aria-hidden":`true`})]}),(0,R.jsxs)(`a`,{href:ma.secondaryCta.href,className:`editorial-hero-btn editorial-hero-btn--outline`,children:[(0,R.jsx)(`span`,{children:ma.secondaryCta.label}),(0,R.jsx)(P,{size:13,"aria-hidden":`true`})]})]})]})})]})}var _a=[{id:`home`,light:{bg:[255,255,255],glow1:[24,24,27,.035],glow2:[113,113,122,.035]},dark:{bg:[9,9,11],glow1:[255,255,255,.05],glow2:[161,161,170,.04]}},{id:`about`,light:{bg:[250,250,251],glow1:[24,24,27,.045],glow2:[113,113,122,.05]},dark:{bg:[11,11,14],glow1:[255,255,255,.055],glow2:[161,161,170,.045]}},{id:`experience`,light:{bg:[244,244,247],glow1:[39,39,42,.055],glow2:[113,113,122,.05]},dark:{bg:[15,15,19],glow1:[228,228,231,.06],glow2:[113,113,122,.06]}},{id:`projects`,light:{bg:[246,246,246],glow1:[24,24,27,.05],glow2:[82,82,91,.055]},dark:{bg:[11,12,14],glow1:[250,250,250,.065],glow2:[161,161,170,.05]}},{id:`education`,light:{bg:[244,245,247],glow1:[63,63,70,.055],glow2:[113,113,122,.05]},dark:{bg:[14,14,18],glow1:[228,228,231,.06],glow2:[113,113,122,.055]}},{id:`certifications`,light:{bg:[247,246,243],glow1:[82,82,91,.05],glow2:[161,161,170,.06]},dark:{bg:[16,15,15],glow1:[244,244,245,.06],glow2:[161,161,170,.05]}},{id:`skills`,light:{bg:[243,244,246],glow1:[24,24,27,.055],glow2:[113,113,122,.05]},dark:{bg:[11,11,14],glow1:[250,250,250,.06],glow2:[161,161,170,.05]}},{id:`activities`,light:{bg:[246,247,246],glow1:[39,39,42,.05],glow2:[113,113,122,.055]},dark:{bg:[13,14,14],glow1:[228,228,231,.06],glow2:[113,113,122,.05]}},{id:`blogs`,light:{bg:[245,245,248],glow1:[63,63,70,.05],glow2:[113,113,122,.05]},dark:{bg:[14,14,17],glow1:[244,244,245,.06],glow2:[161,161,170,.05]}},{id:`contact`,light:{bg:[248,248,249],glow1:[24,24,27,.055],glow2:[82,82,91,.055]},dark:{bg:[10,10,12],glow1:[255,255,255,.065],glow2:[161,161,170,.05]}}];function va(e,t,n){return e+(t-e)*n}function ya(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ba(e,t,n){return[Math.round(va(e[0],t[0],n)),Math.round(va(e[1],t[1],n)),Math.round(va(e[2],t[2],n))]}function xa(e,t,n){return[Math.round(va(e[0],t[0],n)),Math.round(va(e[1],t[1],n)),Math.round(va(e[2],t[2],n)),Number(va(e[3],t[3],n).toFixed(3))]}function Sa({theme:e=`light`}){let t=(0,I.useRef)(null);return(0,I.useEffect)(()=>{let n=t.current;if(!n)return;let r=e===`dark`?`dark`:`light`,i=null,a=()=>{i=null;let e=window.scrollY+window.innerHeight*.48,t=[];for(let e of _a){let n=document.getElementById(e.id);if(!n)continue;let i=n.getBoundingClientRect(),a=i.top+window.scrollY,o=e.id===`home`?a+i.height*.48:a+Math.min(i.height*.35,280);t.push({center:o,palette:e[r]})}if(t.length===0)return;let a=t[0].palette,o=t[0].palette,s=0;if(e<=t[0].center)a=t[0].palette,o=t[0].palette,s=0;else if(e>=t[t.length-1].center)a=t[t.length-1].palette,o=t[t.length-1].palette,s=1;else for(let n=0;n<t.length-1;n++){let r=t[n],i=t[n+1];if(e>=r.center&&e<=i.center){let t=Math.max(1,i.center-r.center);s=ya((e-r.center)/t),a=r.palette,o=i.palette;break}}let c=ba(a.bg,o.bg,s),l=xa(a.glow1,o.glow1,s),u=xa(a.glow2,o.glow2,s);n.style.setProperty(`--atm-bg`,`rgb(${c[0]}, ${c[1]}, ${c[2]})`),n.style.setProperty(`--atm-glow-1`,`rgba(${l[0]}, ${l[1]}, ${l[2]}, ${l[3]})`),n.style.setProperty(`--atm-glow-2`,`rgba(${u[0]}, ${u[1]}, ${u[2]}, ${u[3]})`)},o=()=>{i===null&&(i=window.requestAnimationFrame(a))};return a(),window.addEventListener(`scroll`,o,{passive:!0}),window.addEventListener(`resize`,o,{passive:!0}),()=>{window.removeEventListener(`scroll`,o),window.removeEventListener(`resize`,o),i!==null&&window.cancelAnimationFrame(i)}},[e]),(0,R.jsx)(`div`,{ref:t,"aria-hidden":`true`,className:`scroll-atmosphere-layer`,style:{position:`fixed`,inset:0,pointerEvents:`none`,zIndex:0,backgroundColor:`var(--atm-bg, var(--color-bg))`,backgroundImage:`
          radial-gradient(ellipse 75% 60% at 14% 22%, var(--atm-glow-1, transparent) 0%, transparent 72%),
          radial-gradient(ellipse 70% 58% at 86% 78%, var(--atm-glow-2, transparent) 0%, transparent 72%)
        `,transition:`background-color 0.45s cubic-bezier(0.22, 1, 0.36, 1)`}})}var Ca=.16,wa=8e-4;function Ta(e){return Math.max(0,Math.min(1,e))}function Ea(e){return 1-(1-Ta(e))**3}function Da(e){return 1-(1-Ta(e))**4}function Oa(e){let t=Ta(e);return t*t*(3-2*t)}function ka(e,t){let n=0,r=e;for(;r&&r!==t;)n+=r.offsetTop||0,r=r.offsetParent;return n}function Aa(){return(0,I.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=e.matches,n=null,r=()=>{let e=document.getElementById(`home`),t=e?.querySelector(`.editorial-hero-info-stage`)||null,n=e?.querySelector(`.editorial-hero-cutout-img`)||null,r=e?.querySelector(`.editorial-hero-typo-layer`)||null,i=Array.from(document.querySelectorAll(`main > section:not(#home):not(#editorial-intro)`)),a=i.map((e,t)=>{let n=Array.from(e.querySelectorAll(`:scope > .container, :scope > .skills-marquee-wrapper-light`)),r=e.querySelector(`h2`);return{section:e,bodies:n,title:r,isLast:t===i.length-1,titleOffset:r?ka(r,e):0,state:{titleOpacity:1,titleY:0,titleScale:1,bodyOpacity:1,bodyY:0,initialized:!1}}});return{home:{section:e,info:t,cutoutImg:n,typo:r,state:{exit:0,initialized:!1}},entries:a}},i=r(),a=()=>{let{home:e,entries:t}=i;e.info&&(e.info.classList.remove(`st-home-ready`),e.info.style.removeProperty(`opacity`),e.info.style.removeProperty(`transform`),e.info.style.removeProperty(`--st-home-opacity`),e.info.style.removeProperty(`--st-home-y`)),e.cutoutImg&&(e.cutoutImg.classList.remove(`st-home-ready`),e.cutoutImg.style.removeProperty(`opacity`),e.cutoutImg.style.removeProperty(`transform`),e.cutoutImg.style.removeProperty(`--st-home-opacity`),e.cutoutImg.style.removeProperty(`--st-home-y`)),e.typo&&(e.typo.classList.remove(`st-home-ready`),e.typo.style.removeProperty(`opacity`),e.typo.style.removeProperty(`transform`),e.typo.style.removeProperty(`--st-home-opacity`),e.typo.style.removeProperty(`--st-home-y`)),t.forEach(({section:e,bodies:t,title:n})=>{e.classList.remove(`st-section-ready`),n&&(n.classList.remove(`st-title-ready`),n.style.removeProperty(`--st-title-opacity`),n.style.removeProperty(`--st-title-y`),n.style.removeProperty(`--st-title-scale`)),t.forEach(e=>{e.classList.remove(`st-body-ready`),e.style.removeProperty(`--st-body-opacity`),e.style.removeProperty(`--st-body-y`)})})},o=()=>{if(n=null,t){a();return}let e=window.innerHeight||900,{home:r,entries:s}=i,c=!1;if(r.section){let t=-r.section.getBoundingClientRect().top,n=Math.max(r.section.offsetHeight,e),i=n*.03,a=n*.7,o=Oa((t-i)/Math.max(1,a-i));if(!r.state.initialized)r.state.exit=o,r.state.initialized=!0;else{let e=o-r.state.exit;Math.abs(e)>wa?(r.state.exit+=e*Ca,c=!0):r.state.exit=o}let s=r.state.exit;if(r.info){let e=(1-s).toFixed(3),t=`${(-s*56).toFixed(2)}px`;r.info.classList.add(`st-home-ready`),r.info.style.setProperty(`--st-home-opacity`,e),r.info.style.setProperty(`--st-home-y`,t),r.info.style.opacity=e,r.info.style.transform=`translate3d(0, ${t}, 0)`}if(r.cutoutImg){let e=(1-s*.92).toFixed(3),t=`${(-s*38).toFixed(2)}px`;r.cutoutImg.classList.add(`st-home-ready`),r.cutoutImg.style.setProperty(`--st-home-opacity`,e),r.cutoutImg.style.setProperty(`--st-home-y`,t),r.cutoutImg.style.opacity=e,r.cutoutImg.style.transform=`translate3d(0, ${t}, 0)`}if(r.typo){let e=(1-s*.88).toFixed(3),t=`${(-s*26).toFixed(2)}px`;r.typo.classList.add(`st-home-ready`),r.typo.style.setProperty(`--st-home-opacity`,e),r.typo.style.setProperty(`--st-home-y`,t),r.typo.style.opacity=e,r.typo.style.transform=`translate3d(0, ${t}, 0)`}}s.forEach(({section:t,bodies:n,title:r,isLast:i,titleOffset:a,state:o})=>{t.classList.add(`st-section-ready`);let s=t.getBoundingClientRect(),l=1,u=0,d=1;if(r){let t=s.top+a,n=e*1.04,r=e*.6,i=Math.min(36,e*.04);if(t>r){let e=Da((n-t)/Math.max(1,n-r));l=e,u=(1-e)*38,d=.965+e*.035}else if(t<i){let e=Oa((i-t)/Math.max(1,i- -88));l=1-e,u=-e*34,d=1-e*.025}}let f=1,p=0,m=e*1.06,h=e*.56,g=e*.5,_=-e*.06;if(s.top>h){let e=Ea((m-s.top)/Math.max(1,m-h));f=.2+e*.8,p=(1-e)*32}else if(!i&&s.bottom<g){let e=Oa((g-s.bottom)/Math.max(1,g-_));f=1-e*.92,p=-e*44}if(!o.initialized)o.titleOpacity=l,o.titleY=u,o.titleScale=d,o.bodyOpacity=f,o.bodyY=p,o.initialized=!0;else{let e=l-o.titleOpacity,t=u-o.titleY,n=d-o.titleScale,r=f-o.bodyOpacity,i=p-o.bodyY;Math.abs(e)>wa||Math.abs(t)>.05||Math.abs(n)>wa||Math.abs(r)>wa||Math.abs(i)>.05?(o.titleOpacity+=e*Ca,o.titleY+=t*Ca,o.titleScale+=n*Ca,o.bodyOpacity+=r*Ca,o.bodyY+=i*Ca,c=!0):(o.titleOpacity=l,o.titleY=u,o.titleScale=d,o.bodyOpacity=f,o.bodyY=p)}r&&(r.classList.add(`st-title-ready`),r.style.setProperty(`--st-title-opacity`,o.titleOpacity.toFixed(3)),r.style.setProperty(`--st-title-y`,`${o.titleY.toFixed(2)}px`),r.style.setProperty(`--st-title-scale`,o.titleScale.toFixed(4))),n.forEach(e=>{e.classList.add(`st-body-ready`),e.style.setProperty(`--st-body-opacity`,o.bodyOpacity.toFixed(3)),e.style.setProperty(`--st-body-y`,`${o.bodyY.toFixed(2)}px`)})}),c&&(n=window.requestAnimationFrame(o))},s=()=>{n===null&&(n=window.requestAnimationFrame(o))},c=()=>{i=r(),s()},l=e=>{t=e.matches,s()};return typeof e.addEventListener==`function`?e.addEventListener(`change`,l):typeof e.addListener==`function`&&e.addListener(l),o(),window.addEventListener(`scroll`,s,{passive:!0}),window.addEventListener(`resize`,c,{passive:!0}),()=>{window.removeEventListener(`scroll`,s),window.removeEventListener(`resize`,c),typeof e.removeEventListener==`function`?e.removeEventListener(`change`,l):typeof e.removeListener==`function`&&e.removeListener(l),n!==null&&window.cancelAnimationFrame(n),a()}},[]),null}function ja(){return(0,I.useEffect)(()=>{if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=[],t=[],n=window.innerHeight||900,r=(e,{delay:n=0,y:r=24,scale:i=.975,triggerEl:a=null}={})=>{!e||e.dataset.srBound===`1`||(e.dataset.srBound=`1`,e.classList.add(`sr-item`),e.style.setProperty(`--sr-delay`,`${n}ms`),e.style.setProperty(`--sr-y`,`${r}px`),e.style.setProperty(`--sr-scale`,String(i)),t.push({el:e,delay:n,triggerEl:a||e}))},i=(e,{baseDelay:t=0,step:n=90,mod:i=4,y:a=24,scale:o=.975,triggerSelector:s=null}={})=>{let c=Array.from(document.querySelectorAll(e)),l=s?document.querySelector(s):null;c.forEach((e,s)=>{let c=i>0?s%i:s;r(e,{delay:t+c*n,y:a,scale:o,triggerEl:l||e})})};r(document.querySelector(`#about .about-editorial-stage`),{delay:40,y:28,scale:.96}),i(`#about .about-content-block`,{baseDelay:70,step:85,mod:0,y:22,scale:.985}),i(`#about .about-timeline-item`,{baseDelay:120,step:55,mod:3,y:16,scale:.99}),i(`#experience .card-flat`,{baseDelay:60,step:100,mod:3,y:26,scale:.975}),i(`#experience .experience-logo-box`,{baseDelay:140,step:80,mod:3,y:14,scale:.94}),r(document.querySelector(`#projects .view-all-projects-btn`)?.parentElement,{delay:80,y:16,scale:.98}),r(document.querySelector(`#projects .projects-scroll-container`),{delay:110,y:28,scale:.98}),i(`#education .education-card-item`,{baseDelay:40,step:105,mod:3,y:28,scale:.97}),r(document.querySelector(`#certifications .view-all-cert-header-btn`),{delay:80,y:16,scale:.98}),r(document.querySelector(`#certifications .cert-showcase-outer-container`),{delay:110,y:28,scale:.975}),i(`#skills .skills-interactive-scroll-row`,{baseDelay:60,step:115,mod:2,y:22,scale:.985}),i(`#activities .card-flat-light`,{baseDelay:40,step:95,mod:3,y:28,scale:.97}),i(`#activities .photo-hover-container`,{baseDelay:120,step:60,mod:3,y:16,scale:.96}),r(document.querySelector(`#blogs .blog-header-actions`),{delay:80,y:16,scale:.98}),i(`#blogs .blog-card-slot`,{baseDelay:60,step:105,mod:3,y:28,scale:.97,triggerSelector:`#blogs .blog-cards-grid`}),r(document.querySelector(`#contact .contact-card-white`),{delay:60,y:28,scale:.975}),r(document.querySelector(`#contact .contact-globe-column`),{delay:170,y:28,scale:.965});let a=(t,n)=>{if(t.dataset.srDone===`1`)return;t.dataset.srDone=`1`,t.classList.add(`sr-in`);let r=window.setTimeout(()=>{t.classList.add(`sr-done`),t.style.removeProperty(`--sr-delay`),t.style.removeProperty(`--sr-y`),t.style.removeProperty(`--sr-scale`)},n+780);e.push(r)},o=new Map;t.forEach(({el:e,delay:t,triggerEl:r})=>{let i=r.getBoundingClientRect();if(i.top<n*.94){i.bottom<0?(e.classList.add(`sr-in`,`sr-done`),e.dataset.srDone=`1`):a(e,t);return}o.has(r)||o.set(r,[]),o.get(r).push({el:e,delay:t})});let s=null;return o.size>0&&`IntersectionObserver`in window?(s=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting&&e.boundingClientRect.top>=0)return;let t=o.get(e.target);t&&(t.forEach(({el:e,delay:t})=>a(e,t)),o.delete(e.target)),s.unobserve(e.target)})},{threshold:.08,rootMargin:`0px 0px -6% 0px`}),o.forEach((e,t)=>{s.observe(t)})):t.forEach(({el:e,delay:t})=>a(e,t)),()=>{s&&s.disconnect(),e.forEach(e=>window.clearTimeout(e)),t.forEach(({el:e})=>{e.classList.remove(`sr-item`,`sr-in`,`sr-done`),e.style.removeProperty(`--sr-delay`),e.style.removeProperty(`--sr-y`),e.style.removeProperty(`--sr-scale`),delete e.dataset.srBound,delete e.dataset.srDone})}},[]),null}function Ma(){let e=(0,I.useRef)(null);return(0,I.useEffect)(()=>{let t=e.current;if(!t)return;let n=t.getContext(`2d`);if(!n)return;let r,i=t.width=window.innerWidth,a=t.height=window.innerHeight,o=Math.min(window.devicePixelRatio||1,2);t.width=i*o,t.height=a*o,n.scale(o,o);let s=Math.min(Math.floor(i*a/2e4),75),c=[];for(let e=0;e<s;e++)c.push({x:Math.random()*i,y:Math.random()*a,vx:(Math.random()-.5)*.42,vy:(Math.random()-.5)*.42,radius:Math.random()*1.9+1.2,alpha:Math.random()*.45+.25,sparkle:Math.random()>.82,phase:Math.random()*Math.PI*2});let l=[{x:i*.2,y:a*.25,r:380,vx:.18,vy:.12,darkColor:`rgba(228, 228, 231, 0.08)`,lightColor:`rgba(24, 24, 27, 0.05)`},{x:i*.8,y:a*.65,r:420,vx:-.15,vy:-.16,darkColor:`rgba(161, 161, 170, 0.08)`,lightColor:`rgba(82, 82, 91, 0.045)`},{x:i*.5,y:a*.85,r:350,vx:.12,vy:-.14,darkColor:`rgba(255, 255, 255, 0.06)`,lightColor:`rgba(113, 113, 122, 0.04)`},{x:i*.85,y:a*.2,r:300,vx:-.12,vy:.1,darkColor:`rgba(63, 63, 70, 0.14)`,lightColor:`rgba(24, 24, 27, 0.05)`}],u=-1e3,d=-1e3,f=e=>{u=e.clientX,d=e.clientY};window.addEventListener(`mousemove`,f,{passive:!0});let p=0,m=()=>{p+=.015,n.clearRect(0,0,i,a);let e=document.documentElement.getAttribute(`data-theme`)===`dark`;l.forEach(t=>{t.x+=t.vx,t.y+=t.vy,t.x<-t.r&&(t.x=i+t.r),t.x>i+t.r&&(t.x=-t.r),t.y<-t.r&&(t.y=a+t.r),t.y>a+t.r&&(t.y=-t.r);let r=e?t.darkColor:t.lightColor,o=n.createRadialGradient(t.x,t.y,0,t.x,t.y,t.r);o.addColorStop(0,r),o.addColorStop(.65,r.replace(/[\d.]+\)$/,e?`0.04)`:`0.02)`)),o.addColorStop(1,`transparent`),n.fillStyle=o,n.beginPath(),n.arc(t.x,t.y,t.r,0,Math.PI*2),n.fill()});for(let t=0;t<c.length;t++){let r=c[t];r.x+=r.vx,r.y+=r.vy,r.x<0&&(r.x=i),r.x>i&&(r.x=0),r.y<0&&(r.y=a),r.y>a&&(r.y=0);let o=u-r.x,s=d-r.y,l=Math.sqrt(o*o+s*s);l<130&&(r.x-=o/l*.85,r.y-=s/l*.85);for(let i=t+1;i<c.length;i++){let t=c[i],a=Math.hypot(r.x-t.x,r.y-t.y);if(a<115){let i=(1-a/115)*(e?.24:.16);n.strokeStyle=e?`rgba(228, 228, 231, ${i})`:`rgba(24, 24, 27, ${i})`,n.lineWidth=e?.9:.8,n.beginPath(),n.moveTo(r.x,r.y),n.lineTo(t.x,t.y),n.stroke()}}let f=Math.sin(p+r.phase)*.25+.75;if(n.fillStyle=e?`rgba(228, 228, 231, ${r.alpha*f*.88})`:`rgba(24, 24, 27, ${r.alpha*f*.62})`,n.beginPath(),n.arc(r.x,r.y,r.radius,0,Math.PI*2),n.fill(),r.sparkle&&f>.82){let t=r.radius*3.4;n.strokeStyle=e?`rgba(250, 250, 250, ${(f-.82)*1.2})`:`rgba(24, 24, 27, ${(f-.82)*.8})`,n.lineWidth=.9,n.beginPath(),n.moveTo(r.x-t,r.y),n.lineTo(r.x+t,r.y),n.moveTo(r.x,r.y-t),n.lineTo(r.x,r.y+t),n.stroke()}}r=requestAnimationFrame(m)};m();let h=()=>{i=window.innerWidth,a=window.innerHeight,t.width=i*o,t.height=a*o,n.scale(o,o)};return window.addEventListener(`resize`,h),()=>{cancelAnimationFrame(r),window.removeEventListener(`resize`,h),window.removeEventListener(`mousemove`,f)}},[]),(0,R.jsxs)(`div`,{style:{position:`fixed`,inset:0,pointerEvents:`none`,zIndex:1,overflow:`hidden`},children:[(0,R.jsx)(`div`,{className:`portfolio-bg-grid`,style:{position:`absolute`,inset:0,opacity:.85}}),(0,R.jsx)(`canvas`,{ref:e,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`}}),(0,R.jsx)(`style`,{children:`
        .portfolio-bg-grid {
          background-image: radial-gradient(rgba(24, 24, 27, 0.08) 1.2px, transparent 1.2px);
          background-size: 30px 30px;
        }
        [data-theme="dark"] .portfolio-bg-grid {
          background-image: radial-gradient(rgba(228, 228, 231, 0.10) 1.2px, transparent 1.2px);
          background-size: 30px 30px;
        }
      `})]})}var Na=`/assets/about-profile-BCGhqeZ7.jpg`;function Pa(){let e=[`Translate complex business requirements and banking workflows into practical, high-impact digital solutions.`,`Bridge the communication gap between business stakeholders, operational teams, and software developers.`,`Deliver rigorous SRS, BRD, and BPMN 2.0 process models for reliable enterprise and FinTech platforms.`],t=[`Analytical Rigour & Process Precision in all financial models and requirement specifications.`,`Stakeholder-Centric Collaboration with an adaptive Agile and Scrum mindset.`,`Continuous Professional Growth across modern digital banking systems and project governance.`];return(0,R.jsxs)(`section`,{id:`about`,className:`section section-light about-custom-section`,style:{position:`relative`,overflow:`hidden`},children:[(0,R.jsx)(`div`,{className:`container`,style:{position:`relative`,zIndex:2},children:(0,R.jsxs)(`div`,{className:`about-custom-grid`,children:[(0,R.jsx)(`div`,{className:`about-visual-column`,children:(0,R.jsxs)(`div`,{className:`about-editorial-stage`,children:[(0,R.jsx)(`div`,{className:`about-editorial-glow`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{className:`about-corner about-corner--tl`,"aria-hidden":`true`}),(0,R.jsx)(`span`,{className:`about-corner about-corner--br`,"aria-hidden":`true`}),(0,R.jsx)(`div`,{className:`about-editorial-bezel`,children:(0,R.jsxs)(`div`,{className:`about-editorial-canvas`,children:[(0,R.jsx)(`img`,{src:Na,alt:`Rashminda Aluvihare - Aspiring Business Analyst & IT Project Manager`,className:`about-editorial-img`,loading:`eager`}),(0,R.jsx)(`div`,{className:`about-editorial-vignette`,"aria-hidden":`true`}),(0,R.jsx)(`div`,{className:`about-editorial-caption`,children:(0,R.jsx)(`h3`,{className:`about-editorial-name`,children:`Rashminda Aluvihare`})})]})})]})}),(0,R.jsxs)(`div`,{className:`about-content-column`,children:[(0,R.jsx)(`div`,{className:`about-title-wrap`,children:(0,R.jsx)(`h2`,{className:`about-main-title`,children:`About Me`})}),(0,R.jsxs)(`div`,{className:`about-content-block`,children:[(0,R.jsx)(`h3`,{className:`about-block-heading`,children:`Personal Profile`}),(0,R.jsxs)(`p`,{className:`about-profile-text`,children:[`Final-year HNDIT undergraduate at `,(0,R.jsx)(`strong`,{style:{color:`var(--color-text-primary)`},children:`SLIATE – ATI Dehiwala`}),` and`,` `,(0,R.jsx)(`strong`,{style:{color:`var(--color-text-primary)`},children:`IBSL DBF`}),` diploma holder with practical experience in commercial banking operations at People's Bank. Specializing in Requirements Engineering, BPMN/UML workflow modeling, SRS/BRD documentation, and Agile project coordination to bridge business vision with software delivery.`]})]}),(0,R.jsxs)(`div`,{className:`about-content-block`,children:[(0,R.jsx)(`h3`,{className:`about-block-heading`,children:`Objective`}),(0,R.jsx)(`div`,{className:`about-timeline-list`,children:e.map((t,n)=>(0,R.jsxs)(`div`,{className:`about-timeline-item`,children:[(0,R.jsxs)(`div`,{className:`about-timeline-marker`,children:[(0,R.jsx)(`span`,{className:`timeline-node node-blue`}),n<e.length-1&&(0,R.jsx)(`span`,{className:`timeline-connector`})]}),(0,R.jsx)(`div`,{className:`about-timeline-content`,children:(0,R.jsx)(`p`,{children:t})})]},n))})]}),(0,R.jsxs)(`div`,{className:`about-content-block`,children:[(0,R.jsx)(`h3`,{className:`about-block-heading`,children:`Values`}),(0,R.jsx)(`div`,{className:`about-timeline-list`,children:t.map((e,n)=>(0,R.jsxs)(`div`,{className:`about-timeline-item`,children:[(0,R.jsxs)(`div`,{className:`about-timeline-marker`,children:[(0,R.jsx)(`span`,{className:`timeline-node node-indigo`}),n<t.length-1&&(0,R.jsx)(`span`,{className:`timeline-connector`})]}),(0,R.jsx)(`div`,{className:`about-timeline-content`,children:(0,R.jsx)(`p`,{children:e})})]},n))})]})]})]})}),(0,R.jsx)(`style`,{children:`
        .about-custom-section {
          background-color: transparent;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          padding: clamp(78px, 9.5vh, 96px) 0 clamp(28px, 4.5vh, 48px);
        }

        .about-custom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(36px, 4.5vw, 64px);
          align-items: center;
        }

        /* ── Left Side Architectural Editorial Portrait ── */
        .about-visual-column {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          width: 100%;
        }

        .about-editorial-stage {
          position: relative;
          width: 100%;
          max-width: min(465px, 65vh);
          padding: 12px;
          margin: 0 auto;
        }

        .about-editorial-glow {
          position: absolute;
          inset: 18px;
          border-radius: 32px;
          background: radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.14), rgba(161, 161, 170, 0.04) 58%, transparent 78%);
          filter: blur(28px);
          pointer-events: none;
          z-index: 0;
        }

        [data-theme="light"] .about-editorial-glow {
          background: radial-gradient(circle at 50% 48%, rgba(24, 24, 27, 0.14), rgba(113, 113, 122, 0.05) 58%, transparent 78%);
        }

        /* Minimal 1px Corner Calibration Brackets */
        .about-corner {
          position: absolute;
          width: 24px;
          height: 24px;
          pointer-events: none;
          z-index: 3;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
        }

        .about-corner--tl {
          top: 0;
          left: 0;
          border-top: 1.5px solid rgba(250, 250, 250, 0.32);
          border-left: 1.5px solid rgba(250, 250, 250, 0.32);
          border-top-left-radius: 8px;
        }

        .about-corner--br {
          bottom: 0;
          right: 0;
          border-bottom: 1.5px solid rgba(250, 250, 250, 0.32);
          border-right: 1.5px solid rgba(250, 250, 250, 0.32);
          border-bottom-right-radius: 8px;
        }

        [data-theme="light"] .about-corner--tl,
        [data-theme="light"] .about-corner--br {
          border-color: rgba(9, 9, 11, 0.24);
        }

        .about-editorial-stage:hover .about-corner--tl {
          transform: translate(-3px, -3px);
        }

        .about-editorial-stage:hover .about-corner--br {
          transform: translate(3px, 3px);
        }

        /* Outer Frosted Double-Bezel Frame */
        .about-editorial-bezel {
          position: relative;
          z-index: 2;
          padding: 10px;
          border-radius: 28px;
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.025) 100%);
          border: 1px solid rgba(255, 255, 255, 0.13);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow:
            0 24px 56px rgba(0, 0, 0, 0.52),
            inset 0 1px 0 rgba(255, 255, 255, 0.14);
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.45s ease;
        }

        .about-editorial-stage:hover .about-editorial-bezel {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.24);
          box-shadow:
            0 30px 68px rgba(0, 0, 0, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        [data-theme="light"] .about-editorial-bezel {
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.94) 0%, rgba(244, 244, 245, 0.86) 100%);
          border-color: rgba(9, 9, 11, 0.11);
          box-shadow:
            0 22px 50px rgba(9, 9, 11, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 1);
        }

        [data-theme="light"] .about-editorial-stage:hover .about-editorial-bezel {
          border-color: rgba(9, 9, 11, 0.22);
          box-shadow:
            0 28px 60px rgba(9, 9, 11, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 1);
        }

        /* Inner Clipped Portrait Frame */
        .about-editorial-canvas {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 4.7;
          border-radius: 20px;
          overflow: hidden;
          background: #18181B;
        }

        .about-editorial-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 16%;
          display: block;
          filter: contrast(1.04) saturate(0.96);
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .about-editorial-stage:hover .about-editorial-img {
          transform: scale(1.03);
        }

        .about-editorial-vignette {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(9, 9, 11, 0.82) 0%,
            rgba(9, 9, 11, 0.28) 30%,
            rgba(9, 9, 11, 0) 56%
          );
          pointer-events: none;
          z-index: 2;
        }

        /* Integrated Frosted Glass Name Plate */
        .about-editorial-caption {
          position: absolute;
          left: 14px;
          right: 14px;
          bottom: 14px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 13px 18px;
          border-radius: 15px;
          background: rgba(12, 12, 15, 0.64);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
          text-align: center;
        }

        [data-theme="light"] .about-editorial-caption {
          background: rgba(255, 255, 255, 0.88);
          border-color: rgba(255, 255, 255, 0.72);
          box-shadow: 0 10px 26px rgba(9, 9, 11, 0.16);
        }

        .about-editorial-name {
          font-family: var(--font-display);
          font-size: 1.14rem;
          font-weight: 800;
          color: #FAFAFA;
          letter-spacing: -0.025em;
          line-height: 1.2;
          margin: 0;
        }

        [data-theme="light"] .about-editorial-name {
          color: #09090B;
        }

        /* ── Right Side Content Column (balanced to fit cleanly in 1 viewport) ── */
        .about-content-column {
          display: flex;
          flex-direction: column;
          gap: clamp(14px, 2vh, 20px);
          max-width: 560px;
        }

        .about-title-wrap {
          margin-bottom: 0;
        }

        .about-main-title {
          font-size: clamp(2rem, 3.4vw, 2.85rem);
          font-weight: 900;
          color: #F4F4F5;
          letter-spacing: -0.035em;
          line-height: 1.1;
          margin: 0;
        }

        [data-theme="light"] .about-main-title {
          color: #09090B !important;
        }

        .about-content-block {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .about-block-heading {
          font-size: clamp(1.02rem, 1.3vw, 1.14rem);
          font-weight: 800;
          color: #F4F4F5;
          letter-spacing: -0.02em;
          margin: 0;
        }

        [data-theme="light"] .about-block-heading {
          color: #09090B !important;
        }

        .about-profile-text {
          font-size: clamp(0.88rem, 1.02vw, 0.94rem);
          color: #A1A1AA;
          line-height: 1.58;
          margin: 0;
        }

        [data-theme="light"] .about-profile-text {
          color: #3F3F46 !important;
        }

        /* Timeline / Connected Nodes */
        .about-timeline-list {
          display: flex;
          flex-direction: column;
          margin-top: 2px;
        }

        .about-timeline-item {
          display: flex;
          align-items: stretch;
          gap: 13px;
        }

        .about-timeline-marker {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 14px;
          flex-shrink: 0;
        }

        .timeline-node {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .node-blue {
          background: #18181B;
          box-shadow: 0 0 0 3.5px rgba(24, 24, 27, 0.2);
        }

        .node-indigo {
          background: #27272A;
          box-shadow: 0 0 0 3.5px rgba(39, 39, 42, 0.2);
        }

        .timeline-connector {
          width: 2px;
          background: #27272A;
          flex-grow: 1;
          margin: 3px 0;
        }

        .about-timeline-content {
          padding-bottom: clamp(7px, 1vh, 10px);
        }

        .about-timeline-item:last-child .about-timeline-content {
          padding-bottom: 0;
        }

        .about-timeline-content p {
          font-size: clamp(0.85rem, 0.98vw, 0.91rem);
          color: #E4E4E7;
          line-height: 1.5;
          margin: 0;
          font-weight: 500;
        }

        [data-theme="light"] .about-timeline-content p {
          color: #27272A;
        }

        /* Responsive */
        @media (max-width: 960px) {
          .about-custom-section {
            min-height: auto;
            display: block;
            padding: 56px 0 72px;
          }
          .about-custom-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about-editorial-stage {
            max-width: 360px;
          }
          .about-content-column {
            max-width: none;
          }
        }

        @media (max-width: 600px) {
          .about-editorial-stage {
            max-width: 320px;
            padding: 10px;
          }
          .about-editorial-bezel {
            padding: 8px;
            border-radius: 24px;
          }
          .about-editorial-canvas {
            border-radius: 17px;
          }
          .about-editorial-caption {
            left: 10px;
            right: 10px;
            bottom: 10px;
            padding: 11px 13px;
            border-radius: 13px;
          }
          .about-editorial-name {
            font-size: 1.02rem;
          }
        }
      `})]})}var Fa=`/assets/peoplesbank-CEr3k7Vp.jpg`;function Ia(){return(0,R.jsx)(`section`,{id:`experience`,className:`section section-white`,style:{position:`relative`},children:(0,R.jsxs)(`div`,{className:`container`,children:[(0,R.jsx)(`div`,{style:{marginBottom:`44px`},children:(0,R.jsx)(`h2`,{style:{fontSize:`clamp(2.1rem, 4vw, 3.2rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.03em`,lineHeight:1.15,margin:0},children:`Professional Experience`})}),(0,R.jsx)(`div`,{style:{maxWidth:`960px`,margin:`0 auto`,display:`flex`,flexDirection:`column`,gap:`28px`},children:[{index:`01`,role:`Internship Trainee`,company:`People's Bank Sri Lanka`,logo:Fa,location:`Ukuwela Branch, Sri Lanka`,duration:`Jan 2024 - Jul 2024`,type:`Bank Internship`,skills:`Branch Banking Operations, Financial Workflows & Staff Coordination`,certificate:`Service Letter`}].map((e,t)=>(0,R.jsxs)(`div`,{className:`card-flat`,style:{padding:`36px`,display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-start`,flexWrap:`wrap`,gap:`16px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`18px`},children:[(0,R.jsx)(`div`,{className:`experience-logo-box`,style:{background:`#FFFFFF`,border:`1px solid var(--color-border)`,borderRadius:`14px`,padding:`5px`,width:`56px`,height:`56px`,display:`flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0,overflow:`hidden`,boxShadow:`0 4px 12px rgba(0, 0, 0, 0.12)`},children:e.logo?(0,R.jsx)(`img`,{src:e.logo,alt:e.company,loading:`lazy`,decoding:`async`,width:`50`,height:`50`,style:{width:`100%`,height:`100%`,objectFit:`contain`,borderRadius:`8px`}}):(0,R.jsx)(f,{size:26,color:`#18181B`})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{style:{fontSize:`1.4rem`,fontWeight:800,color:`var(--color-text-primary)`,letterSpacing:`-0.02em`},children:e.role}),(0,R.jsx)(`h4`,{style:{fontSize:`1.02rem`,color:`var(--color-text-secondary)`,fontWeight:600,marginTop:`2px`},children:e.company})]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.78rem`,fontWeight:700,color:`var(--color-accent)`,background:`var(--color-accent-subtle)`,border:`1px solid var(--color-border)`,padding:`5px 14px`,borderRadius:`999px`,fontFamily:`var(--font-display)`},children:e.type}),(0,R.jsx)(`span`,{className:`card-index`,children:e.index})]})]}),(0,R.jsxs)(`div`,{className:`experience-meta-row`,style:{display:`flex`,flexWrap:`wrap`,gap:`20px`,padding:`12px 16px`,background:`var(--color-bg-alt)`,borderRadius:`10px`,border:`1px solid var(--color-border)`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`0.88rem`,color:`var(--color-text-secondary)`},children:[(0,R.jsx)(T,{size:15,style:{color:`var(--color-accent)`}}),(0,R.jsx)(`span`,{children:e.duration})]}),e.location&&(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`0.88rem`,color:`var(--color-text-secondary)`},children:[(0,R.jsx)(re,{size:15,style:{color:`var(--color-accent)`}}),(0,R.jsx)(`span`,{children:e.location})]}),e.skills&&(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`0.88rem`,color:`var(--color-text-primary)`,fontWeight:600},children:[(0,R.jsx)(S,{size:15,style:{color:`var(--color-accent)`}}),(0,R.jsx)(`span`,{children:e.skills})]})]})]},t))})]})})}var La=`/assets/ibsl-sP-zOws3.png`,Ra=`/assets/SLIATE_LOGO2-DwBmbW2B.png`,za=`/assets/stc-Bx0jMvSq.png`;function Ba(){return(0,R.jsxs)(`section`,{id:`education`,className:`section section-white`,style:{position:`relative`},children:[(0,R.jsxs)(`div`,{className:`container`,children:[(0,R.jsx)(`div`,{style:{marginBottom:`44px`},children:(0,R.jsx)(`h2`,{style:{fontSize:`clamp(2.1rem, 4vw, 3.2rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.03em`,lineHeight:1.15,margin:0},children:`Education & Qualifications`})}),(0,R.jsx)(`div`,{className:`education-cards-row`,children:[{degree:`Higher National Diploma in Information Technology (HNDIT)`,institution:`Advanced Technological Institute (ATI), Dehiwala - SLIATE`,location:`Dehiwala / Colombo, Sri Lanka`,duration:`2024 - 2026`,qualificationLevel:`NVQ Level 6 Equivalent`,logo:Ra},{degree:`Diploma in Banking & Finance (DBF)`,institution:`Institute of Bankers of Sri Lanka - IBSL`,location:`Colombo, Sri Lanka`,duration:`2025 - Present`,status:`Ongoing Studies`,qualificationLevel:`Passed: IT, Digital Banking and Settlements`,logo:La},{degree:`G.C.E Advanced Level – Bio System Technology Stream`,institution:`St. Thomas' College, Matale`,location:`Matale, Sri Lanka`,duration:`2022 - 2023`,status:`Completed`,result:`B1 C2`,qualificationLevel:`Bio System Technology • Science for Technology • ICT`,logo:za}].map((e,t)=>(0,R.jsxs)(`div`,{className:`card-flat education-card-item`,children:[(0,R.jsxs)(`div`,{className:`education-card-top`,children:[(0,R.jsx)(`div`,{className:`education-logo-box education-card-logo`,children:e.logo?(0,R.jsx)(`img`,{src:e.logo,alt:e.institution,loading:`lazy`,decoding:`async`,width:`46`,height:`46`,style:{width:`100%`,height:`100%`,objectFit:`contain`,borderRadius:`8px`}}):(0,R.jsx)(F,{size:26,color:`#18181B`})}),e.status&&(0,R.jsx)(`span`,{className:`education-status-pill`,children:e.status})]}),(0,R.jsxs)(`div`,{className:`education-card-heading`,children:[(0,R.jsx)(`h3`,{className:`education-card-degree`,children:e.degree}),(0,R.jsx)(`h4`,{className:`education-card-institution`,children:e.institution})]}),(0,R.jsxs)(`div`,{className:`education-meta-row education-card-meta`,children:[(0,R.jsxs)(`div`,{className:`education-meta-top`,children:[(0,R.jsxs)(`div`,{className:`education-meta-item`,children:[(0,R.jsx)(T,{size:14,style:{color:`var(--color-accent)`,flexShrink:0}}),(0,R.jsx)(`span`,{children:e.duration})]}),e.location&&(0,R.jsxs)(`div`,{className:`education-meta-item`,children:[(0,R.jsx)(re,{size:14,style:{color:`var(--color-accent)`,flexShrink:0}}),(0,R.jsx)(`span`,{children:e.location})]})]}),e.result&&(0,R.jsxs)(`div`,{className:`education-result-badge`,children:[(0,R.jsx)(o,{size:13,style:{color:`var(--color-accent)`,flexShrink:0}}),(0,R.jsxs)(`span`,{children:[`Results: `,e.result]})]}),e.qualificationLevel&&(0,R.jsxs)(`div`,{className:`education-qual-line`,children:[(0,R.jsx)(S,{size:14,style:{color:`var(--color-accent)`,flexShrink:0,marginTop:`2px`}}),(0,R.jsx)(`span`,{children:e.qualificationLevel})]})]})]},t))})]}),(0,R.jsx)(`style`,{children:`
        .education-cards-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          align-items: stretch;
        }

        .education-card-item {
          padding: 26px 26px 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          border-radius: 20px;
          height: 100%;
        }

        .education-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .education-card-logo {
          background: #FFFFFF;
          border: 1px solid var(--color-border);
          border-radius: 14px;
          padding: 5px;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }

        .education-status-pill {
          font-size: 0.74rem;
          font-weight: 700;
          color: var(--color-accent);
          background: var(--color-accent-subtle);
          border: 1px solid var(--color-border);
          padding: 5px 12px;
          border-radius: 999px;
          font-family: var(--font-display);
          white-space: nowrap;
        }

        .education-card-heading {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .education-card-degree {
          font-size: clamp(1.06rem, 1.35vw, 1.2rem);
          font-weight: 800;
          color: var(--color-text-primary);
          letter-spacing: -0.02em;
          margin: 0;
          line-height: 1.3;
        }

        .education-card-institution {
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          font-weight: 600;
          margin: 0;
          line-height: 1.45;
        }

        .education-card-meta {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 9px;
          padding: 13px 15px;
          background: var(--color-bg-alt);
          border-radius: 12px;
          border: 1px solid var(--color-border);
        }

        .education-meta-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 14px;
        }

        .education-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: var(--color-text-secondary);
        }

        .education-result-badge {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--color-accent);
          background: var(--color-accent-subtle);
          border: 1px solid var(--color-border);
          padding: 3px 10px;
          border-radius: 6px;
          font-family: var(--font-display);
        }

        .education-qual-line {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          font-size: 0.83rem;
          color: var(--color-text-primary);
          font-weight: 600;
          line-height: 1.45;
        }

        @media (max-width: 1024px) {
          .education-cards-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .education-cards-row {
            grid-template-columns: 1fr;
            gap: 18px;
          }
          .education-card-item {
            padding: 22px 20px;
          }
        }
      `})]})}var Va=`/assets/cisco_it_essentials-Dbmpgp4q.png`,Ha=`/assets/cisco_networking_essentials-D37g8mfW.png`,Ua=`/assets/alison_management_information_systems-CMySYbOv.png`;function Wa(){let e=[{id:`alison-mis`,order:`01`,title:`Management Information Systems`,fullTitle:`Management Information Systems (MIS)`,issuer:`Alison (CPD Certified)`,completionDate:`02 Feb 2025`,image:Ua,status:`Verified Credential`,verifyUrl:`https://alison.com/certification/check/3163b669af`},{id:`cisco-it-essentials`,order:`02`,title:`IT Essentials`,fullTitle:`Cisco IT Essentials`,issuer:`Cisco Networking Academy`,completionDate:`28 Jul 2025`,image:Va,status:`Verified Credential`,verifyUrl:`https://www.credly.com/badges/22d6a0fd-20df-465d-b2db-998b431f3e6d/public_url`},{id:`cisco-networking-essentials`,order:`03`,title:`Networking Essentials`,fullTitle:`Cisco Networking Essentials`,issuer:`Cisco Networking Academy`,completionDate:`24 Jan 2025`,image:Ha,status:`Verified Credential`,verifyUrl:`https://www.credly.com/badges/5a80766c-2f83-4444-ad34-d87d74868f79/public_url`}],[t,n]=(0,I.useState)(0),[r,a]=(0,I.useState)(!1),[s,c]=(0,I.useState)(`next`),[l,u]=(0,I.useState)(!1),[f,p]=(0,I.useState)(null),[g,_]=(0,I.useState)(1),v=(0,I.useRef)(null),y=(0,I.useRef)(null),b=(0,I.useRef)(0),x=(0,I.useRef)(null),S=(0,I.useRef)(!1),C=(0,I.useRef)(0),E=t=>{t&&t.stopPropagation(),c(`next`),n(t=>(t+1)%e.length)},D=t=>{t&&t.stopPropagation(),c(`prev`),n(t=>(t-1+e.length)%e.length)},O=e=>{v.current=e.touches[0].clientX,y.current=e.touches[0].clientY,b.current=0,a(!0)},A=e=>{if(v.current===null)return;let t=e.touches[0].clientX-v.current,n=e.touches[0].clientY-y.current;Math.abs(t)>Math.abs(n)&&(b.current=t)},j=()=>{a(!1),Math.abs(b.current)>35&&(b.current<0?E():D()),v.current=null,y.current=null,b.current=0},N=e=>{e.target.closest(`button`)||e.target.closest(`a`)||(S.current=!0,x.current=e.clientX,C.current=0,a(!0))},ee=e=>{!S.current||x.current===null||(C.current=e.clientX-x.current)},P=()=>{S.current&&(S.current=!1,a(!1),Math.abs(C.current)>35&&(C.current<0?E():D()),x.current=null,C.current=0)},F=()=>{Math.abs(C.current)>10||Math.abs(b.current)>10||te(t)};(0,I.useEffect)(()=>{if(f!==null||l||r)return;let t=setInterval(()=>{c(`next`),n(t=>(t+1)%e.length)},4500);return()=>clearInterval(t)},[f,l,r,e.length]);let te=e=>{p(e),_(1),window.history.pushState({modalType:`cert-preview`},``)},re=()=>{f!==null&&(p(null),_(1),window.history.state?.modalType===`cert-preview`&&window.history.back())};(0,I.useEffect)(()=>(f!==null||l?(document.body.style.overflow=`hidden`,document.body.classList.add(`lightbox-open`)):(document.body.style.overflow=`auto`,document.body.classList.remove(`lightbox-open`)),()=>{document.body.style.overflow=`auto`,document.body.classList.remove(`lightbox-open`)}),[f,l]),(0,I.useEffect)(()=>{let e=()=>{f!==null&&(p(null),_(1))};return window.addEventListener(`popstate`,e),()=>window.removeEventListener(`popstate`,e)},[f]),(0,I.useEffect)(()=>{let e=e=>{e.key===`Escape`&&(f===null?l&&u(!1):re())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[f,l]);let ie=t=>{t.stopPropagation(),p(t=>(t+1)%e.length),_(1)},ae=t=>{t.stopPropagation(),p(t=>(t-1+e.length)%e.length),_(1)},oe=e[t]||e[0],se=f===null?null:e[f];return(0,R.jsxs)(`section`,{id:`certifications`,className:`section section-white`,style:{position:`relative`,padding:`clamp(60px, 8vw, 90px) 0`},children:[(0,R.jsxs)(`div`,{className:`container`,style:{maxWidth:`1280px`},children:[(0,R.jsxs)(`div`,{className:`cert-section-header`,children:[(0,R.jsx)(`div`,{children:(0,R.jsx)(`h2`,{style:{fontSize:`clamp(1.85rem, 4vw, 3.2rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.03em`,lineHeight:1.15,margin:0},children:`Verified Professional Certifications`})}),(0,R.jsx)(`button`,{onClick:()=>u(!0),className:`view-all-cert-header-btn`,style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:`8px`,padding:`11px 22px`,borderRadius:`999px`,background:`var(--color-accent-subtle)`,border:`1.5px solid var(--color-border)`,color:`var(--color-accent)`,fontWeight:700,fontSize:`0.94rem`,cursor:`pointer`,transition:`all 0.25s ease`,fontFamily:`var(--font-display)`,boxShadow:`0 2px 10px rgba(0, 0, 0, 0.08)`},children:(0,R.jsx)(`span`,{children:`View All Certifications`})})]}),(0,R.jsxs)(`div`,{className:`cert-showcase-outer-container`,style:{maxWidth:`960px`,margin:`0 auto`,position:`relative`},children:[(0,R.jsx)(`button`,{onClick:D,className:`cert-side-nav-btn cert-side-prev`,"aria-label":`Previous Certificate`,title:`Previous Certificate`,children:(0,R.jsx)(d,{size:22})}),(0,R.jsx)(`button`,{onClick:E,className:`cert-side-nav-btn cert-side-next`,"aria-label":`Next Certificate`,title:`Next Certificate`,children:(0,R.jsx)(i,{size:22})}),(0,R.jsxs)(`div`,{className:`card-flat single-cert-showcase cert-slide-${s}`,onMouseEnter:()=>a(!0),onMouseLeave:()=>{a(!1),P()},onTouchStart:O,onTouchMove:A,onTouchEnd:j,onMouseDown:N,onMouseMove:ee,onMouseUp:P,style:{borderRadius:`24px`,overflow:`hidden`,position:`relative`,cursor:`grab`,userSelect:`none`,animation:s===`next`?`certSlideNext 0.35s cubic-bezier(0.16, 1, 0.3, 1)`:`certSlidePrev 0.35s cubic-bezier(0.16, 1, 0.3, 1)`},children:[(0,R.jsxs)(`div`,{onClick:F,className:`cert-img-container cert-showcase-img-box`,style:{position:`relative`,width:`100%`,minHeight:`340px`,height:`100%`,background:`var(--color-bg)`,cursor:`pointer`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`16px`},children:[(0,R.jsx)(`img`,{src:oe.image,alt:`${oe.title} Certificate`,loading:`eager`,style:{width:`100%`,height:`100%`,maxHeight:`360px`,objectFit:`contain`,borderRadius:`10px`,background:`#FFFFFF`,border:`1px solid rgba(228, 228, 231, 0.9)`,boxShadow:`0 6px 22px rgba(9, 9, 11, 0.08)`,transition:`transform 0.3s ease`}}),(0,R.jsxs)(`div`,{className:`cert-hover-overlay`,style:{position:`absolute`,inset:0,background:`rgba(9, 9, 11, 0.72)`,backdropFilter:`blur(4px)`,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:`10px`,opacity:0,transition:`opacity 0.25s ease`,color:`#ffffff`},children:[(0,R.jsx)(`div`,{style:{background:`linear-gradient(135deg, #18181B, #27272A)`,color:`#FFFFFF`,borderRadius:`50%`,width:`50px`,height:`50px`,display:`flex`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 0 20px rgba(24, 24, 27, 0.6)`},children:(0,R.jsx)(ne,{size:24})}),(0,R.jsx)(`span`,{style:{fontWeight:700,fontSize:`0.92rem`,letterSpacing:`0.02em`,fontFamily:`var(--font-display)`},children:`Click to Preview Certificate`})]}),(0,R.jsxs)(`div`,{className:`cert-order-badge`,style:{position:`absolute`,top:`14px`,left:`14px`,background:`var(--card-bg)`,border:`1px solid rgba(24, 24, 27, 0.28)`,color:`var(--color-accent)`,padding:`4px 11px`,borderRadius:`8px`,fontSize:`0.8rem`,fontWeight:800,fontFamily:`var(--font-display)`,boxShadow:`0 2px 10px rgba(9, 9, 11, 0.1)`,zIndex:2},children:[`#`,oe.order]})]}),(0,R.jsxs)(`div`,{className:`cert-showcase-body`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`,marginBottom:`16px`,flexWrap:`wrap`},children:(0,R.jsxs)(`span`,{style:{fontSize:`0.78rem`,fontWeight:700,color:`var(--color-accent)`,background:`var(--color-accent-subtle)`,border:`1px solid rgba(24, 24, 27, 0.28)`,padding:`4px 12px`,borderRadius:`999px`,display:`inline-flex`,alignItems:`center`,gap:`6px`,fontFamily:`var(--font-display)`},children:[(0,R.jsx)(h,{size:13}),oe.status]})}),(0,R.jsx)(`h3`,{className:`cert-main-title-black`,style:{fontSize:`clamp(1.3rem, 2.5vw, 1.7rem)`,fontWeight:800,color:`var(--color-text-primary)`,lineHeight:`1.25`,marginBottom:`10px`,letterSpacing:`-0.02em`},children:oe.title}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,color:`var(--color-accent)`,fontWeight:700,fontSize:`0.98rem`,fontFamily:`var(--font-display)`,marginBottom:`8px`},children:[(0,R.jsx)(o,{size:18}),(0,R.jsx)(`span`,{children:oe.issuer})]})]}),(0,R.jsxs)(`div`,{className:`cert-showcase-actions`,children:[(0,R.jsxs)(`button`,{onClick:()=>te(t),className:`btn-primary`,style:{flex:`1 1 140px`,padding:`11px 20px`,fontSize:`0.88rem`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:`8px`},children:[(0,R.jsx)(ne,{size:17}),(0,R.jsx)(`span`,{children:`Preview`})]}),oe.verifyUrl&&(0,R.jsxs)(`a`,{href:oe.verifyUrl,target:`_blank`,rel:`noopener noreferrer`,className:`btn-outline`,style:{flex:`1 1 140px`,padding:`11px 20px`,fontSize:`0.86rem`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:`6px`},title:`Verify online credential issued by ${oe.issuer}`,children:[(0,R.jsx)(m,{size:16}),(0,R.jsx)(`span`,{children:`Verify`})]})]})]})]},`${oe.id}-${t}`),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`14px`,marginTop:`26px`},children:[(0,R.jsx)(`button`,{onClick:D,className:`cert-bottom-nav-arrow`,"aria-label":`Previous Certificate`,title:`Previous Certificate`,children:(0,R.jsx)(d,{size:16})}),(0,R.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:e.map((e,r)=>{let i=t===r;return(0,R.jsx)(`button`,{onClick:()=>{c(r>=t?`next`:`prev`),n(r)},"aria-label":`Go to certificate ${r+1}`,title:`View Certificate ${r+1}`,style:{width:i?`34px`:`10px`,height:`10px`,borderRadius:`999px`,background:i?`var(--color-accent)`:`var(--color-border-hover)`,border:`none`,cursor:`pointer`,padding:0,transition:`all 0.35s cubic-bezier(0.4, 0, 0.2, 1)`,boxShadow:i?`0 2px 10px var(--shadow-color)`:`none`}},r)})}),(0,R.jsx)(`button`,{onClick:E,className:`cert-bottom-nav-arrow`,"aria-label":`Next Certificate`,title:`Next Certificate`,children:(0,R.jsx)(i,{size:16})})]})]})]}),l&&(0,L.createPortal)((0,R.jsx)(`div`,{className:`cert-drawer-backdrop`,onClick:()=>u(!1),style:{position:`fixed`,inset:0,zIndex:999999,background:`rgba(9, 9, 11, 0.65)`,backdropFilter:`blur(8px)`,WebkitBackdropFilter:`blur(8px)`,display:`flex`,justifyContent:`flex-end`,animation:`fadeInBackdrop 0.25s ease-out`},children:(0,R.jsxs)(`div`,{className:`cert-drawer-panel`,onClick:e=>e.stopPropagation(),style:{height:`100vh`,background:`#F4F4F5`,borderLeft:`1px solid rgba(228, 228, 231, 0.95)`,boxShadow:`-15px 0 50px rgba(9, 9, 11, 0.25)`,display:`flex`,flexDirection:`column`,overflow:`hidden`,animation:`slideInDrawer 0.3s cubic-bezier(0.16, 1, 0.3, 1)`},children:[(0,R.jsxs)(`div`,{className:`cert-drawer-header`,style:{background:`#FFFFFF`,borderBottom:`1px solid rgba(228, 228, 231, 0.9)`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,flexShrink:0,gap:`12px`},children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,R.jsx)(`h3`,{style:{fontSize:`clamp(1.2rem, 3vw, 1.4rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.02em`,margin:0},children:`All Certifications`}),(0,R.jsxs)(`span`,{style:{background:`rgba(24, 24, 27, 0.1)`,color:`#18181B`,fontSize:`0.78rem`,fontWeight:800,padding:`3px 10px`,borderRadius:`999px`,border:`1px solid rgba(24, 24, 27, 0.25)`,fontFamily:`var(--font-display)`,whiteSpace:`nowrap`},children:[e.length,` Credentials`]})]}),(0,R.jsx)(`p`,{style:{margin:`4px 0 0`,color:`#71717A`,fontSize:`0.84rem`},children:`Verified academic and technical qualifications`})]}),(0,R.jsx)(`button`,{onClick:()=>u(!1),"aria-label":`Close certifications drawer`,style:{background:`var(--color-bg-alt)`,border:`1px solid var(--color-border)`,borderRadius:`50%`,width:`38px`,height:`38px`,minWidth:`38px`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`var(--color-text-primary)`,cursor:`pointer`,transition:`all 0.2s ease`},children:(0,R.jsx)(w,{size:19})})]}),(0,R.jsx)(`div`,{className:`cert-drawer-body`,style:{overflowY:`auto`,flexGrow:1,display:`flex`,flexDirection:`column`,gap:`20px`},children:e.map((e,r)=>(0,R.jsxs)(`div`,{className:`card-flat`,style:{borderRadius:`18px`,background:`var(--color-surface, #FFFFFF)`,border:`1px solid var(--color-border)`,overflow:`hidden`,boxShadow:`0 4px 18px rgba(9, 9, 11, 0.04)`,display:`flex`,flexDirection:`column`,transition:`all 0.25s ease`},children:[(0,R.jsxs)(`div`,{onClick:()=>te(r),className:`cert-img-container cert-drawer-img-banner`,style:{position:`relative`,width:`100%`,height:`240px`,minHeight:`240px`,flexShrink:0,background:`var(--color-bg, #F4F4F5)`,borderBottom:`1px solid var(--color-border)`,cursor:`pointer`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`12px`},children:[(0,R.jsx)(`img`,{src:e.image,alt:`${e.title} Certificate`,loading:`eager`,style:{width:`100%`,height:`100%`,maxHeight:`100%`,objectFit:`contain`,borderRadius:`8px`,background:`#FFFFFF`,border:`1px solid rgba(228, 228, 231, 0.9)`,boxShadow:`0 4px 16px rgba(9, 9, 11, 0.08)`,transition:`transform 0.3s ease`}}),(0,R.jsxs)(`div`,{className:`cert-hover-overlay`,style:{position:`absolute`,inset:0,background:`rgba(9, 9, 11, 0.72)`,backdropFilter:`blur(4px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`8px`,opacity:0,transition:`opacity 0.2s ease`,color:`#FFFFFF`,fontWeight:700,fontSize:`0.88rem`,fontFamily:`var(--font-display)`},children:[(0,R.jsx)(ne,{size:20}),(0,R.jsx)(`span`,{children:`Preview Certificate`})]}),(0,R.jsxs)(`div`,{style:{position:`absolute`,top:`12px`,left:`12px`,background:`#FFFFFF`,border:`1px solid rgba(24, 24, 27, 0.25)`,color:`#18181B`,padding:`3px 9px`,borderRadius:`6px`,fontSize:`0.74rem`,fontWeight:800,fontFamily:`var(--font-display)`,boxShadow:`0 2px 8px rgba(9, 9, 11, 0.08)`,zIndex:2},children:[`#`,e.order]})]}),(0,R.jsxs)(`div`,{style:{padding:`clamp(16px, 3vw, 20px)`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`,marginBottom:`12px`,flexWrap:`wrap`},children:[(0,R.jsxs)(`span`,{style:{fontSize:`0.74rem`,fontWeight:700,color:`#18181B`,background:`rgba(24, 24, 27, 0.1)`,border:`1px solid rgba(24, 24, 27, 0.25)`,padding:`3px 9px`,borderRadius:`999px`,display:`inline-flex`,alignItems:`center`,gap:`5px`,fontFamily:`var(--font-display)`},children:[(0,R.jsx)(h,{size:12}),e.status]}),(0,R.jsxs)(`span`,{style:{fontSize:`0.78rem`,color:`#71717A`,fontWeight:600,display:`inline-flex`,alignItems:`center`,gap:`5px`},children:[(0,R.jsx)(T,{size:13}),e.completionDate]})]}),(0,R.jsx)(`h4`,{className:`cert-drawer-title-black`,style:{fontSize:`1.18rem`,fontWeight:800,color:`#000000`,lineHeight:`1.3`,marginBottom:`6px`,letterSpacing:`-0.01em`},children:e.title}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,color:`#18181B`,fontWeight:700,fontSize:`0.86rem`,marginBottom:`16px`,fontFamily:`var(--font-display)`},children:[(0,R.jsx)(o,{size:15}),(0,R.jsx)(`span`,{children:e.issuer})]}),(0,R.jsxs)(`div`,{className:`cert-drawer-actions`,children:[(0,R.jsxs)(`button`,{onClick:()=>te(r),className:`btn-primary`,style:{padding:`9px 14px`,fontSize:`0.85rem`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:`6px`},children:[(0,R.jsx)(ne,{size:15}),(0,R.jsx)(`span`,{children:`Preview`})]}),e.verifyUrl&&(0,R.jsxs)(`a`,{href:e.verifyUrl,target:`_blank`,rel:`noopener noreferrer`,className:`btn-outline`,style:{padding:`9px 14px`,fontSize:`0.85rem`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:`6px`},title:`Verify credential`,children:[(0,R.jsx)(m,{size:14}),(0,R.jsx)(`span`,{children:`Verify`})]}),(0,R.jsx)(`button`,{onClick:()=>{n(r),u(!1)},className:`cert-drawer-btn-feature`,style:{padding:`9px 12px`,borderRadius:`8px`,background:t===r?`rgba(24, 24, 27, 0.12)`:`#F4F4F5`,border:t===r?`1px solid #18181B`:`1px solid rgba(228, 228, 231, 0.9)`,color:t===r?`#18181B`:`#3F3F46`,fontSize:`0.82rem`,fontWeight:700,cursor:`pointer`,fontFamily:`var(--font-display)`,transition:`all 0.2s ease`},title:`Show this certificate in the main section`,children:t===r?`Featured`:`Show in section`})]})]})]},e.id))}),(0,R.jsxs)(`div`,{className:`cert-drawer-footer`,style:{background:`#FFFFFF`,borderTop:`1px solid rgba(228, 228, 231, 0.9)`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,flexShrink:0},children:[(0,R.jsxs)(`span`,{style:{fontSize:`0.82rem`,color:`#71717A`,fontWeight:500},children:[`Showing `,e.length,` of `,e.length,` credentials`]}),(0,R.jsx)(`button`,{onClick:()=>u(!1),style:{padding:`8px 20px`,borderRadius:`999px`,background:`#09090B`,color:`#FFFFFF`,border:`none`,fontWeight:700,fontSize:`0.85rem`,cursor:`pointer`,fontFamily:`var(--font-display)`,transition:`background 0.2s ease`},onMouseEnter:e=>e.currentTarget.style.background=`#18181B`,onMouseLeave:e=>e.currentTarget.style.background=`#09090B`,children:`Done`})]})]})}),document.body),se&&(0,L.createPortal)((0,R.jsxs)(`div`,{style:{position:`fixed`,inset:0,zIndex:9999999,background:`rgba(9, 9, 11, 0.94)`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,display:`flex`,flexDirection:`column`,justifyContent:`space-between`,padding:`clamp(10px, 2.5vw, 24px)`,animation:`fadeIn 0.25s ease forwards`},onClick:re,children:[(0,R.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,width:`100%`,maxWidth:`1200px`,margin:`0 auto`,zIndex:10,gap:`10px`},onClick:e=>e.stopPropagation(),children:(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,flexWrap:`wrap`},children:[se.verifyUrl&&(0,R.jsxs)(`a`,{href:se.verifyUrl,target:`_blank`,rel:`noopener noreferrer`,style:{display:`inline-flex`,alignItems:`center`,gap:`6px`,padding:`8px 16px`,borderRadius:`999px`,background:`linear-gradient(135deg, #18181B, #27272A)`,color:`#FFFFFF`,fontWeight:700,fontSize:`0.84rem`,textDecoration:`none`,transition:`all 0.2s ease`,fontFamily:`var(--font-display)`,boxShadow:`0 2px 10px rgba(24, 24, 27, 0.4)`},title:`Verify online credential`,children:[(0,R.jsx)(m,{size:15}),(0,R.jsx)(`span`,{children:`Verify Online`})]}),(0,R.jsx)(`button`,{onClick:()=>_(e=>Math.min(e+.3,2.5)),style:Ga,title:`Zoom In`,children:(0,R.jsx)(M,{size:18})}),(0,R.jsx)(`button`,{onClick:()=>_(e=>Math.max(e-.3,1)),style:Ga,title:`Zoom Out`,children:(0,R.jsx)(k,{size:18})})]})}),(0,R.jsxs)(`div`,{style:{position:`relative`,flex:1,display:`flex`,alignItems:`center`,justifyContent:`center`,margin:`12px 0`,overflow:`hidden`},onClick:e=>e.stopPropagation(),children:[(0,R.jsx)(`button`,{onClick:ae,className:`cert-modal-nav-btn cert-modal-nav-prev`,style:{...Ka,left:`max(8px, 2vw)`},"aria-label":`Previous Certificate`,children:(0,R.jsx)(d,{size:24})}),(0,R.jsx)(`div`,{style:{maxWidth:`1000px`,maxHeight:`75vh`,width:`100%`,display:`flex`,alignItems:`center`,justifyContent:`center`,overflow:`auto`,padding:`6px`},children:(0,R.jsx)(`img`,{src:se.image,alt:`${se.title} High Resolution Certificate`,style:{maxWidth:`100%`,maxHeight:`72vh`,objectFit:`contain`,borderRadius:`12px`,boxShadow:`0 20px 60px rgba(0, 0, 0, 0.8)`,border:`1px solid rgba(255, 255, 255, 0.15)`,transform:`scale(${g})`,transition:`transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)`,cursor:g>1?`grab`:`default`}})}),(0,R.jsx)(`button`,{onClick:ie,className:`cert-modal-nav-btn cert-modal-nav-next`,style:{...Ka,right:`max(8px, 2vw)`},"aria-label":`Next Certificate`,children:(0,R.jsx)(i,{size:24})})]}),(0,R.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`16px`,zIndex:10,flexWrap:`wrap`,marginTop:`4px`},onClick:e=>e.stopPropagation(),children:(0,R.jsxs)(`button`,{onClick:re,style:{display:`inline-flex`,alignItems:`center`,gap:`8px`,padding:`8px 22px`,borderRadius:`999px`,background:`rgba(255, 255, 255, 0.1)`,border:`1px solid rgba(255, 255, 255, 0.2)`,color:`#FFFFFF`,fontWeight:700,fontSize:`0.88rem`,cursor:`pointer`,transition:`all 0.2s ease`,fontFamily:`var(--font-display)`},onMouseEnter:e=>{e.currentTarget.style.background=`#18181B`,e.currentTarget.style.borderColor=`#18181B`},onMouseLeave:e=>{e.currentTarget.style.background=`rgba(255, 255, 255, 0.1)`,e.currentTarget.style.borderColor=`rgba(255, 255, 255, 0.2)`},children:[(0,R.jsx)(w,{size:18}),(0,R.jsx)(`span`,{children:`Close Preview`})]})})]}),document.body),(0,R.jsx)(`style`,{children:`
        /* Header responsiveness */
        .cert-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 18px;
          margin-bottom: 38px;
        }

        /* Showcase Card Desktop (>= 860px) */
        .single-cert-showcase {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          align-items: stretch;
        }
        .cert-showcase-img-box {
          border-right: 1px solid var(--color-border);
          border-bottom: none;
        }
        .cert-showcase-body {
          padding: clamp(24px, 3.5vw, 36px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 22px;
          background: var(--card-bg) !important;
        }
        [data-theme="dark"] .cert-showcase-body {
          background: #141417 !important;
        }
        .cert-main-title-black,
        .cert-drawer-title-black {
          color: #09090B !important;
        }
        [data-theme="dark"] .cert-main-title-black,
        [data-theme="dark"] .cert-drawer-title-black,
        [data-theme="dark"] .single-cert-showcase h3,
        [data-theme="dark"] .single-cert-showcase .cert-showcase-body h3,
        [data-theme="dark"] .cert-drawer-card h4 {
          color: #F4F4F5 !important;
        }
        .cert-showcase-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        /* Side Drawer Desktop default */
        .cert-drawer-panel {
          width: min(560px, 92vw);
        }
        .cert-drawer-header {
          padding: 22px 28px;
        }
        .cert-drawer-body {
          padding: 24px 28px;
        }
        .cert-drawer-footer {
          padding: 16px 28px;
        }
        .cert-drawer-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .cert-drawer-actions button,
        .cert-drawer-actions a {
          flex: 1 1 auto;
        }

        /* Tablet & Mobile Breakpoint (<= 860px) */
        @media (max-width: 860px) {
          .single-cert-showcase {
            grid-template-columns: 1fr !important;
          }
          .cert-showcase-img-box {
            min-height: 220px !important;
            height: 260px !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(228, 228, 231, 0.85) !important;
            padding: 12px !important;
          }
          .cert-showcase-body {
            padding: 22px 18px !important;
          }
          .cert-showcase-actions {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            width: 100% !important;
          }
          .cert-showcase-actions button,
          .cert-showcase-actions a {
            width: 100% !important;
            justify-content: center !important;
          }
        }

        /* Mobile Phone Breakpoint (<= 640px) */
        @media (max-width: 640px) {
          .cert-section-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 14px !important;
            margin-bottom: 26px !important;
          }
          .view-all-cert-header-btn {
            width: 100% !important;
            justify-content: center !important;
            padding: 10px 18px !important;
            font-size: 0.88rem !important;
          }
          .cert-drawer-panel {
            width: 100vw !important;
          }
          .cert-drawer-header {
            padding: 16px 18px !important;
          }
          .cert-drawer-img-banner {
            height: 200px !important;
            min-height: 200px !important;
            padding: 8px !important;
          }
          .cert-drawer-body {
            padding: 14px 12px !important;
            gap: 14px !important;
          }
          .cert-drawer-footer {
            padding: 12px 16px !important;
          }
          .cert-drawer-actions {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
          }
          .cert-drawer-btn-feature {
            grid-column: 1 / -1 !important;
            width: 100% !important;
            text-align: center !important;
          }
          .cert-modal-nav-btn {
            width: 38px !important;
            height: 38px !important;
          }
          .cert-modal-nav-prev {
            left: 6px !important;
          }
          .cert-modal-nav-next {
            right: 6px !important;
          }
        }

        .cert-img-container:hover .cert-hover-overlay {
          opacity: 1 !important;
        }
        .cert-img-container:hover img {
          transform: scale(1.03);
        }
        @keyframes certCardFadeIn {
          from { opacity: 0.88; transform: scale(0.995); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes certSlideNext {
          from { opacity: 0.2; transform: translateX(24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes certSlidePrev {
          from { opacity: 0.2; transform: translateX(-24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .cert-showcase-outer-container {
          position: relative;
        }
        .cert-side-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid rgba(228, 228, 231, 0.95);
          color: #1E293B;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cert-side-prev {
          left: -22px;
        }
        .cert-side-next {
          right: -22px;
        }
        .cert-side-nav-btn:hover {
          background: #18181B;
          color: #FFFFFF;
          border-color: #18181B;
          transform: translateY(-50%) scale(1.08);
          box-shadow: 0 6px 20px rgba(24, 24, 27, 0.35);
        }
        [data-theme="dark"] .cert-side-nav-btn {
          background: #141417;
          border-color: #27272A;
          color: #F4F4F5;
        }
        [data-theme="dark"] .cert-side-nav-btn:hover {
          background: #18181B;
          border-color: #18181B;
          color: #FFFFFF;
        }
        .cert-bottom-nav-arrow {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--color-accent-subtle);
          border: 1px solid var(--color-border);
          color: var(--color-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .cert-bottom-nav-arrow:hover {
          background: var(--color-accent);
          color: #FFFFFF;
        }
        @media (max-width: 1024px) {
          .cert-side-nav-btn {
            display: none;
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInBackdrop {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInDrawer {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `})]})}var Ga={background:`rgba(255, 255, 255, 0.1)`,border:`1px solid rgba(255, 255, 255, 0.2)`,color:`#ffffff`,width:`38px`,height:`38px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,transition:`all 0.2s ease`},Ka={position:`absolute`,top:`50%`,transform:`translateY(-50%)`,background:`rgba(9, 9, 11, 0.88)`,border:`1px solid rgba(255, 255, 255, 0.2)`,color:`#ffffff`,width:`46px`,height:`46px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,zIndex:20,backdropFilter:`blur(8px)`,boxShadow:`0 8px 24px rgba(0,0,0,0.5)`,transition:`all 0.2s ease`};function qa({skills:e,reverse:t=!1,speed:n=.85}){let r=(0,I.useRef)(null),i=(0,I.useRef)(!1),a=(0,I.useRef)(0),o=(0,I.useRef)(0),s=(0,I.useRef)(!1),c=(0,I.useRef)(null),l=(0,I.useRef)(null),u=(0,I.useMemo)(()=>[...e,...e,...e,...e,...e,...e],[e]);(0,I.useEffect)(()=>{let e=r.current;if(!e)return;let a=e.scrollWidth/2;t&&e.scrollLeft===0&&(e.scrollLeft=a);let o=()=>{!s.current&&!i.current&&e&&(t?(e.scrollLeft-=n,e.scrollLeft<=5&&(e.scrollLeft+=a)):(e.scrollLeft+=n,e.scrollLeft>=a&&(e.scrollLeft-=a))),l.current=requestAnimationFrame(o)};return l.current=requestAnimationFrame(o),()=>{l.current&&cancelAnimationFrame(l.current),c.current&&clearTimeout(c.current)}},[t,n]);let d=()=>{s.current=!0,c.current&&clearTimeout(c.current)},f=(e=1400)=>{c.current&&clearTimeout(c.current),c.current=setTimeout(()=>{s.current=!1},e)},p=()=>{d()},m=()=>{f(1400)},h=e=>{i.current=!0,d(),a.current=e.pageX-r.current.offsetLeft,o.current=r.current.scrollLeft,r.current&&(r.current.style.cursor=`grabbing`)},g=e=>{if(!i.current||!r.current)return;e.preventDefault();let t=(e.pageX-r.current.offsetLeft-a.current)*1.5,n=r.current;n.scrollLeft=o.current-t;let s=n.scrollWidth/2;n.scrollLeft>=s&&(n.scrollLeft-=s),n.scrollLeft<=0&&(n.scrollLeft+=s)},_=()=>{i.current&&(i.current=!1,r.current&&(r.current.style.cursor=`grab`),f(1400))};return(0,R.jsx)(`div`,{ref:r,className:`skills-interactive-scroll-row`,onTouchStart:p,onTouchEnd:m,onMouseDown:h,onMouseMove:g,onMouseUp:_,onMouseLeave:_,onMouseEnter:d,children:(0,R.jsx)(`div`,{className:`skills-track-interactive`,children:u.map((e,t)=>(0,R.jsxs)(`div`,{className:`skill-logo-card`,children:[(0,R.jsx)(`div`,{className:`skill-logo-icon`,children:e.icon}),(0,R.jsx)(`span`,{className:`skill-logo-name`,children:e.name})]},`${e.name}-${t}`))})})}function Ja(){return(0,R.jsxs)(`section`,{id:`skills`,className:`section section-white`,style:{position:`relative`,overflow:`hidden`,padding:`90px 0`},children:[(0,R.jsx)(`div`,{className:`container`,style:{marginBottom:`44px`},children:(0,R.jsx)(`div`,{style:{maxWidth:`850px`},children:(0,R.jsx)(`h2`,{style:{fontSize:`clamp(2.1rem, 4vw, 3.2rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.03em`,lineHeight:1.15,margin:0},children:`Functional & Technical Competencies`})})}),(0,R.jsxs)(`div`,{className:`skills-marquee-wrapper-light`,children:[(0,R.jsx)(qa,{skills:[{name:`Google Cloud`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`path`,{d:`M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z`,fill:`#4285F4`}),(0,R.jsx)(`path`,{d:`M19 14.5c0 2.48-2.02 4.5-4.5 4.5H6c-2.76 0-5-2.24-5-5 0-2.52 1.86-4.59 4.3-4.94.7-2.64 3.09-4.56 5.95-4.56 3.1 0 5.68 2.22 6.27 5.18 2.06.34 3.48 2.16 3.48 4.32z`,fill:`#EA4335`,opacity:`0.15`}),(0,R.jsx)(`path`,{d:`M12 5.5c2.4 0 4.4 1.6 5 3.8l.3 1.2 1.2.1c1.5.1 2.5 1.3 2.5 2.8 0 1.6-1.3 2.9-2.9 2.9H6.2c-1.8 0-3.2-1.4-3.2-3.2 0-1.7 1.3-3.1 3-3.2l1.3-.1.5-1.2C8.6 6.8 10.2 5.5 12 5.5m0-1.5C9.1 4 6.6 5.6 5.4 8 2.3 8.4 0 10.9 0 14c0 3.3 2.7 6 6 6h13c2.8 0 5-2.2 5-5 0-2.6-2-4.8-4.6-5-1-3.5-4-6-7.4-6z`,fill:`#FBBC05`}),(0,R.jsx)(`circle`,{cx:`12`,cy:`11.5`,r:`3`,fill:`#34A853`})]})},{name:`PostgreSQL`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`path`,{d:`M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z`,fill:`#336791`}),(0,R.jsx)(`path`,{d:`M16.5 8.5c-.5-1.5-2-2.5-4.5-2.5-3 0-5 2-5 5 0 2.5 1.5 4.5 4 4.5 1.5 0 3-.5 4-1.5v-2h-3v-1.5h4.5v4c-1.5 1.5-3.5 2-5.5 2-3.5 0-6-2.5-6-6s2.5-6.5 6.5-6.5c3 0 5 1.5 5.5 3.5h-1.5z`,fill:`#ffffff`})]})},{name:`MongoDB`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`path`,{d:`M12 1.5s-4.5 4.5-4.5 10.5c0 4.2 3.1 7.8 4.2 9.2.1.1.2.2.3.3.1-.1.2-.2.3-.3 1.1-1.4 4.2-5 4.2-9.2C16.5 6 12 1.5 12 1.5z`,fill:`#47A248`}),(0,R.jsx)(`path`,{d:`M12 21.5v-20s4.5 4.5 4.5 10.5c0 4.2-3.1 7.8-4.2 9.2-.1.1-.2.2-.3.3z`,fill:`#499D4A`}),(0,R.jsx)(`path`,{d:`M12 21.8c-.3 0-.5-.2-.5-.5v-4.5c0-.3.2-.5.5-.5s.5.2.5.5v4.5c0 .3-.2.5-.5.5z`,fill:`#FFFFFF`,opacity:`0.6`})]})},{name:`Node.js`,icon:(0,R.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`#339933`,children:(0,R.jsx)(`path`,{d:`M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2zm0 2.3L4.8 8.4v7.2L12 19.8l7.2-4.2V8.4L12 4.3z`})})},{name:`Tailwind CSS`,icon:(0,R.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`#06B6D4`,children:(0,R.jsx)(`path`,{d:`M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z`})})},{name:`React.js`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`3.5`,ry:`9`,stroke:`#61DAFB`,strokeWidth:`1.5`,transform:`rotate(30 12 12)`}),(0,R.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`3.5`,ry:`9`,stroke:`#61DAFB`,strokeWidth:`1.5`,transform:`rotate(90 12 12)`}),(0,R.jsx)(`ellipse`,{cx:`12`,cy:`12`,rx:`3.5`,ry:`9`,stroke:`#61DAFB`,strokeWidth:`1.5`,transform:`rotate(150 12 12)`}),(0,R.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2`,fill:`#61DAFB`})]})},{name:`Next.js`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`circle`,{cx:`12`,cy:`12`,r:`11`,fill:`#000000`}),(0,R.jsx)(`path`,{d:`M15.5 17.5L8.2 8.2V16.5H6.5V6.5H8.2L15.5 15.8V6.5H17.2V17.5H15.5Z`,fill:`#FFFFFF`})]})},{name:`TypeScript`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,children:[(0,R.jsx)(`rect`,{width:`24`,height:`24`,rx:`4`,fill:`#3178C6`}),(0,R.jsx)(`path`,{d:`M12.5 13.5c.3 1.4 1.4 2.2 2.8 2.2 1.3 0 2.2-.6 2.2-1.6 0-1.1-.9-1.5-2.2-2l-.7-.3c-1.8-.7-3-1.6-3-3.4 0-2 1.6-3.4 3.9-3.4 2.1 0 3.6 1.1 4 2.9l-1.9.8c-.2-1-.9-1.6-2.1-1.6-1.1 0-1.8.6-1.8 1.4 0 .9.7 1.3 1.8 1.7l.7.3c2.1.8 3.4 1.8 3.4 3.7 0 2.2-1.7 3.6-4.3 3.6-2.6 0-4.3-1.4-4.7-3.4l1.9-.9zM4 7h6.5v2H8.3v8.5H6V9H4V7z`,fill:`#ffffff`})]})},{name:`JavaScript`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,children:[(0,R.jsx)(`rect`,{width:`24`,height:`24`,rx:`4`,fill:`#F7DF1E`}),(0,R.jsx)(`path`,{d:`M6 17.5l2-1.2c.4.8.8 1.4 1.6 1.4.8 0 1.3-.3 1.3-1.4V9h2.3v7.3c0 2.3-1.4 3.4-3.4 3.4-1.8 0-3-1-3.8-2.2zm7.6-.4l2-1.2c.5.9 1.2 1.6 2.3 1.6 1 0 1.6-.5 1.6-1.2 0-.8-.7-1.1-1.8-1.6l-.7-.3c-2-.9-3.3-2-3.3-4.2 0-2.1 1.6-3.7 4.1-3.7 1.8 0 3.1.7 3.9 2.2l-1.9 1.2c-.4-.8-1-1.2-1.9-1.2-.9 0-1.5.5-1.5 1.1 0 .7.5 1 1.5 1.4l.7.3c2.4 1 3.7 2.1 3.7 4.4 0 2.5-1.9 3.9-4.5 3.9-2.5 0-4.1-1.2-4.8-2.7z`,fill:`#000000`})]})}],reverse:!1,speed:.9}),(0,R.jsx)(`div`,{style:{marginTop:`14px`},children:(0,R.jsx)(qa,{skills:[{name:`Jira`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,children:[(0,R.jsx)(`path`,{d:`M11.53 2c0 2.4-1.97 4.35-4.4 4.35H2.8A2.8 2.8 0 0 1 0 3.55C0 1.59 1.59 0 3.55 0h4.43c2.4 0 4.35 1.95 4.35 4.35v-2.35z`,fill:`#0052CC`,transform:`translate(6, 4)`}),(0,R.jsx)(`path`,{d:`M8.73 6.35c0-2.4 1.95-4.35 4.35-4.35H17.5A2.8 2.8 0 0 1 20.3 4.8c0 1.96-1.59 3.55-3.55 3.55h-4.42c-2.4 0-4.35-1.95-4.35-4.35v2.35z`,fill:`#2684FF`,transform:`translate(3, 8)`}),(0,R.jsx)(`path`,{d:`M5.93 10.7c0-2.4 1.95-4.35 4.35-4.35H14.7a2.8 2.8 0 0 1 2.8 2.8c0 1.96-1.59 3.55-3.55 3.55H9.53c-2.4 0-4.35-1.95-4.35-4.35v2.35z`,fill:`#0052CC`,transform:`translate(0, 12)`})]})},{name:`Power BI`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`rect`,{x:`2`,y:`12`,width:`4`,height:`10`,rx:`1.5`,fill:`#F2C811`}),(0,R.jsx)(`rect`,{x:`8`,y:`7`,width:`4`,height:`15`,rx:`1.5`,fill:`#E8B007`}),(0,R.jsx)(`rect`,{x:`14`,y:`3`,width:`4`,height:`19`,rx:`1.5`,fill:`#D69700`}),(0,R.jsx)(`rect`,{x:`20`,y:`9`,width:`3`,height:`13`,rx:`1.5`,fill:`#BA7F00`})]})},{name:`Figma`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 38 57`,width:`32`,height:`36`,fill:`none`,children:[(0,R.jsx)(`path`,{d:`M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z`,fill:`#1ABCFE`}),(0,R.jsx)(`path`,{d:`M0 47.5a9.5 9.5 0 0 1 9.5-9.5H19v9.5a9.5 9.5 0 1 1-19 0z`,fill:`#0ACF83`}),(0,R.jsx)(`path`,{d:`M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z`,fill:`#FF7262`}),(0,R.jsx)(`path`,{d:`M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z`,fill:`#F24E1E`}),(0,R.jsx)(`path`,{d:`M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z`,fill:`#A259FF`})]})},{name:`Draw.io`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`7`,rx:`1.5`,fill:`#F08705`}),(0,R.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`7`,rx:`1.5`,fill:`#DF6800`}),(0,R.jsx)(`rect`,{x:`8.5`,y:`14`,width:`7`,height:`7`,rx:`1.5`,fill:`#EB7200`}),(0,R.jsx)(`path`,{d:`M6.5 10v2.5a2 2 0 0 0 2 2H12m5.5-4.5v2.5a2 2 0 0 1-2 2H12`,stroke:`#DF6800`,strokeWidth:`2`,strokeLinecap:`round`})]})},{name:`MS Excel`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,children:[(0,R.jsx)(`path`,{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z`,fill:`#107C41`}),(0,R.jsx)(`path`,{d:`M14 2v6h6`,fill:`#185C37`,opacity:`0.6`}),(0,R.jsx)(`path`,{d:`M7 11.5l3.5 5.5m0-5.5L7 17`,stroke:`#ffffff`,strokeWidth:`2`,strokeLinecap:`round`})]})},{name:`GitHub`,icon:(0,R.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`currentColor`,style:{color:`var(--color-text-primary)`},children:(0,R.jsx)(`path`,{d:`M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z`})})},{name:`BPMN 2.0`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`circle`,{cx:`5`,cy:`12`,r:`3.5`,stroke:`#18181B`,strokeWidth:`2`,fill:`rgba(24, 24, 27, 0.15)`}),(0,R.jsx)(`rect`,{x:`15`,y:`8.5`,width:`7`,height:`7`,rx:`1.5`,stroke:`#18181B`,strokeWidth:`2`,fill:`rgba(24, 24, 27, 0.15)`}),(0,R.jsx)(`path`,{d:`M8.5 12h6.5m-2.5-3l3 3-3 3`,stroke:`#18181B`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})]})},{name:`Agile & Scrum`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`circle`,{cx:`12`,cy:`12`,r:`8.5`,stroke:`#10B981`,strokeWidth:`2`,strokeDasharray:`4 2`}),(0,R.jsx)(`path`,{d:`M12 7v5l3.5 3.5`,stroke:`#10B981`,strokeWidth:`2`,strokeLinecap:`round`}),(0,R.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2`,fill:`#10B981`})]})},{name:`UML Modeling`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`rect`,{x:`3`,y:`3`,width:`7`,height:`5`,rx:`1`,fill:`#8B5CF6`}),(0,R.jsx)(`rect`,{x:`14`,y:`3`,width:`7`,height:`5`,rx:`1`,fill:`#8B5CF6`}),(0,R.jsx)(`rect`,{x:`8.5`,y:`15`,width:`7`,height:`6`,rx:`1`,fill:`#6D28D9`}),(0,R.jsx)(`path`,{d:`M6.5 8v3.5h11V8M12 11.5V15`,stroke:`#8B5CF6`,strokeWidth:`1.8`})]})},{name:`SRS & BRD`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`path`,{d:`M6 3h8.5L19 7.5V20a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4.5A1.5 1.5 0 0 1 6 3z`,fill:`#0EA5E9`,fillOpacity:`0.15`,stroke:`#0EA5E9`,strokeWidth:`1.8`}),(0,R.jsx)(`path`,{d:`M8 12l2.5 2.5 5.5-5.5`,stroke:`#0EA5E9`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`})]})},{name:`Core Banking`,icon:(0,R.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:(0,R.jsx)(`path`,{d:`M3 9.5L12 4l9 5.5v1.5H3V9.5zM5 11v7M9.5 11v7M14.5 11v7M19 11v7M2 18h20v2.5H2V18z`,stroke:`#D97706`,strokeWidth:`1.8`,fill:`rgba(217, 119, 6, 0.15)`,strokeLinejoin:`round`})})},{name:`Digital Banking`,icon:(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`34`,height:`34`,fill:`none`,children:[(0,R.jsx)(`rect`,{x:`2`,y:`5`,width:`20`,height:`14`,rx:`3`,stroke:`#059669`,strokeWidth:`1.8`,fill:`rgba(5, 150, 105, 0.1)`}),(0,R.jsx)(`path`,{d:`M2 9.5h20M6 15h4`,stroke:`#059669`,strokeWidth:`1.8`,strokeLinecap:`round`})]})}],reverse:!0,speed:.9})})]}),(0,R.jsx)(`style`,{children:`
        .skills-marquee-wrapper-light {
          display: flex;
          flex-direction: column;
          gap: 4px;
          width: 100%;
          position: relative;
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
        }

        .skills-interactive-scroll-row {
          width: 100%;
          overflow-x: auto;
          overflow-y: hidden;
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
          cursor: grab;
          user-select: none;
          display: flex;
          padding: 8px 0;
        }

        .skills-interactive-scroll-row::-webkit-scrollbar {
          display: none;
        }

        .skills-track-interactive {
          display: flex;
          gap: 18px;
          width: max-content;
          will-change: transform;
        }

        /* Minimalist Rounded Square Card matching Reference Image 2 */
        .skill-logo-card {
          width: 116px;
          height: 116px;
          flex-shrink: 0;
          background: #FFFFFF;
          border: 1px solid rgba(0, 0, 0, 0.07);
          border-radius: 20px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
          display: flex;
          flex-direction: column;
          align-items: center;
          justifyContent: center;
          gap: 10px;
          padding: 14px 8px;
          text-align: center;
          transition: all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: pointer;
          user-select: none;
        }

        .skill-logo-card:hover {
          transform: translateY(-6px) scale(1.05);
          box-shadow: 0 14px 28px rgba(24, 24, 27, 0.16);
          border-color: #18181B;
        }

        [data-theme="dark"] .skill-logo-card {
          background: #141417;
          border-color: #27272A;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
        }

        [data-theme="dark"] .skill-logo-card:hover {
          border-color: #18181B;
          box-shadow: 0 14px 28px rgba(24, 24, 27, 0.2);
        }

        [data-theme="dark"] .skill-logo-name {
          color: #A1A1AA;
        }

        .skill-logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 38px;
          width: 38px;
          transition: transform 0.25s ease;
        }

        .skill-logo-card:hover .skill-logo-icon {
          transform: scale(1.12);
        }

        .skill-logo-name {
          font-family: var(--font-display);
          font-size: 0.76rem;
          font-weight: 600;
          color: #374151;
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 102px;
        }

        @keyframes marqueeLeftLight {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        @keyframes marqueeRightLight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }

        @media (max-width: 768px) {
          .skill-logo-card {
            width: 98px;
            height: 98px;
            border-radius: 16px;
            gap: 8px;
            padding: 10px 6px;
          }
          .skill-logo-icon {
            height: 32px;
            width: 32px;
          }
          .skill-logo-icon svg {
            width: 28px;
            height: 28px;
          }
          .skill-logo-name {
            font-size: 0.72rem;
            max-width: 86px;
          }
        }
      `})]})}function Ya({demoType:e,onClose:t}){return(0,I.useEffect)(()=>{if(!e)return;document.body.style.overflow=`hidden`;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>{document.body.style.overflow=`unset`,window.removeEventListener(`keydown`,n)}},[e,t]),e?(0,L.createPortal)((0,R.jsx)(`div`,{style:{position:`fixed`,top:0,left:0,right:0,bottom:0,background:`rgba(5, 5, 10, 0.85)`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,zIndex:9999999,padding:`20px`,animation:`fadeIn 0.3s ease-out`},onClick:t,children:(0,R.jsxs)(`div`,{className:`glass-panel`,style:{width:`100%`,maxWidth:`750px`,maxHeight:`90vh`,background:`rgba(15, 15, 25, 0.75)`,border:`1px solid rgba(255, 255, 255, 0.08)`,borderRadius:`24px`,boxShadow:`0 25px 50px -12px rgba(24, 24, 27, 0.15)`,display:`flex`,flexDirection:`column`,overflow:`hidden`,animation:`slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)`},onClick:e=>e.stopPropagation(),children:[(0,R.jsxs)(`div`,{style:{padding:`20px 24px`,borderBottom:`1px solid rgba(255, 255, 255, 0.08)`,display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,R.jsx)(`div`,{style:{background:`rgba(24, 24, 27, 0.1)`,padding:`10px`,borderRadius:`12px`,color:`var(--accent-cyan)`},children:(0,R.jsx)(l,{size:20})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{style:{fontSize:`1.25rem`,fontWeight:800,color:`#fff`},children:e===`fixed-deposit`?`Fixed Deposit Calculator`:`Loan & Savings Logic Simulator`}),(0,R.jsx)(`p`,{style:{fontSize:`0.78rem`,color:`var(--text-muted)`,marginTop:`2px`},children:e===`fixed-deposit`?`Core logic simulator simulating SLIATE Java FD calculations`:`OOP financial algorithms simulating Loan EMI & savings targets`})]})]}),(0,R.jsx)(`button`,{onClick:t,style:{background:`rgba(255,255,255,0.03)`,border:`1px solid rgba(255,255,255,0.08)`,color:`var(--text-secondary)`,cursor:`pointer`,padding:`8px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,transition:`var(--transition-smooth)`},onMouseEnter:e=>{e.currentTarget.style.background=`rgba(239, 68, 68, 0.15)`,e.currentTarget.style.color=`#ef4444`,e.currentTarget.style.borderColor=`rgba(239, 68, 68, 0.2)`},onMouseLeave:e=>{e.currentTarget.style.background=`rgba(255,255,255,0.03)`,e.currentTarget.style.color=`var(--text-secondary)`,e.currentTarget.style.borderColor=`rgba(255, 255, 255, 0.08)`},"aria-label":`Close modal`,children:(0,R.jsx)(w,{size:18})})]}),(0,R.jsx)(`div`,{style:{flex:1,overflowY:`auto`,padding:`24px`},children:e===`fixed-deposit`?(0,R.jsx)(Xa,{}):(0,R.jsx)(Za,{})})]})})):null}function Xa(){let[e,t]=(0,I.useState)(25e4),[n,r]=(0,I.useState)(10.5),[i,a]=(0,I.useState)(12),[o,s]=(0,I.useState)(`monthly`),[c,l]=(0,I.useState)(5),u=(0,I.useMemo)(()=>{let t=parseFloat(e)||0,r=(parseFloat(n)||0)/100,a=(parseFloat(i)||0)/12,s=(parseFloat(c)||0)/100,l=0,u=0;if(o===`maturity`)u=t*r*a,l=t+u;else{let e=12;o===`quarterly`?e=4:o===`semi-annually`?e=2:o===`annually`&&(e=1),l=t*(1+r/e)**+(e*a),u=l-t}let d=u*s,f=u-d,p=t+f;return{grossMaturity:l.toFixed(2),totalInterest:u.toFixed(2),taxWithheld:d.toFixed(2),netInterest:f.toFixed(2),netMaturity:p.toFixed(2),principalPercentage:(t/p*100).toFixed(1),interestPercentage:(f/p*100).toFixed(1),taxPercentage:(d/p*100).toFixed(1)}},[e,n,i,o,c]);return(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,R.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`20px`},className:`calc-inputs-grid`,children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:[`Principal Amount: `,(0,R.jsxs)(`span`,{style:{color:`var(--accent-cyan)`,fontWeight:700},children:[`LKR `,Number(e).toLocaleString()]})]}),(0,R.jsx)(`input`,{type:`range`,min:`10000`,max:`5000000`,step:`10000`,value:e,onChange:e=>t(Number(e.target.value)),style:{accentColor:`var(--accent-cyan)`,cursor:`pointer`,height:`6px`,borderRadius:`4px`,background:`rgba(255,255,255,0.08)`}}),(0,R.jsx)(`div`,{style:{display:`flex`,gap:`6px`,marginTop:`4px`},children:[5e4,1e5,5e5,1e6].map(e=>(0,R.jsx)(`button`,{onClick:()=>t(e),style:{fontSize:`0.7rem`,background:`rgba(255,255,255,0.03)`,border:`1px solid rgba(255,255,255,0.06)`,color:`var(--text-muted)`,borderRadius:`6px`,padding:`3px 8px`,cursor:`pointer`,transition:`var(--transition-smooth)`},onMouseEnter:e=>{e.currentTarget.style.borderColor=`var(--accent-cyan)`,e.currentTarget.style.color=`var(--text-primary)`},onMouseLeave:e=>{e.currentTarget.style.borderColor=`rgba(255,255,255,0.06)`,e.currentTarget.style.color=`var(--text-muted)`},children:e>=1e6?`${e/1e6}M`:`${e/1e3}K`},e))})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:[`Interest Rate (% p.a.): `,(0,R.jsxs)(`span`,{style:{color:`var(--accent-cyan)`,fontWeight:700},children:[n,`%`]})]}),(0,R.jsx)(`input`,{type:`range`,min:`1`,max:`25`,step:`0.1`,value:n,onChange:e=>r(Number(e.target.value)),style:{accentColor:`var(--accent-cyan)`,cursor:`pointer`,height:`6px`,borderRadius:`4px`,background:`rgba(255,255,255,0.08)`}})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:[`Withholding Tax: `,(0,R.jsxs)(`span`,{style:{color:`var(--accent-cyan)`,fontWeight:700},children:[c,`%`]})]}),(0,R.jsx)(`input`,{type:`range`,min:`0`,max:`20`,step:`0.5`,value:c,onChange:e=>l(Number(e.target.value)),style:{accentColor:`var(--accent-cyan)`,cursor:`pointer`,height:`6px`,borderRadius:`4px`,background:`rgba(255,255,255,0.08)`}})]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,R.jsx)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:`Investment Tenure (Months)`}),(0,R.jsxs)(`select`,{value:i,onChange:e=>a(Number(e.target.value)),style:{background:`rgba(255,255,255,0.04)`,border:`1px solid rgba(255,255,255,0.08)`,borderRadius:`8px`,padding:`10px 12px`,color:`var(--text-primary)`,outline:`none`,cursor:`pointer`,fontSize:`0.9rem`},children:[(0,R.jsx)(`option`,{value:`1`,children:`1 Month`}),(0,R.jsx)(`option`,{value:`3`,children:`3 Months`}),(0,R.jsx)(`option`,{value:`6`,children:`6 Months`}),(0,R.jsx)(`option`,{value:`12`,children:`12 Months (1 Year)`}),(0,R.jsx)(`option`,{value:`24`,children:`24 Months (2 Years)`}),(0,R.jsx)(`option`,{value:`36`,children:`36 Months (3 Years)`}),(0,R.jsx)(`option`,{value:`60`,children:`60 Months (5 Years)`}),(0,R.jsx)(`option`,{value:`120`,children:`120 Months (10 Years)`})]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,R.jsx)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:`Compounding Frequency`}),(0,R.jsxs)(`select`,{value:o,onChange:e=>s(e.target.value),style:{background:`rgba(255,255,255,0.04)`,border:`1px solid rgba(255,255,255,0.08)`,borderRadius:`8px`,padding:`10px 12px`,color:`var(--text-primary)`,outline:`none`,cursor:`pointer`,fontSize:`0.9rem`},children:[(0,R.jsx)(`option`,{value:`monthly`,children:`Compounded Monthly`}),(0,R.jsx)(`option`,{value:`quarterly`,children:`Compounded Quarterly`}),(0,R.jsx)(`option`,{value:`semi-annually`,children:`Compounded Semi-Annually`}),(0,R.jsx)(`option`,{value:`annually`,children:`Compounded Annually`}),(0,R.jsx)(`option`,{value:`maturity`,children:`Simple Interest (At Maturity)`})]})]}),(0,R.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.02)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,padding:`14px`,fontSize:`0.78rem`,color:`var(--text-muted)`,display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,alignItems:`center`,color:`var(--accent-cyan)`,fontWeight:600},children:[(0,R.jsx)(D,{size:14}),(0,R.jsx)(`span`,{children:`Simulator Formula:`})]}),o===`maturity`?(0,R.jsx)(`code`,{children:`Interest = P × (r/100) × (Months/12)`}):(0,R.jsx)(`code`,{children:`Maturity = P × (1 + r/n)^(n × (Months/12))`}),(0,R.jsxs)(`p`,{style:{marginTop:`2px`,lineHeight:1.3},children:[`Calculates withholding tax of `,c,`% off the gross interest before generating net values.`]})]})]})]}),(0,R.jsx)(`div`,{style:{height:`1px`,background:`rgba(255,255,255,0.08)`,margin:`4px 0`}}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,R.jsx)(`h4`,{style:{fontSize:`0.95rem`,fontWeight:700,color:`var(--text-primary)`},children:`Calculation Summary`}),(0,R.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 1fr)`,gap:`14px`},className:`calc-cards-grid`,children:[(0,R.jsxs)(`div`,{style:{background:`rgba(24, 24, 27, 0.03)`,border:`1px solid rgba(24, 24, 27, 0.15)`,borderRadius:`12px`,padding:`16px`,textAlign:`center`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,fontWeight:700},children:`NET INTEREST`}),(0,R.jsxs)(`div`,{style:{fontSize:`1.25rem`,fontWeight:800,color:`var(--accent-cyan)`,marginTop:`4px`},children:[`Rs. `,Number(u.netInterest).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})]})]}),(0,R.jsxs)(`div`,{style:{background:`rgba(155, 81, 224, 0.03)`,border:`1px solid rgba(155, 81, 224, 0.15)`,borderRadius:`12px`,padding:`16px`,textAlign:`center`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,fontWeight:700},children:`TAX DEDUCTION`}),(0,R.jsxs)(`div`,{style:{fontSize:`1.25rem`,fontWeight:800,color:`var(--accent-purple)`,marginTop:`4px`},children:[`Rs. `,Number(u.taxWithheld).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})]})]}),(0,R.jsxs)(`div`,{style:{background:`rgba(255, 255, 255, 0.02)`,border:`1px solid rgba(255, 255, 255, 0.08)`,borderRadius:`12px`,padding:`16px`,textAlign:`center`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,fontWeight:700},children:`NET MATURITY VALUE`}),(0,R.jsxs)(`div`,{style:{fontSize:`1.25rem`,fontWeight:800,color:`#fff`,marginTop:`4px`},children:[`Rs. `,Number(u.netMaturity).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})]})]})]}),(0,R.jsxs)(`div`,{style:{marginTop:`8px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,justifycontent:`space-between`,fontSize:`0.75rem`,color:`var(--text-muted)`,marginBottom:`8px`},children:[(0,R.jsx)(`span`,{children:`Maturity Investment Distribution`}),(0,R.jsxs)(`span`,{children:[`Gross Maturity: Rs. `,Number(u.grossMaturity).toLocaleString(void 0,{maximumFractionDigits:2})]})]}),(0,R.jsxs)(`div`,{style:{height:`16px`,background:`rgba(255,255,255,0.06)`,borderRadius:`999px`,overflow:`hidden`,display:`flex`,width:`100%`},children:[(0,R.jsx)(`div`,{style:{width:`${u.principalPercentage}%`,background:`#3F3F46`,height:`100%`,transition:`width 0.4s ease-out`},title:`Principal: ${u.principalPercentage}%`}),(0,R.jsx)(`div`,{style:{width:`${u.interestPercentage}%`,background:`var(--accent-cyan)`,height:`100%`,transition:`width 0.4s ease-out`},title:`Net Interest: ${u.interestPercentage}%`}),(0,R.jsx)(`div`,{style:{width:`${u.taxPercentage}%`,background:`#ef4444`,height:`100%`,transition:`width 0.4s ease-out`},title:`Withholding Tax: ${u.taxPercentage}%`})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,justifyContent:`center`,gap:`20px`,marginTop:`12px`,flexWrap:`wrap`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`0.75rem`},children:[(0,R.jsx)(`span`,{style:{width:`10px`,height:`10px`,background:`#3F3F46`,borderRadius:`50%`}}),(0,R.jsxs)(`span`,{style:{color:`var(--text-secondary)`},children:[`Principal (`,u.principalPercentage,`%)`]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`0.75rem`},children:[(0,R.jsx)(`span`,{style:{width:`10px`,height:`10px`,background:`var(--accent-cyan)`,borderRadius:`50%`}}),(0,R.jsxs)(`span`,{style:{color:`var(--text-secondary)`},children:[`Net Interest (`,u.interestPercentage,`%)`]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`0.75rem`},children:[(0,R.jsx)(`span`,{style:{width:`10px`,height:`10px`,background:`#ef4444`,borderRadius:`50%`}}),(0,R.jsxs)(`span`,{style:{color:`var(--text-secondary)`},children:[`Tax Deducted (`,u.taxPercentage,`%)`]})]})]})]})]})]})}function Za(){let[e,t]=(0,I.useState)(`loan`);return(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,background:`rgba(255,255,255,0.03)`,border:`1px solid rgba(255,255,255,0.08)`,borderRadius:`12px`,padding:`4px`,gap:`4px`},children:[(0,R.jsxs)(`button`,{onClick:()=>t(`loan`),style:{flex:1,background:e===`loan`?`rgba(24, 24, 27, 0.12)`:`none`,border:`none`,outline:`none`,color:e===`loan`?`var(--accent-cyan)`:`var(--text-secondary)`,fontWeight:700,fontSize:`0.85rem`,padding:`10px 14px`,borderRadius:`8px`,cursor:`pointer`,transition:`var(--transition-smooth)`,display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`8px`},children:[(0,R.jsx)(r,{size:15}),(0,R.jsx)(`span`,{children:`Loan EMI Amortization`})]}),(0,R.jsxs)(`button`,{onClick:()=>t(`savings`),style:{flex:1,background:e===`savings`?`rgba(24, 24, 27, 0.12)`:`none`,border:`none`,outline:`none`,color:e===`savings`?`var(--accent-cyan)`:`var(--text-secondary)`,fontWeight:700,fontSize:`0.85rem`,padding:`10px 14px`,borderRadius:`8px`,cursor:`pointer`,transition:`var(--transition-smooth)`,display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`8px`},children:[(0,R.jsx)(o,{size:15}),(0,R.jsx)(`span`,{children:`Savings Planner (Annuity)`})]})]}),e===`loan`?(0,R.jsx)(Qa,{}):(0,R.jsx)($a,{})]})}function Qa(){let[e,t]=(0,I.useState)(1e6),[n,r]=(0,I.useState)(12.5),[i,a]=(0,I.useState)(5),[o,s]=(0,I.useState)(`reducing`),[c,l]=(0,I.useState)(!1),u=(0,I.useMemo)(()=>{let t=parseFloat(e)||0,r=parseFloat(n)||0,a=parseFloat(i)||0,s=a*12,c=0,l=0,u=0,d=[];if(o===`reducing`){let e=r/12/100;c=e>0?t*e*(1+e)**+s/((1+e)**+s-1):t/s,u=c*s,l=u-t;let n=t;for(let t=1;t<=s;t++){let r=n*e,i=c-r;n-=i,d.push({month:t,payment:c.toFixed(2),principal:i.toFixed(2),interest:r.toFixed(2),balance:Math.max(0,n).toFixed(2)})}}else{l=r/100*t*a,u=t+l,c=u/s;let e=l/s,n=t/s,i=t;for(let t=1;t<=s;t++)i-=n,d.push({month:t,payment:c.toFixed(2),principal:n.toFixed(2),interest:e.toFixed(2),balance:Math.max(0,i).toFixed(2)})}return{emi:c.toFixed(2),totalInterest:l.toFixed(2),totalPayable:u.toFixed(2),interestPercentage:(l/u*100).toFixed(1),principalPercentage:(t/u*100).toFixed(1),schedule:d}},[e,n,i,o]);return(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`},children:[(0,R.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`20px`},className:`calc-inputs-grid`,children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:[`Loan Amount: `,(0,R.jsxs)(`span`,{style:{color:`var(--accent-cyan)`,fontWeight:700},children:[`LKR `,Number(e).toLocaleString()]})]}),(0,R.jsx)(`input`,{type:`range`,min:`50000`,max:`10000000`,step:`50000`,value:e,onChange:e=>t(Number(e.target.value)),style:{accentColor:`var(--accent-cyan)`,cursor:`pointer`,height:`6px`,borderRadius:`4px`,background:`rgba(255,255,255,0.08)`}}),(0,R.jsx)(`div`,{style:{display:`flex`,gap:`6px`,marginTop:`4px`},children:[25e4,5e5,1e6,3e6].map(e=>(0,R.jsx)(`button`,{onClick:()=>t(e),style:{fontSize:`0.7rem`,background:`rgba(255,255,255,0.03)`,border:`1px solid rgba(255,255,255,0.06)`,color:`var(--text-muted)`,borderRadius:`6px`,padding:`3px 8px`,cursor:`pointer`,transition:`var(--transition-smooth)`},onMouseEnter:e=>{e.currentTarget.style.borderColor=`var(--accent-cyan)`,e.currentTarget.style.color=`var(--text-primary)`},onMouseLeave:e=>{e.currentTarget.style.borderColor=`rgba(255,255,255,0.06)`,e.currentTarget.style.color=`var(--text-muted)`},children:e>=1e6?`${e/1e6}M`:`${e/1e3}K`},e))})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:[`Interest Rate (% p.a.): `,(0,R.jsxs)(`span`,{style:{color:`var(--accent-cyan)`,fontWeight:700},children:[n,`%`]})]}),(0,R.jsx)(`input`,{type:`range`,min:`5`,max:`28`,step:`0.25`,value:n,onChange:e=>r(Number(e.target.value)),style:{accentColor:`var(--accent-cyan)`,cursor:`pointer`,height:`6px`,borderRadius:`4px`,background:`rgba(255,255,255,0.08)`}})]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,R.jsx)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:`Amortization Model`}),(0,R.jsxs)(`div`,{style:{display:`flex`,gap:`8px`},children:[(0,R.jsx)(`button`,{onClick:()=>s(`reducing`),style:{flex:1,background:o===`reducing`?`var(--accent-purple)`:`rgba(255,255,255,0.03)`,border:`1px solid`,borderColor:o===`reducing`?`var(--accent-purple)`:`rgba(255,255,255,0.08)`,borderRadius:`8px`,padding:`10px`,color:o===`reducing`?`#fff`:`var(--text-secondary)`,cursor:`pointer`,fontWeight:600,fontSize:`0.82rem`,transition:`var(--transition-smooth)`},children:`Reducing Balance`}),(0,R.jsx)(`button`,{onClick:()=>s(`flat`),style:{flex:1,background:o===`flat`?`var(--accent-purple)`:`rgba(255,255,255,0.03)`,border:`1px solid`,borderColor:o===`flat`?`var(--accent-purple)`:`rgba(255,255,255,0.08)`,borderRadius:`8px`,padding:`10px`,color:o===`flat`?`#fff`:`var(--text-secondary)`,cursor:`pointer`,fontWeight:600,fontSize:`0.82rem`,transition:`var(--transition-smooth)`},children:`Flat Interest`})]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`label`,{style:{fontSize:`0.85rem`,color:`var(--text-secondary)`,fontWeight:600},children:[`Loan Term (Years): `,(0,R.jsxs)(`span`,{style:{color:`var(--accent-cyan)`,fontWeight:700},children:[i,` Years`]})]}),(0,R.jsx)(`input`,{type:`range`,min:`1`,max:`20`,step:`1`,value:i,onChange:e=>a(Number(e.target.value)),style:{accentColor:`var(--accent-cyan)`,cursor:`pointer`,height:`6px`,borderRadius:`4px`,background:`rgba(255,255,255,0.08)`}})]})]})]}),(0,R.jsx)(`div`,{style:{height:`1px`,background:`rgba(255,255,255,0.08)`,margin:`4px 0`}}),(0,R.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3, 1fr)`,gap:`14px`},className:`calc-cards-grid`,children:[(0,R.jsxs)(`div`,{style:{background:`rgba(24, 24, 27, 0.03)`,border:`1px solid rgba(24, 24, 27, 0.15)`,borderRadius:`12px`,padding:`16px`,textAlign:`center`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,fontWeight:700},children:`MONTHLY PAYMENT (EMI)`}),(0,R.jsxs)(`div`,{style:{fontSize:`1.25rem`,fontWeight:800,color:`var(--accent-cyan)`,marginTop:`4px`},children:[`Rs. `,Number(u.emi).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})]})]}),(0,R.jsxs)(`div`,{style:{background:`rgba(155, 81, 224, 0.03)`,border:`1px solid rgba(155, 81, 224, 0.15)`,borderRadius:`12px`,padding:`16px`,textAlign:`center`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,fontWeight:700},children:`TOTAL INTEREST COST`}),(0,R.jsxs)(`div`,{style:{fontSize:`1.25rem`,fontWeight:800,color:`var(--accent-purple)`,marginTop:`4px`},children:[`Rs. `,Number(u.totalInterest).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})]})]}),(0,R.jsxs)(`div`,{style:{background:`rgba(255, 255, 255, 0.02)`,border:`1px solid rgba(255, 255, 255, 0.08)`,borderRadius:`12px`,padding:`16px`,textAlign:`center`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,color:`var(--text-muted)`,fontWeight:700},children:`TOTAL PAYABLE AMOUNT`}),(0,R.jsxs)(`div`,{style:{fontSize:`1.25rem`,fontWeight:800,color:`#fff`,marginTop:`4px`},children:[`Rs. `,Number(u.totalPayable).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})]})]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,R.jsxs)(`div`,{style:{height:`8px`,background:`rgba(255,255,255,0.06)`,borderRadius:`99px`,overflow:`hidden`,display:`flex`},children:[(0,R.jsx)(`div`,{style:{width:`${u.principalPercentage}%`,background:`#3F3F46`,height:`100%`}}),(0,R.jsx)(`div`,{style:{width:`${u.interestPercentage}%`,background:`var(--accent-cyan)`,height:`100%`}})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,fontSize:`0.7rem`,color:`var(--text-muted)`},children:[(0,R.jsxs)(`span`,{children:[`Principal: `,u.principalPercentage,`%`]}),(0,R.jsxs)(`span`,{children:[`Interest Cost: `,u.interestPercentage,`%`]})]})]}),(0,R.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.01)`,border:`1px solid rgba(255,255,255,0.05)`,borderRadius:`12px`,overflow:`hidden`},children:[(0,R.jsxs)(`div`,{style:{padding:`12px 16px`,background:`rgba(255,255,255,0.02)`,borderBottom:`1px solid rgba(255,255,255,0.05)`,display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,fontSize:`0.82rem`,fontWeight:700,color:`#fff`},children:[(0,R.jsx)(N,{size:14,style:{color:`var(--accent-cyan)`}}),(0,R.jsx)(`span`,{children:`Amortization Schedule (OOP Calculator Engine)`})]}),(0,R.jsx)(`button`,{onClick:()=>l(!c),style:{background:`none`,border:`none`,color:`var(--accent-cyan)`,fontSize:`0.78rem`,fontWeight:700,cursor:`pointer`},children:c?`Collapse Table`:`Show Full Schedule`})]}),(0,R.jsx)(`div`,{style:{maxHeight:`180px`,overflowY:`auto`},children:(0,R.jsxs)(`table`,{style:{width:`100%`,borderCollapse:`collapse`,fontSize:`0.78rem`,textAlign:`left`},children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{style:{background:`rgba(0,0,0,0.2)`,borderBottom:`1px solid rgba(255,255,255,0.05)`,color:`var(--text-muted)`},children:[(0,R.jsx)(`th`,{style:{padding:`8px 12px`},children:`Month`}),(0,R.jsx)(`th`,{style:{padding:`8px 12px`},children:`Payment`}),(0,R.jsx)(`th`,{style:{padding:`8px 12px`},children:`Principal Paid`}),(0,R.jsx)(`th`,{style:{padding:`8px 12px`},children:`Interest Cost`}),(0,R.jsx)(`th`,{style:{padding:`8px 12px`},children:`Remaining Loan`})]})}),(0,R.jsxs)(`tbody`,{children:[u.schedule.slice(0,c?u.schedule.length:6).map(e=>(0,R.jsxs)(`tr`,{style:{borderBottom:`1px solid rgba(255,255,255,0.03)`,color:`var(--text-secondary)`},children:[(0,R.jsx)(`td`,{style:{padding:`8px 12px`,fontWeight:600},children:e.month}),(0,R.jsxs)(`td`,{style:{padding:`8px 12px`},children:[`Rs. `,Number(e.payment).toLocaleString(void 0,{maximumFractionDigits:0})]}),(0,R.jsxs)(`td`,{style:{padding:`8px 12px`},children:[`Rs. `,Number(e.principal).toLocaleString(void 0,{maximumFractionDigits:0})]}),(0,R.jsxs)(`td`,{style:{padding:`8px 12px`,color:`rgba(239, 68, 68, 0.8)`},children:[`Rs. `,Number(e.interest).toLocaleString(void 0,{maximumFractionDigits:0})]}),(0,R.jsxs)(`td`,{style:{padding:`8px 12px`},children:[`Rs. `,Number(e.balance).toLocaleString(void 0,{maximumFractionDigits:0})]})]},e.month)),!c&&u.schedule.length>6&&(0,R.jsx)(`tr`,{children:(0,R.jsxs)(`td`,{colSpan:5,style:{padding:`10px`,textAlign:`center`,color:`var(--text-muted)`,fontSize:`0.75rem`,fontStyle:`italic`},children:[`Showing first 6 payments. Expand full schedule to view all `,u.schedule.length,` periods.`]})})]})]})})]})]})}function $a(){let[e,t]=(0,I.useState)(15e3),[n,r]=(0,I.useState)(7.5),[i,a]=(0,I.useState)(5),o=(0,I.useMemo)(()=>{let t=parseFloat(e)||0,r=parseFloat(n)||0,a=parseFloat(i)||0,o=r/12/100,s=a*12,c=0;c=o>0?t*(((1+o)**+s-1)/o):t*s;let l=t*s,u=c-l;return{futureValue:c.toFixed(2),totalInvested:l.toFixed(2),interestEarned:u.toFixed(2),investedPercentage:(l/c*100).toFixed(1),interestPercentage:(u/c*100).toFixed(1)}},[e,n,i]);return Number(e).toLocaleString(),Number(o.totalInvested).toLocaleString(void 0,{maximumFractionDigits:0}),Number(o.interestEarned).toLocaleString(void 0,{maximumFractionDigits:0}),Number(o.futureValue).toLocaleString(void 0,{maximumFractionDigits:0}),`${o.investedPercentage}`,`${o.interestPercentage}`,o.investedPercentage,o.interestPercentage,document.body}function eo({caseStudy:e,onClose:t,onOpenDemo:n}){return(0,I.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),document.body.style.overflow=`hidden`,()=>{window.removeEventListener(`keydown`,n),document.body.style.overflow=`unset`}},[e,t]),e?(0,L.createPortal)((0,R.jsx)(`div`,{className:`case-study-overlay`,style:{position:`fixed`,top:0,left:0,width:`100vw`,height:`100vh`,background:`rgba(0, 0, 0, 0.82)`,backdropFilter:`blur(12px)`,WebkitBackdropFilter:`blur(12px)`,display:`flex`,alignItems:`center`,justifyContent:`center`,zIndex:9999999,padding:`20px`,animation:`modalFadeIn 0.2s ease-out`},onClick:t,children:(0,R.jsxs)(`div`,{className:`case-study-modal-box`,style:{width:`100%`,maxWidth:`880px`,height:`88vh`,maxHeight:`820px`,background:`var(--bg-primary)`,border:`1px solid var(--card-border)`,borderRadius:`24px`,boxShadow:`0 25px 60px rgba(0, 0, 0, 0.5)`,display:`flex`,flexDirection:`column`,overflow:`hidden`,animation:`modalSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)`,position:`relative`},onClick:e=>e.stopPropagation(),children:[(0,R.jsxs)(`div`,{style:{padding:`20px 28px`,background:`var(--bg-secondary)`,borderBottom:`1px solid var(--card-border)`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`16px`,flexShrink:0,zIndex:20},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`,minWidth:0},children:[(e.category||e.date)&&(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`,flexWrap:`wrap`},children:[e.category&&(0,R.jsx)(`span`,{style:{fontSize:`0.72rem`,fontWeight:800,textTransform:`uppercase`,letterSpacing:`0.06em`,color:`#18181B`,background:`rgba(24, 24, 27, 0.1)`,border:`1px solid rgba(24, 24, 27, 0.25)`,padding:`4px 12px`,borderRadius:`20px`,fontFamily:`var(--font-display)`},children:e.category}),e.date&&(0,R.jsxs)(`span`,{style:{fontSize:`0.78rem`,fontWeight:600,color:`var(--text-muted)`,display:`flex`,alignItems:`center`,gap:`5px`},children:[(0,R.jsx)(T,{size:13}),e.date]})]}),(0,R.jsx)(`h2`,{style:{fontSize:`1.6rem`,fontWeight:800,color:`var(--text-primary)`,lineHeight:1.2,margin:0,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:e.title})]}),(0,R.jsx)(`button`,{onClick:t,"aria-label":`Close Case Study Modal`,style:{background:`var(--bg-primary)`,border:`1px solid var(--card-border)`,color:`var(--text-primary)`,cursor:`pointer`,width:`42px`,height:`42px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,transition:`all 0.2s ease`,flexShrink:0},onMouseEnter:e=>{e.currentTarget.style.background=`#ef4444`,e.currentTarget.style.color=`#ffffff`,e.currentTarget.style.borderColor=`#ef4444`,e.currentTarget.style.transform=`rotate(90deg)`},onMouseLeave:e=>{e.currentTarget.style.background=`var(--bg-primary)`,e.currentTarget.style.color=`var(--text-primary)`,e.currentTarget.style.borderColor=`var(--card-border)`,e.currentTarget.style.transform=`none`},children:(0,R.jsx)(w,{size:22})})]}),(0,R.jsxs)(`div`,{className:`case-study-body`,style:{padding:`28px`,overflowY:`auto`,display:`flex`,flexDirection:`column`,gap:`24px`,flex:1,background:`var(--bg-primary)`},children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`p`,{style:{fontSize:`1.05rem`,fontWeight:500,color:`var(--text-secondary)`,marginBottom:`16px`,lineHeight:1.6},children:e.subtitle}),e.image&&(0,R.jsx)(`div`,{style:{borderRadius:`16px`,overflow:`hidden`,position:`relative`,border:`1px solid var(--card-border)`,boxShadow:`0 12px 30px rgba(0, 0, 0, 0.35)`,background:`rgba(0, 0, 0, 0.45)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`12px`},children:(0,R.jsx)(`img`,{src:e.image,alt:e.title,style:{width:`100%`,height:`auto`,maxHeight:`420px`,objectFit:`contain`,borderRadius:`10px`,display:`block`}})})]}),e.contribution&&(0,R.jsxs)(`div`,{style:{background:`rgba(24, 24, 27, 0.06)`,border:`1px solid rgba(24, 24, 27, 0.3)`,borderRadius:`18px`,padding:`24px`,display:`flex`,flexDirection:`column`,gap:`12px`,boxShadow:`0 4px 20px rgba(24, 24, 27, 0.08)`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,R.jsx)(`div`,{style:{background:`rgba(24, 24, 27, 0.15)`,color:`var(--accent-cyan)`,padding:`10px`,borderRadius:`12px`,display:`flex`},children:(0,R.jsx)(S,{size:22})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,fontWeight:800,textTransform:`uppercase`,letterSpacing:`0.08em`,color:`var(--accent-cyan)`},children:`Personal Contribution & Technical Role`}),(0,R.jsx)(`h3`,{style:{fontSize:`1.2rem`,fontWeight:800,color:`var(--text-primary)`,marginTop:`2px`},children:e.contribution.title})]})]}),e.collaborator&&(0,R.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`8px`,background:`rgba(24, 24, 27, 0.12)`,border:`1px solid rgba(24, 24, 27, 0.32)`,padding:`6px 14px`,borderRadius:`10px`,width:`fit-content`,fontSize:`0.84rem`,fontWeight:700,color:`#D4D4D8`},children:[(0,R.jsx)(_,{size:16}),(0,R.jsx)(`span`,{children:e.collaborator})]}),(0,R.jsx)(`p`,{style:{color:`var(--text-secondary)`,fontSize:`0.96rem`,lineHeight:1.65},children:e.contribution.description})]}),(0,R.jsxs)(`div`,{style:{background:`var(--bg-secondary)`,border:`1px solid rgba(239, 68, 68, 0.4)`,borderRadius:`18px`,padding:`24px`,display:`flex`,flexDirection:`column`,gap:`14px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,R.jsx)(`div`,{style:{background:`rgba(239, 68, 68, 0.15)`,color:`#ef4444`,padding:`10px`,borderRadius:`12px`,display:`flex`},children:(0,R.jsx)(A,{size:22})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,fontWeight:800,textTransform:`uppercase`,letterSpacing:`0.08em`,color:`#ef4444`},children:`01. Challenge & Problem`}),(0,R.jsx)(`h3`,{style:{fontSize:`1.2rem`,fontWeight:800,color:`var(--text-primary)`,marginTop:`2px`},children:e.problem.title})]})]}),(0,R.jsx)(`p`,{style:{color:`var(--text-secondary)`,fontSize:`0.96rem`,lineHeight:1.65},children:e.problem.description}),(0,R.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,marginTop:`6px`},children:e.problem.points.map((e,t)=>{let n=typeof e==`string`&&e.includes(`: `),r=n?e.indexOf(`: `):-1,i=n?e.substring(0,r):null,a=n?e.substring(r+2):e;return(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`12px`},children:[(0,R.jsx)(`div`,{style:{width:`7px`,height:`7px`,borderRadius:`50%`,background:`#ef4444`,marginTop:`9px`,flexShrink:0}}),(0,R.jsx)(`span`,{style:{fontSize:`0.9rem`,color:`var(--text-primary)`,lineHeight:1.5},children:n?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`strong`,{style:{color:`var(--text-primary)`,fontWeight:700},children:[i,`: `]}),(0,R.jsx)(`span`,{style:{color:`var(--text-secondary)`},children:a})]}):e})]},t)})})]}),(0,R.jsxs)(`div`,{style:{background:`var(--bg-secondary)`,border:`1px solid rgba(155, 81, 224, 0.4)`,borderRadius:`18px`,padding:`24px`,display:`flex`,flexDirection:`column`,gap:`14px`},children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,R.jsx)(`div`,{style:{background:`rgba(155, 81, 224, 0.15)`,color:`var(--accent-purple)`,padding:`10px`,borderRadius:`12px`,display:`flex`},children:(0,R.jsx)(S,{size:22})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`span`,{style:{fontSize:`0.75rem`,fontWeight:800,textTransform:`uppercase`,letterSpacing:`0.08em`,color:`var(--accent-purple)`},children:`02. How to Solve`}),(0,R.jsx)(`h3`,{style:{fontSize:`1.2rem`,fontWeight:800,color:`var(--text-primary)`,marginTop:`2px`},children:e.process.title})]})]}),(0,R.jsx)(`p`,{style:{color:`var(--text-secondary)`,fontSize:`0.96rem`,lineHeight:1.65},children:e.process.description}),(0,R.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,marginTop:`6px`},children:e.process.points.map((e,t)=>{let n=typeof e==`string`&&e.includes(`: `),r=n?e.indexOf(`: `):-1,i=n?e.substring(0,r):null,a=n?e.substring(r+2):e;return(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`12px`},children:[(0,R.jsx)(h,{size:18,style:{color:`var(--accent-purple)`,flexShrink:0,marginTop:`2px`}}),(0,R.jsx)(`span`,{style:{fontSize:`0.9rem`,color:`var(--text-primary)`,lineHeight:1.5},children:n?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`strong`,{style:{color:`var(--text-primary)`,fontWeight:700},children:[i,`: `]}),(0,R.jsx)(`span`,{style:{color:`var(--text-secondary)`},children:a})]}):e})]},t)})})]})]}),(0,R.jsxs)(`div`,{style:{padding:`18px 28px`,background:`var(--bg-secondary)`,borderTop:`1px solid var(--card-border)`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`14px`,flexWrap:`wrap`,flexShrink:0,zIndex:20},children:[(0,R.jsxs)(`a`,{href:e.github,target:`_blank`,rel:`noreferrer`,style:{display:`inline-flex`,alignItems:`center`,gap:`8px`,padding:`11px 20px`,borderRadius:`12px`,background:`var(--bg-primary)`,border:`1px solid var(--card-border)`,color:`var(--text-primary)`,fontSize:`0.95rem`,fontWeight:700,textDecoration:`none`,transition:`all 0.2s ease`},onMouseEnter:e=>{e.currentTarget.style.borderColor=`var(--accent-cyan)`,e.currentTarget.style.color=`var(--accent-cyan)`},onMouseLeave:e=>{e.currentTarget.style.borderColor=`var(--card-border)`,e.currentTarget.style.color=`var(--text-primary)`},children:[(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,stroke:`currentColor`,strokeWidth:`2.5`,fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,R.jsx)(`path`,{d:`M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4`}),(0,R.jsx)(`path`,{d:`M9 18c-4.51 2-5-2-7-2`})]}),(0,R.jsx)(`span`,{children:`GitHub`})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,marginLeft:`auto`,alignItems:`center`},children:[e.demo&&(0,R.jsxs)(`button`,{onClick:()=>{t(),e.demo.startsWith(`http`)?window.open(e.demo,`_blank`):n&&n(e.demo)},style:{display:`inline-flex`,alignItems:`center`,gap:`8px`,padding:`11px 22px`,borderRadius:`12px`,background:`var(--accent-cyan)`,border:`none`,color:`#000000`,fontSize:`0.92rem`,fontWeight:800,cursor:`pointer`,transition:`all 0.2s ease`},onMouseEnter:e=>{e.currentTarget.style.transform=`translateY(-2px)`},onMouseLeave:e=>{e.currentTarget.style.transform=`none`},children:[(0,R.jsx)(`span`,{children:e.demo.startsWith(`http`)?`Live`:`View Demo`}),(0,R.jsx)(m,{size:16})]}),(0,R.jsx)(`button`,{onClick:t,style:{padding:`11px 20px`,borderRadius:`12px`,background:`var(--bg-primary)`,border:`1px solid var(--card-border)`,color:`var(--text-secondary)`,fontSize:`0.92rem`,fontWeight:600,cursor:`pointer`,transition:`all 0.2s ease`},onMouseEnter:e=>{e.currentTarget.style.color=`var(--text-primary)`},onMouseLeave:e=>{e.currentTarget.style.color=`var(--text-secondary)`},children:`Close`})]})]})]})}),document.body):null}var to=`/assets/finbridge-vhehwfnE.png`,no=`/assets/fund_management-CUABqGNs.png`,ro=`/assets/agronexa-D7dYcEiw.png`,io=`/assets/fixed_deposit-BJHVXkPT.png`,ao=`/assets/loan_savings-Cy7c7x3Q.png`,oo=`/assets/portfolioproject-DgvJ0MWM.jpg`,so=`/assets/vadumaduwa-BI5UF7ly.png`,co={finbridge:{id:`finbridge`,title:`FinBridge – AI-Based Personal Financial Health & Loan Risk Assessment Platform`,category:`Web & FinTech / AI`,subtitle:`Empower your financial future with automated health scores, risk profiling, and AI recommendations.`,date:`AI FinTech Platform`,image:to,github:`https://github.com/rashminda-aluvihare/finbridge`,demo:`https://finbridge-xi.vercel.app`,contribution:{title:`BA & PM Delivery Leadership`,description:`I planned and delivered the project independently, translating financial-inclusion problems into clear user roles, system requirements, and a delivery plan. I designed an alternative credit-scoring model (300–850) and Grameen-style group-lending workflows, coordinated the build-out of multi-role dashboards (Borrower, Lender, Admin) with a trilingual LKR-based interface, and documented end-to-end processes for the digital wallet, loan marketplace, and EMI repayment tracking.`},problem:{title:`The Challenge & Industry Problem`,description:`Micro-entrepreneurs, farmers, and low-income individuals in Sri Lanka have no formal credit records (CRIB scores), so banks systematically deny them affordable low-interest loans. Cut off from the formal financial system, they are pushed into the hands of predatory informal lenders charging exorbitant rates — a cycle that entrenches poverty and stifles entrepreneurship.`,points:[`No Formal Credit Records: Micro-entrepreneurs and farmers lack CRIB scores, making them ineligible for any commercial bank loan regardless of actual repayment behaviour.`,`Predatory Informal Lending: Without bank access, rural borrowers are forced to take high-interest informal loans from money-lenders, compounding financial vulnerability.`,`Asymmetric & Incomplete Data: Financial institutions cannot assess risk for unbanked individuals — traditional credit bureaus hold no data on their financial behaviour, creating a blind spot that prevents fair evaluation.`,`Language & Accessibility Barriers: Traditional banking portals have no Sinhala or Tamil language support and no mobile-friendly interfaces, further excluding rural communities from financial services.`]},process:{title:`AI Micro-Credit Engine & Modern Full-Stack Architecture`,description:`Built an alternative credit scoring engine (300–850) powered by non-traditional financial indicators, a Python FastAPI ML microservice, and a real-time What-If simulator — all wrapped in a trilingual, multi-role web platform deployed on Vercel. The platform spans a Next.js 16 frontend, a Node.js/Express API layer, and a Python FastAPI ML service, unified under a Zustand state management architecture.`,points:[`Multi-Factor Alternative Credit Scoring: Proprietary scoring algorithm (300–850) weighted across DTI Ratio (45%), Utility Bill Timeliness (20%), Savings Ratio (15%), Community Peer Ratings (10%), and Loan Burden Ratio (10%) — no CRIB score required.`,`Python FastAPI ML Microservice with XAI: Integrated RandomForestRegressor and RandomForestClassifier (Scikit-Learn) served via FastAPI; Explainable AI (XAI) feature-importance output tells users exactly which factors are raising or lowering their credit score.`,`Real-Time "What-If" Credit Simulator: Interactive sliders let users instantly model how improving a single factor (e.g., reducing DTI or paying utility bills on time) shifts their credit score and adjusts their applicable interest rate band (8%–32%).`,`Trilingual & Multi-Role Dashboards: Full English, Sinhala, and Tamil i18n support with dedicated role-specific dashboards — Borrowers (digital wallet & loan tracking), Lenders (portfolio yields & NPL metrics), and Admins (fraud anomaly logs & approval queues).`]},outcome:{title:`Results & Measurable Impact`,description:`Delivered an intuitive, high-performance platform capable of evaluating unbanked loan eligibility in minutes while empowering micro-entrepreneurs with transparent digital wallet tools.`,metrics:[{label:`Scoring Engine`,value:`300-850`,subtext:`Multi-factor AI score`},{label:`ML Microservice`,value:`FastAPI`,subtext:`Random Forest + XAI`},{label:`Languages`,value:`3 Languages`,subtext:`Sinhala / Tamil / English`},{label:`Architecture`,value:`Full-Stack`,subtext:`Next.js + Express + Python`}]}},"fund-management":{id:`fund-management`,title:`FundManagementSystem-v2`,category:`Web System (PHP & MySQL)`,subtitle:`Automated student fund tracking, expenditure management & billing portal`,date:`Semester 2 Project`,image:no,github:`https://github.com/suneththivanka128/FundManagementSystem-v2`,demo:null,tags:[`PHP 8`,`MySQL Database`,`Chart.js`,`Bootstrap 5`,`JavaScript`,`HTML5/CSS3`],contribution:{title:`BA & Team Delivery Coordination`,description:`I coordinated scope and delivery across a small team, gathering and documenting requirements for member contributions, expense tracking, and announcements. I designed and modeled role-based processes for Admin and User dashboards, modeled fund collection and expense workflows to ensure transparency and process clarity, and collaborated closely with team members to deliver a complete solution aligned with documented business requirements.`},problem:{title:`The Challenge & Academic Needs`,description:`Managing batch student financial contributions and monthly project expenditures manually using physical ledgers created accounting errors, untracked cash receipts, and a lack of real-time auditability for batch representatives.`,points:[`Manual paper-based record keeping led to missing payment entries.`,`No visual insights into monthly balance totals or recurring expense breakdowns.`,`Time-consuming invoice generation and batch payment verifications.`]},process:{title:`Relational Database Schema & PHP Audit Portal`,description:`Developed a robust PHP-backed web portal backed by a normalized MySQL relational schema. Integrated Chart.js for automated visual analytics, dynamic payment receipts, user role management (Admin/Student), and instant search filtering.`,points:[`Normalized MySQL database tables for members, monthly dues, and expense vouchers.`,`Integrated dynamic Chart.js dashboards for income vs. expense balance charts.`,`Built automated digital receipt generator for verified transactions.`]},outcome:{title:`Results & Financial Transparency`,description:`Achieved complete elimination of accounting discrepancies across batch fund management with 100% digitized record keeping and instant financial status reports.`,metrics:[{label:`Discrepancy Rate`,value:`0%`,subtext:`Flawless balancing`},{label:`Record Search`,value:`Instant`,subtext:`Real-time database queries`},{label:`Analytics`,value:`Chart.js`,subtext:`Visual expenditure charts`},{label:`Data Security`,value:`Role-Based`,subtext:`PHP auth sessions`}]}},agronexa:{id:`agronexa`,title:`AgroNexa LK – Smart Agriculture Marketplace`,category:`Smart Agriculture / Web`,subtitle:`A blockchain-enabled agriculture platform connecting farmers and buyers with transparent pricing and verified transactions.`,date:`Independent Development`,image:ro,github:`https://github.com/rashminda-aluvihare/agronexa-lk`,demo:`https://agronexa-lk.vercel.app`,tags:[`React.js (TypeScript)`,`Node.js & Express.js`,`PostgreSQL (Railway)`,`Socket.IO Live Chat`,`Twilio SMS API`,`SHA-256 Crypto Ledger`,`Cloudinary CDN`,`Leaflet.js Maps`,`Tailwind CSS`,`Vercel`],contribution:{title:`BA + PM Leadership & Full-Lifecycle Delivery`,description:`Led planning and delivery across the full lifecycle in a combined Business Analyst + Project Manager capacity, from requirements through architecture, testing, and reporting. Elicited and documented functional requirements across three stakeholder roles (Farmer, Buyer, Seller), modeled end-to-end business workflows and use cases for equipment rental, crop ordering, and KYC, designed the SHA-256 hash chaining ledger to ensure transaction integrity, defined key business rules including double-booking prevention, role-based access, and admin approval workflows, and tracked progress end-to-end to prepare an 18-slide viva defense deck and speaker script.`},problem:{title:`The Agricultural Challenge`,points:[`Intermediary Dependency: Farmers receive only 20–30% of the final consumer price due to heavy reliance on middlemen across the supply chain.`,`Pricing Opacity: No transparent pricing system exists, leading to unfair price manipulation and limited bargaining power for farmers.`,`Limited Resource Access: Fragmented access to crop sales markets, equipment rentals, and crop transport service providers.`,`Poor Supply Chain Traceability: Absence of digital traceability leads to accountability gaps throughout the agricultural supply chain.`,`Post-Harvest Loss Crisis: Vegetable post-harvest losses estimated at 30–40%, mainly occurring during transportation due to poor handling practices.`,`Fragmented & Inefficient Logistics: No centralized platform for coordinating crop transport, resulting in delayed deliveries and increased spoilage.`]},process:{title:`Full-Stack Agricultural Marketplace with Blockchain-Inspired Integrity`,description:`AgroNexa LK was built as a modern full-stack web platform using React.js (TypeScript), Node.js, Express.js, and PostgreSQL — directly connecting farmers and buyers without intermediaries. The system follows an MVC architecture and was developed under the Prototype Software Development Model for continuous iterative improvement.`,points:[`Direct Farmer–Buyer Marketplace: Farmers publish crop listings with name, category, quantity, price & location; buyers browse, filter by district, and submit purchase requests directly — eliminating intermediaries entirely.`,`OTP-Gated Authentication & KYC Pipeline: Users register via Twilio SMS OTP verification and upload front/back NIC photos to Cloudinary. Admins manually approve accounts through a dedicated KYC verification panel before granting access.`,`Immutable SHA-256 Cryptographic Ledger: All confirmed equipment rental bookings are chained using blockchain-inspired SHA-256 hash blocks stored in PostgreSQL — any database tampering breaks the chain and triggers a real-time admin alert.`,`SMS Broadcast Request Network: Corporate buyers publish bulk procurement requests (commodity, volume, budget, district) which automatically trigger Twilio SMS notifications to matching registered farmers in that region.`,`Socket.IO Real-Time Live Chat: Buyers and farmers negotiate directly via WebSocket-powered instant messaging with read receipts, double-tick indicators, voice message playback, and offline message queuing in the database.`,`Equipment Rental Booking Engine: Farmers list machinery for rent; the backend uses SQL date-interval overlap checks to prevent double bookings and auto-calculates rental costs before writing ledger records.`,`HARTI Price Index Scraper & Fallback: Daily wholesale crop prices are auto-scraped from Sri Lanka's HARTI portal using Axios + Cheerio. If the portal is offline, a statistical ±3% price simulator maintains system continuity.`,`Multilingual Interface (EN / SI / TA): The UI dynamically switches between English, Sinhala, and Tamil without page reloads using a custom DOM localization engine backed by localStorage preference persistence.`]},outcome:{title:`Results & Impact`,description:`Delivered a production-deployed, full-stack agricultural marketplace with blockchain-inspired transaction integrity, real-time communication, and multilingual support — modernizing Sri Lanka's agricultural trading ecosystem.`,metrics:[{label:`Ledger Security`,value:`SHA-256`,subtext:`Blockchain-inspired chain`},{label:`Languages`,value:`3 Lang`,subtext:`Sinhala / Tamil / English`},{label:`Architecture`,value:`Full-Stack`,subtext:`React + Node + PostgreSQL`},{label:`Deployment`,value:`Live`,subtext:`Vercel + Railway cloud`}]}},"fixed-deposit":{id:`fixed-deposit`,title:`Fixed Deposit Calculation System`,category:`Java Financial Core Logic`,subtitle:`A Java-based banking application inspired by People's Bank fixed deposit schemes, calculating maturity values, compound interest, and applicable tax deductions based on investment amount and deposit tenure.`,date:`Java Academic Project`,image:io,github:`https://github.com/rashminda-aluvihare/FixedDepositCalculation-System`,demo:`fixed-deposit`,tags:[`Java SE`,`OOP Architecture`,`Financial Mathematics`,`Compounding Algorithms`,`Tax Math`],contribution:{title:`My Individual Contribution`,description:`I designed and implemented the OOP Java class structure, compounding calculation engine, and withholding tax deduction rules. Additionally, I authored the CLI interface and ported the calculation logic into a web-accessible modal simulator inside this portfolio.`},problem:{title:`Financial Math Problem`,description:`Computing long-term fixed deposit interest rates across various compounding intervals (monthly, quarterly, annually) with applicable withholding tax deductions requires precise numerical algorithms free of floating-point precision loss.`,points:[`Varying interest formulas depending on deposit duration & payout frequencies.`,`Accurate handling of government withholding tax deductions on maturity.`,`Need for modular OOP structure allowing easy API encapsulation.`]},process:{title:`Precision OOP Compounding Engine`,description:`Constructed an OOP Java application following modular domain design. Implemented mathematical compounding logic, tax deduction policies, and structured console output reporting.`,points:[`Designed immutable FinancialCalculation classes for thread-safe math execution.`,`Implemented progressive compounding models and tax rate parameters.`,`Built interactive Java console simulator re-created as a web-accessible modal.`]},outcome:{title:`Results & Accuracy Verification`,description:`Verified exact calculation parity against commercial banking fixed deposit tables, serving as a reusable core financial calculation module.`,metrics:[{label:`Math Precision`,value:`100%`,subtext:`Verified against bank rates`},{label:`Tenures Tested`,value:`1 to 60Mo`,subtext:`Flexible durations`},{label:`Tax Calculations`,value:`Automated`,subtext:`Dynamic WHT rates`},{label:`Architecture`,value:`Clean OOP`,subtext:`Modular Java classes`}]}},"loan-savings":{id:`loan-savings`,title:`Saving Accounts & Loan Calculation System`,category:`Java Banking Engine`,subtitle:`A Java-based banking application inspired by People's Bank savings and loan schemes, automating interest, loan EMI, and reducing-balance calculations while generating accurate repayment schedules.`,date:`Academic Assignment`,image:ao,github:`https://github.com/rashminda-aluvihare/Savingaccounts-LoancalculationSystem`,demo:`loan-savings`,tags:[`Java SE`,`EMI Algorithms`,`Amortization Tables`,`OOP Principles`,`Console UI`],contribution:{title:`My Individual Contribution`,description:`I authored the core Java logic for reducing-balance loan EMI calculations, built the amortization schedule generator detailing monthly principal vs. interest components, and developed the compound savings growth projection algorithm.`},problem:{title:`Loan Amortization & Target Savings Challenge`,description:`Borrowers and account holders often struggle to understand how interest accrual affects their monthly loan EMIs over time, or how recurring monthly deposits compound into target savings goals.`,points:[`Complex reducing-balance interest calculations for loan payments.`,`Generating detailed breakdown tables for principal vs. interest components.`,`Calculating exact monthly contributions required for future savings milestones.`]},process:{title:`Reducing-Balance EMI Amortization Algorithm`,description:`Developed Java OOP modules for calculating loan EMIs using compound reducing balances and projection engines for systematic investment plans (SIP). Includes dynamic table formatting for step-by-step payment breakdown.`,points:[`Built Equated Monthly Installment (EMI) reducing-balance math formula.`,`Generated full amortization breakdown schedules detailing principal vs. interest.`,`Implemented savings accumulation growth formulas with monthly deposits.`]},outcome:{title:`Results & Practical Value`,description:`Delivered an accurate banking logic module capable of computing instant EMI schedules and savings timelines with zero runtime latency.`,metrics:[{label:`EMI Accuracy`,value:`Exact`,subtext:`Reducing-balance model`},{label:`Schedule Depth`,value:`Up to 30 Yrs`,subtext:`Full amortization`},{label:`Savings Target`,value:`Dynamic`,subtext:`Compound growth model`},{label:`Execution`,value:`< 1ms`,subtext:`Instant calculations`}]}},"portfolio-website":{id:`portfolio-website`,title:`Personal Developer Portfolio & Interactive Showcase`,category:`Web Development / UI UX`,subtitle:`A high-performance interactive developer portfolio showcasing FinTech applications, case studies, and financial calculators.`,date:`Personal Portfolio Project`,image:oo,github:`https://github.com/rashminda-aluvihare/My-portfolio`,demo:`https://rashmindaluvihare.vercel.app/`,tags:[`React 19`,`Vite`,`JavaScript (ES6+)`,`CSS3 Custom Properties`,`Lucide Icons`,`Vercel CDN`],contribution:{title:`My Individual Contribution`,description:`I designed and engineered this entire portfolio using React 19 and Vite. I authored the custom CSS glassmorphism theme, built the interactive case study modal engines and Java calculators, and optimized Lighthouse SEO performance to 100%.`},problem:{title:`The Challenge & Requirements`,description:`Creating an impressive online identity for a Business Analyst & Full-Stack Developer that effectively showcases complex FinTech applications, academic projects, interactive financial tools, and detailed case studies in a seamless, high-performance UI.`,points:[`Need for a fast, responsive dark-themed aesthetic with glassmorphism and modern micro-animations.`,`Integrating interactive modals for deep-dive case studies and Java financial calculator demos.`,`Optimizing lighthouse performance, accessibility, and structured SEO meta tags for search engines.`]},process:{title:`Component-Based Architecture & Responsive Design System`,description:`Designed and engineered using React 19 and Vite for blazingly fast load times and clean component modularity. Built custom CSS design systems with CSS variables for dynamic color palettes, particle/blockchain canvas backgrounds, and smooth scroll navigation.`,points:[`Modular React component structure separated into Hero, About, Skills, Projects, Experience, Education, and Contact sections.`,`Built custom Case Study and Interactive Financial Demo modal windows for rich interactive exploration.`,`Integrated HTML5 canvas background animations representing financial and blockchain network nodes.`,`Structured SEO meta tags, JSON-LD Schema.org microdata, and Twitter Open Graph properties.`]},outcome:{title:`Results & Performance`,description:`Successfully deployed on Vercel with 100% SEO scores, instant load performance, and responsive layout across all device viewports.`,metrics:[{label:`Framework`,value:`React 19`,subtext:`Vite build engine`},{label:`SEO Score`,value:`100%`,subtext:`Structured JSON-LD`},{label:`Design`,value:`Dark Glass`,subtext:`Custom CSS design system`},{label:`Deployment`,value:`Vercel`,subtext:`CI/CD pipeline`}]}},"vadu-maduwa":{id:`vadu-maduwa`,title:`Vadu Maduwa (වඩු මඩුව) – Commercial Carpentry Workshop ERP & Customer Portal`,category:null,subtitle:`Digitizing physical workshop operations with an automated timber & labor quotation engine and a trilingual web portal.`,date:null,image:so,github:`https://github.com/DishmiDahara/Vadu-Maduwa-Carpentry-System`,demo:null,collaborator:`Co-developed with Dishmi Dahara (University Colleague)`,tags:[`Co-Developed`,`Client Project`,`Spring Boot`,`React.js`,`MySQL`,`Trilingual (EN|SI|TA)`,`Quotation Engine`],contribution:{title:`Client Consultation & Collaborative Engineering`,description:`Co-developed in collaboration with university colleague Dishmi Dahara. Engaged directly with the physical workshop owner and craftsmen to gather on-site business requirements and map out their day-to-day carpentry workflow. Together, we architected and engineered the entire solution—from custom UI/UX and trilingual localization in React to secure Spring Boot REST APIs and MySQL relational schema—transitioning the physical workshop from manual paper notebooks to a streamlined digital system.`},problem:{title:`Manual Workshop Operations & Digital Visibility Barriers`,description:`The physical carpentry workshop was running entirely on manual record books, facing operational slowdowns and financial leakages. Custom furniture pricing was estimated through guesswork, customer advance payments frequently led to ledger disputes, and their business was restricted only to local walk-in clients due to a lack of online presence.`,points:[`Pricing Inconsistencies: Calculating custom timber costs (Teak, Mahogany, Nadun) and craftsman daily wages manually often led to undercharging or delayed customer quotes.`,`Payment Ledger Disputes: Multi-stage orders (advance deposit -> progress payment -> balance upon delivery) lacked clear digital tracking and receipts.`,`Limited Walk-in Reach: No digital catalog to showcase completed custom interior projects or take online quote requests from distant clients.`,`Language Barrier: The workshop's local clientele required seamless interaction in native languages (Sinhala & Tamil) rather than traditional English-only portals.`]},process:{title:`Digitizing Workshop Operations with a High-Performance Full-Stack Platform`,description:`Delivered a tailor-made ERP system combining a modern React frontend with a secure Java Spring Boot backend, designed specifically for non-technical workshop staff to use effortlessly on mobile and desktop devices.`,points:[`Automated Material & Labor Quotation Engine: Built an itemized estimation tool that factors in timber volume, craftsmanship hours, and extra charges—instantly creating professional digital quotations.`,`Native Trilingual Client Web Portal: Implemented a localized interface supporting English (EN), සිංහල (SI), and தமிழ் (TA) to allow local customers to browse furniture collections and submit inquiries online.`,`Secure RESTful Architecture: Integrated Spring Security with JWT authentication to safeguard workshop financial data and customer information.`]},outcome:{title:`Workshop Digitization & Operational Milestones`,description:`Successfully digitized manual workshop bookkeeping, eliminated customer billing discrepancies, and expanded online reach with a trilingual customer presence.`,metrics:[{label:`Paper Notebooks`,value:`0 Logs`,subtext:`100% paperless ERP`},{label:`Quote Speed`,value:`Instant`,subtext:`Automated timber math`},{label:`Localization`,value:`Trilingual`,subtext:`English, සිංහල, தமிழ்`},{label:`Tech Stack`,value:`Full-Stack`,subtext:`Spring Boot + React + MySQL`}]}}};function lo(){let[e,t]=(0,I.useState)(null),[n,r]=(0,I.useState)(null),[a,o]=(0,I.useState)(!1),s=(0,I.useRef)(null);(0,I.useEffect)(()=>{a?(document.body.style.overflow=`hidden`,document.body.classList.add(`lightbox-open`)):(document.body.style.overflow=`unset`,document.body.classList.remove(`lightbox-open`));let e=e=>{e.key===`Escape`&&o(!1)};return a&&window.addEventListener(`keydown`,e),()=>{document.body.style.overflow=`unset`,document.body.classList.remove(`lightbox-open`),window.removeEventListener(`keydown`,e)}},[a]);let c=[{id:`agronexa`,index:`01`,title:`AgroNexa LK - Smart Farming Platform with Blockchain-Inspired Technology for Sri Lanka `,description:`Led end-to-end planning, multi-role stakeholder elicitation (Farmer, Buyer, Equipment Owner), KYC workflows, and cryptographic ledger integrity.`,tags:[`React.js`,`Node.js`,`PostgreSQL`,`SHA-256 Ledger`,`Railway`,`Vercel`],github:`https://github.com/rashminda-aluvihare/agronexa-lk`,demo:`https://agronexa-lk.vercel.app`,image:ro},{id:`finbridge`,index:`02`,title:`FinBridge - AI-Based Personal Financial Health & Loan Risk Assessment Platform`,description:`Engineered an alternative 300–850 credit risk model, Grameen group lending workflows, trilingual i18n support, and real-time EMI repayment schedules.`,tags:[`Next.js 16`,`React 19`,`TypeScript`,`Credit Scoring`,`Grameen Lending`],github:`https://github.com/rashminda-aluvihare/finbridge`,demo:`https://finbridge-xi.vercel.app`,image:to},{id:`fund-management`,index:`03`,title:`Fund Management System - HNDIT Enterprise Platform`,description:`Coordinated team scope, structured role-based contributions & expense logging, modeled transparent accounting workflows, and delivered full SRS.`,tags:[`Scope Coordination`,`SRS Documentation`,`PHP`,`MySQL`,`Role Dashboards`],github:`https://github.com/suneththivanka128/FundManagementSystem-v2`,demo:null,image:no},{id:`portfolio-website`,index:`04`,title:`Rashminda Aluvihare - Portfolio Showcase`,description:`High-speed editorial portfolio built with React 19, Vite, and custom CSS design systems, featuring BA & PM deliverables and interactive case studies.`,tags:[`React 19`,`Vite`,`Design System`,`Case Studies Modal`],github:`https://github.com/rashminda-aluvihare/My-portfolio`,demo:`https://rashmindaluvihare.vercel.app/`,image:oo},{id:`fixed-deposit`,index:`05`,title:`Fixed Deposit Calculation System`,description:`Desktop banking suite modeled on People's Bank fixed deposit schemes, computing compound interest, maturity values, and statutory tax deductions.`,tags:[`Java SE`,`Commercial Banking Formulas`,`OOP Architecture`,`Maturity Modeling`],github:`https://github.com/rashminda-aluvihare/FixedDepositCalculation-System`,demo:`fixed-deposit`,image:io},{id:`loan-savings`,index:`06`,title:`Saving & Loan Amortization Calculation System`,description:`Automated loan EMI, reducing-balance interest formulas, and structured repayment schedules inspired by People's Bank commercial lending operations.`,tags:[`Java SE`,`OOP Architecture`,`Loan EMI & Repayment`,`Reducing-Balance`],github:`https://github.com/rashminda-aluvihare/Savingaccounts-LoancalculationSystem`,demo:`loan-savings`,image:ao},{id:`vadu-maduwa`,index:`07`,title:`Vadu Maduwa (වඩු මඩුව) - Commercial Carpentry Workshop ERP & Customer Portal`,description:`Engineered a custom full-stack ERP and trilingual web portal for an active physical carpentry workshop in Sri Lanka`,tags:[`Client Project`,`Spring Boot`,`React.js`,`MySQL`,`Trilingual (EN|SI|TA)`,`Quotation Engine`,`Billing Ledger`],github:`https://github.com/DishmiDahara/Vadu-Maduwa-Carpentry-System`,demo:null,image:so}],l=[...c,...c,...c,...c],u=()=>{s.current&&s.current.scrollBy({left:-360,behavior:`smooth`})},f=()=>{s.current&&s.current.scrollBy({left:360,behavior:`smooth`})},p=(e,n,i=!1)=>(0,R.jsxs)(`div`,{className:`project-card-item ${i?`project-card-modal-item`:`project-card-marquee-item`}`,children:[(0,R.jsxs)(`div`,{className:`project-card-banner`,children:[(0,R.jsx)(`img`,{src:e.image,alt:e.title,loading:`eager`,decoding:`async`,className:`project-card-banner-img`}),(0,R.jsx)(`div`,{className:`project-card-badge`,children:e.index})]}),(0,R.jsxs)(`div`,{className:`project-card-body`,children:[e.categoryLabel&&(0,R.jsx)(`div`,{className:`project-card-category`,children:e.categoryLabel}),(0,R.jsx)(`h3`,{className:`project-card-title`,children:e.title}),(0,R.jsx)(`p`,{className:`project-card-desc`,children:e.description}),(0,R.jsx)(`div`,{className:`project-card-tags`,children:e.tags.map((e,t)=>(0,R.jsx)(`span`,{className:`project-card-tag-pill`,children:e},t))})]}),(0,R.jsxs)(`div`,{className:`project-card-footer`,children:[(0,R.jsx)(`button`,{onClick:()=>{i&&o(!1),r(e.id)},className:`btn-case-study-action`,title:`View Full Case Study`,children:(0,R.jsx)(`span`,{children:`Case Study`})}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,R.jsxs)(`a`,{href:e.github,target:`_blank`,rel:`noreferrer`,className:`btn-github-action`,title:`View Source Code on GitHub`,children:[(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,stroke:`currentColor`,strokeWidth:`2.2`,fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,R.jsx)(`path`,{d:`M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4`}),(0,R.jsx)(`path`,{d:`M9 18c-4.51 2-5-2-7-2`})]}),(0,R.jsx)(`span`,{children:`GitHub`})]}),e.demo&&(0,R.jsxs)(`button`,{onClick:()=>{i&&o(!1),e.demo.startsWith(`http`)?window.open(e.demo,`_blank`):t(e.demo)},className:`btn-live-action`,title:`Launch Live Application`,children:[(0,R.jsx)(m,{size:13,strokeWidth:2.5}),(0,R.jsx)(`span`,{children:`LIVE`})]})]})]})]},n);return(0,R.jsxs)(`section`,{id:`projects`,className:`section section-light`,style:{position:`relative`,overflow:`hidden`,padding:`90px 0`},children:[(0,R.jsx)(`div`,{className:`container`,style:{maxWidth:`1280px`},children:(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,flexWrap:`wrap`,gap:`20px`,marginBottom:`36px`},children:[(0,R.jsx)(`div`,{children:(0,R.jsx)(`h2`,{style:{fontSize:`clamp(2.1rem, 4vw, 3.2rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.03em`,lineHeight:1.15,margin:0},children:`Projects`})}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`18px`},children:[(0,R.jsx)(`button`,{onClick:()=>o(!0),className:`view-all-projects-btn`,style:{background:`none`,border:`none`,color:`var(--color-accent)`,fontSize:`0.96rem`,fontWeight:800,cursor:`pointer`,display:`inline-flex`,alignItems:`center`,gap:`6px`,padding:`6px 2px`,borderBottom:`2px solid var(--color-accent)`,fontFamily:`var(--font-display)`,letterSpacing:`-0.01em`,transition:`all 0.25s ease`},children:(0,R.jsx)(`span`,{children:`View all projects`})}),(0,R.jsxs)(`div`,{style:{display:`flex`,gap:`8px`},children:[(0,R.jsx)(`button`,{onClick:u,"aria-label":`Previous project`,className:`btn-outline project-carousel-btn`,style:{width:`40px`,height:`40px`,padding:0,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,boxShadow:`0 2px 8px rgba(0, 0, 0, 0.08)`,transition:`all 0.2s ease`},children:(0,R.jsx)(d,{size:19})}),(0,R.jsx)(`button`,{onClick:f,"aria-label":`Next project`,className:`btn-outline project-carousel-btn`,style:{width:`40px`,height:`40px`,padding:0,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,boxShadow:`0 2px 8px rgba(0, 0, 0, 0.08)`,transition:`all 0.2s ease`},children:(0,R.jsx)(i,{size:19})})]})]})]})}),(0,R.jsx)(`div`,{className:`projects-scroll-container`,ref:s,children:(0,R.jsx)(`div`,{className:`projects-scroll-track`,children:l.map((e,t)=>p(e,`marquee-${e.id}-${t}`,!1))})}),a&&(0,L.createPortal)((0,R.jsx)(`div`,{className:`all-projects-modal-backdrop`,onClick:()=>o(!1),children:(0,R.jsxs)(`div`,{className:`all-projects-modal-container`,onClick:e=>e.stopPropagation(),children:[(0,R.jsxs)(`div`,{className:`all-projects-modal-header`,children:[(0,R.jsx)(`div`,{children:(0,R.jsxs)(`h3`,{style:{fontSize:`clamp(1.35rem, 2.5vw, 1.75rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.02em`,margin:0},children:[`All Projects (`,c.length,`)`]})}),(0,R.jsx)(`button`,{onClick:()=>o(!1),className:`all-projects-modal-close-btn`,"aria-label":`Close directory modal`,children:(0,R.jsx)(w,{size:20})})]}),(0,R.jsx)(`div`,{className:`all-projects-modal-grid`,children:c.map(e=>p(e,`modal-${e.id}`,!0))})]})}),document.body),n&&co[n]&&(0,R.jsx)(eo,{caseStudy:co[n],onClose:()=>r(null),onOpenDemo:e=>{r(null),t(e)}}),e&&(0,R.jsx)(Ya,{demoType:e,onClose:()=>t(null)}),(0,R.jsx)(`style`,{children:`
        /* ── HORIZONTAL SCROLL CAROUSEL (Main Page) ── */
        .projects-scroll-container {
          width: 100%;
          overflow-x: auto;
          position: relative;
          padding: 8px 0 24px 0;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
          mask-image: linear-gradient(to right, transparent, black 3%, black 97%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 3%, black 97%, transparent);
        }

        .projects-scroll-container::-webkit-scrollbar {
          display: none;
        }

        .projects-scroll-track {
          display: flex;
          gap: 24px;
          width: max-content;
          will-change: transform;
          animation: marqueeProjectsScroll 65s linear infinite;
          padding: 6px 20px;
        }

        .projects-scroll-container:hover .projects-scroll-track {
          animation-play-state: paused;
        }

        @keyframes marqueeProjectsScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        /* ── PROJECT CARD BASE ── */
        .project-card-item {
          background: #FFFFFF;
          border: 1px solid rgba(228, 228, 231, 0.9);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 18px rgba(9, 9, 11, 0.04);
          transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        .project-card-marquee-item {
          width: 350px;
          min-width: 350px;
          flex-shrink: 0;
        }

        .project-card-modal-item {
          width: 100%;
          min-width: unset;
        }

        .project-card-item:hover {
          transform: translateY(-6px);
          border-color: rgba(24, 24, 27, 0.35);
          box-shadow: 0 16px 36px rgba(24, 24, 27, 0.14);
        }

        /* ── CARD IMAGE BANNER (GUARANTEED VISIBLE) ── */
        .project-card-banner {
          position: relative;
          height: 185px;
          width: 100%;
          overflow: hidden;
          background: #F4F4F5;
          border-bottom: 1px solid rgba(228, 228, 231, 0.85);
          display: block;
        }

        .project-card-banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-card-item:hover .project-card-banner-img {
          transform: scale(1.05);
        }

        .project-card-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(9, 9, 11, 0.88);
          backdrop-filter: blur(8px);
          color: #D4D4D8;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 3px 9px;
          border-radius: 999px;
          font-family: var(--font-display);
          letter-spacing: 0.05em;
          border: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 2;
        }

        /* ── CARD BODY ── */
        .project-card-body {
          padding: 18px 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .project-card-category {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          font-size: 0.68rem;
          font-weight: 800;
          color: #0d9488;
          background: rgba(24, 24, 27, 0.1);
          border: 1px solid rgba(24, 24, 27, 0.25);
          padding: 2.5px 8.5px;
          border-radius: 999px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-family: var(--font-display);
          margin-bottom: 2px;
        }

        .project-card-title {
          font-size: 1.08rem;
          font-weight: 800;
          color: #09090B;
          letter-spacing: -0.02em;
          line-height: 1.32;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .project-card-desc {
          color: #3F3F46;
          font-size: 0.84rem;
          line-height: 1.5;
          margin: 0;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .project-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-top: 6px;
        }

        .project-card-tag-pill {
          font-size: 0.68rem;
          font-weight: 600;
          color: #27272A;
          background: #F4F4F5;
          border: 1px solid rgba(228, 228, 231, 0.85);
          padding: 3px 8px;
          border-radius: 6px;
          font-family: var(--font-display);
        }

        /* ── CARD FOOTER ── */
        .project-card-footer {
          padding: 12px 18px;
          background: #F4F4F5;
          border-top: 1px solid rgba(228, 228, 231, 0.85);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        /* ── VIEW ALL PROJECTS MODAL STYLES ── */
        .all-projects-modal-backdrop {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          background: rgba(9, 9, 11, 0.72) !important;
          backdrop-filter: blur(12px) !important;
          -webkit-backdrop-filter: blur(12px) !important;
          z-index: 9999999 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 24px !important;
          animation: modalFadeIn 0.2s ease-out;
        }

        .all-projects-modal-container {
          background: #F4F4F5 !important;
          border: 1px solid rgba(228, 228, 231, 0.9) !important;
          border-radius: 24px !important;
          max-width: 1200px !important;
          width: 100% !important;
          max-height: 90vh !important;
          display: flex !important;
          flex-direction: column !important;
          overflow: hidden !important;
          box-shadow: 0 30px 80px rgba(9, 9, 11, 0.25) !important;
          animation: modalSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        .all-projects-modal-header {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          padding: 20px 28px !important;
          background: #FFFFFF !important;
          border-bottom: 1px solid rgba(228, 228, 231, 0.85) !important;
          flex-shrink: 0 !important;
        }

        .all-projects-modal-close-btn {
          background: #F4F4F5 !important;
          border: 1px solid rgba(228, 228, 231, 0.8) !important;
          border-radius: 50% !important;
          width: 38px !important;
          height: 38px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          color: #09090B !important;
          cursor: pointer !important;
          transition: all 0.2s ease !important;
        }

        .all-projects-modal-close-btn:hover {
          background: #09090B !important;
          color: #FFFFFF !important;
          transform: rotate(90deg) !important;
        }

        /* Responsive, Balanced Downward Flowing Grid in Modal */
        .all-projects-modal-grid {
          padding: 26px 28px !important;
          overflow-y: auto !important;
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          grid-auto-rows: max-content !important;
          grid-template-rows: none !important;
          align-items: start !important;
          gap: 22px !important;
          -webkit-overflow-scrolling: touch !important;
          scrollbar-width: thin !important;
          scrollbar-color: #18181B #F4F4F5 !important;
        }

        @media (max-width: 1060px) {
          .all-projects-modal-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 18px !important;
          }
        }

        @media (max-width: 680px) {
          .all-projects-modal-backdrop {
            padding: 12px !important;
          }
          .all-projects-modal-container {
            max-height: 94vh !important;
            border-radius: 18px !important;
          }
          .all-projects-modal-header {
            padding: 14px 18px !important;
          }
          .all-projects-modal-grid {
            padding: 16px 14px !important;
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .project-card-marquee-item {
            width: 300px;
            min-width: 300px;
          }
          .project-card-banner {
            height: 165px;
          }
          .project-card-body {
            padding: 14px 16px;
          }
          .project-card-footer {
            padding: 10px 14px;
          }
        }
      `})]})}var uo=[{id:1,title:`SLIATE HNDIT Industry Exposure Visit – 99x`,category:`Industry Exposure Visit`,organization:`99x`,role:`Student Representative & Active Participant`,date:`2026`,location:`Colombo, Sri Lanka`,contribution:`Represented SLIATE HNDIT batch, participated in interactive Q&A sessions on automated testing frameworks, and analyzed 99x enterprise QA deployment models.`,outcome:`Gained practical understanding of automated testing pipelines (Selenium/Cypress), continuous integration (CI/CD), and Quality Assurance standards in commercial software products.`,tags:[`Quality Engineering`,`Test Automation`,`QA Standards`,`Agile Operations`,`CI/CD Pipelines`],images:[`/assets/99xvisit1-COQNal2x.jpg`,`/assets/99xvisit2-CDjSEtU7.jpg`]},{id:2,title:`Sri Lanka FinTech Summit 2025`,category:`Industry Conference & Summit`,organization:`FinTech Forum Sri Lanka / ICTA / Ministry of Digital Economy`,role:`Academic & FinTech Researcher`,date:`2025`,location:`BMICH, Colombo`,contribution:`Engaged with Sri Lankan and global FinTech leaders and digital banking professionals, gaining insights into credit scoring, digital payments, financial innovation, and emerging banking technologies.`,outcome:`Enhanced understanding of global FinTech trends, digital finance, financial inclusion, and bank–FinTech collaboration.`,tags:[`FinTech`,`Blockchain`,`AI Driven Finance`,`Cyber Security`,`Digital Banking`,`Financial Inclusion`],images:[`/assets/fintech1-cUOsJp6M.jpg`,`/assets/fintech4-BDE4QjlH.jpg`,`/assets/fintech2-BKfPNg0r.jpg`,`/assets/fintech3-Cm9OH3dQ.jpg`,`/assets/fintech5-yr3zdQ1Y.jpg`]}];function fo(){let[e]=(0,I.useState)(uo),[t,n]=(0,I.useState)({}),r=e=>{n(t=>({...t,[e]:!t[e]}))},[o,s]=(0,I.useState)(null),[c,l]=(0,I.useState)(1);(0,I.useEffect)(()=>()=>{document.body.style.overflow=`auto`,document.body.classList.remove(`lightbox-open`)},[]),(0,I.useEffect)(()=>{let e=e=>{o&&(e.key===`Escape`?p():e.key===`ArrowRight`?m():e.key===`ArrowLeft`&&h())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[o]);let f=(e,t,n=0)=>{s({title:e,images:t,currentIndex:n}),l(1),document.body.style.overflow=`hidden`,document.body.classList.add(`lightbox-open`)},p=()=>{s(null),l(1),document.body.style.overflow=`auto`,document.body.classList.remove(`lightbox-open`)},m=()=>{o&&(s(e=>({...e,currentIndex:(e.currentIndex+1)%e.images.length})),l(1))},h=()=>{o&&(s(e=>({...e,currentIndex:(e.currentIndex-1+e.images.length)%e.images.length})),l(1))},g=()=>l(e=>Math.min(e+.5,3)),_=()=>{c<=1?p():l(e=>Math.max(e-.5,1))},v=e=>e.images&&Array.isArray(e.images)&&e.images.length>0?e.images.filter(Boolean):e.image?[e.image]:[];return(0,R.jsxs)(`section`,{id:`activities`,className:`section section-light`,style:{position:`relative`},children:[(0,R.jsxs)(`div`,{className:`container`,children:[(0,R.jsx)(`div`,{style:{marginBottom:`44px`},children:(0,R.jsx)(`h2`,{style:{fontSize:`clamp(2.2rem, 4.5vw, 3.4rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.03em`,lineHeight:1.15,margin:0},children:`Extracurricular Activities`})}),(0,R.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(min(100%, 340px), 1fr))`,gap:`24px`,alignItems:`start`},children:e.map(e=>{let n=v(e),i=n.length,o=!!t[e.id];return(0,R.jsxs)(`div`,{className:`card-flat-light`,style:{padding:`24px`,display:`flex`,flexDirection:`column`,gap:`16px`,borderRadius:`16px`,height:`auto`},children:[i>0&&(0,R.jsx)(`div`,{style:{borderRadius:`12px`,overflow:`hidden`,border:`1px solid var(--color-border)`,background:`var(--color-bg)`},children:i===1?(0,R.jsxs)(`div`,{onClick:()=>f(e.title,n,0),style:{height:`200px`,position:`relative`,cursor:`zoom-in`,overflow:`hidden`},className:`photo-hover-container`,children:[(0,R.jsx)(`img`,{src:n[0],alt:e.title,loading:`lazy`,decoding:`async`,style:{width:`100%`,height:`100%`,objectFit:`cover`,transition:`transform 0.4s ease`}}),(0,R.jsx)(`div`,{style:{position:`absolute`,inset:0,background:`rgba(11, 12, 14, 0.4)`,display:`flex`,alignItems:`center`,justifyContent:`center`,opacity:0,transition:`opacity 0.2s ease`},className:`hover-overlay`,children:(0,R.jsxs)(`div`,{style:{background:`#18181B`,padding:`8px 16px`,borderRadius:`999px`,color:`#fff`,display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`0.8rem`,fontWeight:700,fontFamily:`var(--font-display)`,boxShadow:`0 4px 14px rgba(24, 24, 27, 0.4)`},children:[(0,R.jsx)(j,{size:14}),` Zoom Photo`]})})]}):i===2?(0,R.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`4px`,height:`180px`},children:n.map((t,r)=>(0,R.jsx)(`div`,{onClick:()=>f(e.title,n,r),style:{position:`relative`,cursor:`zoom-in`,height:`100%`,overflow:`hidden`},children:(0,R.jsx)(`img`,{src:t,alt:`${e.title} ${r+1}`,loading:`lazy`,decoding:`async`,style:{width:`100%`,height:`100%`,objectFit:`cover`,transition:`transform 0.3s ease`}})},r))}):(0,R.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`2fr 1fr`,gap:`4px`,height:`210px`},children:[(0,R.jsx)(`div`,{onClick:()=>f(e.title,n,0),style:{position:`relative`,cursor:`zoom-in`,height:`100%`,overflow:`hidden`},children:(0,R.jsx)(`img`,{src:n[0],alt:`${e.title} main`,loading:`lazy`,decoding:`async`,style:{width:`100%`,height:`100%`,objectFit:`cover`,transition:`transform 0.3s ease`}})}),(0,R.jsxs)(`div`,{style:{display:`grid`,gridTemplateRows:`1fr 1fr`,gap:`4px`,height:`100%`},children:[(0,R.jsx)(`div`,{onClick:()=>f(e.title,n,1),style:{position:`relative`,cursor:`zoom-in`,overflow:`hidden`},children:(0,R.jsx)(`img`,{src:n[1],alt:`${e.title} 2`,loading:`lazy`,decoding:`async`,style:{width:`100%`,height:`100%`,objectFit:`cover`}})}),(0,R.jsxs)(`div`,{onClick:()=>f(e.title,n,2),style:{position:`relative`,cursor:`zoom-in`,overflow:`hidden`},children:[(0,R.jsx)(`img`,{src:n[2],alt:`${e.title} 3`,loading:`lazy`,decoding:`async`,style:{width:`100%`,height:`100%`,objectFit:`cover`}}),i>3&&(0,R.jsxs)(`div`,{style:{position:`absolute`,inset:0,background:`rgba(11, 12, 14, 0.75)`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#fff`,fontWeight:800,fontSize:`0.95rem`,backdropFilter:`blur(2px)`,fontFamily:`var(--font-display)`},children:[`+`,i-2,` More`]})]})]})]})}),(0,R.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,flexWrap:`wrap`,gap:`8px`},children:[(0,R.jsx)(`span`,{style:{fontSize:`0.74rem`,fontWeight:700,color:`var(--color-accent)`,background:`var(--color-accent-subtle)`,border:`1px solid var(--color-border)`,padding:`4px 10px`,borderRadius:`999px`,fontFamily:`var(--font-display)`},children:e.category}),(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,color:`var(--color-text-muted)`,fontSize:`0.8rem`,fontWeight:600},children:[(0,R.jsx)(T,{size:13}),(0,R.jsx)(`span`,{children:e.date})]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`h3`,{style:{fontSize:`1.2rem`,fontWeight:800,color:`var(--color-text-primary)`,marginBottom:`8px`,lineHeight:`1.3`,letterSpacing:`-0.02em`},children:e.title}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`,color:`var(--color-text-muted)`,fontSize:`0.86rem`},children:[e.organization&&(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`6px`},children:[(0,R.jsx)(u,{size:15,style:{color:`var(--color-accent)`,flexShrink:0,marginTop:`2px`}}),(0,R.jsx)(`span`,{style:{lineHeight:1.35},children:e.organization})]}),e.location&&(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`},children:[(0,R.jsx)(O,{size:15,style:{color:`var(--color-accent)`,flexShrink:0}}),(0,R.jsx)(`span`,{children:e.location})]})]})]}),(0,R.jsxs)(`button`,{type:`button`,onClick:()=>r(e.id),className:`activity-details-toggle-btn`,"aria-expanded":o,children:[(0,R.jsx)(`span`,{children:o?`Show Less`:`See More Details`}),o?(0,R.jsx)(a,{size:15}):(0,R.jsx)(E,{size:15})]}),o&&(0,R.jsxs)(`div`,{className:`activity-expanded-details`,children:[(e.contribution||e.role)&&(0,R.jsxs)(`div`,{className:`activity-details-box contribution-box`,children:[(0,R.jsx)(`strong`,{className:`activity-box-label`,children:`Role & Contribution:`}),e.role&&(0,R.jsx)(`div`,{className:`activity-role-pill`,children:e.role}),e.contribution&&(0,R.jsx)(`p`,{className:`activity-box-text`,children:e.contribution})]}),e.outcome&&(0,R.jsxs)(`div`,{className:`activity-details-box outcome-box`,children:[(0,R.jsx)(`strong`,{className:`activity-box-label outcome-label`,children:`Key Outcome:`}),(0,R.jsx)(`p`,{className:`activity-box-text outcome-text`,children:e.outcome})]}),e.tags&&e.tags.length>0&&(0,R.jsx)(`div`,{className:`activity-details-tags`,children:e.tags.map((e,t)=>(0,R.jsx)(`span`,{className:`activity-tag-chip`,children:e},t))})]})]},e.id)})})]}),o&&(0,L.createPortal)((0,R.jsxs)(`div`,{className:`activities-lightbox-overlay`,style:{position:`fixed`,inset:0,zIndex:999999999,background:`rgba(5, 7, 12, 0.97)`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,display:`flex`,flexDirection:`column`,justifyContent:`space-between`,padding:`20px`,animation:`modalFadeIn 0.2s ease`},onClick:p,children:[(0,R.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,width:`100%`,maxWidth:`1200px`,margin:`0 auto`,zIndex:10},onClick:e=>e.stopPropagation(),children:[(0,R.jsxs)(`div`,{style:{color:`#FFFFFF`,fontWeight:800,fontSize:`1.1rem`,fontFamily:`var(--font-display)`},children:[o.title,` `,(0,R.jsxs)(`span`,{style:{color:`#D4D4D8`,fontSize:`0.9rem`,fontWeight:700},children:[`(`,o.currentIndex+1,`/`,o.images.length,`)`]})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,gap:`8px`},children:[(0,R.jsx)(`button`,{onClick:g,style:po,title:`Zoom In`,children:(0,R.jsx)(M,{size:18})}),(0,R.jsx)(`button`,{onClick:_,style:po,title:`Zoom Out`,children:(0,R.jsx)(k,{size:18})}),(0,R.jsx)(`button`,{onClick:p,style:{...po,background:`rgba(255, 255, 255, 0.15)`,borderColor:`rgba(255, 255, 255, 0.3)`,color:`#FFFFFF`},title:`Close`,children:(0,R.jsx)(w,{size:18})})]})]}),(0,R.jsxs)(`div`,{style:{position:`relative`,flex:1,display:`flex`,alignItems:`center`,justifyContent:`center`,overflow:`hidden`},children:[o.images.length>1&&(0,R.jsx)(`button`,{onClick:e=>{e.stopPropagation(),h()},style:{...mo,left:`20px`},"aria-label":`Previous image`,children:(0,R.jsx)(d,{size:26})}),(0,R.jsx)(`div`,{onClick:e=>e.stopPropagation(),style:{maxWidth:`90vw`,maxHeight:`75vh`,display:`flex`,alignItems:`center`,justifyContent:`center`,overflow:`auto`},children:(0,R.jsx)(`img`,{src:o.images[o.currentIndex],alt:o.title,style:{maxWidth:`100%`,maxHeight:`75vh`,objectFit:`contain`,borderRadius:`10px`,boxShadow:`0 20px 50px rgba(0, 0, 0, 0.7)`,transform:`scale(${c})`,transition:`transform 0.2s ease`,cursor:c>1?`zoom-out`:`zoom-in`},onClick:e=>{e.stopPropagation(),l(c===1?1.5:1)},title:c>1?`Click to zoom out`:`Click to zoom in`})}),o.images.length>1&&(0,R.jsx)(`button`,{onClick:e=>{e.stopPropagation(),m()},style:{...mo,right:`20px`},"aria-label":`Next image`,children:(0,R.jsx)(i,{size:26})})]}),(0,R.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,zIndex:10},children:(0,R.jsxs)(`button`,{onClick:p,className:`btn-orange`,style:{padding:`8px 24px`,fontSize:`0.88rem`},children:[(0,R.jsx)(w,{size:16}),(0,R.jsx)(`span`,{children:`Close Gallery`})]})})]}),document.body),(0,R.jsx)(`style`,{children:`
        .photo-hover-container:hover .hover-overlay {
          opacity: 1 !important;
        }
        .photo-hover-container:hover img {
          transform: scale(1.04);
        }

        /* See More Details Toggle Button */
        .activity-details-toggle-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 10px 16px;
          border-radius: 12px;
          font-size: 0.86rem;
          font-weight: 700;
          font-family: var(--font-display);
          color: #18181B;
          background: rgba(24, 24, 27, 0.08);
          border: 1px solid rgba(24, 24, 27, 0.22);
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          margin-top: 4px;
        }

        .activity-details-toggle-btn:hover {
          background: rgba(24, 24, 27, 0.16);
          border-color: #18181B;
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(24, 24, 27, 0.16);
        }

        [data-theme="dark"] .activity-details-toggle-btn {
          color: #D4D4D8;
          background: rgba(24, 24, 27, 0.14);
          border-color: #27272A;
        }

        [data-theme="dark"] .activity-details-toggle-btn:hover {
          background: rgba(24, 24, 27, 0.25);
          border-color: #D4D4D8;
          box-shadow: 0 4px 16px rgba(24, 24, 27, 0.25);
        }

        /* Expanded Details Section */
        .activity-expanded-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-top: 14px;
          border-top: 1px dashed var(--color-border);
          animation: detailsFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes detailsFadeIn {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .activity-details-box {
          padding: 12px 14px;
          border-radius: 10px;
          font-size: 0.86rem;
        }

        .contribution-box {
          background: var(--color-bg-alt);
          border-left: 3.5px solid var(--color-accent);
        }

        .outcome-box {
          background: rgba(24, 24, 27, 0.08);
          border: 1px solid rgba(24, 24, 27, 0.2);
          border-left: 3.5px solid #18181B;
        }

        [data-theme="dark"] .outcome-box {
          background: rgba(24, 24, 27, 0.12);
          border-color: #27272A;
          border-left-color: #18181B;
        }

        .activity-box-label {
          display: block;
          font-size: 0.76rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin-bottom: 4px;
          font-family: var(--font-display);
          color: var(--color-text-primary);
        }

        .outcome-label {
          color: #27272A;
        }

        [data-theme="dark"] .outcome-label {
          color: #D4D4D8;
        }

        .activity-role-pill {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          color: #18181B;
          background: rgba(24, 24, 27, 0.1);
          border: 1px solid rgba(24, 24, 27, 0.22);
          padding: 2px 8px;
          border-radius: 6px;
          margin-bottom: 6px;
          font-family: var(--font-display);
        }

        [data-theme="dark"] .activity-role-pill {
          color: #D4D4D8;
          background: rgba(24, 24, 27, 0.18);
          border-color: #27272A;
        }

        .activity-box-text {
          margin: 0;
          font-size: 0.86rem;
          line-height: 1.55;
          color: var(--color-text-secondary);
        }

        .outcome-text {
          color: var(--color-text-primary);
          font-weight: 500;
        }

        .activity-details-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding-top: 4px;
        }

        .activity-tag-chip {
          font-size: 0.73rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          background: var(--color-bg-alt);
          border: 1px solid var(--color-border);
          padding: 3px 8px;
          border-radius: 6px;
          font-family: var(--font-display);
          transition: all 0.2s ease;
        }

        .activity-tag-chip:hover {
          border-color: var(--color-accent);
          color: var(--color-accent);
          transform: translateY(-1px);
        }
      `})]})}var po={background:`rgba(255, 255, 255, 0.08)`,border:`1px solid rgba(255, 255, 255, 0.15)`,color:`#ffffff`,width:`38px`,height:`38px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,transition:`all 0.2s ease`},mo={position:`absolute`,top:`50%`,transform:`translateY(-50%)`,background:`rgba(11, 12, 14, 0.85)`,border:`1px solid rgba(255, 255, 255, 0.2)`,color:`#ffffff`,width:`46px`,height:`46px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,zIndex:20,backdropFilter:`blur(8px)`,boxShadow:`0 8px 24px rgba(0,0,0,0.5)`,transition:`all 0.2s ease`},ho=`@rashmindaluvihare`,go=`https://medium.com/@rashmindaluvihare`,_o=`https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/${ho}`,vo=[{title:`When Digital Payments Don’t Match: Understanding Payment Reconciliation`,pubDate:`2026-10-09 10:17:00`,link:`https://medium.com/@rashmindaluvihare/when-digital-payments-dont-match-understanding-payment-reconciliation-d04d48a9de9b`,thumbnail:`/payment_reconciliation.png`},{title:`How E-Wallets Work: The Role of Tokenization in Digital Payments`,pubDate:`2026-09-21 12:08:14`,link:`https://medium.com/@rashmindaluvihare/how-e-wallets-work-the-role-of-tokenization-in-digital-payments-029e24889091`,thumbnail:`/ewallet_tokenization.png`},{title:`Business Process Reengineering vs. Continuous Improvement`,pubDate:`2026-09-13 13:10:01`,link:`https://medium.com/@rashmindaluvihare/business-process-reengineering-vs-continuous-improvement-22ebf5bbf0b1`,thumbnail:`/bpr_vs_ci.png`}];function yo(){let[e,t]=(0,I.useState)(vo),[n,r]=(0,I.useState)(!0),[a,o]=(0,I.useState)(0),s=(0,I.useRef)(null),l=()=>{if(s.current){let t=s.current,n=t.offsetWidth*.8,r=Math.round(t.scrollLeft/(n||1));o(Math.min(Math.max(r,0),e.length-1))}},u=()=>{s.current&&s.current.scrollBy({left:-290,behavior:`smooth`})},f=()=>{s.current&&s.current.scrollBy({left:290,behavior:`smooth`})},p=e=>{if(s.current){let t=s.current.querySelectorAll(`.blog-card-slot`);t[e]&&t[e].scrollIntoView({behavior:`smooth`,inline:`start`,block:`nearest`})}},m=e=>{let t=(e.title||``).toLowerCase();if(t.includes(`reconciliation`)||t.includes(`match`))return`/payment_reconciliation.png`;if(t.includes(`tokenization`)||t.includes(`wallet`))return`/ewallet_tokenization.png`;if(e.thumbnail&&e.thumbnail.trim()!==``)return e.thumbnail;let n=(e.content||e.description||``).match(/<img[^>]+src="([^">]+)"/);return n&&n[1]?n[1]:`/bpr_vs_ci.png`};return(0,I.useEffect)(()=>{let e=!0;return(async()=>{try{let n=await(await fetch(_o)).json();if(n.status===`ok`&&Array.isArray(n.items)&&n.items.length>0){let r=n.items.map(e=>({title:e.title,pubDate:e.pubDate,link:e.link?e.link.split(`?`)[0]:``,thumbnail:m(e)})),i=new Map;r.forEach(e=>{let t=e.title.toLowerCase().trim();i.set(t,e)}),vo.forEach(e=>{let t=e.title.toLowerCase().trim();i.has(t)||i.set(t,e)});let a=Array.from(i.values());a.sort((e,t)=>new Date(t.pubDate)-new Date(e.pubDate)),e&&t(a)}}catch(e){console.warn(`Could not fetch Medium RSS feed live, using cached data.`,e)}finally{e&&r(!1)}})(),()=>{e=!1}},[]),(0,R.jsxs)(`section`,{id:`blogs`,className:`section section-white`,style:{position:`relative`,overflow:`hidden`,padding:`clamp(60px, 8vw, 95px) 0`},children:[(0,R.jsx)(`div`,{className:`container`,children:(0,R.jsxs)(`div`,{className:`blog-inner-container`,children:[(0,R.jsxs)(`div`,{className:`blog-header-row`,children:[(0,R.jsx)(`h2`,{className:`blog-header-title`,children:`Blogs`}),(0,R.jsxs)(`div`,{className:`blog-header-actions`,children:[(0,R.jsxs)(`div`,{className:`blog-mobile-nav-buttons`,children:[(0,R.jsx)(`button`,{type:`button`,onClick:u,"aria-label":`Previous blog article`,className:`blog-nav-arrow-btn`,children:(0,R.jsx)(d,{size:16})}),(0,R.jsx)(`button`,{type:`button`,onClick:f,"aria-label":`Next blog article`,className:`blog-nav-arrow-btn`,children:(0,R.jsx)(i,{size:16})})]}),(0,R.jsxs)(`a`,{href:go,target:`_blank`,rel:`noopener noreferrer`,className:`blog-view-all-link`,children:[(0,R.jsx)(`span`,{children:`View all`}),(0,R.jsx)(c,{size:15})]})]})]}),(0,R.jsx)(`div`,{ref:s,onScroll:l,className:`blog-cards-grid`,children:e.map((e,t)=>(0,R.jsxs)(`article`,{className:`blog-card-slot`,children:[(0,R.jsx)(`a`,{href:e.link,target:`_blank`,rel:`noopener noreferrer`,className:`blog-slot-banner`,"aria-label":e.title,children:(0,R.jsx)(`img`,{src:e.thumbnail,alt:e.title,className:`blog-slot-img`,loading:`lazy`,decoding:`async`,onError:t=>{if(t.currentTarget.onerror=null,e.localFallback){t.currentTarget.src=e.localFallback;return}let n=(e.title||``).toLowerCase();n.includes(`reconciliation`)||n.includes(`match`)?t.currentTarget.src=`/payment_reconciliation.png`:n.includes(`tokenization`)||n.includes(`wallet`)?t.currentTarget.src=`/ewallet_tokenization.png`:t.currentTarget.src=`/bpr_vs_ci.png`}})}),(0,R.jsxs)(`div`,{className:`blog-slot-body`,children:[(0,R.jsx)(`h3`,{className:`blog-slot-title`,children:(0,R.jsx)(`a`,{href:e.link,target:`_blank`,rel:`noopener noreferrer`,className:`blog-slot-title-link`,children:e.title})}),(0,R.jsx)(`div`,{className:`blog-slot-footer`,children:(0,R.jsxs)(`a`,{href:e.link,target:`_blank`,rel:`noopener noreferrer`,className:`blog-slot-action-btn`,children:[(0,R.jsx)(`span`,{children:`Read Story`}),(0,R.jsx)(c,{size:14,className:`blog-slot-arrow`})]})})]})]},t))}),(0,R.jsx)(`div`,{className:`blog-mobile-indicators`,children:e.map((e,t)=>(0,R.jsx)(`button`,{type:`button`,onClick:()=>p(t),"aria-label":`Go to article ${t+1}`,className:`blog-dot ${a===t?`active`:``}`},t))})]})}),(0,R.jsx)(`style`,{children:`
        /* Inner Container - Full width matching container (1240px) */
        .blog-inner-container {
          width: 100%;
          margin: 0 auto;
        }

        /* Header Row */
        .blog-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
        }

        .blog-header-title {
          font-size: clamp(2.1rem, 4vw, 3.2rem);
          font-weight: 900;
          color: var(--color-text-primary);
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin: 0;
          font-family: var(--font-display);
        }

        .blog-view-all-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #18181B;
          font-size: 0.92rem;
          font-weight: 700;
          text-decoration: none;
          padding: 6px 0;
          white-space: nowrap;
          transition: gap 0.2s ease, color 0.2s ease;
          font-family: var(--font-display);
        }

        .blog-view-all-link:hover {
          color: #27272A;
          gap: 9px;
        }

        /* ── HORIZONTAL CARD SLOTS GRID ── */
        .blog-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          width: 100%;
        }

        /* Individual Card Slot */
        .blog-card-slot {
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
          border: 1px solid rgba(228, 228, 231, 0.95);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(9, 9, 11, 0.04);
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          height: 100%;
        }

        .blog-card-slot:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 36px rgba(24, 24, 27, 0.14);
          border-color: rgba(24, 24, 27, 0.45);
        }

        /* Top Thumbnail Banner */
        .blog-slot-banner {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9.5;
          background: #111114;
          overflow: hidden;
          display: block;
        }

        .blog-slot-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .blog-card-slot:hover .blog-slot-img {
          transform: scale(1.06);
        }

        /* Card Slot Content Body */
        .blog-slot-body {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px 24px 24px;
          flex: 1;
          gap: 20px;
        }

        /* Title */
        .blog-slot-title {
          font-size: 1.16rem;
          font-weight: 800;
          line-height: 1.4;
          margin: 0;
          letter-spacing: -0.02em;
          font-family: var(--font-display);
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 4.2em;
        }

        .blog-slot-title-link {
          color: #09090B;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .blog-slot-title-link:hover {
          color: #18181B;
        }

        /* Footer Action */
        .blog-slot-footer {
          display: flex;
          align-items: center;
          margin-top: auto;
        }

        .blog-slot-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #18181B;
          font-size: 0.92rem;
          font-weight: 700;
          text-decoration: none;
          transition: gap 0.2s ease, color 0.2s ease;
          font-family: var(--font-display);
          width: fit-content;
        }

        .blog-slot-action-btn:hover {
          color: #27272A;
          gap: 10px;
        }

        .blog-slot-arrow {
          transition: transform 0.2s ease;
        }

        .blog-slot-action-btn:hover .blog-slot-arrow {
          transform: translateX(3px);
        }

        /* Dark Mode Overrides */
        [data-theme="dark"] .blog-header-title {
          color: #F4F4F5 !important;
        }

        [data-theme="dark"] .blog-view-all-link {
          color: #D4D4D8 !important;
        }

        [data-theme="dark"] .blog-view-all-link:hover {
          color: #F4F4F5 !important;
        }

        [data-theme="dark"] .blog-card-slot {
          background: #141417 !important;
          border-color: #27272A !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;
        }

        [data-theme="dark"] .blog-card-slot:hover {
          border-color: #18181B !important;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55), 0 0 24px rgba(24, 24, 27, 0.18) !important;
        }

        [data-theme="dark"] .blog-slot-banner {
          background: #09090B !important;
        }

        [data-theme="dark"] .blog-slot-title-link {
          color: #F4F4F5 !important;
        }

        [data-theme="dark"] .blog-slot-title-link:hover {
          color: #D4D4D8 !important;
        }

        [data-theme="dark"] .blog-slot-action-btn {
          color: #D4D4D8 !important;
        }

        [data-theme="dark"] .blog-slot-action-btn:hover {
          color: #F4F4F5 !important;
        }

        /* ── HEADER ACTIONS & CONTROLS ── */
        .blog-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .blog-mobile-nav-buttons {
          display: none;
          align-items: center;
          gap: 6px;
        }

        .blog-nav-arrow-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid rgba(228, 228, 231, 0.95);
          color: #09090B;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(9, 9, 11, 0.05);
        }

        [data-theme="dark"] .blog-nav-arrow-btn {
          background: #1C1C21;
          border-color: #27272A;
          color: #F4F4F5;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        .blog-nav-arrow-btn:active {
          transform: scale(0.92);
          background: #18181B;
          color: #FFFFFF;
          border-color: #18181B;
        }

        /* ── MOBILE CAROUSEL DOT INDICATORS ── */
        .blog-mobile-indicators {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 14px;
        }

        .blog-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          border: none;
          background: rgba(148, 163, 184, 0.35);
          cursor: pointer;
          padding: 0;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .blog-dot.active {
          width: 24px;
          background: #18181B;
          box-shadow: 0 0 10px rgba(24, 24, 27, 0.6);
        }

        /* ── RESPONSIVE BREAKPOINTS ── */
        @media (max-width: 1024px) {
          .blog-cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        /* Mobile View: Smooth Horizontal Touch Carousel (No vertical stack) */
        @media (max-width: 768px) {
          .blog-header-row {
            margin-bottom: 20px;
          }

          .blog-mobile-nav-buttons {
            display: flex;
          }

          .blog-mobile-indicators {
            display: flex;
          }

          .blog-cards-grid {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            scroll-snap-type: x mandatory !important;
            -webkit-overflow-scrolling: touch !important;
            gap: 16px !important;
            padding: 8px 16px 20px 16px !important;
            margin-left: -16px !important;
            margin-right: -16px !important;
            scroll-padding: 0 16px !important;
            scrollbar-width: none;
          }

          .blog-cards-grid::-webkit-scrollbar {
            display: none;
          }

          .blog-card-slot {
            flex: 0 0 85% !important;
            max-width: 320px !important;
            min-width: 270px !important;
            scroll-snap-align: start !important;
            height: auto !important;
            display: flex !important;
            flex-direction: column !important;
          }

          .blog-slot-body {
            padding: 18px 20px 20px !important;
          }

          .blog-slot-title {
            font-size: 1.05rem !important;
            min-height: auto !important;
          }
        }
      `})]})}var bo=1e3,xo=1001,So=1002,Co=1003,wo=1004,To=1005,Eo=1006,Do=1007,Oo=1008,ko=1009,Ao=1010,jo=1011,Mo=1012,No=1013,Po=1014,Fo=1015,Io=1016,Lo=1017,Ro=1018,zo=1020,Bo=35902,Vo=35899,Ho=1021,Uo=1022,Wo=1023,Go=1026,Ko=1027,qo=1028,Jo=1029,Yo=1030,Xo=1031,Zo=1033,Qo=33776,$o=33777,es=33778,ts=33779,ns=35840,rs=35841,is=35842,as=35843,os=36196,ss=37492,cs=37496,ls=37488,us=37489,ds=37490,fs=37491,ps=37808,ms=37809,hs=37810,gs=37811,_s=37812,vs=37813,ys=37814,bs=37815,xs=37816,Ss=37817,Cs=37818,ws=37819,Ts=37820,Es=37821,Ds=36492,Os=36494,ks=36495,As=36283,js=36284,Ms=36285,Ns=36286,Ps=2300,Fs=2301,Is=2302,Ls=2303,Rs=2400,zs=2401,Bs=2402,Vs=3200,Hs=`srgb`,Us=`srgb-linear`,Ws=`linear`,Gs=`srgb`,Ks=7680,qs=35044,Js=2e3;function Ys(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xs(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Zs(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Qs(){let e=Zs(`canvas`);return e.style.display=`block`,e}var $s={};function ec(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tc(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=tc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function q(...e){e=tc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nc(...e){let t=e.join(` `);t in $s||($s[t]=!0,K(...e))}function rc(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ic={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},ac=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},oc=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sc=Math.PI/180,cc=180/Math.PI;function lc(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(oc[e&255]+oc[e>>8&255]+oc[e>>16&255]+oc[e>>24&255]+`-`+oc[t&255]+oc[t>>8&255]+`-`+oc[t>>16&15|64]+oc[t>>24&255]+`-`+oc[n&63|128]+oc[n>>8&255]+`-`+oc[n>>16&255]+oc[n>>24&255]+oc[r&255]+oc[r>>8&255]+oc[r>>16&255]+oc[r>>24&255]).toLowerCase()}function J(e,t,n){return Math.max(t,Math.min(n,e))}function uc(e,t){return(e%t+t)%t}function dc(e,t,n){return(1-n)*e+n*t}function fc(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function pc(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var mc=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(J(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hc=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(J(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(J(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new Y,_c=new hc,X=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nc(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return nc(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return nc(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new X,yc=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xc(){let e={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Sc(e.r),e.g=Sc(e.g),e.b=Sc(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cc(e.r),e.g=Cc(e.g),e.b=Cc(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ws:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return nc(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return nc(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Us]:{primaries:t,whitePoint:r,transfer:Ws,toXYZ:yc,fromXYZ:bc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Hs},outputColorSpaceConfig:{drawingBufferColorSpace:Hs}},[Hs]:{primaries:t,whitePoint:r,transfer:Gs,toXYZ:yc,fromXYZ:bc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Hs}}}),e}var Z=xc();function Sc(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cc(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wc,Tc=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wc===void 0&&(wc=Zs(`canvas`)),wc.width=e.width,wc.height=e.height;let t=wc.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wc}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Zs(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sc(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sc(t[e]/255)*255):t[e]=Sc(t[e]);return{data:t,width:e.width,height:e.height}}else return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ec=0,Dc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=lc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Oc(r[t].image)):e.push(Oc(r[t]))}else e=Oc(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Oc(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var kc=0,Ac=new Y,jc=class e extends ac{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xo,i=xo,a=Eo,o=Oo,s=Wo,c=ko,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=lc(),this.name=``,this.source=new Dc(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new mc(0,0),this.repeat=new mc(1,1),this.center=new mc(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){K(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bo:e.x-=Math.floor(e.x);break;case xo:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bo:e.y-=Math.floor(e.y);break;case xo:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jc.DEFAULT_IMAGE=null,jc.DEFAULT_MAPPING=300,jc.DEFAULT_ANISOTROPY=1;var Mc=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this.w=J(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this.w=J(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends ac{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Eo,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mc(0,0,e,t),this.scissorTest=!1,this.viewport=new Mc(0,0,e,t),this.textures=[];let r=new jc({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Eo,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Dc(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pc=class extends Nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fc=class extends jc{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Co,this.minFilter=Co,this.wrapR=xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ic=class extends jc{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Co,this.minFilter=Co,this.wrapR=xo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Lc=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Rc.setFromMatrixColumn(e,0).length(),i=1/Rc.setFromMatrixColumn(e,1).length(),a=1/Rc.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bc,e,Vc)}lookAt(e,t,n){let r=this.elements;return Wc.subVectors(e,t),Wc.lengthSq()===0&&(Wc.z=1),Wc.normalize(),Hc.crossVectors(n,Wc),Hc.lengthSq()===0&&(Math.abs(n.z)===1?Wc.x+=1e-4:Wc.z+=1e-4,Wc.normalize(),Hc.crossVectors(n,Wc)),Hc.normalize(),Uc.crossVectors(Wc,Hc),r[0]=Hc.x,r[4]=Uc.x,r[8]=Wc.x,r[1]=Hc.y,r[5]=Uc.y,r[9]=Wc.y,r[2]=Hc.z,r[6]=Uc.z,r[10]=Wc.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Rc.set(r[0],r[1],r[2]).length(),o=Rc.set(r[4],r[5],r[6]).length(),s=Rc.set(r[8],r[9],r[10]).length();i<0&&(a=-a),zc.copy(this);let c=1/a,l=1/o,u=1/s;return zc.elements[0]*=c,zc.elements[1]*=c,zc.elements[2]*=c,zc.elements[4]*=l,zc.elements[5]*=l,zc.elements[6]*=l,zc.elements[8]*=u,zc.elements[9]*=u,zc.elements[10]*=u,t.setFromRotationMatrix(zc),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Js,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Js,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rc=new Y,zc=new Lc,Bc=new Y(0,0,0),Vc=new Y(1,1,1),Hc=new Y,Uc=new Y,Wc=new Y,Gc=new Lc,Kc=new hc,qc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(J(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-J(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(J(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-J(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(J(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-J(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qc.DEFAULT_ORDER=`XYZ`;var Jc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Yc=0,Xc=new Y,Zc=new hc,Qc=new Lc,$c=new Y,el=new Y,tl=new Y,nl=new hc,rl=new Y(1,0,0),il=new Y(0,1,0),al=new Y(0,0,1),ol={type:`added`},sl={type:`removed`},cl={type:`childadded`,child:null},ll={type:`childremoved`,child:null},ul=class e extends ac{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=lc(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new qc,r=new hc,i=new Y(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lc},normalMatrix:{value:new X}}),this.matrix=new Lc,this.matrixWorld=new Lc,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zc.setFromAxisAngle(e,t),this.quaternion.multiply(Zc),this}rotateOnWorldAxis(e,t){return Zc.setFromAxisAngle(e,t),this.quaternion.premultiply(Zc),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(il,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(il,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$c.copy(e):$c.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),el.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qc.lookAt(el,$c,this.up):Qc.lookAt($c,el,this.up),this.quaternion.setFromRotationMatrix(Qc),r&&(Qc.extractRotation(r.matrixWorld),Zc.setFromRotationMatrix(Qc),this.quaternion.premultiply(Zc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(q(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ol),cl.child=e,this.dispatchEvent(cl),cl.child=null):q(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sl),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qc.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ol),cl.child=e,this.dispatchEvent(cl),cl.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,e,tl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,nl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ul.DEFAULT_UP=new Y(0,1,0),ul.DEFAULT_MATRIX_AUTO_UPDATE=!0,ul.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dl=class extends ul{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fl={type:`move`},pl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dl;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hl={h:0,s:0,l:0},gl={h:0,s:0,l:0};function _l(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var vl=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hs){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Z.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Z.workingColorSpace){return this.r=e,this.g=t,this.b=n,Z.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Z.workingColorSpace){if(e=uc(e,1),t=J(t,0,1),n=J(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_l(i,r,e+1/3),this.g=_l(i,r,e),this.b=_l(i,r,e-1/3)}return Z.colorSpaceToWorking(this,r),this}setStyle(e,t=Hs){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hs){let n=ml[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sc(e.r),this.g=Sc(e.g),this.b=Sc(e.b),this}copyLinearToSRGB(e){return this.r=Cc(e.r),this.g=Cc(e.g),this.b=Cc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hs){return Z.workingToColorSpace(yl.copy(this),e),Math.round(J(yl.r*255,0,255))*65536+Math.round(J(yl.g*255,0,255))*256+Math.round(J(yl.b*255,0,255))}getHexString(e=Hs){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Z.workingColorSpace){Z.workingToColorSpace(yl.copy(this),t);let n=yl.r,r=yl.g,i=yl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Z.workingColorSpace){return Z.workingToColorSpace(yl.copy(this),t),e.r=yl.r,e.g=yl.g,e.b=yl.b,e}getStyle(e=Hs){Z.workingToColorSpace(yl.copy(this),e);let t=yl.r,n=yl.g,r=yl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hl),this.setHSL(hl.h+e,hl.s+t,hl.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hl),e.getHSL(gl);let n=dc(hl.h,gl.h,t),r=dc(hl.s,gl.s,t),i=dc(hl.l,gl.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yl=new vl;vl.NAMES=ml;var bl=class extends ul{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qc,this.environmentIntensity=1,this.environmentRotation=new qc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xl=new Y,Sl=new Y,Cl=new Y,wl=new Y,Tl=new Y,El=new Y,Dl=new Y,Ol=new Y,kl=new Y,Al=new Y,jl=new Mc,Ml=new Mc,Nl=new Mc,Pl=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xl.subVectors(e,t),r.cross(xl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xl.subVectors(r,t),Sl.subVectors(n,t),Cl.subVectors(e,t);let a=xl.dot(xl),o=xl.dot(Sl),s=xl.dot(Cl),c=Sl.dot(Sl),l=Sl.dot(Cl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wl)===null?!1:wl.x>=0&&wl.y>=0&&wl.x+wl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wl.x),s.addScaledVector(a,wl.y),s.addScaledVector(o,wl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return jl.setScalar(0),Ml.setScalar(0),Nl.setScalar(0),jl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(jl,i.x),a.addScaledVector(Ml,i.y),a.addScaledVector(Nl,i.z),a}static isFrontFacing(e,t,n,r){return xl.subVectors(n,t),Sl.subVectors(e,t),xl.cross(Sl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xl.subVectors(this.c,this.b),Sl.subVectors(this.a,this.b),xl.cross(Sl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Tl.subVectors(r,n),El.subVectors(i,n),Ol.subVectors(e,n);let s=Tl.dot(Ol),c=El.dot(Ol);if(s<=0&&c<=0)return t.copy(n);kl.subVectors(e,r);let l=Tl.dot(kl),u=El.dot(kl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Tl,a);Al.subVectors(e,i);let f=Tl.dot(Al),p=El.dot(Al);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(El,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Dl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Dl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Tl,a).addScaledVector(El,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fl=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ll.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ll.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ll.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ll):Ll.fromBufferAttribute(r,t),Ll.applyMatrix4(e.matrixWorld),this.expandByPoint(Ll);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ll),Ll.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gl),Kl.subVectors(this.max,Gl),zl.subVectors(e.a,Gl),Bl.subVectors(e.b,Gl),Vl.subVectors(e.c,Gl),Hl.subVectors(Bl,zl),Ul.subVectors(Vl,Bl),Wl.subVectors(zl,Vl);let t=[0,-Hl.z,Hl.y,0,-Ul.z,Ul.y,0,-Wl.z,Wl.y,Hl.z,0,-Hl.x,Ul.z,0,-Ul.x,Wl.z,0,-Wl.x,-Hl.y,Hl.x,0,-Ul.y,Ul.x,0,-Wl.y,Wl.x,0];return!Yl(t,zl,Bl,Vl,Kl)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,zl,Bl,Vl,Kl))?!1:(ql.crossVectors(Hl,Ul),t=[ql.x,ql.y,ql.z],Yl(t,zl,Bl,Vl,Kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ll).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ll).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Il[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Il[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Il[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Il[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Il[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Il[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Il[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Il[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Il),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Il=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ll=new Y,Rl=new Fl,zl=new Y,Bl=new Y,Vl=new Y,Hl=new Y,Ul=new Y,Wl=new Y,Gl=new Y,Kl=new Y,ql=new Y,Jl=new Y;function Yl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Jl.fromArray(e,a);let o=i.x*Math.abs(Jl.x)+i.y*Math.abs(Jl.y)+i.z*Math.abs(Jl.z),s=t.dot(Jl),c=n.dot(Jl),l=r.dot(Jl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Xl=new Y,Zl=new mc,Ql=0,$l=class extends ac{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ql++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=qs,this.updateRanges=[],this.gpuType=Fo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zl.fromBufferAttribute(this,t),Zl.applyMatrix3(e),this.setXY(t,Zl.x,Zl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXYZ(t,Xl.x,Xl.y,Xl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix4(e),this.setXYZ(t,Xl.x,Xl.y,Xl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xl.fromBufferAttribute(this,t),Xl.applyNormalMatrix(e),this.setXYZ(t,Xl.x,Xl.y,Xl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xl.fromBufferAttribute(this,t),Xl.transformDirection(e),this.setXYZ(t,Xl.x,Xl.y,Xl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pc(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fc(t,this.array)),t}setX(e,t){return this.normalized&&(t=pc(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fc(t,this.array)),t}setY(e,t){return this.normalized&&(t=pc(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pc(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fc(t,this.array)),t}setW(e,t){return this.normalized&&(t=pc(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pc(t,this.array),n=pc(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pc(t,this.array),n=pc(n,this.array),r=pc(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=pc(t,this.array),n=pc(n,this.array),r=pc(r,this.array),i=pc(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},eu=class extends $l{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tu=class extends $l{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nu=class extends $l{constructor(e,t,n){super(new Float32Array(e),t,n)}},ru=new Fl,iu=new Y,au=new Y,ou=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ru.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;iu.subVectors(e,this.center);let t=iu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(iu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(iu.copy(e.center).add(au)),this.expandByPoint(iu.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},su=0,cu=new Lc,lu=new ul,uu=new Y,du=new Fl,fu=new Fl,pu=new Y,mu=class e extends ac{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=lc(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ys(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new X().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cu.makeRotationFromQuaternion(e),this.applyMatrix4(cu),this}rotateX(e){return cu.makeRotationX(e),this.applyMatrix4(cu),this}rotateY(e){return cu.makeRotationY(e),this.applyMatrix4(cu),this}rotateZ(e){return cu.makeRotationZ(e),this.applyMatrix4(cu),this}translate(e,t,n){return cu.makeTranslation(e,t,n),this.applyMatrix4(cu),this}scale(e,t,n){return cu.makeScale(e,t,n),this.applyMatrix4(cu),this}lookAt(e){return lu.lookAt(e),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uu).negate(),this.translate(uu.x,uu.y,uu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){q(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];du.setFromBufferAttribute(n),this.morphTargetsRelative?(pu.addVectors(this.boundingBox.min,du.min),this.boundingBox.expandByPoint(pu),pu.addVectors(this.boundingBox.max,du.max),this.boundingBox.expandByPoint(pu)):(this.boundingBox.expandByPoint(du.min),this.boundingBox.expandByPoint(du.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ou);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){q(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(du.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fu.setFromBufferAttribute(n),this.morphTargetsRelative?(pu.addVectors(du.min,fu.min),du.expandByPoint(pu),pu.addVectors(du.max,fu.max),du.expandByPoint(pu)):(du.expandByPoint(fu.min),du.expandByPoint(fu.max))}du.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pu.fromBufferAttribute(a,t),o&&(uu.fromBufferAttribute(e,t),pu.add(uu)),r=Math.max(r,n.distanceToSquared(pu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&q(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new $l(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let c=new Y,l=new Y,u=new Y,d=new mc,f=new mc,p=new mc,m=new Y,h=new Y;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new Y,y=new Y,b=new Y,x=new Y;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new $l(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pu.fromBufferAttribute(e,t),pu.normalize(),e.setXYZ(t,pu.x,pu.y,pu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new $l(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},hu=new Y,gu=new Y,_u=new X,vu=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hu.subVectors(n,t).cross(gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(hu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_u.getNormalMatrix(e),r=this.coplanarPoint(hu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yu=0,bu=class extends ac{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=lc(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vl(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){K(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vl().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors==`number`?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new mc().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mc().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xu=new Y,Su=new Y,Cu=new Y,wu=new Y,Tu=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xu.copy(this.origin).addScaledVector(this.direction,t),xu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Su.copy(e).add(t).multiplyScalar(.5),Cu.copy(t).sub(e).normalize(),wu.copy(this.origin).sub(Su);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cu),o=wu.dot(this.direction),s=-wu.dot(Cu),c=wu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Su).addScaledVector(Cu,d),f}intersectSphere(e,t){if(e.radius<0)return null;xu.subVectors(e.center,this.origin);let n=xu.dot(this.direction),r=xu.dot(xu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,F=1/w,te=T-ee*D,ne=E-P*D,re=O-ee*A,ie=k-P*A,I=j-ee*N,ae=M-P*N,L=I*ie-ae*re,R=te*ae-ne*I,oe=re*ne-ie*te;if(r){if(L<0||R<0||oe<0)return null}else if((L<0||R<0||oe<0)&&(L>0||R>0||oe>0))return null;let se=L+R+oe;if(se===0)return null;let ce=F*(L*D+R*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eu=class extends bu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new vl(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Du=new Lc,Ou=new Tu,ku=new ou,Au=new Y,ju=new Y,Mu=new Y,Nu=new Y,Pu=new Y,Fu=new Y,Iu=new Y,Lu=new Y,Ru=class extends ul{constructor(e=new mu,t=new Eu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Fu.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Pu.fromBufferAttribute(s,e),a?Fu.addScaledVector(Pu,r):Fu.addScaledVector(Pu.sub(t),r))}t.add(Fu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ku.copy(n.boundingSphere),ku.applyMatrix4(i),Ou.copy(e.ray).recast(e.near),!(ku.containsPoint(Ou.origin)===!1&&(Ou.intersectSphere(ku,Au)===null||Ou.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(Du.copy(i).invert(),Ou.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&Ou.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ou)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Bu(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Bu(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Bu(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Bu(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function zu(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Lu.copy(s),Lu.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Lu);return l<n.near||l>n.far?null:{distance:l,point:Lu.clone(),object:e}}function Bu(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ju),e.getVertexPosition(c,Mu),e.getVertexPosition(l,Nu);let u=zu(e,t,n,r,ju,Mu,Nu,Iu);if(u){let e=new Y;Pl.getBarycoord(Iu,ju,Mu,Nu,e),i&&(u.uv=Pl.getInterpolatedAttribute(i,s,c,l,e,new mc)),a&&(u.uv1=Pl.getInterpolatedAttribute(a,s,c,l,e,new mc)),o&&(u.normal=Pl.getInterpolatedAttribute(o,s,c,l,e,new Y),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Y,materialIndex:0};Pl.getNormal(ju,Mu,Nu,t.normal),u.face=t,u.barycoord=e}return u}var Vu=class extends jc{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Co,l=Co,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hu=new ou,Uu=new mc(.5,.5),Wu=new Y,Gu=class{constructor(e=new vu,t=new vu,n=new vu,r=new vu,i=new vu,a=new vu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Js,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hu)}intersectsSprite(e){return Hu.center.set(0,0,0),Hu.radius=.7071067811865476+Uu.distanceTo(e.center),Hu.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wu.x=r.normal.x>0?e.max.x:e.min.x,Wu.y=r.normal.y>0?e.max.y:e.min.y,Wu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=class extends bu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new vl(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qu=new Y,Ju=new Y,Yu=new Lc,Xu=new Tu,Zu=new ou,Qu=new Y,$u=new Y,ed=class extends ul{constructor(e=new mu,t=new Ku){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)qu.fromBufferAttribute(t,e-1),Ju.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=qu.distanceTo(Ju);e.setAttribute(`lineDistance`,new nu(n,1))}else K(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zu.copy(n.boundingSphere),Zu.applyMatrix4(r),Zu.radius+=i,e.ray.intersectsSphere(Zu)===!1)return;Yu.copy(r).invert(),Xu.copy(e.ray).applyMatrix4(Yu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=td(this,e,Xu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=td(this,e,Xu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=td(this,e,Xu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=td(this,e,Xu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function td(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(qu.fromBufferAttribute(s,i),Ju.fromBufferAttribute(s,a),n.distanceSqToSegment(qu,Ju,Qu,$u)>r)return;Qu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Qu);if(!(c<t.near||c>t.far))return{distance:c,point:$u.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var nd=class extends jc{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rd=class extends jc{constructor(e,t,n=Po,r,i,a,o=Co,s=Co,c,l=Go,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},id=class extends rd{constructor(e,t=Po,n=301,r,i,a=Co,o=Co,s,c=Go){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ad=class extends jc{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},od=class e extends mu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nu(c,3)),this.setAttribute(`normal`,new nu(l,3)),this.setAttribute(`uv`,new nu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){K(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new mc:new Y);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new Lc;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(J(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(J(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function cd(e,t){let n=1-e;return n*n*t}function ld(e,t){return 2*(1-e)*e*t}function ud(e,t){return e*e*t}function dd(e,t,n,r){return cd(e,t)+ld(e,n)+ud(e,r)}var fd=class extends sd{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(dd(e,r.x,i.x,a.x),dd(e,r.y,i.y,a.y),dd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pd=class e extends mu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nu(p,3)),this.setAttribute(`normal`,new nu(m,3)),this.setAttribute(`uv`,new nu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},md=class e extends mu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new mc;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new nu(s,3)),this.setAttribute(`normal`,new nu(c,3)),this.setAttribute(`uv`,new nu(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hd=class e extends mu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Y,d=new Y,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new nu(p,3)),this.setAttribute(`normal`,new nu(m,3)),this.setAttribute(`uv`,new nu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vd(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(vd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function _d(e){let t={};for(let n=0;n<e.length;n++){let r=gd(e[n]);for(let e in r)t[e]=r[e]}return t}function vd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Z.workingColorSpace}var xd={clone:gd,merge:_d},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wd=class extends bu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gd(e.uniforms),this.uniformsGroups=yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new vl().setHex(r.value);break;case`v2`:this.uniforms[n].value=new mc().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Mc().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Lc().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Td=class extends wd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ed=class extends bu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new vl(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vl(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new mc(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dd=class extends bu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Vs,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Od=class extends bu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ad(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var jd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Md=class extends jd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rs,endingEnd:Rs}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zs:i=e,o=2*t-n;break;case Bs:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case zs:a=e,s=2*n-t;break;case Bs:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Nd=class extends jd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Pd=class extends jd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fd=class extends jd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1];i[p]=Id(Rd(n,t,g,y,r),o,_,b,m)}return i}};function Id(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ld(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Rd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Id(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ld(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var zd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=kd(t,this.TimeBufferType),this.values=kd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kd(e.times,Array),values:kd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ad(e.settings)&&(n.settings={inTangents:kd(e.settings.inTangents,Array),outTangents:kd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case Is:t=this.InterpolantFactoryMethodSmooth;break;case Ls:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return Is;case this.InterpolantFactoryMethodBezier:return Ls}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ad(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(q(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(q(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){q(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){q(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Xs(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){q(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Is,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ad(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Bd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}zd.prototype.ValueTypeName=``,zd.prototype.TimeBufferType=Float32Array,zd.prototype.ValueBufferType=Float32Array,zd.prototype.DefaultInterpolation=Fs;var Vd=class extends zd{constructor(e,t,n){super(e,t,n)}};Vd.prototype.ValueTypeName=`bool`,Vd.prototype.ValueBufferType=Array,Vd.prototype.DefaultInterpolation=Ps,Vd.prototype.InterpolantFactoryMethodLinear=void 0,Vd.prototype.InterpolantFactoryMethodSmooth=void 0;var Hd=class extends zd{constructor(e,t,n,r){super(e,t,n,r)}};Hd.prototype.ValueTypeName=`color`;var Ud=class extends zd{constructor(e,t,n,r){super(e,t,n,r)}};Ud.prototype.ValueTypeName=`number`;var Wd=class extends jd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hc.slerpFlat(i,0,a,c-o,a,c,s);return i}},Gd=class extends zd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Wd(this.times,this.values,this.getValueSize(),e)}};Gd.prototype.ValueTypeName=`quaternion`,Gd.prototype.InterpolantFactoryMethodSmooth=void 0;var Kd=class extends zd{constructor(e,t,n){super(e,t,n)}};Kd.prototype.ValueTypeName=`string`,Kd.prototype.ValueBufferType=Array,Kd.prototype.DefaultInterpolation=Ps,Kd.prototype.InterpolantFactoryMethodLinear=void 0,Kd.prototype.InterpolantFactoryMethodSmooth=void 0;var qd=class extends zd{constructor(e,t,n,r){super(e,t,n,r)}};qd.prototype.ValueTypeName=`vector`;var Jd={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Yd(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Yd(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Yd(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Xd=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Zd=class{constructor(e){this.manager=e===void 0?Xd:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zd.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Qd=new WeakMap,$d=class extends Zd{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Jd.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Qd.get(a);e===void 0&&(e=[],Qd.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Zs(`img`);function s(){l(),t&&t(this);let n=Qd.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Qd.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Jd.remove(`image:${e}`);let n=Qd.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Qd.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Jd.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},ef=class extends Zd{constructor(e){super(e)}load(e,t,n,r){let i=new jc,a=new $d(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},tf=class extends ul{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new vl(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nf=new Lc,rf=new Y,af=new Y,of=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mc(512,512),this.mapType=ko,this.map=null,this.mapPass=null,this.matrix=new Lc,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gu,this._frameExtents=new mc(1,1),this._viewportCount=1,this._viewports=[new Mc(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sf=new Y,cf=new hc,lf=new Y,uf=class extends ul{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Lc,this.projectionMatrix=new Lc,this.projectionMatrixInverse=new Lc,this.coordinateSystem=Js,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sf,cf,lf),lf.x===1&&lf.y===1&&lf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sf,cf,lf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sf,cf,lf),lf.x===1&&lf.y===1&&lf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sf,cf,lf.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},df=new Y,ff=new mc,pf=new mc,mf=class extends uf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){df.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(df.x,df.y).multiplyScalar(-e/df.z),df.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(df.x,df.y).multiplyScalar(-e/df.z)}getViewSize(e,t){return this.getViewBounds(e,ff,pf),t.subVectors(pf,ff)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hf=class extends uf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends of{constructor(){super(new hf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_f=class extends tf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ul.DEFAULT_UP),this.updateMatrix(),this.target=new ul,this.shadow=new gf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vf=class extends tf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},yf=-90,bf=1,xf=class extends ul{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mf(yf,bf,e,t);r.layers=this.layers,this.add(r);let i=new mf(yf,bf,e,t);i.layers=this.layers,this.add(i);let a=new mf(yf,bf,e,t);a.layers=this.layers,this.add(a);let o=new mf(yf,bf,e,t);o.layers=this.layers,this.add(o);let s=new mf(yf,bf,e,t);s.layers=this.layers,this.add(s);let c=new mf(yf,bf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sf=class extends mf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Cf=`\\[\\]\\.:\\/`,wf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tf=`[^\\[\\]\\.:\\/]`,Ef=`[^`+Cf.replace(`\\.`,``)+`]`,Df=`((?:WC+[\\/:])*)`.replace(`WC`,Tf),Of=`(WCOD+)?`.replace(`WCOD`,Ef),kf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tf),Af=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tf),jf=RegExp(`^`+Df+Of+kf+Af+`$`),Mf=[`material`,`materials`,`bones`,`map`],Nf=class{constructor(e,t,n){let r=n||Pf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wf,``)}static parseTrackName(e){let t=jf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Mf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){q(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){q(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){q(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){q(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){q(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;q(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pf.Composite=Nf,Pf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pf.prototype.GetterByBindingType=[Pf.prototype._getValue_direct,Pf.prototype._getValue_array,Pf.prototype._getValue_arrayElement,Pf.prototype._getValue_toArray],Pf.prototype.SetterByBindingTypeAndVersioning=[[Pf.prototype._setValue_direct,Pf.prototype._setValue_direct_setNeedsUpdate,Pf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pf.prototype._setValue_array,Pf.prototype._setValue_array_setNeedsUpdate,Pf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pf.prototype._setValue_arrayElement,Pf.prototype._setValue_arrayElement_setNeedsUpdate,Pf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pf.prototype._setValue_fromArray,Pf.prototype._setValue_fromArray_setNeedsUpdate,Pf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ff=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,K(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function If(e,t,n,r){let i=Lf(r);switch(n){case Ho:return e*t;case qo:return e*t/i.components*i.byteLength;case Jo:return e*t/i.components*i.byteLength;case Yo:return e*t*2/i.components*i.byteLength;case Xo:return e*t*2/i.components*i.byteLength;case Uo:return e*t*3/i.components*i.byteLength;case Wo:return e*t*4/i.components*i.byteLength;case Zo:return e*t*4/i.components*i.byteLength;case Qo:case $o:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case es:case ts:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rs:case as:return Math.max(e,16)*Math.max(t,8)/4;case ns:case is:return Math.max(e,8)*Math.max(t,8)/2;case os:case ss:case ls:case us:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cs:case ds:case fs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ps:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ms:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gs:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _s:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ys:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bs:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ss:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Cs:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ws:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ts:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Es:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ds:case Os:case ks:return Math.ceil(e/4)*Math.ceil(t/4)*16;case As:case js:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ms:case Ns:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Lf(e){switch(e){case ko:case Ao:return{byteLength:1,components:1};case Mo:case jo:case Io:return{byteLength:2,components:1};case Lo:case Ro:return{byteLength:2,components:4};case Po:case No:case Fo:return{byteLength:4,components:1};case Bo:case Vo:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Rf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function zf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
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
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},$={common:{diffuse:{value:new vl(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new mc(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vl(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Y},probesMax:{value:new Y},probesResolution:{value:new Y}},points:{diffuse:{value:new vl(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new vl(16777215)},opacity:{value:1},center:{value:new mc(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},Bf={basic:{uniforms:_d([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:_d([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new vl(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:_d([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new vl(0)},specular:{value:new vl(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:_d([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new vl(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:_d([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new vl(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:_d([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:_d([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:_d([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:_d([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:_d([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:_d([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:_d([$.common,$.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:_d([$.lights,$.fog,{color:{value:new vl(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Bf.physical={uniforms:_d([Bf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new mc(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new vl(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new mc},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new vl(0)},specularColor:{value:new vl(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new mc},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var Vf={r:0,b:0,g:0},Hf=new Lc,Uf=new X;Uf.set(-1,0,0,0,1,0,0,0,1);function Wf(e,t,n,r,i,a){let o=new vl(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Ru(new od(1,1,1),new wd({name:`BackgroundCubeMaterial`,uniforms:gd(Bf.backgroundCube.uniforms),vertexShader:Bf.backgroundCube.vertexShader,fragmentShader:Bf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uf),l.material.toneMapped=Z.getTransfer(i.colorSpace)!==Gs,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ru(new pd(2,2),new wd({name:`BackgroundMaterial`,uniforms:gd(Bf.background.uniforms),vertexShader:Bf.background.vertexShader,fragmentShader:Bf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Z.getTransfer(i.colorSpace)!==Gs,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Vf,bd(e)),n.buffers.color.setClear(Vf.r,Vf.g,Vf.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Gf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Kf(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function qf(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(K(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Jf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vu,s=new X,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Yf=4,Xf=6,Zf=20,Qf=256,$f=new hf,ep=new vl,tp=null,np=0,rp=0,ip=!1,ap=new Y,op=new Y,sp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ap}=i;tp=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(tp,np,rp),this._renderer.xr.enabled=ip,e.scissorTest=!1,up(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tp=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Eo,minFilter:Eo,generateMipmaps:!1,type:Io,format:Wo,colorSpace:Us,depthBuffer:!1},r=lp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=cp(r)),this._blurMaterial=fp(r,e,t),this._ggxMaterial=dp(r,e,t)}return r}_compileMaterial(e){let t=new Ru(new mu,e);this._renderer.compile(t,$f)}_sceneToCubeUV(e,t,n,r,i){let a=new mf(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ep),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ru(new od,new Eu({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ep),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;up(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;up(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,$f)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Yf?n-d+Yf:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,up(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,$f),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,up(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,$f)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];up(t,3*l*(r>this._lodMax-Yf?r-this._lodMax+Yf:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,$f)}};function cp(e){let t=[],n=[],r=e,i=e-Yf+1+Xf;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?op.set(1,r,n):e===1?op.set(-n,1,-r):e===2?op.set(-n,r,1):e===3?op.set(-1,r,-n):e===4?op.set(-n,-1,r):op.set(n,r,-1),op.toArray(l,(e*6+t)*3)}}let u=new mu;u.setAttribute(`position`,new $l(c,3)),u.setAttribute(`outputDirection`,new $l(l,3)),n.push(new Ru(u,null)),r>Yf&&r--}return{lodMeshes:n,sizeLods:t}}function lp(e,t,n){let r=new Pc(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function up(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function dp(e,t,n){return new wd({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Qf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hp(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function fp(e,t,n){return new wd({name:`SphericalGaussianBlur`,defines:{SAMPLES:Zf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:hp(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pp(){return new wd({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:hp(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function mp(){return new wd({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hp(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var gp=class extends Pc{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new od(5,5,5),i=new wd({name:`CubemapFromEquirect`,uniforms:gd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ru(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Eo),new xf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function _p(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new gp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function vp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nc(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yp(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?tu:eu)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function bp(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function xp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:q(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Sp(e,t,n){let r=new WeakMap,i=new Mc;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Fc(h,p,m,u);g.type=Fo,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new mc(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Cp(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var wp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tp(e,t,n,r,i,a){let o=new Pc(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new mu;l.setAttribute(`position`,new nu([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new nu([0,2,0,0,2,0],2));let u=new Td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ru(l,u),f=new hf(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new Pc(t,n,{type:Io,depthBuffer:!1,stencilBuffer:!1}),c=new Pc(t,n,{type:Io,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Z.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=wp[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Ep=new jc,Dp=new rd(1,1),Op=new Fc,kp=new Ic,Ap=new nd,jp=[],Mp=[],Np=new Float32Array(16),Pp=new Float32Array(9),Fp=new Float32Array(4);function Ip(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=jp[i];if(a===void 0&&(a=new Float32Array(i),jp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Lp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Rp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function zp(e,t){let n=Mp[t];n===void 0&&(n=new Int32Array(t),Mp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Bp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lp(n,t))return;e.uniform2fv(this.addr,t),Rp(n,t)}}function Hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Lp(n,t))return;e.uniform3fv(this.addr,t),Rp(n,t)}}function Up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lp(n,t))return;e.uniform4fv(this.addr,t),Rp(n,t)}}function Wp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rp(n,t)}else{if(Lp(n,r))return;Fp.set(r),e.uniformMatrix2fv(this.addr,!1,Fp),Rp(n,r)}}function Gp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rp(n,t)}else{if(Lp(n,r))return;Pp.set(r),e.uniformMatrix3fv(this.addr,!1,Pp),Rp(n,r)}}function Kp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rp(n,t)}else{if(Lp(n,r))return;Np.set(r),e.uniformMatrix4fv(this.addr,!1,Np),Rp(n,r)}}function qp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lp(n,t))return;e.uniform2iv(this.addr,t),Rp(n,t)}}function Yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lp(n,t))return;e.uniform3iv(this.addr,t),Rp(n,t)}}function Xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lp(n,t))return;e.uniform4iv(this.addr,t),Rp(n,t)}}function Zp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lp(n,t))return;e.uniform2uiv(this.addr,t),Rp(n,t)}}function $p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lp(n,t))return;e.uniform3uiv(this.addr,t),Rp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lp(n,t))return;e.uniform4uiv(this.addr,t),Rp(n,t)}}function tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Dp.compareFunction=n.isReversedDepthBuffer()?518:515,a=Dp):a=Ep,n.setTexture2D(t||a,i)}function nm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||kp,i)}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ap,i)}function im(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Op,i)}function am(e){switch(e){case 5126:return Bp;case 35664:return Vp;case 35665:return Hp;case 35666:return Up;case 35674:return Wp;case 35675:return Gp;case 35676:return Kp;case 5124:case 35670:return qp;case 35667:case 35671:return Jp;case 35668:case 35672:return Yp;case 35669:case 35673:return Xp;case 5125:return Zp;case 36294:return Qp;case 36295:return $p;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return im}}function om(e,t){e.uniform1fv(this.addr,t)}function sm(e,t){let n=Ip(t,this.size,2);e.uniform2fv(this.addr,n)}function cm(e,t){let n=Ip(t,this.size,3);e.uniform3fv(this.addr,n)}function lm(e,t){let n=Ip(t,this.size,4);e.uniform4fv(this.addr,n)}function um(e,t){let n=Ip(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dm(e,t){let n=Ip(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fm(e,t){let n=Ip(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pm(e,t){e.uniform1iv(this.addr,t)}function mm(e,t){e.uniform2iv(this.addr,t)}function hm(e,t){e.uniform3iv(this.addr,t)}function gm(e,t){e.uniform4iv(this.addr,t)}function _m(e,t){e.uniform1uiv(this.addr,t)}function vm(e,t){e.uniform2uiv(this.addr,t)}function ym(e,t){e.uniform3uiv(this.addr,t)}function bm(e,t){e.uniform4uiv(this.addr,t)}function xm(e,t,n){let r=this.cache,i=t.length,a=zp(n,i);Lp(r,a)||(e.uniform1iv(this.addr,a),Rp(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Dp:Ep;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sm(e,t,n){let r=this.cache,i=t.length,a=zp(n,i);Lp(r,a)||(e.uniform1iv(this.addr,a),Rp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||kp,a[e])}function Cm(e,t,n){let r=this.cache,i=t.length,a=zp(n,i);Lp(r,a)||(e.uniform1iv(this.addr,a),Rp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ap,a[e])}function wm(e,t,n){let r=this.cache,i=t.length,a=zp(n,i);Lp(r,a)||(e.uniform1iv(this.addr,a),Rp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Op,a[e])}function Tm(e){switch(e){case 5126:return om;case 35664:return sm;case 35665:return cm;case 35666:return lm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return hm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return ym;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return wm}}var Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=am(t.type)}},Dm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tm(t.type)}},Om=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},km=/(\w+)(\])?(\[|\.)?/g;function Am(e,t){e.seq.push(t),e.map[t.id]=t}function jm(e,t,n){let r=e.name,i=r.length;for(km.lastIndex=0;;){let a=km.exec(r),o=km.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Am(n,l===void 0?new Em(s,e,t):new Dm(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new Om(s),Am(n,e)),n=e}}}var Mm=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);jm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Nm(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Pm=37297,Fm=0;function Im(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Lm=new X;function Rm(e){Z._getMatrix(Lm,Z.workingColorSpace,e);let t=`mat3( ${Lm.elements.map(e=>e.toFixed(4))} )`;switch(Z.getTransfer(e)){case Ws:return[t,`LinearTransferOETF`];case Gs:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zm(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Im(e.getShaderSource(t),r)}else return i}function Bm(e,t){let n=Rm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Vm={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Hm(e,t){let n=Vm[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Um=new Y;function Wm(){return Z.getLuminanceCoefficients(Um),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Um.x.toFixed(4)}, ${Um.y.toFixed(4)}, ${Um.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Gm(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Jm).join(`
`)}function Km(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function qm(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Jm(e){return e!==``}function Ym(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qm(e){return e.replace(Zm,eh)}var $m=new Map;function eh(e,t){let n=Q[t];if(n===void 0){let e=$m.get(t);if(e!==void 0)n=Q[e],K(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Qm(n)}var th=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(e){return e.replace(th,rh)}function rh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ih(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ah={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function oh(e){return ah[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var sh={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function ch(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:sh[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var lh={302:`ENVMAP_MODE_REFRACTION`};function uh(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:lh[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var dh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fh(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:dh[e.combine]||`ENVMAP_BLENDING_NONE`}function ph(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function mh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=oh(n),l=ch(n),u=uh(n),d=fh(n),f=ph(n),p=Gm(n),m=Km(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jm).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jm).join(`
`),_.length>0&&(_+=`
`)):(g=[ih(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Jm).join(`
`),_=[ih(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:Hm(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,Bm(`linearToOutputTexel`,n.outputColorSpace),Wm(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Jm).join(`
`)),o=Qm(o),o=Ym(o,n),o=Xm(o,n),s=Qm(s),s=Ym(s,n),s=Xm(s,n),o=nh(o),s=nh(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Nm(i,i.VERTEX_SHADER,y),S=Nm(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=zm(i,x,`vertex`),n=zm(i,S,`fragment`);q(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Mm(i,h),T=qm(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Pm)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fm++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var hh=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _h(e),t.set(e,n)),n}},_h=class{constructor(e){this.id=hh++,this.code=e,this.usedTimes=0}};function vh(e){return e===1030||e===37490||e===36285}function yh(e,t,n,r,i,a){let o=new Jc,s=new gh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Bf[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,ee=h.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,ae=!!i.displacementMap,L=!!i.emissiveMap,R=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=se&&!!i.anisotropyMap,z=ce&&!!i.clearcoatMap,he=ce&&!!i.clearcoatNormalMap,ge=ce&&!!i.clearcoatRoughnessMap,_e=de&&!!i.iridescenceMap,B=de&&!!i.iridescenceThicknessMap,ve=fe&&!!i.sheenColorMap,ye=fe&&!!i.sheenRoughnessMap,V=!!i.specularMap,H=!!i.specularColorMap,be=!!i.specularIntensityMap,U=pe&&!!i.transmissionMap,W=pe&&!!i.thicknessMap,xe=!!i.gradientMap,Se=!!i.alphaMap,Ce=i.alphaTest>0,we=!!i.alphaHash,Te=!!i.extensions,Ee=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let De={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ee,batchingColor:ee&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Z.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:I,displacementMap:ae,emissiveMap:L,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&vh(i.normalMap.format),metalnessMap:R,roughnessMap:oe,anisotropy:se,anisotropyMap:me,clearcoat:ce,clearcoatMap:z,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:_e,iridescenceThicknessMap:B,sheen:fe,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:V,specularColorMap:H,specularIntensityMap:be,transmission:pe,transmissionMap:U,thicknessMap:W,gradientMap:xe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:i.combine,mapUv:P&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:I&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:L&&m(i.emissiveMap.channel),metalnessMapUv:R&&m(i.metalnessMap.channel),roughnessMapUv:oe&&m(i.roughnessMap.channel),anisotropyMapUv:me&&m(i.anisotropyMap.channel),clearcoatMapUv:z&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:B&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&m(i.sheenRoughnessMap.channel),specularMapUv:V&&m(i.specularMap.channel),specularColorMapUv:H&&m(i.specularColorMap.channel),specularIntensityMapUv:be&&m(i.specularIntensityMap.channel),transmissionMapUv:U&&m(i.transmissionMap.channel),thicknessMapUv:W&&m(i.thicknessMap.channel),alphaMapUv:Se&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(P||Se),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Z.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&Z.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Te&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Bf[t];n=xd.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new mh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function bh(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function xh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ch(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||xh),r.length>1&&r.sort(t||Sh),i.length>1&&i.sort(t||Sh)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function wh(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ch,e.set(t,[i])):n>=r.length?(i=new Ch,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Th(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new vl};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new vl,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new vl,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new vl,groundColor:new vl};break;case`RectAreaLight`:n={color:new vl,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return e[t.id]=n,n}}}function Eh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mc};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mc};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mc,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Dh=0;function Oh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function kh(e){let t=new Th,n=Eh(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new Lc,o=new Lc;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Oh);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Dh++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ah(e){let t=new kh(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function jh(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ah(e),t.set(n,[a])):r>=i.length?(a=new Ah(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nh=`uniform sampler2D shadow_pass;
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
}`,Ph=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Fh=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Ih=new Lc,Lh=new Y,Rh=new Y;function zh(e,t,n){let r=new Gu,i=new mc,a=new mc,o=new Mc,s=new Dd,c=new Od,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mc},radius:{value:4}},vertexShader:Mh,fragmentShader:Nh}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new mu;m.setAttribute(`position`,new $l(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ru(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Pc(i.x,i.y,{format:Yo,type:Io,minFilter:Eo,magFilter:Eo,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rd(i.x,i.y,Fo),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Go,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Co,d.map.depthTexture.magFilter=Co}else l.isPointLight?(d.map=new gp(i.x),d.map.depthTexture=new id(i.x,Po)):(d.map=new Pc(i.x,i.y),d.map.depthTexture=new rd(i.x,i.y,Po)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Go,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Eo,d.map.depthTexture.magFilter=Eo):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Co,d.map.depthTexture.magFilter=Co);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Lh.setFromMatrixPosition(l.matrixWorld),e.position.copy(Lh),Rh.copy(e.position),Rh.add(Ph[t]),e.up.copy(Fh[t]),e.lookAt(Rh),e.updateMatrixWorld(),n.makeTranslation(-Lh.x,-Lh.y,-Lh.z),Ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ih,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Pc(i.x,i.y,{format:Yo,type:Io}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Bh(e,t){function n(){let t=!1,n=new Mc,r=null,i=new Mc(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ic[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new vl(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=ee>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Mc().fromArray(ne),I=new Mc().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),me(!1),z(1),R(e.CULL_FACE),fe(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(oe(e.BLEND),g=!1);return}if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:q(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:q(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:q(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:q(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function z(t){t===0?oe(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function _e(t){t?R(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function B(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function ve(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)}function ye(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function V(){try{e.compressedTexImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function H(){try{e.compressedTexImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function be(){try{e.texSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function U(){try{e.texSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Te(){try{e.texImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Ee(t){return d[t]===void 0?e.getParameter(t):d[t]}function De(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function ke(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function je(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new vl(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:z,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:B,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:V,compressedTexImage3D:H,texImage2D:we,texImage3D:Te,pixelStorei:De,getParameter:Ee,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:be,texSubImage3D:U,compressedTexSubImage2D:W,compressedTexSubImage3D:xe,scissor:Oe,viewport:ke,reset:Me}}function Vh(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mc,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):Zs(`canvas`)}function g(e,t,n){let r=1,i=V(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ws:Z.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(){O=0}function A(){return O}function j(e){O=e}function M(){let e=O;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),O+=1,e}function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&ve(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){oe(a,t,i);return}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){oe(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){se(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[bo]:e.REPEAT,[xo]:e.CLAMP_TO_EDGE,[So]:e.MIRRORED_REPEAT},re={[Co]:e.NEAREST,[wo]:e.NEAREST_MIPMAP_NEAREST,[To]:e.NEAREST_MIPMAP_LINEAR,[Eo]:e.LINEAR,[Do]:e.LINEAR_MIPMAP_NEAREST,[Oo]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&K(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function R(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Z.getPrimaries(Z.workingColorSpace),r=o.colorSpace===``?null:Z.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===Ko,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture)if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&R(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023)if(r!==null)if(C){if(T)if(o.layerUpdates.size>0){let t=If(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0);else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}else if(o.isDataArrayTexture)if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T)if(o.layerUpdates.size>0){let i=If(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w)if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=V(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=V(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Z.getPrimaries(Z.workingColorSpace),r=o.colorSpace===``?null:Z.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);I(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=V(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;B(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);B(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),I(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ee(i.depthTexture,0);let u=l.__webglTexture,d=_e(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer)if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)}function pe(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&B(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&de(t)}function me(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}}let z=[],he=[];function ge(t){if(t.samples>0){if(B(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(z.length=0,he.length=0,z.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(z.push(l),he.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,he)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,z))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function _e(e){return Math.min(i.maxSamples,e.samples)}function B(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Z.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):q(`WebGLTextures: Unsupported texture color space:`,n)),t}function V(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=M,this.resetTextureUnits=k,this.getTextureUnits=A,this.setTextureUnits=j,this.setTexture2D=ee,this.setTexture2DArray=P,this.setTexture3D=F,this.setTextureCube=te,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=B,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Hh(e,t){function n(n,r=``){let i,a=Z.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Uh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wh=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wd({vertexShader:Uh,fragmentShader:Wh,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ru(new pd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends ac{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Gh,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new mc,C=null,w=null,T=new mf;T.viewport=new Mc;let E=new mf;E.viewport=new Mc;let D=[T,E],O=new Sf,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new pl,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new pl,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new pl,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ko:Go,a=_.stencil?zo:Po);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Pc(d.textureWidth,d.textureHeight,{format:Wo,type:ko,depthTexture:new rd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Pc(f.framebufferWidth,f.framebufferHeight,{format:Wo,type:ko,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ee=new Y,P=new Y;function F(e,t,n){ee.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);let r=ee.distanceTo(P),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);a.length===2?F(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cc*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new mf,o.layers.enable(n),o.viewport=new Mc,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ad,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let I=new Rf;I.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},qh=new Lc,Jh=new X;Jh.set(-1,0,0,0,1,0,0,0,1);function Yh(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,bd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(qh.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Jh),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Xh(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return q(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Zh=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qh=null;function $h(){return Qh===null&&(Qh=new Vu(Zh,16,16,Yo,Io),Qh.name=`DFG_LUT`,Qh.minFilter=Eo,Qh.magFilter=Eo,Qh.wrapS=xo,Qh.wrapT=xo,Qh.generateMipmaps=!1,Qh.needsUpdate=!0),Qh}var eg=class{constructor(e={}){let{canvas:t=Qs(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ko}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Zo,Xo,Jo]),g=new Set([ko,Po,Mo,zo,Lo,Ro]),_=new Uint32Array(4),v=new Int32Array(4),y=new Y,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Hs;let j=0,M=0,N=null,ee=-1,P=null,F=new Mc,te=new Mc,ne=null,re=new vl(0),ie=0,I=t.width,ae=t.height,L=1,R=null,oe=null,se=new Mc(0,0,I,ae),ce=new Mc(0,0,I,ae),le=!1,ue=new Gu,de=!1,fe=!1,pe=new Lc,me=new Y,z=new Mc,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return N===null?L:1}let B=n;function ve(e,n){return t.getContext(e,n)}let ye,V,H,be,U,W,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,Be,!1),t.addEventListener(`webglcontextrestored`,Ve,!1),t.addEventListener(`webglcontextcreationerror`,He,!1),B===null){let t=`webgl2`;if(B=ve(t,e),B===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Re()}catch(e){throw t.removeEventListener(`webglcontextlost`,Be,!1),t.removeEventListener(`webglcontextrestored`,Ve,!1),t.removeEventListener(`webglcontextcreationerror`,He,!1),q(`WebGLRenderer: `+e.message),e}function Re(){ye=new vp(B),ye.init(),Fe=new Hh(B,ye),V=new qf(B,ye,e,Fe),H=new Bh(B,ye),V.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),be=new xp(B),U=new bh,W=new Vh(B,ye,H,U,V,Fe,be),xe=new _p(T),Se=new zf(B),Ie=new Gf(B,Se),Ce=new yp(B,Se,be,Ie),we=new Cp(B,Ce,Se,Ie,be),Me=new Sp(B,V,W),ke=new Jf(U),Te=new yh(T,xe,ye,V,Ie,ke),Ee=new Yh(T,U),De=new wh,Oe=new jh(ye),je=new Wf(T,xe,H,we,p,s),Ae=new zh(T,we,V),Le=new Xh(B,be,V,H),Ne=new Kf(B,ye,be),Pe=new bp(B,ye,be),be.programs=Te.programs,T.capabilities=V,T.extensions=ye,T.properties=U,T.renderLists=De,T.shadowMap=Ae,T.state=H,T.info=be}m!==1009&&(w=new Tp(m,t.width,t.height,o,r,i));let ze=new Kh(T,B);this.xr=ze,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(I,ae,!1))},this.getSize=function(e){return e.set(I,ae)},this.setSize=function(e,n,r=!0){if(ze.isPresenting){K(`WebGLRenderer: Can't change size while VR device is presenting.`);return}I=e,ae=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(I*L,ae*L).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,ae=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){q(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),H.viewport(F.copy(se).multiplyScalar(L).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),H.scissor(te.copy(ce).multiplyScalar(L).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){H.setScissorTest(le=e)},this.setOpaqueSort=function(e){R=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=je.getClearColor(),r=je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Be,!1),t.removeEventListener(`webglcontextrestored`,Ve,!1),t.removeEventListener(`webglcontextcreationerror`,He,!1),je.dispose(),De.dispose(),Oe.dispose(),U.dispose(),xe.dispose(),we.dispose(),Ie.dispose(),Le.dispose(),Te.dispose(),ze.dispose(),ze.removeEventListener(`sessionstart`,Ye),ze.removeEventListener(`sessionend`,Xe),Ze.stop()};function Be(e){e.preventDefault(),ec(`WebGLRenderer: Context Lost.`),E=!0}function Ve(){ec(`WebGLRenderer: Context Restored.`),E=!1;let e=be.autoReset,t=Ae.enabled,n=Ae.autoUpdate,r=Ae.needsUpdate,i=Ae.type;Re(),be.autoReset=e,Ae.enabled=t,Ae.autoUpdate=n,Ae.needsUpdate=r,Ae.type=i}function He(e){q(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ue(e){let t=e.target;t.removeEventListener(`dispose`,Ue),We(t)}function We(e){Ge(e),U.remove(e)}function Ge(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Te.releaseProgram(e)}),e.isShaderMaterial&&Te.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=st(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ce.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ie.setup(i,r,s,n,c);let h,g=Ne;if(c!==null&&(h=Se.get(c),g=Pe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*_e()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh)if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Se.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ke(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),de===!0&&ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rt(e,t,r),e.side=0,e.needsUpdate=!0,rt(e,t,r),e.side=2):rt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Oe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),fe=this.localClippingEnabled,de=ke.init(this.clippingPlanes,fe),de===!0&&ke.setGlobalState(this.clippingPlanes,t),D!==null&&Ae.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i)if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ke(o,n,t,e),r.add(o)}else Ke(i,n,t,e),r.add(i)}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let qe=null;function Je(e){qe&&qe(e)}function Ye(){Ze.stop()}function Xe(){Ze.start()}let Ze=new Rf;Ze.setAnimationLoop(Je),typeof self<`u`&&Ze.setContext(self),this.setAnimationLoop=function(e){qe=e,ze.setAnimationLoop(e),e===null?Ze.stop():Ze.start()},ze.addEventListener(`sessionstart`,Ye),ze.addEventListener(`sessionend`,Xe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){q(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ze.enabled===!0&&ze.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(t),t=ze.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Oe.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ue.setFromProjectionMatrix(pe,Js,t.reversedDepth),fe=this.localClippingEnabled,de=ke.init(this.clippingPlanes,fe),b=De.get(e,S.length),b.init(),S.push(b),ze.enabled===!0&&ze.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Qe(e,t,-1/0,T.sortObjects)}Qe(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(R,oe),ge=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,ge&&je.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&ke.beginShadows();let i=x.state.shadowsArray;if(Ae.render(i,e,t),de===!0&&ke.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];et(n,r,e,a)}ge&&je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];$e(b,e,n,n.viewport)}}else r.length>0&&et(n,r,e,t),ge&&je.render(e),$e(b,e,t)}N!==null&&M===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ie.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),de===!0&&ke.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Qe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(ue)){r&&z.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=we.update(e),a=e.material;a.visible&&b.push(e,i,a,n,z.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(ue))){let i=we.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),z.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),z.copy(e.boundingSphere.center)),z.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,z.z,s,t)}}else a.visible&&b.push(e,i,a,n,z.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Qe(i[e],t,n,r)}function $e(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&ke.setGlobalState(T.clippingPlanes,n),r&&H.viewport(F.copy(r)),i.length>0&&tt(i,t,n),a.length>0&&tt(a,t,n),o.length>0&&tt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Pc(1,1,{generateMipmaps:!0,type:e?Io:ko,minFilter:Oo,samples:Math.max(4,V.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Z.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),ge&&je.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&ke.setGlobalState(T.clippingPlanes,r),tt(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nt(o,t,n,s,l,c)}}function nt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rt(e,t,n){t.isScene!==!0&&(t=he);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Te.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Te.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=xe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ue),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return at(e,s),d}else s.uniforms=Te.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Te.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ke.uniform),at(e,s),r.needsLights=lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function it(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Mm.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function at(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ot(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function st(e,t,n,r,i){t.isScene!==!0&&(t=he),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Z.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=xe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=x.state.lights;if(de===!0&&(fe===!0||e!==P)){let t=e===P&&r.id===ee;ke.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ke.numPlanes||v.numIntersection!==ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=rt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(H.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==ee&&(ee=r.id,w=!0),v.needsLights){let e=ot(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||P!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,me.setFromMatrixPosition(e.matrixWorld)),V.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,w=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,W),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,W),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Me.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=$h()),w){if(O.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ct(k,E),a&&r.fog===!0&&Ee.refreshFogUniforms(k,a),Ee.refreshMaterialUniforms(k,r,L,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}Mm.upload(B,it(v),k,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Mm.upload(B,it(v),k,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Le.update(n,S),Le.bind(n,S)}}return S}function ct(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,H.viewport(F),H.scissor(te),H.setScissorTest(ne),ee=-1;return}else if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(se).multiplyScalar(L).floor(),te.copy(ce).multiplyScalar(L).floor(),ne=le;if(n!==0&&(r=O),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(F),H.scissor(te),H.setScissorTest(ne),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function ut(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=V.textureFormatReadable(e.format),t.__typeReadable=V.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=ut(o);if(u.__formatReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Fe.convert(c),Fe.convert(l),a)}finally{let e=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=ut(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Fe.convert(l),Fe.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rc(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Fe.convert(t.format),_=Fe.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,k),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Js}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Z._getDrawingBufferColorSpace(e),t.unpackColorSpace=Z._getUnpackColorSpace()}},tg=`/assets/earth_atmos_2048-d1pdJ3jg.jpg`,ng=`/assets/earth_clouds_1024-Drs1B1Zj.png`;function rg(){let e=(0,I.useRef)(null);return(0,I.useEffect)(()=>{let t=e.current;if(!t)return;let n=t.clientWidth||400,r=t.clientHeight||400,i=new bl,a=new mf(38,n/r,.1,1e3);a.position.set(0,0,7.2),a.lookAt(0,0,0);let o=new eg({antialias:!0,alpha:!0,powerPreference:`high-performance`});o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setSize(n,r),o.toneMapping=4,o.toneMappingExposure=1.15,t.appendChild(o.domElement);let s=new dl;s.rotation.x=.22,s.rotation.y=1.35,i.add(s);let c=new ef,l=c.load(tg);l.colorSpace=Hs;let u=c.load(ng),d=1.58,f=new Ru(new hd(d,64,64),new Ed({map:l,roughness:.62,metalness:.08}));s.add(f);let p=new Ru(new hd(d*1.012,64,64),new Ed({map:u,transparent:!0,opacity:.38,blending:2,depthWrite:!1}));s.add(p);let m=new Ru(new hd(d*1.12,48,48),new wd({vertexShader:`
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.64 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
          gl_FragColor = vec4(0.85, 0.85, 0.88, 1.0) * intensity * 0.7;
        }
      `,blending:2,side:1,transparent:!0,depthWrite:!1}));s.add(m);let h=(e,t,n,r=0)=>{let i=(90-e)*(Math.PI/180),a=(t+180)*(Math.PI/180),o=n+r;return new Y(-(o*Math.sin(i)*Math.cos(a)),o*Math.cos(i),o*Math.sin(i)*Math.sin(a))},g=[{lat:6.9271,lon:79.8612},{lat:51.5074,lon:-.1278},{lat:40.7128,lon:-74.006},{lat:37.7749,lon:-122.4194},{lat:1.3521,lon:103.8198},{lat:25.2048,lon:55.2708},{lat:-33.8688,lon:151.2093},{lat:35.6762,lon:139.6503},{lat:50.1109,lon:8.6821},{lat:-26.2041,lon:28.0473},{lat:-23.5505,lon:-46.6333}],_=[],v=new md(.02,.046,24),y=new hd(.025,16,16),b=new Eu({color:16448250});g.forEach(e=>{let t=h(e.lat,e.lon,d,.01),n=t.clone().normalize(),r=new Ru(y,b);r.position.copy(t),s.add(r);let i=new Eu({color:13948120,side:2,transparent:!0,opacity:.8}),a=new Ru(v,i);a.position.copy(t),a.quaternion.setFromUnitVectors(new Y(0,0,1),n),s.add(a),_.push({ring:a,pulseOffset:Math.random()*Math.PI*2})});let x=[[0,1],[0,4],[0,5],[0,6],[0,7],[1,2],[2,3],[1,8],[4,7],[4,6],[5,9],[2,10],[3,7]],S=[],C=new hd(.034,16,16);x.forEach(([e,t],n)=>{let r=h(g[e].lat,g[e].lon,d,.012),i=h(g[t].lat,g[t].lon,d,.012),a=r.distanceTo(i),o=r.clone().add(i).multiplyScalar(.5),c=d*(.16+Math.min(a*.1,.28));o.normalize().multiplyScalar(d+c);let l=new fd(r,o,i),u=l.getPoints(40),f=new ed(new mu().setFromPoints(u),new Ku({color:n%2==0?15000807:10592682,transparent:!0,opacity:.62}));s.add(f);let p=new Eu({color:16777215,transparent:!0,opacity:.95}),m=new Ru(C,p);s.add(m),S.push({curve:l,photon:m,progress:Math.random(),speed:.0035+Math.random()*.003})});let w=new vf(16777215,1.55);i.add(w);let T=new _f(16777215,1.6);T.position.set(5,3,4),i.add(T);let E=new _f(15000807,.65);E.position.set(-5,-2,-3),i.add(E);let D=!1,O=0,k=0,A=0,j=0,M=e=>{D=!0,O=e.clientX,k=e.clientY,A=0,j=0},N=e=>{if(!D)return;let t=e.clientX-O,n=e.clientY-k;A=t*.005,j=n*.005,s.rotation.y+=A,s.rotation.x=Math.max(-.6,Math.min(.6,s.rotation.x+j)),O=e.clientX,k=e.clientY},ee=()=>{D=!1},P=o.domElement;P.addEventListener(`pointerdown`,M),window.addEventListener(`pointermove`,N),window.addEventListener(`pointerup`,ee);let F,te=new Ff,ne=()=>{F=requestAnimationFrame(ne);let e=te.getElapsedTime();D||(A*=.95,j*=.95,s.rotation.y+=.0022+A,s.rotation.x=Math.max(-.6,Math.min(.6,s.rotation.x+j))),p.rotation.y+=7e-4,S.forEach(e=>{e.progress=(e.progress+e.speed)%1;let t=e.curve.getPoint(e.progress);e.photon.position.copy(t);let n=1+Math.sin(e.progress*Math.PI)*.35;e.photon.scale.set(n,n,n)}),_.forEach(t=>{let n=(Math.sin(e*3+t.pulseOffset)+1)*.5,r=1+n*1.5;t.ring.scale.set(r,r,r),t.ring.material.opacity=.8*(1-n*.7)}),o.render(i,a)};ne();let re=new ResizeObserver(()=>{if(!t)return;let e=t.clientWidth,n=t.clientHeight;e===0||n===0||(a.aspect=e/n,a.updateProjectionMatrix(),o.setSize(e,n))});return re.observe(t),()=>{cancelAnimationFrame(F),re.disconnect(),P.removeEventListener(`pointerdown`,M),window.removeEventListener(`pointermove`,N),window.removeEventListener(`pointerup`,ee),t.contains(o.domElement)&&t.removeChild(o.domElement),o.dispose()}},[]),(0,R.jsxs)(`div`,{className:`world-connecting-container`,style:{position:`relative`,width:`100%`,maxWidth:`min(430px, 88vw)`,aspectRatio:`1 / 1`,margin:`0 auto`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`grab`,userSelect:`none`,touchAction:`pan-y`},children:[(0,R.jsx)(`div`,{style:{position:`absolute`,width:`82%`,height:`82%`,borderRadius:`50%`,background:`radial-gradient(circle, rgba(14, 138, 168, 0.18) 0%, rgba(11, 107, 132, 0.08) 50%, transparent 72%)`,filter:`blur(35px)`,pointerEvents:`none`}}),(0,R.jsx)(`div`,{ref:e,style:{width:`100%`,height:`100%`,position:`relative`,zIndex:1}})]})}var ig=`a72d1214c02e65062ba2c310682b6764`;function ag(){let[e,t]=(0,I.useState)({name:``,email:``,subject:``,message:``}),[n,r]=(0,I.useState)(`idle`),[i,a]=(0,I.useState)(``),o=e=>/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(e.trim()),s=e=>{let{name:n,value:r}=e.target;t(e=>({...e,[n]:r})),n===`email`&&i&&(!r.trim()||o(r))&&a(``)};return(0,R.jsxs)(`section`,{id:`contact`,className:`section section-light contact-section`,style:{position:`relative`,overflow:`hidden`},children:[(0,R.jsx)(`div`,{className:`contact-ambient-glow-1`,style:{position:`absolute`,top:`-10%`,right:`5%`,width:`500px`,height:`500px`,borderRadius:`50%`,filter:`blur(60px)`,pointerEvents:`none`}}),(0,R.jsx)(`div`,{className:`contact-ambient-glow-2`,style:{position:`absolute`,bottom:`-10%`,left:`5%`,width:`500px`,height:`500px`,borderRadius:`50%`,filter:`blur(60px)`,pointerEvents:`none`}}),(0,R.jsxs)(`div`,{className:`container`,style:{position:`relative`,zIndex:1},children:[(0,R.jsx)(`div`,{style:{marginBottom:`38px`},children:(0,R.jsx)(`h2`,{style:{fontSize:`clamp(1.9rem, 4vw, 3.2rem)`,fontWeight:900,color:`var(--color-text-primary)`,letterSpacing:`-0.03em`,lineHeight:1.15,margin:0},children:`Let's Build Something Together`})}),(0,R.jsxs)(`div`,{className:`contact-main-grid`,children:[(0,R.jsx)(`div`,{className:`contact-card-white`,children:n===`activation_pending`?(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,textAlign:`center`,padding:`45px 20px`,gap:`16px`},children:[(0,R.jsx)(`div`,{style:{background:`#FEF3C7`,padding:`18px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,border:`1.5px solid rgba(217, 119, 6, 0.3)`,boxShadow:`0 8px 24px rgba(217, 119, 6, 0.15)`},children:(0,R.jsx)(P,{size:44,style:{color:`#D97706`}})}),(0,R.jsx)(`h3`,{style:{fontSize:`1.35rem`,fontWeight:800,color:`var(--color-text-primary)`,margin:0},children:`Activation Email Sent to Gmail!`}),(0,R.jsxs)(`p`,{style:{color:`var(--color-text-secondary)`,maxWidth:`420px`,fontSize:`0.94rem`,lineHeight:1.6},children:[`FormSubmit needs a one-time activation. Please open your Gmail (`,(0,R.jsx)(`strong`,{children:`rashmindaluvihare@gmail.com`}),`) or Spam folder, and click the `,(0,R.jsx)(`strong`,{children:`"Activate Form"`}),` link in the latest email.`]}),(0,R.jsx)(`button`,{onClick:()=>r(`idle`),className:`btn-primary`,style:{marginTop:`10px`},children:`Back to Form`})]}):n===`success`?(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,textAlign:`center`,padding:`50px 20px`,gap:`16px`},children:[(0,R.jsx)(`div`,{style:{background:`rgba(24, 24, 27, 0.12)`,padding:`18px`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,border:`1.5px solid rgba(24, 24, 27, 0.25)`,boxShadow:`0 8px 24px rgba(24, 24, 27, 0.2)`},children:(0,R.jsx)(h,{size:46,style:{color:`#18181B`}})}),(0,R.jsx)(`h3`,{style:{fontSize:`1.5rem`,fontWeight:800,color:`var(--color-text-primary)`,margin:0},children:`Message Sent Successfully!`}),(0,R.jsx)(`p`,{style:{color:`var(--color-text-secondary)`,maxWidth:`420px`,fontSize:`0.96rem`,lineHeight:1.6},children:`Thank you for reaching out, Rashminda has received your message and will respond promptly.`}),(0,R.jsx)(`button`,{onClick:()=>r(`idle`),className:`btn-primary`,style:{marginTop:`12px`},children:`Send Another Message`})]}):(0,R.jsxs)(`form`,{onSubmit:async n=>{n.preventDefault();let i=e.email.trim();if(!(!e.name.trim()||!i||!e.message.trim())){if(!o(i)){a(`Please enter a valid Gmail address (must end with @gmail.com)`);return}a(``),r(`sending`);try{let n=await(await fetch(`https://formsubmit.co/ajax/${ig}`,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({name:e.name,email:e.email,_subject:`Portfolio Message: ${e.subject||`New Contact`} (from ${e.name})`,message:e.message,_template:`table`,_captcha:`false`})})).json();n.success===!0||n.success===`true`?(r(`success`),t({name:``,email:``,subject:``,message:``})):n.message&&n.message.toLowerCase().includes(`activation`)?r(`activation_pending`):r(`error`)}catch(e){console.error(`Error submitting form:`,e),r(`error`)}}},style:{display:`flex`,flexDirection:`column`,gap:`20px`},children:[(0,R.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,marginBottom:`4px`},children:(0,R.jsx)(`h3`,{style:{fontSize:`1.4rem`,fontWeight:800,color:`var(--color-text-primary)`,letterSpacing:`-0.02em`,margin:0},children:`Send a Message`})}),n===`error`&&(0,R.jsx)(`div`,{style:{padding:`12px 16px`,background:`#FEF2F2`,border:`1px solid #FECACA`,borderRadius:`10px`,color:`#DC2626`,fontSize:`0.9rem`,fontWeight:600},children:`Error sending message. Please reach out directly via email or WhatsApp.`}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,R.jsx)(`label`,{htmlFor:`name`,style:{fontSize:`0.8rem`,color:`var(--color-text-primary)`,fontWeight:700,textTransform:`uppercase`,letterSpacing:`0.04em`},children:`Your Name`}),(0,R.jsx)(`input`,{type:`text`,id:`name`,name:`name`,required:!0,value:e.name,onChange:s,className:`contact-input-light`,placeholder:`Kasun Perera`})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,R.jsx)(`label`,{htmlFor:`email`,style:{fontSize:`0.8rem`,color:`var(--color-text-primary)`,fontWeight:700,textTransform:`uppercase`,letterSpacing:`0.04em`},children:`Email Address`}),(0,R.jsx)(`input`,{type:`email`,id:`email`,name:`email`,required:!0,pattern:`[a-zA-Z0-9._%+\\-]+@gmail\\.com`,title:`Please enter a valid Gmail address (must end with @gmail.com)`,value:e.email,onChange:s,onBlur:e=>{let t=e.target.value.trim();t&&!o(t)?a(`Please enter a valid Gmail address (must end with @gmail.com)`):a(``)},className:`contact-input-light ${i?`contact-input-error`:``}`,placeholder:`kasun@gmail.com`}),i&&(0,R.jsx)(`span`,{className:`contact-error-msg`,children:i})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,R.jsx)(`label`,{htmlFor:`subject`,style:{fontSize:`0.8rem`,color:`var(--color-text-primary)`,fontWeight:700,textTransform:`uppercase`,letterSpacing:`0.04em`},children:`Subject`}),(0,R.jsx)(`input`,{type:`text`,id:`subject`,name:`subject`,value:e.subject,onChange:s,className:`contact-input-light`,placeholder:`Project inquiry or discussion`})]}),(0,R.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,R.jsx)(`label`,{htmlFor:`message`,style:{fontSize:`0.8rem`,color:`var(--color-text-primary)`,fontWeight:700,textTransform:`uppercase`,letterSpacing:`0.04em`},children:`Message`}),(0,R.jsx)(`textarea`,{id:`message`,name:`message`,required:!0,rows:4,value:e.message,onChange:s,className:`contact-input-light`,placeholder:`Write your message here...`,style:{resize:`vertical`}})]}),(0,R.jsxs)(`button`,{type:`submit`,disabled:n===`sending`,className:`contact-submit-btn`,children:[(0,R.jsx)(P,{size:18}),(0,R.jsx)(`span`,{children:n===`sending`?`Sending Message...`:`Send Message`})]})]})}),(0,R.jsx)(`div`,{className:`contact-globe-column`,style:{width:`100%`,display:`flex`,alignItems:`center`,justifyContent:`center`,position:`relative`},children:(0,R.jsx)(rg,{})})]})]}),(0,R.jsx)(`style`,{children:`
        .contact-section {
          padding: 95px 0;
        }

        .contact-ambient-glow-1 {
          background: radial-gradient(circle, rgba(228, 228, 231, 0.42) 0%, rgba(250, 250, 250, 0) 70%);
        }
        [data-theme="dark"] .contact-ambient-glow-1 {
          background: radial-gradient(circle, rgba(24, 24, 27, 0.16) 0%, rgba(9, 9, 11, 0) 70%);
        }
        .contact-ambient-glow-2 {
          background: radial-gradient(circle, rgba(24, 24, 27, 0.14) 0%, rgba(250, 250, 250, 0) 70%);
        }
        [data-theme="dark"] .contact-ambient-glow-2 {
          background: radial-gradient(circle, rgba(39, 39, 42, 0.16) 0%, rgba(9, 9, 11, 0) 70%);
        }

        .contact-main-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 36px;
          align-items: start;
        }

        .contact-card-white {
          background: #FFFFFF;
          border: 1px solid rgba(228, 228, 231, 0.95);
          border-radius: 20px;
          padding: 38px;
          box-shadow: 0 8px 30px rgba(9, 9, 11, 0.04), 0 1px 3px rgba(9, 9, 11, 0.02);
        }

        [data-theme="dark"] .contact-card-white {
          background: #141417;
          border-color: #27272A;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
        }

        [data-theme="dark"] .contact-card-white label {
          color: #D4D4D8 !important;
        }

        .direct-channels-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          width: 100%;
        }

        .contact-input-light {
          width: 100%;
          box-sizing: border-box;
          background: #F4F4F5;
          border: 1.5px solid #E4E4E7;
          color: #09090B;
          padding: 13px 16px;
          border-radius: 12px;
          outline: none;
          font-size: 1rem;
          font-family: inherit;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }

        [data-theme="dark"] .contact-input-light {
          background: #09090B;
          border-color: #27272A;
          color: #F4F4F5;
        }

        .contact-input-light:focus {
          background: #FFFFFF;
          border-color: #18181B;
          box-shadow: 0 0 0 3.5px rgba(24, 24, 27, 0.15);
        }

        [data-theme="dark"] .contact-input-light:focus {
          background: #141417;
          border-color: #18181B;
          box-shadow: 0 0 0 3.5px rgba(24, 24, 27, 0.25);
        }

        .contact-input-error,
        .contact-input-error:focus {
          border-color: #EF4444 !important;
          box-shadow: 0 0 0 3.5px rgba(239, 68, 68, 0.2) !important;
        }

        .contact-error-msg {
          color: #EF4444;
          font-size: 0.8rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 5px;
          animation: fadeIn 0.2s ease-in-out;
        }

        .contact-submit-btn {
          width: 100%;
          padding: 15px;
          font-size: 0.98rem;
          font-weight: 700;
          font-family: var(--font-display);
          color: #FFFFFF;
          background: linear-gradient(135deg, #18181B 0%, #27272A 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          box-shadow: 0 8px 24px rgba(24, 24, 27, 0.35);
          transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          margin-top: 4px;
        }

        .contact-submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(24, 24, 27, 0.48);
        }

        .channel-card-link {
          background: #FFFFFF;
          border: 1px solid rgba(228, 228, 231, 0.95);
          border-radius: 16px;
          padding: 16px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: #09090B;
          box-shadow: 0 4px 18px rgba(9, 9, 11, 0.03);
          transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          min-width: 0;
        }

        [data-theme="dark"] .channel-card-link {
          background: #141417;
          border-color: #27272A;
          color: #F4F4F5;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.3);
        }

        [data-theme="dark"] .channel-val {
          color: #F4F4F5 !important;
        }

        [data-theme="dark"] .channel-label {
          color: #A1A1AA !important;
        }

        [data-theme="dark"] .box-blue {
          background: rgba(250, 250, 250, 0.1) !important;
          color: #FAFAFA !important;
        }

        [data-theme="dark"] .box-emerald {
          background: rgba(250, 250, 250, 0.1) !important;
          color: #E4E4E7 !important;
        }

        .channel-card-link:hover {
          transform: translateY(-3px);
          border-color: #18181B;
          box-shadow: 0 10px 25px rgba(24, 24, 27, 0.15);
        }

        .channel-card-link:hover .channel-arrow {
          transform: translateX(3px);
          color: #18181B;
        }

        .channel-icon-box {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .box-blue { background: rgba(24, 24, 27, 0.1); color: #18181B; }
        .box-emerald { background: rgba(39, 39, 42, 0.1); color: #27272A; }

        .channel-label {
          display: block;
          font-family: var(--font-display);
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: #71717A;
        }

        .channel-val {
          margin: 2px 0 0 0;
          font-size: 0.86rem;
          font-weight: 700;
          color: #09090B;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .channel-arrow {
          margin-left: auto;
          color: #A1A1AA;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        @media (max-width: 960px) {
          .contact-section {
            padding: 65px 0;
          }
          .contact-main-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }

        @media (max-width: 640px) {
          .contact-section {
            padding: 50px 0;
          }
          .contact-card-white {
            padding: 22px 16px;
            border-radius: 16px;
          }
          .direct-channels-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .channel-card-link {
            padding: 14px 14px;
          }
          .channel-icon-box {
            width: 38px;
            height: 38px;
          }
          .channel-val {
            font-size: 0.82rem;
          }
        }
      `})]})}function og(){let[e,t]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=()=>{window.scrollY>350?t(!0):t(!1)};return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[]),(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`aside`,{"aria-label":`Social Channels`,className:`floating-social-dock`,children:[(0,R.jsxs)(`a`,{href:`https://www.linkedin.com/in/rashminda-aluvihare/`,target:`_blank`,rel:`noreferrer`,className:`floating-social-btn floating-social-btn-1`,"aria-label":`LinkedIn`,children:[(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`19`,height:`19`,stroke:`currentColor`,strokeWidth:`2.2`,fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,R.jsx)(`path`,{d:`M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z`}),(0,R.jsx)(`rect`,{x:`2`,y:`9`,width:`4`,height:`12`}),(0,R.jsx)(`circle`,{cx:`4`,cy:`4`,r:`2`})]}),(0,R.jsx)(`span`,{className:`floating-social-tooltip`,children:`LinkedIn`})]}),(0,R.jsxs)(`a`,{href:`https://github.com/rashminda-aluvihare`,target:`_blank`,rel:`noreferrer`,className:`floating-social-btn floating-social-btn-2`,"aria-label":`GitHub`,children:[(0,R.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`19`,height:`19`,stroke:`currentColor`,strokeWidth:`2.2`,fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,R.jsx)(`path`,{d:`M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4`}),(0,R.jsx)(`path`,{d:`M9 18c-4.51 2-5-2-7-2`})]}),(0,R.jsx)(`span`,{className:`floating-social-tooltip`,children:`GitHub`})]}),(0,R.jsxs)(`a`,{href:`mailto:rashmindaluvihare@gmail.com`,className:`floating-social-btn floating-social-btn-3`,"aria-label":`Email`,children:[(0,R.jsx)(C,{size:19,strokeWidth:2.2}),(0,R.jsx)(`span`,{className:`floating-social-tooltip`,children:`Email`})]}),(0,R.jsxs)(`a`,{href:`https://wa.me/94779743901?text=Hi%20Rashminda,%20I%20saw%20your%20portfolio!`,target:`_blank`,rel:`noreferrer`,className:`floating-social-btn floating-social-btn-4`,"aria-label":`WhatsApp`,children:[(0,R.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`19`,height:`19`,fill:`currentColor`,children:(0,R.jsx)(`path`,{d:`M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413`})}),(0,R.jsx)(`span`,{className:`floating-social-tooltip`,children:`WhatsApp`})]})]}),e&&(0,R.jsx)(`button`,{onClick:()=>{window.scrollTo({top:0,behavior:`smooth`})},className:`floating-scroll-top-btn`,"aria-label":`Scroll to top`,style:{position:`fixed`,bottom:`24px`,right:`20px`,width:`42px`,height:`42px`,borderRadius:`50%`,background:`linear-gradient(135deg, #27272A, #09090B)`,color:`#FFFFFF`,border:`1px solid rgba(255, 255, 255, 0.14)`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,boxShadow:`0 6px 20px rgba(0, 0, 0, 0.28)`,zIndex:99998,transition:`all 0.25s ease`},onMouseEnter:e=>{e.currentTarget.style.transform=`translateY(-3px) scale(1.08)`,e.currentTarget.style.boxShadow=`0 10px 24px rgba(0, 0, 0, 0.42)`},onMouseLeave:e=>{e.currentTarget.style.transform=`none`,e.currentTarget.style.boxShadow=`0 6px 20px rgba(0, 0, 0, 0.28)`},children:(0,R.jsx)(s,{size:18,strokeWidth:2.5})})]})}var sg=.55,cg=.14,lg=[`a`,`button`,`[role="button"]`,`.editorial-hero-domain-chip`,`.skill-logo-card`,`.nav-pill-link`,`.floating-social-btn`].join(`, `),ug=[`.project-card-banner`,`.single-cert-showcase`,`.about-editorial-canvas`].join(`, `),dg=`input, textarea, select, [contenteditable="true"]`;function fg(){let e=(0,I.useRef)(null),t=(0,I.useRef)(null),n=(0,I.useRef)(null),r=(0,I.useRef)(null);return(0,I.useEffect)(()=>{if(!window.matchMedia(`(hover: hover) and (pointer: fine)`).matches)return;let i=window.matchMedia(`(prefers-reduced-motion: reduce)`),a=i.matches,o=e.current,s=t.current,c=n.current,l=r.current;if(!o||!s)return;let u={x:-100,y:-100},d={x:-100,y:-100},f={x:-100,y:-100},p=!1,m=null,h=`default`,g=!1,_=null,v=(e,t=``)=>{e===h&&(!c||c.textContent===t)||(h=e,s.setAttribute(`data-mode`,e),o.setAttribute(`data-mode`,e),c&&(c.textContent=t))},y=e=>{p!==e&&(p=e,o.classList.toggle(`is-visible`,e),s.classList.toggle(`is-visible`,e),document.documentElement.classList.toggle(`has-custom-cursor`,e))},b=()=>{m===null&&(m=window.requestAnimationFrame(x))},x=()=>{m=null;let e=a?1:sg,t=a?1:cg;d.x+=(u.x-d.x)*e,d.y+=(u.y-d.y)*e,f.x+=(u.x-f.x)*t,f.y+=(u.y-f.y)*t,o.style.transform=`translate3d(${d.x.toFixed(2)}px, ${d.y.toFixed(2)}px, 0)`,s.style.transform=`translate3d(${f.x.toFixed(2)}px, ${f.y.toFixed(2)}px, 0)`;let n=Math.abs(u.x-f.x),r=Math.abs(u.y-f.y);p&&(n>.12||r>.12)&&(m=window.requestAnimationFrame(x))},S=e=>!e||!(e instanceof Element)?{mode:`default`,label:``}:e.closest(dg)?{mode:`text`,label:``}:e.closest(lg)?{mode:`pointer`,label:``}:e.closest(ug)?{mode:`media`,label:e.closest(`.project-card-banner`)?`VIEW`:`LOOK`}:{mode:`default`,label:``},C=e=>{u.x=e.clientX,u.y=e.clientY,p||(d.x=u.x,d.y=u.y,f.x=u.x,f.y=u.y,y(!0));let{mode:t,label:n}=S(e.target);v(t,n),b()},w=e=>{e.button===0&&(g=!0,s.classList.add(`is-pressed`),o.classList.add(`is-pressed`),l&&!a&&(l.style.transform=`translate3d(${e.clientX}px, ${e.clientY}px, 0)`,l.classList.remove(`is-pulsing`),l.offsetWidth,l.classList.add(`is-pulsing`),_&&window.clearTimeout(_),_=window.setTimeout(()=>{l.classList.remove(`is-pulsing`)},480)))},T=()=>{g&&(g=!1,s.classList.remove(`is-pressed`),o.classList.remove(`is-pressed`))},E=e=>{!e.relatedTarget&&!e.toElement&&y(!1)},D=()=>{y(!1)},O=e=>{a=e.matches};return window.addEventListener(`mousemove`,C,{passive:!0}),window.addEventListener(`mousedown`,w,{passive:!0}),window.addEventListener(`mouseup`,T,{passive:!0}),document.addEventListener(`mouseout`,E,{passive:!0}),window.addEventListener(`blur`,D,{passive:!0}),typeof i.addEventListener==`function`?i.addEventListener(`change`,O):typeof i.addListener==`function`&&i.addListener(O),()=>{document.documentElement.classList.remove(`has-custom-cursor`),window.removeEventListener(`mousemove`,C),window.removeEventListener(`mousedown`,w),window.removeEventListener(`mouseup`,T),document.removeEventListener(`mouseout`,E),window.removeEventListener(`blur`,D),typeof i.removeEventListener==`function`?i.removeEventListener(`change`,O):typeof i.removeListener==`function`&&i.removeListener(O),m!==null&&window.cancelAnimationFrame(m),_&&window.clearTimeout(_)}},[]),(0,R.jsxs)(`div`,{className:`editorial-cursor-layer`,"aria-hidden":`true`,children:[(0,R.jsx)(`div`,{ref:r,className:`editorial-cursor-ripple`}),(0,R.jsxs)(`div`,{ref:t,className:`editorial-cursor-ring`,"data-mode":`default`,children:[(0,R.jsx)(`span`,{className:`editorial-cursor-ring-inner`}),(0,R.jsx)(`span`,{ref:n,className:`editorial-cursor-label`})]}),(0,R.jsx)(`div`,{ref:e,className:`editorial-cursor-dot`,"data-mode":`default`,children:(0,R.jsx)(`span`,{className:`editorial-cursor-dot-inner`})})]})}function pg(){let[e,t]=(0,I.useState)(()=>localStorage.getItem(`portfolio-theme-v2`)||`light`);(0,I.useEffect)(()=>{document.documentElement.setAttribute(`data-theme`,e),localStorage.setItem(`portfolio-theme-v2`,e)},[e]);let n=()=>{t(e=>e===`dark`?`light`:`dark`)};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(fa,{}),(0,R.jsx)(Sa,{theme:e}),(0,R.jsx)(Aa,{}),(0,R.jsx)(ja,{}),(0,R.jsx)(Ma,{}),(0,R.jsx)(oe,{theme:e,toggleTheme:n}),(0,R.jsxs)(`main`,{style:{position:`relative`,zIndex:2},children:[(0,R.jsx)(ga,{}),(0,R.jsx)(Pa,{}),(0,R.jsx)(Ia,{}),(0,R.jsx)(lo,{}),(0,R.jsx)(Ba,{}),(0,R.jsx)(Wa,{}),(0,R.jsx)(Ja,{}),(0,R.jsx)(fo,{}),(0,R.jsx)(yo,{}),(0,R.jsx)(ag,{})]}),(0,R.jsx)(og,{theme:e,toggleTheme:n}),(0,R.jsx)(fg,{})]})}(0,ae.createRoot)(document.getElementById(`root`)).render((0,R.jsx)(I.StrictMode,{children:(0,R.jsx)(pg,{})}));