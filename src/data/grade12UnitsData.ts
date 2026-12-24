import type { InteractiveUnitContent } from '../types/unitModule';
import { EXTENDED_IMAGES } from './curriculum';

const KAYAK_IMG = '/src/assets/images/g12_kayak_arenal_1798071856174.jpg';
const HERITAGE_IMG = '/src/assets/images/g12_cr_heritage_1798071857575.jpg';

export const GRADE12_UNITS: Record<string, InteractiveUnitContent> = {
  'g12-u1': {
    unitId: 'g12-u1',
    grade: 12,
    unitNumber: 1,
    title: 'Hotel Services',
    titleEs: 'Servicios Hoteleros',
    hours: 30,
    topicsLabel: 'Topics 1–3',
    summary:
      'Present full-service hotel amenities, promote Lake Arenal sports & entertainment, and organize corporate conferences, meetings, and exhibitions.',
    image: KAYAK_IMG,
    imageAlt: 'Two kayaks gliding across calm Lake Arenal with Arenal Volcano behind',
    grammarTipTitle: 'Passive Voice for Hotel Services & Schedules',
    grammarTipBody:
      'Use passive voice to describe services provided professionally (“Laundry service is offered daily”, “Kayaks are included in the morning tour”).',
    grammarExamples: [
      'Spa treatments are available from nine a.m. to seven p.m. by appointment.',
      'Conference rooms can be arranged in U-shape or theater style.',
      'Guided kayaking tours depart every morning from our private dock.',
    ],
    vocabCategories: ['Guest Services', 'Sports & Leisure', 'MICE Events'],
    vocab: [
      { id: 'g12u1-0', category: 'Guest Services', en: 'concierge', es: 'conserje', example: 'Ask our concierge to arrange private volcano transfers.', exampleEs: 'Pida al conserje organizar traslados privados.' },
      { id: 'g12u1-1', category: 'Guest Services', en: 'housekeeping', es: 'ama de llaves / limpieza', example: 'Daily housekeeping refreshes towels each morning.', exampleEs: 'El servicio de limpieza renueva toallas cada mañana.' },
      { id: 'g12u1-2', category: 'Guest Services', en: 'laundry service', es: 'servicio de lavandería', example: 'Same-day laundry service is collected before nine a.m.', exampleEs: 'La lavandería del mismo día se recoge antes de las nueve.' },
      { id: 'g12u1-3', category: 'Guest Services', en: 'spa treatment', es: 'tratamiento de spa', example: 'Reserve a volcanic mud spa treatment for Friday.', exampleEs: 'Reserve un tratamiento de barro volcánico.' },
      { id: 'g12u1-4', category: 'Sports & Leisure', en: 'kayaking', es: 'kayak', example: 'Morning kayaking on Lake Arenal offers calm winds.', exampleEs: 'El kayak matutino en el lago ofrece brisa tranquila.' },
      { id: 'g12u1-5', category: 'Sports & Leisure', en: 'zip-lining', es: 'canopy / tirolesa', example: 'Zip-lining glides high across the rainforest canopy.', exampleEs: 'El canopy cruza sobre el dosel del bosque.' },
      { id: 'g12u1-6', category: 'Sports & Leisure', en: 'birdwatching', es: 'observación de aves', example: 'Join our 6 a.m. birdwatching walk with binoculars.', exampleEs: 'Únase a la caminata de aves a las 6 a.m.' },
      { id: 'g12u1-7', category: 'Sports & Leisure', en: 'equipment rental', es: 'alquiler de equipo', example: 'Life jackets are included with every equipment rental.', exampleEs: 'Los chalecos se incluyen en todo alquiler de equipo.' },
      { id: 'g12u1-8', category: 'MICE Events', en: 'U-shape layout', es: 'montaje en U', example: 'A U-shape layout encourages group workshop discussion.', exampleEs: 'El montaje en U facilita el debate en talleres.' },
      { id: 'g12u1-9', category: 'MICE Events', en: 'theater style', es: 'estilo auditorio / teatro', example: 'Theater style fits up to eighty seated guests.', exampleEs: 'Estilo teatro acomoda hasta ochenta personas.' },
      { id: 'g12u1-10', category: 'MICE Events', en: 'banquet', es: 'banquete', example: 'Saturday’s banquet dinner requires table centerpieces.', exampleEs: 'La cena de banquete requiere centros de mesa.' },
      { id: 'g12u1-11', category: 'MICE Events', en: 'coffee break', es: 'pausa de café', example: 'Schedule two coffee breaks during full-day meetings.', exampleEs: 'Programe dos pausas de café en reuniones largas.' },
    ],
    dialogues: [
      {
        id: 'concierge-activities',
        title: 'Promoting Lake Arenal Recreation',
        setting: 'Concierge & Activities Desk',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'What outdoor activities can we book for tomorrow morning?', es: '¿Qué actividades al aire libre podemos reservar mañana?' },
          { speaker: 'Concierge', role: 'staff', text: 'We offer guided kayaking on Lake Arenal at eight, birdwatching at six, and zip-lining at ten.', es: 'Ofrecemos kayak guiado a las ocho, observación de aves a las seis y canopy a las diez.' },
          { speaker: 'Guest', role: 'guest', text: 'Do we need our own life jackets for kayaking?', es: '¿Necesitamos nuestros propios chalecos para el kayak?' },
          { speaker: 'Concierge', role: 'staff', text: 'Not at all — life jackets and dry bags are included with equipment rental.', es: 'Para nada — chalecos y bolsas secas se incluyen con el alquiler.' },
        ],
      },
      {
        id: 'corporate-setup',
        title: 'Confirming a Corporate Meeting Setup',
        setting: 'Events & MICE Office',
        lines: [
          { speaker: 'Client', role: 'guest', text: 'We need the main hall for thirty executives next Thursday.', es: 'Necesitamos el salón principal para treinta ejecutivos el próximo jueves.' },
          { speaker: 'Manager', role: 'staff', text: 'For interactive discussion, a U-shape layout works best. Would you like a projector and two coffee breaks?', es: 'Para debate interactivo funciona mejor un montaje en U. ¿Desea proyector y dos pausas de café?' },
          { speaker: 'Client', role: 'guest', text: 'Yes, please email us the quote including banquet lunch.', es: 'Sí, por favor envíe la cotización incluyendo el almuerzo banquete.' },
        ],
      },
    ],
    checklistTask: {
      title: 'Hotel Services & Meeting Setup Checklist',
      instructions: 'Confirm these details before greeting leisure or corporate guests.',
      items: [
        'Confirm daily spa, laundry, and pool hours posted at desk',
        'Verify kayaks and life jackets inspected before lake departure',
        'Set room seating (U-shape or theater) per client sheet',
        'Test projector, Wi-Fi code, and water station before start',
      ],
    },
    quiz: [
      { id: 'g12u1q-1', category: 'MICE', prompt: 'Which seating style maximizes capacity for a presentation?', options: ['Theater style', 'Spa lounge', 'Single desk'], answerIndex: 0, explanation: 'Theater style seats the largest number of attendees facing the stage.' },
      { id: 'g12u1q-2', category: 'Services', prompt: 'Who helps guests arrange tours, spa appointments, and transfers?', options: ['Concierge', 'Plumber', 'Night guard'], answerIndex: 0, explanation: 'The concierge specializes in personalized guest services.' },
      { id: 'g12u1q-3', category: 'Grammar', prompt: 'Laundry service ___ offered every morning.', options: ['is', 'are', 'be'], answerIndex: 0, explanation: 'Uncountable singular noun “laundry service” takes “is”.' },
      { id: 'g12u1q-4', category: 'Sports', prompt: 'Which safety item must be provided for kayaking?', options: ['Life jacket', 'Paper napkin', 'Room key'], answerIndex: 0, explanation: 'Life jackets are essential for all water sports.' },
    ],
    simulations: [
      {
        id: 'g12u1s-1',
        context: 'Rainy Day Plan',
        guestLine: '“It’s raining too hard for zip-lining today. What else can we do?”',
        options: [
          { label: 'We can reschedule your zip-lining for tomorrow and book a relaxing volcanic spa treatment or coffee tasting indoors today.', feedback: 'Correct: proactive, solution-focused upselling.', isCorrect: true },
          { label: 'Nothing, just stare out the window.', feedback: 'Poor guest service.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Corporate Event Proposal Snippet',
      instructions: 'Write 50–75 words proposing a half-day corporate meeting setup at Lake Breeze Lodge.',
      minWords: 50,
      maxWords: 75,
      starters: ['We are pleased to offer', 'Our pavilion can be arranged in', 'Morning coffee break includes', 'After the meeting, your team may enjoy'],
      placeholder: 'We are pleased to offer our Lake Arenal Pavilion for your team meeting…',
    },
  },

  'g12-u2': {
    unitId: 'g12-u2',
    grade: 12,
    unitNumber: 2,
    title: 'Taking Orders',
    titleEs: 'Toma de Pedidos',
    hours: 30,
    topicsLabel: 'Topics 4–6',
    summary:
      'Master multi-channel order taking: phone & delivery/room service, multi-course restaurant service, and professional call center holds, transfers, and ticket logging.',
    image: EXTENDED_IMAGES.g12RoomService,
    imageAlt: 'Room service breakfast tray with tropical fruit, gallo pinto, and coffee overlooking rainforest',
    grammarTipTitle: 'Indirect Requests & Active Read-Back',
    grammarTipBody:
      'Always read back every remote order to prevent mistakes. In call centers, use polite softening stems (“May I place you on a brief hold?”).',
    grammarExamples: [
      'Just to confirm, that is one grilled fish casado to room 214, correct?',
      'May I place you on a brief hold while I check with the kitchen?',
      'Your support ticket number is TC-408; our manager will follow up.',
    ],
    vocabCategories: ['Room Service & Delivery', 'Dine-In Orders', 'Call Centers'],
    vocab: [
      { id: 'g12u2-0', category: 'Room Service & Delivery', en: 'room service', es: 'servicio a la habitación', example: 'Room service delivers between seven a.m. and ten p.m.', exampleEs: 'Servicio a la habitación opera de 7 a.m. a 10 p.m.' },
      { id: 'g12u2-1', category: 'Room Service & Delivery', en: 'estimated time', es: 'tiempo estimado (ETA)', example: 'Your estimated delivery time is twenty-five minutes.', exampleEs: 'El tiempo estimado de entrega es 25 minutos.' },
      { id: 'g12u2-2', category: 'Room Service & Delivery', en: 'delivery fee', es: 'costo de envío', example: 'There is a three-dollar delivery fee for express orders.', exampleEs: 'Hay un costo de envío de tres dólares.' },
      { id: 'g12u2-3', category: 'Room Service & Delivery', en: 'condiments', es: 'aderezos / condimentos', example: 'Would you like extra Salsa Lizano or condiments?', exampleEs: '¿Desea Salsa Lizano adicional o condimentos?' },
      { id: 'g12u2-4', category: 'Dine-In Orders', en: 'side dish', es: 'acompañamiento', example: 'Choose sweet plantains or salad as your side dish.', exampleEs: 'Elija plátano maduro o ensalada como acompañamiento.' },
      { id: 'g12u2-5', category: 'Dine-In Orders', en: 'well-done', es: 'bien cocido', example: 'Would you like your steak medium-rare or well-done?', exampleEs: '¿Desea su carne término medio o bien cocida?' },
      { id: 'g12u2-6', category: 'Dine-In Orders', en: 'medium-rare', es: 'término medio rojo', example: 'Chef recommends the tenderloin medium-rare.', exampleEs: 'El chef recomienda el lomito término medio.' },
      { id: 'g12u2-7', category: 'Dine-In Orders', en: 'split check', es: 'cuenta separada', example: 'We can bring a split check for each guest.', exampleEs: 'Podemos traer cuenta separada por persona.' },
      { id: 'g12u2-8', category: 'Call Centers', en: 'brief hold', es: 'breve espera en línea', example: 'May I place you on a brief hold while I check?', exampleEs: '¿Me permite ponerle en breve espera mientras reviso?' },
      { id: 'g12u2-9', category: 'Call Centers', en: 'transfer', es: 'transferir la llamada', example: 'I will transfer your call to billing right away.', exampleEs: 'Transferiré su llamada a facturación ahora mismo.' },
      { id: 'g12u2-10', category: 'Call Centers', en: 'ticket number', es: 'número de caso / tiquete', example: 'Please keep your ticket number for reference.', exampleEs: 'Conserve su número de caso como referencia.' },
      { id: 'g12u2-11', category: 'Call Centers', en: 'escalation', es: 'escalamiento a supervisor', example: 'I am opening an escalation ticket with our supervisor.', exampleEs: 'Estoy abriendo un caso escalado al supervisor.' },
    ],
    dialogues: [
      {
        id: 'room-service-call',
        title: 'Room Service Order Read-Back',
        setting: 'In-Room Dining Phone Line',
        lines: [
          { speaker: 'Attendant', role: 'staff', text: 'Room service, good evening! May I have your room number and surname?', es: '¡Servicio a la habitación, buenas noches! ¿Su número de cuarto y apellido?' },
          { speaker: 'Guest', role: 'guest', text: 'Room 208, Vargas. I would like one vegetarian casado and herbal tea.', es: 'Cuarto 208, Vargas. Quisiera un casado vegetariano y té de hierbas.' },
          { speaker: 'Attendant', role: 'staff', text: 'To confirm: one vegetarian casado and hot herbal tea for room 208. Estimated delivery is twenty-five minutes.', es: 'Para confirmar: un casado vegetariano y té caliente para la 208. Entrega estimada en 25 minutos.' },
          { speaker: 'Guest', role: 'guest', text: 'Perfect, thank you!', es: '¡Perfecto, gracias!' },
        ],
      },
      {
        id: 'call-center',
        title: 'Call Center Hold & Ticket Escalation',
        setting: 'Regional Customer Support Desk',
        lines: [
          { speaker: 'Agent', role: 'staff', text: 'Thank you for calling Arenal Travel Support. May I place you on a brief hold to review your invoice?', es: 'Gracias por llamar a soporte. ¿Me permite ponerle en breve espera para revisar su factura?' },
          { speaker: 'Caller', role: 'guest', text: 'Yes, go ahead.', es: 'Sí, adelante.' },
          { speaker: 'Agent', role: 'staff', text: 'Thank you for waiting. I have logged ticket number TC-408 and requested an escalation to our billing supervisor.', es: 'Gracias por esperar. Registré el caso TC-408 y lo escalé al supervisor de facturación.' },
        ],
      },
    ],
    checklistTask: {
      title: 'Phone Order & Call Center Quality Checklist',
      instructions: 'Apply these 5 standards on every phone or remote customer interaction.',
      items: [
        'Greet warmly with business name and your own name',
        'Ask for room number / delivery address and allergy notes',
        'Read back the full order item by item with final total',
        'Ask permission before placing a caller on hold',
        'Provide a ticket number or clear delivery ETA before ending',
      ],
    },
    quiz: [
      { id: 'g12u2q-1', category: 'Call Centers', prompt: 'Before putting a caller on hold, you should:', options: ['Ask politely for permission', 'Click hold silently', 'Play loud music first'], answerIndex: 0, explanation: 'Asking “May I place you on a brief hold?” respects the caller’s time.' },
      { id: 'g12u2q-2', category: 'Room Service', prompt: 'Repeating the complete order back to the guest prevents:', options: ['Mistakes and wrong dishes', 'Polite greetings', 'Fast delivery'], answerIndex: 0, explanation: 'Read-back catches missing items, allergies, or room-number typos.' },
      { id: 'g12u2q-3', category: 'Support', prompt: 'What helps track an unresolved billing issue?', options: ['Ticket number', 'Side dish', 'Napkin'], answerIndex: 0, explanation: 'A logged ticket number lets any agent follow up seamlessly.' },
      { id: 'g12u2q-4', category: 'Restaurant', prompt: 'Which term means steak cooked lightly red in the center?', options: ['Medium-rare', 'Well-done', 'Frozen'], answerIndex: 0, explanation: 'Medium-rare keeps the center warm and tender red.' },
    ],
    simulations: [
      {
        id: 'g12u2s-1',
        context: 'Wrong Dish Delivered',
        guestLine: '“I ordered grilled fish, but room service brought chicken.”',
        options: [
          { label: 'I sincerely apologize for the mix-up. I will rush your grilled fish out right now at no extra charge.', feedback: 'Correct: apologizes sincerely, owns the error, and fixes it fast.', isCorrect: true },
          { label: 'Just eat the chicken instead.', feedback: 'Dismissive and unprofessional.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Log a Customer Support Ticket Note',
      instructions: 'Write 40–65 words documenting a phone order correction or billing ticket clearly.',
      minWords: 40,
      maxWords: 65,
      starters: ['Ticket TC-512 logged for guest', 'Issue reported:', 'Action taken: I apologized and', 'Follow-up ETA:'],
      placeholder: 'Ticket TC-512 logged for guest Laura Mora regarding a delayed room service order…',
    },
  },

  'g12-u3': {
    unitId: 'g12-u3',
    grade: 12,
    unitNumber: 3,
    title: 'Biodiversity',
    titleEs: 'Biodiversidad',
    hours: 30,
    topicsLabel: 'Topics 7–9',
    summary:
      'Interpret Costa Rican ecosystems, flora and fauna, protected area categories, and rich national cultural history for international eco-travelers.',
    image: HERITAGE_IMG,
    imageAlt: 'Traditional hand-painted Costa Rican wooden oxcart wheel beside bougainvillea',
    grammarTipTitle: 'Relative Clauses & Past Simple for Interpretation & History',
    grammarTipBody:
      'Use “which / that / where” to explain species and habitats naturally. Use past simple to narrate key dates in Costa Rican history.',
    grammarExamples: [
      'Monteverde is a cloud forest where orchids and resplendent quetzals thrive.',
      'Sloths are gentle mammals that spend most of their lives in the canopy.',
      'Costa Rica abolished its national army in 1948 and invested in education and nature.',
    ],
    vocabCategories: ['Ecosystems & Wildlife', 'Protected Areas', 'History & Heritage'],
    vocab: [
      { id: 'g12u3-0', category: 'Ecosystems & Wildlife', en: 'cloud forest', es: 'bosque nuboso', example: 'Mist nourishes bromeliads throughout the Monteverde cloud forest.', exampleEs: 'La neblina nutre bromelias en el bosque nuboso de Monteverde.' },
      { id: 'g12u3-1', category: 'Ecosystems & Wildlife', en: 'canopy', es: 'dosel del bosque', example: 'Suspension bridges reveal wildlife living high in the canopy.', exampleEs: 'Los puentes colgantes revelan vida en el dosel.' },
      { id: 'g12u3-2', category: 'Ecosystems & Wildlife', en: 'endemic', es: 'endémico', example: 'Cocos Island hosts unique endemic bird species.', exampleEs: 'Isla del Coco alberga aves endémicas únicas.' },
      { id: 'g12u3-3', category: 'Ecosystems & Wildlife', en: 'resplendent quetzal', es: 'quetzal', example: 'Spot the resplendent quetzal feeding on wild avocados.', exampleEs: 'Observe al quetzal alimentándose de aguacatillos.' },
      { id: 'g12u3-4', category: 'Ecosystems & Wildlife', en: 'sloth', es: 'perezoso', example: 'Two-toed and three-toed sloths rest quietly in cecropia trees.', exampleEs: 'Los perezosos descansan en árboles de guarumo.' },
      { id: 'g12u3-5', category: 'Protected Areas', en: 'biological corridor', es: 'corredor biológico', example: 'Biological corridors connect fragmented rainforest habitats.', exampleEs: 'Los corredores biológicos conectan hábitats fragmentados.' },
      { id: 'g12u3-6', category: 'Protected Areas', en: 'wetland', es: 'humedal', example: 'Palo Verde wetland shelters thousands of migratory birds.', exampleEs: 'El humedal de Palo Verde alberga miles de aves.' },
      { id: 'g12u3-7', category: 'Protected Areas', en: 'marine reserve', es: 'reserva marina', example: 'Fishing is regulated strictly inside the marine reserve.', exampleEs: 'La pesca está estrictamente regulada en la reserva marina.' },
      { id: 'g12u3-8', category: 'History & Heritage', en: 'oxcart', es: 'carreta típica', example: 'The painted oxcart is a UNESCO heritage symbol of Costa Rica.', exampleEs: 'La carreta pintada es símbolo patrimonial UNESCO.' },
      { id: 'g12u3-9', category: 'History & Heritage', en: 'pre-Columbian', es: 'precolombino', example: 'Explore pre-Columbian gold and jade artifacts in museums.', exampleEs: 'Explore piezas precolombinas de oro y jade.' },
      { id: 'g12u3-10', category: 'History & Heritage', en: 'abolition of the army', es: 'abolición del ejército', example: 'The 1948 abolition of the army funded schools and parks.', exampleEs: 'La abolición del ejército en 1948 impulsó educación y parques.' },
      { id: 'g12u3-11', category: 'History & Heritage', en: 'heritage', es: 'patrimonio cultural', example: 'Guanacaste marimba and dances reflect proud local heritage.', exampleEs: 'La marimba guanacasteca refleja el orgullo patrimonial.' },
    ],
    dialogues: [
      {
        id: 'cloud-forest',
        title: 'Guiding a Cloud Forest Bridge Walk',
        setting: 'Monteverde Canopy Trail',
        lines: [
          { speaker: 'Guide', role: 'staff', text: 'Welcome to the cloud forest canopy — this is an ecosystem where constant mist feeds thousands of orchids and ferns.', es: 'Bienvenidos al dosel del bosque nuboso — aquí la neblina alimenta miles de orquídeas y helechos.' },
          { speaker: 'Guest', role: 'guest', text: 'What wildlife might we see today?', es: '¿Qué vida silvestre podríamos ver hoy?' },
          { speaker: 'Guide', role: 'staff', text: 'Keep your eyes on the wild avocado trees — you may spot a resplendent quetzal or a resting sloth!', es: 'Observen los árboles de aguacatillo — ¡podrían ver un quetzal o un perezoso descansando!' },
        ],
      },
      {
        id: 'cr-history',
        title: 'Sharing Costa Rican Cultural Heritage',
        setting: 'Cultural Courtyard Tour',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Why is that painted oxcart wheel displayed everywhere in Costa Rica?', es: '¿Por qué esa rueda de carreta pintada aparece por todo Costa Rica?' },
          { speaker: 'Guide', role: 'staff', text: 'Historically, oxcarts transported coffee beans from mountain farms to Pacific ports. Each family painted unique colorful designs.', es: 'Históricamente las carretas transportaban café desde las montañas hasta los puertos. Cada familia pintaba diseños únicos.' },
          { speaker: 'Guest', role: 'guest', text: 'And is it true Costa Rica has no army?', es: '¿Y es verdad que Costa Rica no tiene ejército?' },
          { speaker: 'Guide', role: 'staff', text: 'Yes! Following the 1948 abolition of the army, the country invested heavily in public education, healthcare, and national parks.', es: '¡Sí! Tras la abolición en 1948, el país invirtió en educación, salud y parques nacionales.' },
        ],
      },
    ],
    checklistTask: {
      title: 'Eco-Guide Interpretation & Heritage Checklist',
      instructions: 'Review these storytelling cues before guiding a nature or history excursion.',
      items: [
        'Introduce the habitat zone (cloud, rain, dry forest, or wetland)',
        'Highlight at least one endemic or flagship species respectfully',
        'Explain why biological corridors help wildlife move safely',
        'Share one Costa Rican historical milestone (e.g., oxcarts or 1948)',
        'Remind visitors to keep safe distance and silent voices near animals',
      ],
    },
    quiz: [
      { id: 'g12u3q-1', category: 'Ecosystems', prompt: 'Where do bromeliads and resplendent quetzals thrive?', options: ['Cloud forest', 'Ice cap', 'Desert dune'], answerIndex: 0, explanation: 'Cloud forests provide cool mist and wild avocado trees ideal for quetzals.' },
      { id: 'g12u3q-2', category: 'History', prompt: 'What did Costa Rican families traditionally transport with painted oxcarts?', options: ['Coffee beans', 'Snow', 'Airplanes'], answerIndex: 0, explanation: 'Painted oxcarts carried coffee from highland farms to ports.' },
      { id: 'g12u3q-3', category: 'Conservation', prompt: 'What links separate forest patches so animals can move safely?', options: ['Biological corridor', 'Highway wall', 'Concrete mall'], answerIndex: 0, explanation: 'Biological corridors reconnect fragmented habitats.' },
      { id: 'g12u3q-4', category: 'History', prompt: 'In what year did Costa Rica abolish its army?', options: ['1948', '1999', '1810'], answerIndex: 0, explanation: 'Costa Rica abolished its military in December 1948.' },
    ],
    simulations: [
      {
        id: 'g12u3s-1',
        context: 'Noisy Wildlife Spotter',
        guestLine: '“Look, a sloth! Let me clap loudly so it turns toward my camera!”',
        options: [
          { label: 'Please stay quiet and avoid flash photography — loud noise causes stress for wild animals.', feedback: 'Correct: protects wildlife welfare politely.', isCorrect: true },
          { label: 'Throw a small branch to wake it up.', feedback: 'Harmful and violates eco-guide ethics.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Guide Talk: Nature & Heritage',
      instructions: 'Write 50–75 words introducing one Costa Rican ecosystem and one cultural or historical tradition for foreign tourists.',
      minWords: 50,
      maxWords: 75,
      starters: ['Costa Rica is home to', 'In our cloud forest, visitors can observe', 'Our cultural heritage is also reflected in', 'Protecting these treasures ensures'],
      placeholder: 'Costa Rica is home to extraordinary biodiversity within a small territory…',
    },
  },
};
