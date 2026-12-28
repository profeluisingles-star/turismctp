import { EXTENDED_IMAGES } from './curriculum';
import type { ExtendedSubtopicData } from './unit2SubtopicsData';

export const GRADE12_U1_SUBTOPICS: Record<'t18' | 't19' | 't20', ExtendedSubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 1 · 1.1 RESTAURANT, SERVICES AND OTHERS (10 H · FEB W1–W3)
  // ═══════════════════════════════════════════════════════════════════════════
  t18: {
    id: 't18',
    grade: 12,
    unitId: 'g12-u1',
    unitNumber: 1,
    prefix: 'g12t18',
    number: '1.1',
    hours: 10,
    pacing: 'FEB W1–W3',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Restaurant & Hotel Services',
    title: 'Restaurant, Services and Others',
    titleEs: 'Restaurante, Servicios y Otros',
    subtitle:
      'Present full-service hotel amenities — dining hours, concierge, housekeeping, laundry, spa, shuttle, and pool — clearly and offer tailored alternatives.',
    image: EXTENDED_IMAGES.roomSuiteTropical,
    imageAlt: 'Bright tropical eco-lodge suite overlooking lush gardens and forest canopy',
    achievements: [
      'Students communicate with customers to confirm specifications and requirements.',
      'Students compare and contrast standards to determine appropriate dispositions.',
      'Students summarize information to provide alternatives to clients.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Hotel Directory & Core Amenities',
        focus: 'Hours 1–4: Concierge, housekeeping, laundry, bell desk, valet, business center, spa, pool, and dining service hours.',
        activity: 'Master the 18 amenity terms, play Memory Match, and build a custom schedule in the Concierge Directory Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Comparing Service Standards & Upselling',
        focus: 'Hours 5–8: Standard vs. express laundry, complimentary vs. paid services, and summarizing alternatives politely.',
        activity: 'Role-play both concierge dialogues, analyze the resort directory reading, and complete Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Specifications Confirmation & Assessment',
        focus: 'Hours 9–10: Confirming guest schedules, dietary or accessibility requests, and delivering polished welcome directories.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Welcome Directory Writing task, and download your 10h Report.',
      },
    ],
    grammarTitle: 'Passive Voice for Hotel Services & Polite Offers',
    grammarRule:
      'Describe scheduled services professionally with passive voice (“is/are + past participle”) and offer upgrades softly with “would be happy to” or “may I recommend”.',
    grammarExamples: [
      'Same-day laundry service is collected before nine a.m. and returned by six p.m.',
      'Breakfast is served daily on the garden terrace from six-thirty to ten a.m.',
      'Would you like me to reserve a private volcanic mud wrap after your hike?',
    ],
    vocabCategories: ['Guest Services', 'Dining & Wellness', 'Policies & Standards'],
    vocab: [
      { id: 'g12t18-0', category: 'Guest Services', en: 'concierge', es: 'conserje', example: 'Our concierge arranges transfers, tours, and dining tables.', exampleEs: 'Nuestro conserje coordina traslados, tours y mesas.' },
      { id: 'g12t18-1', category: 'Guest Services', en: 'housekeeping', es: 'ama de llaves / limpieza', example: 'Daily housekeeping refreshes linens and towels every morning.', exampleEs: 'La limpieza diaria renueva sábanas y toallas cada mañana.' },
      { id: 'g12t18-2', category: 'Guest Services', en: 'bell desk', es: 'botones / equipaje', example: 'Leave your bags with the bell desk before check-in.', exampleEs: 'Deje su equipaje con el botones antes del registro.' },
      { id: 'g12t18-3', category: 'Guest Services', en: 'valet parking', es: 'estacionamiento asistido', example: 'Complimentary valet parking is available at the main porch.', exampleEs: 'Hay estacionamiento asistido gratuito en la entrada.' },
      { id: 'g12t18-4', category: 'Guest Services', en: 'laundry service', es: 'servicio de lavandería', example: 'Express laundry service returns garments in four hours.', exampleEs: 'La lavandería exprés entrega la ropa en cuatro horas.' },
      { id: 'g12t18-5', category: 'Guest Services', en: 'shuttle transfer', es: 'traslado en microbús', example: 'The airport shuttle transfer departs twice daily.', exampleEs: 'El traslado al aeropuerto sale dos veces al día.' },
      { id: 'g12t18-6', category: 'Dining & Wellness', en: 'buffet breakfast', es: 'desayuno buffet', example: 'Hot buffet breakfast is included in all lake-view rooms.', exampleEs: 'El desayuno buffet está incluido en cuartos con vista.' },
      { id: 'g12t18-7', category: 'Dining & Wellness', en: 'à la carte', es: 'a la carta', example: 'Dinner is served à la carte with local seasonal dishes.', exampleEs: 'La cena se sirve a la carta con platillos de temporada.' },
      { id: 'g12t18-8', category: 'Dining & Wellness', en: 'spa treatment', es: 'tratamiento de spa', example: 'Book a volcanic clay spa treatment twenty-four hours ahead.', exampleEs: 'Reserve un tratamiento de barro volcánico con anticipación.' },
      { id: 'g12t18-9', category: 'Dining & Wellness', en: 'infinity pool', es: 'piscina infinita', example: 'The heated infinity pool stays open until nine p.m.', exampleEs: 'La piscina infinita climatizada abre hasta las nueve.' },
      { id: 'g12t18-10', category: 'Dining & Wellness', en: 'fitness center', es: 'gimnasio', example: 'Our fitness center provides towels and filtered water.', exampleEs: 'Nuestro gimnasio ofrece toallas y agua filtrada.' },
      { id: 'g12t18-11', category: 'Dining & Wellness', en: 'turndown service', es: 'servicio de cortesía nocturna', example: 'Evening turndown service prepares the room for sleep.', exampleEs: 'La cortesía nocturna prepara el cuarto para descansar.' },
      { id: 'g12t18-12', category: 'Policies & Standards', en: 'complimentary', es: 'de cortesía / gratuito', example: 'High-speed Wi-Fi is complimentary throughout the resort.', exampleEs: 'El Wi-Fi de alta velocidad es de cortesía en todo el hotel.' },
      { id: 'g12t18-13', category: 'Policies & Standards', en: 'by appointment', es: 'con cita previa', example: 'Massages are offered by appointment only.', exampleEs: 'Los masajes se ofrecen únicamente con cita previa.' },
      { id: 'g12t18-14', category: 'Policies & Standards', en: 'surcharge', es: 'cargo adicional', example: 'Late check-out carries a thirty-percent surcharge.', exampleEs: 'La salida tardía tiene un cargo adicional del treinta por ciento.' },
      { id: 'g12t18-15', category: 'Policies & Standards', en: 'dress code', es: 'código de vestimenta', example: 'The main dining room requests a smart-casual dress code.', exampleEs: 'El restaurante principal solicita vestimenta casual elegante.' },
      { id: 'g12t18-16', category: 'Policies & Standards', en: 'operating hours', es: 'horario de atención', example: 'Please check the lobby board for updated operating hours.', exampleEs: 'Revise el tablero del vestíbulo para los horarios.' },
      { id: 'g12t18-17', category: 'Policies & Standards', en: 'alternative option', es: 'opción alternativa', example: 'If the spa is full, I can suggest an alternative option.', exampleEs: 'Si el spa está lleno, puedo sugerir una opción alternativa.' },
    ],
    dialogues: [
      {
        id: 'g12t18-d1',
        title: 'Presenting Amenities at the Concierge Desk',
        setting: 'Lake Breeze Resort Lobby',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'We just arrived. What services are included with our stay?', es: 'Acabamos de llegar. ¿Qué servicios están incluidos?' },
          { speaker: 'Concierge', role: 'staff', text: 'Welcome! Complimentary buffet breakfast is served from six-thirty to ten, and the heated infinity pool and fitness center are open until nine p.m.', es: '¡Bienvenidos! El desayuno buffet de cortesía se sirve de 6:30 a 10, y la piscina infinita y el gimnasio abren hasta las 9 p.m.' },
          { speaker: 'Guest', role: 'guest', text: 'Do you also offer same-day laundry and spa massages?', es: '¿También ofrecen lavandería el mismo día y masajes?' },
          { speaker: 'Concierge', role: 'staff', text: 'Yes. Standard laundry is collected before nine a.m., while express service carries a small surcharge. Spa treatments are available by appointment — shall I book a slot for tomorrow?', es: 'Sí. La lavandería estándar se recoge antes de las 9 a.m. y la exprés tiene un cargo adicional. Los tratamientos de spa son con cita previa — ¿desea reservar?' },
        ],
      },
      {
        id: 'g12t18-d2',
        title: 'Offering an Alternative When a Service Is Full',
        setting: 'Guest Relations Counter',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'We hoped to get a couples massage at five p.m. today, but is it fully booked?', es: 'Esperábamos un masaje en pareja a las 5 p.m., ¿está lleno?' },
          { speaker: 'Concierge', role: 'staff', text: 'I apologize — our five p.m. spa slot is fully booked. As an alternative, we have a private hot-springs soak at six p.m. or a sunrise massage tomorrow at eight.', es: 'Me disculpo — el turno de las 5 p.m. está lleno. Como alternativa tenemos termales privados a las 6 p.m. o masaje mañana a las 8.' },
          { speaker: 'Guest', role: 'guest', text: 'The sunrise massage tomorrow sounds wonderful. Does the restaurant require a dress code tonight?', es: 'El masaje de mañana suena genial. ¿El restaurante pide código de vestimenta hoy?' },
          { speaker: 'Concierge', role: 'staff', text: 'Just smart-casual attire — closed shoes or neat sandals. I have reserved your massage and confirmed à la carte dinner at seven.', es: 'Solo casual elegante — calzado cerrado o sandalias presentables. Reservé su masaje y confirmé cena a la carta a las 7.' },
        ],
      },
    ],
    reading: {
      title: 'Comparing Standard vs. Signature Resort Services',
      passage:
        'At Arenal Ridge Eco-Resort, guests receive a printed and digital welcome directory during check-in. Complimentary amenities include daily buffet breakfast, high-speed Wi-Fi, morning yoga on the garden deck, bell desk storage, and access to the infinity pool from 7:00 a.m. to 9:00 p.m. Optional paid services operate by appointment or with a posted surcharge: express four-hour laundry is returned folded in reusable cotton bags, while private volcanic clay spa treatments must be booked at least six hours ahead. For dinner, guests may choose between the smart-casual à la carte restaurant overlooking Lake Arenal or relaxed terrace bistro service with no dress code.',
      questions: [
        { id: 'g12t18r-1', prompt: 'Which amenity is complimentary for all resort guests?', options: ['Morning yoga and buffet breakfast', 'Four-hour express laundry', 'Private volcanic clay spa'], answerIndex: 0 },
        { id: 'g12t18r-2', prompt: 'How far ahead should guests reserve spa treatments?', options: ['At least six hours ahead', 'One week ahead', 'No appointment needed'], answerIndex: 0 },
        { id: 'g12t18r-3', prompt: 'What alternative is offered if guests prefer no dress code for dinner?', options: ['The relaxed terrace bistro', 'Room cleaning desk', 'Closed lobby lounge'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t18q-1', category: 'Services', prompt: 'Which staff member coordinates tours, dining reservations, and transfers?', options: ['Concierge', 'Lifeguard', 'Gardener'], answerIndex: 0, explanation: 'The concierge specializes in personalized guest arrangements.' },
      { id: 'g12t18q-2', category: 'Policies', prompt: 'What does “complimentary” mean in hospitality?', options: ['Included free of charge', 'Double the price', 'Cancelled today'], answerIndex: 0, explanation: 'Complimentary amenities are provided free with the stay.' },
      { id: 'g12t18q-3', category: 'Grammar', prompt: 'Dinner ___ served à la carte every evening.', options: ['is', 'are', 'be'], answerIndex: 0, explanation: 'Singular uncountable noun “dinner” takes “is” in passive voice.' },
      { id: 'g12t18q-4', category: 'Services', prompt: 'Which service refreshes linens and prepares rooms in the evening?', options: ['Turndown service', 'Valet parking', 'Luggage tag'], answerIndex: 0, explanation: 'Turndown service readies guest rooms in the evening.' },
      { id: 'g12t18q-5', category: 'Policies', prompt: 'If express laundry costs extra beyond the standard rate, that extra fee is a:', options: ['Surcharge', 'Receipt', 'Discount'], answerIndex: 0, explanation: 'A surcharge is an additional fee for special or faster service.' },
      { id: 'g12t18q-6', category: 'Standards', prompt: 'What should you do when a requested spa hour is fully booked?', options: ['Summarize available alternative times', 'Tell guests to leave', 'Hang up silently'], answerIndex: 0, explanation: 'Good hospitality always offers suitable alternative options.' },
      { id: 'g12t18q-7', category: 'Dining', prompt: 'Ordering individual dishes from a priced menu is called:', options: ['À la carte', 'Buffet only', 'Valet service'], answerIndex: 0, explanation: 'À la carte lets guests select individual priced menu items.' },
      { id: 'g12t18q-8', category: 'Guest Services', prompt: 'Where can early guests store suitcases safely before check-in?', options: ['At the bell desk', 'Inside the pool', 'In the kitchen'], answerIndex: 0, explanation: 'The bell desk handles secure luggage storage.' },
    ],
    simulations: [
      {
        id: 'g12t18s-1',
        context: 'Express Laundry Inquiry',
        guestLine: '“I need my linen shirt pressed before my dinner at 6 p.m. — it is 1:30 p.m. now.”',
        options: [
          { label: 'Our express four-hour laundry carries a small surcharge and can return your pressed shirt by 5:30 p.m. Would you like me to call housekeeping?', feedback: 'Correct: confirms exact timeline, states surcharge clearly, and offers action.', isCorrect: true },
          { label: 'Sorry, wait until next Tuesday.', feedback: 'Unhelpful and ignores the express service option.', isCorrect: false },
        ],
      },
      {
        id: 'g12t18s-2',
        context: 'Restaurant Dress Code',
        guestLine: '“We are wearing hiking shorts and want dinner right away.”',
        options: [
          { label: 'Our main dining room requests smart-casual attire, but our terrace bistro serves the same fresh menu with no dress code and great lake views.', feedback: 'Correct: upholds standards politely while presenting an attractive alternative.', isCorrect: true },
          { label: 'No shorts allowed! Go back to your room.', feedback: 'Rude tone with no alternative offered.', isCorrect: false },
        ],
      },
      {
        id: 'g12t18s-3',
        context: 'Amenity Comparison',
        guestLine: '“Does the resort include airport shuttle and breakfast in the standard rate?”',
        options: [
          { label: 'Buffet breakfast, Wi-Fi, pool, and morning yoga are complimentary. Airport shuttle transfers are available for a separate fee — I can quote one for you.', feedback: 'Correct: clearly separates complimentary vs. paid services.', isCorrect: true },
          { label: 'Maybe, I do not really check prices.', feedback: 'Lacks professionalism and accuracy.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Guest Welcome Directory Card',
      instructions: 'Write 60–90 words introducing at least 4 hotel services (hours, complimentary vs. paid) and one dining alternative.',
      minWords: 60,
      maxWords: 90,
      starters: ['Welcome to Lake Breeze Resort!', 'Complimentary amenities include', 'Paid services offered by appointment are', 'For evening dining, you may choose between'],
      placeholder: 'Welcome to Lake Breeze Resort! Complimentary buffet breakfast is served daily from 6:30 to 10:00 a.m.…',
      checklist: ['Lists operating hours clearly', 'Uses passive voice accurately', 'Distinguishes complimentary vs. paid services', 'Offers at least one dining or spa alternative'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 1 · 1.2 ENTERTAINMENT AND SPORTS (10 H · FEB W4–MAR W3)
  // ═══════════════════════════════════════════════════════════════════════════
  t19: {
    id: 't19',
    grade: 12,
    unitId: 'g12-u1',
    unitNumber: 1,
    prefix: 'g12t19',
    number: '1.2',
    hours: 10,
    pacing: 'FEB W4–MAR W3',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Entertainment & Sports',
    title: 'Entertainment and Sports',
    titleEs: 'Entretenimiento y Deportes',
    subtitle:
      'Promote Lake Arenal outdoor adventures, evening entertainment, equipment rental, safety gear, and respond gracefully to weather changes or guest feedback.',
    image: EXTENDED_IMAGES.g12Kayak,
    imageAlt: 'Two kayaks gliding across calm Lake Arenal with Arenal Volcano rising behind',
    achievements: [
      'Students know the workplace background to suggest actions.',
      'Students keep a pleasant attitude when dealing with customers/clients and understand complaints, compliments, and others and provide the right answer.',
      'Students follow instructions to complete a task, procedure, and to reach a final product.',
      'Students describe places, events, objects, textures, mixtures, causes and effects, and others.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Adventure, Water & Wellness Activities',
        focus: 'Hours 1–4: Kayaking, stand-up paddleboarding, zip-lining, birdwatching, yoga deck, live music, gear, and difficulty levels.',
        activity: 'Study the 18 recreation terms, play Memory Match, and build a board in the Lake Arenal Activity Board Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Safety Instructions & Guest Feedback',
        focus: 'Hours 5–8: Checking harness/life jacket procedures, handling weather complaints warmly, and accepting compliments professionally.',
        activity: 'Practice both recreation dialogues, complete the reading check, and train with Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Morning Activity Pitch & Evaluation',
        focus: 'Hours 9–10: Describing landscapes, weather effects, and leading an engaging morning activity announcement.',
        activity: 'Take the 8-question Quiz, 3 Simulations, write your Weekly Activity Board, and export your 10h Report.',
      },
    ],
    grammarTitle: 'Modal Verbs of Ability/Permission & Gerunds for Sports',
    grammarRule:
      'Use “can / may” for options and permission, and gerunds (-ing) to name sports clearly (“Kayaking requires life jackets”, “Guests enjoy birdwatching at dawn”).',
    grammarExamples: [
      'Beginners can enjoy calm morning kayaking along the sheltered cove.',
      'Guests must wear a fitted helmet and harness before zip-lining.',
      'If afternoon winds rise, we suggest switching to indoor coffee tasting.',
    ],
    vocabCategories: ['Outdoor Sports', 'Entertainment & Wellness', 'Safety & Gear'],
    vocab: [
      { id: 'g12t19-0', category: 'Outdoor Sports', en: 'kayaking', es: 'kayak', example: 'Morning kayaking on Lake Arenal is calm and scenic.', exampleEs: 'El kayak matutino en el lago es tranquilo y escénico.' },
      { id: 'g12t19-1', category: 'Outdoor Sports', en: 'zip-lining', es: 'canopy / tirolesa', example: 'Zip-lining spans seven cables above the lush valley.', exampleEs: 'El canopy recorre siete cables sobre el valle verde.' },
      { id: 'g12t19-2', category: 'Outdoor Sports', en: 'birdwatching', es: 'observación de aves', example: 'Join our 6 a.m. birdwatching walk to spot toucans.', exampleEs: 'Únase a la caminata de aves a las 6 a.m. para ver tucanes.' },
      { id: 'g12t19-3', category: 'Outdoor Sports', en: 'paddleboarding', es: 'remo de pie (SUP)', example: 'Paddleboarding improves balance while viewing the volcano.', exampleEs: 'El paddleboard mejora el equilibrio frente al volcán.' },
      { id: 'g12t19-4', category: 'Outdoor Sports', en: 'mountain biking', es: 'ciclismo de montaña', example: 'Guided mountain biking follows dirt trails near Tronadora.', exampleEs: 'El ciclismo guiado sigue senderos cerca de Tronadora.' },
      { id: 'g12t19-5', category: 'Outdoor Sports', en: 'horseback riding', es: 'cabalgata', example: 'Sunset horseback riding crosses rolling green pastures.', exampleEs: 'La cabalgata al atardecer cruza verdes pastizales.' },
      { id: 'g12t19-6', category: 'Entertainment & Wellness', en: 'yoga deck', es: 'plataforma de yoga', example: 'Sunrise stretching takes place on the wooden yoga deck.', exampleEs: 'El estiramiento matutino ocurre en la plataforma de yoga.' },
      { id: 'g12t19-7', category: 'Entertainment & Wellness', en: 'marimba night', es: 'noche de marimba', example: 'Friday features live marimba night on the terrace.', exampleEs: 'El viernes presenta noche de marimba en vivo en la terraza.' },
      { id: 'g12t19-8', category: 'Entertainment & Wellness', en: 'cooking demo', es: 'clase / demo de cocina', example: 'Join our afternoon patacones and ceviche cooking demo.', exampleEs: 'Participe en la clase vespertina de patacones y ceviche.' },
      { id: 'g12t19-9', category: 'Entertainment & Wellness', en: 'stargazing', es: 'observación de estrellas', example: 'Clear dry-season evenings are ideal for stargazing.', exampleEs: 'Las noches despejadas son ideales para ver estrellas.' },
      { id: 'g12t19-10', category: 'Entertainment & Wellness', en: 'movie night', es: 'noche de cine', example: 'Family movie night plays documentaries about Costa Rica.', exampleEs: 'La noche de cine proyecta documentales sobre Costa Rica.' },
      { id: 'g12t19-11', category: 'Entertainment & Wellness', en: 'activity board', es: 'pizarra de actividades', example: 'Check the wooden activity board beside reception.', exampleEs: 'Revise la pizarra de actividades junto a recepción.' },
      { id: 'g12t19-12', category: 'Safety & Gear', en: 'life jacket', es: 'chaleco salvavidas', example: 'Fasten your life jacket before stepping onto the dock.', exampleEs: 'Abroche su chaleco salvavidas antes de subir al muelle.' },
      { id: 'g12t19-13', category: 'Safety & Gear', en: 'climbing harness', es: 'arnés de seguridad', example: 'Guides inspect every climbing harness prior to departure.', exampleEs: 'Los guías revisan cada arnés antes de salir.' },
      { id: 'g12t19-14', category: 'Safety & Gear', en: 'equipment rental', es: 'alquiler de equipo', example: 'Binoculars and helmets are included in equipment rental.', exampleEs: 'Binoculares y cascos se incluyen en el alquiler.' },
      { id: 'g12t19-15', category: 'Safety & Gear', en: 'weather advisory', es: 'aviso climático', example: 'Because of the wind advisory, kayaking moves to 8 a.m.', exampleEs: 'Por el aviso de viento, el kayak pasa a las 8 a.m.' },
      { id: 'g12t19-16', category: 'Safety & Gear', en: 'waiver form', es: 'formulario de exoneración', example: 'Please sign the safety waiver form before zip-lining.', exampleEs: 'Firme el formulario de exoneración antes del canopy.' },
      { id: 'g12t19-17', category: 'Safety & Gear', en: 'dry bag', es: 'bolsa impermeable', example: 'Store phones and cameras inside a sealed dry bag.', exampleEs: 'Guarde teléfonos y cámaras en una bolsa impermeable.' },
    ],
    dialogues: [
      {
        id: 'g12t19-d1',
        title: 'Handling a Rainy-Day Complaint Warmly',
        setting: 'Activities & Recreation Hut',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'We are really disappointed! Heavy rain cancelled our zip-lining tour.', es: '¡Estamos muy decepcionados! La lluvia canceló nuestro canopy.' },
          { speaker: 'Coordinator', role: 'staff', text: 'I completely understand how disappointing that is, and your safety always comes first. Heavy gusts make the high cables unsafe.', es: 'Comprendo perfectamente su decepción, y su seguridad es primero. Las ráfagas hacen inseguros los cables altos.' },
          { speaker: 'Guest', role: 'guest', text: 'What can we do instead this afternoon?', es: '¿Qué podemos hacer en su lugar esta tarde?' },
          { speaker: 'Coordinator', role: 'staff', text: 'I can move your zip-lining to tomorrow morning at nine, and invite you to our complimentary patacones cooking demo at four plus live marimba night at seven.', es: 'Puedo pasar su canopy a mañana a las nueve e invitarlos a la clase gratuita de patacones a las cuatro y marimba en vivo a las siete.' },
        ],
      },
      {
        id: 'g12t19-d2',
        title: 'Receiving a Compliment & Safety Briefing',
        setting: 'Lake Arenal Boat Dock',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Your morning birdwatching walk was incredible — our guide spotted three toucans!', es: '¡Su caminata de aves fue increíble — el guía vio tres tucanes!' },
          { speaker: 'Coordinator', role: 'staff', text: 'Thank you so much for the kind compliment! I will share that with our naturalist team right away.', es: '¡Muchas gracias por el amable cumplido! Lo compartiré con nuestro equipo naturalista.' },
          { speaker: 'Guest', role: 'guest', text: 'Now we are signed up for kayaking. What should we check first?', es: 'Ahora estamos anotados para kayak. ¿Qué revisamos primero?' },
          { speaker: 'Coordinator', role: 'staff', text: 'Please sign the waiver form, place phones in a dry bag, and fasten your life jacket snugly before stepping onto the dock.', es: 'Firme el formulario de exoneración, guarde el teléfono en bolsa seca y ajuste su chaleco antes de bajar al muelle.' },
        ],
      },
    ],
    reading: {
      title: 'How Lake Arenal Winds Shape Daily Sports Schedules',
      passage:
        'Lake Arenal offers both glassy morning water and energetic afternoon trade winds. Because strong winds create choppy waves after noon, our recreation team schedules kayaking, paddleboarding, and sunrise birdwatching between 6:00 and 10:30 a.m. During windy afternoons, guests can switch to sheltered forest hikes, mountain biking along lower pasture loops, or indoor cultural entertainment such as tortilla cooking demos and live marimba music. Before every outdoor departure, coordinators inspect helmets, harnesses, or life jackets, collect signed waiver forms, and remind travelers to stay hydrated in humid tropical weather.',
      questions: [
        { id: 'g12t19r-1', prompt: 'Why are kayaking and paddleboarding scheduled in the morning?', options: ['Afternoon winds create choppy waves', 'The lake dries out at noon', 'Boats only work in winter'], answerIndex: 0 },
        { id: 'g12t19r-2', prompt: 'Which activity suits a windy afternoon indoors?', options: ['Tortilla cooking demos & marimba', 'Open-water paddleboarding', 'High-cable storm zip-lining'], answerIndex: 0 },
        { id: 'g12t19r-3', prompt: 'What must be signed before an outdoor adventure departure?', options: ['A safety waiver form', 'A room cleaning bill', 'A banquet menu'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t19q-1', category: 'Safety', prompt: 'Which item protects electronics from splashes during kayaking?', options: ['Dry bag', 'Paper envelope', 'Menu card'], answerIndex: 0, explanation: 'A sealed dry bag keeps phones and cameras completely dry.' },
      { id: 'g12t19q-2', category: 'Grammar', prompt: '___ on Lake Arenal is peaceful at sunrise.', options: ['Kayaking', 'Kayaked', 'Kayak to'], answerIndex: 0, explanation: 'Use a gerund (-ing) as the subject when naming a sport.' },
      { id: 'g12t19q-3', category: 'Service', prompt: 'A guest praises your tour guide. How should you reply?', options: ['Thank them warmly and share it with the team', 'Ignore the comment', 'Complain about your shift'], answerIndex: 0, explanation: 'Gracefully accepting compliments builds team pride and loyalty.' },
      { id: 'g12t19q-4', category: 'Safety', prompt: 'What gear must guides inspect before zip-lining?', options: ['Climbing harness and helmet', 'Coffee cup and spoon', 'Swim fins only'], answerIndex: 0, explanation: 'Harnesses and helmets are mandatory safety checks for canopy tours.' },
      { id: 'g12t19q-5', category: 'Weather', prompt: 'When strong gusts arrive during water sports, you should:', options: ['Follow the weather advisory and reschedule', 'Tell guests to paddle faster', 'Remove life jackets'], answerIndex: 0, explanation: 'Safety advisories override schedules to prevent accidents.' },
      { id: 'g12t19q-6', category: 'Entertainment', prompt: 'Which evening activity highlights Costa Rican music?', options: ['Live marimba night', 'Early alarm drill', 'Check-out bill'], answerIndex: 0, explanation: 'Marimba is a beloved traditional musical symbol of Guanacaste.' },
      { id: 'g12t19q-7', category: 'Documents', prompt: 'Which form acknowledges activity rules and risks before departing?', options: ['Waiver form', 'Laundry slip', 'Baggage claim'], answerIndex: 0, explanation: 'Guests sign a waiver form prior to adventure excursions.' },
      { id: 'g12t19q-8', category: 'Equipment', prompt: 'Binoculars are essential for which 6 a.m. eco-activity?', options: ['Birdwatching', 'Valet parking', 'Laundry pressing'], answerIndex: 0, explanation: 'Binoculars help visitors spot toucans, motmots, and tanagers.' },
    ],
    simulations: [
      {
        id: 'g12t19s-1',
        context: 'Guest Without Gear',
        guestLine: '“We forgot our binoculars and dry bags — can we still join the tours?”',
        options: [
          { label: 'Of course! Binoculars, life jackets, and dry bags are included with our equipment rental right here at the desk.', feedback: 'Correct: reassuring and informative about included rentals.', isCorrect: true },
          { label: 'Too bad, you have to buy new ones in San José.', feedback: 'Unnecessary barrier and poor service.', isCorrect: false },
        ],
      },
      {
        id: 'g12t19s-2',
        context: 'Storm Delay Complaint',
        guestLine: '“Why did you cancel our paddleboarding just because of dark clouds?”',
        options: [
          { label: 'I know it is frustrating, but lightning and gusts make open water unsafe. We can reschedule for calm morning water or offer a cooking demo today.', feedback: 'Correct: empathetic, explains cause-and-effect, and offers clear backup.', isCorrect: true },
          { label: 'Because rules are rules, stop asking.', feedback: 'Defensive and impolite tone.', isCorrect: false },
        ],
      },
      {
        id: 'g12t19s-3',
        context: 'Evening Recommendation',
        guestLine: '“We want something cultural tonight after our hike.”',
        options: [
          { label: 'You may enjoy our live marimba night on the terrace at seven p.m. — guests love pairing it with fresh tropical fruit drinks.', feedback: 'Correct: enthusiastic, specific, and tailored to guest interest.', isCorrect: true },
          { label: 'Just go to sleep early.', feedback: 'Misses an opportunity to promote resort entertainment.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Weekend Activity & Entertainment Board',
      instructions: 'Write 60–90 words announcing 3 daytime sports/tours and 1 evening cultural activity, including one safety rule.',
      minWords: 60,
      maxWords: 90,
      starters: ['Good morning, guests! Today’s Lake Arenal schedule features', 'Morning kayaking requires', 'In case of afternoon winds,', 'Tonight at 7 p.m., join us for'],
      placeholder: 'Good morning, guests! Today’s Lake Arenal schedule features sunrise birdwatching at 6:00 a.m.…',
      checklist: ['Lists times for 3 daytime activities', 'Mentions at least one safety gear item', 'Includes a weather backup option', 'Promotes one evening cultural event'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 1 · 1.3 CONFERENCES, MEETINGS & EXHIBITIONS (10 H · MAR W3–APR W1)
  // ═══════════════════════════════════════════════════════════════════════════
  t20: {
    id: 't20',
    grade: 12,
    unitId: 'g12-u1',
    unitNumber: 1,
    prefix: 'g12t20',
    number: '1.3',
    hours: 10,
    pacing: 'MAR W3–APR W1',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Conferences & MICE',
    title: 'Conferences, Meetings and Exhibitions',
    titleEs: 'Conferencias, Reuniones y Exhibiciones',
    subtitle:
      'Coordinate corporate MICE bookings, compare room seating layouts, verify AV & coffee-break checklists, and negotiate practical alternatives smoothly.',
    image: EXTENDED_IMAGES.unit3Events,
    imageAlt: 'Bright pavilion event hall set with round banquet tables, lights, and lake backdrop',
    achievements: [
      'Students summarize information to provide alternatives to clients.',
      'Students choose a variety of possible alternatives to suit a demand.',
      'Students understand the situation and workplace background to solve problems.',
      'Students understand the real situation and other services / alternatives.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'MICE Seating Styles & Capacities',
        focus: 'Hours 1–4: U-shape, theater, classroom, boardroom, banquet, and exhibition booths — matching layouts to group goals.',
        activity: 'Study the 18 MICE terms, play Memory Match, and configure events in the MICE Layout & Quote Builder Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'AV Checklists & Troubleshooting',
        focus: 'Hours 5–8: Projectors, lapel microphones, flip charts, coffee breaks, dietary stations, and solving tech or room-size hiccups.',
        activity: 'Practice both corporate negotiation dialogues, read the MICE case study, and run Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Proposals & Evaluation',
        focus: 'Hours 9–10: Summarizing quotes, presenting room alternatives, and writing a polished corporate event proposal email.',
        activity: 'Finish the 8-question Quiz, 3 Simulations, Proposal Email Writing task, and download your 10h Report.',
      },
    ],
    grammarTitle: 'Reported Speech Basics & Polite Negotiation',
    grammarRule:
      'Summarize client needs clearly with reported statements (“The client asked for…”, “She mentioned that…”) and negotiate alternatives politely (“Would it work if we…?”).',
    grammarExamples: [
      'The client mentioned that forty attendees need power outlets and fast Wi-Fi.',
      'Since the main hall is booked, would it work if we split into two garden salons?',
      'She confirmed that the morning coffee break should include gluten-free snacks.',
    ],
    vocabCategories: ['Room Layouts', 'AV & Logistics', 'Catering & Deals'],
    vocab: [
      { id: 'g12t20-0', category: 'Room Layouts', en: 'U-shape layout', es: 'montaje en U', example: 'A U-shape layout encourages eye contact during workshops.', exampleEs: 'El montaje en U facilita el contacto visual en talleres.' },
      { id: 'g12t20-1', category: 'Room Layouts', en: 'theater style', es: 'estilo teatro / auditorio', example: 'Theater style seats up to one hundred listeners.', exampleEs: 'Estilo teatro acomoda hasta cien asistentes.' },
      { id: 'g12t20-2', category: 'Room Layouts', en: 'classroom style', es: 'estilo aula', example: 'Choose classroom style when attendees need desks for laptops.', exampleEs: 'Elija estilo aula si requieren escritorios para portátiles.' },
      { id: 'g12t20-3', category: 'Room Layouts', en: 'boardroom style', es: 'sala de juntas', example: 'Twelve directors prefer a single oval boardroom table.', exampleEs: 'Doce directores prefieren una mesa ovalada de juntas.' },
      { id: 'g12t20-4', category: 'Room Layouts', en: 'banquet style', es: 'estilo banquete', example: 'Round banquet tables create space for gala dinners.', exampleEs: 'Las mesas redondas de banquete sirven para cenas de gala.' },
      { id: 'g12t20-5', category: 'Room Layouts', en: 'exhibition booth', es: 'stand de exhibición', example: 'Local artisans set up ten exhibition booths in the foyer.', exampleEs: 'Artesanos locales instalaron diez stands en el vestíbulo.' },
      { id: 'g12t20-6', category: 'AV & Logistics', en: 'projector screen', es: 'pantalla de proyector', example: 'Test the HDMI cable and projector screen thirty minutes early.', exampleEs: 'Pruebe el cable HDMI y la pantalla treinta minutos antes.' },
      { id: 'g12t20-7', category: 'AV & Logistics', en: 'lapel microphone', es: 'micrófono de solapa', example: 'Keynote speakers prefer a hands-free lapel microphone.', exampleEs: 'Los expositores prefieren micrófono de solapa manos libres.' },
      { id: 'g12t20-8', category: 'AV & Logistics', en: 'flip chart', es: 'rotafolio', example: 'Provide one flip chart with markers per breakout group.', exampleEs: 'Suministre un rotafolio con marcadores por grupo.' },
      { id: 'g12t20-9', category: 'AV & Logistics', en: 'breakout room', es: 'sala de subgrupos', example: 'Three breakout rooms let teams brainstorm separately.', exampleEs: 'Tres salas de subgrupos permiten trabajar aparte.' },
      { id: 'g12t20-10', category: 'AV & Logistics', en: 'power strip', es: 'regleta eléctrica', example: 'Tape down each power strip safely along the walkway.', exampleEs: 'Asegure cada regleta eléctrica a lo largo del pasillo.' },
      { id: 'g12t20-11', category: 'AV & Logistics', en: 'registration desk', es: 'mesa de registro', example: 'Place name badges cleanly on the entrance registration desk.', exampleEs: 'Coloque los gafetes ordenados en la mesa de registro.' },
      { id: 'g12t20-12', category: 'Catering & Deals', en: 'coffee break', es: 'pausa de café', example: 'Morning coffee break serves Costa Rican coffee and fruit.', exampleEs: 'La pausa de café sirve café costarricense y fruta.' },
      { id: 'g12t20-13', category: 'Catering & Deals', en: 'working lunch', es: 'almuerzo ejecutivo', example: 'A quick working lunch keeps the afternoon agenda on time.', exampleEs: 'Un almuerzo ejecutivo mantiene puntual la agenda.' },
      { id: 'g12t20-14', category: 'Catering & Deals', en: 'event proposal', es: 'propuesta de evento', example: 'Email the revised event proposal with tax totals today.', exampleEs: 'Envíe hoy la propuesta revisada con impuestos.' },
      { id: 'g12t20-15', category: 'Catering & Deals', en: 'venue capacity', es: 'capacidad del salón', example: 'Always verify fire-safe venue capacity before confirming.', exampleEs: 'Verifique siempre la capacidad segura antes de confirmar.' },
      { id: 'g12t20-16', category: 'Catering & Deals', en: 'delegate badge', es: 'gafete de participante', example: 'Print fifty delegate badges with company names.', exampleEs: 'Imprima cincuenta gafetes con nombre de empresa.' },
      { id: 'g12t20-17', category: 'Catering & Deals', en: 'deposit policy', es: 'política de depósito', example: 'Our deposit policy holds the date with thirty percent down.', exampleEs: 'La política de depósito reserva la fecha con treinta por ciento.' },
    ],
    dialogues: [
      {
        id: 'g12t20-d1',
        title: 'Negotiating Seating Layout & Technical Gear',
        setting: 'Events & MICE Sales Office',
        lines: [
          { speaker: 'Client', role: 'guest', text: 'Our regional sustainability summit needs seating for thirty-five people with laptops.', es: 'Nuestra cumbre regional requiere espacio para treinta y cinco personas con portátiles.' },
          { speaker: 'Planner', role: 'staff', text: 'For laptops and note-taking, classroom style works far better than theater style. We will add power strips on each row and two lapel microphones.', es: 'Para portátiles y notas, estilo aula funciona mucho mejor que teatro. Agregaremos regletas en cada fila y dos micrófonos de solapa.' },
          { speaker: 'Client', role: 'guest', text: 'Great — the director also mentioned we need a gluten-free coffee break.', es: 'Genial — el director también mencionó que requerimos pausa de café sin gluten.' },
          { speaker: 'Planner', role: 'staff', text: 'Noted! I will email the event proposal with local fruit, corn tortillas, fresh coffee, and 13% tax itemized.', es: '¡Anotado! Enviaré la propuesta con fruta local, tortillas de maíz, café fresco y el 13% de impuesto desglosado.' },
        ],
      },
      {
        id: 'g12t20-d2',
        title: 'Solving a Room Capacity & AV Issue',
        setting: 'Lakeview Conference Pavilion',
        lines: [
          { speaker: 'Client', role: 'guest', text: 'Wait — fifteen extra delegates registered overnight, and the projector adapter is missing!', es: 'Espere — quince delegados extra se registraron anoche y falta el adaptador del proyector.' },
          { speaker: 'Planner', role: 'staff', text: 'Do not worry. Our technician is bringing a spare HDMI adapter right now. For the extra fifteen guests, would it work if we switch from U-shape to classroom style?', es: 'No se preocupe. Nuestro técnico trae un adaptador HDMI de repuesto ahora. Para los quince invitados extra, ¿funciona pasar de montaje en U a estilo aula?' },
          { speaker: 'Client', role: 'guest', text: 'Yes, that keeps everyone comfortable and facing the screen. Thank you!', es: 'Sí, así todos quedan cómodos frente a la pantalla. ¡Gracias!' },
        ],
      },
    ],
    reading: {
      title: 'Choosing the Right MICE Layout for Every Objective',
      passage:
        'Selecting an effective conference layout prevents crowded aisles and improves engagement. Theater style accommodates the highest number of attendees, making it ideal for keynote talks with minimal writing. Classroom style adds long narrow tables with power strips so participants can use laptops comfortably. Smaller executive groups of ten to sixteen favor boardroom or U-shape layouts that support open discussion. Whenever unexpected headcounts or AV failures occur, experienced event coordinators summarize constraints calmly, test spare HDMI adapters or microphones, and offer immediate alternative seating configurations before guests enter the hall.',
      questions: [
        { id: 'g12t20r-1', prompt: 'Which seating style works best when delegates need laptops?', options: ['Classroom style', 'Theater style', 'Standing foyer'], answerIndex: 0 },
        { id: 'g12t20r-2', prompt: 'Which layouts best encourage open group discussion for 12 people?', options: ['Boardroom or U-shape', 'Dense theater rows', 'Exhibition booths'], answerIndex: 0 },
        { id: 'g12t20r-3', prompt: 'What should staff check before delegates enter the hall?', options: ['Spare adapters, mics, and safe capacity', 'Pool towels only', 'Room laundry prices'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t20q-1', category: 'Layouts', prompt: 'Which layout fits the highest number of seated guests?', options: ['Theater style', 'Boardroom style', 'U-shape layout'], answerIndex: 0, explanation: 'Rows without tables maximize seating capacity.' },
      { id: 'g12t20q-2', category: 'AV Gear', prompt: 'Which microphone lets a presenter walk freely hands-free?', options: ['Lapel microphone', 'Desk lamp', 'Flip chart'], answerIndex: 0, explanation: 'A lapel (lavalier) mic clips to the collar.' },
      { id: 'g12t20q-3', category: 'Layouts', prompt: 'Ten exhibitors showcasing coffee and crafts each need an:', options: ['Exhibition booth', 'Spa bed', 'Kayak rack'], answerIndex: 0, explanation: 'Trade shows arrange vendors in individual booths.' },
      { id: 'g12t20q-4', category: 'Logistics', prompt: 'What prevents tripping hazards around laptop chargers?', options: ['Taping power strips safely', 'Leaving cables loose in aisles', 'Turning off all lights'], answerIndex: 0, explanation: 'Cables must always be taped down safely along walkways.' },
      { id: 'g12t20q-5', category: 'Grammar', prompt: '“The director ___ that Wi-Fi must be tested early.”', options: ['mentioned', 'chair', 'hotel'], answerIndex: 0, explanation: 'Reported speech uses reporting verbs like “mentioned” or “confirmed”.' },
      { id: 'g12t20q-6', category: 'Catering', prompt: 'Short mid-morning refreshments between sessions are called a:', options: ['Coffee break', 'Valet pause', 'Night shift'], answerIndex: 0, explanation: 'Coffee breaks keep delegates energized between talks.' },
      { id: 'g12t20q-7', category: 'Safety', prompt: 'Why must you check venue capacity before adding extra chairs?', options: ['Fire safety and comfort', 'To hide projectors', 'To skip printing badges'], answerIndex: 0, explanation: 'Exceeding capacity violates fire codes and cramps aisles.' },
      { id: 'g12t20q-8', category: 'Rooms', prompt: 'Smaller side rooms for team brainstorming are called:', options: ['Breakout rooms', 'Bell desks', 'Kitchen bays'], answerIndex: 0, explanation: 'Breakout rooms let large conferences split into focused groups.' },
    ],
    simulations: [
      {
        id: 'g12t20s-1',
        context: 'Last-Minute Headcount Jump',
        guestLine: '“We booked U-shape for 20, but now 34 attendees are confirmed.”',
        options: [
          { label: 'Would it work if we switch to classroom style? It seats 36 comfortably with full laptop space and clear sightlines to the projector.', feedback: 'Correct: practical layout alternative that protects comfort and safety.', isCorrect: true },
          { label: 'Squeeze 14 people on the floor.', feedback: 'Unsafe and unprofessional.', isCorrect: false },
        ],
      },
      {
        id: 'g12t20s-2',
        context: 'AV Failure',
        guestLine: '“My laptop will not connect to the main projector screen!”',
        options: [
          { label: 'I am on it — let me grab our spare HDMI adapter and wireless presenter right away while you welcome the guests.', feedback: 'Correct: calm, fast troubleshooting with clear backup.', isCorrect: true },
          { label: 'Cancel the presentation and go home.', feedback: 'Fails to troubleshoot a simple AV issue.', isCorrect: false },
        ],
      },
      {
        id: 'g12t20s-3',
        context: 'Dietary Request',
        guestLine: '“Three delegates are vegan and two are gluten-free.”',
        options: [
          { label: 'Understood — our coffee break will label vegan and gluten-free items separately, including fresh local fruit and corn tortillas.', feedback: 'Correct: inclusive catering confirmation with clear labeling.', isCorrect: true },
          { label: 'They can just drink plain water.', feedback: 'Poor hospitality toward dietary needs.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Corporate MICE Event Proposal Email',
      instructions: 'Write 65–95 words proposing a room layout, AV equipment, coffee break, and one backup option for a corporate group.',
      minWords: 65,
      maxWords: 95,
      starters: ['Dear Ms. Salas, thank you for considering', 'For thirty executives, we recommend', 'Technical setup includes', 'Should your guest count increase,'],
      placeholder: 'Dear Ms. Salas, thank you for considering Lake Breeze Pavilion for your annual workshop…',
      checklist: ['Recommends an appropriate seating style', 'Lists AV gear and coffee break details', 'Includes a backup alternative for changes', 'Professional email greeting and closing'],
    },
  },
};
