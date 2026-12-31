import"./base-BHjAEeh1.js";import{f as e,n as t,u as n}from"./contentSections-Btb39y9K.js";import{a as r,i,m as a,n as o,r as s}from"./navbar-B2tglqWf.js";/* empty css                    */import{s as c}from"./handPoses-C2ZA8Unx.js";import{t as l}from"./startModal-DdOPWTM7.js";var u={qeyd:{value:null,target:null},rey:{value:null,target:null},test:{value:null,target:null}},d=`https://rsilmphujbaphvqbsrdq.supabase.co`,f=`sb_publishable_ZCleZAXck5go47hP3W0HsQ_S3gbZJ_2`;async function p(e){let t;try{t=await fetch(`${d}/rest/v1/community_signups`,{method:`POST`,headers:{apikey:f,"Content-Type":`application/json`,Prefer:`return=minimal`},body:JSON.stringify(e)})}catch(e){return console.error(`[community] şəbəkə xətası`,e),{ok:!1,duplicate:!1}}return t.status===201?{ok:!0,duplicate:!1}:t.status===409?{ok:!0,duplicate:!0}:(console.error(`[community] gözlənilməyən status`,t.status),{ok:!1,duplicate:!1})}var m=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>`,h=`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>`,g=`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 5.2v3.3M8 10.8h.01"/></svg>`,_=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>`,v=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>`,y=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v10H9l-4 4V5z"/></svg>`,b=`<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 5l2.3 2.3L8.5 2.5"/></svg>`,x=`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>`,S=[{icon:_,statKey:`qeyd`,href:r(`qeyd`),modal:`qeyd`},{icon:v,statKey:`rey`,href:r(`rey`),modal:`rey`},{icon:y,statKey:`test`,href:r(`danis`),modal:null}];function C(e,t){if(e.value==null||e.target==null)return``;let n=Math.max(0,Math.min(100,e.value/e.target*100));return`
      <div class="icma-card__stat">
        <span class="icma-card__stat-numbers">${e.value}</span><span class="icma-card__stat-target"> / ${e.target}</span>
        <div class="icma-card__stat-bar"><div class="icma-card__stat-bar-fill" style="width:${n}%"></div></div>
        <p class="icma-card__stat-label">${t}</p>
      </div>`}function w(e,t){let n=e.modal?` data-start-modal="${e.modal}"`:``;return`
    <div class="icma-card">
      <div class="icma-card__head">
        <span class="icma-card__icon">${e.icon}</span>
        <p class="icma-card__kicker">${a(`icma.cards.${t}.kicker`)}</p>
      </div>
      <h3 class="icma-card__title">${a(`icma.cards.${t}.title`)}</h3>
      <p class="icma-card__desc">${a(`icma.cards.${t}.desc`)}</p>
      ${C(u[e.statKey],a(`icma.cards.${t}.statLabel`))}
      <a class="icma-card__cta" href="${e.href}"${n}>${a(`icma.cards.${t}.cta`)}</a>
    </div>`}var T=`
<section class="icma-hero" aria-labelledby="icma-hero-heading">
  <div class="reveal">
    <h1 id="icma-hero-heading" class="icma-hero__title">
      <span class="icma-hero__title-light">${a(`icma.hero.title.light`)}</span>
      <span class="icma-hero__title-bold">${a(`icma.hero.title.bold`)}</span>
    </h1>
    <p class="icma-hero__lead">${a(`icma.hero.lead`)}</p>
  </div>
</section>`,E=`
<section class="icma-cards" aria-label="${a(`icma.hero.title.light`)} ${a(`icma.hero.title.bold`)}">
  <div class="reveal icma-cards__grid">
    ${S.map(w).join(`
    `)}
  </div>
</section>`,D=`
<section class="icma-join" id="qosul" aria-labelledby="icma-join-heading">
  <div class="reveal icma-join__panel">
    <div class="icma-join__intro">
      <h2 id="icma-join-heading" class="icma-join__heading">${a(`icma.qosul.heading`)}</h2>
      <ul class="icma-join__points">
        <li><span class="icma-join__point-icon">${x}</span><span>${a(`icma.qosul.points.0`)}</span></li>
        <li><span class="icma-join__point-icon">${x}</span><span>${a(`icma.qosul.points.1`)}</span></li>
        <li><span class="icma-join__point-icon">${x}</span><span>${a(`icma.qosul.points.2`)}</span></li>
      </ul>
    </div>
    <div class="icma-form-card">
      <form id="icma-form" novalidate>
        <h2 class="icma-form-card__heading">${a(`icma.form.heading`)}</h2>
        <p class="icma-form-card__lead">${a(`icma.form.lead`)}</p>

        <div class="icma-form__roles" role="group" aria-label="${a(`icma.form.heading`)}">
          <label class="icma-chip is-checked" data-role="qeyd">
            <input type="checkbox" name="roles" value="qeyd" checked />
            <span class="icma-chip__check">${b}</span>
            <span>${a(`icma.form.roles.qeyd`)}</span>
          </label>
          <label class="icma-chip" data-role="rey">
            <input type="checkbox" name="roles" value="rey" />
            <span class="icma-chip__check">${b}</span>
            <span>${a(`icma.form.roles.rey`)}</span>
          </label>
          <label class="icma-chip" data-role="danis">
            <input type="checkbox" name="roles" value="danis" />
            <span class="icma-chip__check">${b}</span>
            <span>${a(`icma.form.roles.danis`)}</span>
          </label>
        </div>
        <p class="icma-field__error" id="err-roles"></p>

        <div class="icma-form__row icma-form__row--2col">
          <div class="icma-field">
            <label for="firstName">${a(`icma.form.firstName`)}</label>
            <input id="firstName" name="firstName" type="text" maxlength="80" autocomplete="given-name" placeholder="${a(`icma.form.firstNamePlaceholder`)}" aria-describedby="err-firstName" />
            <p class="icma-field__error" id="err-firstName"></p>
          </div>
          <div class="icma-field">
            <label for="lastName">${a(`icma.form.lastName`)}</label>
            <input id="lastName" name="lastName" type="text" maxlength="80" autocomplete="family-name" placeholder="${a(`icma.form.lastNamePlaceholder`)}" aria-describedby="err-lastName" />
            <p class="icma-field__error" id="err-lastName"></p>
          </div>
        </div>

        <div class="icma-form__row">
          <div class="icma-field">
            <label for="email">${a(`icma.form.email`)}</label>
            <input id="email" name="email" type="email" maxlength="160" autocomplete="email" placeholder="${a(`icma.form.emailPlaceholder`)}" aria-describedby="err-email" />
            <p class="icma-field__error" id="err-email" role="alert"></p>
          </div>
        </div>

        <div class="icma-form__row">
          <div class="icma-field">
            <label for="phone">${a(`icma.form.phone`)} <span class="icma-field__optional">${a(`icma.form.phoneOptional`)}</span></label>
            <input id="phone" name="phone" type="tel" maxlength="30" autocomplete="tel" placeholder="${a(`icma.form.phonePlaceholder`)}" />
          </div>
        </div>

        <div class="icma-honeypot" aria-hidden="true">
          <label for="website">Website</label>
          <input type="text" id="website" name="website" tabindex="-1" autocomplete="off" />
        </div>

        <label class="icma-form__consent">
          <input type="checkbox" id="consent" name="consent" aria-describedby="err-consent" />
          <span class="icma-checkbox-box">${b}</span>
          <span>${a(`icma.form.consent`)}</span>
        </label>
        <p class="icma-field__error" id="err-consent"></p>

        <button type="submit" class="icma-form__submit" id="icma-submit">${a(`icma.form.submit`)}</button>
        <p class="icma-form__generic-error" id="icma-generic-error" hidden></p>
        <p class="icma-form__contact">${a(`icma.form.contact.pre`)}<a href="mailto:devteam@chevirapp.com">devteam@chevirapp.com</a>${a(`icma.form.contact.post`)}</p>
      </form>
    </div>
  </div>
</section>`;document.querySelector(`#app`).innerHTML=`
${i({page:`icma`})}
${T}
${E}
${D}
${t}
`,e();var O=document.querySelector(`[data-navbar]`);s(O),o(O,{lightSelector:`.icma-hero, .icma-cards, .icma-join`}),n();var k=(e,t=document)=>t.querySelector(e),A=(e,t=document)=>[...t.querySelectorAll(e)],j=3e3,M=Date.now();function N(){let e=document.createElement(`div`);e.className=`start-modal-root`,e.dataset.modalTheme=`light`,e.innerHTML=`
    <div class="tool-modal" id="icma-success">
      <div class="tool-modal__backdrop"></div>
      <div class="tool-modal__panel icma-success-panel" id="icma-success-panel" role="dialog" aria-modal="true" aria-labelledby="icma-success-title" tabindex="-1">
        <button type="button" class="tool-modal__close" id="icma-success-close" aria-label="${a(`icma.form.success.close`)}">${h}</button>
        <span class="icma-success-panel__icon">${m}</span>
        <h2 id="icma-success-title" class="icma-success-panel__title">${a(`icma.form.success.title`)}</h2>
        <p class="icma-success-panel__text">${a(`icma.form.success.text`)}</p>
        <button type="button" class="icma-success-panel__btn" id="icma-success-btn">${a(`icma.form.success.close`)}</button>
      </div>
    </div>`,document.body.appendChild(e);let t=e.querySelector(`#icma-success-close`);l({modal:e.querySelector(`.tool-modal`),panel:e.querySelector(`.tool-modal__panel`),closeBtn:t,onClose:()=>e.remove()}),e.querySelector(`#icma-success-btn`).addEventListener(`click`,()=>t.click()),e.querySelector(`.tool-modal__backdrop`).addEventListener(`click`,()=>t.click())}function P(e){e.reset(),A(`.icma-chip`).forEach(e=>e.classList.toggle(`is-checked`,k(`input`,e).checked)),F(`firstName`),F(`lastName`),F(`email`),k(`#err-roles`).textContent=``,k(`#err-consent`).textContent=``}function F(e,t=``){let n=k(`#${e}`),r=k(`#err-${e}`);r&&(r.innerHTML=t&&e===`email`?`<span class="icma-field__error-icon">${g}</span><span>${t}</span>`:t),n&&n.setAttribute(`aria-invalid`,t?`true`:`false`)}function I(e){return e.replace(/[^\d+\-\s]/g,``)}function L(e){let t=null,n=e=>{t||=e},r=!0;e.firstName?F(`firstName`):(F(`firstName`,a(`icma.form.errors.required`)),n(`firstName`),r=!1),e.lastName?F(`lastName`):(F(`lastName`,a(`icma.form.errors.required`)),n(`lastName`),r=!1);let i=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email);e.email?i?F(`email`):(F(`email`,a(`icma.form.errors.email`)),n(`email`),r=!1):(F(`email`,a(`icma.form.errors.required`)),n(`email`),r=!1);let o=k(`#err-roles`);e.roles.length?o&&(o.textContent=``):(n(`roles`),o&&(o.textContent=a(`icma.form.errors.roles`)),r=!1);let s=k(`#err-consent`);return e.consent?s&&(s.textContent=``):(n(`consent`),s&&(s.textContent=a(`icma.form.errors.consent`)),r=!1),{ok:r,firstInvalid:t}}function R(e){e===`roles`?k(`input[name="roles"]`)?.focus():e===`consent`?k(`#consent`)?.focus():k(`#${e}`)?.focus()}A(`.icma-chip`).forEach(e=>{let t=k(`input`,e);t.addEventListener(`change`,()=>e.classList.toggle(`is-checked`,t.checked))});var z=k(`#icma-form`),B=k(`#icma-submit`),V=k(`#icma-generic-error`);k(`#email`).addEventListener(`input`,()=>{k(`#err-email`).textContent&&F(`email`)}),z.addEventListener(`submit`,async e=>{if(e.preventDefault(),k(`#website`).value.trim()){P(z),N();return}let t={firstName:k(`#firstName`).value.trim().slice(0,80),lastName:k(`#lastName`).value.trim().slice(0,80),email:k(`#email`).value.trim().slice(0,160),phone:I(k(`#phone`).value.trim()).slice(0,30),roles:A(`input[name="roles"]:checked`).map(e=>e.value),consent:k(`#consent`).checked};if(Date.now()-M<j){P(z),N();return}let{ok:n,firstInvalid:r}=L(t);if(!n){R(r);return}V.hidden=!0,B.disabled=!0,B.textContent=a(`icma.form.submitting`);let i=await p({first_name:t.firstName,last_name:t.lastName,email:t.email,phone:t.phone||null,roles:t.roles,consent:!0,lang:`az`});B.disabled=!1,B.textContent=a(`icma.form.submit`),i.duplicate?(F(`email`,a(`icma.form.errors.duplicateEmail`)),R(`email`)):i.ok?(P(z),N()):(V.textContent=a(`icma.form.errors.generic`),V.hidden=!1)}),window.addEventListener(`load`,()=>c.refresh());async function H(){let e;try{let t=await fetch(`/stats.json`,{cache:`no-cache`});if(!t.ok)return;e=(await t.json())?.community}catch{return}let t=document.querySelectorAll(`.icma-card`);S.forEach((n,r)=>{let i=e?.[n.statKey];if(!Number.isInteger(i?.value)||!Number.isInteger(i?.target)||i.value<1||i.target<1)return;u[n.statKey]={value:i.value,target:i.target};let o=t[r];o&&!o.querySelector(`.icma-card__stat`)&&o.querySelector(`.icma-card__cta`)?.insertAdjacentHTML(`beforebegin`,C(u[n.statKey],a(`icma.cards.${r}.statLabel`)))}),c.refresh()}H();