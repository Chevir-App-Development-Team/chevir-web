import{it as e}from"./upload-C_RVJ1iF.js";import{t}from"./startModal-DdOPWTM7.js";import{t as n}from"./startModalUi-BUfgIQTV.js";import{n as r}from"./tool-S4-2FUfx.js";import{c as i,d as a,f as o,l as s,n as c,o as l}from"./client-B9WfTrnt.js";var u=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),d=(e,t={})=>e.replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``));function f(t){return t instanceof c?t.status===0?e.whyNetwork:t.code===`too_long`?e.whyTooLong:t.code===`too_large`||t.code===`too_many_rows`?e.whyTooLarge:t.status===429?e.whyBusy:t.status>=500?e.whyServer:e.whyInvalid:e.whyInvalid}function p(t){return{consent_outdated:e.consentOutdated,consent_version:e.pageOutdated,bot_check:e.botFailed,unknown_contributor:e.reset,deleted:e.reset,sign_in:e.signIn.expired,not_approved:e.signIn.off,role:e.signIn.noRole,code_reserved:e.corrCodeReserved}[t?.code]??d(e.stopped,{why:f(t)})}function m({title:r,body:i,submit:a,ready:o=()=>!0,onSubmit:s,onOpen:c,onClose:l}){return new Promise(d=>{let f=document.activeElement,p=document.createElement(`div`);p.className=`tool-modal`,p.innerHTML=`
      <div class="tool-modal__backdrop"></div>
      <div class="tool-modal__panel tool-modal__panel--narrow" role="dialog" aria-modal="true" aria-labelledby="upload-dialog-title" tabindex="-1">
        <div class="tool-modal__head">
          <h2 id="upload-dialog-title">${u(r)}</h2>
          <button type="button" class="tool-modal__close" aria-label="${u(e.close)}">${n}</button>
        </div>
        <div class="tool-modal__body">
          ${i}
          <div class="row"><button class="btn btn-primary" data-submit disabled>${u(a)}</button></div>
        </div>
      </div>`,document.body.append(p);let m=p.querySelector(`[data-submit]`),h=()=>{m.disabled=!o(p)};p.addEventListener(`input`,h),p.addEventListener(`change`,h),p.addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`input:not([type="checkbox"])`)&&!m.disabled&&(e.preventDefault(),m.click())}),c?.(p),h();let g=!1;t({modal:p,panel:p.querySelector(`.tool-modal__panel`),closeBtn:p.querySelector(`.tool-modal__close`),onClose:()=>{p.remove(),l?.(),g||(g=!0,d(null))}}),m.addEventListener(`click`,async()=>{m.disabled=!0;let e=await s(p);if(e?.keepOpen)return h();g=!0,p.hidden=!0,p.remove(),l?.(),f?.focus?.({preventScroll:!0}),d(e??!0)})})}function h(t,n){let i=s(n);!i?.deleteToken||i.deleteShown||o()?.code===n?(t.hidden=!0,t.innerHTML=``):(t.hidden=!1,t.innerHTML=`
    <p class="hint"><b>${u(e.codeTitle)}</b></p>
    <p class="prompt-text" data-token>${u(i.deleteToken)}</p>
    <p class="take-info bad">${u(e.codeKeep)}</p>
    <div class="row">
      <button class="btn" data-copy>${u(e.codeCopy)}</button>
      <button class="btn" data-save>${u(e.codeSave)}</button>
      <button class="btn btn-primary" data-ok>${u(e.codeOk)}</button>
    </div>`,t.querySelector(`[data-copy]`).addEventListener(`click`,async t=>{try{await navigator.clipboard.writeText(i.deleteToken),t.target.textContent=e.codeCopied}catch{}}),t.querySelector(`[data-save]`).addEventListener(`click`,()=>{r(`chevir_silme_kodu_${n}.txt`,new Blob([d(e.codeFile,{code:n,token:i.deleteToken})],{type:`text/plain;charset=utf-8`}))}),t.querySelector(`[data-ok]`).addEventListener(`click`,()=>{a(n),h(t,n)}))}function g(t){let n=o()?.code===t,r=s(t)?.deleteToken;return m({title:e.deleteTitle,submit:e.deleteConfirm,body:n?`
      <p>${u(d(e.deleteTextMember,{code:t}))}</p>
      <p class="take-info bad" data-error hidden></p>`:`
      <p>${u(d(e.deleteText,{code:t}))}</p>
      <label class="field">
        <span>${u(e.deleteLabel)}</span>
        <input type="text" data-token maxlength="24" autocomplete="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" />
      </label>
      ${r?`<p class="hint">${u(e.deleteStored)}</p>`:``}
      <p class="take-info bad" data-error hidden></p>`,ready:e=>n||!!r||e.querySelector(`[data-token]`).value.trim().length>=16,onSubmit:async a=>{let o=a.querySelector(`[data-token]`)?.value.trim(),s=a.querySelector(`[data-error]`),c=e=>(s.textContent=e,s.hidden=!1,{keepOpen:!0}),u=n?null:o||r;if(!n&&u.replace(/[^0-9a-z]/gi,``).length!==16)return c(e.deleteBadCode);try{let e=await l(t,u);return i(t),e}catch(t){return t.status===404?c(n?e.deleteNothing:e.deleteNotFound):t.code===`sign_in`?c(e.signIn.expired):t.status===400?c(e.deleteBadCode):c(d(e.deleteFailed,{why:f(t)}))}}})}var _=t=>t.already?e.deleteAlready:d(e.deleteDone,t.deleted);export{m as a,f as c,g as i,u as n,h as o,d as r,p as s,_ as t};