import"./base-BHjAEeh1.js";import{f as e,n as t,u as n}from"./contentSections-Btb39y9K.js";import{i as r,m as i,n as a,r as o}from"./navbar-B2tglqWf.js";import{a as s,s as c}from"./handPoses-C2ZA8Unx.js";var l=`/`,u=`<svg class="merheleler-card__link-icon" viewBox="0 0 11 11" aria-hidden="true"><path d="M3 8 8 3M4 3h4v4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,d=[`abidə`,`abituriyent`,`abonent`,`absurd`,`abzas`,`adaptasiya`,`abort`,`addım`],f=`
<section class="merheleler-head page-head" aria-labelledby="merheleler-head-heading">
  <div class="reveal">
    <h1 id="merheleler-head-heading" class="merheleler-head__title">
      <span class="merheleler-head__title-light">${i(`merheleler.head.title.line1`)}</span>
      <span class="merheleler-head__title-bold">${i(`merheleler.head.title.line2`)}</span>
    </h1>
  </div>
</section>
`,p=`
<section class="merheleler-rows" aria-label="${i(`merheleler.head.title.line1`)} ${i(`merheleler.head.title.line2`)}">
  <div class="reveal">
    <div class="merheleler-pin">
      <div class="merheleler-track">
        <div class="merheleler-track__line">
          <div class="merheleler-track__fill" data-track-fill></div>
        </div>
        <div class="merheleler-grid">
          <div class="merheleler-column is-active" data-column="0">
            <div class="merheleler-column__head">
              <span class="merheleler-node is-active" data-node></span>
              <span class="merheleler-pill merheleler-pill--now">${i(`merheleler.row.0.label`)}</span>
            </div>
            <div class="merheleler-trackcard is-active" data-card>
              <div class="merheleler-trackcard__visual">
                <div class="merheleler-code">
                  <span class="merheleler-code__tag">${i(`merheleler.row.0.exampleLabel`)}</span>
                  <pre class="merheleler-code__block"><code>POST /v1/translate
{ "text": "salam", "to": "azsl" }</code></pre>
                </div>
              </div>
              <h3 class="merheleler-trackcard__title">${i(`home.roadmap.item.0.title`)}</h3>
              <p class="merheleler-trackcard__desc">${i(`home.roadmap.item.0.desc`)}</p>
            </div>
          </div>
          <div class="merheleler-column" data-column="1">
            <div class="merheleler-column__head">
              <span class="merheleler-node" data-node></span>
              <span class="merheleler-pill merheleler-pill--next">${i(`merheleler.row.1.label`)}</span>
            </div>
            <div class="merheleler-trackcard" data-card>
              <div class="merheleler-trackcard__visual">
                <div class="merheleler-dict">
                  <ul class="merheleler-dict__list">
                    ${d.slice(0,6).map(e=>`<li class="merheleler-dict__item">${e}</li>`).join(`
                    `)}
                  </ul>
                </div>
              </div>
              <h3 class="merheleler-trackcard__title">${i(`home.roadmap.item.2.title`)}</h3>
              <p class="merheleler-trackcard__desc">${i(`home.roadmap.item.2.desc`)}</p>
            </div>
          </div>
          <div class="merheleler-column" data-column="2">
            <div class="merheleler-column__head">
              <span class="merheleler-node" data-node></span>
              <span class="merheleler-pill merheleler-pill--future">${i(`merheleler.row.2.label`)}</span>
            </div>
            <div class="merheleler-trackcard" data-card>
              <div class="merheleler-trackcard__visual">
                <div class="merheleler-phone">
                  <div class="merheleler-phone__screen">
                    <img
                      class="merheleler-phone__img"
                      src="${l}img/home/card-try.jpg"
                      alt="${i(`home.next.item.1.imgAlt`)}"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <h3 class="merheleler-trackcard__title">${i(`home.roadmap.item.1.title`)}</h3>
              <p class="merheleler-trackcard__desc">${i(`home.roadmap.item.1.desc`)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`,m=`
<section class="merheleler-cards" aria-label="${i(`merheleler.card.0.heading`)} / ${i(`merheleler.card.1.heading`)}">
  <div class="reveal">
    <div class="merheleler-cards__grid">
      <div class="merheleler-card merheleler-card--dark">
        <h3 class="merheleler-card__heading">${i(`merheleler.card.0.heading`)}</h3>
        <p class="merheleler-card__desc">${i(`merheleler.card.0.desc`)}</p>
        <!-- TODO: /icma/ hazır olanda href yenilə -->
        <a class="merheleler-card__cta" href="${l}icma/">${i(`merheleler.card.0.cta`)}</a>
      </div>
      <div class="merheleler-card merheleler-card--light">
        <h3 class="merheleler-card__heading">${i(`merheleler.card.1.heading`)}</h3>
        <p class="merheleler-card__desc">${i(`merheleler.card.1.desc`)}</p>
        <!-- TODO: Seeder linki gələcək -->
        <a class="merheleler-card__cta" href="#" target="_blank" rel="noopener noreferrer">
          ${i(`merheleler.card.1.cta`)}
          ${u}
        </a>
      </div>
    </div>
  </div>
</section>
`;function h(){let e=document.querySelector(`.merheleler-rows`);if(!e)return;let t=e.querySelector(`.merheleler-pin`),n=e.querySelector(`.merheleler-track`),r=n.querySelector(`[data-track-fill]`),i=Array.from(e.querySelectorAll(`[data-column]`)),a=i.map(e=>e.querySelector(`[data-node]`)),o=i.map(e=>e.querySelector(`[data-card]`)),c=document.querySelector(`[data-navbar]`);function l(){i.forEach(e=>e.classList.add(`is-active`)),a.forEach(e=>e.classList.add(`is-active`)),o.forEach(e=>e.classList.add(`is-active`)),r.style.transform=`scale(1)`}if(s){l();return}let u=window.matchMedia(`(max-width: 767px)`),d=u.matches,f=!1,p=420,m=0,h=0,g=a.map(()=>0),_=0,v=0,y=null,b=null,x=null,S=!1;function C(){let e=n.getBoundingClientRect();g=a.map(t=>{let n=t.getBoundingClientRect();return d?e.height?(n.top+n.height/2-e.top)/e.height:0:e.width?(n.left+n.width/2-e.left)/e.width:0}),g[0]=0}function w(){let e=window.innerHeight,r=c?c.getBoundingClientRect().height:0,i=n.offsetHeight;i+r+48>e?(f=!1,t.classList.remove(`is-pinned`),p=Math.min(640,Math.max(420,e*.6)),h=Math.min(n.getBoundingClientRect().top,e*.7)):(f=!0,p=Math.min(700,Math.max(450,e*.7)),m=Math.max(r+24,(e-i)/2),t.style.setProperty(`--pin-top`,`${m}px`),t.style.setProperty(`--pin-wrapper-height`,`${i+p}px`),t.classList.add(`is-pinned`))}function T(){f=!1,t.classList.remove(`is-pinned`),t.style.removeProperty(`--pin-top`),t.style.removeProperty(`--pin-wrapper-height`)}function E(){if(d){let e=n.getBoundingClientRect();return e.height?Math.min(e.height,Math.max(0,window.innerHeight*.7-e.top))/e.height:0}if(f){let e=t.getBoundingClientRect();return Math.min(1,Math.max(0,(m-e.top)/p))}let e=n.getBoundingClientRect();return Math.min(1,Math.max(0,(h-e.top)/p))}function D(e){r.style.transform=d?`scaleY(${e})`:`scaleX(${e})`,i.forEach((t,n)=>{let r=e>=g[n];t.classList.toggle(`is-active`,r),a[n].classList.toggle(`is-active`,r),o[n].classList.toggle(`is-active`,r)})}function O(e){let t=b?e-b:16.67;b=e,v+=(_-v)*(1-.9**(t/16.67)),Math.abs(_-v)<5e-4?(v=_,D(v),y=null,b=null):(D(v),y=requestAnimationFrame(O))}function k(){y||=(b=null,requestAnimationFrame(O))}function A(){_=E(),k()}function j(){clearTimeout(x),x=setTimeout(()=>{d=u.matches,d?T():w(),C(),_=E(),v=_,D(v)},150)}function M(){S||(S=!0,_=E(),v=_,D(v),window.addEventListener(`scroll`,A,{passive:!0}),window.addEventListener(`resize`,j,{passive:!0}))}function N(){S&&(S=!1,window.removeEventListener(`scroll`,A),window.removeEventListener(`resize`,j),y&&=(cancelAnimationFrame(y),null),b=null)}function P(){let e=performance.now();_=1;function t(n){let r=Math.min(1,(n-e)/1600);v=r,D(v),r<1&&requestAnimationFrame(t)}requestAnimationFrame(t)}d||w(),C(),_=E(),v=_,D(v),document.documentElement.scrollHeight-window.innerHeight<p+40?P():new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting?M():N()})},{rootMargin:`100% 0px`}).observe(t),window.addEventListener(`load`,()=>{d=u.matches,d||w(),C(),_=E(),v=_,D(v)},{once:!0})}document.querySelector(`#app`).innerHTML=`
${r({page:`merheleler`})}
${f}
${p}
${m}
${t}
`,e();var g=document.querySelector(`[data-navbar]`);o(g),a(g,{lightSelector:`.merheleler-head, .merheleler-rows, .merheleler-cards`}),n(),h(),window.addEventListener(`load`,()=>c.refresh());