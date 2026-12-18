(() => {
  const cfg = window.FLOWPRINT_CONFIG || { models: [] };
  const app = document.getElementById('app');
  const params = new URLSearchParams(window.location.search);
  const siteParam = params.get('site');
  const tabParam = params.get('tab');
  const demoParam = params.get('demo');
  const modelList = cfg.models || [];
  const modelById = id => modelList.find(model => String(model.id) === String(id));
  const icons = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="10.8" cy="10.8" r="7.8"/><path d="m17 17 5 5"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    flow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h14l-3-3M21 17H7l3 3"/><path d="M3 7l4 4M21 17l-4-4"/></svg>',
    premium: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.8 15 4l3.7-.1.9 3.5 2.8 2.5-1.6 3.4.4 3.7-3.4 1.5-2 3.1-3.8-.8-3.8.8-2-3.1-3.4-1.5.4-3.7L1.6 9.9l2.8-2.5.9-3.5L9 4z"/><path d="m8.2 12.2 2.3 2.3 5.3-5.3" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v3h4v3c0 3-2.2 5-5.1 5.4A5.3 5.3 0 0 1 13 16v2h4v3H7v-3h4v-2a5.3 5.3 0 0 1-2.9-1.6C5.2 14 3 12 3 9V6h4V3Zm0 5H5v1c0 1.5.8 2.6 2 3.2V8Zm10 0v4.2c1.2-.6 2-1.7 2-3.2V8h-2Z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg>',
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16v16H4z"/><path d="M8 4v5h8V4M8 20v-6h8v6M7 11h2m6 0h2"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 8h16l-1 13H5L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/><path d="M9 13h6"/></svg>',
    community: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18c1.2-2.2 3-3.2 5.5-3.2s4.3 1 5.5 3.2"/></svg>',
    account: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M7.5 15.5q4.5 4 9 0M9 9.5h.01M15 9.5h.01" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m15 4-8 8 8 8"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg>',
    like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M7 10v11H3V10h4Zm0 0 4-7q3 0 2 4l-1 3h6a2 2 0 0 1 2 2l-1 7a2 2 0 0 1-2 2H7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg>',
    comment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16v13H9l-5 4V4Z"/><path d="M8 9h8M8 13h5"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 6 12 12M18 6 6 18"/></svg>'
  };
  const escapeHtml = str => String(str ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const safePath = path => path || '';
  function nav(active) {
    const items = [
      ['home','Erkunden','home'],['work','Arbeitsber...','work'],['store','Store','store'],['community','Community','community'],['account','Konto','account']
    ];
    return `<nav class="bottom-nav" aria-label="Hauptnavigation">${items.map(([id,label,icon])=>`<button class="nav-item ${active===id?'active':''}" data-tab="${id}" type="button">${icons[icon]}<span>${label}</span></button>`).join('')}</nav>`;
  }
  function creatorMark(name){const initials=String(name||'FP').split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();return `<span class="creator-mark">${escapeHtml(initials)}</span>`;}
  function modelCard(model, index) {
    const special = ({1:'tall',2:'tall',3:'wide',4:'short'})[model.id];
    const shape = special || ([0,3,6,9].includes(index%10) ? 'tall' : ([1,5,8].includes(index%10)?'short':''));
    return `<article class="model-card ${shape}" data-open-model="${model.id}" tabindex="0" role="link" aria-label="${escapeHtml(model.title)} öffnen">
      <img src="${escapeHtml(safePath(model.coverImage))}" alt="${escapeHtml(model.title)}" loading="lazy" onerror="this.src='assets/models/model-01/cover.svg'">
      <div class="model-card-copy"><h2 class="model-card-title">${escapeHtml(model.title)}</h2><div class="creator-row">${creatorMark(model.creator)}<span class="creator-name">${escapeHtml(model.creator)}</span><span class="mini-like">${icons.like}<span>${escapeHtml(model.likes)}</span></span></div></div>
    </article>`;
  }
  function renderHome() {
    const columns = cfg.homeColumns || [modelList.slice(0,10).map(m=>m.id),modelList.slice(10).map(m=>m.id)];
    const resolved = columns.map(ids=>ids.map(id=>modelById(id)).filter(Boolean));
    app.innerHTML = `<main class="home-screen">
      <div class="top-wrap">
        <div class="top-head">
          <div class="searchbar">${icons.search}<span class="ai-chip">AI</span><span class="search-placeholder">Entdecke die Welt des ...</span>${icons.camera}</div>
          <button class="flowprint-pill" type="button">${icons.flow}<span>${escapeHtml(cfg.brand||'FlowPrint')}</span></button>
        </div>
        <div class="quick-links">
          <button class="quick-item" type="button"><span class="quick-icon">${icons.premium}</span><span>Premium</span></button>
          <button class="quick-item" type="button"><span class="quick-icon">${icons.trophy}</span><span>Contests</span></button>
          <button class="quick-item" type="button"><span class="quick-icon"><span class="ai-large">Ai</span></span><span>MakeNow</span></button>
        </div>
        <div class="quick-indicator"></div>
      </div>
      <div class="category-tabs" role="tablist" aria-label="Modellkategorien">
        <button class="category-tab" type="button">Alle</button><button class="category-tab active" type="button">empfehlen.</button><button class="category-tab" type="button">Prämie</button><button class="category-tab" type="button">Mehrfarbenmodell</button>
      </div>
      <div class="filter-row"><span class="filter-choice selected"><i class="radio-dot"></i>Alle</span><span class="filter-choice"><i class="radio-dot"></i>Top bezahlte Modelle der</span></div>
      <section class="model-columns" aria-label="Empfohlene 3D-Modelle">
        ${resolved.map((col,i)=>`<div class="model-column">${col.map((m,j)=>modelCard(m,j+i*3)).join('')}</div>`).join('')}
      </section>
    </main>${nav('home')}`;
    bindHome();
  }
  function bindHome(){
    app.querySelectorAll('[data-open-model]').forEach(card=>{
      const open=()=>{window.location.href=`?site=${encodeURIComponent(card.dataset.openModel)}`;};
      card.addEventListener('click',open);
      card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
    });
    bindNav();
  }
  function renderDetail(model) {
    const detailImage=(model.detailImages&&model.detailImages[0])||model.coverImage;
    const pageNo = model.id===1 ? '5/10' : '1/5';
    app.innerHTML = `<main class="detail-screen">
      <header class="detail-header">
        <button class="back-button" type="button" aria-label="Zurück" id="back-home">${icons.back}</button>
        <img class="avatar" src="${escapeHtml(cfg.avatar||'assets/avatar.svg')}" alt="Profilbild">
        <span class="detail-creator">${escapeHtml(model.creator||cfg.profileName||'TimS')}</span>
        <button class="follow-button" type="button">Folgen</button>
        <button class="more-button" type="button" aria-label="Mehr Optionen">${icons.more}</button>
      </header>
      <section class="detail-hero ${model.id===1?'has-embedded-ui':''}">
        <img class="detail-hero-image" src="${escapeHtml(detailImage)}" alt="${escapeHtml(model.title)}" onerror="this.src='${escapeHtml(model.coverImage)}'">
        <div class="hero-badges"><div class="similar-pill"><span class="ai-small">AI</span><span>Ähnliche finden</span></div><div class="preview-pill">${icons.cube}<span>3D-Vorschau</span></div></div>
        <span class="image-counter">${escapeHtml(model.galleryLabel||pageNo)}</span>
      </section>
      <section class="detail-content">
        <h1 class="detail-title">${model.id===1?'🍌 ':''}${escapeHtml(model.title)}</h1>
        <button class="fav-tag" type="button"><span class="fav-star">${icons.star}</span><span>${escapeHtml(model.tag||'Favorisiertes Modell')}</span><span class="fav-arrow">›</span></button>
        <p class="detail-category">${escapeHtml(model.category||'Spielzeug & Spiele/Sonstige')}</p>
        <div class="detail-stats">
          <span class="stat">${icons.eye}<span>${escapeHtml(model.views||'4.5K')}</span></span>
          <span class="stat">${icons.download}<span>${escapeHtml(model.downloads||'448')}</span></span>
          <span class="model-id">Modell-ID: ${29272690+Number(model.id)-1} ${icons.bookmark}</span>
        </div>
        <h2 class="description-heading">📖 <strong>Beschreibung</strong></h2>
        <p class="description-text">${escapeHtml(model.description||'Entdecke dieses 3D-Druckmodell.')}</p>
      </section>
    </main>
    <div class="detail-actions">
      <button class="social-action" type="button">${icons.like}<span>${escapeHtml(model.likes||'193')}</span></button>
      <button class="social-action" type="button">${icons.bookmark}<span>${escapeHtml(model.saves||'205')}</span></button>
      <button class="social-action" type="button">${icons.comment}<span>0</span></button>
      <button class="action-button slice" id="slice-action" type="button">Slicen</button>
      <button class="action-button print" id="download-action" type="button">Drucken</button>
    </div>`;
    document.getElementById('back-home').addEventListener('click',()=>{window.location.href='index.html';});
    document.getElementById('slice-action').addEventListener('click',()=>goDemo('slice',model.id));
    document.getElementById('download-action').addEventListener('click',()=>goDemo('download',model.id));
  }
  function goDemo(action, modelId){
    window.location.href=`?demo=1&action=${encodeURIComponent(action)}&site=${encodeURIComponent(modelId)}`;
  }
  const tabs={
    work:{title:'Arbeitsbereich',icon:'work',copy:'Hier findest du später deine eigenen 3D-Modelle, Uploads und Druckprojekte.'},
    store:{title:'Store',icon:'store',copy:'Der Store ist in dieser Demo ein Platzhalter. Hier können später Materialien und Zubehör erscheinen.'},
    community:{title:'Community',icon:'community',copy:'Hier entsteht später der Community-Bereich mit Beiträgen und Sammlungen.'},
    account:{title:'Konto',icon:'account',copy:'Dieser Bereich ist ein Platzhalter für Profil, Einstellungen und Kontoinformationen.'}
  };
  function renderPlaceholder(tab){
    const data=tabs[tab]||tabs.work;
    app.innerHTML=`<main class="home-screen"><header class="simple-header"><span>${escapeHtml(data.title)}</span></header><section class="placeholder-content"><div class="placeholder-icon">${icons[data.icon]}</div><h1 class="placeholder-title">${escapeHtml(data.title)}</h1><p class="placeholder-copy">${escapeHtml(data.copy)}</p></section></main>${nav(tab)}`;
    bindNav();
  }
  function bindNav(){
    app.querySelectorAll('[data-tab]').forEach(button=>button.addEventListener('click',()=>{
      const tab=button.dataset.tab;
      window.location.href=tab==='home'?'index.html':`?tab=${encodeURIComponent(tab)}`;
    }));
  }
  function renderDemo(){
    const action=params.get('action')==='slice'?'Slicen':'Download';
    app.innerHTML=`<main class="detail-screen"><header class="simple-header"><button class="simple-back" id="demo-back" type="button">${icons.back}</button><span>FlowPrint</span></header><section class="demo-content"><div class="demo-card"><div class="demo-symbol">${icons.cube}</div><h1 class="demo-title">Nur eine interaktive Demo</h1><p class="demo-copy">Die Funktion „${action}“ ist hier nur beispielhaft dargestellt. Es wird keine Datei heruntergeladen und kein Druckauftrag gestartet.</p><button class="demo-back" id="demo-return" type="button">Zurück zum Modell</button></div></section></main>`;
    const back=()=>{const id=params.get('site');window.location.href=id?`?site=${encodeURIComponent(id)}`:'index.html';};
    document.getElementById('demo-back').addEventListener('click',back);
    document.getElementById('demo-return').addEventListener('click',back);
  }

  if(demoParam){renderDemo();}
  else if(siteParam && modelById(siteParam)){renderDetail(modelById(siteParam));}
  else if(tabParam && tabs[tabParam]){renderPlaceholder(tabParam);}
  else{renderHome();}
})();
