import"./base-BHjAEeh1.js";import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,r as c,t as l,u}from"./contentSections-Btb39y9K.js";import{i as d,m as f,n as p,r as m}from"./navbar-B2tglqWf.js";/* empty css                  */import{i as h,o as g,s as _}from"./handPoses-C2ZA8Unx.js";var v=`
<section class="about-head" aria-labelledby="about-head-heading">
  <div class="about-head__inner">
    <h1 id="about-head-heading" class="about-head__title">
      <span class="about-head__title-light">${f(`haqqimizda.hero.title.line1`)}</span>
      <span class="about-head__title-bold">${f(`haqqimizda.hero.title.line2`)}</span>
    </h1>
    <p class="about-head__lead">${f(`haqqimizda.hero.lead`)}</p>
  </div>
  <a class="about-head__cue" href="#problem-heading">
    <span>${f(`haqqimizda.hero.scrollCue`)}</span>
    <svg class="about-head__cue-icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </a>
</section>
`,y=`/`,b=`
<section class="pipeline" id="how-it-works" aria-labelledby="pipeline-heading">
  <div class="pipeline__intro">
    <h2 id="pipeline-heading" class="pipeline__heading">${f(`home.pipeline.heading`)}</h2>
    <p class="pipeline__lead">
      ${f(`home.pipeline.lead`)}
    </p>
  </div>
  <div class="pipeline__grid">
    <div class="pipeline__media" aria-hidden="true"></div>
    <ol class="pipeline__steps">
      <li class="pipeline__step" data-step="0" data-channel="signed">
        <span class="pipeline__number">01</span>
        <h3 class="pipeline__step-title" id="pipeline-step-title-0">
          ${f(`home.pipeline.step.0.title`)}
        </h3>
        <p class="pipeline__step-desc">
          ${f(`home.pipeline.step.0.desc`)}
        </p>
        <div class="pipeline__step-media">
          <video
            class="pipeline__video"
            data-step-video="0"
            muted
            loop
            playsinline
            preload="metadata"
            poster="${y}media/track.jpg"
            aria-labelledby="pipeline-step-title-0"
            aria-describedby="pipeline-step-video-desc-0"
          >
            <source src="${y}media/track.webm" type="video/webm" />
            <source src="${y}media/track.mp4" type="video/mp4" />
          </video>
          <p class="visually-hidden" id="pipeline-step-video-desc-0">
            ${f(`home.pipeline.step.0.videoDesc`)}
          </p>
        </div>
      </li>
      <li class="pipeline__step" data-step="1" data-channel="signed">
        <span class="pipeline__number">02</span>
        <h3 class="pipeline__step-title" id="pipeline-step-title-1">${f(`home.pipeline.step.1.title`)}</h3>
        <p class="pipeline__step-desc">
          ${f(`home.pipeline.step.1.desc`)}
        </p>
        <div class="pipeline__step-media">
          <video
            class="pipeline__video"
            data-step-video="1"
            muted
            loop
            playsinline
            preload="metadata"
            poster="${y}media/signs.jpg"
            aria-labelledby="pipeline-step-title-1"
            aria-describedby="pipeline-step-video-desc-1"
          >
            <source src="${y}media/signs.webm" type="video/webm" />
            <source src="${y}media/signs.mp4" type="video/mp4" />
          </video>
          <p class="visually-hidden" id="pipeline-step-video-desc-1">
            ${f(`home.pipeline.step.1.videoDesc`)}
          </p>
        </div>
      </li>
      <li class="pipeline__step" data-step="2" data-channel="spoken">
        <span class="pipeline__number">03</span>
        <h3 class="pipeline__step-title" id="pipeline-step-title-2">
          ${f(`home.pipeline.step.2.title`)}
        </h3>
        <p class="pipeline__step-desc">
          ${f(`home.pipeline.step.2.desc`)}
        </p>
      </li>
      <li class="pipeline__step" data-step="3" data-channel="spoken">
        <span class="pipeline__number">04</span>
        <h3 class="pipeline__step-title" id="pipeline-step-title-3">
          ${f(`home.pipeline.step.3.title`)}
        </h3>
        <p class="pipeline__step-desc">
          ${f(`home.pipeline.step.3.desc`)}
        </p>
        <div class="pipeline__step-media">
          <video
            class="pipeline__video"
            data-step-video="3"
            muted
            loop
            playsinline
            preload="metadata"
            poster="${y}media/demo.jpg"
            aria-labelledby="pipeline-step-title-3"
            aria-describedby="pipeline-step-video-desc-3"
          >
            <source src="${y}media/demo.webm" type="video/webm" />
            <source src="${y}media/demo.mp4" type="video/mp4" />
          </video>
          <p class="visually-hidden" id="pipeline-step-video-desc-3">
            ${f(`home.pipeline.step.3.videoDesc`)}
          </p>
        </div>
      </li>
    </ol>
  </div>
</section>
`;function x(){let e=document.querySelector(`.pipeline`);if(!e)return;let t=e.querySelector(`.pipeline__media`),n=e.querySelector(`.pipeline__grid`),r=Array.from(e.querySelectorAll(`.pipeline__step`)),i=Array.from(e.querySelectorAll(`.pipeline__video`)),a=!1,o=0;function s(e){o=e,r.forEach((t,n)=>{t.classList.toggle(`is-active`,n===e)}),e!==2&&i.forEach(t=>{let n=Number(t.dataset.stepVideo)===e;t.classList.toggle(`is-active`,n),n?a&&t.play().catch(()=>{}):t.pause()})}let c=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(a=!0,s(o),c.disconnect())},{rootMargin:`0px 0px -100px 0px`});c.observe(e);function l(){r.forEach(e=>e.classList.add(`is-active`))}function u(){r.forEach(e=>{let t=e.querySelector(`.pipeline__step-media`),n=t?.querySelector(`.pipeline__video`);n&&n.parentElement!==t&&t.appendChild(n)})}let d=null;function f(){return d=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()})},{threshold:.1,rootMargin:`200px`}),i.forEach(e=>d.observe(e)),()=>d.disconnect()}g.matchMedia().add(h,a=>{let{isDesktop:o,reduceMotion:c}=a.conditions;if(u(),o&&!c){e.classList.add(`pipeline--desktop`),i.forEach(e=>t.appendChild(e)),s(0);let a=_.create({trigger:t,start:`center center`,endTrigger:n,end:`bottom bottom`,pin:t}),o=r.map((e,t)=>_.create({trigger:e,start:`top center`,end:`bottom center`,onEnter:()=>s(t),onEnterBack:()=>s(t)}));return _.refresh(),()=>{a.kill(),o.forEach(e=>e.kill()),i.forEach(e=>e.pause())}}e.classList.remove(`pipeline--desktop`),l();let d=f();return()=>{d(),i.forEach(e=>e.pause())}}),document.fonts?.ready?.then(()=>_.refresh())}var S=f(`home.loop.label.sign`),C=f(`home.loop.label.gloss`),w=f(`home.loop.label.textVoice`),T=`
<section class="loop" id="loop-diagram" aria-labelledby="loop-heading">
  <div class="loop__intro">
    <h2 id="loop-heading" class="loop__heading">
      ${f(`home.loop.heading`)}
    </h2>
    <p class="loop__lead">
      ${f(`home.loop.lead`)}
    </p>
  </div>
  <div class="loop__stage">
    <div class="loop__side loop__side--signed is-active" data-frame>
      <h3 class="loop__side-title">${f(`home.loop.side.signed.title`)}</h3>
      <p class="loop__side-desc">${f(`home.loop.side.signed.desc`)}</p>
    </div>

    <svg
      class="loop__svg loop__svg--desktop"
      viewBox="0 0 600 260"
      aria-hidden="false"
      focusable="false"
    >
      <path
        class="loop__path loop__path--signed"
        pathLength="100"
        d="M30,190 C220,60 380,220 570,90"
        aria-hidden="true"
      />
      <path
        class="loop__path-halo loop__path-halo--outer"
        pathLength="100"
        d="M570,170 C380,40 220,200 30,70"
        aria-hidden="true"
      />
      <path
        class="loop__path-halo loop__path-halo--mid"
        pathLength="100"
        d="M570,170 C380,40 220,200 30,70"
        aria-hidden="true"
      />
      <path
        class="loop__path loop__path--spoken"
        pathLength="100"
        d="M570,170 C380,40 220,200 30,70"
        aria-hidden="true"
      />
      <circle class="loop__marker loop__marker--signed" r="6" aria-hidden="true" />
      <circle class="loop__marker loop__marker--spoken" r="6" aria-hidden="true" />
      <text class="loop__stage-label" data-path="a" data-stage="0">${S}</text>
      <text class="loop__stage-label" data-path="a" data-stage="1">${C}</text>
      <text class="loop__stage-label" data-path="a" data-stage="2">${w}</text>
      <text class="loop__stage-label" data-path="b" data-stage="0">${w}</text>
      <text class="loop__stage-label" data-path="b" data-stage="1">${C}</text>
      <text class="loop__stage-label" data-path="b" data-stage="2">${S}</text>
    </svg>

    <svg
      class="loop__svg loop__svg--mobile"
      viewBox="0 0 220 520"
      aria-hidden="false"
      focusable="false"
    >
      <path
        class="loop__path loop__path--signed"
        pathLength="100"
        d="M75,25 C0,180 195,340 75,495"
        aria-hidden="true"
      />
      <path
        class="loop__path-halo loop__path-halo--outer"
        pathLength="100"
        d="M145,495 C220,340 25,180 145,25"
        aria-hidden="true"
      />
      <path
        class="loop__path-halo loop__path-halo--mid"
        pathLength="100"
        d="M145,495 C220,340 25,180 145,25"
        aria-hidden="true"
      />
      <path
        class="loop__path loop__path--spoken"
        pathLength="100"
        d="M145,495 C220,340 25,180 145,25"
        aria-hidden="true"
      />
      <circle class="loop__marker loop__marker--signed" r="6" aria-hidden="true" />
      <circle class="loop__marker loop__marker--spoken" r="6" aria-hidden="true" />
      <text class="loop__stage-label" data-path="a" data-stage="0">${S}</text>
      <text class="loop__stage-label" data-path="a" data-stage="1">${C}</text>
      <text class="loop__stage-label" data-path="a" data-stage="2">${w}</text>
      <text class="loop__stage-label" data-path="b" data-stage="0">${w}</text>
      <text class="loop__stage-label" data-path="b" data-stage="1">${C}</text>
      <text class="loop__stage-label" data-path="b" data-stage="2">${S}</text>
    </svg>

    <div class="loop__side loop__side--spoken" data-frame>
      <h3 class="loop__side-title">${f(`home.loop.side.spoken.title`)}</h3>
      <p class="loop__side-desc">${f(`home.loop.side.spoken.desc`)}</p>
    </div>
  </div>
</section>
`;function E(){let e=document.querySelector(`.loop`);if(!e)return;let t=e.querySelector(`.loop__stage`),n=Array.from(e.querySelectorAll(`[data-frame]`)),r=e.querySelector(`.loop__side--signed`),i=e.querySelector(`.loop__side--spoken`);function a(e){r.classList.toggle(`is-active`,e===`signed`),i.classList.toggle(`is-active`,e===`spoken`)}function o(e,t,n,r,i,a){let o=e.getTotalLength();t.forEach((t,s)=>{let c=e.getPointAtLength(i[s]*o);a?(t.setAttribute(`x`,c.x+r),t.setAttribute(`y`,c.y),t.setAttribute(`text-anchor`,r<0?`end`:`start`)):(t.setAttribute(`x`,c.x),t.setAttribute(`y`,c.y+r),t.setAttribute(`text-anchor`,c.x<n*.3?`start`:c.x>n*.7?`end`:`middle`))})}function s(e){let t=e.classList.contains(`loop__svg--mobile`),n=e.querySelector(`.loop__path--signed`),r=e.querySelector(`.loop__path--spoken`),i=e.querySelector(`.loop__path-halo--outer`),a=e.querySelector(`.loop__path-halo--mid`),s=e.querySelector(`.loop__marker--signed`),c=e.querySelector(`.loop__marker--spoken`),l=Array.from(e.querySelectorAll(`[data-path="a"]`)).sort((e,t)=>Number(e.dataset.stage)-Number(t.dataset.stage)),u=Array.from(e.querySelectorAll(`[data-path="b"]`)).sort((e,t)=>Number(e.dataset.stage)-Number(t.dataset.stage)),d=e.viewBox.baseVal.width;return t?(o(n,l,d,-14,[.08,.4,.86],!0),o(r,u,d,14,[.08,.6,.86],!0)):(o(n,l,d,-14,[.1,.38,.88],!1),o(r,u,d,22,[.1,.62,.88],!1)),{pathA:n,pathB:r,pathBHaloOuter:i,pathBHaloMid:a,markerA:s,markerB:c,labelsA:l,labelsB:u}}let c=s(e.querySelector(`.loop__svg--desktop`)),l=s(e.querySelector(`.loop__svg--mobile`));function u(e){let{pathA:t,pathB:n,pathBHaloOuter:r,pathBHaloMid:i,labelsA:o,labelsB:s,markerA:c,markerB:l}=e;g.set([t,n,r,i],{strokeDashoffset:0}),g.set([c,l],{opacity:0}),o.forEach((e,t)=>e.classList.toggle(`is-active`,t===o.length-1)),s.forEach((e,t)=>e.classList.toggle(`is-active`,t===s.length-1)),a(`spoken`)}function d(e){let{pathA:t,pathB:n,pathBHaloOuter:r,pathBHaloMid:i,labelsA:o,labelsB:s,markerA:c,markerB:l}=e;g.set([t,n,r,i],{strokeDashoffset:100}),g.set([c,l],{opacity:0}),o.forEach(e=>e.classList.remove(`is-active`)),s.forEach(e=>e.classList.remove(`is-active`)),a(`signed`)}function f(e,t){let n=t<.33?0:t<.66?1:2;e.forEach((e,t)=>e.classList.toggle(`is-active`,t===n))}function p(e){let t=e.getTotalLength(),n=Math.min(400,Math.max(200,Math.round(t/1.5))),r=Array(n+1);for(let i=0;i<=n;i++){let a=e.getPointAtLength(i/n*t);r[i]={x:a.x,y:a.y}}return r}function m(e,t){let n=t*(e.length-1),r=Math.floor(n),i=Math.min(r+1,e.length-1),a=n-r,o=e[r],s=e[i];return{x:o.x+(s.x-o.x)*a,y:o.y+(s.y-o.y)*a}}function v(e,t,n,r,i=[]){let a={t:0},o=p(e);return{proxy:a,onUpdate:()=>{let s=String(100*(1-a.t));e.style.strokeDashoffset=s,i.forEach(e=>{e.style.strokeDashoffset=s});let c=m(o,a.t);t.setAttribute(`cx`,c.x),t.setAttribute(`cy`,c.y),f(n,a.t),r()}}}function y(e,t){let{pathA:r,pathB:i,pathBHaloOuter:o,pathBHaloMid:s,markerA:c,markerB:l,labelsA:u,labelsB:d}=e,f=v(r,c,u,()=>a(`signed`)),p=v(i,l,d,()=>a(`spoken`),[o,s]);return g.timeline({paused:!t,scrollTrigger:t||void 0}).to(c,{opacity:1,duration:.01},0).to(f.proxy,{t:1,duration:4.5,ease:`none`,onUpdate:f.onUpdate},0).to(c,{opacity:0,duration:.01},4.49).to(l,{opacity:1,duration:.01},4.5).to(p.proxy,{t:1,duration:4.5,ease:`none`,onUpdate:p.onUpdate},4.5).to(l,{opacity:0,duration:.01},8.99).to(n,{scale:1.035,duration:.4,ease:`power2.out`},9).to(n,{scale:1,duration:.4,ease:`power2.inOut`},9.4)}g.matchMedia().add(h,n=>{let{isDesktop:r,reduceMotion:i}=n.conditions,a=r?c:l;if(i){u(a);return}if(d(a),r){y(a,{trigger:t,start:`center center`,end:`+=250%`,pin:!0,scrub:1}),_.refresh();return}let o=y(a,null);o.timeScale(3.5),_.create({trigger:e,start:`top 75%`,once:!0,onEnter:()=>o.play()})}),document.fonts?.ready?.then(()=>_.refresh())}document.querySelector(`#app`).innerHTML=`
${d({page:`haqqimizda`})}
${v}
${i}
${b}
${T}
${l}
${s}
${e}
${c}
${o}
`,r();var D=document.querySelector(`[data-navbar]`);m(D),p(D,{lightSelector:`.about-head, .difference, .usecases, .results`}),x(),E(),u(),a(),n(),t(),window.addEventListener(`load`,()=>_.refresh());