(function () {
  'use strict';

  /* =========================================================
     1. SKILLS ⇄ ROLES  (single source of truth – edit here)
     ========================================================= */
  var ROLES = {
    bp:     'Business Planning',
    ftbl:   'Football Supply',
    ops:    'Strategic Ops',
    collab: 'Premium Collabs',
    conv:   'Converse',
    sit:    'SIT Logistics',
    jomc:   'JOMC Olsa'
  };
  var SKILLS = [
    { k: 'process',  roles: ['jomc'] },
    { k: 'logistics',roles: ['sit', 'conv'] },
    { k: 'inventory',roles: ['conv', 'ops', 'ftbl'] },
    { k: 'supply',   roles: ['collab', 'ftbl', 'bp'] },
    { k: 'alloc',    roles: ['collab', 'ftbl'] },
    { k: 'finance',  roles: ['ops', 'bp'] },
    { k: 'lead',     roles: ['conv', 'ops', 'ftbl'] },
    { k: 'stake',    roles: ['sit', 'conv', 'collab', 'ops', 'ftbl', 'bp'] },
    { k: 'ai',       roles: ['conv', 'collab', 'ftbl', 'bp'] },
    { k: 'story',    roles: ['ops', 'ftbl', 'bp'] }
  ];
  var ROLE_ORDER = ['bp', 'ftbl', 'ops', 'collab', 'conv', 'sit', 'jomc'];

  /* =========================================================
     2. TRANSLATIONS (English is read from the HTML)
     ========================================================= */
  var T = {
    en: {
      'sk.process': 'Process & layout design', 'sk.logistics': 'Logistics & inbound', 'sk.inventory': 'Inventory management',
      'sk.supply': 'Supply & capacity trade-offs', 'sk.alloc': 'Allocation', 'sk.finance': 'Financial planning',
      'sk.lead': 'Leadership & coaching', 'sk.stake': 'Stakeholder alignment', 'sk.ai': 'Automation & AI tools', 'sk.story': 'Executive storytelling',
      'ui.builtat': 'Built at:'
    },
    it: {
      'nav.journey':'Percorso','nav.career':'Carriera','nav.skills':'Competenze','nav.projects':'Costruito con l\u2019AI','nav.education':'Formazione','nav.contact':'Contatti',
      'hero.eyebrow':'Business Planning · Supply &amp; Inventory · Pianificazione con l\u2019AI',
      'hero.lead':'Dalla fabbrica al business plan: collego ogni passaggio tra prodotto e conto economico, e costruisco strumenti di AI che aiutano i leader a decidere più in fretta.',
      'hero.years':'10 anni in Nike','hero.loc':'Amsterdam, Paesi Bassi','cta.cv':'Scarica il CV','cta.contact':'Contattami',
      'j.title':'End to end, un passo alla volta',
      'j.intro':'Ho percorso la catena del valore un passo alla volta. Ogni tappa ha aggiunto un pezzo del quadro: da come si produce un prodotto a come il piano arriva al conto economico.',
      'st.mfg':'Produzione','st.log':'Logistica','st.inv':'Inventario','st.sup':'Supply','st.bp':'Business Planning','st.next':'Prossimo passo','st.nextsub':'Più vicino al consumatore e al mercato',
      'j.learned':'Cosa ho imparato','j.next':'Su cosa mi concentro ora',
      'l.1.t':'Pianificazione end-to-end','l.1.p':'Collegare domanda, supply, inventario e finanza in un unico piano.',
      'l.2.t':'Trade-off sotto pressione','l.2.p':'Bilanciare ricavi, inventario e servizio in un contesto veloce come quello dei Mondiali.',
      'l.3.t':'Influenza cross-funzionale','l.3.p':'Allineare i partner su priorità comuni e trasformare i dati in raccomandazioni chiare.',
      'n.1.t':'Più vicino al mercato','n.1.p':'Decisioni su consumatore, partner e assortimento.',
      'n.2.t':'In-season trading','n.2.p':'Leggere presto le performance e fare trade-off sugli investimenti.',
      'n.3.t':'Ownership del portafoglio','n.3.p':'Essere responsabile dei risultati, dall\u2019analisi alla decisione fino all\u2019esecuzione.',
      'c.title':'Carriera','c.nikesub':'· Nike e Converse EMEA, Hilversum','c.before':'Prima di Nike',
      'ui.showing':'Ruoli in cui ho sviluppato:','ui.clear':'Rimuovi ✕','ui.show':'Mostra dettagli','ui.hide':'Nascondi dettagli','ui.builtat':'Sviluppata in:','tag.stretch':'Stretch',
      'd.bp':'ago 2026 – oggi','d.ftbl':'ott 2023 – lug 2026','d.ops':'set 2022 – ott 2023','d.collab':'lug 2021 – set 2022','d.conv':'mar 2017 – lug 2021',
      'r.bp.s':'Responsabile del Business Plan EMEA Football tra Sport e Marketplace.',
      'r.bp.1':'Bilancio ricavi, margine, inventario e produttività tra le stagioni.',
      'r.bp.2':'Ho progettato e costruito una dashboard per il leadership basata sull\u2019AI che riunisce performance multi-stagione, evoluzione del piano, rischi e opportunità in un\u2019unica vista, spostando le review dal reporting alle decisioni.',
      'r.bp.3':'Traduco movimenti complessi del piano in raccomandazioni, trade-off e azioni chiare per il senior leadership.',
      'r.bp.4':'Allineo Finance, Sales, Assortment Planning, Inventory e i team Global su un unico piano.',
      'r.ftbl.s':'Ho trasformato domanda, vincoli e priorità in decisioni chiare di supply e inventario per EMEA Football.',
      'r.ftbl.1':'Ho guidato i trade-off stagionali tra ricavi, inventario e capacità, influenzando allocazione e sourcing globali per 8 grandi club.',
      'r.ftbl.2':'Ho ridisegnato il programma football responsive più critico, riducendo il lead time di consegna di 4 mesi e ricostruendo la fiducia dei partner.',
      'r.ftbl.3':'Ho esteso l\u2019uso di strumenti AI e automazioni; ho fatto coaching ai planner su analytics, storytelling e qualità delle decisioni.',
      'r.ops.s':'Ho guidato la strategia di inventario EMEA e il ritmo operativo che la sostiene.',
      'r.ops.1':'Ho guidato la strategia di inventario EMEA su un portafoglio di $8,9 mld, riducendo l\u2019inventario in eccesso del 15% e mantenendo il livello di servizio. Riconoscimento: Maxime Award.',
      'r.ops.2':'Ho condotto Business Review settimanali per un team di 50 persone, facendo emergere i rischi in anticipo e guidando le azioni correttive.',
      'r.collab.s':'Ho pianificato collaborazioni premium e lanci ad alta domanda in EMEA.',
      'r.collab.1':'Ho trasformato l\u2019ambizione commerciale in decisioni di allocazione e capacità per Off-White e Travis Scott in EMEA, accelerando il sell-through della prima settimana.',
      'r.collab.2':'Ho costruito un template Excel collegato ai dati SAP, migliorando l\u2019accuratezza degli acquisti e riducendo il lavoro manuale.',
      'r.conv.s':'Da stagista a interim manager: prima la logistica inbound, poi le operazioni di inventario.',
      'r.conv.1':'Ho guidato un team di 5 persone come interim manager su ~20M di unità e ~$800M di ricavi.',
      'r.conv.2':'Ho guidato il programma Read &amp; React per Chuck Taylor, abilitando una supply a lead time ridotto.',
      'r.conv.3':'Ho creato un coverage report adottato da oltre 500 utenti in EMEA.',
      'r.conv.4':'In precedenza: Supply Chain Inbound Specialist (2017–18), responsabile del flusso inbound EMEA via nave e via aerea e delle business review con i 3PL; ho iniziato come Inventory Management Intern (2017).',
      'r.sit.s':'Ho analizzato le performance logistiche e di qualità del servizio per supportare le decisioni operative: il mio primo legame tra dati e decisioni.',
      'r.jomc.s':'Ho progettato il layout di un nuovo reparto produttivo, poi approvato da BMW come benchmark di best practice; ho migliorato takt time e tempi morti.',
      's.title':'Competenze','s.intro':'Seleziona una competenza per vedere dove l\u2019ho sviluppata: i ruoli si evidenziano in Carriera.','s.tools':'Strumenti e lingue','s.ai':'Copilot e strumenti AI',
      'lg.it':'Italiano – madrelingua','lg.en':'Inglese – fluente','lg.es':'Spagnolo – fluente','lg.nl':'Olandese – base',
      'sk.process':'Progettazione di processi e layout','sk.logistics':'Logistica e inbound','sk.inventory':'Gestione dell\u2019inventario','sk.supply':'Trade-off di supply e capacità','sk.alloc':'Allocazione','sk.finance':'Pianificazione finanziaria','sk.lead':'Leadership e coaching','sk.stake':'Allineamento degli stakeholder','sk.ai':'Automazione e strumenti AI','sk.story':'Storytelling per il leadership',
      'p.title':'Costruito con l\u2019AI','p.op.eye':'Automazione della pianificazione',
      'p.op.p':'Le review mensili del piano si basavano su export manuali e slide. Ho costruito una vista interattiva e multi-stagione per il leadership, così le review partono dalle decisioni, non dal reporting.',
      'p.op.t1':'Vista multi-stagione','p.op.t2':'Growth walk','p.op.t3':'Evoluzione del piano','p.op.t4':'Messaggi chiave pronti per le slide',
      'p.disc':'Ricostruzione illustrativa: nomi, stagioni e numeri inventati. Nessun dato aziendale.',
      'p.v.eye':'Costruita end to end · progetto personale',
      'p.v.p':'L\u2019app che mi serviva per imparare l\u2019olandese: 5.000 parole validate, difficoltà adattiva, verbi irregolari, monitoraggio dei progressi e medaglie, con un modo per segnalare errori di traduzione.',
      'p.v.t1':'Apprendimento con il gioco','p.v.t2':'Difficoltà adattiva','p.v.t3':'Verbi irregolari','p.v.t4':'Progressi e medaglie','p.v.cta':'Prova Vocabulist →',
      'e.title':'Formazione','e.full':'Pieni voti',
      'b.title':'Oltre la scrivania','b.1.t':'Maratona','b.1.p':'Ritmo, pianificazione e non mollare quando diventa dura.',
      'b.2.t':'Capitano di futsal','b.2.s':'Campione su 120 squadre','b.2.p':'Competitivo, prima la squadra, sempre alla ricerca della giocata vincente.',
      'b.3.t':'Scacchi','b.3.p':'Pazienza, pensiero a lungo termine e il costo delle decisioni reattive.',
      'b.4.s':'Leggere le onde, adattarsi in fretta','b.4.p':'Leggere condizioni imprevedibili e reagire in tempo reale, non così diverso dai mercati volatili.',
      'b.5.t':'Chitarra','b.5.s':'Valvola creativa','b.5.p':'Struttura e creatività in parti uguali.',
      'b.6.t':'Costruisco con l\u2019AI','b.6.s':'Macro · agenti · app · questo sito','b.6.p':'Non sono uno sviluppatore di mestiere, ma costruisco con l\u2019AI ogni settimana. Basta la curiosità.',
      'ct.title':'Parliamone','ct.p':'Aperto a conversazioni su business planning, S&amp;OP e AI nella pianificazione.','f.built':'Progettato e costruito con l\u2019AI'
    },
    es: {
      'nav.journey':'Trayectoria','nav.career':'Carrera','nav.skills':'Competencias','nav.projects':'Hecho con IA','nav.education':'Formación','nav.contact':'Contacto',
      'hero.eyebrow':'Business Planning · Supply &amp; Inventory · Planificación con IA',
      'hero.lead':'De la fábrica al business plan: conecto cada paso entre el producto y la cuenta de resultados, y construyo herramientas de IA que ayudan a los líderes a decidir más rápido.',
      'hero.years':'10 años en Nike','hero.loc':'Ámsterdam, Países Bajos','cta.cv':'Descargar CV','cta.contact':'Contactar',
      'j.title':'End to end, paso a paso',
      'j.intro':'He recorrido la cadena de valor paso a paso. Cada etapa añadió una pieza: desde cómo se fabrica un producto hasta cómo el plan llega a la cuenta de resultados.',
      'st.mfg':'Producción','st.log':'Logística','st.inv':'Inventario','st.sup':'Supply','st.bp':'Business Planning','st.next':'Siguiente paso','st.nextsub':'Más cerca del consumidor y del mercado',
      'j.learned':'Lo que he aprendido','j.next':'Dónde me enfoco ahora',
      'l.1.t':'Planificación end-to-end','l.1.p':'Conectar demanda, supply, inventario y finanzas en un único plan.',
      'l.2.t':'Trade-offs bajo presión','l.2.p':'Equilibrar ingresos, inventario y servicio en un entorno tan rápido como un Mundial.',
      'l.3.t':'Influencia transversal','l.3.p':'Alinear a los partners en prioridades comunes y convertir datos en recomendaciones claras.',
      'n.1.t':'Más cerca del mercado','n.1.p':'Decisiones de consumidor, partners y surtido.',
      'n.2.t':'In-season trading','n.2.p':'Leer el rendimiento pronto y decidir trade-offs de inversión.',
      'n.3.t':'Ownership del portafolio','n.3.p':'Responsabilizarme de los resultados, del análisis a la decisión y su ejecución.',
      'c.title':'Carrera','c.nikesub':'· Nike y Converse EMEA, Hilversum','c.before':'Antes de Nike',
      'ui.showing':'Roles donde desarrollé:','ui.clear':'Quitar ✕','ui.show':'Ver detalles','ui.hide':'Ocultar detalles','ui.builtat':'Desarrollada en:','tag.stretch':'Stretch',
      'd.bp':'ago 2026 – actualidad','d.ftbl':'oct 2023 – jul 2026','d.ops':'sep 2022 – oct 2023','d.collab':'jul 2021 – sep 2022','d.conv':'mar 2017 – jul 2021',
      'r.bp.s':'Responsable del Business Plan de EMEA Football entre Sport y Marketplace.',
      'r.bp.1':'Equilibro ingresos, margen, inventario y productividad entre temporadas.',
      'r.bp.2':'Diseñé y construí un dashboard con IA para la dirección que reúne rendimiento multitemporada, evolución del plan, riesgos y oportunidades en una sola vista, llevando las revisiones del reporting a las decisiones.',
      'r.bp.3':'Traduzco movimientos complejos del plan en recomendaciones, trade-offs y acciones claras para la alta dirección.',
      'r.bp.4':'Alineo a Finance, Sales, Assortment Planning, Inventory y los equipos globales en un único plan.',
      'r.ftbl.s':'Convertí demanda, restricciones y prioridades en decisiones claras de supply e inventario para EMEA Football.',
      'r.ftbl.1':'Lideré los trade-offs de temporada entre ingresos, inventario y capacidad, influyendo en la asignación y el sourcing globales para 8 grandes clubes.',
      'r.ftbl.2':'Rediseñé el programa de fútbol responsive más crítico, reduciendo el lead time de entrega en 4 meses y recuperando la confianza de los partners.',
      'r.ftbl.3':'Escalé herramientas con IA y automatizaciones; formé a planners en analytics, storytelling y calidad de las decisiones.',
      'r.ops.s':'Lideré la estrategia de inventario de EMEA y el ritmo operativo que la sostiene.',
      'r.ops.1':'Lideré la estrategia de inventario de EMEA sobre una cartera de 8.900 M$, reduciendo el exceso de inventario un 15% manteniendo el servicio. Reconocido con el Maxime Award.',
      'r.ops.2':'Dirigí las Business Reviews semanales de un equipo de 50 personas, anticipando riesgos e impulsando acciones correctivas.',
      'r.collab.s':'Planifiqué colaboraciones premium y lanzamientos de alta demanda en EMEA.',
      'r.collab.1':'Convertí la ambición comercial en decisiones de asignación y capacidad para Off-White y Travis Scott en EMEA, acelerando el sell-through de la primera semana.',
      'r.collab.2':'Construí una plantilla de Excel conectada a datos de SAP, mejorando la precisión de compra y reduciendo el trabajo manual.',
      'r.conv.s':'De becario a manager interino: primero logística inbound, después operaciones de inventario.',
      'r.conv.1':'Lideré un equipo de 5 personas como manager interino, con ~20M de unidades y ~800 M$ de ingresos.',
      'r.conv.2':'Impulsé el programa Read &amp; React para Chuck Taylor, habilitando un supply con lead time corto.',
      'r.conv.3':'Creé un informe de cobertura adoptado por más de 500 usuarios en EMEA.',
      'r.conv.4':'Antes: Supply Chain Inbound Specialist (2017–18), responsable del flujo inbound de EMEA por mar y aire y de las business reviews con los 3PL; empecé como Inventory Management Intern (2017).',
      'r.sit.s':'Analicé el rendimiento logístico y la calidad del servicio para apoyar decisiones operativas: mi primer vínculo entre datos y decisiones.',
      'r.jomc.s':'Diseñé la distribución de un nuevo departamento de producción, aprobada después por BMW como referencia de buenas prácticas; mejoré el takt time y los tiempos muertos.',
      's.title':'Competencias','s.intro':'Selecciona una competencia para ver dónde la desarrollé: los roles se resaltan en Carrera.','s.tools':'Herramientas e idiomas','s.ai':'Copilot y herramientas de IA',
      'lg.it':'Italiano – nativo','lg.en':'Inglés – fluido','lg.es':'Español – fluido','lg.nl':'Neerlandés – básico',
      'sk.process':'Diseño de procesos y layout','sk.logistics':'Logística e inbound','sk.inventory':'Gestión de inventario','sk.supply':'Trade-offs de supply y capacidad','sk.alloc':'Asignación','sk.finance':'Planificación financiera','sk.lead':'Liderazgo y coaching','sk.stake':'Alineación de stakeholders','sk.ai':'Automatización y herramientas de IA','sk.story':'Storytelling para la dirección',
      'p.title':'Hecho con IA','p.op.eye':'Automatización de la planificación',
      'p.op.p':'Las revisiones mensuales del plan dependían de exportaciones manuales y slides. Construí una vista interactiva y multitemporada para la dirección, para que las revisiones empiecen por las decisiones, no por el reporting.',
      'p.op.t1':'Vista multitemporada','p.op.t2':'Growth walk','p.op.t3':'Evolución del plan','p.op.t4':'Mensajes clave listos para slides',
      'p.disc':'Recreación ilustrativa: nombres, temporadas y cifras inventados. Sin datos de la empresa.',
      'p.v.eye':'Hecha de principio a fin · proyecto personal',
      'p.v.p':'La app que necesitaba para aprender neerlandés: 5.000 palabras validadas, dificultad adaptativa, verbos irregulares, seguimiento del progreso y medallas, con una forma de reportar errores de traducción.',
      'p.v.t1':'Aprender jugando','p.v.t2':'Dificultad adaptativa','p.v.t3':'Verbos irregulares','p.v.t4':'Progreso y medallas','p.v.cta':'Probar Vocabulist →',
      'e.title':'Formación','e.full':'Máxima calificación',
      'b.title':'Más allá del escritorio','b.1.t':'Maratón','b.1.p':'Ritmo, planificación y no rendirse cuando se pone difícil.',
      'b.2.t':'Capitán de fútbol sala','b.2.s':'Campeón entre 120 equipos','b.2.p':'Competitivo, el equipo primero, siempre buscando la jugada ganadora.',
      'b.3.t':'Ajedrez','b.3.p':'Paciencia, visión a largo plazo y el coste de las decisiones reactivas.',
      'b.4.s':'Leer las olas, adaptarse rápido','b.4.p':'Leer condiciones impredecibles y reaccionar en tiempo real, no tan distinto de los mercados volátiles.',
      'b.5.t':'Guitarra','b.5.s':'Válvula creativa','b.5.p':'Estructura y creatividad a partes iguales.',
      'b.6.t':'Construyo con IA','b.6.s':'Macros · agentes · apps · esta web','b.6.p':'No soy desarrollador de profesión, pero construyo con IA cada semana. La curiosidad es el único requisito.',
      'ct.title':'Hablemos','ct.p':'Abierto a conversar sobre business planning, S&amp;OP e IA en la planificación.','f.built':'Diseñado y construido con IA'
    }
  };

  var lang = 'en';
  function t(k) { return (T[lang] && T[lang][k] !== undefined) ? T[lang][k] : (T.en[k] !== undefined ? T.en[k] : k); }

  var i18nNodes = document.querySelectorAll('[data-i18n]');
  i18nNodes.forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (T.en[k] === undefined) T.en[k] = el.innerHTML;
  });

  /* =========================================================
     3. BUILD SKILL UI
     ========================================================= */
  var activeSkill = null;
  var grid = document.getElementById('skill-grid');

  function renderSkills() {
    // Skills section cards
    grid.innerHTML = '';
    SKILLS.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'skill-card' + (activeSkill === s.k ? ' on' : '');
      b.setAttribute('data-skill', s.k);
      b.setAttribute('aria-pressed', activeSkill === s.k ? 'true' : 'false');
      var roles = ROLE_ORDER.filter(function (r) { return s.roles.indexOf(r) > -1; }).map(function (r) { return ROLES[r]; });
      b.innerHTML = '<b>' + t('sk.' + s.k) + '</b><small>' + t('ui.builtat') + ' ' + roles.join(' · ') + '</small>';
      grid.appendChild(b);
    });
    // Chips inside each role
    document.querySelectorAll('.role-skills').forEach(function (box) {
      var r = box.getAttribute('data-for');
      box.innerHTML = '';
      SKILLS.forEach(function (s) {
        if (s.roles.indexOf(r) === -1) return;
        var c = document.createElement('button');
        c.type = 'button';
        c.className = 'skill-chip' + (activeSkill === s.k ? ' on' : '');
        c.setAttribute('data-skill', s.k);
        c.textContent = t('sk.' + s.k).replace(/&amp;/g, '&');
        box.appendChild(c);
      });
    });
  }

  function applyFilter() {
    var bar = document.getElementById('filter-bar');
    var skill = SKILLS.filter(function (s) { return s.k === activeSkill; })[0];
    document.querySelectorAll('.role').forEach(function (li) {
      var r = li.getAttribute('data-role');
      var hit = skill && skill.roles.indexOf(r) > -1;
      li.classList.toggle('hit', !!hit);
      li.classList.toggle('dim', !!skill && !hit);
    });
    if (skill) {
      bar.hidden = false;
      document.getElementById('filter-name').innerHTML = t('sk.' + skill.k);
    } else {
      bar.hidden = true;
    }
    renderSkills();
  }

  function setSkill(k, scrollToCareer) {
    activeSkill = (activeSkill === k) ? null : k;
    applyFilter();
    if (scrollToCareer && activeSkill) {
      document.getElementById('career').scrollIntoView({ behavior: 'smooth' });
    }
  }

  document.addEventListener('click', function (e) {
    var card = e.target.closest('.skill-card');
    if (card) { setSkill(card.getAttribute('data-skill'), true); return; }
    var chip = e.target.closest('.skill-chip');
    if (chip) { setSkill(chip.getAttribute('data-skill'), false); return; }
  });
  document.getElementById('filter-clear').addEventListener('click', function () { activeSkill = null; applyFilter(); });

  /* =========================================================
     4. LANGUAGE
     ========================================================= */
  function setLang(l) {
    lang = T[l] ? l : 'en';
    i18nNodes.forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n')); });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyFilter();
    try { localStorage.setItem('gs-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* =========================================================
     5. THEME
     ========================================================= */
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('gs-theme', next); } catch (e) {}
  });

  /* =========================================================
     6. MOBILE MENU
     ========================================================= */
  var burger = document.getElementById('hamburger');
  var links = document.getElementById('nav-links');
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
  });

  /* =========================================================
     7. DETAILS (current role open by default)
     ========================================================= */
  document.querySelectorAll('.more').forEach(function (btn, i) {
    var det = btn.nextElementSibling;
    function set(open) { det.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    set(i === 0);
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  });

  /* =========================================================
     8. DASHBOARD TABS
     ========================================================= */
  document.querySelectorAll('.dnav button').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.dnav button').forEach(function (x) { x.classList.toggle('on', x === tab); x.setAttribute('aria-selected', x === tab ? 'true' : 'false'); });
      document.querySelectorAll('.dview').forEach(function (v) { v.classList.toggle('on', v.id === 'dv-' + tab.getAttribute('data-v')); });
    });
  });

  /* =========================================================
     9. GROWTH WALK (invented data)
     ========================================================= */
  var WALK = {
    ly: { base: 1000.0, baseLbl: 'LY', endLbl: 'Plan v2', cmp: 'vs LY', groups: [
      { name: 'DIRECT',   items: [['Direct 1', -18.4], ['Direct 2', -0.6], ['Direct 3', -0.3], ['Direct 4', 2.1]] },
      { name: 'REGIONS',  items: [['Region 1', -12.0], ['Region 2', -6.2], ['Region 3', -2.0], ['Region 4', -0.8], ['Region 5', 0.4], ['Region 6', 1.5]] },
      { name: 'PARTNERS', items: [['Partner A', -10.3], ['Partner B', -9.9], ['Partner C', -9.1], ['Partner D', -3.4], ['Partner E', 0.6], ['Partner F', 3.2], ['Partner G', 4.8]] }
    ]},
    pp: { base: 950.0, baseLbl: 'Prior plan', endLbl: 'Plan v2', cmp: 'vs Prior Plan', groups: [
      { name: 'DIRECT',   items: [['Direct 1', -4.1], ['Direct 2', 0.8], ['Direct 3', -0.2], ['Direct 4', 1.0]] },
      { name: 'REGIONS',  items: [['Region 1', -3.6], ['Region 2', -1.4], ['Region 3', 0.5], ['Region 4', -0.3], ['Region 5', 0.2], ['Region 6', 0.6]] },
      { name: 'PARTNERS', items: [['Partner A', -2.8], ['Partner B', -1.9], ['Partner C', -2.2], ['Partner D', 0.4], ['Partner E', 0.3], ['Partner F', 0.9], ['Partner G', 1.4]] }
    ]}
  };
  function fm(v) { return '$' + Math.round(v).toLocaleString('en-US') + 'M'; }
  function sg(v, d) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(d === undefined ? 1 : d); }
  function sgm(v) { return (v >= 0 ? '+$' : '−$') + Math.abs(v).toFixed(1) + 'M'; }

  function renderWalk(key) {
    var W = WALK[key], all = [];
    W.groups.forEach(function (g) { g.items.forEach(function (it) { all.push({ n: it[0], v: it[1], g: g.name }); }); });
    var total = all.reduce(function (a, b) { return a + b.v; }, 0);
    var end = W.base + total, pct = total / W.base * 100;

    document.getElementById('walk-title').textContent = 'YEAR 2 REVENUE WALK ' + W.cmp.toUpperCase() + ': ' + (total < 0 ? '−$' : '+$') + Math.abs(total).toFixed(0) + 'M (' + sg(pct) + '%)';
    var pos = all.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v; });
    var neg = all.filter(function (x) { return x.v < 0; }).sort(function (a, b) { return a.v - b.v; });
    document.getElementById('walk-sub').textContent = 'Led by ' + pos.slice(0, 2).map(function (x) { return x.n + ' ' + sgm(x.v); }).join(', ') +
      '; offset by ' + neg.slice(0, 2).map(function (x) { return x.n + ' ' + sgm(x.v); }).join(', ') + '.';

    document.getElementById('walk-kpis').innerHTML =
      '<div><small>Year 2 ' + W.baseLbl + '</small><b>' + fm(W.base) + '</b></div>' +
      '<div><small>Year 2 ' + W.endLbl + '</small><b>' + fm(end) + '</b></div>' +
      '<div class="' + (total < 0 ? 'neg' : 'pos') + '"><small>Change ' + W.cmp + '</small><b class="' + (total < 0 ? 'r' : 'g') + '">' + (total < 0 ? '−$' : '+$') + Math.abs(total).toFixed(0) + 'M</b><em>' + sg(pct) + '%</em></div>';

    var msgs = [
      W.baseLbl + ' ' + fm(W.base) + ' → Plan v2 ' + fm(end) + ': ' + (total < 0 ? '−$' : '+$') + Math.abs(total).toFixed(0) + 'M (' + sg(pct) + '%).',
      'Growth drivers: ' + pos.slice(0, 3).map(function (x) { return x.n + ' ' + sgm(x.v); }).join(', ') + '.',
      'Drags: ' + neg.slice(0, 3).map(function (x) { return x.n + ' ' + sgm(x.v); }).join(', ') + '.'
    ];
    W.groups.forEach(function (g) {
      var s = g.items.reduce(function (a, b) { return a + b[1]; }, 0);
      msgs.push(g.name.charAt(0) + g.name.slice(1).toLowerCase() + ': ' + sgm(s) + ' ' + W.cmp + '.');
    });
    document.getElementById('walk-msgs').innerHTML = msgs.map(function (m) { return '<li>' + m + '</li>'; }).join('');

    // ---- SVG ----
    var svg = document.getElementById('walk-svg'), NS = 'http://www.w3.org/2000/svg';
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    function el(tag, attrs, text) {
      var e = document.createElementNS(NS, tag);
      for (var a in attrs) e.setAttribute(a, attrs[a]);
      if (text !== undefined) e.textContent = text;
      svg.appendChild(e); return e;
    }
    var run = W.base, lo = Math.min(W.base, end), hi = Math.max(W.base, end);
    all.forEach(function (x) { run += x.v; lo = Math.min(lo, run); hi = Math.max(hi, run); });
    var span = hi - lo, yMin = lo - span * 0.6, yMax = hi + span * 0.15;
    var X0 = 52, X1 = 632, Y0 = 34, Y1 = 196;
    var n = all.length + 2, step = (X1 - X0) / n, bw = step * 0.66;
    function y(v) { return Y1 - (v - yMin) / (yMax - yMin) * (Y1 - Y0); }

    // gridlines + axis
    for (var i = 0; i <= 4; i++) {
      var gv = yMin + (yMax - yMin) * i / 4, gy = y(gv);
      el('line', { x1: X0, x2: X1, y1: gy, y2: gy, stroke: '#ececec' });
      el('text', { x: X0 - 4, y: gy + 3, 'font-size': 7, fill: '#777', 'text-anchor': 'end' }, fm(gv));
    }
    // group bands
    var idx = 1;
    W.groups.forEach(function (g, gi) {
      var gx0 = X0 + idx * step + 2, gx1 = X0 + (idx + g.items.length) * step - 2;
      el('rect', { x: gx0, y: 14, width: gx1 - gx0, height: 11, rx: 2, fill: '#6f6f78' });
      el('text', { x: (gx0 + gx1) / 2, y: 22, 'font-size': 7, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle' }, g.name);
      el('rect', { x: gx0, y: Y0, width: gx1 - gx0, height: Y1 - Y0, fill: gi % 2 ? '#fafafa' : '#f4f4f4', stroke: '#ddd', 'stroke-dasharray': '3 2' });
      idx += g.items.length;
    });
    function label(cx, txt) {
      var tx = el('text', { x: cx, y: Y1 + 8, 'font-size': 7, fill: '#555', 'text-anchor': 'end', transform: 'rotate(-45 ' + cx + ' ' + (Y1 + 8) + ')' }, txt);
      return tx;
    }
    // base bar
    var cx = X0 + step * 0.5;
    el('rect', { x: cx - bw / 2, y: y(W.base), width: bw, height: Y1 - y(W.base), fill: '#a3a3a3' });
    el('text', { x: cx, y: y(W.base) - 3, 'font-size': 7, 'font-weight': 700, 'text-anchor': 'middle', fill: '#111' }, fm(W.base));
    label(cx + 3, W.baseLbl);
    run = W.base;
    all.forEach(function (x, k) {
      var c = X0 + step * (k + 1.5), from = run, to = run + x.v;
      var top = y(Math.max(from, to)), h = Math.max(1.2, Math.abs(y(from) - y(to)));
      el('rect', { x: c - bw / 2, y: top, width: bw, height: h, fill: x.v < 0 ? '#ef5b6b' : '#36c07a' });
      el('line', { x1: c - step + bw / 2, x2: c - bw / 2, y1: y(from), y2: y(from), stroke: '#bbb', 'stroke-width': 0.6 });
      el('text', { x: c, y: x.v < 0 ? top + h + 8 : top - 3, 'font-size': 6.8, 'font-weight': 700, 'text-anchor': 'middle', fill: '#111' }, sg(x.v));
      label(c + 3, x.n);
      run = to;
    });
    var ce = X0 + step * (n - 0.5);
    el('rect', { x: ce - bw / 2, y: y(end), width: bw, height: Y1 - y(end), fill: '#a3a3a3' });
    el('text', { x: ce, y: y(end) - 3, 'font-size': 7, 'font-weight': 700, 'text-anchor': 'middle', fill: '#111' }, fm(end));
    label(ce + 3, W.endLbl);

    document.querySelectorAll('.wtoggle button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-walk') === key); });
  }
  document.querySelectorAll('.wtoggle button').forEach(function (b) {
    b.addEventListener('click', function () { renderWalk(b.getAttribute('data-walk')); });
  });
  renderWalk('ly');

  /* =========================================================
     10. SCROLL: active nav, value-chain lighting, reveal
     ========================================================= */
  var sections = ['journey', 'career', 'skills', 'projects', 'education', 'contact']
    .map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var chainItems = document.querySelectorAll('.chain li[data-stage]');
  var roles = document.querySelectorAll('.role');
  function onScroll() {
    var cur = '';
    sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
    links.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
    // light the stage of any role currently in the middle of the screen
    var mid = window.innerHeight * 0.5, lit = {};
    roles.forEach(function (r) {
      var b = r.getBoundingClientRect();
      if (b.top < mid && b.bottom > mid * 0.4) lit[r.getAttribute('data-stage')] = true;
    });
    chainItems.forEach(function (c) { c.classList.toggle('lit', !!lit[c.getAttribute('data-stage')]); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  document.getElementById('year').textContent = new Date().getFullYear();
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.05 });
    rev.forEach(function (e) { io.observe(e); });
  } else { rev.forEach(function (e) { e.classList.add('in'); }); }

  /* =========================================================
     11. START
     ========================================================= */
  var start = 'en';
  try {
    var saved = localStorage.getItem('gs-lang');
    var nav = (navigator.language || 'en').slice(0, 2);
    start = saved || (T[nav] ? nav : 'en');
  } catch (e) {}
  setLang(start);
  onScroll();
})();
