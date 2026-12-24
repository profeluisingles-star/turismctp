import { EXTENDED_IMAGES } from './curriculum';
import { GRADE11_U12_SUBTOPICS } from './grade11SubtopicsU12';
import type { ExtendedSubtopicData } from './unit2SubtopicsData';

export const GRADE11_U34_SUBTOPICS: Record<'t15' | 't16' | 't17', ExtendedSubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 3 · 3.1 CAUSES, EFFECTS & PREVENTION OF POLLUTION (5 H · JUN W3–AUG W2)
  // ═══════════════════════════════════════════════════════════════════════════
  t15: {
    id: 't15',
    grade: 11,
    unitId: 'g11-u3',
    unitNumber: 3,
    prefix: 'g11t15',
    number: '3.1',
    hours: 5,
    pacing: 'JUN W3–AUG W2',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Pollution Prevention',
    title: 'Causes, Effects & Prevention of Pollution',
    titleEs: 'Causas, Efectos y Prevención de la Contaminación',
    subtitle:
      'Explain water, air, plastic, and noise pollution in rural tourism zones, analyze their impact on wildlife, and recommend practical hotel & visitor prevention steps.',
    image: EXTENDED_IMAGES.g11EcoStation,
    imageAlt: 'Eco-lodge recycling and composting station surrounded by lush green rainforest',
    achievements: [
      'Students describe causes and effects and measures of prevention about pollution.',
      'Students use variety communication exchanges to solve a problem.',
      'Students review procedures, work instructions and make recommendations.',
      'Students analyze and troubleshoot process related to problems.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Sources & Effects of Tourism Pollution',
        focus: 'Hours 1–2: Single-use plastics, wastewater, vehicle emissions, littering, and how they affect rivers, turtles, and air quality.',
        activity: 'Study Pollution & Waste vocab, play Memory Match, and sort items in the Eco-Lodge Waste Sorter Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Prevention Procedures & Eco-Audits',
        focus: 'Hours 3–4: Refillable glass stations, color-coded recycling, composting, solar water heating, greywater, and troubleshooting contamination.',
        activity: 'Practice both eco-policy dialogues, read the Zero-Plastic Lodge passage, and train with Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Recommendations & Evaluation',
        focus: 'Hour 5: Advising hotel managers and guests politely using cause/effect connectors and first conditionals.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Eco-Action Plan Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Cause/Effect Connectors & First Conditional',
    grammarRule:
      'Link problems to results with “because / therefore / as a result” and promote solutions with “If + present, will + verb” (“If we ban straws, rivers will stay cleaner.”).',
    grammarExamples: [
      'Single-use plastic harms sea turtles; therefore, we provide refillable glass bottles.',
      'As a result of composting kitchen scraps, landfill waste dropped by half.',
      'If every guest sorts recycling properly, our lodge will cut pollution significantly.',
    ],
    vocabCategories: ['Causes & Types', 'Effects & Risk', 'Prevention & Action'],
    vocab: [
      { id: 'g11t15-c0', category: 'Causes & Types', en: 'single-use plastic', es: 'plástico de un solo uso', example: 'Avoid single-use plastic straws and water bottles.', exampleEs: 'Evite pajillas y botellas desechables.' },
      { id: 'g11t15-c1', category: 'Causes & Types', en: 'littering', es: 'botar basura', example: 'Littering ruins scenic trails and poisons animals.', exampleEs: 'Botar basura arruina senderos y fauna.' },
      { id: 'g11t15-c2', category: 'Causes & Types', en: 'exhaust emissions', es: 'emisiones de escape', example: 'Shared shuttles cut vehicle exhaust emissions.', exampleEs: 'Traslados compartidos bajan emisiones.' },
      { id: 'g11t15-c3', category: 'Causes & Types', en: 'chemical runoff', es: 'escorrentía química', example: 'Harsh soaps create chemical runoff in rivers.', exampleEs: 'Jabones fuertes contaminan ríos.' },
      { id: 'g11t15-c4', category: 'Causes & Types', en: 'noise pollution', es: 'contaminación sónica', example: 'Quiet hours reduce noise pollution for forest birds.', exampleEs: 'Horas de silencio reducen ruido.' },
      { id: 'g11t15-c5', category: 'Causes & Types', en: 'food waste', es: 'desperdicio de alimentos', example: 'Proper portions dramatically reduce food waste.', exampleEs: 'Porciones justas bajan el desperdicio.' },

      { id: 'g11t15-e0', category: 'Effects & Risk', en: 'carbon footprint', es: 'huella de carbono', example: 'Solar panels shrink a hotel’s carbon footprint.', exampleEs: 'Paneles solares bajan la huella de carbono.' },
      { id: 'g11t15-e1', category: 'Effects & Risk', en: 'microplastics', es: 'microplásticos', example: 'Broken bags turn into dangerous microplastics.', exampleEs: 'Bolsas rotas se vuelven microplásticos.' },
      { id: 'g11t15-e2', category: 'Effects & Risk', en: 'landfill', es: 'relleno sanitario', example: 'Sorting waste keeps recyclables out of the landfill.', exampleEs: 'Separar evita llenar el relleno sanitario.' },
      { id: 'g11t15-e3', category: 'Effects & Risk', en: 'habitat loss', es: 'pérdida de hábitat', example: 'Untreated water drives river habitat loss.', exampleEs: 'Aguas sucias causan pérdida de hábitat.' },
      { id: 'g11t15-e4', category: 'Effects & Risk', en: 'marine life', es: 'vida marina', example: 'Plastic debris threatens sea turtles and marine life.', exampleEs: 'El plástico amenaza la vida marina.' },
      { id: 'g11t15-e5', category: 'Effects & Risk', en: 'soil erosion', es: 'erosión del suelo', example: 'Native trees prevent hillside soil erosion.', exampleEs: 'Árboles nativos previenen erosión.' },

      { id: 'g11t15-p0', category: 'Prevention & Action', en: 'recycling station', es: 'estación de reciclaje', example: 'Check the bilingual labels at our recycling station.', exampleEs: 'Revise los rótulos bilingües al reciclar.' },
      { id: 'g11t15-p1', category: 'Prevention & Action', en: 'composting', es: 'compostaje', example: 'Fruit peels go straight into garden composting.', exampleEs: 'Cáscaras van directo al compostaje.' },
      { id: 'g11t15-p2', category: 'Prevention & Action', en: 'greywater', es: 'aguas grises', example: 'Filtered greywater safely irrigates garden beds.', exampleEs: 'Aguas grises filtradas riegan jardines.' },
      { id: 'g11t15-p3', category: 'Prevention & Action', en: 'refill station', es: 'estación de recarga', example: 'Use our cold filtered refill station anytime.', exampleEs: 'Use nuestra estación de agua filtrada.' },
      { id: 'g11t15-p4', category: 'Prevention & Action', en: 'biodegradable soap', es: 'jabón biodegradable', example: 'Every cabin stocks gentle biodegradable soap.', exampleEs: 'Cada cabaña incluye jabón biodegradable.' },
      { id: 'g11t15-p5', category: 'Prevention & Action', en: 'leave no trace', es: 'no dejar rastro', example: 'Pack out every wrapper to leave no trace.', exampleEs: 'Lleve sus empaques para no dejar rastro.' },
    ],
    dialogues: [
      {
        id: 't15-d1',
        title: 'Troubleshooting a Contaminated Bin',
        setting: 'Lodge Kitchen · Recycling Check',
        lines: [
          { speaker: 'Supervisor', role: 'staff', text: 'Look — greasy pizza boxes were tossed into the paper recycling bin. As a result, the whole batch can be rejected.', es: 'Pusieron cajas grasosas en papel; podrían rechazar todo el lote.' },
          { speaker: 'Staff', role: 'guest', text: 'Thanks for catching that! I will move greasy cardboard to compost or general waste and add a picture label so guests see the rule clearly.', es: '¡Gracias por avisar! Lo separo y pondré rótulo con dibujo para que sea claro.' },
        ],
      },
      {
        id: 't15-d2',
        title: 'Explaining No-Plastic Policy to Guests',
        setting: 'Lobby Refill Station',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Where can I buy disposable plastic water bottles?', es: '¿Dónde compro botellas plásticas desechables?' },
          { speaker: 'Staff', role: 'staff', text: 'We banned single-use plastic to protect Lake Arenal! Please enjoy this complimentary reusable bottle and refill it here for free.', es: 'Eliminamos plástico desechable para proteger el lago. Use esta botella reutilizable gratis.' },
        ],
      },
    ],
    reading: {
      title: 'Small Daily Fixes That Stop Big Tourism Pollution',
      passage:
        'Pollution rarely begins with one giant disaster — it grows from thousands of small daily habits. Disposable straws wash into rivers, harsh soaps harm frogs, and idling vans fill quiet valleys with exhaust. Fortunately, rural lodges can reverse that damage quickly. Replacing plastic bottles with chilled refill stations, turning kitchen peels into garden compost, using biodegradable soap, and teaching guests to leave no trace cut waste immediately while inspiring travelers to take greener habits home.',
      questions: [
        { id: 't15r-1', prompt: 'What replaces disposable plastic water bottles at eco-lodges?', options: ['Chilled glass refill stations', 'More plastic crates', 'Throwing cans in lakes'], answerIndex: 0 },
        { id: 't15r-2', prompt: 'What happens to kitchen fruit peels at a sustainable lodge?', options: ['They become garden compost', 'They get burned on trails', 'They go in glass bins'], answerIndex: 0 },
        { id: 't15r-3', prompt: 'Which soap protects local rivers and frogs best?', options: ['Biodegradable soap', 'Industrial bleach', 'Motor oil'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t15q-1', category: 'Waste', prompt: 'Converting fruit peels and coffee grounds into rich soil is:', options: ['Composting', 'Littering', 'Burning'], answerIndex: 0, explanation: 'Composting recycles organic waste naturally.' },
      { id: 'g11t15q-2', category: 'Water', prompt: 'Filtered sink and shower water reused to irrigate plants is:', options: ['Greywater', 'Oil spill', 'Acid rain'], answerIndex: 0, explanation: 'Greywater saves clean drinking water.' },
      { id: 'g11t15q-3', category: 'Troubleshooting', prompt: 'What spoils an entire paper-recycling bin?', options: ['Greasy food-soaked cardboard', 'Clean dry magazines', 'Blank notebooks'], answerIndex: 0, explanation: 'Grease prevents paper fibers from recycling.' },
      { id: 'g11t15q-4', category: 'Principle', prompt: '“Leave no trace” reminds visitors to:', options: ['Pack out all wrappers and stay on trails', 'Leave snacks for monkeys', 'Carve names on bark'], answerIndex: 0, explanation: 'Keep nature exactly as found.' },
      { id: 'g11t15q-5', category: 'Air', prompt: 'How can tour groups lower vehicle exhaust emissions?', options: ['Share one shuttle instead of five private cars', 'Idle engines all afternoon', 'Rev loudly'], answerIndex: 0, explanation: 'Shared transit cuts emissions per traveler.' },
      { id: 'g11t15q-6', category: 'Grammar', prompt: 'If hotels stop using plastic straws, oceans ___ stay cleaner.', options: ['will', 'was', 'did'], answerIndex: 0, explanation: 'First conditional: if + present, will + verb.' },
      { id: 'g11t15q-7', category: 'Plastic', prompt: 'Tiny fragments created when plastic breaks down are:', options: ['Microplastics', 'Sandcastles', 'Seeds'], answerIndex: 0, explanation: 'Microplastics enter fish and rivers.' },
      { id: 'g11t15q-8', category: 'Connectors', prompt: 'Plastic harms turtles; ___, we switched to bamboo straws.', options: ['therefore', 'yesterday', 'unless'], answerIndex: 0, explanation: '“therefore” links cause to resulting action.' },
    ],
    simulations: [
      {
        id: 'g11t15s-1',
        context: 'Trash Spotted on Trail',
        guestLine: '“Someone dropped a plastic soda bottle beside the waterfall overlook.”',
        options: [
          { label: 'Thank you for pointing it out — I will pick it up safely and recycle it at our lodge station.', feedback: 'Models active stewardship and care!', isCorrect: true },
          { label: 'Leave it there forever.', feedback: 'Contributes to plastic pollution.', isCorrect: false },
          { label: 'Toss it down the cliff.', feedback: 'Worsens pollution.', isCorrect: false },
        ],
      },
      {
        id: 'g11t15s-2',
        context: 'Kitchen Soap Check',
        guestLine: '“Can we dump regular strong bleach straight into the garden drain?”',
        options: [
          { label: 'No — strong bleach contaminates greywater and soil. Let’s switch to our approved biodegradable cleaner.', feedback: 'Smart troubleshooting protecting local ecosystems.', isCorrect: true },
          { label: 'Yes, pour extra!', feedback: 'Poisons groundwater and plants.', isCorrect: false },
          { label: 'Pour it in the river.', feedback: 'Illegal and destructive.', isCorrect: false },
        ],
      },
      {
        id: 'g11t15s-3',
        context: 'Guest Suggestion',
        guestLine: '“Guests keep mixing cans and trash because the bin labels are tiny.”',
        options: [
          { label: 'Great recommendation! Let’s add large bilingual labels with icons above every bin today.', feedback: 'Practical prevention fix solving the root cause!', isCorrect: true },
          { label: 'Remove all bins.', feedback: 'Causes widespread littering.', isCorrect: false },
          { label: 'Blame guests.', feedback: 'Unhelpful.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a 2-Cause, 2-Solution Eco-Action Plan',
      instructions: 'Write 40–65 words identifying two pollution causes in a rural tourist zone, explaining their effect, and recommending two prevention actions using “therefore” and “if… will”.',
      minWords: 40,
      maxWords: 65,
      starters: ['One major cause of pollution is', 'As a result,', 'Therefore, our lodge recommends', 'If every guest follows this habit,'],
      placeholder: 'One major cause of pollution near lakes and trails is single-use plastic…',
      checklist: ['Names 2 pollution causes', 'Explains environmental effect', 'Recommends 2 clear fixes', 'Uses “therefore” or “if… will”'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 3 · 3.2 LOCAL & INTERNATIONAL AGREEMENTS (5 H · AUG W2–SEP W2)
  // ═══════════════════════════════════════════════════════════════════════════
  t16: {
    id: 't16',
    grade: 11,
    unitId: 'g11-u3',
    unitNumber: 3,
    prefix: 'g11t16',
    number: '3.2',
    hours: 5,
    pacing: 'AUG W2–SEP W2',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Agreements & Seals',
    title: 'Local & International Environmental Agreements',
    titleEs: 'Acuerdos Locales e Internacionales',
    subtitle:
      'Explain Costa Rica’s sustainability programs (CST, Bandera Azul Ecológica, SINAC) alongside global treaties (Paris Agreement, CITES, Ramsar) and gather guest feedback.',
    image: EXTENDED_IMAGES.heroLodge,
    imageAlt: 'Sustainable Costa Rican eco-lodge surrounded by protected green hills',
    achievements: [
      'Students be able to transfer information to different forms.',
      'Students choose a variety of possible alternatives to suit a demand / a complaint / an inquiry.',
      'Students ask for opinions, preferences, and desires.',
      'Students clarify and restate information as needed.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Costa Rica Seals & Global Treaties',
        focus: 'Hours 1–2: ICT CST Certification, Bandera Azul Ecológica, Carbon Neutrality, Paris Agreement, CITES, and Ramsar Wetlands.',
        activity: 'Study Agreements vocab, play Memory Match, and test matches in the Sustainability Seals & Treaty Matcher Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Restating Info & Asking Guest Opinions',
        focus: 'Hours 3–4: Summarizing treaty facts into simple English, clarifying acronyms (“In other words…”), and asking travelers about eco-preferences.',
        activity: 'Practice both agreement dialogues, read the Leading by Example passage, and run Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Green Tourism Advice & Evaluation',
        focus: 'Hour 5: Helping travelers choose certified lodges/tours and summarizing findings into clear bullets.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Eco-Summary Card Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Clarifying, Restating & Asking Preferences',
    grammarRule:
      'Simplify technical terms with “In other words… / That means…” and invite guest choices with “Would you prefer… / What eco-practices matter most to you?”',
    grammarExamples: [
      'CST measures sustainability; in other words, it rewards hotels that protect nature and local jobs.',
      'CITES bans trading endangered species — that means buying wild coral or shells is illegal.',
      'Would you prefer staying at a Bandera Azul lodge or joining a tree-planting morning?',
    ],
    vocabCategories: ['Local CR Programs', 'Global Treaties', 'Clarifying & Opinions'],
    vocab: [
      { id: 'g11t16-l0', category: 'Local CR Programs', en: 'CST certification', es: 'certificación CST', example: 'ICT awards CST certification to sustainable businesses.', exampleEs: 'El ICT otorga la certificación CST.' },
      { id: 'g11t16-l1', category: 'Local CR Programs', en: 'Bandera Azul Ecológica', es: 'Bandera Azul Ecológica', example: 'Communities earn Bandera Azul Ecológica for clean water.', exampleEs: 'Premia comunidades y playas limpias.' },
      { id: 'g11t16-l2', category: 'Local CR Programs', en: 'carbon neutral', es: 'carbono neutral', example: 'Costa Rica promotes carbon neutral hospitality.', exampleEs: 'Costa Rica impulsa hoteles carbono neutral.' },
      { id: 'g11t16-l3', category: 'Local CR Programs', en: 'renewable energy', es: 'energía renovable', example: 'Hydro and wind provide clean renewable energy.', exampleEs: 'Agua y viento producen energía limpia.' },
      { id: 'g11t16-l4', category: 'Local CR Programs', en: 'reforestation', es: 'reforestación', example: 'Local schools lead annual reforestation projects.', exampleEs: 'Escuelas lideran campañas de reforestación.' },
      { id: 'g11t16-l5', category: 'Local CR Programs', en: 'ICT', es: 'ICT (Instituto Costarricense de Turismo)', example: 'ICT sets national tourism sustainability standards.', exampleEs: 'El ICT fija normas de sostenibilidad.' },

      { id: 'g11t16-g0', category: 'Global Treaties', en: 'Paris Agreement', es: 'Acuerdo de París', example: 'The Paris Agreement unites nations against climate change.', exampleEs: 'Une países contra el cambio climático.' },
      { id: 'g11t16-g1', category: 'Global Treaties', en: 'CITES', es: 'CITES (especies amenazadas)', example: 'CITES blocks illegal trade in endangered wildlife.', exampleEs: 'Frena tráfico ilegal de especies.' },
      { id: 'g11t16-g2', category: 'Global Treaties', en: 'Ramsar Convention', es: 'Convención Ramsar', example: 'Ramsar protects wetlands of global importance.', exampleEs: 'Protege humedales de valor mundial.' },
      { id: 'g11t16-g3', category: 'Global Treaties', en: 'conservation treaty', es: 'tratado de conservación', example: 'Nations sign conservation treaties to protect reefs.', exampleEs: 'Países firman tratados para arrecifes.' },
      { id: 'g11t16-g4', category: 'Global Treaties', en: 'endangered species', es: 'especie en peligro', example: 'Sea turtles and macaws are protected endangered species.', exampleEs: 'Tortugas y lapas son especies protegidas.' },
      { id: 'g11t16-g5', category: 'Global Treaties', en: 'climate action', es: 'acción climática', example: 'Clean transport supports global climate action.', exampleEs: 'El transporte limpio apoya el clima.' },

      { id: 'g11t16-c0', category: 'Clarifying & Opinions', en: 'in other words', es: 'en otras palabras', example: 'In other words, your stay supports local conservation.', exampleEs: 'En otras palabras, su visita apoya conservación.' },
      { id: 'g11t16-c1', category: 'Clarifying & Opinions', en: 'eco-label', es: 'etiqueta ecológica', example: 'Look for a verified eco-label before booking.', exampleEs: 'Busque una etiqueta ecológica real.' },
      { id: 'g11t16-c2', category: 'Clarifying & Opinions', en: 'greenwashing', es: 'falsa sostenibilidad', example: 'Official audits prevent misleading greenwashing.', exampleEs: 'Auditorías evitan falsa sostenibilidad.' },
      { id: 'g11t16-c3', category: 'Clarifying & Opinions', en: 'preference', es: 'preferencia', example: 'What is your preference for eco-certified tours?', exampleEs: '¿Cuál es su preferencia en tours verdes?' },
      { id: 'g11t16-c4', category: 'Clarifying & Opinions', en: 'guest survey', es: 'encuesta de opinión', example: 'Our guest survey asks how we can stay greener.', exampleEs: 'La encuesta pregunta cómo ser más verdes.' },
      { id: 'g11t16-c5', category: 'Clarifying & Opinions', en: 'commitment', es: 'compromiso', example: 'Real awards prove long-term environmental commitment.', exampleEs: 'Premios reales prueban compromiso real.' },
    ],
    dialogues: [
      {
        id: 't16-d1',
        title: 'Clarifying CST & Bandera Azul Simply',
        setting: 'Reception Eco-Wall',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'What do “CST” and “Bandera Azul” on your wall actually mean?', es: '¿Qué significan “CST” y “Bandera Azul” en la pared?' },
          { speaker: 'Staff', role: 'staff', text: 'In other words, independent inspectors audit our water, waste, energy, and local hiring every year so our eco-promise is real — not just advertising!', es: 'En otras palabras, inspectores revisan agua, residuos, energía y empleo local cada año.' },
        ],
      },
      {
        id: 't16-d2',
        title: 'Asking Guest Eco-Preferences',
        setting: 'Tour Planning Desk',
        lines: [
          { speaker: 'Agent', role: 'staff', text: 'Would you prefer visiting a Ramsar-protected wetland by quiet boat or joining a CST coffee-farm tour?', es: '¿Prefieren visitar un humedal Ramsar en bote silencioso o una finca de café CST?' },
          { speaker: 'Guest', role: 'guest', text: 'We love birds, so the wetland boat sounds wonderful!', es: '¡Amamos las aves, el bote por el humedal suena genial!' },
        ],
      },
    ],
    reading: {
      title: 'How Costa Rica Turns Treaties Into Everyday Tourism',
      passage:
        'Global agreements like the Paris Agreement (climate action), CITES (stopping wildlife trade), and the Ramsar Convention (wetland protection) only succeed when local communities take daily action. In Costa Rica, ICT’s CST certification and the Bandera Azul Ecológica seal translate big promises into verified checklists — clean water, renewable energy, native trees, and fair local wages. For guides, restating these programs in plain language helps travelers pick genuine eco-experiences.',
      questions: [
        { id: 't16r-1', prompt: 'Which treaty stops illegal trade in endangered animals and coral?', options: ['CITES', 'Wi-Fi Act', 'Menu Code'], answerIndex: 0 },
        { id: 't16r-2', prompt: 'Which convention protects wetlands of international value?', options: ['Ramsar Convention', 'Bus Ticket Act', 'Coffee Club'], answerIndex: 0 },
        { id: 't16r-3', prompt: 'What prevents misleading “greenwashing” claims?', options: ['Independent audits like CST & Bandera Azul', 'Zero inspections', 'Fake green stickers'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t16q-1', category: 'Local CR', prompt: 'Which agency awards Costa Rica’s CST certification?', options: ['ICT', 'NBA', 'FIFA'], answerIndex: 0, explanation: 'Instituto Costarricense de Turismo.' },
      { id: 'g11t16q-2', category: 'Global', prompt: 'Which global treaty focuses on lowering warming & emissions?', options: ['Paris Agreement', 'Hotel Menu Plan', 'Exit Code'], answerIndex: 0, explanation: 'Paris Agreement targets climate warming.' },
      { id: 'g11t16q-3', category: 'Wildlife', prompt: 'CITES protects wildlife by stopping:', options: ['Illegal trade in endangered species', 'Guided birdwatching', 'Tree planting'], answerIndex: 0, explanation: 'Controls cross-border wildlife trade.' },
      { id: 'g11t16q-4', category: 'Wetlands', prompt: 'Palo Verde wetland is recognized under which convention?', options: ['Ramsar Convention', 'Soccer League', 'Fax Rules'], answerIndex: 0, explanation: 'Ramsar safeguards critical wetlands.' },
      { id: 'g11t16q-5', category: 'Ethics', prompt: 'Pretending to be eco-friendly without real action is called:', options: ['Greenwashing', 'Composting', 'Snorkeling'], answerIndex: 0, explanation: 'Audited seals stop greenwashing.' },
      { id: 'g11t16q-6', category: 'Language', prompt: 'Helpful phrase to simplify a technical acronym:', options: ['“In other words…”', '“Stop asking.”', '“Never mind.”'], answerIndex: 0, explanation: 'Restating builds guest understanding.' },
      { id: 'g11t16q-7', category: 'Energy', prompt: 'Solar, wind, and Lake Arenal hydro power are examples of:', options: ['Renewable energy', 'Coal', 'Plastic waste'], answerIndex: 0, explanation: 'Clean energy lowers carbon footprints.' },
      { id: 'g11t16q-8', category: 'Opinions', prompt: 'Polite way to ask a guest’s eco-tour preference:', options: ['“Would you prefer a wetland boat or a certified coffee farm?”', '“Pick fast.”', '“Go nowhere.”'], answerIndex: 0, explanation: 'Offers clear choices politely.' },
    ],
    simulations: [
      {
        id: 'g11t16s-1',
        context: 'Illegal Shell Souvenir',
        guestLine: '“Look at this wild sea turtle shell keychain at a street stand — can I pack it home?”',
        options: [
          { label: 'No — CITES and Costa Rican law protect endangered sea turtles, so buying or exporting shells is illegal.', feedback: 'Clear, accurate treaty enforcement!', isCorrect: true },
          { label: 'Sure, hide it in socks.', feedback: 'Illegal wildlife trafficking!', isCorrect: false },
          { label: 'Buy ten of them.', feedback: 'Severe violation.', isCorrect: false },
        ],
      },
      {
        id: 'g11t16s-2',
        context: 'Explaining Carbon Neutral',
        guestLine: '“What does ‘carbon neutral lodge’ mean in plain English?”',
        options: [
          { label: 'In other words, we cut emissions using clean energy and offset the rest by planting native trees.', feedback: 'Simple, friendly, accurate restatement!', isCorrect: true },
          { label: 'We ban breathing.', feedback: 'Absurd and confusing.', isCorrect: false },
          { label: 'Read a 900-page law book.', feedback: 'Unhelpful.', isCorrect: false },
        ],
      },
      {
        id: 'g11t16s-3',
        context: 'Asking for Feedback',
        guestLine: '“How can guests help improve your Bandera Azul score?”',
        options: [
          { label: 'We would love your opinion on our short guest survey — and please keep using our refill stations and labeled bins!', feedback: 'Warm, inviting, and practical!', isCorrect: true },
          { label: 'Throw cups everywhere.', feedback: 'Harms the seal.', isCorrect: false },
          { label: 'Say nothing.', feedback: 'Misses engagement.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Summarize One Local Seal & One Global Treaty',
      instructions: 'Write 40–65 words translating one Costa Rican program (CST or Bandera Azul) and one treaty (Paris, CITES, or Ramsar) into simple English using “In other words”, plus ask 1 guest preference question.',
      minWords: 40,
      maxWords: 65,
      starters: ['Costa Rica’s CST certification', 'In other words,', 'Internationally, CITES / Ramsar / the Paris Agreement', 'Would you prefer'],
      placeholder: 'Costa Rica’s CST certification rewards real eco-practices at hotels…',
      checklist: ['Explains 1 local CR program', 'Explains 1 global treaty', 'Uses “In other words” or “That means”', 'Ends with a guest preference question'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 4 · 4.1 SAFETY AT WORK: PROCEDURES & RULES (5 H · SEP W2–OCT W3)
  // ═══════════════════════════════════════════════════════════════════════════
  t17: {
    id: 't17',
    grade: 11,
    unitId: 'g11-u4',
    unitNumber: 4,
    prefix: 'g11t17',
    number: '4.1',
    hours: 5,
    pacing: 'SEP W2–OCT W3',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Safety Procedures',
    title: 'Safety at Work: Procedures & Rules',
    titleEs: 'Seguridad en el Trabajo: Procedimientos y Reglas',
    subtitle:
      'Prevent workplace injuries, guide calm fire & earthquake evacuations, use PPE and first-aid kits accurately, and report incidents with Costa Rica’s 911 protocol.',
    image: EXTENDED_IMAGES.g11Safety,
    imageAlt: 'Bright lodge hallway with fire extinguisher, first-aid kit, exit sign, and wet-floor cone',
    achievements: [
      'Students understand and apply safety rules at work.',
      'Students describe a procedure to guarantee safety at work, at home, and others.',
      'Students use the language correctly to apologize and provide a solution.',
      'Students understand the situation and workplace background to solve problems.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Safety Signs, Hazards & PPE',
        focus: 'Hours 1–2: Wet-floor cones, clear exits, fire extinguishers, gloves/goggles, safe lifting, and kitchen burn/cut prevention.',
        activity: 'Study Safety vocab, play Memory Match, and step through emergencies inside the Emergency & Hazard Drill Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Fire, Earthquake & 911 Evacuations',
        focus: 'Hours 3–4: Drop–Cover–Hold On, no elevators during fires, assembly points, headcount check, and calm English directions.',
        activity: 'Practice both emergency dialogues, read the Calm Seconds Save Lives passage, and run Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Incident Recovery & Final Assessment',
        focus: 'Hour 5: Apologizing promptly after a spill or minor bump, offering first-aid, and completing an incident note.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Safety Card Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Short Direct Imperatives for Safety & Emergencies',
    grammarRule:
      'During emergencies, skip long sentences. Use calm, direct imperatives (“Stay calm”, “Drop, cover, and hold on”, “Do not use the elevator”) plus polite apologies after minor hazards.',
    grammarExamples: [
      'Please watch your step — the floor is wet near reception.',
      'In case of fire, do not use the elevator; walk calmly to the green exit.',
      'During an earthquake, drop under a sturdy table, cover your head, and hold on.',
    ],
    vocabCategories: ['Signs & Equipment', 'Emergency Actions', 'Workplace Rules'],
    vocab: [
      { id: 'g11t17-s0', category: 'Signs & Equipment', en: 'emergency exit', es: 'salida de emergencia', example: 'Keep every emergency exit unlocked and clear.', exampleEs: 'Mantenga libre cada salida de emergencia.' },
      { id: 'g11t17-s1', category: 'Signs & Equipment', en: 'wet floor sign', es: 'rótulo de piso mojado', example: 'Place a yellow wet floor sign right after mopping.', exampleEs: 'Coloque el rótulo tras trapear.' },
      { id: 'g11t17-s2', category: 'Signs & Equipment', en: 'fire extinguisher', es: 'extintor', example: 'Verify fire extinguisher pressure monthly.', exampleEs: 'Revise presión del extintor cada mes.' },
      { id: 'g11t17-s3', category: 'Signs & Equipment', en: 'first-aid kit', es: 'botiquín', example: 'Keep bandages and antiseptic inside the first-aid kit.', exampleEs: 'Guarde vendas y antiséptico en el botiquín.' },
      { id: 'g11t17-s4', category: 'Signs & Equipment', en: 'protective gloves', es: 'guantes protectores', example: 'Wear protective gloves when using cleaners.', exampleEs: 'Use guantes al usar químicos.' },
      { id: 'g11t17-s5', category: 'Signs & Equipment', en: 'smoke detector', es: 'detector de humo', example: 'Test hallway smoke detectors every term.', exampleEs: 'Pruebe detectores de humo periódicamente.' },

      { id: 'g11t17-e0', category: 'Emergency Actions', en: 'evacuation route', es: 'ruta de evacuación', example: 'Follow green arrows along the evacuation route.', exampleEs: 'Siga las flechas verdes de evacuación.' },
      { id: 'g11t17-e1', category: 'Emergency Actions', en: 'assembly point', es: 'punto de reunión', example: 'Gather everyone at the front lawn assembly point.', exampleEs: 'Reúna a todos en el punto de reunión.' },
      { id: 'g11t17-e2', category: 'Emergency Actions', en: 'earthquake', es: 'temblor / terremoto', example: 'During an earthquake, drop, cover, and hold on.', exampleEs: 'En un sismo: agáchese, cúbrase y sujétese.' },
      { id: 'g11t17-e3', category: 'Emergency Actions', en: 'call 911', es: 'llamar al 911', example: 'Call 911 immediately for serious injuries or fire.', exampleEs: 'Llame al 911 ante lesiones o fuego.' },
      { id: 'g11t17-e4', category: 'Emergency Actions', en: 'stay calm', es: 'mantener la calma', example: 'Stay calm so guests trust your voice.', exampleEs: 'Mantenga la calma para dar seguridad.' },
      { id: 'g11t17-e5', category: 'Emergency Actions', en: 'do not run', es: 'no correr', example: 'Walk quickly, do not run on wet stairs.', exampleEs: 'Camine firme, no corra en gradas.' },

      { id: 'g11t17-w0', category: 'Workplace Rules', en: 'spill cleanup', es: 'limpieza de derrames', example: 'Complete spill cleanup within two minutes.', exampleEs: 'Limpie derrames en menos de dos minutos.' },
      { id: 'g11t17-w1', category: 'Workplace Rules', en: 'hazard', es: 'peligro / riesgo', example: 'Report any loose cable hazard immediately.', exampleEs: 'Reporte cables sueltos de inmediato.' },
      { id: 'g11t17-w2', category: 'Workplace Rules', en: 'bend your knees', es: 'doblar las rodillas', example: 'Bend your knees when lifting heavy suitcases.', exampleEs: 'Doble rodillas al levantar peso.' },
      { id: 'g11t17-w3', category: 'Workplace Rules', en: 'incident report', es: 'reporte de incidente', example: 'Write a factual incident report after any injury.', exampleEs: 'Redacte un reporte tras cualquier lesión.' },
      { id: 'g11t17-w4', category: 'Workplace Rules', en: 'blocked hallway', es: 'pasillo bloqueado', example: 'A blocked hallway delays evacuation dangerously.', exampleEs: 'Un pasillo bloqueado frena la salida.' },
      { id: 'g11t17-w5', category: 'Workplace Rules', en: 'apologize promptly', es: 'disculparse de inmediato', example: 'Apologize promptly and fix any guest hazard.', exampleEs: 'Discúlpese y corrija el riesgo ya.' },
    ],
    dialogues: [
      {
        id: 't17-d1',
        title: 'Lobby Spill Warning & Quick Fix',
        setting: 'Reception Corridor',
        lines: [
          { speaker: 'Staff', role: 'staff', text: 'Excuse me, please watch your step — water spilled near the glass door. I am placing the wet floor sign now.', es: 'Disculpe, cuidado — se derramó agua junto a la puerta. Pongo el rótulo ya.' },
          { speaker: 'Guest', role: 'guest', text: 'Oh, thank you! I almost stepped right on it.', es: '¡Gracias! Casi la piso.' },
          { speaker: 'Staff', role: 'staff', text: 'I apologize for the hazard! Housekeeping is drying it completely right away.', es: '¡Disculpe el riesgo! Limpieza lo secará completamente ahora.' },
        ],
      },
      {
        id: 't17-d2',
        title: 'Earthquake Guidance for Nervous Guests',
        setting: 'Dining Terrace',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Everything is shaking! Should I run to the elevator?', es: '¡Todo tiembla! ¿Corro al ascensor?' },
          { speaker: 'Staff', role: 'staff', text: 'Stay calm! Do not use the elevator and step away from glass. Drop, cover, and hold on — then we walk together to the assembly point.', es: '¡Calma! No use el ascensor y aléjese del vidrio. Agáchese, cúbrase y sujétese.' },
        ],
      },
    ],
    reading: {
      title: 'Calm Seconds Save Lives in Rural Hospitality',
      passage:
        'In Costa Rica, hotels prepare regularly for heavy rains, minor spills, power outages, and earthquakes. Prevention comes first: keeping emergency exits unlocked, placing yellow wet-floor signs after mopping, wearing protective gloves with cleaners, and keeping first-aid kits stocked under reception. When an emergency strikes, clear short imperatives — “Walk calmly,” “Do not use the elevator,” “Gather at the assembly point,” and “Call 911” — guide both guests and teammates to safety without panic.',
      questions: [
        { id: 't17r-1', prompt: 'What must NEVER be used during a fire or earthquake?', options: ['The elevator', 'Stairs', 'Green exit arrows'], answerIndex: 0 },
        { id: 't17r-2', prompt: 'Where should staff and guests gather after evacuating?', options: ['The outdoor assembly point', 'Inside the kitchen', 'Under glass windows'], answerIndex: 0 },
        { id: 't17r-3', prompt: 'Which emergency number operates across Costa Rica?', options: ['911', '0000', '555'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t17q-1', category: 'Fire', prompt: 'NEVER use this during a fire evacuation:', options: ['Elevator', 'Stairs', 'Exit door'], answerIndex: 0, explanation: 'Power loss can trap people inside elevators.' },
      { id: 'g11t17q-2', category: 'Earthquake', prompt: 'The 3-step international earthquake action is:', options: ['Drop, cover, and hold on', 'Run through glass', 'Jump on a balcony'], answerIndex: 0, explanation: 'Protects head and torso from falling objects.' },
      { id: 'g11t17q-3', category: 'Prevention', prompt: 'Right after mopping a tile lobby, place a:', options: ['Yellow wet floor sign', 'Dinner menu', 'Luggage stack'], answerIndex: 0, explanation: 'Prevents slip-and-fall injuries.' },
      { id: 'g11t17q-4', category: 'PPE', prompt: 'Wear these whenever handling strong cleaning chemicals:', options: ['Protective gloves', 'Flip-flops', 'Paper hats'], answerIndex: 0, explanation: 'Protects skin from burns and irritation.' },
      { id: 'g11t17q-5', category: 'First Aid', prompt: 'Minor cuts are treated with bandages from the:', options: ['First-aid kit', 'Oven', 'Trash bin'], answerIndex: 0, explanation: 'Reception should keep stocked kits.' },
      { id: 'g11t17q-6', category: 'Ergonomics', prompt: 'To lift heavy suitcases safely without back strain:', options: ['Bend your knees and keep your back straight', 'Twist fast from the waist', 'Pull with one finger'], answerIndex: 0, explanation: 'Legs carry weight safely.' },
      { id: 'g11t17q-7', category: 'Emergency CR', prompt: 'National emergency number in Costa Rica:', options: ['911', '123', '9999'], answerIndex: 0, explanation: '911 coordinates fire, ambulance, and police.' },
      { id: 'g11t17q-8', category: 'Exits', prompt: 'What delays safe evacuation most dangerously?', options: ['Luggage blocking hallways or exits', 'Green glowing signs', 'Clear wide doors'], answerIndex: 0, explanation: 'Exits must stay clear at all times.' },
    ],
    simulations: [
      {
        id: 'g11t17s-1',
        context: 'Blocked Exit Door',
        guestLine: '“A delivery driver stacked six cardboard boxes right in front of the emergency exit.”',
        options: [
          { label: 'Move the boxes immediately to storage and politely remind the driver exits must always stay clear.', feedback: 'Fast prevention correcting a serious hazard!', isCorrect: true },
          { label: 'Leave them until next month.', feedback: 'Severe fire-code violation.', isCorrect: false },
          { label: 'Stack more boxes on top.', feedback: 'Extremely dangerous.', isCorrect: false },
        ],
      },
      {
        id: 'g11t17s-2',
        context: 'Minor Guest Slip',
        guestLine: '“I almost slipped on juice spilled beside the breakfast buffet!”',
        options: [
          { label: 'I sincerely apologize! Are you hurt? Let me cone off the spot and dry it right now.', feedback: 'Empathy + safety check + instant fix!', isCorrect: true },
          { label: 'Watch where you walk next time.', feedback: 'Blames the guest carelessly.', isCorrect: false },
          { label: 'Walk away.', feedback: 'Creates injury risk for the next guest.', isCorrect: false },
        ],
      },
      {
        id: 'g11t17s-3',
        context: 'Fire Alarm Rings',
        guestLine: '“The alarm is ringing! Should I pack my suitcase first?”',
        options: [
          { label: 'Leave bags behind! Walk calmly via the stairs to our front lawn assembly point now.', feedback: 'Calm, life-saving imperative guidance!', isCorrect: true },
          { label: 'Yes, pack slowly and ride the elevator.', feedback: 'Potentially fatal advice.', isCorrect: false },
          { label: 'Ignore the alarm.', feedback: 'Dangerous negligence.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a 4-Rule Workplace Safety Card',
      instructions: 'Write 35–60 words posting 4 clear safety rules for staff or guests at a Costa Rican lodge (using direct imperatives, “do not”, and “911 / assembly point”).',
      minWords: 35,
      maxWords: 60,
      starters: ['For everyone’s safety, always', 'Do not block', 'In case of fire or earthquake,', 'Call 911 immediately if'],
      placeholder: 'For everyone’s safety, always keep emergency exits clear and dry spills promptly…',
      checklist: ['Contains 4 clear rules', 'Uses direct imperatives (“Do not…”)', 'Mentions fire/earthquake or wet floor', 'Includes 911 or assembly point'],
    },
  },
};

export const GRADE11_SUBTOPICS: Record<'t10' | 't11' | 't12' | 't13' | 't14' | 't15' | 't16' | 't17', ExtendedSubtopicData> = {
  ...GRADE11_U12_SUBTOPICS,
  ...GRADE11_U34_SUBTOPICS,
};

export const GRADE11_UNIT_SUBTOPIC_IDS: Record<'g11-u1' | 'g11-u2' | 'g11-u3' | 'g11-u4', Array<'t10' | 't11' | 't12' | 't13' | 't14' | 't15' | 't16' | 't17'>> = {
  'g11-u1': ['t10', 't11'],
  'g11-u2': ['t12', 't13', 't14'],
  'g11-u3': ['t15', 't16'],
  'g11-u4': ['t17'],
};
