(function () {
  'use strict';

  /* =========================================================
     1. DATA – edit here
     ========================================================= */
  // Skills ⇄ roles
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

  // Value chain: key wins per stage (en / it / es)
  var STAGE_ORDER = ['mfg', 'log', 'inv', 'sup', 'ops', 'bp', 'next'];
  var STAGES = {
    mfg: { role: 'r-jomc', meta: 'JOMC Olsa · 2014',
      en: ['Designed a new production department layout, approved by BMW as a best-practice benchmark', 'Measured takt time and cut idle time on the line', 'Learned how product is actually made – the first link in the chain'],
      it: ['Ho progettato il layout di un nuovo reparto produttivo, approvato da BMW come benchmark di best practice', 'Ho misurato il takt time e ridotto i tempi morti sulla linea', 'Ho imparato come si produce davvero un prodotto: il primo anello della catena'],
      es: ['Diseñé la distribución de un nuevo departamento de producción, aprobada por BMW como referencia de buenas prácticas', 'Medí el takt time y reduje los tiempos muertos en la línea', 'Aprendí cómo se fabrica realmente un producto: el primer eslabón de la cadena'] },
    log: { role: 'r-conv', meta: 'SIT Logistics · Converse EMEA · 2015–2018',
      en: ['Analysed logistics and service-quality performance to support operational decisions', 'Owned Converse EMEA inbound flow by sea and air', 'Led business reviews with 3PL partners'],
      it: ['Ho analizzato le performance logistiche e di qualità del servizio per supportare le decisioni operative', 'Responsabile del flusso inbound Converse EMEA via nave e via aerea', 'Ho guidato le business review con i partner 3PL'],
      es: ['Analicé el rendimiento logístico y la calidad del servicio para apoyar decisiones operativas', 'Responsable del flujo inbound de Converse EMEA por mar y aire', 'Lideré las business reviews con los partners 3PL'] },
    inv: { role: 'r-conv', meta: 'Converse EMEA · 2018–2021',
      en: ['Interim manager of a 5-person team: ~20M units, ~$800M revenue', 'Read &amp; React for Chuck Taylor: short lead-time supply that captured extra demand', 'Coverage report adopted by 500+ people across EMEA'],
      it: ['Interim manager di un team di 5 persone: ~20M di unità, ~$800M di ricavi', 'Read &amp; React per Chuck Taylor: supply a lead time ridotto che ha catturato domanda aggiuntiva', 'Coverage report adottato da oltre 500 persone in EMEA'],
      es: ['Manager interino de un equipo de 5 personas: ~20M de unidades, ~800 M$ de ingresos', 'Read &amp; React para Chuck Taylor: supply con lead time corto que captó demanda adicional', 'Informe de cobertura adoptado por más de 500 personas en EMEA'] },
    sup: { role: 'r-ftbl', meta: 'Nike EMEA · Premium Collabs &amp; Football · 2021–2026',
      en: ['Off-White and Travis Scott launches: full market coverage and faster first-week sell-through', 'Responsive club-jersey program: delivery lead time cut by 4 months', 'In-season jersey response for PSG after their Champions League win', 'Licensed supply for PSG and FFF; better delivery timing for Inter and NFF'],
      it: ['Lanci Off-White e Travis Scott: copertura completa del mercato e sell-through più rapido nella prima settimana', 'Programma responsive di maglie dei club: lead time di consegna ridotto di 4 mesi', 'Risposta in stagione sulle maglie del PSG dopo la vittoria in Champions League', 'Supply licensed per PSG e FFF; tempi di consegna migliori per Inter e NFF'],
      es: ['Lanzamientos de Off-White y Travis Scott: cobertura total del mercado y sell-through más rápido en la primera semana', 'Programa responsive de camisetas de clubes: lead time de entrega reducido en 4 meses', 'Respuesta en temporada con las camisetas del PSG tras ganar la Champions League', 'Supply licensed para PSG y FFF; mejores plazos de entrega para Inter y NFF'] },
    ops: { role: 'r-ops', meta: 'Nike EMEA · 2022–2023',
      en: ['Owned the closeout forecast for factory stores and Finance', 'EMEA inventory strategy across $8.9B: 17.5 weeks-of-supply target, overstock down 15%', 'Maxime Award; team scored 97% on Empowerment'],
      it: ['Responsabile del forecast di closeout per i factory store e Finance', 'Strategia di inventario EMEA su $8,9 mld: target di 17,5 settimane di copertura, overstock −15%', 'Maxime Award; il team ha ottenuto il 97% sull\u2019Empowerment'],
      es: ['Responsable del forecast de closeout para las factory stores y Finance', 'Estrategia de inventario de EMEA sobre 8.900 M$: objetivo de 17,5 semanas de cobertura, sobrestock −15%', 'Maxime Award; el equipo obtuvo un 97% en Empowerment'] },
    bp: { role: 'r-bp', meta: 'Nike EMEA · 2026–now',
      en: ['Built the OP Dashboard: one multi-season view that moved reviews from reporting to decisions', 'Strategic guidance for upcoming seasons across channel, product and marketplace', 'EMEA and Global aligned on one plan'],
      it: ['Ho costruito la OP Dashboard: un\u2019unica vista multi-stagione che ha spostato le review dal reporting alle decisioni', 'Linee guida strategiche per le prossime stagioni su canale, prodotto e marketplace', 'EMEA e Global allineati su un unico piano'],
      es: ['Construí el OP Dashboard: una única vista multitemporada que llevó las revisiones del reporting a las decisiones', 'Guía estratégica para las próximas temporadas por canal, producto y mercado', 'EMEA y Global alineados en un único plan'] },
    next: { role: null, meta: '',
      en: ['<b>Closer to the marketplace:</b> consumer, partner and assortment decisions', '<b>In-season trading:</b> reading performance early and making investment trade-offs', '<b>Portfolio ownership:</b> owning outcomes, from fact base to decision and follow-through'],
      it: ['<b>Più vicino al mercato:</b> decisioni su consumatore, partner e assortimento', '<b>In-season trading:</b> leggere presto le performance e fare trade-off sugli investimenti', '<b>Ownership del portafoglio:</b> responsabilità dei risultati, dall\u2019analisi alla decisione fino all\u2019esecuzione'],
      es: ['<b>Más cerca del mercado:</b> decisiones de consumidor, partners y surtido', '<b>In-season trading:</b> leer el rendimiento pronto y decidir trade-offs de inversión', '<b>Ownership del portafolio:</b> responsabilizarme de los resultados, del análisis a la decisión y su ejecución'] }
  };

  /* =========================================================
     2. TRANSLATIONS (English is read from the HTML)
     ========================================================= */
  var T = {
    en: {
      'sk.bplan':'Business Planning','sk.inv':'Inventory Planning &amp; Management','sk.fcst':'Forecasting','sk.comm':'Commercial Acumen','sk.strat':'Strategic Operations',
      'sk.stake':'Stakeholder Management &amp; Influence','sk.change':'Driving Change','sk.prio':'Prioritization &amp; Problem Solving','sk.pm':'Project Management',
      'sk.ai':'AI &amp; AI Programming','sk.process':'Process &amp; Layout Design','sk.log':'Logistics &amp; Inbound','ui.builtat':'Built at:',
      'ui.seerole':'See the role →','ui.talk':'Let\u2019s talk →','sp.nextmeta':'Where I\u2019m focusing next'
    },
    it: {
      'nav.journey':'Percorso','nav.how':'Come lavoro','nav.career':'Carriera','nav.skills':'Competenze','nav.projects':'Costruito con l\u2019AI','nav.contact':'Contatti',
      'hero.eyebrow':'Business Planning · Supply &amp; Inventory · Pianificazione con l\u2019AI',
      'hero.lead':'Dalla fabbrica al business plan: collego ogni passaggio tra prodotto e conto economico, e costruisco strumenti di AI che aiutano i leader a decidere più in fretta.',
      'hero.years':'10 anni in Nike','hero.loc':'Amsterdam, Paesi Bassi','cta.cv':'Scarica il CV','cta.contact':'Contattami',
      'j.title':'End to end, un passo alla volta',
      'j.intro':'Sono un Business Planning leader con 10 anni tra Nike e Converse, passando per logistica, inventario, strategic operations, supply planning e business planning. Porto una prospettiva end-to-end e trasformo input complessi di Sport e Marketplace in piani, decisioni e storie chiare.',
      'j.hint':'Clicca su una tappa per vedere i risultati principali.',
      'st.mfg':'Produzione','st.log':'Logistica','st.inv':'Inventario','st.sup':'Supply','st.ops':'Strategic Ops','st.bp':'Business Planning','st.next':'Prossimo passo','st.nextsub':'Più vicino al consumatore e al mercato',
      'ui.seerole':'Vedi il ruolo →','ui.talk':'Parliamone →','sp.nextmeta':'Su cosa mi concentro ora',
      'j.learned':'Cosa ho imparato',
      'l.1.t':'Salute dell\u2019inventario e closeout','l.1.p':'Gestire l\u2019inventario e il piano di closeout insieme ai factory store e a Finance.',
      'l.2.t':'Tutta la catena','l.2.p':'Come prodotto, supply, inventario e capacità si riflettono sulla redditività.',
      'l.3.t':'Dal reporting alle decisioni','l.3.p':'Review che si chiudono con decisioni, responsabili e follow-through.',
      'l.4.t':'Strumenti che scalano','l.4.p':'Costruire strumenti di pianificazione che i team adottano davvero.',
      'l.5.t':'Allineamento senza autorità formale','l.5.p':'Sport, Marketplace e team Global su un unico piano.',
      'h.title':'Come lavoro',
      'h.1.t':'Innovazione e mentalità AI','h.1.p':'Trasformo AI, automazione e nuovi strumenti in modi di lavorare concreti – meno lavoro manuale, insight più rapidi – e aiuto gli altri a sviluppare le stesse capacità.',
      'h.2.t':'Conosco il business','h.2.p':'Conoscenza approfondita di Global Football end to end – Sport, Marketplace, supply e partner licensed – e la rete giusta per attivare la soluzione.',
      'h.3.t':'Problem solver','h.3.p':'Capisco il problema prima di passare alle soluzioni, individuo presto i gap e trasformo l\u2019ambiguità in azioni chiare.',
      'h.4.t':'Risultati e ownership','h.4.p':'Mi muovo in fretta, mi prendo la responsabilità e porto a risultato priorità complesse tra EMEA e Global.',
      'h.5.t':'Connettore e collaboratore','h.5.p':'Favorisco il lavoro di squadra, valorizzo punti di vista diversi e riunisco i partner giusti per far avanzare il lavoro.',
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
      'r.ftbl.2':'Responsabile della supply di un programma responsive di maglie dei club: ho allineato i club con Global Operations per assicurare la capacità, ridurre il lead time di 4 mesi e abilitare il riassortimento in stagione – inclusa la risposta per il PSG dopo la vittoria in Champions League.',
      'r.ftbl.3':'Ho influenzato la strategia di supply dell\u2019abbigliamento Global Football intorno a Mondiali, Champions League e campionati nazionali, per 8 grandi club.',
      'r.ftbl.4':'Ho pianificato supply e inventario licensed con i team Global per partner come PSG e FFF, e migliorato i tempi di consegna per Inter e NFF.',
      'r.ftbl.5':'Ho sviluppato un Buy Sign-Off Report usato da oltre 40 planner per ridurre gli acquisti in eccesso e velocizzare le decisioni; ho fatto coaching e mentoring ai supply planner.',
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
      's.title':'Competenze','s.intro':'Seleziona una competenza per vedere dove l\u2019ho sviluppata: i ruoli si evidenziano in Carriera.',
      'sk.bplan':'Business Planning','sk.inv':'Pianificazione e gestione dell\u2019inventario','sk.fcst':'Forecasting','sk.comm':'Visione commerciale','sk.strat':'Strategic Operations',
      'sk.stake':'Gestione degli stakeholder e influenza','sk.change':'Guidare il cambiamento','sk.prio':'Prioritizzazione e problem solving','sk.pm':'Project management',
      'sk.ai':'AI e programmazione con l\u2019AI','sk.process':'Progettazione di processi e layout','sk.log':'Logistica e inbound',
      's.toolkit':'Strumenti','tk.plan':'Pianificazione ed ERP','tk.data':'Dati e BI','tk.ai':'AI','tk.build':'Sviluppo e pubblicazione','tk.excel':'Excel (avanzato, macro)',
      's.langs':'Lingue','lg.it':'Italiano','lg.en':'Inglese','lg.es':'Spagnolo','lg.nl':'Olandese','lv.native':'Madrelingua','lv.fluent':'Fluente',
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
      'j.hint':'Haz clic en una etapa para ver los logros clave.',
      'st.mfg':'Producción','st.log':'Logística','st.inv':'Inventario','st.sup':'Supply','st.ops':'Strategic Ops','st.bp':'Business Planning','st.next':'Siguiente paso','st.nextsub':'Más cerca del consumidor y del mercado',
      'ui.seerole':'Ver el rol →','ui.talk':'Hablemos →','sp.nextmeta':'Dónde me enfoco ahora',
      'j.learned':'Lo que he aprendido',
      'l.1.t':'Salud del inventario y closeout','l.1.p':'Gestionar el inventario y el plan de closeout junto a las factory stores y Finance.',
      'l.2.t':'Toda la cadena','l.2.p':'Cómo producto, supply, inventario y capacidad impactan en la rentabilidad.',
      'l.3.t':'Del reporting a las decisiones','l.3.p':'Revisiones que terminan en decisiones, responsables y seguimiento.',
      'l.4.t':'Herramientas que escalan','l.4.p':'Construir herramientas de planificación que los equipos de verdad adoptan.',
      'l.5.t':'Alineación sin autoridad formal','l.5.p':'Sport, Marketplace y los equipos globales en un único plan.',
      'h.title':'Cómo trabajo',
      'h.1.t':'Innovación y mentalidad IA','h.1.p':'Convierto la IA, la automatización y las nuevas herramientas en formas de trabajar prácticas – menos trabajo manual, insights más rápidos – y ayudo a otros a desarrollar esa capacidad.',
      'h.2.t':'Conozco el negocio','h.2.p':'Conocimiento profundo de Global Football de principio a fin – Sport, Marketplace, supply y partners licensed – y la red para activar la solución adecuada.',
      'h.3.t':'Resolución de problemas','h.3.p':'Entiendo el problema antes de pasar a las soluciones, detecto pronto los gaps y convierto la ambigüedad en acciones claras.',
      'h.4.t':'Resultados y ownership','h.4.p':'Me muevo rápido, asumo la responsabilidad y llevo prioridades complejas a resultados entre EMEA y Global.',
      'h.5.t':'Conector y colaborador','h.5.p':'Fomento el trabajo en equipo, valoro los distintos puntos de vista y reúno a los partners adecuados para avanzar.',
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
      'r.ftbl.2':'Responsable del supply de un programa responsive de camisetas de clubes: alineé a los clubes con Global Operations para asegurar capacidad, reducir el lead time en 4 meses y permitir la reposición en temporada – incluida la respuesta para el PSG tras ganar la Champions League.',
      'r.ftbl.3':'Influí en la estrategia de supply de ropa de Global Football en torno al Mundial, la Champions League y las ligas nacionales, para 8 grandes clubes.',
      'r.ftbl.4':'Planifiqué supply e inventario licensed con los equipos globales para partners como PSG y FFF, y mejoré los plazos de entrega para Inter y NFF.',
      'r.ftbl.5':'Desarrollé un Buy Sign-Off Report usado por más de 40 planners para reducir las compras en exceso y acelerar las decisiones; formé y mentoricé a supply planners.',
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
      's.title':'Competencias','s.intro':'Selecciona una competencia para ver dónde la desarrollé: los roles se resaltan en Carrera.',
      'sk.bplan':'Business Planning','sk.inv':'Planificación y gestión de inventario','sk.fcst':'Forecasting','sk.comm':'Visión comercial','sk.strat':'Strategic Operations',
      'sk.stake':'Gestión de stakeholders e influencia','sk.change':'Impulsar el cambio','sk.prio':'Priorización y resolución de problemas','sk.pm':'Gestión de proyectos',
      'sk.ai':'IA y programación con IA','sk.process':'Diseño de procesos y layout','sk.log':'Logística e inbound',
      's.toolkit':'Herramientas','tk.plan':'Planificación y ERP','tk.data':'Datos y BI','tk.ai':'IA','tk.build':'Desarrollo y publicación','tk.excel':'Excel (avanzado, macros)',
      's.langs':'Idiomas','lg.it':'Italiano','lg.en':'Inglés','lg.es':'Español','lg.nl':'Neerlandés','lv.native':'Nativo','lv.fluent':'Fluido',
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
     3. VALUE CHAIN
     ========================================================= */
  var curStage = 'bp';
  var spBody = document.querySelector('.sp-body');
  function renderStage(animate) {
    var s = STAGES[curStage];
    document.querySelectorAll('.chain button').forEach(function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-stage') === curStage ? 'true' : 'false');
    });
    document.getElementById('sp-meta').innerHTML = curStage === 'next' ? t('sp.nextmeta') : s.meta;
    document.getElementById('sp-title').innerHTML = t('st.' + curStage);
    document.getElementById('sp-wins').innerHTML = (s[lang] || s.en).map(function (w) { return '<li>' + w + '</li>'; }).join('');
    var link = document.getElementById('sp-link');
    if (s.role) { link.innerHTML = t('ui.seerole'); link.setAttribute('href', '#' + s.role); link.setAttribute('data-role-link', s.role); }
    else { link.innerHTML = t('ui.talk'); link.setAttribute('href', '#contact'); link.removeAttribute('data-role-link'); }
    if (animate) { spBody.classList.remove('anim'); void spBody.offsetWidth; spBody.classList.add('anim'); }
  }
  function stepStage(d) {
    var i = STAGE_ORDER.indexOf(curStage);
    curStage = STAGE_ORDER[(i + d + STAGE_ORDER.length) % STAGE_ORDER.length];
    renderStage(true);
  }
  document.querySelectorAll('.chain button').forEach(function (b) {
    b.addEventListener('click', function () { curStage = b.getAttribute('data-stage'); renderStage(true); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); stepStage(1); focusStage(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); stepStage(-1); focusStage(); }
    });
  });
  function focusStage() { var b = document.querySelector('.chain button[data-stage="' + curStage + '"]'); if (b) b.focus(); }
  document.querySelector('.sp-nav.prev').addEventListener('click', function () { stepStage(-1); });
  document.querySelector('.sp-nav.next').addEventListener('click', function () { stepStage(1); });
  document.getElementById('sp-link').addEventListener('click', function (e) {
    var id = this.getAttribute('data-role-link'); if (!id) return;
    e.preventDefault();
    var role = document.getElementById(id);
    role.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var btn = role.querySelector('.more'); if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click();
    role.classList.add('flash'); setTimeout(function () { role.classList.remove('flash'); }, 1800);
  });

  /* =========================================================
     4. SKILLS
     ========================================================= */
  var activeSkill = null, grid = document.getElementById('skill-grid');
  function renderSkills() {
    grid.innerHTML = '';
    SKILLS.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'skill-card' + (activeSkill === s.k ? ' on' : '');
      b.setAttribute('data-skill', s.k); b.setAttribute('aria-pressed', activeSkill === s.k ? 'true' : 'false');
      var names = ROLE_ORDER.filter(function (r) { return s.roles.indexOf(r) > -1; }).map(function (r) { return ROLES[r]; });
      if (s.extra) names.push(s.extra);
      b.innerHTML = '<b>' + t('sk.' + s.k) + '</b><small>' + t('ui.builtat') + ' ' + names.join(' · ') + '</small>';
      grid.appendChild(b);
    });
    document.querySelectorAll('.role-skills').forEach(function (box) {
      var r = box.getAttribute('data-for'); box.innerHTML = '';
      SKILLS.forEach(function (s) {
        if (s.roles.indexOf(r) === -1) return;
        var c = document.createElement('button');
        c.type = 'button'; c.className = 'skill-chip' + (activeSkill === s.k ? ' on' : '');
        c.setAttribute('data-skill', s.k); c.innerHTML = t('sk.' + s.k);
        box.appendChild(c);
      });
    });
  }
  function applyFilter() {
    var skill = SKILLS.filter(function (s) { return s.k === activeSkill; })[0];
    document.querySelectorAll('.role').forEach(function (li) {
      var hit = skill && skill.roles.indexOf(li.getAttribute('data-role')) > -1;
      li.classList.toggle('hit', !!hit); li.classList.toggle('dim', !!skill && !hit);
    });
    document.getElementById('filter-bar').hidden = !skill;
    if (skill) document.getElementById('filter-name').innerHTML = t('sk.' + skill.k);
    renderSkills();
  }
  function setSkill(k, scroll) {
    activeSkill = (activeSkill === k) ? null : k; applyFilter();
    if (scroll && activeSkill) document.getElementById('career').scrollIntoView({ behavior: 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var card = e.target.closest('.skill-card'); if (card) { setSkill(card.getAttribute('data-skill'), true); return; }
    var chip = e.target.closest('.skill-chip'); if (chip) setSkill(chip.getAttribute('data-skill'), false);
  });
  document.getElementById('filter-clear').addEventListener('click', function () { activeSkill = null; applyFilter(); });

  /* =========================================================
     5. LANGUAGE / THEME / MENU
     ========================================================= */
  function setLang(l) {
    lang = T[l] ? l : 'en';
    i18nNodes.forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n')); });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyFilter(); renderStage(false);
    try { localStorage.setItem('gs-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('gs-theme', next); } catch (e) {}
  });
  var burger = document.getElementById('hamburger'), links = document.getElementById('nav-links');
  burger.addEventListener('click', function () { var o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  /* =========================================================
     6. DETAILS
     ========================================================= */
  document.querySelectorAll('.more').forEach(function (btn, i) {
    var det = btn.nextElementSibling;
    function set(o) { det.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    set(i === 0);
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  });

  /* =========================================================
     7. GALLERY
     ========================================================= */
  var track = document.getElementById('gtrack'), gPrev = document.querySelector('.gnav.prev'), gNext = document.querySelector('.gnav.next');
  function gUpdate() { gPrev.disabled = track.scrollLeft < 5; gNext.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5; }
  function gStep(d) { track.scrollBy({ left: d * track.clientWidth * 0.8, behavior: 'smooth' }); }
  gPrev.addEventListener('click', function () { gStep(-1); });
  gNext.addEventListener('click', function () { gStep(1); });
  track.addEventListener('scroll', gUpdate, { passive: true });
  track.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') gStep(1); if (e.key === 'ArrowLeft') gStep(-1); });
  window.addEventListener('load', gUpdate); window.addEventListener('resize', gUpdate);

  /* =========================================================
     8. DASHBOARD TABS + GROWTH WALK (invented data)
     ========================================================= */
  document.querySelectorAll('.dnav button').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.dnav button').forEach(function (x) { x.classList.toggle('on', x === tab); x.setAttribute('aria-selected', x === tab ? 'true' : 'false'); });
      document.querySelectorAll('.dview').forEach(function (v) { v.classList.toggle('on', v.id === 'dv-' + tab.getAttribute('data-v')); });
    });
  });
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
    var msgs = [W.baseLbl + ' ' + fm(W.base) + ' → Plan v2 ' + fm(end) + ': ' + tot(total) + ' (' + sg(pct) + '%).', 'Growth drivers: ' + list(pos, 3) + '.', 'Drags: ' + list(neg, 3) + '.'];
    W.groups.forEach(function (g) { var s = g.items.reduce(function (a, b) { return a + b[1]; }, 0); msgs.push(g.name.charAt(0) + g.name.slice(1).toLowerCase() + ': ' + sgm(s) + ' ' + W.cmp + '.'); });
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
      label(c + 3, x.n); run = to;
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
     9. SCROLL + START
     ========================================================= */
  var sections = ['journey', 'how', 'career', 'skills', 'projects', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  window.addEventListener('scroll', function () {
    var cur = ''; sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
    links.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }, { passive: true });
  document.getElementById('year').textContent = new Date().getFullYear();
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.05 });
    rev.forEach(function (e) { io.observe(e); });
  } else { rev.forEach(function (e) { e.classList.add('in'); }); }
  var start = 'en';
  try { var saved = localStorage.getItem('gs-lang'), nav = (navigator.language || 'en').slice(0, 2); start = saved || (T[nav] ? nav : 'en'); } catch (e) {}
  setLang(start); gUpdate();
})();
