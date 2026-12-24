import { EXTENDED_IMAGES } from './curriculum';
import { UNIT2_SUBTOPICS, type ExtendedSubtopicData, type ExtendedSubtopicId } from './unit2SubtopicsData';

export const UNIT3_SUBTOPICS: Record<'t7' | 't8' | 't9', ExtendedSubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 3.1 CONFERENCES, SEMINARS & PRESENTATIONS (10 HOURS · AUG W1–W4)
  // ═══════════════════════════════════════════════════════════════════════════
  t7: {
    id: 't7',
    unitId: 'g10-u3',
    unitNumber: 3,
    prefix: 'u3t7',
    number: '3.1',
    hours: 10,
    pacing: 'AUG W1–W4',
    shortTitle: 'Conferences & Seminars',
    title: 'Conferences, Seminars & Presentations',
    titleEs: 'Conferencias, Seminarios y Presentaciones',
    subtitle:
      'Coordinate professional eco-tourism seminars: registration desks, badges, agendas, AV equipment checks, Q&A moderation, coffee breaks, and polite complaint recovery.',
    image: EXTENDED_IMAGES.unit3Events,
    imageAlt: 'Open-air eco-tourism seminar pavilion prepared for a rural conference',
    achievements: [
      'Choose a variety of possible alternatives to suit a demand.',
      'Describe places and events.',
      'Keep a pleasant attitude when dealing with client/customers.',
      'Respond politely to request complains and inquires.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Registration Desk & Event Venues',
        focus: 'Hours 1–4: Check-in times, name badges, agendas, venues, keynote speakers, and welcoming attendees warmly.',
        activity: 'Study Registration & Venue terms, play Memory Match, and configure an event inside the Conference Setup Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'AV Tech, Sessions & Coffee Breaks',
        focus: 'Hours 5–8: Projectors, wireless microphones, breakout sessions, Q&A etiquette, dietary coffee breaks, and feedback forms.',
        activity: 'Practice both seminar dialogues, read the Smooth Conference passage, and train with Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Complaint Recovery & Assessment',
        focus: 'Hours 9–10: Staying calm with tech glitches, apologizing politely, and offering immediate backup solutions.',
        activity: 'Complete the 8-question Quiz, 3 complaint Simulations, Coordinator Announcement Writing task, and 10h Report.',
      },
    ],
    grammarTitle: 'Future Arrangements & Polite Troubleshooting',
    grammarRule:
      'Use present continuous / “will” for scheduled talks and quick fixes (“The keynote is starting at 9:00 a.m.” / “I will bring a spare microphone right away.”).',
    grammarExamples: [
      'Check-in is opening at 8:30 a.m. at the main pavilion registration desk.',
      'I apologize for the projector glitch—I will switch to the backup cable now.',
      'Our birdwatching breakout session is meeting on the lake terrace.',
    ],
    vocabCategories: ['Registration', 'AV & Program', 'Guest Care'],
    vocab: [
      { id: 'u3t7-r0', category: 'Registration', en: 'registration desk', es: 'mesa de registro', example: 'Pick up your badge at the registration desk.', exampleEs: 'Recoja su gafete en la mesa de registro.' },
      { id: 'u3t7-r1', category: 'Registration', en: 'name badge', es: 'gafete', example: 'Alphabetize each name badge before attendees arrive.', exampleEs: 'Ordene alfabéticamente cada gafete.' },
      { id: 'u3t7-r2', category: 'Registration', en: 'check-in time', es: 'hora de acreditación', example: 'Check-in time opens 30 minutes before the keynote.', exampleEs: 'La acreditación abre 30 minutos antes.' },
      { id: 'u3t7-r3', category: 'Registration', en: 'agenda', es: 'programa / agenda', example: 'Hand out bilingual agendas with session times.', exampleEs: 'Entregue agendas bilingües con horarios.' },
      { id: 'u3t7-r4', category: 'Registration', en: 'attendee', es: 'asistente', example: 'Every attendee gets a digital certificate.', exampleEs: 'Cada asistente recibe certificado digital.' },
      { id: 'u3t7-r5', category: 'Registration', en: 'venue', es: 'sede del evento', example: 'Our open-air pavilion is a scenic eco-venue.', exampleEs: 'El pabellón al aire libre es nuestra sede.' },
      { id: 'u3t7-r6', category: 'Registration', en: 'schedule board', es: 'pizarra de horarios', example: 'Post room changes clearly on the schedule board.', exampleEs: 'Publique cambios en la pizarra.' },

      { id: 'u3t7-a0', category: 'AV & Program', en: 'keynote speaker', es: 'conferencista principal', example: 'Our keynote speaker opens the seminar at 9:00 a.m.', exampleEs: 'El conferencista principal abre a las nueve.' },
      { id: 'u3t7-a1', category: 'AV & Program', en: 'projector', es: 'proyector', example: 'Test the projector and HDMI cable 45 minutes early.', exampleEs: 'Pruebe el proyector 45 minutos antes.' },
      { id: 'u3t7-a2', category: 'AV & Program', en: 'wireless microphone', es: 'micrófono inalámbrico', example: 'Keep spare batteries for the wireless microphone.', exampleEs: 'Guarde baterías extra para el micrófono.' },
      { id: 'u3t7-a3', category: 'AV & Program', en: 'breakout session', es: 'sesión paralela / taller', example: 'The photography breakout session meets in Room B.', exampleEs: 'El taller de fotografía es en el salón B.' },
      { id: 'u3t7-a4', category: 'AV & Program', en: 'Q&A session', es: 'preguntas y respuestas', example: 'Reserve ten minutes for a lively Q&A session.', exampleEs: 'Reserve diez minutos para preguntas.' },
      { id: 'u3t7-a5', category: 'AV & Program', en: 'workshop', es: 'taller práctico', example: 'Join our hands-on guiding workshop at 2:00 p.m.', exampleEs: 'Únase al taller práctico a las dos.' },
      { id: 'u3t7-a6', category: 'AV & Program', en: 'backup cable', es: 'cable de respaldo', example: 'Always carry a backup cable for laptops.', exampleEs: 'Lleve siempre un cable de respaldo.' },

      { id: 'u3t7-g0', category: 'Guest Care', en: 'coffee break', es: 'receso de café', example: 'Morning coffee break features Tilarán chorreado coffee.', exampleEs: 'El receso incluye café de Tilarán.' },
      { id: 'u3t7-g1', category: 'Guest Care', en: 'feedback form', es: 'encuesta de satisfacción', example: 'Please complete the feedback form before leaving.', exampleEs: 'Complete la encuesta antes de retirarse.' },
      { id: 'u3t7-g2', category: 'Guest Care', en: 'directional signs', es: 'rótulos guía', example: 'Place directional signs toward restrooms and exits.', exampleEs: 'Coloque rótulos hacia baños y salidas.' },
      { id: 'u3t7-g3', category: 'Guest Care', en: 'pleasant attitude', es: 'actitud amable', example: 'Keep a pleasant attitude even when delays occur.', exampleEs: 'Mantenga actitud amable ante retrasos.' },
      { id: 'u3t7-g4', category: 'Guest Care', en: 'apologize politely', es: 'disculparse con cortesía', example: 'Apologize politely and offer an instant fix.', exampleEs: 'Discúlpese cortésmente y dé solución.' },
      { id: 'u3t7-g5', category: 'Guest Care', en: 'dietary label', es: 'etiqueta alimentaria', example: 'Add clear dietary labels on snack trays.', exampleEs: 'Ponga etiquetas en los bocadillos.' },
    ],
    dialogues: [
      {
        id: 't7-d1',
        title: 'Opening Check-In & Directions',
        setting: 'Lake Arenal Seminar · Registration Desk',
        lines: [
          { speaker: 'Coordinator', role: 'staff', text: 'Good morning! Welcome to the Eco-Tourism Seminar. Here is your name badge and bilingual agenda.', es: '¡Buenos días! Aquí tiene su gafete y agenda bilingüe.' },
          { speaker: 'Attendee', role: 'guest', text: 'Thank you! Where is the keynote talk and when is coffee break?', es: '¡Gracias! ¿Dónde es la charla principal y a qué hora el café?' },
          { speaker: 'Coordinator', role: 'staff', text: 'The keynote starts at 9:00 a.m. in the main pavilion, and coffee break is at 10:30 on the lake terrace.', es: 'La charla inicia a las 9:00 en el pabellón y el café es a las 10:30 en la terraza.' },
        ],
      },
      {
        id: 't7-d2',
        title: 'Handling a Microphone Complaint',
        setting: 'Workshop Room B',
        lines: [
          { speaker: 'Attendee', role: 'guest', text: 'Excuse me, the speaker’s microphone keeps cutting out and we cannot hear clearly.', es: 'Disculpe, el micrófono se corta y no escuchamos bien.' },
          { speaker: 'Coordinator', role: 'staff', text: 'I apologize for the inconvenience! I am bringing a fully charged spare microphone right now.', es: '¡Disculpe el inconveniente! Ya traigo un micrófono cargado de repuesto.' },
        ],
      },
    ],
    reading: {
      title: 'Five Habits of a Stress-Free Tourism Seminar',
      passage:
        'Successful conferences look effortless to guests because coordinators prepare quietly behind the scenes. Forty-five minutes before check-in opens, the team alphabetizes name badges, posts directional signs, and tests projectors, speakers, and backup microphones. At the coffee break table, vegetarian and gluten-free snacks are labeled clearly. When a minor issue occurs—like a dead battery or a room change—great hosts keep a pleasant attitude, apologize briefly, and act immediately so attendees stay focused on learning.',
      questions: [
        { id: 't7r-1', prompt: 'When should coordinators test projectors and microphones?', options: ['45 minutes before check-in opens', 'After the conference ends', 'Never'], answerIndex: 0 },
        { id: 't7r-2', prompt: 'What helps guests with dietary restrictions during coffee break?', options: ['Clear dietary labels on snacks', 'Unmarked trays', 'No snacks'], answerIndex: 0 },
        { id: 't7r-3', prompt: 'How should staff react when a battery dies mid-talk?', options: ['Apologize briefly and swap in a backup calmly', 'Panic and cancel', 'Ignore the crowd'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'u3t7q-1', category: 'Registration', prompt: 'Where do attendees collect badges and agendas?', options: ['Registration desk', 'Parking booth', 'Kitchen pass'], answerIndex: 0, explanation: 'Registration handles check-in materials.' },
      { id: 'u3t7q-2', category: 'AV', prompt: 'Why keep a spare HDMI cable and charged mic?', options: ['To fix glitches quickly with zero delay', 'For decoration', 'To sell tickets'], answerIndex: 0, explanation: 'Backups protect speaker flow.' },
      { id: 'u3t7q-3', category: 'Program', prompt: 'What is the short discussion period right after a talk?', options: ['Q&A session', 'Check-out', 'Buffet'], answerIndex: 0, explanation: 'Q&A = Questions and Answers.' },
      { id: 'u3t7q-4', category: 'Evaluation', prompt: 'Which sheet gathers attendee comments at the end?', options: ['Feedback form', 'Fax cover', 'Menu card'], answerIndex: 0, explanation: 'Feedback forms improve future events.' },
      { id: 'u3t7q-5', category: 'Attitude', prompt: 'A guest complains the room is too warm. Best reply?', options: ['“I apologize! Let me adjust the air flow and open the terrace doors right away.”', '“Wear shorts.”', '“Not my job.”'], answerIndex: 0, explanation: 'Apologize politely and take action.' },
      { id: 'u3t7q-6', category: 'Signage', prompt: 'What helps attendees find breakout rooms without getting lost?', options: ['Directional signs & schedule board', 'Locked doors', 'Silent staff'], answerIndex: 0, explanation: 'Clear signs reduce confusion.' },
      { id: 'u3t7q-7', category: 'Grammar', prompt: 'The eco-tourism seminar ___ at 9:00 a.m. in the pavilion.', options: ['is starting', 'started yesterday tomorrow', 'are start'], answerIndex: 0, explanation: 'Use present continuous for scheduled near-future events.' },
      { id: 'u3t7q-8', category: 'Breaks', prompt: 'What local touch makes a Costa Rican coffee break memorable?', options: ['Tilarán chorreado coffee & labeled local snacks', 'Empty water jugs', 'Cold soda only'], answerIndex: 0, explanation: 'Local coffee reflects authentic hospitality.' },
    ],
    simulations: [
      {
        id: 'u3t7s-1',
        context: 'Projector Blank Screen',
        guestLine: '“My presentation slides are not showing on the screen and I start in five minutes!”',
        options: [
          { label: 'Stay calm! Let me plug in our backup HDMI cable and call our AV helper right away.', feedback: 'Calm, practical, solution-focused.', isCorrect: true },
          { label: 'Cancel your talk.', feedback: 'Unnecessary overreaction.', isCorrect: false },
          { label: 'Tell everyone to stare at a wall.', feedback: 'Unprofessional.', isCorrect: false },
        ],
      },
      {
        id: 'u3t7s-2',
        context: 'Missing Name Badge',
        guestLine: '“I registered online, but my name badge is not on the table.”',
        options: [
          { label: 'No problem at all! Let me verify your name and print a fresh badge right now.', feedback: 'Warm and solves the problem smoothly.', isCorrect: true },
          { label: 'Go home then.', feedback: 'Rude and turns away an attendee.', isCorrect: false },
          { label: 'Borrow someone else’s name.', feedback: 'Confusing and unprofessional.', isCorrect: false },
        ],
      },
      {
        id: 'u3t7s-3',
        context: 'Late Schedule Change',
        guestLine: '“Did the afternoon workshop move to the terrace?”',
        options: [
          { label: 'Yes! I just updated the schedule board—take the path right past the registration desk.', feedback: 'Accurate and proactive guidance.', isCorrect: true },
          { label: 'Maybe, check tomorrow.', feedback: 'Unhelpful.', isCorrect: false },
          { label: 'I do not know anything.', feedback: 'Event staff must stay informed.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Short Conference Welcome Announcement',
      instructions: 'Write 45–75 words welcoming attendees to a Tronadora eco-tourism seminar. State keynote time/venue, coffee break location, Q&A rule, and invite feedback forms.',
      minWords: 45,
      maxWords: 75,
      starters: ['Good morning and welcome to', 'Our keynote speaker is starting at', 'Coffee break will be served on', 'Please complete the short feedback form'],
      placeholder: 'Good morning and welcome to the Lake Arenal Eco-Tourism Seminar at our main pavilion…',
      checklist: ['Warm greeting & event name', 'States keynote time & venue', 'Mentions coffee break / dietary labels', 'Reminds attendees about Q&A or feedback form'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3.2 NEW TYPES OF TOURISM (10 HOURS · SEP W1–OCT W2)
  // ═══════════════════════════════════════════════════════════════════════════
  t8: {
    id: 't8',
    unitId: 'g10-u3',
    unitNumber: 3,
    prefix: 'u3t8',
    number: '3.2',
    hours: 10,
    pacing: 'SEP W1–OCT W2',
    shortTitle: 'New Types of Tourism',
    title: 'New Types of Sustainable & Rural Tourism',
    titleEs: 'Nuevos Tipos de Turismo Sostenible y Rural',
    subtitle:
      'Compare ecotourism, rural community tourism, agrotourism, gastronomic, wellness, cultural, accessible, and volunteer tourism—and match travelers with authentic local experiences.',
    image: EXTENDED_IMAGES.g12Kayak,
    imageAlt: 'Kayaking across calm Lake Arenal waters surrounded by Costa Rican green mountains',
    achievements: [
      'Perform English with a general commitment to understand and be understood by others.',
      'Describe places, events, objects and others.',
      'Talk about similarities and differences of something (a procedure, a place, and others).',
      'Identify characteristics and categories.',
      'Summarize information to provide alternatives.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Categories & Characteristics',
        focus: 'Hours 1–4: Ecotourism, rural community, agrotourism, gastronomic, wellness, cultural, adventure, accessible & volunteer tourism.',
        activity: 'Study Tourism Categories vocabulary, run Memory Match, and explore traveler profiles in the Tourism Matcher Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Comparing Rural vs. Mass Tourism',
        focus: 'Hours 5–8: Similarities, differences, sustainability, local economic impact, and low-impact travel choices.',
        activity: 'Practice both tourism-advisor dialogues, read the Rural Tourism comparison passage, and train with Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Pitching a 1-Day Alternative & Assessment',
        focus: 'Hours 9–10: Combining 2–3 tourism types to satisfy real traveler interests and budgets.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Itinerary Pitch Writing task, and download your 10h Evidence Report.',
      },
    ],
    grammarTitle: 'Comparatives & Contrast for Tourism Categories',
    grammarRule:
      'Use comparatives (“more authentic than”, “smaller than”, “more sustainable than”) and contrast words (“whereas”, “unlike”) when comparing tourism models.',
    grammarExamples: [
      'Rural community tourism is more authentic than crowded mass resorts.',
      'Unlike mass tourism, eco-lodges keep groups small to lower environmental impact.',
      'Birdwatching pairs well with wellness hot springs for a relaxing one-day trip.',
    ],
    vocabCategories: ['Tourism Types', 'Sustainability', 'Traveler Fit'],
    vocab: [
      { id: 'u3t8-t0', category: 'Tourism Types', en: 'ecotourism', es: 'ecoturismo', example: 'Ecotourism protects forests while supporting local guides.', exampleEs: 'El ecoturismo protege bosques y apoya guías.' },
      { id: 'u3t8-t1', category: 'Tourism Types', en: 'rural community tourism', es: 'turismo rural comunitario', example: 'Families run lodges in rural community tourism.', exampleEs: 'Familias operan hospedajes rurales.' },
      { id: 'u3t8-t2', category: 'Tourism Types', en: 'agrotourism', es: 'agroturismo', example: 'Agrotourism invites guests to coffee and dairy farms.', exampleEs: 'El agroturismo lleva a fincas cafeteras y lecheras.' },
      { id: 'u3t8-t3', category: 'Tourism Types', en: 'gastronomic tourism', es: 'turismo gastronómico', example: 'Gastronomic tourism highlights traditional recipes.', exampleEs: 'Resalta recetas típicas costarricenses.' },
      { id: 'u3t8-t4', category: 'Tourism Types', en: 'wellness tourism', es: 'turismo de bienestar', example: 'Yoga and hot springs lead wellness tourism.', exampleEs: 'Yoga y termales lideran bienestar.' },
      { id: 'u3t8-t5', category: 'Tourism Types', en: 'cultural tourism', es: 'turismo cultural', example: 'Cultural tourism preserves folk dance and crafts.', exampleEs: 'Preserva bailes folclóricos y artesanía.' },
      { id: 'u3t8-t6', category: 'Tourism Types', en: 'adventure tourism', es: 'turismo de aventura', example: 'Kayaking and zip-lining draw adventure travelers.', exampleEs: 'Kayak y canopy atraen aventura.' },

      { id: 'u3t8-s0', category: 'Sustainability', en: 'sustainability', es: 'sostenibilidad', example: 'CST certification rewards strong hotel sustainability.', exampleEs: 'La certificación CST premia la sostenibilidad.' },
      { id: 'u3t8-s1', category: 'Sustainability', en: 'local impact', es: 'impacto local', example: 'Buying directly from farmers maximizes local impact.', exampleEs: 'Comprar a fincas eleva el impacto local.' },
      { id: 'u3t8-s2', category: 'Sustainability', en: 'low-impact travel', es: 'viaje de bajo impacto', example: 'Refillable bottles encourage low-impact travel.', exampleEs: 'Botellas reutilizables fomentan bajo impacto.' },
      { id: 'u3t8-s3', category: 'Sustainability', en: 'mass tourism', es: 'turismo masivo', example: 'Small lodges avoid the crowds of mass tourism.', exampleEs: 'Hoteles pequeños evitan masas.' },
      { id: 'u3t8-s4', category: 'Sustainability', en: 'conservation', es: 'conservación', example: 'Entrance fees fund wildlife conservation.', exampleEs: 'Las entradas financian conservación.' },
      { id: 'u3t8-s5', category: 'Sustainability', en: 'environmental footprint', es: 'huella ambiental', example: 'Solar heating lowers a lodge’s environmental footprint.', exampleEs: 'La energía solar baja la huella ambiental.' },

      { id: 'u3t8-f0', category: 'Traveler Fit', en: 'accessible tourism', es: 'turismo accesible', example: 'Ramps and clear signs make accessible tourism possible.', exampleEs: 'Rampas y rótulos apoyan accesibilidad.' },
      { id: 'u3t8-f1', category: 'Traveler Fit', en: 'volunteer tourism', es: 'turismo voluntario', example: 'Students plant trees through volunteer tourism.', exampleEs: 'Estudiantes siembran árboles en voluntariado.' },
      { id: 'u3t8-f2', category: 'Traveler Fit', en: 'birdwatching tourism', es: 'observación de aves', example: 'Dawn walks around Arenal boost birdwatching tourism.', exampleEs: 'Caminatas tempranas impulsan aviturismo.' },
      { id: 'u3t8-f3', category: 'Traveler Fit', en: 'authentic experience', es: 'experiencia auténtica', example: 'Travelers seek an authentic experience with locals.', exampleEs: 'Buscan experiencias auténticas con locales.' },
      { id: 'u3t8-f4', category: 'Traveler Fit', en: 'small group', es: 'grupo pequeño', example: 'A small group leaves quieter trails for wildlife.', exampleEs: 'Grupos pequeños protegen la fauna.' },
      { id: 'u3t8-f5', category: 'Traveler Fit', en: 'itinerary', es: 'itinerario', example: 'Combine nature and culture in one balanced itinerary.', exampleEs: 'Combine naturaleza y cultura en un itinerario.' },
      { id: 'u3t8-f6', category: 'Traveler Fit', en: 'heritage', es: 'patrimonio', example: 'Painted oxcarts celebrate Costa Rican heritage.', exampleEs: 'Las carretas celebran el patrimonio tico.' },
    ],
    dialogues: [
      {
        id: 't8-d1',
        title: 'Rural vs. Mass Tourism',
        setting: 'Tourism Info Kiosk',
        lines: [
          { speaker: 'Visitor', role: 'guest', text: 'Why choose rural community tourism instead of a giant beach resort?', es: '¿Por qué elegir turismo rural en lugar de un megahotel?' },
          { speaker: 'Advisor', role: 'staff', text: 'Rural tourism keeps groups small, protects nature, and puts income directly into local family farms and guides.', es: 'Mantiene grupos pequeños, protege la naturaleza y beneficia a familias locales.' },
        ],
      },
      {
        id: 't8-d2',
        title: 'Combining Two Tourism Categories',
        setting: 'Lake Arenal Desk',
        lines: [
          { speaker: 'Visitor', role: 'guest', text: 'We love learning about farming and also want to relax.', es: 'Nos gusta conocer fincas y también relajarnos.' },
          { speaker: 'Advisor', role: 'staff', text: 'Start with a morning coffee agrotourism visit, then enjoy wellness hot springs in the afternoon!', es: 'Empiecen con agroturismo cafetero en la mañana y termales de bienestar en la tarde.' },
        ],
      },
    ],
    reading: {
      title: 'How New Types of Tourism Benefit Tronadora',
      passage:
        'Modern travelers want more than passive sightseeing—they look for meaningful connections and low-impact travel. Unlike mass tourism, rural community tourism welcomes small groups into farms, coffee cooperatives, and artisan studios. Agrotourism teaches visitors how food grows, gastronomic tourism celebrates local recipes, and wellness tourism helps guests recharge in hot springs and forests. Together with accessible ramps and birdwatching trails, these sustainable options protect Lake Arenal while strengthening local families year-round.',
      questions: [
        { id: 't8r-1', prompt: 'What do modern travelers look for compared with mass tourism?', options: ['Meaningful local connections and low-impact travel', 'Crowded identical malls', 'Zero local culture'], answerIndex: 0 },
        { id: 't8r-2', prompt: 'Which tourism category teaches visitors how coffee or dairy products are made?', options: ['Agrotourism', 'Airport transit', 'Cruise casinos'], answerIndex: 0 },
        { id: 't8r-3', prompt: 'Who benefits economically from rural community tourism?', options: ['Local families, farmers, and guides', 'Only overseas banks', 'Nobody'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'u3t8q-1', category: 'Categories', prompt: 'Touring a coffee and cheese farm is an example of:', options: ['Agrotourism', 'Dark tourism', 'Space travel'], answerIndex: 0, explanation: 'Agrotourism highlights farm life and production.' },
      { id: 'u3t8q-2', category: 'Categories', prompt: 'Yoga retreats and hot springs represent:', options: ['Wellness tourism', 'Mass transit', 'Fast food'], answerIndex: 0, explanation: 'Wellness focuses on health and relaxation.' },
      { id: 'u3t8q-3', category: 'Inclusion', prompt: 'Ramps, wide paths, and clear signage support:', options: ['Accessible tourism', 'Mass crowding', 'Noise'], answerIndex: 0, explanation: 'Accessible tourism welcomes travelers of all abilities.' },
      { id: 'u3t8q-4', category: 'Service', prompt: 'Planting native trees during a trip is called:', options: ['Volunteer tourism', 'Luxury shopping', 'Traffic'], answerIndex: 0, explanation: 'Volunteer tourism pairs travel with community service.' },
      { id: 'u3t8q-5', category: 'Contrast', prompt: 'How does rural community tourism differ from mass tourism?', options: ['Smaller groups and stronger local impact', 'Only skyscrapers', 'No local guides'], answerIndex: 0, explanation: 'Money stays directly in local communities.' },
      { id: 'u3t8q-6', category: 'Culture', prompt: 'Exploring oxcarts, folk dances, and history is:', options: ['Cultural tourism', 'Office work', 'Parking'], answerIndex: 0, explanation: 'Cultural tourism preserves living heritage.' },
      { id: 'u3t8q-7', category: 'Food', prompt: 'Tasting traditional recipes and farm-to-table dishes is:', options: ['Gastronomic tourism', 'Air cargo', 'Banking'], answerIndex: 0, explanation: 'Food drives gastronomic tourism.' },
      { id: 'u3t8q-8', category: 'Grammar', prompt: 'Community lodges are ___ sustainable ___ mega-resorts.', options: ['more / than', 'most / of', 'much / that'], answerIndex: 0, explanation: 'Use “more + adjective + than” for comparatives.' },
    ],
    simulations: [
      {
        id: 'u3t8s-1',
        context: 'Senior Traveler Request',
        guestLine: '“We use a walker and still want to experience Costa Rican nature and food.”',
        options: [
          { label: 'We offer accessible paved garden paths for birdwatching plus a step-free cooking demo with local coffee!', feedback: 'Inclusive, thoughtful, and accurate.', isCorrect: true },
          { label: 'Stay in your room.', feedback: 'Exclusive and unacceptable.', isCorrect: false },
          { label: 'Try the steep muddy cliff.', feedback: 'Unsafe.', isCorrect: false },
        ],
      },
      {
        id: 'u3t8s-2',
        context: 'Nature + Culture Match',
        guestLine: '“We have one day near Lake Arenal and want zero big crowds.”',
        options: [
          { label: 'Join a small-group dawn birdwatching walk followed by a family-run coffee farm and casado lunch.', feedback: 'Authentic, low-impact, and unforgettable!', isCorrect: true },
          { label: 'Visit a giant city mall.', feedback: 'Misses their desire for nature and no crowds.', isCorrect: false },
          { label: 'Nothing exists here.', feedback: 'Undersells the community.', isCorrect: false },
        ],
      },
      {
        id: 'u3t8s-3',
        context: 'Youth Group Inquiry',
        guestLine: '“Our university students want to help nature while learning Spanish.”',
        options: [
          { label: 'Volunteer tourism! Join our community reforestation morning paired with rural homestay cooking.', feedback: 'Direct match for conservation and learning.', isCorrect: true },
          { label: 'Sit at the bus station.', feedback: 'Unhelpful.', isCorrect: false },
          { label: 'Ignore them.', feedback: 'Poor service.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Pitch a Sustainable One-Day Rural Tourism Plan',
      instructions: 'Write 45–75 words comparing rural community tourism with mass tourism and recommending 2 tourism categories (e.g., agrotourism + wellness) for a visitor.',
      minWords: 45,
      maxWords: 75,
      starters: ['Unlike mass tourism, rural community tourism', 'In the morning, I suggest', 'In the afternoon, you can enjoy', 'These choices create a positive local impact because'],
      placeholder: 'Unlike mass tourism, rural community tourism welcomes small groups and supports local families…',
      checklist: ['Uses a comparative (more… than / unlike)', 'Combines 2 tourism categories', 'Explains sustainability or local impact', 'Uses warm inviting tone'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3.3 ART EXHIBITIONS, TOURIST FAIRS & GASTRONOMY FESTIVALS (10 HOURS · OCT W2–NOV W2)
  // ═══════════════════════════════════════════════════════════════════════════
  t9: {
    id: 't9',
    unitId: 'g10-u3',
    unitNumber: 3,
    prefix: 'u3t9',
    number: '3.3',
    hours: 10,
    pacing: 'OCT W2–NOV W2',
    shortTitle: 'Fairs & Festivals',
    title: 'Art Exhibitions, Tourist Fairs & Gastronomy Festivals',
    titleEs: 'Exposiciones de Arte, Ferias Turísticas y Festivales Gastronómicos',
    subtitle:
      'Host vibrant community events: booths, exhibitors, bilingual brochures, tasting passes, free admission details, folk dance schedules, and clarifying visitor expectations.',
    image: EXTENDED_IMAGES.g12Heritage,
    imageAlt: 'Colorful painted Costa Rican artisan heritage display at a cultural festival',
    achievements: [
      'Interpret and clarify expectations prepared by others.',
      'Know the real situation to offer services.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Event Booths, Exhibitors & Brochures',
        focus: 'Hours 1–4: Setting up booths, welcoming visitors, explaining exhibitors, souvenirs, sponsors, and free admission vs. tickets.',
        activity: 'Study Fair & Festival terms, play Memory Match, and build a flyer inside the Festival Booth Planner Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Art Exhibitions & Gastronomy Festivals',
        focus: 'Hours 5–8: Tasting passes, allergy info at booths, live marimba music, folk dance times, and clarifying visitor questions.',
        activity: 'Practice both festival dialogues, read the Tronadora Fair passage, and train with Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Festival Hosting & Assessment',
        focus: 'Hours 9–10: Managing expectations accurately and promoting local art & gastronomy warmly.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Festival Invitation Writing task, and download your 10h Evidence Report.',
      },
    ],
    grammarTitle: 'Clarifying Prices, Schedules & Event Details',
    grammarRule:
      'Answer visitor questions directly using “There is/are”, “Admission is free, whereas…”, and exact times (“The folk dance begins at 4:00 p.m. on the main stage.”).',
    grammarExamples: [
      'Admission to the art exhibition is free, whereas the tasting pass costs $10.',
      'There are twenty local artisan booths along the lakeside walkway.',
      'Marimba live music performs on the main stage from 5:00 p.m. to 7:00 p.m.',
    ],
    vocabCategories: ['Fair Setup', 'Art & Culture', 'Food Festivals'],
    vocab: [
      { id: 'u3t9-f0', category: 'Fair Setup', en: 'booth', es: 'puesto / stand', example: 'Students greet guests at booth number four.', exampleEs: 'Estudiantes atienden el puesto número cuatro.' },
      { id: 'u3t9-f1', category: 'Fair Setup', en: 'exhibitor', es: 'expositor', example: 'Each exhibitor arranges crafts before 8:00 a.m.', exampleEs: 'Cada expositor acomoda antes de las ocho.' },
      { id: 'u3t9-f2', category: 'Fair Setup', en: 'brochure', es: 'folleto', example: 'Share a bilingual brochure with trail maps.', exampleEs: 'Entregue un folleto bilingüe con mapas.' },
      { id: 'u3t9-f3', category: 'Fair Setup', en: 'admission fee', es: 'costo de entrada', example: 'There is no admission fee for families.', exampleEs: 'No se cobra entrada a las familias.' },
      { id: 'u3t9-f4', category: 'Fair Setup', en: 'sponsor', es: 'patrocinador', example: 'Local cooperatives help sponsor the fair.', exampleEs: 'Cooperativas locales patrocinan la feria.' },
      { id: 'u3t9-f5', category: 'Fair Setup', en: 'main stage', es: 'escenario principal', example: 'All concerts take place on the main stage.', exampleEs: 'Todos los conciertos son en el escenario principal.' },
      { id: 'u3t9-f6', category: 'Fair Setup', en: 'opening hours', es: 'horario de apertura', example: 'Opening hours run from 9:00 a.m. to 6:00 p.m.', exampleEs: 'El horario es de 9:00 a.m. a 6:00 p.m.' },

      { id: 'u3t9-a0', category: 'Art & Culture', en: 'art exhibition', es: 'exposición de arte', example: 'The painting art exhibition highlights Lake Arenal.', exampleEs: 'La exposición destaca el Lago Arenal.' },
      { id: 'u3t9-a1', category: 'Art & Culture', en: 'artisan', es: 'artesano', example: 'Watch a local artisan paint wooden oxcarts.', exampleEs: 'Observe a un artesano pintar carretas.' },
      { id: 'u3t9-a2', category: 'Art & Culture', en: 'folk dance', es: 'baile folclórico', example: 'Guanacaste folk dance starts at 4:00 p.m.', exampleEs: 'El baile folclórico inicia a las cuatro.' },
      { id: 'u3t9-a3', category: 'Art & Culture', en: 'live music', es: 'música en vivo', example: 'Marimba live music closes Sunday evening.', exampleEs: 'La marimba en vivo cierra el domingo.' },
      { id: 'u3t9-a4', category: 'Art & Culture', en: 'souvenir', es: 'recuerdo / artesanía', example: 'Take home a handmade ceramic souvenir.', exampleEs: 'Lleve un recuerdo de cerámica artesanal.' },
      { id: 'u3t9-a5', category: 'Art & Culture', en: 'gallery', es: 'galería', example: 'Photography prints fill the open-air gallery.', exampleEs: 'Fotografías llenan la galería abierta.' },

      { id: 'u3t9-g0', category: 'Food Festivals', en: 'gastronomy festival', es: 'festival gastronómico', example: 'The Tilarán gastronomy festival celebrates local dishes.', exampleEs: 'El festival celebra la cocina local.' },
      { id: 'u3t9-g1', category: 'Food Festivals', en: 'tasting pass', es: 'pase de degustación', example: 'One tasting pass includes five food samples.', exampleEs: 'Un pase incluye cinco muestras típicas.' },
      { id: 'u3t9-g2', category: 'Food Festivals', en: 'food sample', es: 'muestra gastronómica', example: 'Try a ceviche food sample at booth six.', exampleEs: 'Pruebe una muestra de ceviche.' },
      { id: 'u3t9-g3', category: 'Food Festivals', en: 'cooking demo', es: 'demostración de cocina', example: 'Watch the tortilla cooking demo at noon.', exampleEs: 'Vea la demostración de tortillas al mediodía.' },
      { id: 'u3t9-g4', category: 'Food Festivals', en: 'farm-to-table', es: 'de la finca a la mesa', example: 'Every stand highlights farm-to-table freshness.', exampleEs: 'Todo puesto resalta productos de la finca.' },
      { id: 'u3t9-g5', category: 'Food Festivals', en: 'refund / exchange', es: 'reembolso / cambio', example: 'Unused tasting passes can be exchanged at Booth 1.', exampleEs: 'Pases sin usar se cambian en el puesto 1.' },
      { id: 'u3t9-g6', category: 'Food Festivals', en: 'allergen sign', es: 'rótulo de alérgenos', example: 'Check the allergen sign before tasting.', exampleEs: 'Revise el rótulo de alérgenos antes.' },
    ],
    dialogues: [
      {
        id: 't9-d1',
        title: 'Explaining Free Entry vs. Tasting Pass',
        setting: 'Gastronomy Festival Entrance',
        lines: [
          { speaker: 'Visitor', role: 'guest', text: 'Do we need tickets to see the art exhibition and folk dances?', es: '¿Necesitamos boletos para el arte y los bailes?' },
          { speaker: 'Host', role: 'staff', text: 'Admission is completely free for everything! You only need a $10 tasting pass if you want five traditional food samples.', es: '¡La entrada es gratis! Solo se compra el pase de $10 si desea cinco muestras de comida.' },
        ],
      },
      {
        id: 't9-d2',
        title: 'Guiding Visitors to Crafts & Demos',
        setting: 'Tourist Fair Booth 4',
        lines: [
          { speaker: 'Visitor', role: 'guest', text: 'Where can we buy handmade souvenirs and see tortilla making?', es: '¿Dónde compramos artesanía y vemos hacer tortillas?' },
          { speaker: 'Host', role: 'staff', text: 'Here is a bilingual brochure! Artisan booths are on your left, and the cooking demo begins at noon beside the main stage.', es: '¡Aquí tiene el folleto bilingüe! Artesanos a la izquierda y demostración al mediodía junto al escenario.' },
        ],
      },
    ],
    reading: {
      title: 'Bringing Art, Culture, and Gastronomy Together',
      passage:
        'Community fairs and gastronomy festivals showcase the best of rural Costa Rica in a single weekend. Local artisans set up booths displaying hand-painted oxcarts and ceramics, while students guide international guests using bilingual brochures. Visitors walk freely through the art exhibition and enjoy live marimba music and folk dances on the main stage at no admission fee. Those who purchase a ten-dollar tasting pass sample farm-to-table dishes—patacones, ceviche, and fresh coffee—while clear allergen signs keep every guest safe.',
      questions: [
        { id: 't9r-1', prompt: 'What costs money at the community festival?', options: ['The ten-dollar food tasting pass', 'The art exhibition', 'Live marimba music'], answerIndex: 0 },
        { id: 't9r-2', prompt: 'What tool do students give international guests to navigate?', options: ['A bilingual brochure', 'A car engine', 'Blank tax forms'], answerIndex: 0 },
        { id: 't9r-3', prompt: 'What keeps food festival visitors safe when sampling dishes?', options: ['Clear allergen signs', 'No labels at all', 'Dark rooms'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'u3t9q-1', category: 'Food', prompt: 'What bundles five small traditional food samples for one price?', options: ['Tasting pass', 'Passport stamp', 'Name badge'], answerIndex: 0, explanation: 'Tasting passes make sampling easy.' },
      { id: 'u3t9q-2', category: 'Art', prompt: 'Who creates handmade masks, ceramics, or painted oxcarts?', options: ['Artisan', 'Pilot', 'Accountant'], answerIndex: 0, explanation: 'Artisans craft traditional handmade goods.' },
      { id: 'u3t9q-3', category: 'Fair', prompt: 'What helps visitors compare booths and show times in two languages?', options: ['Bilingual brochure', 'Recipe lid', 'Key ring'], answerIndex: 0, explanation: 'Brochures guide international guests smoothly.' },
      { id: 'u3t9q-4', category: 'Entry', prompt: '“No admission fee” means:', options: ['Entrance is free', 'Pay double', 'Closed today'], answerIndex: 0, explanation: 'Zero admission fee = free entry.' },
      { id: 'u3t9q-5', category: 'Culture', prompt: 'Which traditional music instrument often closes Guanacaste fairs?', options: ['Marimba', 'Bagpipes', 'Synthesizer'], answerIndex: 0, explanation: 'The marimba is Costa Rica’s iconic folk instrument.' },
      { id: 'u3t9q-6', category: 'Setup', prompt: 'Who sets up displays and sells products inside a fair booth?', options: ['Exhibitor', 'Guest', 'Driver'], answerIndex: 0, explanation: 'Exhibitors showcase goods or tours.' },
      { id: 'u3t9q-7', category: 'Safety', prompt: 'Why display allergen signs at every food booth?', options: ['To help guests choose safe samples', 'To slow the line', 'To raise ticket prices'], answerIndex: 0, explanation: 'Clear signs prevent allergic reactions.' },
      { id: 'u3t9q-8', category: 'Expectation', prompt: 'Best reply when a visitor asks about rain during an outdoor concert:', options: ['“If it rains, the concert moves under our covered pavilion right beside the stage.”', '“Go get wet.”', '“Cancel your trip.”'], answerIndex: 0, explanation: 'Clear backup plans reassure guests.' },
    ],
    simulations: [
      {
        id: 'u3t9s-1',
        context: 'Expectation Clarification',
        guestLine: '“Does the $10 tasting pass include a full three-course dinner and souvenirs?”',
        options: [
          { label: 'Great question! The tasting pass covers five traditional food samples; full meals and souvenirs are sold separately at each booth.', feedback: 'Honest, clear, and avoids disappointment.', isCorrect: true },
          { label: 'Yes, everything in the fair is free with it.', feedback: 'Misleading and creates conflict.', isCorrect: false },
          { label: 'Stop asking questions.', feedback: 'Rude.', isCorrect: false },
        ],
      },
      {
        id: 'u3t9s-2',
        context: 'Directions & Schedule',
        guestLine: '“We want to catch the folk dance! Did we miss it?”',
        options: [
          { label: 'Not at all! It begins at 4:00 p.m. on the main stage just past the art gallery.', feedback: 'Friendly, clear, and helpful.', isCorrect: true },
          { label: 'No idea.', feedback: 'Fair staff should know key schedule times.', isCorrect: false },
          { label: 'Walk in circles.', feedback: 'Unhelpful.', isCorrect: false },
        ],
      },
      {
        id: 'u3t9s-3',
        context: 'Allergy Check at Booth',
        guestLine: '“Do these corn tortillas contain wheat?”',
        options: [
          { label: 'No, they are 100% corn and gluten-free—let me also verify the sauce ingredients for you.', feedback: 'Accurate and protective guest care!', isCorrect: true },
          { label: 'Probably fine, eat fast.', feedback: 'Unsafe.', isCorrect: false },
          { label: 'I don’t care.', feedback: 'Unacceptable hospitality.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Festival Flyer / Visitor Invitation',
      instructions: 'Write 45–75 words inviting international travelers to a Tronadora Art Exhibition, Tourist Fair, or Gastronomy Festival. State opening hours, admission fee, tasting pass details, and one cultural highlight.',
      minWords: 45,
      maxWords: 75,
      starters: ['Join us this weekend at', 'Admission is free, and tasting passes are', 'Highlights include live marimba music,', 'Visit our bilingual brochure desk at'],
      placeholder: 'Join us this weekend at the Lake Arenal Pavilion for our Tronadora Gastronomy & Artisan Fair…',
      checklist: ['States event name, place, and hours', 'Clarifies free admission vs. tasting pass', 'Highlights art, food, or music', 'Inviting, error-free closing'],
    },
  },
};

export const UNIT3_SUBTOPIC_ORDER: Array<'t7' | 't8' | 't9'> = ['t7', 't8', 't9'];
export const ALL_G10_EXT_SUBTOPICS: Record<'t4' | 't5' | 't6' | 't7' | 't8' | 't9', ExtendedSubtopicData> = {
  ...UNIT2_SUBTOPICS,
  ...UNIT3_SUBTOPICS,
};
