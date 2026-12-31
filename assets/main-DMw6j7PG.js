import"./base-BHjAEeh1.js";import{f as e,n as t,u as n}from"./contentSections-Btb39y9K.js";import{i as r,m as i,n as a,r as o}from"./navbar-B2tglqWf.js";import{s}from"./handPoses-C2ZA8Unx.js";var c=`
<section class="ugurlar-head page-head" aria-labelledby="ugurlar-head-heading">
  <div class="reveal">
    <h1 id="ugurlar-head-heading" class="ugurlar-head__title">
      <span class="ugurlar-head__title-light">${i(`ugurlar.head.title.line1`)}</span>
      <span class="ugurlar-head__title-bold">${i(`ugurlar.head.title.line2`)}</span>
    </h1>
    <p class="ugurlar-head__lead">${i(`ugurlar.head.lead`)}</p>
  </div>
</section>
`,l=`/`,u=`
<section class="teknofest" aria-labelledby="teknofest-heading">
  <div class="teknofest__bg" aria-hidden="true">
    <img
      class="teknofest__bg-img"
      src="${l}img/teknofest/teknofest-stage.webp"
      alt="${i(`home.teknofest.img.stage.alt`)}"
      width="1600"
      height="992"
      loading="lazy"
      aria-hidden="true"
    />
    <div class="teknofest__bg-overlay"></div>
  </div>
  <div class="reveal teknofest__inner">
    <div class="teknofest__text">
      <h2 id="teknofest-heading" class="teknofest__heading">
        <span class="teknofest__heading-line">${i(`home.teknofest.title.line1`)}</span>
        <span class="teknofest__heading-line">${i(`home.teknofest.title.line2`)}</span>
        <strong class="teknofest__heading-line teknofest__heading-line--bold">${i(`home.teknofest.title.line3`)}</strong>
      </h2>
      <p class="teknofest__paragraph">${i(`home.teknofest.text`)}</p>
    </div>
    <div class="teknofest__stats">
      <div class="teknofest__stat">
        <span class="teknofest__stat-value">${i(`home.teknofest.stat.1.value`)}</span>
        <span class="teknofest__stat-label">${i(`home.teknofest.stat.1.label`)}</span>
      </div>
      <div class="teknofest__stat">
        <span class="teknofest__stat-value">${i(`home.teknofest.stat.2.value`)}</span>
        <span class="teknofest__stat-label">${i(`home.teknofest.stat.2.label`)}</span>
      </div>
      <div class="teknofest__stat">
        <span class="teknofest__stat-value">${i(`home.teknofest.stat.3.value`)}</span>
        <span class="teknofest__stat-label">${i(`home.teknofest.stat.3.label`)}</span>
      </div>
    </div>
    <div class="teknofest__cards">
      <div class="teknofest__card teknofest__card--team2">
        <img
          src="${l}img/teknofest/teknofest-team2.webp"
          alt="${i(`home.teknofest.img.team2.alt`)}"
          width="1200"
          height="800"
          loading="lazy"
        />
      </div>
      <div class="teknofest__card teknofest__card--team">
        <img
          src="${l}img/teknofest/teknofest-team.webp"
          alt="${i(`home.teknofest.img.team.alt`)}"
          width="1200"
          height="900"
          loading="lazy"
        />
      </div>
    </div>
    <p class="teknofest__date">${i(`home.teknofest.date`)}</p>
  </div>
</section>
`,d=`
<section class="bakuid" aria-labelledby="bakuid-heading">
  <div class="bakuid__glow" aria-hidden="true"></div>
  <div class="reveal bakuid__inner">
    <div class="bakuid__text">
      <h2 id="bakuid-heading" class="bakuid__heading">
        <span class="bakuid__heading-line">${i(`home.bakuid.title.line1`)}</span>
        <strong class="bakuid__heading-line bakuid__heading-line--bold">${i(`home.bakuid.title.line2`)}</strong>
      </h2>
      <p class="bakuid__paragraph">${i(`home.bakuid.text`)}</p>
      <span class="bakuid__badge">${i(`home.bakuid.badge`)}</span>
    </div>
    <div class="bakuid__shot">
      <img
        src="/img/bakuid/seeder-top-startups.png"
        alt="${i(`home.bakuid.img.alt`)}"
        width="390"
        height="487"
        loading="lazy"
      />
    </div>
  </div>
</section>
`;document.querySelector(`#app`).innerHTML=`
${r({page:`ugurlar`})}
${c}
${u}
${d}
${t}
`,e();var f=document.querySelector(`[data-navbar]`);o(f),a(f,{lightSelector:`.bakuid`}),n(),window.addEventListener(`load`,()=>s.refresh());