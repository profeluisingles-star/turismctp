import type { InteractiveUnitContent } from '../types/unitModule';
import { EXTENDED_IMAGES } from './curriculum';

export const GRADE11_UNITS: Record<string, InteractiveUnitContent> = {
  'g11-u1': {
    unitId: 'g11-u1',
    grade: 11,
    unitNumber: 1,
    title: 'Front Desk',
    titleEs: 'Recepción',
    hours: 10,
    topicsLabel: 'Topics 1–2',
    summary:
      'Register arriving guests, process express check-out billing, issue key cards, and sell park or shuttle tickets with clear accuracy.',
    image: EXTENDED_IMAGES.g11FrontDesk,
    imageAlt: 'Warm teak eco-lodge front desk with brass bell, registration folder, and mountain view',
    grammarTipTitle: 'Polite Verification & Past Simple for Stay Reviews',
    grammarTipBody:
      'Use “Could I see…” to request documents politely at check-in, and past simple (“Did you enjoy your stay?”) at check-out.',
    grammarExamples: [
      'Could I see your passport and credit card for incidentals, please?',
      'Your room is ready on the second floor; here are two key cards.',
      'Did you enjoy your stay at Lake Breeze Lodge?',
    ],
    vocabCategories: ['Check-In & Out', 'Tickets & Transport'],
    vocab: [
      { id: 'g11u1-0', category: 'Check-In & Out', en: 'registration card', es: 'tarjeta de registro', example: 'Please sign the bottom of the registration card.', exampleEs: 'Por favor firme al pie de la tarjeta de registro.' },
      { id: 'g11u1-1', category: 'Check-In & Out', en: 'key card', es: 'tarjeta llave', example: 'Tap your key card on the reader to open room 204.', exampleEs: 'Acerque la tarjeta llave al lector para abrir.' },
      { id: 'g11u1-2', category: 'Check-In & Out', en: 'bellhop', es: 'botones / maletero', example: 'Our bellhop will carry your luggage upstairs.', exampleEs: 'Nuestro botones llevará su equipaje arriba.' },
      { id: 'g11u1-3', category: 'Check-In & Out', en: 'invoice', es: 'factura / estado de cuenta', example: 'Here is your final invoice for three nights.', exampleEs: 'Aquí tiene su factura final por tres noches.' },
      { id: 'g11u1-4', category: 'Check-In & Out', en: 'late check-out', es: 'salida tardía', example: 'We can offer a late check-out until one p.m.', exampleEs: 'Podemos ofrecer salida tardía hasta la una.' },
      { id: 'g11u1-5', category: 'Check-In & Out', en: 'security deposit', es: 'depósito de garantía', example: 'The security deposit is refunded upon check-out.', exampleEs: 'El depósito se reembolsa al salir.' },
      { id: 'g11u1-6', category: 'Tickets & Transport', en: 'boarding pass', es: 'pase de abordar', example: 'Show your boarding pass to the shuttle driver.', exampleEs: 'Muestre su pase de abordar al conductor.' },
      { id: 'g11u1-7', category: 'Tickets & Transport', en: 'admission ticket', es: 'boleto de entrada', example: 'Reserve your SINAC admission ticket online before driving.', exampleEs: 'Reserve su entrada SINAC en línea antes de salir.' },
      { id: 'g11u1-8', category: 'Tickets & Transport', en: 'round-trip', es: 'ida y vuelta', example: 'A round-trip shuttle to La Fortuna costs forty dollars.', exampleEs: 'El traslado ida y vuelta cuesta cuarenta dólares.' },
      { id: 'g11u1-9', category: 'Tickets & Transport', en: 'refund policy', es: 'política de reembolso', example: 'Tickets are refundable up to twenty-four hours prior.', exampleEs: 'Los boletos son reembolsables 24 horas antes.' },
      { id: 'g11u1-10', category: 'Tickets & Transport', en: 'departure time', es: 'hora de salida', example: 'Our earliest departure time is seven thirty a.m.', exampleEs: 'La hora de salida más temprana es 7:30 a.m.' },
      { id: 'g11u1-11', category: 'Tickets & Transport', en: 'seat availability', es: 'disponibilidad de asientos', example: 'Let me check seat availability on tomorrow’s bus.', exampleEs: 'Permítame revisar asientos disponibles mañana.' },
    ],
    dialogues: [
      {
        id: 'checkin',
        title: 'Guest Check-In Procedure',
        setting: 'Reception Desk · Afternoon Arrival',
        lines: [
          { speaker: 'Receptionist', role: 'staff', text: 'Good afternoon, welcome! Do you have a reservation with us?', es: '¡Buenas tardes, bienvenido! ¿Tiene una reservación?' },
          { speaker: 'Guest', role: 'guest', text: 'Yes, under David Schultz for three nights.', es: 'Sí, a nombre de David Schultz por tres noches.' },
          { speaker: 'Receptionist', role: 'staff', text: 'Perfect, I found it. Could I see your passport and have you sign this registration card?', es: 'Perfecto, la encontré. ¿Me permite su pasaporte y firmar esta tarjeta?' },
          { speaker: 'Guest', role: 'guest', text: 'Here you go. What time is breakfast?', es: 'Aquí tiene. ¿A qué hora es el desayuno?' },
          { speaker: 'Receptionist', role: 'staff', text: 'Breakfast is served from seven to ten a.m. Here are your key cards for room 118.', es: 'El desayuno se sirve de siete a diez. Aquí están sus tarjetas llave para la 118.' },
        ],
      },
      {
        id: 'tickets',
        title: 'Buying Park & Shuttle Tickets',
        setting: 'Concierge & Ticket Counter',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Can I buy two admission tickets for Arenal Volcano National Park here?', es: '¿Puedo comprar dos entradas al Parque Nacional Volcán Arenal aquí?' },
          { speaker: 'Agent', role: 'staff', text: 'Yes, we can book your digital pass and a round-trip shuttle departing at eight a.m.', es: 'Sí, podemos reservar su pase digital y traslado ida y vuelta a las 8 a.m.' },
          { speaker: 'Guest', role: 'guest', text: 'Is there any discount if we cancel tomorrow morning?', es: '¿Hay reembolso si cancelamos mañana temprano?' },
          { speaker: 'Agent', role: 'staff', text: 'Our refund policy requires twenty-four hours notice for a full refund.', es: 'Nuestra política requiere veinticuatro horas de aviso para reembolso completo.' },
        ],
      },
    ],
    checklistTask: {
      title: 'Front Desk Check-In / Check-Out Checklist',
      instructions: 'Verify every standard step before handing over room keys or settling a final folio.',
      items: [
        'Greet warmly and verify spelling of guest surname',
        'Check valid passport/ID and complete registration card',
        'Explain breakfast hours, Wi-Fi password, and check-out time',
        'Issue key cards and give clear directions to the room',
        'Review extra charges (restaurant/shuttle) before printing invoice',
      ],
    },
    quiz: [
      { id: 'g11u1q-1', category: 'Check-In', prompt: 'What document does a guest sign upon arriving?', options: ['Registration card', 'Boarding pass', 'Menu card'], answerIndex: 0, explanation: 'The registration card records guest ID, dates, and policy agreement.' },
      { id: 'g11u1q-2', category: 'Billing', prompt: 'The itemized list of charges at check-out is the:', options: ['Invoice', 'Key card', 'Itinerary'], answerIndex: 0, explanation: 'An invoice shows room nights, taxes, and incidental charges.' },
      { id: 'g11u1q-3', category: 'Tickets', prompt: 'A ticket covering going AND returning is called:', options: ['One-way', 'Round-trip', 'Standby'], answerIndex: 1, explanation: 'Round-trip covers both outbound and return travel.' },
      { id: 'g11u1q-4', category: 'Courtesy', prompt: 'Which check-out closing sounds most professional?', options: ['Leave your key on the floor.', 'Did you enjoy your stay? Safe travels!', 'Pay fast, next person!'], answerIndex: 1, explanation: 'Always ask about their stay and wish them safe travels.' },
    ],
    simulations: [
      {
        id: 'g11u1s-1',
        context: 'Late Check-Out Request',
        guestLine: '“Our shuttle doesn’t leave until 2 p.m. Can we keep the room past 11 a.m.?”',
        options: [
          { label: 'Let me check occupancy — we can grant a late check-out until 1 p.m. or store your luggage safely until 2 p.m.', feedback: 'Correct: checks availability and offers a helpful backup option.', isCorrect: true },
          { label: 'No, sit on the sidewalk.', feedback: 'Unwelcoming and unprofessional.', isCorrect: false },
        ],
      },
      {
        id: 'g11u1s-2',
        context: 'Lost Key Card',
        guestLine: '“I think I lost my key card near the pool.”',
        options: [
          { label: 'I will deactivate the old card immediately and issue you a new one after checking your ID.', feedback: 'Correct: prioritizes guest security and fast service.', isCorrect: true },
          { label: 'Go ask the chef.', feedback: 'Front desk handles key security directly.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Check-Out Thank-You Message',
      instructions: 'Write 40–65 words thanking a departing guest, confirming their invoice is paid, and inviting them back.',
      minWords: 40,
      maxWords: 65,
      starters: ['Thank you for staying with us', 'Your final invoice has been', 'We hope you enjoyed', 'Safe travels to your next destination!'],
      placeholder: 'Dear Mr. Schultz, Thank you for staying with us at Lake Breeze Lodge…',
    },
  },

  'g11-u2': {
    unitId: 'g11-u2',
    grade: 11,
    unitNumber: 2,
    title: 'Tourist Attractions',
    titleEs: 'Atractivos Turísticos',
    hours: 15,
    topicsLabel: 'Topics 3–5',
    summary:
      'Present Costa Rican SINAC conservation areas, compare Guanacaste & Caribbean beaches safely, and coordinate group tour itineraries.',
    image: EXTENDED_IMAGES.grade11Beach,
    imageAlt: 'Pristine Guanacaste beach surrounded by lush tropical forest',
    grammarTipTitle: 'Modals of Advice & Obligation (Must / Should / Have to)',
    grammarTipBody:
      'Use “must” or “have to” for park rules and safety laws. Use “should” for helpful gear and comfort recommendations.',
    grammarExamples: [
      'Visitors must stay on marked trails inside the national park.',
      'You should bring reef-safe sunscreen and plenty of water to the beach.',
      'Group members have to meet the shuttle ten minutes before departure.',
    ],
    vocabCategories: ['Conservation Areas', 'Beaches & Safety', 'Group Tours'],
    vocab: [
      { id: 'g11u2-0', category: 'Conservation Areas', en: 'national park', es: 'parque nacional', example: 'Tenorio Volcano National Park protects Rio Celeste.', exampleEs: 'El Parque Nacional Volcán Tenorio protege Río Celeste.' },
      { id: 'g11u2-1', category: 'Conservation Areas', en: 'wildlife refuge', es: 'refugio de vida silvestre', example: 'Sea turtles nest safely inside this wildlife refuge.', exampleEs: 'Las tortugas anidan seguras en este refugio.' },
      { id: 'g11u2-2', category: 'Conservation Areas', en: 'park ranger', es: 'guardaparques', example: 'Check trail closures with the park ranger at the gate.', exampleEs: 'Consulte cierres de senderos con el guardaparques.' },
      { id: 'g11u2-3', category: 'Conservation Areas', en: 'biological reserve', es: 'reserva biológica', example: 'A biological reserve focuses mainly on scientific protection.', exampleEs: 'Una reserva biológica prioriza la protección científica.' },
      { id: 'g11u2-4', category: 'Beaches & Safety', en: 'rip current', es: 'corriente de resaca', example: 'Swim parallel to shore if caught in a rip current.', exampleEs: 'Nade paralelo a la playa si cae en corriente de resaca.' },
      { id: 'g11u2-5', category: 'Beaches & Safety', en: 'low tide', es: 'marea baja', example: 'Explore the tide pools safely during low tide.', exampleEs: 'Explore las pozas de marea durante la marea baja.' },
      { id: 'g11u2-6', category: 'Beaches & Safety', en: 'blue flag', es: 'Bandera Azul', example: 'This clean bay proudly flies the Ecological Blue Flag.', exampleEs: 'Esta bahía luce con orgullo la Bandera Azul Ecológica.' },
      { id: 'g11u2-7', category: 'Beaches & Safety', en: 'snorkeling', es: 'esnórquel', example: 'Calm morning water is ideal for snorkeling.', exampleEs: 'El agua tranquila matutina es ideal para esnórquel.' },
      { id: 'g11u2-8', category: 'Group Tours', en: 'headcount', es: 'conteo de personas', example: 'Always run a headcount before closing the shuttle door.', exampleEs: 'Haga siempre conteo de personas antes de salir.' },
      { id: 'g11u2-9', category: 'Group Tours', en: 'meeting point', es: 'punto de encuentro', example: 'Our meeting point is beside the main wooden sign.', exampleEs: 'Nuestro punto de encuentro es junto al rótulo principal.' },
      { id: 'g11u2-10', category: 'Group Tours', en: 'waiver', es: 'exoneración / permiso', example: 'Guests must sign a safety waiver before zip-lining.', exampleEs: 'Deben firmar una exoneración antes del canopy.' },
      { id: 'g11u2-11', category: 'Group Tours', en: 'lunch stop', es: 'parada de almuerzo', example: 'Our lunch stop features fresh casado in La Fortuna.', exampleEs: 'La parada de almuerzo ofrece casado en La Fortuna.' },
    ],
    dialogues: [
      {
        id: 'beach-advice',
        title: 'Recommending a Guanacaste Beach',
        setting: 'Tour Information Desk',
        lines: [
          { speaker: 'Visitor', role: 'guest', text: 'We have two young kids. Which Guanacaste beach is safest for swimming?', es: 'Tenemos dos niños pequeños. ¿Qué playa de Guanacaste es más segura?' },
          { speaker: 'Guide', role: 'staff', text: 'For calm waves, you should visit Playa Hermosa or a sheltered bay with a Blue Flag award.', es: 'Para olas tranquilas, deberían visitar Playa Hermosa o una bahía con Bandera Azul.' },
          { speaker: 'Visitor', role: 'guest', text: 'Are there rip currents to watch out for?', es: '¿Hay corrientes de resaca que debamos vigilar?' },
          { speaker: 'Guide', role: 'staff', text: 'Always check the warning flags and swim before high afternoon surf. Bring hats and water!', es: 'Siempre revisen las banderas y naden antes del oleaje fuerte. ¡Lleven sombrero y agua!' },
        ],
      },
      {
        id: 'group-brief',
        title: 'Group Tour Departure Briefing',
        setting: 'Shuttle Boarding Area',
        lines: [
          { speaker: 'Operator', role: 'staff', text: 'Good morning everyone! Let me take a quick headcount: twelve guests total.', es: '¡Buenos días a todos! Haré un conteo rápido: doce huéspedes en total.' },
          { speaker: 'Operator', role: 'staff', text: 'Remember you must stay on the marked trail inside the national park, and do not feed wildlife.', es: 'Recuerden mantenerse en el sendero marcado y no alimentar a los animales.' },
          { speaker: 'Guest', role: 'guest', text: 'Where is our meeting point after the hike?', es: '¿Dónde es el punto de encuentro después de la caminata?' },
          { speaker: 'Operator', role: 'staff', text: 'Back at the park ranger station at twelve noon, right before our lunch stop.', es: 'De regreso en la estación del guardaparques al mediodía, antes del almuerzo.' },
        ],
      },
    ],
    checklistTask: {
      title: 'Pre-Departure Group Operator Checklist',
      instructions: 'Confirm all safety and logistic steps before leading visitors to a park or beach.',
      items: [
        'Verify SINAC park entry hours and online reservation codes',
        'Complete accurate guest headcount and collect signed waivers',
        'Remind visitors about water, closed shoes, and reef-safe sunscreen',
        'State exact meeting point and return time clearly twice',
        'Confirm zero single-use plastics packed for protected areas',
      ],
    },
    quiz: [
      { id: 'g11u2q-1', category: 'Beaches', prompt: 'What should you do if caught in a rip current?', options: ['Swim parallel to the beach', 'Swim straight against it', 'Panic underwater'], answerIndex: 0, explanation: 'Swimming parallel to shore lets you exit the narrow current safely.' },
      { id: 'g11u2q-2', category: 'Tours', prompt: 'Checking that all 12 passengers are on the bus is a:', options: ['Headcount', 'Waiver', 'Low tide'], answerIndex: 0, explanation: 'A headcount ensures nobody is left behind.' },
      { id: 'g11u2q-3', category: 'Grammar', prompt: 'Visitors ___ feed wild monkeys inside national parks.', options: ['should', 'must not', 'like to'], answerIndex: 1, explanation: 'Use “must not” for strict park rules and prohibitions.' },
      { id: 'g11u2q-4', category: 'Conservation', prompt: 'Which agency manages Costa Rica’s protected areas?', options: ['SINAC', 'FIFA', 'NASA'], answerIndex: 0, explanation: 'SINAC manages Costa Rica’s national parks, refuges, and reserves.' },
    ],
    simulations: [
      {
        id: 'g11u2s-1',
        context: 'Feeding Wildlife',
        guestLine: '“Look, a capuchin monkey! Can I give it part of my banana?”',
        options: [
          { label: 'Please do not feed wildlife — human food harms their health and park rules strictly prohibit it.', feedback: 'Correct: firm, educational, and polite.', isCorrect: true },
          { label: 'Yes, throw him cookies too.', feedback: 'Violates SINAC rules and harms wildlife.', isCorrect: false },
        ],
      },
      {
        id: 'g11u2s-2',
        context: 'Late Passenger',
        guestLine: '“One family from our tour group is missing at the meeting point.”',
        options: [
          { label: 'Wait safely, notify the park ranger station, and try calling the guest’s contact number before moving.', feedback: 'Correct: keeps the entire group accounted for safely.', isCorrect: true },
          { label: 'Drive away immediately without telling anyone.', feedback: 'Major safety and liability failure.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Visitor Attraction Tip Card',
      instructions: 'Write 45–70 words recommending a Costa Rican beach or conservation area with 2 safety/sustainability tips.',
      minWords: 45,
      maxWords: 70,
      starters: ['I strongly recommend visiting', 'It is well known for', 'Visitors must remember to', 'For the best experience, you should bring'],
      placeholder: 'I strongly recommend visiting Tenorio Volcano National Park near Lake Arenal…',
    },
  },

  'g11-u3': {
    unitId: 'g11-u3',
    grade: 11,
    unitNumber: 3,
    title: 'Pollution',
    titleEs: 'Contaminación',
    hours: 10,
    topicsLabel: 'Topics 6–7',
    summary:
      'Analyze causes, effects, and prevention of pollution in tourism zones, and explain local and international sustainability agreements.',
    image: EXTENDED_IMAGES.g11EcoStation,
    imageAlt: 'Three-bin teak recycling and composting station beneath thatched roof surrounded by rainforest',
    grammarTipTitle: 'Cause, Effect & Prevention Connectors',
    grammarTipBody:
      'Connect environmental problems and solutions using “because”, “as a result”, “therefore”, and first conditional (“If we reduce plastic, oceans will stay cleaner”).',
    grammarExamples: [
      'Plastic waste harms sea turtles; therefore, our lodge banned single-use straws.',
      'If hotels compost organic scraps, they will cut landfill waste significantly.',
      'Costa Rica promotes sustainability through the CST and Bandera Azul programs.',
    ],
    vocabCategories: ['Pollution & Prevention', 'Agreements & Seals'],
    vocab: [
      { id: 'g11u3-0', category: 'Pollution & Prevention', en: 'single-use plastic', es: 'plástico de un solo uso', example: 'Replace single-use plastic bottles with glass dispensers.', exampleEs: 'Reemplace botellas desechables con dispensadores de vidrio.' },
      { id: 'g11u3-1', category: 'Pollution & Prevention', en: 'carbon footprint', es: 'huella de carbono', example: 'Taking shared shuttles lowers your carbon footprint.', exampleEs: 'Usar traslados compartidos reduce la huella de carbono.' },
      { id: 'g11u3-2', category: 'Pollution & Prevention', en: 'recycling', es: 'reciclaje', example: 'Clearly label recycling bins for paper, glass, and plastic.', exampleEs: 'Etiquete los basureros de reciclaje claramente.' },
      { id: 'g11u3-3', category: 'Pollution & Prevention', en: 'compost', es: 'compostaje / abono orgánico', example: 'Kitchen fruit peels become garden compost.', exampleEs: 'Las cáscaras de cocina se convierten en abono.' },
      { id: 'g11u3-4', category: 'Pollution & Prevention', en: 'greywater', es: 'aguas grises', example: 'Filtered greywater irrigates our ornamental plants.', exampleEs: 'Las aguas grises filtradas riegan plantas ornamentales.' },
      { id: 'g11u3-5', category: 'Agreements & Seals', en: 'carbon neutral', es: 'carbono neutral', example: 'Many Costa Rican eco-lodges aim to be carbon neutral.', exampleEs: 'Muchos eco-hoteles buscan ser carbono neutral.' },
      { id: 'g11u3-6', category: 'Agreements & Seals', en: 'CST certification', es: 'certificación CST', example: 'The ICT awards CST certification for sustainable tourism.', exampleEs: 'El ICT otorga la certificación CST.' },
      { id: 'g11u3-7', category: 'Agreements & Seals', en: 'Paris Agreement', es: 'Acuerdo de París', example: 'Countries signed the Paris Agreement to limit warming.', exampleEs: 'Los países firmaron el Acuerdo de París.' },
      { id: 'g11u3-8', category: 'Agreements & Seals', en: 'conservation treaty', es: 'tratado de conservación', example: 'International treaties protect migratory birds and reefs.', exampleEs: 'Tratados internacionales protegen aves y arrecifes.' },
      { id: 'g11u3-9', category: 'Agreements & Seals', en: 'Bandera Azul Ecológica', es: 'Bandera Azul Ecológica', example: 'Clean communities and beaches earn Bandera Azul Ecológica.', exampleEs: 'Comunidades y playas limpias ganan Bandera Azul.' },
    ],
    dialogues: [
      {
        id: 'eco-policy',
        title: 'Explaining Lodge Sustainability to Guests',
        setting: 'Eco-Lodge Orientation',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Why are there no plastic water bottles in our room?', es: '¿Por qué no hay botellas plásticas de agua en la habitación?' },
          { speaker: 'Staff', role: 'staff', text: 'Because we avoid single-use plastic to protect local rivers and Lake Arenal. You can refill free glass bottles at every hallway station.', es: 'Porque evitamos el plástico de un solo uso para proteger los ríos y el lago. Pueden rellenar botellas de vidrio en cada estación.' },
          { speaker: 'Guest', role: 'guest', text: 'That is awesome! Do you recycle too?', es: '¡Qué bien! ¿También reciclan?' },
          { speaker: 'Staff', role: 'staff', text: 'Yes! Sorting waste and composting helped our lodge earn ICT CST certification.', es: '¡Sí! Separar residuos y compostar nos ayudó a obtener la certificación CST del ICT.' },
        ],
      },
    ],
    checklistTask: {
      title: 'Rural Hotel Eco-Audit Checklist',
      instructions: 'Inspect five sustainability practices that reduce pollution around Lake Arenal.',
      items: [
        'Color-coded recycling bins placed in lobby and dining area',
        'No plastic straws or disposable cups served at the restaurant',
        'Refillable glass water stations offered to guests',
        'Organic kitchen scraps separated for garden compost',
        'CST or Bandera Azul Ecológica information displayed clearly',
      ],
    },
    quiz: [
      { id: 'g11u3q-1', category: 'Prevention', prompt: 'What replaces disposable water bottles in eco-lodges?', options: ['Refillable glass stations', 'More plastic packs', 'Throwing bottles in rivers'], answerIndex: 0, explanation: 'Refillable stations dramatically reduce single-use plastic waste.' },
      { id: 'g11u3q-2', category: 'Agreements', prompt: 'Which Costa Rican certification rewards sustainable tourism businesses?', options: ['CST', 'DVD', 'ATM'], answerIndex: 0, explanation: 'CST (Certificación para la Sostenibilidad Turística) is run by ICT.' },
      { id: 'g11u3q-3', category: 'Grammar', prompt: 'If we recycle more, pollution ___ decrease.', options: ['will', 'did', 'was'], answerIndex: 0, explanation: 'First conditional uses “if + present simple, will + base verb”.' },
      { id: 'g11u3q-4', category: 'Waste', prompt: 'Turning fruit peels and coffee grounds into soil is:', options: ['Composting', 'Burning', 'Littering'], answerIndex: 0, explanation: 'Composting naturally recycles organic waste.' },
    ],
    simulations: [
      {
        id: 'g11u3s-1',
        context: 'Trash on Trail',
        guestLine: '“Look, someone left a snack wrapper near the waterfall trail.”',
        options: [
          { label: 'Thank you for noticing — let me pick it up safely and place it in our recycling bag so we leave no trace.', feedback: 'Correct: models stewardship and protects the ecosystem.', isCorrect: true },
          { label: 'Just kick it into the bushes.', feedback: 'Causes wildlife harm and pollution.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Eco-Friendly Action Plan',
      instructions: 'Write 45–70 words explaining two causes of pollution in a tourist area and two concrete prevention actions.',
      minWords: 45,
      maxWords: 70,
      starters: ['One major cause of pollution is', 'As a result, local wildlife', 'To prevent this problem, our lodge', 'If every visitor follows these steps,'],
      placeholder: 'One major cause of pollution near beaches and lakes is single-use plastic…',
    },
  },

  'g11-u4': {
    unitId: 'g11-u4',
    grade: 11,
    unitNumber: 4,
    title: 'Safety at Work',
    titleEs: 'Seguridad Laboral',
    hours: 5,
    topicsLabel: 'Topic 8',
    summary:
      'Follow occupational safety procedures, warn guests about hazards clearly, and communicate calm evacuation and first-aid instructions.',
    image: EXTENDED_IMAGES.g11Safety,
    imageAlt: 'Bright eco-lodge corridor safety point with fire extinguisher, first-aid kit, and wet-floor sign',
    grammarTipTitle: 'Clear Imperatives for Emergencies & Warnings',
    grammarTipBody:
      'During emergencies, use short, calm, direct imperatives (“Walk calmly”, “Do not use the elevator”, “Stay away from windows”).',
    grammarExamples: [
      'Please watch your step — the floor is wet near the entrance.',
      'In case of fire, do not use the elevator; take the nearest stairs.',
      'Stay calm and follow the green exit signs to the assembly point.',
    ],
    vocabCategories: ['Safety Signs', 'Emergency Response'],
    vocab: [
      { id: 'g11u4-0', category: 'Safety Signs', en: 'emergency exit', es: 'salida de emergencia', example: 'Keep the emergency exit door clear at all times.', exampleEs: 'Mantenga libre la salida de emergencia siempre.' },
      { id: 'g11u4-1', category: 'Safety Signs', en: 'wet floor', es: 'piso mojado', example: 'Place a yellow wet floor sign after mopping.', exampleEs: 'Coloque el rótulo de piso mojado después de trapear.' },
      { id: 'g11u4-2', category: 'Safety Signs', en: 'fire extinguisher', es: 'extintor', example: 'Check the fire extinguisher pressure every month.', exampleEs: 'Revise la presión del extintor cada mes.' },
      { id: 'g11u4-3', category: 'Safety Signs', en: 'first-aid kit', es: 'botiquín de primeros auxilios', example: 'The first-aid kit is stored under reception.', exampleEs: 'El botiquín está debajo de la recepción.' },
      { id: 'g11u4-4', category: 'Emergency Response', en: 'evacuation', es: 'evacuación', example: 'Guide guests calmly along the evacuation route.', exampleEs: 'Guíe con calma por la ruta de evacuación.' },
      { id: 'g11u4-5', category: 'Emergency Response', en: 'assembly point', es: 'punto de reunión', example: 'Our outdoor assembly point is the front garden lawn.', exampleEs: 'El punto de reunión es el jardín frontal.' },
      { id: 'g11u4-6', category: 'Emergency Response', en: 'earthquake', es: 'temblor / terremoto', example: 'During an earthquake, drop, cover, and hold on.', exampleEs: 'En un sismo: agáchese, cúbrase y sujétese.' },
      { id: 'g11u4-7', category: 'Emergency Response', en: 'protective gloves', es: 'guantes de protección', example: 'Wear protective gloves when handling cleaning chemicals.', exampleEs: 'Use guantes al manipular químicos de limpieza.' },
    ],
    dialogues: [
      {
        id: 'wet-floor',
        title: 'Handling a Minor Spill & Guest Safety',
        setting: 'Hotel Lobby',
        lines: [
          { speaker: 'Staff', role: 'staff', text: 'Excuse me, please watch your step — water spilled near the terrace door.', es: 'Disculpe, tenga cuidado — se derramó agua cerca de la terraza.' },
          { speaker: 'Guest', role: 'guest', text: 'Oh, thank you for warning me!', es: '¡Oh, gracias por avisarme!' },
          { speaker: 'Staff', role: 'staff', text: 'I am placing the wet floor sign right now and housekeeping will dry it immediately.', es: 'Coloco el rótulo de piso mojado y limpieza lo secará de inmediato.' },
        ],
      },
    ],
    checklistTask: {
      title: 'Workplace Safety Inspection',
      instructions: 'Complete this quick safety walkthrough across reception, dining, and hallway zones.',
      items: [
        'Emergency exits unlocked and free of luggage or boxes',
        'Green exit signs visible and fire extinguisher accessible',
        'First-aid kit stocked with bandages and antiseptic',
        'Wet floor warning cones ready near pool and dining areas',
        'Staff know Costa Rica emergency number (911) and assembly point',
      ],
    },
    quiz: [
      { id: 'g11u4q-1', category: 'Emergencies', prompt: 'What must guests NEVER use during a fire evacuation?', options: ['Elevator', 'Stairs', 'Exit signs'], answerIndex: 0, explanation: 'Elevators can trap people if power fails during a fire.' },
      { id: 'g11u4q-2', category: 'Prevention', prompt: 'Which sign warns guests right after mopping?', options: ['Wet floor', 'Menu special', 'Check-out'], answerIndex: 0, explanation: 'Yellow wet floor signs prevent slip-and-fall accidents.' },
      { id: 'g11u4q-3', category: 'First Aid', prompt: 'Where are bandages kept for minor cuts?', options: ['First-aid kit', 'Luggage cart', 'Oven'], answerIndex: 0, explanation: 'Every reception and kitchen should keep a stocked first-aid kit.' },
    ],
    simulations: [
      {
        id: 'g11u4s-1',
        context: 'Earthquake Safety',
        guestLine: '“The ground is shaking! Should I run outside right away?”',
        options: [
          { label: 'Stay calm! Step away from glass, drop, cover under a sturdy table, and hold on until shaking stops.', feedback: 'Correct: calm, accurate earthquake guidance.', isCorrect: true },
          { label: 'Take the elevator down quickly.', feedback: 'Extremely dangerous during earthquakes.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Safety Rules Card',
      instructions: 'Write 35–60 words listing 4 simple safety rules for guests or staff at a rural lodge.',
      minWords: 35,
      maxWords: 60,
      starters: ['For your safety, please', 'Do not block', 'In case of emergency,', 'Always follow the'],
      placeholder: 'For your safety, please watch your step around the pool area…',
    },
  },
};
