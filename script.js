(function () {
  'use strict';

  /* ---------- Translations (EN is read from the HTML) ---------- */
  var T = {
    it: {
      'nav.about':'Profilo','nav.experience':'Esperienza','nav.projects':'Progetti','nav.education':'Formazione','nav.beyond':'Oltre il lavoro','nav.contact':'Contatti',
      'hero.eyebrow':'Business Planning · Inventory · Pianificazione con l\u2019AI',
      'hero.lead':'Trasformo piani complessi in decisioni chiare. Collego domanda dei consumatori, obiettivi finanziari e salute dell\u2019inventario \u2013 e costruisco strumenti basati sull\u2019AI che aiutano i leader a decidere più in fretta.',
      'hero.location':'Amsterdam, Paesi Bassi','cta.cv':'Scarica il CV','cta.contact':'Contattami',
      'stat.1':'portafoglio di inventario EMEA guidato','stat.2':'inventario in eccesso, servizio mantenuto','stat.3':'lead time su un programma football critico','stat.4':'tra Nike e Converse EMEA',
      'about.title':'Cosa porto',
      'about.1.t':'Visione end-to-end della pianificazione','about.1.p':'Dalla supply e dall\u2019inventario fino al business plan: vedo come una decisione su domanda, capacità o allocazione impatta ricavi, margine e inventario.',
      'about.2.t':'Dal reporting alle decisioni','about.2.p':'Traduco i movimenti del piano in raccomandazioni, trade-off e azioni chiare per il senior leadership.',
      'about.3.t':'L\u2019AI come leva di pianificazione','about.3.p':'Progetto e costruisco io stesso strumenti digitali \u2013 dashboard, automazioni e app \u2013 per eliminare lavoro manuale e accelerare gli insight.',
      'about.4.t':'Allineamento senza autorità formale','about.4.p':'Porto Finance, Sales, Assortment Planning, Inventory e i team Global su un unico piano e un\u2019unica serie di priorità.',
      'exp.title':'Esperienza','tag.stretch':'Stretch','ui.details':'Dettagli',
      'exp.1.when':'ago 2026 \u2013 oggi','exp.2.when':'ott 2023 \u2013 lug 2026','exp.3.when':'set 2022 \u2013 ott 2023','exp.4.when':'lug 2021 \u2013 set 2022','exp.5.when':'set 2018 \u2013 lug 2021','exp.6.when':'set 2017 \u2013 set 2018','exp.7.when':'mar 2017 \u2013 ago 2017',
      'exp.1.s':'Responsabile del Business Plan EMEA Football tra Sport e Marketplace.',
      'exp.1.b1':'Bilancio ricavi, margine, inventario e produttività tra le stagioni.',
      'exp.1.b2':'Ho progettato e costruito una dashboard per il leadership basata sull\u2019AI che riunisce performance multi-stagione, evoluzione del piano, rischi e opportunità in un\u2019unica vista \u2013 spostando le review dal reporting alle decisioni.',
      'exp.1.b3':'Traduco movimenti complessi del piano in raccomandazioni, trade-off e azioni chiare per il senior leadership.',
      'exp.1.b4':'Guido l\u2019allineamento senza autorità formale tra Finance, Sales, Assortment Planning, Inventory e team Global.',
      'exp.2.s':'Ho trasformato domanda, vincoli e priorità in decisioni chiare di supply e inventario per EMEA Football.',
      'exp.2.b1':'Ho guidato i trade-off stagionali tra ricavi, inventario e capacità, influenzando allocazione e sourcing globali per 8 grandi club.',
      'exp.2.b2':'Ho ridisegnato il programma football responsive più critico di Nike, riducendo il lead time di consegna di 4 mesi e ricostruendo la fiducia dei partner.',
      'exp.2.b3':'Ho sviluppato un Buy Sign-Off Report adottato da 40 planner per ridurre gli acquisti in eccesso e velocizzare le decisioni.',
      'exp.2.b4':'Ho esteso l\u2019uso di strumenti AI e automazioni; ho fatto coaching ai planner su analytics, storytelling e qualità delle decisioni.',
      'exp.3.s':'Ho guidato la strategia di inventario EMEA e il ritmo operativo, collegando i segnali di performance a decisioni più nette.',
      'exp.3.b1':'Ho guidato la strategia di inventario EMEA su un portafoglio di $8,9 mld, riducendo l\u2019inventario in eccesso del 15% mantenendo il livello di servizio. Riconoscimento: Maxime Award.',
      'exp.3.b2':'Ho guidato iniziative di ottimizzazione dell\u2019inventario e di closeout allineate alle priorità finanziarie e di marketplace.',
      'exp.3.b3':'Ho condotto Business Review settimanali per un team di 50 persone, facendo emergere i rischi in anticipo e guidando le azioni correttive.',
      'exp.3.b4':'Ho guidato Development Days su comunicazione e feedback; il team ha ottenuto il 97% nella survey annuale di engagement.',
      'exp.4.s':'Ho pianificato collaborazioni premium e lanci ad alta domanda in EMEA, bilanciando scarsità, velocità ed esecuzione.',
      'exp.4.b1':'Ho trasformato l\u2019ambizione commerciale in decisioni di allocazione e capacità per Off-White e Travis Scott in EMEA, accelerando il sell-through della prima settimana.',
      'exp.4.b2':'Ho costruito un template Excel collegato ai dati SAP, migliorando l\u2019accuratezza degli acquisti e riducendo il lavoro manuale.',
      'exp.5.s':'Ho guidato le operazioni di inventario Converse, unendo leadership del team, controllo e risposta più rapida della supply.',
      'exp.5.b1':'Ho guidato un team di 5 persone come interim manager su ~20M di unità e ~$800M di ricavi.',
      'exp.5.b2':'Ho guidato il programma Read &amp; React per Chuck Taylor, abilitando una supply a lead time ridotto.',
      'exp.5.b3':'Ho creato un coverage report adottato da oltre 500 utenti in EMEA.',
      'exp.6.s':'Ho gestito il flusso inbound dalle fonti globali al centro logistico europeo.',
      'exp.6.b1':'Responsabile del flusso inbound Converse EMEA via nave e via aerea.',
      'exp.6.b2':'Ho gestito la comunicazione con i partner 3PL nelle Monthly Business Review.',
      'exp.7.s':'Dove tutto è iniziato: flusso ordini, allineamento con gli stakeholder e servizio al mercato.',
      'proj.title':'Progetti digitali','proj.dash.eyebrow':'Automazione della pianificazione · costruita con l\u2019AI','proj.dash.t':'Dashboard di pianificazione per il leadership',
      'proj.dash.p':'Le review mensili del piano si basavano su export manuali e slide. Ho costruito una vista interattiva e riutilizzabile di performance multi-stagione, evoluzione del piano, rischi e opportunità \u2013 così le review partono dalle decisioni, non dal reporting.',
      'mock.tab1':'Executive Summary','mock.tab2':'Growth Walk','mock.tab3':'Rischi e opportunità',
      'mock.k1':'Ricavi vs target','mock.k2':'Ricavi vs anno scorso','mock.k3':'Variazione vs piano precedente','mock.k4':'Margine vs target',
      'mock.ly':'Anno scorso','mock.op':'Piano attuale','mock.w1':'Piano prec.','mock.w5':'Piano attuale',
      'mock.walknote':'Indicizzato al piano precedente = 100. Mostra quali aree di prodotto guidano la variazione tra una submission e l\u2019altra.',
      'mock.r1':'Domanda per un grande torneo sopra il piano \u2013 upside se la capacità è assicurata in anticipo','mock.r2':'Nuovi asset per le squadre in lancio durante la stagione','mock.r3':'Partner wholesale che taglia gli ordini futuri','mock.r4':'Consegne in ritardo che spostano ricavi alla stagione successiva',
      'mock.ronote':'Ogni rischio e opportunità è quantificato e collegato a un responsabile e a un\u2019azione.','mock.disc':'Mock-up illustrativo \u2013 numeri inventati, nessun dato aziendale.',
      'proj.voc.eyebrow':'Costruita end-to-end con l\u2019AI','proj.voc.t':'Vocabulist \u2013 app per imparare l\u2019olandese',
      'proj.voc.p':'Ho costruito l\u2019app che mi serviva per imparare l\u2019olandese: un dataset bilingue validato di 5.000 parole, difficoltà adattiva, definizioni ed esercizi sui verbi irregolari, con un modo per segnalare errori di traduzione.',
      'proj.voc.cta':'Provala \u2192',
      'edu.title':'Formazione e prime esperienze','edu.full':'Pieni voti','early.title':'Prima di Nike',
      'early.1':'Ho progettato il layout di un nuovo reparto produttivo, poi approvato da BMW come benchmark di best practice; ho migliorato takt time e tempi morti.',
      'early.2':'Ho analizzato le performance logistiche e di qualità del servizio per supportare le decisioni operative \u2013 il mio primo legame tra dati e decisioni.',
      'skills.title':'Strumenti e lingue','skills.ai':'Copilot e strumenti AI',
      'lang.it':'Italiano \u2013 madrelingua','lang.en':'Inglese \u2013 fluente','lang.es':'Spagnolo \u2013 fluente','lang.nl':'Olandese \u2013 base',
      'beyond.title':'Oltre la scrivania',
      'b.1.t':'Maratona','b.1.p':'Ritmo, pianificazione e non mollare quando diventa dura.',
      'b.2.t':'Capitano di futsal','b.2.s':'Campione su 120 squadre','b.2.p':'Competitivo, prima la squadra, sempre alla ricerca della giocata vincente.',
      'b.3.t':'Scacchi','b.3.p':'Pazienza, pensiero a lungo termine e il costo delle decisioni reattive.',
      'b.4.t':'Surf','b.4.s':'Leggere le onde, adattarsi in fretta','b.4.p':'Leggere condizioni imprevedibili e reagire in tempo reale \u2013 non così diverso dai mercati volatili.',
      'b.5.t':'Chitarra','b.5.s':'Valvola creativa','b.5.p':'Struttura e creatività in parti uguali.',
      'b.6.t':'Costruisco con l\u2019AI','b.6.s':'Macro · agenti · app · questo sito','b.6.p':'Non sono uno sviluppatore di mestiere, ma costruisco con l\u2019AI ogni settimana. Basta la curiosità.',
      'contact.title':'Parliamone','contact.p':'Aperto a conversazioni su business planning, S&amp;OP e AI nella pianificazione.',
      'footer.built':'Progettato e costruito con l\u2019AI'
    },
    es: {
      'nav.about':'Perfil','nav.experience':'Experiencia','nav.projects':'Proyectos','nav.education':'Formación','nav.beyond':'Más allá','nav.contact':'Contacto',
      'hero.eyebrow':'Business Planning · Inventario · Planificación con IA',
      'hero.lead':'Convierto planes complejos en decisiones claras. Conecto la demanda del consumidor, los objetivos financieros y la salud del inventario \u2013 y construyo herramientas con IA que ayudan a los líderes a decidir más rápido.',
      'hero.location':'Ámsterdam, Países Bajos','cta.cv':'Descargar CV','cta.contact':'Contactar',
      'stat.1':'cartera de inventario EMEA liderada','stat.2':'exceso de inventario, manteniendo el servicio','stat.3':'lead time en un programa de fútbol crítico','stat.4':'entre Nike y Converse EMEA',
      'about.title':'Qué aporto',
      'about.1.t':'Visión end-to-end de la planificación','about.1.p':'Del suministro y el inventario al business plan: veo cómo una decisión de demanda, capacidad o asignación impacta en ingresos, margen e inventario.',
      'about.2.t':'Del reporting a las decisiones','about.2.p':'Traduzco los movimientos del plan en recomendaciones, trade-offs y acciones claras para la alta dirección.',
      'about.3.t':'La IA como palanca de planificación','about.3.p':'Diseño y construyo yo mismo herramientas digitales \u2013 dashboards, automatizaciones y apps \u2013 para eliminar trabajo manual y acelerar los insights.',
      'about.4.t':'Alineación sin autoridad formal','about.4.p':'Llevo a Finance, Sales, Assortment Planning, Inventory y a los equipos globales a un único plan y un único conjunto de prioridades.',
      'exp.title':'Experiencia','tag.stretch':'Stretch','ui.details':'Detalles',
      'exp.1.when':'ago 2026 \u2013 actualidad','exp.2.when':'oct 2023 \u2013 jul 2026','exp.3.when':'sep 2022 \u2013 oct 2023','exp.4.when':'jul 2021 \u2013 sep 2022','exp.5.when':'sep 2018 \u2013 jul 2021','exp.6.when':'sep 2017 \u2013 sep 2018','exp.7.when':'mar 2017 \u2013 ago 2017',
      'exp.1.s':'Responsable del Business Plan de EMEA Football entre Sport y Marketplace.',
      'exp.1.b1':'Equilibro ingresos, margen, inventario y productividad entre temporadas.',
      'exp.1.b2':'Diseñé y construí un dashboard con IA para la dirección que reúne el rendimiento multitemporada, la evolución del plan, los riesgos y las oportunidades en una sola vista \u2013 pasando las revisiones del reporting a las decisiones.',
      'exp.1.b3':'Traduzco movimientos complejos del plan en recomendaciones, trade-offs y acciones claras para la alta dirección.',
      'exp.1.b4':'Impulso la alineación sin autoridad formal entre Finance, Sales, Assortment Planning, Inventory y los equipos globales.',
      'exp.2.s':'Convertí demanda, restricciones y prioridades en decisiones claras de suministro e inventario para EMEA Football.',
      'exp.2.b1':'Lideré los trade-offs de temporada entre ingresos, inventario y capacidad, influyendo en la asignación y el sourcing globales para 8 grandes clubes.',
      'exp.2.b2':'Rediseñé el programa de fútbol responsive más crítico de Nike, reduciendo el lead time de entrega en 4 meses y recuperando la confianza de los partners.',
      'exp.2.b3':'Desarrollé un Buy Sign-Off Report adoptado por 40 planners para reducir las compras en exceso y acelerar las decisiones.',
      'exp.2.b4':'Escalé herramientas con IA y automatizaciones; formé a planners en analytics, storytelling y calidad de las decisiones.',
      'exp.3.s':'Lideré la estrategia de inventario de EMEA y el ritmo operativo, conectando las señales de rendimiento con decisiones más claras.',
      'exp.3.b1':'Lideré la estrategia de inventario de EMEA sobre una cartera de 8.900 M$, reduciendo el exceso de inventario un 15% manteniendo el servicio. Reconocido con el Maxime Award.',
      'exp.3.b2':'Lideré iniciativas de optimización de inventario y closeout alineadas con las prioridades financieras y de mercado.',
      'exp.3.b3':'Dirigí las Business Reviews semanales de un equipo de 50 personas, anticipando riesgos e impulsando acciones correctivas.',
      'exp.3.b4':'Lideré Development Days sobre comunicación y feedback; el equipo obtuvo un 97% en la encuesta anual de engagement.',
      'exp.4.s':'Planifiqué colaboraciones premium y lanzamientos de alta demanda en EMEA, equilibrando escasez, velocidad y ejecución.',
      'exp.4.b1':'Convertí la ambición comercial en decisiones de asignación y capacidad para Off-White y Travis Scott en EMEA, acelerando el sell-through de la primera semana.',
      'exp.4.b2':'Construí una plantilla de Excel conectada a datos de SAP, mejorando la precisión de compra y reduciendo el trabajo manual.',
      'exp.5.s':'Lideré las operaciones de inventario de Converse, combinando liderazgo de equipo, control y una respuesta de suministro más rápida.',
      'exp.5.b1':'Lideré un equipo de 5 personas como manager interino, con ~20M de unidades y ~800 M$ de ingresos.',
      'exp.5.b2':'Impulsé el programa Read &amp; React para Chuck Taylor, habilitando un suministro con lead time corto.',
      'exp.5.b3':'Creé un informe de cobertura adoptado por más de 500 usuarios en EMEA.',
      'exp.6.s':'Gestioné el flujo inbound desde los orígenes globales hasta el centro logístico europeo.',
      'exp.6.b1':'Responsable del flujo inbound de Converse EMEA por barco y por avión.',
      'exp.6.b2':'Lideré la comunicación con los partners 3PL en las Monthly Business Reviews.',
      'exp.7.s':'Donde empezó todo: flujo de pedidos, alineación con stakeholders y servicio al mercado.',
      'proj.title':'Proyectos digitales','proj.dash.eyebrow':'Automatización de la planificación · hecha con IA','proj.dash.t':'Dashboard de planificación para la dirección',
      'proj.dash.p':'Las revisiones mensuales del plan dependían de exportaciones manuales y slides. Construí una vista interactiva y reutilizable del rendimiento multitemporada, la evolución del plan, los riesgos y las oportunidades \u2013 para que las revisiones empiecen por las decisiones, no por el reporting.',
      'mock.tab1':'Executive Summary','mock.tab2':'Growth Walk','mock.tab3':'Riesgos y oportunidades',
      'mock.k1':'Ingresos vs objetivo','mock.k2':'Ingresos vs año anterior','mock.k3':'Cambio vs plan anterior','mock.k4':'Margen vs objetivo',
      'mock.ly':'Año anterior','mock.op':'Plan actual','mock.w1':'Plan anterior','mock.w5':'Plan actual',
      'mock.walknote':'Indexado al plan anterior = 100. Muestra qué áreas de producto impulsan el cambio entre entregas del plan.',
      'mock.r1':'Demanda de un gran torneo por encima del plan \u2013 upside si se asegura la capacidad a tiempo','mock.r2':'Nuevos productos para equipos lanzándose durante la temporada','mock.r3':'Un partner mayorista recortando pedidos futuros','mock.r4':'Entregas tardías que desplazan ingresos a la siguiente temporada',
      'mock.ronote':'Cada riesgo y oportunidad está cuantificado y vinculado a un responsable y a una acción.','mock.disc':'Mock-up ilustrativo \u2013 cifras inventadas, sin datos de la empresa.',
      'proj.voc.eyebrow':'Construida de principio a fin con IA','proj.voc.t':'Vocabulist \u2013 app para aprender neerlandés',
      'proj.voc.p':'Construí la app que necesitaba para aprender neerlandés: un dataset bilingüe validado de 5.000 palabras, dificultad adaptativa, definiciones y práctica de verbos irregulares, con una forma de reportar errores de traducción.',
      'proj.voc.cta':'Pruébala \u2192',
      'edu.title':'Formación y primeras experiencias','edu.full':'Máxima calificación','early.title':'Antes de Nike',
      'early.1':'Diseñé la distribución de un nuevo departamento de producción, aprobada después por BMW como referencia de buenas prácticas; mejoré el takt time y los tiempos muertos.',
      'early.2':'Analicé el rendimiento logístico y de calidad de servicio para apoyar decisiones operativas \u2013 mi primer vínculo entre datos y decisiones.',
      'skills.title':'Herramientas e idiomas','skills.ai':'Copilot y herramientas de IA',
      'lang.it':'Italiano \u2013 nativo','lang.en':'Inglés \u2013 fluido','lang.es':'Español \u2013 fluido','lang.nl':'Neerlandés \u2013 básico',
      'beyond.title':'Más allá del escritorio',
      'b.1.t':'Maratón','b.1.p':'Ritmo, planificación y no rendirse cuando se pone difícil.',
      'b.2.t':'Capitán de fútbol sala','b.2.s':'Campeón entre 120 equipos','b.2.p':'Competitivo, el equipo primero, siempre buscando la jugada ganadora.',
      'b.3.t':'Ajedrez','b.3.p':'Paciencia, visión a largo plazo y el coste de las decisiones reactivas.',
      'b.4.t':'Surf','b.4.s':'Leer las olas, adaptarse rápido','b.4.p':'Leer condiciones impredecibles y reaccionar en tiempo real \u2013 no tan distinto de los mercados volátiles.',
      'b.5.t':'Guitarra','b.5.s':'Válvula creativa','b.5.p':'Estructura y creatividad a partes iguales.',
      'b.6.t':'Construyo con IA','b.6.s':'Macros · agentes · apps · esta web','b.6.p':'No soy desarrollador de profesión, pero construyo con IA cada semana. La curiosidad es el único requisito.',
      'contact.title':'Hablemos','contact.p':'Abierto a conversar sobre business planning, S&amp;OP e IA en la planificación.',
      'footer.built':'Diseñado y construido con IA'
    }
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  T.en = {};
  nodes.forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in T.en)) T.en[k] = el.innerHTML;
  });

  function setLang(lang) {
    if (!T[lang]) lang = 'en';
    var dict = T[lang];
    nodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = dict[k] !== undefined ? dict[k] : T.en[k];
      if (el instanceof SVGElement) el.textContent = v; else el.innerHTML = v;
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('gs-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  var startLang = 'en';
  try {
    startLang = localStorage.getItem('gs-lang') ||
      ((navigator.language || 'en').slice(0, 2) in T ? (navigator.language || 'en').slice(0, 2) : 'en');
  } catch (e) {}
  setLang(startLang);

  /* ---------- Theme ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('gs-theme', next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('hamburger');
  var links = document.getElementById('nav-links');
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- Details toggles ---------- */
  document.querySelectorAll('.toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var list = btn.nextElementSibling;
      var open = list.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ---------- Dashboard mock tabs ---------- */
  document.querySelectorAll('.mock-tabs button').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var mock = tab.closest('.mock');
      mock.querySelectorAll('.mock-tabs button').forEach(function (t) { t.classList.toggle('active', t === tab); });
      mock.querySelectorAll('.mock-view').forEach(function (v) { v.classList.toggle('active', v.id === tab.getAttribute('data-view')); });
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  var sections = ['about', 'experience', 'projects', 'education', 'beyond', 'contact']
    .map(function (id) { return document.getElementById(id); }).filter(Boolean);
  window.addEventListener('scroll', function () {
    var cur = '';
    sections.forEach(function (s) { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
    links.querySelectorAll('a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }, { passive: true });

  /* ---------- Reveal + year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach(function (e) { io.observe(e); });
})();
