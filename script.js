(function () {
  'use strict';

  /* =========================================================
     1. DATA – edit here
     ========================================================= */
  var ROLES = { bp: 'Business Planning', ftbl: 'Football Supply', ops: 'Strategic Ops', snkrs: 'SNKRS', conv: 'Converse', sit: 'SIT Logistics', jomc: 'JOMC Olsa' };
  var ROLE_ORDER = ['bp', 'ftbl', 'ops', 'snkrs', 'conv', 'sit', 'jomc'];
  var MAX_CHIPS = 3;

  // 12 skills ⇄ roles (order = order on the site)
  var SKILLS = [
    { k: 'ai',     roles: ['ftbl', 'bp'], extra: 'Vocabulist' },
    { k: 'bplan',  roles: ['ops', 'ftbl', 'bp'] },
    { k: 'supply', roles: ['conv', 'snkrs', 'ftbl'] },
    { k: 'inv',    roles: ['conv', 'ops', 'ftbl'] },
    { k: 'opsx',   roles: ['jomc', 'sit', 'conv'] },
    { k: 'strat',  roles: ['ops', 'bp'] },
    { k: 'comm',   roles: ['snkrs', 'ftbl', 'bp'] },
    { k: 'stake',  roles: ['snkrs', 'ops', 'ftbl', 'bp'] },
    { k: 'resp',   roles: ['conv', 'snkrs', 'ftbl'] },
    { k: 'proc',   roles: ['jomc', 'conv', 'snkrs', 'ftbl', 'bp'] },
    { k: 'change', roles: ['ops', 'ftbl', 'bp'] },
    { k: 'coach',  roles: ['conv', 'ops', 'ftbl'] }
  ];

  // Value chain: key wins per stage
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
    inv: { role: 'r-conv', meta: 'Converse · Nike EMEA · 2018–2026',
      en: ['Interim manager of a 5-person team: ~20M units, ~$800M revenue', 'Read &amp; React for Chuck Taylor: short lead-time supply that captured extra demand', 'Coverage report adopted by 500+ people across EMEA', 'At Nike: inventory health for SNKRS and Football – Buy Sign-Off Report used by 40+ planners'],
      it: ['Interim manager di un team di 5 persone: ~20M di unità, ~$800M di ricavi', 'Read &amp; React per Chuck Taylor: supply a lead time ridotto che ha catturato domanda aggiuntiva', 'Coverage report adottato da oltre 500 persone in EMEA', 'In Nike: salute dell\u2019inventario per SNKRS e Football – Buy Sign-Off Report usato da oltre 40 planner'],
      es: ['Manager interino de un equipo de 5 personas: ~20M de unidades, ~800 M$ de ingresos', 'Read &amp; React para Chuck Taylor: supply con lead time corto que captó demanda adicional', 'Informe de cobertura adoptado por más de 500 personas en EMEA', 'En Nike: salud del inventario para SNKRS y Football – Buy Sign-Off Report usado por más de 40 planners'] },
    sup: { role: 'r-ftbl', meta: 'Converse · Nike EMEA · 2019–2026',
      en: ['At Converse: global buy initiative to optimise factory capacity and cut surcharges', 'SNKRS launches (Off-White, Travis Scott): full market coverage and faster first-week sell-through', 'Responsive club-jersey program: materials in hand ~6 months earlier', 'In-season jersey response for PSG after their Champions League win', 'Licensed supply for PSG and FFF; better delivery timing for Inter and NFF'],
      it: ['In Converse: iniziativa globale sugli acquisti per ottimizzare la capacità produttiva e ridurre i sovrapprezzi', 'Lanci SNKRS (Off-White, Travis Scott): copertura completa del mercato e sell-through più rapido nella prima settimana', 'Programma responsive di maglie dei club: materiali disponibili ~6 mesi prima', 'Risposta in stagione sulle maglie del PSG dopo la vittoria in Champions League', 'Supply licensed per PSG e FFF; tempi di consegna migliori per Inter e NFF'],
      es: ['En Converse: iniciativa global de compras para optimizar la capacidad de fábrica y reducir recargos', 'Lanzamientos SNKRS (Off-White, Travis Scott): cobertura total del mercado y sell-through más rápido en la primera semana', 'Programa responsive de camisetas de clubes: materiales disponibles ~6 meses antes', 'Respuesta en temporada con las camisetas del PSG tras ganar la Champions League', 'Supply licensed para PSG y FFF; mejores plazos de entrega para Inter y NFF'] },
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

  // Lead-time proof chart: cumulative % of materials delivered (Apr→Mar), shape only
  var LT = {
    months: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    before: [
      [8, 30, 47, 67, 76, 89, 97, 98, 99.5, 100, 100, 100],
      [10, 29, 67, 71, 76, 84, 87, 92, 100, 100, 100, 100],
      [8, 22, 52, 72, 84.5, 94.5, 99, 100, 100, 100, 100, 100]
    ],
    after: [0, 92, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100]
  };

  /* =========================================================
     2. TRANSLATIONS (English is read from the HTML)
     ========================================================= */
  var T = {
    en: {
      'sk.ai':'AI','sk.bplan':'Business planning','sk.supply':'Supply planning','sk.inv':'Inventory management','sk.opsx':'Operations',
      'sk.strat':'Strategy','sk.comm':'Commercial acumen','sk.stake':'Stakeholder management','sk.resp':'Responsive business',
      'sk.proc':'Process improvement','sk.change':'Driving change','sk.coach':'Coaching',
      'ui.seerole':'See the role →','ui.talk':'Let\u2019s talk →','sp.nextmeta':'Where I\u2019m focusing next',
      'ch.months':'Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec,Jan,Feb,Mar','ch.gap':'~6 months earlier'
    },
    it: {
      'nav.journey':'Percorso','nav.how':'Come lavoro','nav.skills':'Competenze','nav.career':'Carriera','nav.projects':'Costruito con l\u2019AI','nav.contact':'Contatti',
      'hero.eyebrow':'Business Planning · Supply &amp; Inventory · AI','hero.role':'Business Planning Lead · Nike',
      'hero.lead':'Pianificazione integrata tra supply, inventario e business plan, con strumenti di AI che rendono le decisioni più rapide.',
      'hero.years':'10 anni in Nike','hero.loc':'Amsterdam, Paesi Bassi','cta.cv':'Scarica il CV','cta.contact':'Contattami',
      'j.title':'End to end, un passo alla volta','j.intro':'Sette tappe, una sola catena. Clicca su una tappa per vedere i risultati principali.',
      'st.mfg':'Produzione','st.log':'Logistica','st.inv':'Inventario','st.sup':'Supply','st.ops':'Strategic Ops','st.bp':'Business Planning','st.next':'Prossimo passo','st.nextsub':'Più vicino al consumatore e al mercato',
      'ui.seerole':'Vedi il ruolo →','ui.talk':'Parliamone →','sp.nextmeta':'Su cosa mi concentro ora',
      'h.title':'Come lavoro','h.c1':'Crescere io','h.c2':'Far crescere il team','h.c3':'Far crescere il business',
      'h.1.t':'Curiosità','h.1.p':'Chiedo perché. Metto in discussione il come.',
      'h.2.t':'AI e innovazione','h.2.p':'Imparo costruendo.',
      'h.3.t':'Problem solving','h.3.p':'Prima il problema, poi la soluzione.',
      'h.4.t':'Coaching','h.4.p':'Faccio crescere i planner.',
      'h.5.t':'Connettore','h.5.p':'I partner giusti, allo stesso tavolo.',
      'h.6.t':'Prospettive diverse','h.6.p':'Costruisco fiducia tra punti di vista.',
      'h.7.t':'Conoscenza del business','h.7.p':'Prodotto, mercato, supply.',
      'h.8.t':'Risultati e ownership','h.8.p':'Veloce. Responsabile.',
      'h.9.t':'Focus sul mercato','h.9.p':'Prima consumatore e partner.',
      's.title':'Competenze','s.intro':'Seleziona una competenza per evidenziarla in Carriera, o vai direttamente a un ruolo.',
      'sk.ai':'AI','sk.bplan':'Business planning','sk.supply':'Supply planning','sk.inv':'Gestione dell\u2019inventario','sk.opsx':'Operations',
      'sk.strat':'Strategia','sk.comm':'Visione commerciale','sk.stake':'Gestione degli stakeholder','sk.resp':'Responsive business',
      'sk.proc':'Miglioramento dei processi','sk.change':'Guidare il cambiamento','sk.coach':'Coaching',
      's.toolkit':'Strumenti','tk.plan':'Pianificazione ed ERP','tk.data':'Dati e BI','tk.ai':'AI','tk.build':'Sviluppo e pubblicazione','tk.excel':'Excel (avanzato, macro)',
      's.langs':'Lingue','lg.it':'Italiano','lg.en':'Inglese','lg.es':'Spagnolo','lg.nl':'Olandese','lv.native':'Madrelingua','lv.fluent':'Fluente',
      'c.title':'Carriera','c.nikesub':'· Nike e Converse EMEA, Hilversum','c.before':'Prima di Nike',
      'ui.showing':'Ruoli in cui ho sviluppato:','ui.clear':'Rimuovi ✕','ui.show':'Mostra dettagli','ui.hide':'Nascondi dettagli','tag.stretch':'Stretch',
      'd.bp':'ago 2026 – oggi','d.ftbl':'ott 2023 – lug 2026','d.ops':'set 2022 – ott 2023','d.snkrs':'lug 2021 – set 2022','d.conv':'mar 2017 – lug 2021','d.jomc':'giu – ago 2014',
      'r.bp.s':'OP mensile e piano vendite e stock multi-stagione.',
      'r.bp.1':'Collaboro con Finance, Sales, Assortment Planning e Inventory per allineare piani di ricavi, margine, inventario e marketplace.',
      'r.bp.2':'Ho progettato e costruito la OP Dashboard: un\u2019unica vista multi-stagione integrata di performance, evoluzione del piano, rischi e opportunità, che sposta le review dal reporting alle decisioni.',
      'r.bp.3':'Ho costruito le linee guida strategiche per le prossime stagioni su canale, prodotto e marketplace.',
      'r.bp.4':'Ho rafforzato l\u2019allineamento tra EMEA e Global, traducendo dati complessi in raccomandazioni chiare per il leadership.',
      'r.ftbl.s':'Strategia di supply per club e federazioni.',
      'r.ftbl.1':'Ho unito gli insight di Consumer Planning, Merchandising, Sales e Operations in raccomandazioni su salute dell\u2019inventario, allocazione della capacità e readiness del prodotto.',
      'r.ftbl.2':'Responsabile della supply di un programma responsive di maglie dei club: grazie a una partnership più forte con la produzione e a insight di mercato anticipati, i materiali erano disponibili ~6 mesi prima – pronti per il picco di domanda, inclusa la risposta per il PSG dopo la vittoria in Champions League.',
      'r.ftbl.3':'Ho influenzato la strategia di supply dell\u2019abbigliamento Global Football intorno a Mondiali, Champions League e campionati nazionali, per 8 grandi club.',
      'r.ftbl.4':'Ho pianificato supply e inventario licensed con i team Global per partner come PSG e FFF, e migliorato i tempi di consegna per Inter e NFF.',
      'r.ftbl.5':'Ho sviluppato un Buy Sign-Off Report usato da oltre 40 planner per ridurre gli acquisti in eccesso e velocizzare le decisioni; ho fatto coaching e mentoring ai supply planner.',
      'ch.title':'Materiali disponibili ~6 mesi prima',
      'ch.sub':'Una partnership più forte con la produzione e insight di mercato anticipati ci hanno permesso di prendere il rischio di inventario in anticipo – stock pronto per il picco di domanda.',
      'ch.before':'Prima (3 stagioni)','ch.after':'Dopo','ch.axis':'% cumulata di materiali consegnati',
      'ch.months':'Apr,Mag,Giu,Lug,Ago,Set,Ott,Nov,Dic,Gen,Feb,Mar','ch.gap':'~6 mesi prima',
      'r.ops.s':'Strategia di inventario EMEA e forecast di closeout.',
      'r.ops.1':'Ho guidato la strategia di inventario EMEA su $8,9 mld di inventario, raggiungendo un target di 17,5 settimane di copertura e contribuendo a ridurre l\u2019overstock del 15% dopo il COVID. Riconoscimento: Maxime Award.',
      'r.ops.2':'Responsabile del forecast di closeout dell\u2019inventario e della sua comunicazione ai factory store e a Finance.',
      'r.ops.3':'Ho condotto Business Review settimanali per un team di 50 persone, collegando i risultati alla strategia e guidando le azioni correttive.',
      'r.ops.4':'Ho guidato Development Days su strategia, comunicazione e feedback; il team ha ottenuto il 97% sull\u2019Empowerment nella survey di engagement.',
      'r.snkrs.s':'Supply dei lanci SNKRS: oltre $800M, più di 200 SKU.',
      'r.snkrs.1':'Ho pianificato lanci SNKRS importanti come Off-White e Travis Scott, garantendo copertura completa del mercato e un sell-through più rapido nella prima settimana.',
      'r.snkrs.2':'Ho lavorato con Consumer Planning, Global Operations e Marketing per ottimizzare l\u2019esecuzione dei lanci e il flusso di inventario tra i canali.',
      'r.snkrs.3':'Ho costruito un template Excel collegato ai dati SAP, migliorando l\u2019accuratezza degli acquisti e riducendo il lavoro manuale; ho ottimizzato la capacità produttiva limitando il rischio di inventario.',
      'r.conv.s':'Da stagista a interim manager.',
      'r.conv.1':'Interim manager nel 2019 (oltre 8 mesi): ho guidato un team di 5 persone su ~20M di unità e ~$800M di ricavi annui.',
      'r.conv.2':'Ho guidato il programma Read &amp; React per Chuck Taylor, abilitando una supply a lead time ridotto e catturando domanda aggiuntiva.',
      'r.conv.3':'Ho creato un coverage report adottato da oltre 500 persone in EMEA; ho guidato un\u2019iniziativa globale sugli acquisti per ottimizzare la capacità e ridurre i sovrapprezzi.',
      'r.conv.4':'In precedenza: Supply Chain Inbound Specialist (2017–18), responsabile del flusso inbound EMEA via nave e via aerea e delle business review con i 3PL; ho iniziato come Inventory Management Intern (2017).',
      'r.sit.s':'Analisi della logistica e della qualità del servizio.',
      'r.jomc.s':'Layout produttivo approvato da BMW come best practice.',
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
      'nav.journey':'Trayectoria','nav.how':'Cómo trabajo','nav.skills':'Competencias','nav.career':'Carrera','nav.projects':'Hecho con IA','nav.contact':'Contacto',
      'hero.eyebrow':'Business Planning · Supply &amp; Inventory · IA','hero.role':'Business Planning Lead · Nike',
      'hero.lead':'Planificación integrada entre supply, inventario y business plan, con herramientas de IA que agilizan las decisiones.',
      'hero.years':'10 años en Nike','hero.loc':'Ámsterdam, Países Bajos','cta.cv':'Descargar CV','cta.contact':'Contactar',
      'j.title':'End to end, paso a paso','j.intro':'Siete etapas, una sola cadena. Haz clic en una etapa para ver los logros clave.',
      'st.mfg':'Producción','st.log':'Logística','st.inv':'Inventario','st.sup':'Supply','st.ops':'Strategic Ops','st.bp':'Business Planning','st.next':'Siguiente paso','st.nextsub':'Más cerca del consumidor y del mercado',
      'ui.seerole':'Ver el rol →','ui.talk':'Hablemos →','sp.nextmeta':'Dónde me enfoco ahora',
      'h.title':'Cómo trabajo','h.c1':'Crecer yo','h.c2':'Hacer crecer al equipo','h.c3':'Hacer crecer el negocio',
      'h.1.t':'Curiosidad','h.1.p':'Pregunto por qué. Cuestiono el cómo.',
      'h.2.t':'IA e innovación','h.2.p':'Aprendo construyendo.',
      'h.3.t':'Resolución de problemas','h.3.p':'Primero el problema, luego la solución.',
      'h.4.t':'Coaching','h.4.p':'Hago crecer a los planners.',
      'h.5.t':'Conector','h.5.p':'Los partners adecuados, en la misma mesa.',
      'h.6.t':'Perspectivas distintas','h.6.p':'Genero confianza entre puntos de vista.',
      'h.7.t':'Conocimiento del negocio','h.7.p':'Producto, mercado, supply.',
      'h.8.t':'Resultados y ownership','h.8.p':'Rápido. Responsable.',
      'h.9.t':'Foco en el mercado','h.9.p':'Primero consumidor y partners.',
      's.title':'Competencias','s.intro':'Selecciona una competencia para resaltarla en Carrera, o ve directamente a un rol.',
      'sk.ai':'IA','sk.bplan':'Business planning','sk.supply':'Supply planning','sk.inv':'Gestión de inventario','sk.opsx':'Operaciones',
      'sk.strat':'Estrategia','sk.comm':'Visión comercial','sk.stake':'Gestión de stakeholders','sk.resp':'Responsive business',
      'sk.proc':'Mejora de procesos','sk.change':'Impulsar el cambio','sk.coach':'Coaching',
      's.toolkit':'Herramientas','tk.plan':'Planificación y ERP','tk.data':'Datos y BI','tk.ai':'IA','tk.build':'Desarrollo y publicación','tk.excel':'Excel (avanzado, macros)',
      's.langs':'Idiomas','lg.it':'Italiano','lg.en':'Inglés','lg.es':'Español','lg.nl':'Neerlandés','lv.native':'Nativo','lv.fluent':'Fluido',
      'c.title':'Carrera','c.nikesub':'· Nike y Converse EMEA, Hilversum','c.before':'Antes de Nike',
      'ui.showing':'Roles donde desarrollé:','ui.clear':'Quitar ✕','ui.show':'Ver detalles','ui.hide':'Ocultar detalles','tag.stretch':'Stretch',
      'd.bp':'ago 2026 – actualidad','d.ftbl':'oct 2023 – jul 2026','d.ops':'sep 2022 – oct 2023','d.snkrs':'jul 2021 – sep 2022','d.conv':'mar 2017 – jul 2021','d.jomc':'jun – ago 2014',
      'r.bp.s':'OP mensual y plan de ventas y stock multitemporada.',
      'r.bp.1':'Colaboro con Finance, Sales, Assortment Planning e Inventory para alinear los planes de ingresos, margen, inventario y mercado.',
      'r.bp.2':'Diseñé y construí el OP Dashboard: una única vista multitemporada integrada de rendimiento, evolución del plan, riesgos y oportunidades, que lleva las revisiones del reporting a las decisiones.',
      'r.bp.3':'Construí la guía estratégica de las próximas temporadas por canal, producto y mercado.',
      'r.bp.4':'Reforcé la alineación entre EMEA y Global, convirtiendo datos complejos en recomendaciones claras para la dirección.',
      'r.ftbl.s':'Estrategia de supply para clubes y federaciones.',
      'r.ftbl.1':'Uní los insights de Consumer Planning, Merchandising, Sales y Operations en recomendaciones sobre salud del inventario, asignación de capacidad y readiness del producto.',
      'r.ftbl.2':'Responsable del supply de un programa responsive de camisetas de clubes: gracias a una alianza más fuerte con fabricación y a insights de mercado anticipados, los materiales estuvieron disponibles ~6 meses antes – listos para el pico de demanda, incluida la respuesta para el PSG tras ganar la Champions League.',
      'r.ftbl.3':'Influí en la estrategia de supply de ropa de Global Football en torno al Mundial, la Champions League y las ligas nacionales, para 8 grandes clubes.',
      'r.ftbl.4':'Planifiqué supply e inventario licensed con los equipos globales para partners como PSG y FFF, y mejoré los plazos de entrega para Inter y NFF.',
      'r.ftbl.5':'Desarrollé un Buy Sign-Off Report usado por más de 40 planners para reducir las compras en exceso y acelerar las decisiones; formé y mentoricé a supply planners.',
      'ch.title':'Materiales disponibles ~6 meses antes',
      'ch.sub':'Una alianza más fuerte con fabricación e insights de mercado anticipados nos permitieron asumir el riesgo de inventario antes – stock listo para el pico de demanda.',
      'ch.before':'Antes (3 temporadas)','ch.after':'Después','ch.axis':'% acumulado de materiales entregados',
      'ch.months':'Abr,May,Jun,Jul,Ago,Sep,Oct,Nov,Dic,Ene,Feb,Mar','ch.gap':'~6 meses antes',
      'r.ops.s':'Estrategia de inventario de EMEA y forecast de closeout.',
      'r.ops.1':'Lideré la estrategia de inventario de EMEA sobre 8.900 M$ de inventario, alcanzando un objetivo de 17,5 semanas de cobertura y contribuyendo a reducir el sobrestock un 15% tras el COVID. Reconocido con el Maxime Award.',
      'r.ops.2':'Responsable del forecast de closeout del inventario y de su comunicación a las factory stores y a Finance.',
      'r.ops.3':'Dirigí las Business Reviews semanales de un equipo de 50 personas, conectando resultados con la estrategia e impulsando acciones correctivas.',
      'r.ops.4':'Lideré Development Days sobre estrategia, comunicación y feedback; el equipo obtuvo un 97% en Empowerment en la encuesta de engagement.',
      'r.snkrs.s':'Supply de lanzamientos SNKRS: más de 800 M$, más de 200 SKU.',
      'r.snkrs.1':'Planifiqué grandes lanzamientos SNKRS como Off-White y Travis Scott, asegurando cobertura total del mercado y un sell-through más rápido en la primera semana.',
      'r.snkrs.2':'Trabajé con Consumer Planning, Global Operations y Marketing para optimizar la ejecución de los lanzamientos y el flujo de inventario entre canales.',
      'r.snkrs.3':'Construí una plantilla de Excel conectada a datos de SAP, mejorando la precisión de compra y reduciendo el trabajo manual; optimicé la capacidad de fábrica limitando el riesgo de inventario.',
      'r.conv.s':'De becario a manager interino.',
      'r.conv.1':'Manager interino en 2019 (más de 8 meses): lideré un equipo de 5 personas con ~20M de unidades y ~800 M$ de ingresos anuales.',
      'r.conv.2':'Impulsé el programa Read &amp; React para Chuck Taylor, habilitando un supply con lead time corto y captando demanda adicional.',
      'r.conv.3':'Creé un informe de cobertura adoptado por más de 500 personas en EMEA; lideré una iniciativa global de compras para optimizar la capacidad y reducir recargos.',
      'r.conv.4':'Antes: Supply Chain Inbound Specialist (2017–18), responsable del flujo inbound de EMEA por mar y aire y de las business reviews con los 3PL; empecé como Inventory Management Intern (2017).',
      'r.sit.s':'Análisis de logística y calidad del servicio.',
      'r.jomc.s':'Layout de producción aprobado por BMW como buena práctica.',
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
     3. HELPERS
     ========================================================= */
  function goToRole(id, open) {
    var role = document.getElementById(id); if (!role) return;
    role.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (open) { var btn = role.querySelector('.more'); if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click(); }
    role.classList.remove('flash'); void role.offsetWidth; role.classList.add('flash');
    setTimeout(function () { role.classList.remove('flash'); }, 1800);
  }

  /* =========================================================
     4. VALUE CHAIN
     ========================================================= */
  var curStage = 'bp', spBody = document.querySelector('.sp-body');
  function renderStage(animate) {
    var s = STAGES[curStage];
    document.querySelectorAll('.chain button').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-stage') === curStage ? 'true' : 'false'); });
    document.getElementById('sp-meta').innerHTML = curStage === 'next' ? t('sp.nextmeta') : s.meta;
    document.getElementById('sp-title').innerHTML = t('st.' + curStage);
    document.getElementById('sp-wins').innerHTML = (s[lang] || s.en).map(function (w) { return '<li>' + w + '</li>'; }).join('');
    var link = document.getElementById('sp-link');
    if (s.role) { link.innerHTML = t('ui.seerole'); link.setAttribute('href', '#' + s.role); link.setAttribute('data-role-link', s.role); }
    else { link.innerHTML = t('ui.talk'); link.setAttribute('href', '#contact'); link.removeAttribute('data-role-link'); }
    if (animate) { spBody.classList.remove('anim'); void spBody.offsetWidth; spBody.classList.add('anim'); }
  }
  function stepStage(d) { var i = STAGE_ORDER.indexOf(curStage); curStage = STAGE_ORDER[(i + d + STAGE_ORDER.length) % STAGE_ORDER.length]; renderStage(true); }
  function focusStage() { var b = document.querySelector('.chain button[data-stage="' + curStage + '"]'); if (b) b.focus(); }
  document.querySelectorAll('.chain button').forEach(function (b) {
    b.addEventListener('click', function () { curStage = b.getAttribute('data-stage'); renderStage(true); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); stepStage(1); focusStage(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); stepStage(-1); focusStage(); }
    });
  });
  document.querySelector('.sp-nav.prev').addEventListener('click', function () { stepStage(-1); });
  document.querySelector('.sp-nav.next').addEventListener('click', function () { stepStage(1); });
  document.getElementById('sp-link').addEventListener('click', function (e) {
    var id = this.getAttribute('data-role-link'); if (!id) return;
    e.preventDefault(); goToRole(id, true);
  });

  /* =========================================================
     5. SKILLS (cards with role jumps) + chips in Career
     ========================================================= */
  var activeSkill = null, grid = document.getElementById('skill-grid'), expanded = {};
  function renderSkills() {
    grid.innerHTML = '';
    SKILLS.forEach(function (s, i) {
      var card = document.createElement('div');
      card.className = 'skill' + (activeSkill === s.k ? ' on' : '');
      card.style.transitionDelay = (i * 0.04) + 's';
      var main = document.createElement('button');
      main.type = 'button'; main.className = 'skill-main'; main.setAttribute('data-skill', s.k);
      main.setAttribute('aria-pressed', activeSkill === s.k ? 'true' : 'false');
      main.innerHTML = t('sk.' + s.k);
      card.appendChild(main);
      var wrap = document.createElement('div'); wrap.className = 'skill-roles';
      ROLE_ORDER.filter(function (r) { return s.roles.indexOf(r) > -1; }).forEach(function (r) {
        var j = document.createElement('button');
        j.type = 'button'; j.className = 'role-jump'; j.setAttribute('data-jump', 'r-' + r); j.textContent = ROLES[r];
        wrap.appendChild(j);
      });
      if (s.extra) {
        var x = document.createElement('button');
        x.type = 'button'; x.className = 'role-jump'; x.setAttribute('data-jump-proj', '1'); x.textContent = s.extra;
        wrap.appendChild(x);
      }
      card.appendChild(wrap);
      grid.appendChild(card);
    });
    document.querySelectorAll('.role-skills').forEach(function (box) {
      var r = box.getAttribute('data-for'); box.innerHTML = '';
      var list = SKILLS.filter(function (s) { return s.roles.indexOf(r) > -1; });
      var show = expanded[r] ? list : list.slice(0, MAX_CHIPS);
      if (activeSkill && show.every(function (s) { return s.k !== activeSkill; })) {
        var a = list.filter(function (s) { return s.k === activeSkill; })[0]; if (a) show = show.slice(0, MAX_CHIPS - 1).concat([a]);
      }
      show.forEach(function (s) {
        var c = document.createElement('button');
        c.type = 'button'; c.className = 'skill-chip' + (activeSkill === s.k ? ' on' : '');
        c.setAttribute('data-skill', s.k); c.innerHTML = t('sk.' + s.k);
        box.appendChild(c);
      });
      if (list.length > show.length) {
        var m = document.createElement('button');
        m.type = 'button'; m.className = 'chip-more'; m.setAttribute('data-more', r);
        m.textContent = '+' + (list.length - show.length);
        box.appendChild(m);
      }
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
    var jump = e.target.closest('.role-jump');
    if (jump) {
      if (jump.hasAttribute('data-jump-proj')) { document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); return; }
      goToRole(jump.getAttribute('data-jump'), true); return;
    }
    var main = e.target.closest('.skill-main'); if (main) { setSkill(main.getAttribute('data-skill'), true); return; }
    var chip = e.target.closest('.skill-chip'); if (chip) { setSkill(chip.getAttribute('data-skill'), false); return; }
    var more = e.target.closest('.chip-more'); if (more) { expanded[more.getAttribute('data-more')] = true; renderSkills(); }
  });
  document.getElementById('filter-clear').addEventListener('click', function () { activeSkill = null; applyFilter(); });

  /* =========================================================
     6. LEAD-TIME CHART (SVG, theme-aware via CSS)
     ========================================================= */
  var lt = document.getElementById('lt-chart'), ltDrawn = false;
  function renderLT() {
    var NS = 'http://www.w3.org/2000/svg', X0 = 44, X1 = 545, Y0 = 14, Y1 = 212;
    while (lt.firstChild) lt.removeChild(lt.firstChild);
    function el(tag, a, txt) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (txt !== undefined) e.textContent = txt; lt.appendChild(e); return e; }
    var n = LT.months.length, step = (X1 - X0) / (n - 1);
    function x(i) { return X0 + i * step; } function y(v) { return Y1 - v / 100 * (Y1 - Y0); }
    [0, 25, 50, 75, 100].forEach(function (v) {
      el('line', { x1: X0, x2: X1, y1: y(v), y2: y(v), 'class': 'grid' });
      el('text', { x: X0 - 6, y: y(v) + 3, 'class': 'axis', 'text-anchor': 'end' }, v + '%');
    });
    var mlab = t('ch.months').split(',');
    mlab.forEach(function (m, i) { el('text', { x: x(i), y: Y1 + 16, 'class': 'axis', 'text-anchor': 'middle' }, m); });
    // gap band: after reaches 100% at Jun (2); before ~Dec (8)
    el('rect', { x: x(2), y: Y0, width: x(8) - x(2), height: Y1 - Y0, 'class': 'gap fade' });
    el('text', { x: (x(2) + x(8)) / 2, y: y(62), 'class': 'gaplbl fade', 'text-anchor': 'middle' }, '← ' + t('ch.gap') + ' →');
    function path(arr) { return arr.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' '); }
    LT.before.forEach(function (s) { el('path', { d: path(s), 'class': 'before draw' }); });
    el('path', { d: path(LT.after), 'class': 'after draw' });
    LT.after.forEach(function (v, i) { if (i < 3) el('circle', { cx: x(i), cy: y(v), r: 4, 'class': 'dotA fade' }); });
    if (ltDrawn) lt.classList.add('go');
  }
  function drawLT() { if (ltDrawn) return; ltDrawn = true; setTimeout(function () { lt.classList.add('go'); }, 380); }
  var ftblBtn = document.querySelector('#r-ftbl .more');
  ftblBtn.addEventListener('click', function () { setTimeout(function () { if (ftblBtn.getAttribute('aria-expanded') === 'true') drawLT(); }, 0); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting && document.querySelector('#r-ftbl .det').classList.contains('open')) { drawLT(); o.disconnect(); } });
    }, { threshold: 0.2 }).observe(document.querySelector('.proof'));
  } else { ltDrawn = true; }

  /* =========================================================
     7. LANGUAGE / THEME / MENU
     ========================================================= */
  function setLang(l) {
    lang = T[l] ? l : 'en';
    i18nNodes.forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n')); });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) { var on = b.getAttribute('data-lang') === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    applyFilter(); renderStage(false); renderLT();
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
     8. DETAILS
     ========================================================= */
  document.querySelectorAll('.more').forEach(function (btn, i) {
    var det = btn.nextElementSibling;
    function set(o) { det.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    set(i === 0);
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  });

  /* =========================================================
     9. GALLERY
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
     10. DASHBOARD TABS + GROWTH WALK (invented data)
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
     11. SCROLL: progress bar, active nav, reveal
     ========================================================= */
  var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
  var sections = ['journey', 'how', 'skills', 'career', 'projects', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
    var cur = ''; sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
    links.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  document.getElementById('year').textContent = new Date().getFullYear();
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.06 });
    rev.forEach(function (e) { io.observe(e); });
  } else { rev.forEach(function (e) { e.classList.add('in'); }); }

  var start = 'en';
  try { var saved = localStorage.getItem('gs-lang'), nav = (navigator.language || 'en').slice(0, 2); start = saved || (T[nav] ? nav : 'en'); } catch (e) {}
  setLang(start); gUpdate(); onScroll();
})();
