var e=`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>`;function t(e){let t=e.querySelector(`#consent-text-trigger`),n=e.querySelector(`#consent-text-panel`);t&&n&&t.addEventListener(`click`,()=>{let e=t.getAttribute(`aria-expanded`)!==`true`;t.setAttribute(`aria-expanded`,String(e)),n.classList.toggle(`is-open`,e)})}function n(t){return`
    <div class="tool-modal__backdrop"></div>
    <div class="tool-modal__panel tool-modal__panel--narrow" id="consent-panel" role="dialog" aria-modal="true"
      aria-labelledby="consent-title" tabindex="-1">
      <div class="tool-modal__head">
        <h2 id="consent-title">${t.title}</h2>
        <button type="button" class="tool-modal__close" id="consent-close" aria-label="${t.closeLabel}">${e}</button>
      </div>
      <div class="tool-modal__body">
        <label class="field">
          <span>${t.codeLabel}</span>
          <input type="text" id="code" maxlength="12" autocomplete="off" placeholder="${t.codePlaceholder}" />
        </label>
        <div class="tool-modal__row-2">
          <label class="field">
            <span>${t.handLabel}</span>
            <select id="hand">
              <option value="right">${t.handRight}</option>
              <option value="left">${t.handLeft}</option>
            </select>
          </label>
          <label class="field">
            <span>${t.cameraLabel}</span>
            <select id="facing">
              <option value="user">${t.cameraUser}</option>
              <option value="environment">${t.cameraEnvironment}</option>
            </select>
          </label>
        </div>
        <label class="check"><input type="checkbox" id="keep-video" checked /> ${t.keepVideoLabel}</label>
        <div class="consent-disclosure">
          <button type="button" class="consent-disclosure__trigger" id="consent-text-trigger"
            aria-expanded="false" aria-controls="consent-text-panel">
            <span>${t.consentToggleLabel}</span>
            <svg class="consent-disclosure__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 4.2 6 7.8 9.6 4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
          <div class="consent-disclosure__panel" id="consent-text-panel">
            <div class="consent-disclosure__panel-inner">
              <div class="consent-text" id="consent-text">
                <p>${t.consentP1}</p>
                <ul>
                  <li>${t.consentLi1}</li>
                  <li>${t.consentLi2}</li>
                </ul>
                <p>${t.consentP2}</p>
              </div>
            </div>
          </div>
        </div>
        <label class="check"><input type="checkbox" id="agree" /> ${t.agreeLabel}</label>
        <div class="row"><button class="btn btn-primary" id="btn-consent" disabled>${t.submitLabel}</button></div>
      </div>
    </div>`}function r(t){return`
    <div class="tool-modal__backdrop"></div>
    <div class="tool-modal__panel tool-modal__panel--narrow" id="start-panel" role="dialog" aria-modal="true"
      aria-labelledby="start-title" tabindex="-1">
      <div class="tool-modal__head">
        <h2 id="start-title">${t.title}</h2>
        <button type="button" class="tool-modal__close" id="start-close" aria-label="${t.closeLabel}">${e}</button>
      </div>
      <div class="tool-modal__body">
        <p>${t.introPre}<b>${t.introBold1}</b>${t.introMid}<b>${t.introBold2}</b>${t.introPost}</p>
        <label class="field">
          <span>${t.codeLabel}</span>
          <input type="text" id="code" maxlength="12" autocomplete="off" placeholder="${t.codePlaceholder}" />
        </label>
        <p class="hint">${t.hintPre}<b>${t.hintBold}</b>${t.hintPost}</p>
        <div class="row"><button class="btn btn-primary tool-modal__full" id="btn-begin" disabled>${t.submitLabel}</button></div>
      </div>
    </div>`}export{r as i,t as n,n as r,e as t};