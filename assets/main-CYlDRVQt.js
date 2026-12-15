import{h as e,i as t,n,r}from"./navbar-LTHNsdbv.js";import{f as i,n as a,u as o}from"./contentSections-B1TbJ1Sw.js";import{s}from"./handPoses-oyKLMi2F.js";var c=`
<section class="ugurlar-head page-head" aria-labelledby="ugurlar-head-heading">
  <div class="reveal">
    <h1 id="ugurlar-head-heading" class="ugurlar-head__title">
      <span class="ugurlar-head__title-light">${e(`ugurlar.head.title.line1`)}</span>
      <span class="ugurlar-head__title-bold">${e(`ugurlar.head.title.line2`)}</span>
    </h1>
    <p class="ugurlar-head__lead">${e(`ugurlar.head.lead`)}</p>
  </div>
</section>
`,l=`/`,u=`
<section class="teknofest" aria-labelledby="teknofest-heading">
  <div class="teknofest__bg" aria-hidden="true">
    <img
      class="teknofest__bg-img"
      src="${l}img/teknofest/teknofest-stage.webp"
      alt="${e(`home.teknofest.img.stage.alt`)}"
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
        <span class="teknofest__heading-line">${e(`home.teknofest.title.line1`)}</span>
        <span class="teknofest__heading-line">${e(`home.teknofest.title.line2`)}</span>
        <strong class="teknofest__heading-line teknofest__heading-line--bold">${e(`home.teknofest.title.line3`)}</strong>
      </h2>
      <p class="teknofest__paragraph">${e(`home.teknofest.text`)}</p>
    </div>
    <div class="teknofest__stats">
      <div class="teknofest__stat">
        <span class="teknofest__stat-value">${e(`home.teknofest.stat.1.value`)}</span>
        <span class="teknofest__stat-label">${e(`home.teknofest.stat.1.label`)}</span>
      </div>
      <div class="teknofest__stat">
        <span class="teknofest__stat-value">${e(`home.teknofest.stat.2.value`)}</span>
        <span class="teknofest__stat-label">${e(`home.teknofest.stat.2.label`)}</span>
      </div>
      <div class="teknofest__stat">
        <span class="teknofest__stat-value">${e(`home.teknofest.stat.3.value`)}</span>
        <span class="teknofest__stat-label">${e(`home.teknofest.stat.3.label`)}</span>
      </div>
    </div>
    <div class="teknofest__cards">
      <div class="teknofest__card teknofest__card--team2">
        <img
          src="${l}img/teknofest/teknofest-team2.webp"
          alt="${e(`home.teknofest.img.team2.alt`)}"
          width="1200"
          height="800"
          loading="lazy"
        />
      </div>
      <div class="teknofest__card teknofest__card--team">
        <img
          src="${l}img/teknofest/teknofest-team.webp"
          alt="${e(`home.teknofest.img.team.alt`)}"
          width="1200"
          height="900"
          loading="lazy"
        />
      </div>
    </div>
    <p class="teknofest__date">${e(`home.teknofest.date`)}</p>
  </div>
</section>
`,d=`
<section class="bakuid" aria-labelledby="bakuid-heading">
  <div class="bakuid__glow" aria-hidden="true"></div>
  <div class="reveal bakuid__inner">
    <div class="bakuid__text">
      <h2 id="bakuid-heading" class="bakuid__heading">
        <span class="bakuid__heading-line">${e(`home.bakuid.title.line1`)}</span>
        <strong class="bakuid__heading-line bakuid__heading-line--bold">${e(`home.bakuid.title.line2`)}</strong>
      </h2>
      <p class="bakuid__paragraph">${e(`home.bakuid.text`)}</p>
      <span class="bakuid__badge">${e(`home.bakuid.badge`)}</span>
    </div>
    <div class="bakuid__shot">
      <img
        src="/img/bakuid/seeder-top-startups.png"
        alt="${e(`home.bakuid.img.alt`)}"
        width="390"
        height="487"
        loading="lazy"
      />
    </div>
  </div>
</section>
`;document.querySelector(`#app`).innerHTML=`
${t({page:`ugurlar`})}
${c}
${u}
${d}
${a}
`,i();var f=document.querySelector(`[data-navbar]`);r(f),n(f,{lightSelector:`.bakuid`}),o(),window.addEventListener(`load`,()=>s.refresh());