import{h as e,i as t,n,r}from"./navbar-LTHNsdbv.js";import{f as i,n as a,u as o}from"./contentSections-B1TbJ1Sw.js";import{s}from"./handPoses-oyKLMi2F.js";var c=[{avatar:null},{avatar:null},{avatar:null}],l=[{avatar:null},{avatar:null},{avatar:null},{avatar:null},{avatar:null},{avatar:null}],u=`/`,d=`<svg class="team-trust__card-link-icon" viewBox="0 0 11 11" aria-hidden="true"><path d="M3 8 8 3M4 3h4v4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,f=`
  <svg class="team-avatar__placeholder" viewBox="0 0 64 64" aria-hidden="true">
    <circle class="team-avatar__placeholder-bg" cx="32" cy="32" r="32" />
    <circle class="team-avatar__placeholder-icon" cx="32" cy="24" r="12" />
    <path class="team-avatar__placeholder-icon" d="M8 58c4-13.5 13-20.5 24-20.5S52 44.5 56 58" />
  </svg>`;function p(e,t){return e.avatar?`<img class="team-avatar__img" src="${u}${e.avatar}" alt="${t}" loading="lazy" />`:f}function m(t,n,r){let i=e(`komanda.${t}.${n}.name`);return`
      <div class="team-card">
        <div class="team-avatar">${p(r,i)}</div>
        <h3 class="team-card__name">${i}</h3>
        <p class="team-card__role">${e(`komanda.${t}.${n}.role`)}</p>
        <p class="team-card__bio">${e(`komanda.${t}.${n}.bio`)}</p>
      </div>`}var h=`
<section class="team-head page-head" aria-labelledby="team-head-heading">
  <div class="reveal">
    <h1 id="team-head-heading" class="team-head__title">
      <span class="team-head__title-light">${e(`komanda.head.title.line1`)}</span>
      <span class="team-head__title-bold">${e(`komanda.head.title.line2`)}</span>
    </h1>
    <p class="team-head__lead">${e(`komanda.head.lead`)}</p>
  </div>
</section>
`,g=`
<section class="team-grid" aria-label="${e(`komanda.head.title.line1`)} ${e(`komanda.head.title.line2`)}">
  <div class="reveal">
    <div class="team-leads">
      ${c.map((e,t)=>m(`leads`,t,e)).join(`
      `)}
    </div>
    <div class="team-members">
      ${l.map((e,t)=>m(`members`,t,e)).join(`
      `)}
    </div>
  </div>
</section>
`,_=`
<section class="team-trust" aria-labelledby="team-trust-heading">
  <div class="reveal">
    <div class="team-trust__panel">
      <div class="team-trust__intro">
        <h2 id="team-trust-heading" class="team-trust__heading">${e(`komanda.trust.heading`)}</h2>
        <p class="team-trust__lead">${e(`komanda.trust.lead`)}</p>
      </div>
      <div class="team-trust__grid">
        <div class="team-trust__card">
          <p class="team-trust__kicker">${e(`komanda.trust.card.0.kicker`)}</p>
          <h3 class="team-trust__card-title">${e(`komanda.trust.card.0.title`)}</h3>
          <p class="team-trust__card-desc">${e(`komanda.trust.card.0.desc`)}</p>
          <a class="team-trust__card-link" href="${e(`komanda.trust.card.0.linkHref`)}" target="_blank" rel="noopener noreferrer">
            ${e(`komanda.trust.card.0.linkLabel`)}
            ${d}
          </a>
        </div>
        <div class="team-trust__card">
          <p class="team-trust__kicker">${e(`komanda.trust.card.1.kicker`)}</p>
          <h3 class="team-trust__card-title">${e(`komanda.trust.card.1.title`)}</h3>
          <ul class="team-trust__card-list">
            <li>${e(`komanda.trust.card.1.list.0`)}</li>
            <li>${e(`komanda.trust.card.1.list.1`)}</li>
            <li>${e(`komanda.trust.card.1.list.2`)}</li>
            <li>${e(`komanda.trust.card.1.list.3`)}</li>
          </ul>
        </div>
        <div class="team-trust__card">
          <p class="team-trust__kicker">${e(`komanda.trust.card.2.kicker`)}</p>
          <h3 class="team-trust__card-title">${e(`komanda.trust.card.2.title`)}</h3>
          <p class="team-trust__card-desc">${e(`komanda.trust.card.2.desc`)}</p>
        </div>
      </div>
    </div>
  </div>
</section>
`;document.querySelector(`#app`).innerHTML=`
${t({page:`komanda`})}
${h}
${g}
${_}
${a}
`,i();var v=document.querySelector(`[data-navbar]`);r(v),n(v,{lightSelector:`.team-head, .team-grid, .team-trust`}),o(),window.addEventListener(`load`,()=>s.refresh());