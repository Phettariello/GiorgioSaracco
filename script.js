(function () {
  'use strict';

  /* =========================================================
     1. SKILLS ⇄ ROLES  (single source of truth – edit here)
     ========================================================= */
  var ROLES = { bp: 'Business Planning', ftbl: 'Football Supply', ops: 'Strategic Ops', collab: 'Premium Collabs', conv: 'Converse', sit: 'SIT Logistics', jomc: 'JOMC Olsa' };
  var ROLE_ORDER = ['bp', 'ftbl', 'ops', 'collab', 'conv', 'sit', 'jomc'];
  var SKILLS = [
    { k: 'bplan',   roles: ['bp'] },
    { k: 'inv',     roles: ['conv', 'ops', 'ftbl'] },
    { k: 'fcst',    roles: ['ops', 'ftbl', 'bp'] },
    { k: 'comm',    roles: ['collab', 'bp'] },
    { k: 'strat',   roles: ['ops'] },
    { k: 'stake',   roles: ['conv', 'collab', 'ops', 'ftbl', 'bp'] },
    { k: 'change',  roles: ['ops', 'ftbl', 'bp'] },
    { k: 'prio',    roles: ['ftbl', 'bp'] },
    { k: 'pm',      roles: ['conv', 'ftbl'] },
    { k: 'ai',      roles: ['ftbl', 'bp'], extra: 'Vocabulist' },
    { k: 'process', roles: ['jomc'] },
    { k: 'log',     roles: ['sit', 'conv'] }
  ];

  /* =========================================================
     2. TRANSLATIONS (English is read from the HTML)
     ========================================================= */
  var T = {
    en: {
      'sk.bplan':'Business Planning','sk.inv':'Inventory Planning &amp; Management','sk.fcst':'Forecasting','sk.comm':'Commercial Acumen','sk.strat':'Strategic Operations',
      'sk.stake':'Stakeholder Management &amp; Influence','sk.change':'Driving Change','sk.prio':'Prioritization &amp; Problem Solving','sk.pm':'Project Management',
      'sk.ai':'AI &amp; AI Programming','sk.process':'Process &amp; Layout Design','sk.log':'Logistics &amp; Inbound','ui.builtat':'Built at:'
    },
    it: {
      'nav.journey':'Percorso','nav.how':'Come lavoro','nav.career':'Carriera','nav.skills':'Competenze','nav.projects':'Costruito con l\u2019AI','nav.contact':'Contatti',
      'hero.eyebrow':'Business Planning · Supply &amp; Inventory · Pianificazione con l\u2019AI',
      'hero.lead':'Dalla fabbrica al business plan: collego ogni passaggio tra prodotto e conto economico, e costruisco strumenti di AI che aiutano i leader a decidere più in fretta.',
      'hero.years':'10 anni in Nike','hero.loc':'Amsterdam, Paesi Bassi','cta.cv':'Scarica il CV','cta.contact':'Contattami',
      'j.title':'End to end, un passo alla volta',
      'j.intro':'Sono un Business Planning leader con 10 anni tra Nike e Converse, passando per logistica, inventario, strategic operations, supply planning e business planning. Porto una prospettiva end-to-end e trasformo input complessi di Sport e Marketplace in piani, decisioni e storie chiare.',
      'st.mfg':'Produzione','st.log':'Logistica','st.inv':'Inventario','st.sup':'Supply','st.ops':'Strategic Ops','st.bp':'Business Planning','st.next':'Prossimo passo','st.nextsub':'Più vicino al consumatore e al mercato',
      'j.learned':'Cosa ho imparato','j.next':'Su cosa mi concentro ora',
      'l.1.t':'Salute dell\u2019inventario e closeout','l.1.p':'Ho gestito $8,9 mld di inventario e il forecast di closeout per i factory store e Finance.',
      'l.2.t':'Tutta la catena','l.2.p':'So come prodotto, supply, inventario e capacità si riflettono sulla redditività.',
      'l.3.t':'Dal reporting alle decisioni','l.3.p':'Guido review che si chiudono con decisioni, responsabili e follow-through.',
      'l.4.t':'Strumenti scalabili','l.4.p':'Ho creato strumenti di pianificazione adottati da oltre 40 planner e 500 utenti.',
      'l.5.t':'Allineamento senza autorità formale','l.5.p':'Porto Sport, Marketplace e i team Global su un unico piano.',
      'n.1.t':'Più vicino al mercato','n.1.p':'Decisioni su consumatore, partner e assortimento.',
      'n.2.t':'In-season trading','n.2.p':'Leggere presto le performance e fare trade-off sugli investimenti.',
      'n.3.t':'Ownership del portafoglio','n.3.p':'Essere responsabile dei risultati, dall\u2019analisi alla decisione fino all\u2019esecuzione.',
      'h.title':'Come lavoro',
      'h.1.t':'Conoscenza del business','h.1.p':'Conoscenza approfondita di Global Football e del business end-to-end, collegando le prospettive di Sport, Marketplace e supply.',
      'h.2.t':'Connettore e collaboratore','h.2.p':'Costruisco fiducia tra le funzioni, riunisco le persone giuste e valorizzo prospettive diverse.',
      'h.3.t':'Problem solver','h.3.p':'Semplifico la complessità, individuo presto i gap e trasformo l\u2019ambiguità in soluzioni chiare e concrete.',
      'h.4.t':'Risultati e ownership','h.4.p':'Mi muovo in fretta, mi prendo la responsabilità e porto avanti priorità complesse tra i team.',
      'h.5.t':'Innovazione e mentalità AI','h.5.p':'Trasformo AI, automazione e nuovi strumenti in modi di lavorare concreti, e aiuto gli altri a sviluppare le stesse capacità.',
      'c.title':'Carriera','c.nikesub':'· Nike e Converse EMEA, Hilversum','c.before':'Prima di Nike',
      'ui.showing':'Ruoli in cui ho sviluppato:','ui.clear':'Rimuovi ✕','ui.show':'Mostra dettagli','ui.hide':'Nascondi dettagli','ui.builtat':'Sviluppata in:','tag.stretch':'Stretch',
      'd.bp':'ago 2026 – oggi','d.ftbl':'ott 2023 – lug 2026','d.ops':'set 2022 – ott 2023','d.collab':'lug 2021 – set 2022','d.conv':'mar 2017 – lug 2021','d.jomc':'giu – ago 2014',
      'r.bp.s':'Responsabile dell\u2019Operating Plan mensile e della pianificazione multi-stagione di EMEA Football.',
      'r.bp.1':'Collaboro con Finance, Sales, Assortment Planning e Inventory per allineare piani di ricavi, margine, inventario e marketplace.',
      'r.bp.2':'Ho progettato e costruito la OP Dashboard: un\u2019unica vista multi-stagione integrata di performance, evoluzione del piano, rischi e opportunità, che sposta le review dal reporting alle decisioni.',
      'r.bp.3':'Ho costruito le linee guida strategiche per le prossime stagioni su canale, prodotto e marketplace.',
      'r.bp.4':'Ho rafforzato l\u2019allineamento tra EMEA e Global, traducendo dati complessi in raccomandazioni chiare per il leadership.',
      'r.ftbl.s':'Ho guidato la strategia di supply per EMEA Football, trasformando domanda, capacità e priorità in raccomandazioni chiare.',
      'r.ftbl.1':'Ho unito gli insight di Consumer Planning, Merchandising, Sales e Operations in raccomandazioni su salute dell\u2019inventario, allocazione della capacità e readiness del prodotto.',
      'r.ftbl.2':'Responsabile della supply di un programma responsive di maglie dei club: ho allineato i team dei club con Global Operations per assicurare la capacità, ridurre il lead time di 4 mesi e abilitare il riassortimento in stagione.',
      'r.ftbl.3':'Ho influenzato la strategia di supply dell\u2019abbigliamento Global Football intorno a Mondiali, Champions League e campionati nazionali, per 8 grandi club.',
      'r.ftbl.4':'Ho sviluppato un Buy Sign-Off Report usato da oltre 40 planner per ridurre gli acquisti in eccesso e velocizzare le decisioni; ho fatto coaching e mentoring ai supply planner.',
      'r.ops.s':'Ho guidato la strategia di inventario EMEA, il forecast di closeout e il ritmo settimanale di business.',
      'r.ops.1':'Ho guidato la strategia di inventario EMEA su $8,9 mld di inventario, raggiungendo un target di 17,5 settimane di copertura e contribuendo a ridurre l\u2019overstock del 15% dopo il COVID. Riconoscimento: Maxime Award.',
      'r.ops.2':'Responsabile del forecast di closeout dell\u2019inventario e della sua comunicazione ai factory store e a Finance.',
      'r.ops.3':'Ho condotto Business Review settimanali per un team di 50 persone, collegando i risultati alla strategia e guidando le azioni correttive.',
      'r.ops.4':'Ho guidato Development Days su strategia, comunicazione e feedback; il team ha ottenuto il 97% sull\u2019Empowerment nella survey di engagement.',
      'r.collab.s':'Supply planning end-to-end per collaborazioni premium e lanci di alto profilo: portafoglio da oltre $800M e più di 200 SKU.',
      'r.collab.1':'Ho pianificato lanci importanti come Off-White e Travis Scott, garantendo copertura completa del mercato e un sell-through più rapido nella prima settimana.',
      'r.collab.2':'Ho lavorato con Consumer Planning, Global Operations e Marketing per ottimizzare l\u2019esecuzione dei lanci e il flusso di inventario tra i canali.',
      'r.collab.3':'Ho costruito un template Excel collegato ai dati SAP, migliorando l\u2019accuratezza degli acquisti e riducendo il lavoro manuale; ho ottimizzato la capacità produttiva limitando il rischio di inventario.',
      'r.conv.s':'Da stagista a interim manager: prima la logistica inbound, poi la gestione dell\u2019inventario.',
      'r.conv.1':'Interim manager nel 2019 (oltre 8 mesi): ho guidato un team di 5 persone su ~20M di unità e ~$800M di ricavi annui.',
      'r.conv.2':'Ho guidato il programma Read &amp; React per Chuck Taylor, abilitando una supply a lead time ridotto e catturando domanda aggiuntiva.',
      'r.conv.3':'Ho creato un coverage report adottato da oltre 500 persone in EMEA; ho guidato un\u2019iniziativa globale sugli acquisti per ottimizzare la capacità e ridurre i sovrapprezzi.',
      'r.conv.4':'In precedenza: Supply Chain Inbound Specialist (2017–18), responsabile del flusso inbound EMEA via nave e via aerea e delle business review con i 3PL; ho iniziato come Inventory Management Intern (2017).',
      'r.sit.s':'Ho analizzato le performance logistiche e di qualità del servizio per supportare le decisioni operative: il mio primo legame tra dati e decisioni.',
      'r.jomc.s':'Ho progettato il layout di un nuovo reparto produttivo, poi approvato da BMW come benchmark di best practice; ho misurato il takt time e ridotto i tempi morti.',
      's.title':'Competenze','s.intro':'Seleziona una competenza per vedere dove l\u2019ho sviluppata: i ruoli si evidenziano in Carriera.','s.tools':'Strumenti e lingue','s.ai':'Copilot e strumenti AI',
      'lg.it':'Italiano – madrelingua','lg.en':'Inglese – fluente','lg.es':'Spagnolo – fluente','lg.nl':'Olandese – base',
      'sk.bplan':'Business Planning','sk.inv':'Pianificazione e gestione dell\u2019inventario','sk.fcst':'Forecasting','sk.comm':'Visione commerciale','sk.strat':'Strategic Operations',
      'sk.stake':'Gestione degli stakeholder e influenza','sk.change':'Guidare il cambiamento','sk.prio':'Prioritizzazione e problem solving','sk.pm':'Project management',
      'sk.ai':'AI e programmazione con l\u2019AI','sk.process':'Progettazione di processi e layout','sk.log':'Logistica e inbound',
      'p.title':'Costruito con l\u2019AI','p.op.eye':'Automazione della pianificazione',
      'p.op.p':'Le review mensili del piano si basavano su export manuali e slide. Ho costruito una vista interattiva e multi-stagione per il leadership, così le review partono dalle decisioni, non dal reporting.',
      'p.op.t1':'Vista multi-stagione','p.op.t2':'Growth walk','p.op.t3':'Evoluzione del piano','p.op.t4':'Messaggi chiave pronti per le slide',
      'p.disc':'Ricostruzione illustrativa: nomi, stagioni e numeri inventati. Nessun dato aziendale.',
      'p.v.eye':'Costruita end to end · progetto personale',
      'p.v.p':'L\u2019app che mi serviva per imparare l\u2019olandese: 5.000 parole validate, difficoltà adattiva, verbi irregolari, progressi, medaglie e classifica, con un modo per segnalare errori di traduzione.',
      'p.v.t1':'Apprendimento con il gioco','p.v.t2':'Difficoltà adattiva','p.v.t3':'Verbi irregolari','p.v.t4':'Progressi e medaglie','p.v.cta':'Prova Vocabulist →',
      'g.0':'Panoramica','g.1':'Traduci la parola','g.2':'Feedback immediato','g.3':'Padroneggia le parole','g.4':'Sfida la classifica',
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
      'nav.journey':'Trayectoria','nav.how':'Cómo trabajo','nav.career':'Carrera','nav.skills':'Competencias','nav.projects':'Hecho con IA','nav.contact':'Contacto',
      'hero.eyebrow':'Business Planning · Supply &amp; Inventory · Planificación con IA',
      'hero.lead':'De la fábrica al business plan: conecto cada paso entre el producto y la cuenta de resultados, y construyo herramientas de IA que ayudan a los líderes a decidir más rápido.',
      'hero.years':'10 años en Nike','hero.loc':'Ámsterdam, Países Bajos','cta.cv':'Descargar CV','cta.contact':'Contactar',
      'j.title':'End to end, paso a paso',
      'j.intro':'Soy un Business Planning leader con 10 años entre Nike y Converse, pasando por logística, inventario, strategic operations, supply planning y business planning. Aporto una visión end-to-end y convierto inputs complejos de Sport y Marketplace en planes, decisiones e historias claras.',
      'st.mfg':'Producción','st.log':'Logística','st.inv':'Inventario','st.sup':'Supply','st.ops':'Strategic Ops','st.bp':'Business Planning','st.next':'Siguiente paso','st.nextsub':'Más cerca del consumidor y del mercado',
      'j.learned':'Lo que he aprendido','j.next':'Dónde me enfoco ahora',
      'l.1.t':'Salud del inventario y closeout','l.1.p':'Gestioné 8.900 M$ de inventario y el forecast de closeout para las factory stores y Finance.',
      'l.2.t':'Toda la cadena','l.2.p':'Sé cómo producto, supply, inventario y capacidad impactan en la rentabilidad.',
      'l.3.t':'Del reporting a las decisiones','l.3.p':'Dirijo revisiones que terminan en decisiones, responsables y seguimiento.',
      'l.4.t':'Herramientas escalables','l.4.p':'Creé herramientas de planificación usadas por más de 40 planners y 500 usuarios.',
      'l.5.t':'Alineación sin autoridad formal','l.5.p':'Llevo a Sport, Marketplace y los equipos globales a un único plan.',
      'n.1.t':'Más cerca del mercado','n.1.p':'Decisiones de consumidor, partners y surtido.',
      'n.2.t':'In-season trading','n.2.p':'Leer el rendimiento pronto y decidir trade-offs de inversión.',
      'n.3.t':'Ownership del portafolio','n.3.p':'Responsabilizarme de los resultados, del análisis a la decisión y su ejecución.',
      'h.title':'Cómo trabajo',
      'h.1.t':'Conocimiento del negocio','h.1.p':'Conocimiento profundo de Global Football y del negocio end-to-end, conectando las perspectivas de Sport, Marketplace y supply.',
      'h.2.t':'Conector y colaborador','h.2.p':'Genero confianza entre funciones, reúno a las personas adecuadas y valoro las distintas perspectivas.',
      'h.3.t':'Resolución de problemas','h.3.p':'Simplifico la complejidad, detecto pronto los gaps y convierto la ambigüedad en soluciones claras y accionables.',
      'h.4.t':'Resultados y ownership','h.4.p':'Me muevo rápido, asumo la responsabilidad e impulso prioridades complejas entre equipos.',
      'h.5.t':'Innovación y mentalidad IA','h.5.p':'Convierto la IA, la automatización y las nuevas herramientas en formas de trabajar prácticas, y ayudo a otros a desarrollar esa capacidad.',
      'c.title':'Carrera','c.nikesub':'· Nike y Converse EMEA, Hilversum','c.before':'Antes de Nike',
      'ui.showing':'Roles donde desarrollé:','ui.clear':'Quitar ✕','ui.show':'Ver detalles','ui.hide':'Ocultar detalles','ui.builtat':'Desarrollada en:','tag.stretch':'Stretch',
      'd.bp':'ago 2026 – actualidad','d.ftbl':'oct 2023 – jul 2026','d.ops':'sep 2022 – oct 2023','d.collab':'jul 2021 – sep 2022','d.conv':'mar 2017 – jul 2021','d.jomc':'jun – ago 2014',
      'r.bp.s':'Responsable del Operating Plan mensual y de la planificación multitemporada de EMEA Football.',
      'r.bp.1':'Colaboro con Finance, Sales, Assortment Planning e Inventory para alinear los planes de ingresos, margen, inventario y mercado.',
      'r.bp.2':'Diseñé y construí el OP Dashboard: una única vista multitemporada integrada de rendimiento, evolución del plan, riesgos y oportunidades, que lleva las revisiones del reporting a las decisiones.',
      'r.bp.3':'Construí la guía estratégica de las próximas temporadas por canal, producto y mercado.',
      'r.bp.4':'Reforcé la alineación entre EMEA y Global, convirtiendo datos complejos en recomendaciones claras para la dirección.',
      'r.ftbl.s':'Lideré la estrategia de supply de EMEA Football, convirtiendo demanda, capacidad y prioridades en recomendaciones claras.',
      'r.ftbl.1':'Uní los insights de Consumer Planning, Merchandising, Sales y Operations en recomendaciones sobre salud del inventario, asignación de capacidad y readiness del producto.',
      'r.ftbl.2':'Responsable del supply de un programa responsive de camisetas de clubes: alineé a los equipos de los clubes con Global Operations para asegurar capacidad, reducir el lead time en 4 meses y permitir la reposición en temporada.',
      'r.ftbl.3':'Influí en la estrategia de supply de ropa de Global Football en torno al Mundial, la Champions League y las ligas nacionales, para 8 grandes clubes.',
      'r.ftbl.4':'Desarrollé un Buy Sign-Off Report usado por más de 40 planners para reducir las compras en exceso y acelerar las decisiones; formé y mentoricé a supply planners.',
      'r.ops.s':'Lideré la estrategia de inventario de EMEA, el forecast de closeout y el ritmo semanal de negocio.',
      'r.ops.1':'Lideré la estrategia de inventario de EMEA sobre 8.900 M$ de inventario, alcanzando un objetivo de 17,5 semanas de cobertura y contribuyendo a reducir el sobrestock un 15% tras el COVID. Reconocido con el Maxime Award.',
      'r.ops.2':'Responsable del forecast de closeout del inventario y de su comunicación a las factory stores y a Finance.',
      'r.ops.3':'Dirigí las Business Reviews semanales de un equipo de 50 personas, conectando resultados con la estrategia e impulsando acciones correctivas.',
      'r.ops.4':'Lideré Development Days sobre estrategia, comunicación y feedback; el equipo obtuvo un 97% en Empowerment en la encuesta de engagement.',
      'r.collab.s':'Supply planning end-to-end para colaboraciones premium y lanzamientos de alto perfil: cartera de más de 800 M$ y más de 200 SKU.',
      'r.collab.1':'Planifiqué grandes lanzamientos como Off-White y Travis Scott, asegurando cobertura total del mercado y un sell-through más rápido en la primera semana.',
      'r.collab.2':'Trabajé con Consumer Planning, Global Operations y Marketing para optimizar la ejecución de los lanzamientos y el flujo de inventario entre canales.',
      'r.collab.3':'Construí una plantilla de Excel conectada a datos de SAP, mejorando la precisión de compra y reduciendo el trabajo manual; optimicé la capacidad de fábrica limitando el riesgo de inventario.',
      'r.conv.s':'De becario a manager interino: primero logística inbound, después gestión de inventario.',
      'r.conv.1':'Manager interino en 2019 (más de 8 meses): lideré un equipo de 5 personas con ~20M de unidades y ~800 M$ de ingresos anuales.',
      'r.conv.2':'Impulsé el programa Read &amp; React para Chuck Taylor, habilitando un supply con lead time corto y captando demanda adicional.',
      'r.conv.3':'Creé un informe de cobertura adoptado por más de 500 personas en EMEA; lideré una iniciativa global de compras para optimizar la capacidad y reducir recargos.',
      'r.conv.4':'Antes: Supply Chain Inbound Specialist (2017–18), responsable del flujo inbound de EMEA por mar y aire y de las business reviews con los 3PL; empecé como Inventory Management Intern (2017).',
      'r.sit.s':'Analicé el rendimiento logístico y la calidad del servicio para apoyar decisiones operativas: mi primer vínculo entre datos y decisiones.',
      'r.jomc.s':'Diseñé la distribución de un nuevo departamento de producción, aprobada después por BMW como referencia de buenas prácticas; medí el takt time y reduje los tiempos muertos.',
      's.title':'Competencias','s.intro':'Selecciona una competencia para ver dónde la desarrollé: los roles se resaltan en Carrera.','s.tools':'Herramientas e idiomas','s.ai':'Copilot y herramientas de IA',
      'lg.it':'Italiano – nativo','lg.en':'Inglés – fluido','lg.es':'Español – fluido','lg.nl':'Neerlandés – básico',
      'sk.bplan':'Business Planning','sk.inv':'Planificación y gestión de inventario','sk.fcst':'Forecasting','sk.comm':'Visión comercial','sk.strat':'Strategic Operations',
      'sk.stake':'Gestión de stakeholders e influencia','sk.change':'Impulsar el cambio','sk.prio':'Priorización y resolución de problemas','sk.pm':'Gestión de proyectos',
      'sk.ai':'IA y programación con IA','sk.process':'Diseño de procesos y layout','sk.log':'Logística e inbound',
      'p.title':'Hecho con IA','p.op.eye':'Automatización de la planificación',
      'p.op.p':'Las revisiones mensuales del plan dependían de exportaciones manuales y slides. Construí una vista interactiva y multitemporada para la dirección, para que las revisiones empiecen por las decisiones, no por el reporting.',
      'p.op.t1':'Vista multitemporada','p.op.t2':'Growth walk','p.op.t3':'Evolución del plan','p.op.t4':'Mensajes clave listos para slides',
      'p.disc':'Recreación ilustrativa: nombres, temporadas y cifras inventados. Sin datos de la empresa.',
      'p.v.eye':'Hecha de principio a fin · proyecto personal',
      'p.v.p':'La app que necesitaba para aprender neerlandés: 5.000 palabras validadas, dificultad adaptativa, verbos irregulares, progreso, medallas y ranking, con una forma de reportar errores de traducción.',
      'p.v.t1':'Aprender jugando','p.v.t2':'Dificultad adaptativa','p.v.t3':'Verbos irregulares','p.v.t4':'Progreso y medallas','p.v.cta':'Probar Vocabulist →',
      'g.0':'Vista general','g.1':'Traduce la palabra','g.2':'Feedback inmediato','g.3':'Domina las palabras','g.4':'Compite en el ranking',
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
  i18nNodes.forEach(function (el) { var k = el.getAttribute('data-i18n'); if (T.en[k] === undefined) T.en[k] = el.innerHTML; });

  /* =========================================================
     3. SKILL UI
     ========================================================= */
  var activeSkill = null;
  var grid = document.getElementById('skill-grid');
  function renderSkills() {
    grid.innerHTML = '';
    SKILLS.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'skill-card' + (activeSkill === s.k ? ' on' : '');
      b.setAttribute('data-skill', s.k);
      b.setAttribute('aria-pressed', activeSkill === s.k ? 'true' : 'false');
      var names = ROLE_ORDER.filter(function (r) { return s.roles.indexOf(r) > -1; }).map(function (r) { return ROLES[r]; });
      if (s.extra) names.push(s.extra);
      b.innerHTML = '<b>' + t('sk.' + s.k) + '</b><small>' + t('ui.builtat') + ' ' + names.join(' · ') + '</small>';
      grid.appendChild(b);
    });
    document.querySelectorAll('.role-skills').forEach(function (box) {
      var r = box.getAttribute('data-for');
      box.innerHTML = '';
      SKILLS.forEach(function (s) {
        if (s.roles.indexOf(r) === -1) return;
        var c = document.createElement('button');
        c.type = 'button';
        c.className = 'skill-chip' + (activeSkill === s.k ? ' on' : '');
        c.setAttribute('data-skill', s.k);
        c.innerHTML = t('sk.' + s.k);
        box.appendChild(c);
      });
    });
  }
  function applyFilter() {
    var bar = document.getElementById('filter-bar');
    var skill = SKILLS.filter(function (s) { return s.k === activeSkill; })[0];
    document.querySelectorAll('.role').forEach(function (li) {
      var hit = skill && skill.roles.indexOf(li.getAttribute('data-role')) > -1;
      li.classList.toggle('hit', !!hit);
      li.classList.toggle('dim', !!skill && !hit);
    });
    bar.hidden = !skill;
    if (skill) document.getElementById('filter-name').innerHTML = t('sk.' + skill.k);
    renderSkills();
  }
  function setSkill(k, scroll) {
    activeSkill = (activeSkill === k) ? null : k;
    applyFilter();
    if (scroll && activeSkill) document.getElementById('career').scrollIntoView({ behavior: 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var card = e.target.closest('.skill-card'); if (card) { setSkill(card.getAttribute('data-skill'), true); return; }
    var chip = e.target.closest('.skill-chip'); if (chip) { setSkill(chip.getAttribute('data-skill'), false); }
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
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyFilter();
    try { localStorage.setItem('gs-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* =========================================================
     5. THEME + MENU
     ========================================================= */
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('gs-theme', next); } catch (e) {}
  });
  var burger = document.getElementById('hamburger'), links = document.getElementById('nav-links');
  burger.addEventListener('click', function () { var o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  /* =========================================================
     6. DETAILS (current role open by default)
     ========================================================= */
  document.querySelectorAll('.more').forEach(function (btn, i) {
    var det = btn.nextElementSibling;
    function set(o) { det.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    set(i === 0);
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  });

  /* =========================================================
     7. VOCABULIST GALLERY
     ========================================================= */
  var track = document.getElementById('gtrack');
  var gPrev = document.querySelector('.gnav.prev'), gNext = document.querySelector('.gnav.next');
  function gUpdate() {
    gPrev.disabled = track.scrollLeft < 5;
    gNext.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
  }
  function gStep(dir) { track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' }); }
  gPrev.addEventListener('click', function () { gStep(-1); });
  gNext.addEventListener('click', function () { gStep(1); });
  track.addEventListener('scroll', gUpdate, { passive: true });
  track.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') gStep(1); if (e.key === 'ArrowLeft') gStep(-1); });
  window.addEventListener('load', gUpdate); window.addEventListener('resize', gUpdate);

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
  function sg(v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1); }
  function sgm(v) { return (v >= 0 ? '+$' : '−$') + Math.abs(v).toFixed(1) + 'M'; }
  function tot(v) { return (v < 0 ? '−$' : '+$') + Math.abs(v).toFixed(0) + 'M'; }

  function renderWalk(key) {
    var W = WALK[key], all = [];
    W.groups.forEach(function (g) { g.items.forEach(function (it) { all.push({ n: it[0], v: it[1] }); }); });
    var total = all.reduce(function (a, b) { return a + b.v; }, 0), end = W.base + total, pct = total / W.base * 100;
    var pos = all.filter(function (x) { return x.v > 0; }).sort(function (a, b) { return b.v - a.v; });
    var neg = all.filter(function (x) { return x.v < 0; }).sort(function (a, b) { return a.v - b.v; });
    function list(arr, n) { return arr.slice(0, n).map(function (x) { return x.n + ' ' + sgm(x.v); }).join(', '); }

    document.getElementById('walk-title').textContent = 'YEAR 2 REVENUE WALK ' + W.cmp.toUpperCase() + ': ' + tot(total) + ' (' + sg(pct) + '%)';
    document.getElementById('walk-sub').textContent = 'Led by ' + list(pos, 2) + '; offset by ' + list(neg, 2) + '.';
    document.getElementById('walk-kpis').innerHTML =
      '<div><small>Year 2 ' + W.baseLbl + '</small><b>' + fm(W.base) + '</b></div>' +
      '<div><small>Year 2 ' + W.endLbl + '</small><b>' + fm(end) + '</b></div>' +
      '<div class="' + (total < 0 ? 'neg' : 'pos') + '"><small>Change ' + W.cmp + '</small><b class="' + (total < 0 ? 'r' : 'g') + '">' + tot(total) + '</b><em>' + sg(pct) + '%</em></div>';
    var msgs = [W.baseLbl + ' ' + fm(W.base) + ' → Plan v2 ' + fm(end) + ': ' + tot(total) + ' (' + sg(pct) + '%).',
      'Growth drivers: ' + list(pos, 3) + '.', 'Drags: ' + list(neg, 3) + '.'];
    W.groups.forEach(function (g) {
      var s = g.items.reduce(function (a, b) { return a + b[1]; }, 0);
      msgs.push(g.name.charAt(0) + g.name.slice(1).toLowerCase() + ': ' + sgm(s) + ' ' + W.cmp + '.');
    });
    document.getElementById('walk-msgs').innerHTML = msgs.map(function (m) { return '<li>' + m + '</li>'; }).join('');

    var svg = document.getElementById('walk-svg'), NS = 'http://www.w3.org/2000/svg';
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    function el(tag, attrs, text) { var e = document.createElementNS(NS, tag); for (var a in attrs) e.setAttribute(a, attrs[a]); if (text !== undefined) e.textContent = text; svg.appendChild(e); return e; }
    var run = W.base, lo = Math.min(W.base, end), hi = Math.max(W.base, end);
    all.forEach(function (x) { run += x.v; lo = Math.min(lo, run); hi = Math.max(hi, run); });
    var span = hi - lo, yMin = lo - span * 0.6, yMax = hi + span * 0.15;
    var X0 = 52, X1 = 632, Y0 = 34, Y1 = 196, n = all.length + 2, step = (X1 - X0) / n, bw = step * 0.66;
    function y(v) { return Y1 - (v - yMin) / (yMax - yMin) * (Y1 - Y0); }
    for (var i = 0; i <= 4; i++) { var gv = yMin + (yMax - yMin) * i / 4, gy = y(gv);
      el('line', { x1: X0, x2: X1, y1: gy, y2: gy, stroke: '#ececec' });
      el('text', { x: X0 - 4, y: gy + 3, 'font-size': 7, fill: '#777', 'text-anchor': 'end' }, fm(gv)); }
    var idx = 1;
    W.groups.forEach(function (g, gi) {
      var gx0 = X0 + idx * step + 2, gx1 = X0 + (idx + g.items.length) * step - 2;
      el('rect', { x: gx0, y: 14, width: gx1 - gx0, height: 11, rx: 2, fill: '#6f6f78' });
      el('text', { x: (gx0 + gx1) / 2, y: 22, 'font-size': 7, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle' }, g.name);
      el('rect', { x: gx0, y: Y0, width: gx1 - gx0, height: Y1 - Y0, fill: gi % 2 ? '#fafafa' : '#f4f4f4', stroke: '#ddd', 'stroke-dasharray': '3 2' });
      idx += g.items.length;
    });
    function label(cx, txt) { el('text', { x: cx, y: Y1 + 8, 'font-size': 7, fill: '#555', 'text-anchor': 'end', transform: 'rotate(-45 ' + cx + ' ' + (Y1 + 8) + ')' }, txt); }
    var cx = X0 + step * 0.5;
    el('rect', { x: cx - bw / 2, y: y(W.base), width: bw, height: Y1 - y(W.base), fill: '#a3a3a3' });
    el('text', { x: cx, y: y(W.base) - 3, 'font-size': 7, 'font-weight': 700, 'text-anchor': 'middle', fill: '#111' }, fm(W.base));
    label(cx + 3, W.baseLbl);
    run = W.base;
    all.forEach(function (x, k) {
      var c = X0 + step * (k + 1.5), from = run, to = run + x.v, top = y(Math.max(from, to)), h = Math.max(1.2, Math.abs(y(from) - y(to)));
      el('line', { x1: c - step + bw / 2, x2: c - bw / 2, y1: y(from), y2: y(from), stroke: '#bbb', 'stroke-width': 0.6 });
      el('rect', { x: c - bw / 2, y: top, width: bw, height: h, fill: x.v < 0 ? '#ef5b6b' : '#36c07a' });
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
  document.querySelectorAll('.wtoggle button').forEach(function (b) { b.addEventListener('click', function () { renderWalk(b.getAttribute('data-walk')); }); });
  renderWalk('ly');

  /* =========================================================
     10. SCROLL: active nav, value-chain lighting, reveal
     ========================================================= */
  var sections = ['journey', 'how', 'career', 'skills', 'projects', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var chainItems = document.querySelectorAll('.chain li[data-stage]'), roles = document.querySelectorAll('.role');
  function onScroll() {
    var cur = '';
    sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
    links.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
    var mid = window.innerHeight * 0.5, lit = {};
    roles.forEach(function (r) {
      var b = r.getBoundingClientRect();
      if (b.top < mid && b.bottom > mid * 0.4) r.getAttribute('data-stage').split(' ').forEach(function (s) { lit[s] = true; });
    });
    chainItems.forEach(function (c) { c.classList.toggle('lit', !!lit[c.getAttribute('data-stage')]); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  document.getElementById('year').textContent = new Date().getFullYear();
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.05 });
    rev.forEach(function (e) { io.observe(e); });
  } else { rev.forEach(function (e) { e.classList.add('in'); }); }

  /* =========================================================
     11. START
     ========================================================= */
  var start = 'en';
  try { var saved = localStorage.getItem('gs-lang'), nav = (navigator.language || 'en').slice(0, 2); start = saved || (T[nav] ? nav : 'en'); } catch (e) {}
  setLang(start);
  onScroll(); gUpdate();
})();
