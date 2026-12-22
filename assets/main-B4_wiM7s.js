import{a as e,i as t,m as n,n as r,r as i}from"./navbar-C2Es63dk.js";import{f as a,n as o,u as s}from"./contentSections-k8t0zcU9.js";/* empty css                    */import{s as c}from"./handPoses-C2ZA8Unx.js";import{t as l}from"./startModal-DdOPWTM7.js";var u={qeyd:{value:null,target:null},rey:{value:null,target:null},test:{value:null,target:null}};async function d(e){return console.error(`[community] VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY tapılmadı (.env yoxla)`),{ok:!1,duplicate:!1}}var f=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>`,p=`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>`,m=`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 5.2v3.3M8 10.8h.01"/></svg>`,h=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>`,g=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>`,_=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v10H9l-4 4V5z"/></svg>`,v=`<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 5l2.3 2.3L8.5 2.5"/></svg>`,y=`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>`,b=[{icon:h,statKey:`qeyd`,href:e(`qeyd`),modal:`qeyd`},{icon:g,statKey:`rey`,href:e(`rey`),modal:`rey`},{icon:_,statKey:`test`,href:e(`danis`),modal:null}];function x(e,t){if(e.value==null||e.target==null)return``;let n=Math.max(0,Math.min(100,e.value/e.target*100));return`
      <div class="icma-card__stat">
        <span class="icma-card__stat-numbers">${e.value}</span><span class="icma-card__stat-target"> / ${e.target}</span>
        <div class="icma-card__stat-bar"><div class="icma-card__stat-bar-fill" style="width:${n}%"></div></div>
        <p class="icma-card__stat-label">${t}</p>
      </div>`}function S(e,t){let r=e.modal?` data-start-modal="${e.modal}"`:``;return`
    <div class="icma-card">
      <div class="icma-card__head">
        <span class="icma-card__icon">${e.icon}</span>
        <p class="icma-card__kicker">${n(`icma.cards.${t}.kicker`)}</p>
      </div>
      <h3 class="icma-card__title">${n(`icma.cards.${t}.title`)}</h3>
      <p class="icma-card__desc">${n(`icma.cards.${t}.desc`)}</p>
      ${x(u[e.statKey],n(`icma.cards.${t}.statLabel`))}
      <a class="icma-card__cta" href="${e.href}"${r}>${n(`icma.cards.${t}.cta`)}</a>
    </div>`}var C=`
<section class="icma-hero" aria-labelledby="icma-hero-heading">
  <div class="reveal">
    <h1 id="icma-hero-heading" class="icma-hero__title">
      <span class="icma-hero__title-light">${n(`icma.hero.title.light`)}</span>
      <span class="icma-hero__title-bold">${n(`icma.hero.title.bold`)}</span>
    </h1>
    <p class="icma-hero__lead">${n(`icma.hero.lead`)}</p>
  </div>
</section>`,w=`
<section class="icma-cards" aria-label="${n(`icma.hero.title.light`)} ${n(`icma.hero.title.bold`)}">
  <div class="reveal icma-cards__grid">
    ${b.map(S).join(`
    `)}
  </div>
</section>`,T=`
<section class="icma-join" id="qosul" aria-labelledby="icma-join-heading">
  <div class="reveal icma-join__panel">
    <div class="icma-join__intro">
      <h2 id="icma-join-heading" class="icma-join__heading">${n(`icma.qosul.heading`)}</h2>
      <ul class="icma-join__points">
        <li><span class="icma-join__point-icon">${y}</span><span>${n(`icma.qosul.points.0`)}</span></li>
        <li><span class="icma-join__point-icon">${y}</span><span>${n(`icma.qosul.points.1`)}</span></li>
        <li><span class="icma-join__point-icon">${y}</span><span>${n(`icma.qosul.points.2`)}</span></li>
      </ul>
    </div>
    <div class="icma-form-card">
      <form id="icma-form" novalidate>
        <h2 class="icma-form-card__heading">${n(`icma.form.heading`)}</h2>
        <p class="icma-form-card__lead">${n(`icma.form.lead`)}</p>

        <div class="icma-form__roles" role="group" aria-label="${n(`icma.form.heading`)}">
          <label class="icma-chip is-checked" data-role="qeyd">
            <input type="checkbox" name="roles" value="qeyd" checked />
            <span class="icma-chip__check">${v}</span>
            <span>${n(`icma.form.roles.qeyd`)}</span>
          </label>
          <label class="icma-chip" data-role="rey">
            <input type="checkbox" name="roles" value="rey" />
            <span class="icma-chip__check">${v}</span>
            <span>${n(`icma.form.roles.rey`)}</span>
          </label>
          <label class="icma-chip" data-role="danis">
            <input type="checkbox" name="roles" value="danis" />
            <span class="icma-chip__check">${v}</span>
            <span>${n(`icma.form.roles.danis`)}</span>
          </label>
        </div>
        <p class="icma-field__error" id="err-roles"></p>

        <div class="icma-form__row icma-form__row--2col">
          <div class="icma-field">
            <label for="firstName">${n(`icma.form.firstName`)}</label>
            <input id="firstName" name="firstName" type="text" maxlength="80" autocomplete="given-name" placeholder="${n(`icma.form.firstNamePlaceholder`)}" aria-describedby="err-firstName" />
            <p class="icma-field__error" id="err-firstName"></p>
          </div>
          <div class="icma-field">
            <label for="lastName">${n(`icma.form.lastName`)}</label>
            <input id="lastName" name="lastName" type="text" maxlength="80" autocomplete="family-name" placeholder="${n(`icma.form.lastNamePlaceholder`)}" aria-describedby="err-lastName" />
            <p class="icma-field__error" id="err-lastName"></p>
          </div>
        </div>

        <div class="icma-form__row">
          <div class="icma-field">
            <label for="email">${n(`icma.form.email`)}</label>
            <input id="email" name="email" type="email" maxlength="160" autocomplete="email" placeholder="${n(`icma.form.emailPlaceholder`)}" aria-describedby="err-email" />
            <p class="icma-field__error" id="err-email" role="alert"></p>
          </div>
        </div>

        <div class="icma-form__row">
          <div class="icma-field">
            <label for="phone">${n(`icma.form.phone`)} <span class="icma-field__optional">${n(`icma.form.phoneOptional`)}</span></label>
            <input id="phone" name="phone" type="tel" maxlength="30" autocomplete="tel" placeholder="${n(`icma.form.phonePlaceholder`)}" />
          </div>
        </div>

        <div class="icma-honeypot" aria-hidden="true">
          <label for="website">Website</label>
          <input type="text" id="website" name="website" tabindex="-1" autocomplete="off" />
        </div>

        <label class="icma-form__consent">
          <input type="checkbox" id="consent" name="consent" aria-describedby="err-consent" />
          <span class="icma-checkbox-box">${v}</span>
          <span>${n(`icma.form.consent`)}</span>
        </label>
        <p class="icma-field__error" id="err-consent"></p>

        <button type="submit" class="icma-form__submit" id="icma-submit">${n(`icma.form.submit`)}</button>
        <p class="icma-form__generic-error" id="icma-generic-error" hidden></p>
        <p class="icma-form__contact">${n(`icma.form.contact.pre`)}<a href="mailto:devteam@chevirapp.com">devteam@chevirapp.com</a>${n(`icma.form.contact.post`)}</p>
      </form>
    </div>
  </div>
</section>`;document.querySelector(`#app`).innerHTML=`
${t({page:`icma`})}
${C}
${w}
${T}
${o}
`,a();var E=document.querySelector(`[data-navbar]`);i(E),r(E,{lightSelector:`.icma-hero, .icma-cards, .icma-join`}),s();var D=(e,t=document)=>t.querySelector(e),O=(e,t=document)=>[...t.querySelectorAll(e)],k=3e3,A=Date.now();function j(){let e=document.createElement(`div`);e.className=`start-modal-root`,e.dataset.modalTheme=`light`,e.innerHTML=`
    <div class="tool-modal" id="icma-success">
      <div class="tool-modal__backdrop"></div>
      <div class="tool-modal__panel icma-success-panel" id="icma-success-panel" role="dialog" aria-modal="true" aria-labelledby="icma-success-title" tabindex="-1">
        <button type="button" class="tool-modal__close" id="icma-success-close" aria-label="${n(`icma.form.success.close`)}">${p}</button>
        <span class="icma-success-panel__icon">${f}</span>
        <h2 id="icma-success-title" class="icma-success-panel__title">${n(`icma.form.success.title`)}</h2>
        <p class="icma-success-panel__text">${n(`icma.form.success.text`)}</p>
        <button type="button" class="icma-success-panel__btn" id="icma-success-btn">${n(`icma.form.success.close`)}</button>
      </div>
    </div>`,document.body.appendChild(e);let t=e.querySelector(`#icma-success-close`);l({modal:e.querySelector(`.tool-modal`),panel:e.querySelector(`.tool-modal__panel`),closeBtn:t,onClose:()=>e.remove()}),e.querySelector(`#icma-success-btn`).addEventListener(`click`,()=>t.click()),e.querySelector(`.tool-modal__backdrop`).addEventListener(`click`,()=>t.click())}function M(e){e.reset(),O(`.icma-chip`).forEach(e=>e.classList.toggle(`is-checked`,D(`input`,e).checked)),N(`firstName`),N(`lastName`),N(`email`),D(`#err-roles`).textContent=``,D(`#err-consent`).textContent=``}function N(e,t=``){let n=D(`#${e}`),r=D(`#err-${e}`);r&&(r.innerHTML=t&&e===`email`?`<span class="icma-field__error-icon">${m}</span><span>${t}</span>`:t),n&&n.setAttribute(`aria-invalid`,t?`true`:`false`)}function P(e){return e.replace(/[^\d+\-\s]/g,``)}function F(e){let t=null,r=e=>{t||=e},i=!0;e.firstName?N(`firstName`):(N(`firstName`,n(`icma.form.errors.required`)),r(`firstName`),i=!1),e.lastName?N(`lastName`):(N(`lastName`,n(`icma.form.errors.required`)),r(`lastName`),i=!1);let a=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email);e.email?a?N(`email`):(N(`email`,n(`icma.form.errors.email`)),r(`email`),i=!1):(N(`email`,n(`icma.form.errors.required`)),r(`email`),i=!1);let o=D(`#err-roles`);e.roles.length?o&&(o.textContent=``):(r(`roles`),o&&(o.textContent=n(`icma.form.errors.roles`)),i=!1);let s=D(`#err-consent`);return e.consent?s&&(s.textContent=``):(r(`consent`),s&&(s.textContent=n(`icma.form.errors.consent`)),i=!1),{ok:i,firstInvalid:t}}function I(e){e===`roles`?D(`input[name="roles"]`)?.focus():e===`consent`?D(`#consent`)?.focus():D(`#${e}`)?.focus()}O(`.icma-chip`).forEach(e=>{let t=D(`input`,e);t.addEventListener(`change`,()=>e.classList.toggle(`is-checked`,t.checked))});var L=D(`#icma-form`),R=D(`#icma-submit`),z=D(`#icma-generic-error`);D(`#email`).addEventListener(`input`,()=>{D(`#err-email`).textContent&&N(`email`)}),L.addEventListener(`submit`,async e=>{if(e.preventDefault(),D(`#website`).value.trim()){M(L),j();return}let t={firstName:D(`#firstName`).value.trim().slice(0,80),lastName:D(`#lastName`).value.trim().slice(0,80),email:D(`#email`).value.trim().slice(0,160),phone:P(D(`#phone`).value.trim()).slice(0,30),roles:O(`input[name="roles"]:checked`).map(e=>e.value),consent:D(`#consent`).checked};if(Date.now()-A<k){M(L),j();return}let{ok:r,firstInvalid:i}=F(t);if(!r){I(i);return}z.hidden=!0,R.disabled=!0,R.textContent=n(`icma.form.submitting`);let a=await d({first_name:t.firstName,last_name:t.lastName,email:t.email,phone:t.phone||null,roles:t.roles,consent:!0,lang:`az`});R.disabled=!1,R.textContent=n(`icma.form.submit`),a.duplicate?(N(`email`,n(`icma.form.errors.duplicateEmail`)),I(`email`)):a.ok?(M(L),j()):(z.textContent=n(`icma.form.errors.generic`),z.hidden=!1)}),window.addEventListener(`load`,()=>c.refresh());async function B(){let e;try{let t=await fetch(`/stats.json`,{cache:`no-cache`});if(!t.ok)return;e=(await t.json())?.community}catch{return}let t=document.querySelectorAll(`.icma-card`);b.forEach((r,i)=>{let a=e?.[r.statKey];if(!Number.isInteger(a?.value)||!Number.isInteger(a?.target)||a.value<1||a.target<1)return;u[r.statKey]={value:a.value,target:a.target};let o=t[i];o&&!o.querySelector(`.icma-card__stat`)&&o.querySelector(`.icma-card__cta`)?.insertAdjacentHTML(`beforebegin`,x(u[r.statKey],n(`icma.cards.${i}.statLabel`)))}),c.refresh()}B();