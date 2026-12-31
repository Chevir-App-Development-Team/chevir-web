const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hand3d-BCsN7eS1.js","assets/three.module-DMjJa7s4.js","assets/handPoses-C2ZA8Unx.js"])))=>i.map(i=>d[i]);
import"./base-BHjAEeh1.js";import{c as e,d as t,f as n,n as r,s as i,u as a}from"./contentSections-Btb39y9K.js";import{a as o,c as s,d as c,f as l,i as u,l as d,m as f,n as p,p as m,u as h}from"./navbar-B2tglqWf.js";/* empty css                  */import{a as g,o as _,s as v}from"./handPoses-C2ZA8Unx.js";import{t as y}from"./preload-helper-DdBB-4Xk.js";var b=`
<div id="splash" role="status" aria-live="polite">
  <span class="visually-hidden">${f(`home.splash.loading`)}</span>
</div>
`,x={ARCS_START:.3,ARCS_DURATION:.7,DOTS_DURATION:.45,BLINK_DOWN_DURATION:.18,BLINK_UP_DURATION:.25,BLINK_HOLD:.07,FLIGHT_DURATION:.75,HERO_LEAD:.15,HERO_DURATION:.18,HERO_STAGGER:.02};x.DOTS_START=x.ARCS_START+x.ARCS_DURATION,x.BLINK_START=x.DOTS_START+x.DOTS_DURATION,x.BLINK_DOWN_END=x.BLINK_START+x.BLINK_DOWN_DURATION,x.BLINK_UP_END=x.BLINK_DOWN_END+x.BLINK_UP_DURATION,x.FLIGHT_START=x.BLINK_UP_END+x.BLINK_HOLD,x.FLIGHT_END=x.FLIGHT_START+x.FLIGHT_DURATION,x.HERO_START=x.FLIGHT_END-x.HERO_LEAD;var S=h.r,C=8;function w(){document.querySelector(`[data-navbar]`)?.classList.add(`is-revealed`)}function T(){document.querySelector(`.hero`)?.classList.add(`is-revealed`)}function E(e){e.style.transition=`none`,getComputedStyle(e).opacity,e.style.opacity=`1`,getComputedStyle(e).opacity,e.style.transition=``}function D(e){e.style.opacity=``}function O(e){let t=document.getElementById(`splash`);document.documentElement.classList.remove(`preloading`),e&&e.start(),t&&(t.hidden=!0)}function k(){return`
  <defs>
    <linearGradient id="splash-grad-dot-left" x1="365.9" y1="594.3" x2="480.9" y2="594.3" gradientUnits="userSpaceOnUse">
      <stop class="splash-grad-stop" offset="0" stop-color="#0071ef"/>
      <stop class="splash-grad-stop" offset="1" stop-color="#0021bf"/>
    </linearGradient>
    <linearGradient id="splash-grad-dot-right" x1="599.1" y1="594.3" x2="714.1" y2="594.3" gradientUnits="userSpaceOnUse">
      <stop class="splash-grad-stop" offset="0" stop-color="#0071ef"/>
      <stop class="splash-grad-stop" offset="1" stop-color="#0021bf"/>
    </linearGradient>
    <linearGradient id="splash-grad-a" x1="19.7" y1="540.2" x2="528" y2="540.2" gradientUnits="userSpaceOnUse">
      <stop class="splash-grad-stop" offset="0" stop-color="#0071ef"/>
      <stop class="splash-grad-stop" offset="1" stop-color="#0021bf"/>
    </linearGradient>
    <linearGradient id="splash-grad-b" x1="552" y1="540" x2="1060.3" y2="540" gradientUnits="userSpaceOnUse">
      <stop class="splash-grad-stop" offset="0" stop-color="#0071ef"/>
      <stop class="splash-grad-stop" offset="1" stop-color="#0021bf"/>
    </linearGradient>
  </defs>
  <path data-logo-part="blob-a" fill="url(#splash-grad-a)" d="${s}"/>
  <path data-logo-part="blob-b" fill="url(#splash-grad-b)" d="${d}"/>
  <ellipse data-logo-part="dot-left" fill="url(#splash-grad-dot-left)" cx="${h.cx}" cy="${h.cy}" rx="${S}" ry="${S}"/>
  <ellipse data-logo-part="dot-right" fill="url(#splash-grad-dot-right)" cx="${c.cx}" cy="${c.cy}" rx="${S}" ry="${S}"/>
  `}function A(e,t){let n=document.getElementById(`splash`),r=document.querySelector(`.hero__desc`),i=document.querySelector(`.hero__nsosyal-btn`),a=document.querySelector(`.hero__scroll`),o=document.querySelector(`[data-navbar]`),s=document.querySelector(`.navbar__logo-svg--dark`),c=document.querySelector(`.navbar__logo-svg--light`),u=s.getBoundingClientRect(),d=document.createElement(`div`);d.classList.add(`splash__logo`),d.innerHTML=`<svg class="splash__logo-svg" viewBox="${l}">${k()}</svg>`,document.body.appendChild(d);let f=d.querySelector(`.splash__logo-svg`),p=Array.from(f.querySelectorAll(`[data-logo-part^="blob-"]`)),m=Array.from(f.querySelectorAll(`[data-logo-part^="dot-"]`)),h=f.querySelector(`[data-logo-part="dot-right"]`),g=Array.from(f.querySelectorAll(`.splash-grad-stop`)),v=window.innerWidth,y=window.innerHeight,b=Math.min(v,y)*.28,A=v/2-b/2,j=y/2-b/2;_.set(d,{position:`fixed`,top:0,left:0,margin:0,width:b,height:b,x:A,y:j,scale:.92,transformOrigin:`50% 50%`});let M={x:A+b/2,y:j+b/2},N={x:u.left+u.width/2,y:u.top+u.height/2},P=Math.hypot(v,y),F=_.timeline({paused:!0,onComplete:()=>{O(e),t()}});F.to(p,{opacity:1,duration:x.ARCS_DURATION,ease:`power2.out`},x.ARCS_START),F.to(d,{scale:1,duration:x.ARCS_DURATION,ease:`power2.out`},x.ARCS_START),F.to(m,{opacity:1,duration:x.DOTS_DURATION,ease:`power2.out`},x.DOTS_START),F.to(h,{attr:{ry:C},duration:x.BLINK_DOWN_DURATION,ease:`power2.in`},x.BLINK_START),F.to(h,{attr:{ry:S},duration:x.BLINK_UP_DURATION,ease:`power2.out`},x.BLINK_DOWN_END),F.to(d,{x:u.left,y:u.top,width:u.width,height:u.height,duration:x.FLIGHT_DURATION,ease:`power3.inOut`,onUpdate:function(){let e=this.ratio,t=M.x+(N.x-M.x)*e,r=M.y+(N.y-M.y)*e,i=P*(1-e);n.style.clipPath=`circle(${i}px at ${t}px ${r}px)`}},x.FLIGHT_START);function I(){let e=o?.classList.contains(`is-light`)??!1,t=e?c:s;e||F.to(g,{attr:{"stop-color":`#ffffff`},duration:x.FLIGHT_DURATION,ease:`power2.inOut`},x.FLIGHT_START),F.call(()=>{E(t),w(),T(),D(t),requestAnimationFrame(()=>d.remove())},[],x.FLIGHT_END)}return F.to([r,i,a].filter(Boolean),{autoAlpha:1,y:0,duration:x.HERO_DURATION,stagger:x.HERO_STAGGER,ease:`power2.out`},x.HERO_START),requestAnimationFrame(()=>{requestAnimationFrame(()=>{I(),F.play()})}),F}function j(e,t){let n=document.getElementById(`splash`);n&&n.parentElement!==document.body&&document.body.appendChild(n);let r=window.__SPLASH_SHOW__!==!1;g||!r?(w(),T(),O(e)):(e.stop(),A(e,t))}var M=`/`,N=`.hero, .statement, .roadmap, .next`,P=`
  <path d="M72.418 13.7919C72.418 8.92787 75.49 6.46387 80.354 6.46387V9.98387C77.794 9.98387 76.258 11.2319 76.258 13.7919V22.7519H72.418V13.7919Z" fill="currentColor"/>
  <path d="M66.6309 2.112C66.6309 0.959999 67.5589 0 68.7429 0C69.9269 0 70.8549 0.959999 70.8549 2.112C70.8549 3.328 69.9269 4.256 68.7429 4.256C67.5589 4.256 66.6309 3.328 66.6309 2.112ZM66.8229 22.752V6.752H70.6629V22.752H66.8229Z" fill="currentColor"/>
  <path d="M55.8488 22.752L49.8008 6.75195H53.9288L57.8328 17.6L61.7368 6.75195H65.8648L59.8168 22.752H55.8488Z" fill="currentColor"/>
  <path d="M38.0373 12.5118H46.0692C45.3972 10.9438 43.9573 10.0478 42.0373 10.0478C40.1493 10.0478 38.7093 10.9438 38.0373 12.5118ZM42.0373 19.5198C43.6372 19.5198 44.8853 18.9118 45.6533 17.7918H49.8452C48.7892 21.0238 45.9412 23.0398 42.0692 23.0398C37.1092 23.0398 33.7812 19.7118 33.7812 14.7518C33.7812 9.82383 37.1092 6.52783 42.0692 6.52783C47.0292 6.52783 50.3252 9.82383 50.3252 14.7518C50.3252 15.1998 50.2932 15.6158 50.2612 16.0318H37.7492C38.1652 18.2398 39.7653 19.5198 42.0373 19.5198Z" fill="currentColor"/>
  <path d="M21.4455 0.352051V7.87205C22.3735 7.00805 23.6855 6.46405 25.4775 6.46405C30.2455 6.46405 32.3255 10.4321 32.3255 13.2161V22.7521H28.4855V13.3121C28.4855 11.0401 26.8215 10.0161 24.9655 10.0161C23.1095 10.0161 21.4455 11.0401 21.4455 13.3121V22.7521H17.6055V0.352051H21.4455Z" fill="currentColor"/>
  <path d="M3.84 14.7838C3.84 17.7598 5.6 19.5198 8.256 19.5198C10.208 19.5198 11.648 18.5918 12.32 16.9598H16.32C15.456 20.6718 12.48 23.0398 8.288 23.0398C3.328 23.0398 0 19.7118 0 14.7518C0 9.82383 3.328 6.52783 8.288 6.52783C12.448 6.52783 15.456 8.86383 16.288 12.5118H12.288C11.616 10.9438 10.176 10.0478 8.256 10.0478C5.6 10.0478 3.84 11.8078 3.84 14.7838Z" fill="currentColor"/>
`,F=u({page:`home`}),I=m(`hero-fallback`),L=`
<section class="hero" id="top" aria-label="${f(`common.brand.name`)}">
  <div class="hero__bg" aria-hidden="true"></div>
  <canvas class="hero__scene" data-hero-canvas aria-hidden="true"></canvas>
  <svg class="hero__wordmark" viewBox="0 0 81 24" aria-hidden="true">${P}</svg>
  <div class="hero__content">
    <p class="hero__tagline hero__desc">
      <span class="hero__tagline-line hero__tagline-line--light">${f(`home.hero.title.line1`)}</span>
      <span class="hero__tagline-line hero__tagline-line--bold">${f(`home.hero.title.line2`)}</span>
    </p>
    <a href="${M}nsosyal/" class="hero__nsosyal-btn">${f(`common.nav.nsosyal`)} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>

    <div class="hero__logo-slot" aria-hidden="true">
      <svg class="brand-logo" viewBox="${l}">${I}</svg>
    </div>

    <div class="hero__mobile-actions">
      <a class="hero__mobile-cta" href="${M}#pilot">${f(`common.nav.cta`)}</a>
      <a class="hero__mobile-secondary" href="${M}tercume/">${f(`common.nav.tercume`)}</a>
    </div>
  </div>
</section>
`;function R(){try{let e=document.createElement(`canvas`);return!!(window.WebGLRenderingContext&&(e.getContext(`webgl`)||e.getContext(`experimental-webgl`)))}catch{return!1}}function z(e){document.querySelector(`.hero__logo-slot`)?.classList.toggle(`is-fallback`,e)}function B(){if(g){z(!0);return}let e=document.querySelector(`[data-hero-canvas]`),t=document.querySelector(`.hero__logo-slot`),n=document.querySelector(`.hero`);if(!e||!t||!n||!R()){z(!0);return}function r(){y(async()=>{let{initHand3D:e}=await import(`./hand3d-BCsN7eS1.js`);return{initHand3D:e}},__vite__mapDeps([0,1,2])).then(({initHand3D:t})=>{t(e),e.classList.add(`is-active`)}).catch(()=>{z(!0)})}if(document.documentElement.classList.contains(`preloading`)){let e=new MutationObserver(()=>{document.documentElement.classList.contains(`preloading`)||(r(),e.disconnect())});e.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]})}else r()}function V(){B()}function H(){let e=document.querySelector(`[data-navbar]`);if(!e)return;let t=()=>e.classList.toggle(`is-scrolled`,window.scrollY>40);window.addEventListener(`scroll`,t,{passive:!0}),t(),p(e,{lightSelector:N,heroSelector:`.hero`})}var U=`
<section class="statement" id="statement" aria-label="${f(`home.statement.ariaLabel`)}">
  <div class="reveal statement__content">
    <p class="statement__line">
      ${f(`home.statement.line1`)}
    </p>
    <p class="statement__line">
      ${f(`home.statement.line2`)}
    </p>
    <p class="statement__line">
      ${f(`home.statement.line3`)}
    </p>
  </div>
</section>
`,W=`/`,G=1600,K=1e3,q=1,J=30,Y=120,X=[{key:`how`,href:o(`haqqimizda`),img:`${W}img/home/card-how.jpg`},{key:`try`,href:o(`tercume`),img:`${W}img/home/card-try.jpg`},{key:`wins`,href:o(`ugurlar`),img:`${W}img/home/card-wins.jpg`}];function Z(e,t){let n=t===q,r=`next-panel-${e.key}`,i=`next-trigger-${e.key}`;return`
      <li class="next__item${n?` is-active`:``}" data-next-item="${t}">
        <button
          type="button"
          class="next__trigger"
          id="${i}"
          data-next-trigger="${t}"
          aria-expanded="${n}"
          aria-controls="${r}"
        >
          <span class="next__item-title">${f(`home.next.item.${t}.title`)}</span>
        </button>
        <div class="next__item-body" id="${r}" role="region" aria-labelledby="${i}">
          <div class="next__item-body-inner">
            <div class="next__item-content">
              <p class="next__item-desc">${f(`home.next.item.${t}.desc`)}</p>
              <a class="next__cta" href="${e.href}">${f(`home.next.item.${t}.cta`)}</a>
            </div>
          </div>
        </div>
      </li>`}function Q(e,t){let n=t===q,r=n?``:` loading="lazy"`;return`
      <img
        class="next__img${n?` is-active`:``}"
        data-next-img="${t}"
        src="${e.img}"
        alt="${f(`home.next.item.${t}.imgAlt`)}"
        width="${G}"
        height="${K}"${r}
      />`}var $=`
<section class="next" aria-labelledby="next-heading">
  <div class="reveal">
    <h2 id="next-heading" class="next__heading">${f(`home.next.heading`)}</h2>
    <div class="next__grid">
      <ol class="next__list">
        ${X.map(Z).join(`
`)}
      </ol>
      <div class="next__media">
        ${X.map(Q).join(`
`)}
      </div>
    </div>
  </div>
</section>
`,ee=500;function te(){let e=document.querySelector(`.next`);if(!e)return;let t=e.querySelector(`.next__list`),n=Array.from(e.querySelectorAll(`.next__item`)),r=Array.from(e.querySelectorAll(`[data-next-trigger]`)),i=Array.from(e.querySelectorAll(`[data-next-img]`)),a=n.map(e=>e.querySelector(`.next__item-body`)),o=window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,s=q,c=null,l=q,u=null,d=null;function f(e){let t=a[e],n=i[e];t.style.willChange=`grid-template-rows`,n.style.willChange=`opacity, transform`,setTimeout(()=>{t.style.willChange=``,n.style.willChange=``},ee)}function p(){let e=c??s;e!==l&&(f(l),f(e),l=e),n.forEach((e,t)=>e.classList.toggle(`is-active`,t===l)),r.forEach((e,t)=>e.setAttribute(`aria-expanded`,String(t===l))),i.forEach((e,t)=>e.classList.toggle(`is-active`,t===l))}o&&(n.forEach((e,t)=>{e.addEventListener(`mouseenter`,()=>{clearTimeout(d),clearTimeout(u),u=setTimeout(()=>{c=t,p()},J)})}),t.addEventListener(`mouseleave`,()=>{clearTimeout(u),d=setTimeout(()=>{c=null,p()},Y)})),n.forEach((e,t)=>{let n=r[t];n.addEventListener(`focusin`,()=>{clearTimeout(u),clearTimeout(d),c=t,p()}),n.addEventListener(`focusout`,()=>{c===t&&(c=null),p()}),n.addEventListener(`click`,()=>{clearTimeout(u),clearTimeout(d),s=t,c=null,p()})})}var ne=`
${i}

${$}

${r}
`;function re(){a(),t(),e(),te()}document.querySelector(`#app`).innerHTML=`
${F}
${b}
${L}
${U}
${ne}
`;var ie=n();V(),j(ie,()=>{}),H(),re(),window.addEventListener(`load`,()=>v.refresh());