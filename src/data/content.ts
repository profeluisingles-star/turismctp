import type {
  BookPdfReference,
  BookTask,
  DialogueScene,
  HourNumber,
  LanguageExpression,
  QuizQuestion,
  RoomType,
  SentenceBuilderItem,
  SimulationScenario,
  SpellingNameItem,
  TabId,
  VocabCategory,
  VocabItem,
} from '../types/academy';

export const IMAGES = {
  heroLodge: '/src/assets/images/hero_lake_lodge_1798068225952.jpg',
  hotelReception: '/src/assets/images/scene_hotel_reception_1798068226611.jpg',
  restaurantDining: '/src/assets/images/scene_restaurant_dining_1798068226740.jpg',
  arenalTour: '/src/assets/images/scene_arenal_tour_1798068228273.jpg',
  roomDoubleLake: '/src/assets/images/room_double_lake_1798068228127.jpg',
  roomSuiteTropical: '/src/assets/images/room_suite_tropical_1798068231277.jpg',
} as const;

export const LETTER_AUDIO: Record<string, string> = {
  A: '/audio/l/letter_a.mp3',
  C: '/audio/l/letter_c.mp3',
  D: '/audio/l/letter_d.mp3',
  E: '/audio/l/letter_e.mp3',
  G: '/audio/l/letter_g.mp3',
  H: '/audio/l/letter_h.mp3',
  I: '/audio/l/letter_i.mp3',
  J: '/audio/l/letter_j.mp3',
  L: '/audio/l/letter_l.mp3',
  M: '/audio/l/letter_m.mp3',
  N: '/audio/l/letter_n.mp3',
  Q: '/audio/l/letter_q.mp3',
  R: '/audio/l/letter_r.mp3',
  S: '/audio/l/letter_s.mp3',
  T: '/audio/l/letter_t.mp3',
  U: '/audio/l/letter_u.mp3',
  V: '/audio/l/letter_v.mp3',
  W: '/audio/l/letter_w.mp3',
  Z: '/audio/l/letter_z.mp3',
};

export const HOUR_META: Record<
  HourNumber,
  { title: string; subtitle: string; canDo: string; tabs: TabId[]; requiredKeys: string[] }
> = {
  1: {
    title: 'Hour 1',
    subtitle: 'Key Vocabulary & Memory',
    canDo: 'recognize key booking words',
    tabs: ['Vocabulary', 'Memory', 'Checkpoint 1'],
    requiredKeys: ['Vocabulary', 'Memory', 'c1'],
  },
  2: {
    title: 'Hour 2',
    subtitle: 'Language, Dialogues & Spelling',
    canDo: 'make polite requests and take a name',
    tabs: ['Language', 'Dialogues', 'Spelling', 'Sentences', 'Checkpoint 2'],
    requiredKeys: ['Dialogues', 'Spelling', 'Sentences', 'c2'],
  },
  3: {
    title: 'Hour 3',
    subtitle: 'Quiz & Live Call Practice',
    canDo: 'solve a problem on a call',
    tabs: ['Quiz', 'Simulation', 'Checkpoint 3'],
    requiredKeys: ['Quiz', 'Simulation', 'c3'],
  },
  4: {
    title: 'Hour 4',
    subtitle: 'Booking, Writing & Evidence',
    canDo: 'complete and confirm a reservation',
    tabs: ['Booking', 'Writing', 'With your books', 'Book pages', 'Summary'],
    requiredKeys: ['Booking', 'Writing', 'c4'],
  },
};

export const TAB_TO_HOUR: Record<TabId, HourNumber> = {
  Vocabulary: 1,
  Memory: 1,
  'Checkpoint 1': 1,
  Language: 2,
  Dialogues: 2,
  Spelling: 2,
  Sentences: 2,
  'Checkpoint 2': 2,
  Quiz: 3,
  Simulation: 3,
  'Checkpoint 3': 3,
  Booking: 4,
  Writing: 4,
  'With your books': 4,
  'Book pages': 4,
  Summary: 4,
};

export const VOCAB_CATEGORY_META: Record<
  VocabCategory,
  { label: string; image: string; alt: string; description: string }
> = {
  Hotel: {
    label: 'Hotel',
    image: IMAGES.hotelReception,
    alt: 'Modern wooden hotel reception desk with warm daylight and tropical plants',
    description: 'Room types, check-in, rates, and guest preferences',
  },
  Restaurant: {
    label: 'Restaurant',
    image: IMAGES.restaurantDining,
    alt: 'Open-air Costa Rican lodge restaurant table set for four overlooking a lake',
    description: 'Tables, special requests, service, and payment',
  },
  Travel: {
    label: 'Travel',
    image: IMAGES.arenalTour,
    alt: 'Arenal Volcano rainforest trail with white tour shuttle in the distance',
    description: 'Tours, shuttles, tickets, and confirmation policies',
  },
};

export const VOCABULARY: VocabItem[] = [
  // Hotel (14 original with studio audio + 4 enriched)
  { id: 'h-0', category: 'Hotel', en: 'single room', es: 'habitación sencilla', example: 'Do you have a single room available tonight?', exampleEs: '¿Tiene una habitación sencilla disponible esta noche?', audioUrl: '/audio/w/hotel_0.mp3' },
  { id: 'h-1', category: 'Hotel', en: 'double room', es: 'habitación doble', example: 'I would like a double room with a lake view.', exampleEs: 'Quisiera una habitación doble con vista al lago.', audioUrl: '/audio/w/hotel_1.mp3' },
  { id: 'h-2', category: 'Hotel', en: 'twin room', es: 'dos camas', example: 'We have a twin room with two separate beds.', exampleEs: 'Tenemos una habitación con dos camas separadas.', audioUrl: '/audio/w/hotel_2.mp3' },
  { id: 'h-3', category: 'Hotel', en: 'suite', es: 'suite', example: 'Our family suite fits up to four guests.', exampleEs: 'Nuestra suite familiar tiene espacio para cuatro huéspedes.', audioUrl: '/audio/w/hotel_3.mp3' },
  { id: 'h-4', category: 'Hotel', en: 'check-in', es: 'registro de entrada', example: 'Check-in starts at two in the afternoon.', exampleEs: 'El registro de entrada comienza a las dos de la tarde.', audioUrl: '/audio/w/hotel_4.mp3' },
  { id: 'h-5', category: 'Hotel', en: 'check-out', es: 'salida', example: 'Check-out is at eleven a.m. tomorrow.', exampleEs: 'La salida es mañana a las once de la mañana.', audioUrl: '/audio/w/hotel_5.mp3' },
  { id: 'h-6', category: 'Hotel', en: 'rate', es: 'tarifa', example: 'What is the nightly rate for the weekend?', exampleEs: '¿Cuál es la tarifa por noche para el fin de semana?', audioUrl: '/audio/w/hotel_6.mp3' },
  { id: 'h-7', category: 'Hotel', en: 'per night', es: 'por noche', example: 'The room is 75 dollars per night.', exampleEs: 'La habitación cuesta 75 dólares por noche.', audioUrl: '/audio/w/hotel_7.mp3' },
  { id: 'h-8', category: 'Hotel', en: 'breakfast included', es: 'desayuno incluido', example: 'Yes, traditional breakfast is included.', exampleEs: 'Sí, el desayuno típico está incluido.', audioUrl: '/audio/w/hotel_8.mp3' },
  { id: 'h-9', category: 'Hotel', en: 'lake view', es: 'vista al lago', example: 'Room 242 has a lovely lake view balcony.', exampleEs: 'La habitación 242 tiene un balcón con vista al lago.', audioUrl: '/audio/w/hotel_9.mp3' },
  { id: 'h-10', category: 'Hotel', en: 'non-smoking', es: 'para no fumadores', example: 'Is the room strictly non-smoking?', exampleEs: '¿La habitación es para no fumadores?', audioUrl: '/audio/w/hotel_10.mp3' },
  { id: 'h-11', category: 'Hotel', en: 'elevator', es: 'ascensor', example: 'Your room is to the left from the elevator.', exampleEs: 'Su habitación está a la izquierda del ascensor.', audioUrl: '/audio/w/hotel_11.mp3' },
  { id: 'h-12', category: 'Hotel', en: 'ground floor', es: 'planta baja', example: 'We can reserve a room on the ground floor.', exampleEs: 'Podemos reservar una habitación en la planta baja.', audioUrl: '/audio/w/hotel_12.mp3' },
  { id: 'h-13', category: 'Hotel', en: 'deposit', es: 'depósito', example: 'A small deposit holds your reservation.', exampleEs: 'Un pequeño depósito asegura su reservación.', audioUrl: '/audio/w/hotel_13.mp3' },
  { id: 'h-14', category: 'Hotel', en: 'vacancy', es: 'disponibilidad de cuartos', example: 'Do you have any vacancy for Friday night?', exampleEs: '¿Tiene cuartos disponibles para la noche del viernes?' },
  { id: 'h-15', category: 'Hotel', en: 'key card', es: 'tarjeta llave', example: 'Here is your key card for room 242.', exampleEs: 'Aquí tiene su tarjeta llave para la habitación 242.' },
  { id: 'h-16', category: 'Hotel', en: 'early check-in', es: 'entrada anticipada', example: 'Could we request an early check-in at noon?', exampleEs: '¿Podríamos solicitar entrada anticipada al mediodía?' },
  { id: 'h-17', category: 'Hotel', en: 'receptionist', es: 'recepcionista', example: 'Ask the receptionist for extra towels.', exampleEs: 'Pídale toallas adicionales al recepcionista.' },

  // Restaurant (12 original with studio audio + 4 enriched)
  { id: 'r-0', category: 'Restaurant', en: 'reservation', es: 'reservación', example: 'I have a dinner reservation under Mora.', exampleEs: 'Tengo una reservación para cenar a nombre de Mora.', audioUrl: '/audio/w/restaurant_0.mp3' },
  { id: 'r-1', category: 'Restaurant', en: 'party of four', es: 'grupo de cuatro', example: 'We have a table ready for a party of four.', exampleEs: 'Tenemos una mesa lista para un grupo de cuatro.', audioUrl: '/audio/w/restaurant_1.mp3' },
  { id: 'r-2', category: 'Restaurant', en: 'high chair', es: 'silla para bebé', example: 'Could you add one high chair to the table?', exampleEs: '¿Podría agregar una silla para bebé a la mesa?', audioUrl: '/audio/w/restaurant_2.mp3' },
  { id: 'r-3', category: 'Restaurant', en: 'window table', es: 'mesa junto a la ventana', example: 'We would prefer a window table if possible.', exampleEs: 'Preferiríamos una mesa junto a la ventana si es posible.', audioUrl: '/audio/w/restaurant_3.mp3' },
  { id: 'r-4', category: 'Restaurant', en: 'special request', es: 'solicitud especial', example: 'Do you have any special requests or allergies?', exampleEs: '¿Tiene alguna solicitud especial o alergia?', audioUrl: '/audio/w/restaurant_4.mp3' },
  { id: 'r-5', category: 'Restaurant', en: 'menu', es: 'menú', example: 'Here is our seasonal lunch menu.', exampleEs: 'Aquí tiene nuestro menú de almuerzo de temporada.', audioUrl: '/audio/w/restaurant_5.mp3' },
  { id: 'r-6', category: 'Restaurant', en: 'waiter', es: 'mesero', example: 'Your waiter will be with you in a moment.', exampleEs: 'Su mesero estará con usted en un momento.', audioUrl: '/audio/w/restaurant_6.mp3' },
  { id: 'r-7', category: 'Restaurant', en: 'appetizer', es: 'entrada', example: 'Would you like to start with an appetizer?', exampleEs: '¿Le gustaría empezar con una entrada?', audioUrl: '/audio/w/restaurant_7.mp3' },
  { id: 'r-8', category: 'Restaurant', en: 'main course', es: 'plato fuerte', example: 'For the main course, the fresh trout is popular.', exampleEs: 'Como plato fuerte, la trucha fresca es muy popular.', audioUrl: '/audio/w/restaurant_8.mp3' },
  { id: 'r-9', category: 'Restaurant', en: 'dessert', es: 'postre', example: 'Would you like to see the dessert menu?', exampleEs: '¿Le gustaría ver el menú de postres?', audioUrl: '/audio/w/restaurant_9.mp3' },
  { id: 'r-10', category: 'Restaurant', en: 'bill', es: 'cuenta', example: 'Could we have the bill, please?', exampleEs: '¿Nos puede traer la cuenta, por favor?', audioUrl: '/audio/w/restaurant_10.mp3' },
  { id: 'r-11', category: 'Restaurant', en: 'tip', es: 'propina', example: 'Service charge is included, and tips are optional.', exampleEs: 'El servicio está incluido y la propina es opcional.', audioUrl: '/audio/w/restaurant_11.mp3' },
  { id: 'r-12', category: 'Restaurant', en: 'terrace table', es: 'mesa en la terraza', example: 'A terrace table offers a clear view of the lake.', exampleEs: 'Una mesa en la terraza ofrece vista despejada al lago.' },
  { id: 'r-13', category: 'Restaurant', en: 'dietary restriction', es: 'restricción alimentaria', example: 'Please note one vegetarian dietary restriction.', exampleEs: 'Por favor anote una restricción vegetariana.' },
  { id: 'r-14', category: 'Restaurant', en: 'beverages', es: 'bebidas', example: 'Natural fruit juices are listed under beverages.', exampleEs: 'Los jugos naturales aparecen en la sección de bebidas.' },
  { id: 'r-15', category: 'Restaurant', en: 'fully booked', es: 'lleno / sin mesas', example: 'We are fully booked at seven, but eight is open.', exampleEs: 'Estamos llenos a las siete, pero hay espacio a las ocho.' },

  // Travel (13 original with studio audio + 4 enriched)
  { id: 't-0', category: 'Travel', en: 'booking', es: 'reserva', example: 'Your tour booking is confirmed for Tuesday.', exampleEs: 'Su reserva del tour está confirmada para el martes.', audioUrl: '/audio/w/travel_0.mp3' },
  { id: 't-1', category: 'Travel', en: 'availability', es: 'disponibilidad', example: 'Let me check availability for next week.', exampleEs: 'Permítame revisar la disponibilidad para la próxima semana.', audioUrl: '/audio/w/travel_1.mp3' },
  { id: 't-2', category: 'Travel', en: 'confirmation number', es: 'número de confirmación', example: 'Your confirmation number is AR-402.', exampleEs: 'Su número de confirmación es AR-402.', audioUrl: '/audio/w/travel_2.mp3' },
  { id: 't-3', category: 'Travel', en: 'cancellation policy', es: 'política de cancelación', example: 'Our cancellation policy allows free changes 24 hours before.', exampleEs: 'Nuestra política de cancelación permite cambios sin costo 24 horas antes.', audioUrl: '/audio/w/travel_3.mp3' },
  { id: 't-4', category: 'Travel', en: 'travel agent', es: 'agente de viajes', example: 'Speak with our travel agent to plan your route.', exampleEs: 'Hable con nuestro agente de viajes para planear su ruta.', audioUrl: '/audio/w/travel_4.mp3' },
  { id: 't-5', category: 'Travel', en: 'tour package', es: 'paquete turístico', example: 'This tour package includes guide, lunch, and transport.', exampleEs: 'Este paquete turístico incluye guía, almuerzo y transporte.', audioUrl: '/audio/w/travel_5.mp3' },
  { id: 't-6', category: 'Travel', en: 'itinerary', es: 'itinerario', example: 'I will email your full day itinerary shortly.', exampleEs: 'Le enviaré por correo su itinerario del día en breve.', audioUrl: '/audio/w/travel_6.mp3' },
  { id: 't-7', category: 'Travel', en: 'departure', es: 'salida de viaje', example: 'Departure from the lodge lobby is at 8:00 a.m.', exampleEs: 'La salida desde el vestíbulo es a las 8:00 a.m.', audioUrl: '/audio/w/travel_7.mp3' },
  { id: 't-8', category: 'Travel', en: 'arrival', es: 'llegada', example: 'Estimated arrival back at Tronadora is 5:00 p.m.', exampleEs: 'La llegada estimada de regreso a Tronadora es a las 5:00 p.m.', audioUrl: '/audio/w/travel_8.mp3' },
  { id: 't-9', category: 'Travel', en: 'shuttle service', es: 'traslado', example: 'Is airport shuttle service included in the rate?', exampleEs: '¿El servicio de traslado al aeropuerto está incluido en la tarifa?', audioUrl: '/audio/w/travel_9.mp3' },
  { id: 't-10', category: 'Travel', en: 'one-way ticket', es: 'boleto de ida', example: 'I only need a one-way ticket to La Fortuna.', exampleEs: 'Solo necesito un boleto de ida a La Fortuna.', audioUrl: '/audio/w/travel_10.mp3' },
  { id: 't-11', category: 'Travel', en: 'round trip', es: 'ida y vuelta', example: 'The round trip transfer saves ten dollars.', exampleEs: 'El traslado de ida y vuelta ahorra diez dólares.', audioUrl: '/audio/w/travel_11.mp3' },
  { id: 't-12', category: 'Travel', en: 'beachfront', es: 'frente a la playa', example: 'Next month they want a beachfront bungalow.', exampleEs: 'El próximo mes quieren un bungalow frente a la playa.', audioUrl: '/audio/w/travel_12.mp3' },
  { id: 't-13', category: 'Travel', en: 'pick-up point', es: 'punto de recogida', example: 'The main reception is your morning pick-up point.', exampleEs: 'La recepción principal es su punto de recogida matutino.' },
  { id: 't-14', category: 'Travel', en: 'local guide', es: 'guía local', example: 'A bilingual local guide accompanies the hike.', exampleEs: 'Un guía local bilingüe acompaña la caminata.' },
  { id: 't-15', category: 'Travel', en: 'entrance fee', es: 'costo de entrada', example: 'The national park entrance fee is already covered.', exampleEs: 'El costo de entrada al parque nacional ya está cubierto.' },
  { id: 't-16', category: 'Travel', en: 'reschedule', es: 'reprogramar', example: 'You can reschedule for Wednesday if it rains heavily.', exampleEs: 'Puede reprogramar para el miércoles si llueve fuerte.' },
];

export const LANGUAGE_EXPRESSIONS: LanguageExpression[] = [
  { id: 'ex-0', category: 'Requests', en: 'I would like to book a table for two, please.', es: 'Quisiera reservar una mesa para dos, por favor.', tip: 'Always prefer “I would like” over “I want” with guests.', audioUrl: '/audio/e/expr_0.mp3' },
  { id: 'ex-1', category: 'Questions', en: 'How many nights will you be staying?', es: '¿Cuántas noches se va a hospedar?', tip: 'Use “how many” for countable nouns like nights or guests.', audioUrl: '/audio/e/expr_1.mp3' },
  { id: 'ex-2', category: 'Dates & Times', en: 'When would you like to arrive?', es: '¿Cuándo le gustaría llegar?', tip: 'Confirm exact day of week and calendar date.', audioUrl: '/audio/e/expr_2.mp3' },
  { id: 'ex-3', category: 'Dates & Times', en: 'The tour leaves at eight on Friday.', es: 'El tour sale a las ocho el viernes.', tip: 'Use “at” + clock time, and “on” + day of the week.', audioUrl: '/audio/e/expr_3.mp3' },
  { id: 'ex-4', category: 'Directions', en: 'It is on the second floor, to your left from the elevator.', es: 'Está en el segundo piso, a su izquierda desde el ascensor.', tip: 'Use “on” for floors and “to your left/right” for orientation.', audioUrl: '/audio/e/expr_4.mp3' },
  { id: 'ex-5', category: 'Clarifying', en: 'Could you spell that, please?', es: '¿Podría deletrearlo, por favor?', tip: 'Always double-check unfamiliar surnames politely.', audioUrl: '/audio/e/expr_5.mp3' },
  { id: 'ex-6', category: 'Requests', en: 'Could I have your full name and phone number?', es: '¿Podría darme su nombre completo y número de teléfono?', tip: '“Could I…” sounds warmer and more professional than “Give me…”.' },
  { id: 'ex-7', category: 'Questions', en: 'Is transportation included in the tour price?', es: '¿El transporte está incluido en el precio del tour?', tip: 'Useful to clarify hidden costs before confirming.' },
  { id: 'ex-8', category: 'Questions', en: 'What is the cancellation policy for this booking?', es: '¿Cuál es la política de cancelación para esta reserva?', tip: 'Mention free-change deadlines clearly (e.g., 24 hours).' },
  { id: 'ex-9', category: 'Clarifying', en: 'Let me repeat those details to confirm.', es: 'Permítame repetir esos datos para confirmar.', tip: 'Closing with a quick recap prevents reservation errors.' },
  { id: 'ex-10', category: 'Clarifying', en: 'I am sorry, we are fully booked that weekend. Would you like a twin room instead?', es: 'Lo siento, estamos llenos ese fin de semana. ¿Le gustaría una habitación de dos camas?', tip: 'Never stop at “no” — apologize and offer an alternative.' },
  { id: 'ex-11', category: 'Directions', en: 'Turn right at the front desk and walk past the terrace.', es: 'Gire a la derecha en la recepción y camine pasando la terraza.', tip: 'Give simple landmark-based directions guests can remember.' },
];

export const DIALOGUES: DialogueScene[] = [
  {
    id: 'Hotel',
    title: 'Lake Breeze Lodge',
    subtitle: 'Hotel room reservation call',
    setting: 'Front Desk · Telephone Booking',
    image: IMAGES.hotelReception,
    imageAlt: 'Bright boutique lodge reception desk with wooden counter and tropical garden view',
    durationHint: '7 lines · Studio audio',
    keyDetails: ['Double room · lake view', '2 nights (Fri–Sun)', 'Room 242 · $75/night', 'Breakfast included · non-smoking'],
    lines: [
      { speaker: 'Receptionist', role: 'staff', text: 'Good afternoon. Welcome to Lake Breeze Lodge. May I help you?', es: 'Buenas tardes. Bienvenido a Lake Breeze Lodge. ¿En qué le puedo ayudar?', audioUrl: '/audio/d/hotel_0.mp3' },
      { speaker: 'Guest', role: 'guest', text: 'Yes, please. I would like to have a double room with a lake view.', es: 'Sí, por favor. Quisiera una habitación doble con vista al lago.', audioUrl: '/audio/d/hotel_1.mp3' },
      { speaker: 'Receptionist', role: 'staff', text: 'Certainly. How many nights will you be staying?', es: 'Con gusto. ¿Cuántas noches se va a hospedar?', audioUrl: '/audio/d/hotel_2.mp3' },
      { speaker: 'Guest', role: 'guest', text: 'For two nights, from Friday to Sunday.', es: 'Por dos noches, de viernes a domingo.', audioUrl: '/audio/d/hotel_3.mp3' },
      { speaker: 'Receptionist', role: 'staff', text: 'We have room 242. It is 75 dollars per night, with breakfast included.', es: 'Tenemos la habitación 242. Cuesta 75 dólares por noche, con desayuno incluido.', audioUrl: '/audio/d/hotel_4.mp3' },
      { speaker: 'Guest', role: 'guest', text: 'That sounds great. Is it non-smoking?', es: 'Excelente. ¿Es para no fumadores?', audioUrl: '/audio/d/hotel_5.mp3' },
      { speaker: 'Receptionist', role: 'staff', text: 'Yes, it is. It is on the second floor, to your left from the elevator.', es: 'Sí, lo es. Está en el segundo piso, a su izquierda desde el ascensor.', audioUrl: '/audio/d/hotel_6.mp3' },
    ],
  },
  {
    id: 'Restaurant',
    title: 'Fogón Tronadora',
    subtitle: 'Dinner table reservation',
    setting: 'Host Stand · Evening Booking',
    image: IMAGES.restaurantDining,
    imageAlt: 'Open-air restaurant dining table for four overlooking lake and green mountains',
    durationHint: '7 lines · Studio audio',
    keyDetails: ['Party of 4 · Saturday', '7:00 p.m.', 'High chair requested', 'Under Laura Mora'],
    lines: [
      { speaker: 'Host', role: 'staff', text: 'Good evening, Fogón Tronadora. What can I do for you?', es: 'Buenas noches, Fogón Tronadora. ¿Qué puedo hacer por usted?', audioUrl: '/audio/d/restaurant_0.mp3' },
      { speaker: 'Caller', role: 'guest', text: 'I would like a table for four on Saturday, please.', es: 'Quisiera una mesa para cuatro el sábado, por favor.', audioUrl: '/audio/d/restaurant_1.mp3' },
      { speaker: 'Host', role: 'staff', text: 'What time would you like?', es: '¿A qué hora le gustaría?', audioUrl: '/audio/d/restaurant_2.mp3' },
      { speaker: 'Caller', role: 'guest', text: "At seven o'clock. We also need a high chair.", es: 'A las siete en punto. También necesitamos una silla para bebé.', audioUrl: '/audio/d/restaurant_3.mp3' },
      { speaker: 'Host', role: 'staff', text: 'No problem. May I have your name?', es: 'No hay problema. ¿Me puede dar su nombre?', audioUrl: '/audio/d/restaurant_4.mp3' },
      { speaker: 'Caller', role: 'guest', text: 'My name is Laura Mora.', es: 'Mi nombre es Laura Mora.', audioUrl: '/audio/d/restaurant_5.mp3' },
      { speaker: 'Host', role: 'staff', text: 'Thank you, Ms. Mora. Your table is reserved.', es: 'Gracias, señora Mora. Su mesa está reservada.', audioUrl: '/audio/d/restaurant_6.mp3' },
    ],
  },
  {
    id: 'Travel agency',
    title: 'Arenal Volcano Tour',
    subtitle: 'Full-day guided excursion',
    setting: 'Tour Desk · Day Trip Booking',
    image: IMAGES.arenalTour,
    imageAlt: 'Arenal Volcano rising above lush rainforest with tour shuttle and viewpoint path',
    durationHint: '7 lines · Studio audio',
    keyDetails: ['2 people · Next Tuesday', 'Shuttle 8:00 a.m. – 5:00 p.m.', '$60 per person ($120 total)', 'Lunch included'],
    lines: [
      { speaker: 'Agent', role: 'staff', text: 'Good morning. How can I help you?', es: 'Buenos días. ¿Cómo le puedo ayudar?', audioUrl: '/audio/d/travel_agency_0.mp3' },
      { speaker: 'Client', role: 'guest', text: 'I would like to book a tour to Arenal Volcano for two people.', es: 'Quisiera reservar un tour al Volcán Arenal para dos personas.', audioUrl: '/audio/d/travel_agency_1.mp3' },
      { speaker: 'Agent', role: 'staff', text: 'When would you like to go?', es: '¿Cuándo le gustaría ir?', audioUrl: '/audio/d/travel_agency_2.mp3' },
      { speaker: 'Client', role: 'guest', text: 'Next Tuesday. Is transportation included?', es: 'El próximo martes. ¿Está incluido el transporte?', audioUrl: '/audio/d/travel_agency_3.mp3' },
      { speaker: 'Agent', role: 'staff', text: 'Yes. The shuttle leaves at 8 a.m. and returns at 5 p.m.', es: 'Sí. El traslado sale a las 8 a.m. y regresa a las 5 p.m.', audioUrl: '/audio/d/travel_agency_4.mp3' },
      { speaker: 'Client', role: 'guest', text: 'How much is it?', es: '¿Cuánto cuesta?', audioUrl: '/audio/d/travel_agency_5.mp3' },
      { speaker: 'Agent', role: 'staff', text: 'It is 60 dollars per person, including lunch.', es: 'Cuesta 60 dólares por persona, con almuerzo incluido.', audioUrl: '/audio/d/travel_agency_6.mp3' },
    ],
  },
  {
    id: 'Check-in change',
    title: 'Changing a Booking',
    subtitle: 'Bonus scenario: moving dates & room type',
    setting: 'Reservations Desk · Modification Call',
    image: IMAGES.roomDoubleLake,
    imageAlt: 'Sunlit eco-lodge double bedroom opening to a lake-view balcony',
    durationHint: '6 lines · Speech audio',
    isBonus: true,
    keyDetails: ['Moved May 3 → May 6', 'Changed to twin room', 'No change fee (72h notice)', 'Confirmation updated'],
    lines: [
      { speaker: 'Receptionist', role: 'staff', text: 'Good afternoon, Lake Breeze Lodge reservations. This is Carlos speaking.', es: 'Buenas tardes, reservaciones de Lake Breeze Lodge. Le habla Carlos.' },
      { speaker: 'Guest', role: 'guest', text: 'Hello. Is it too late to change my reservation from May 3 to May 6?', es: 'Hola. ¿Es demasiado tarde para cambiar mi reserva del 3 al 6 de mayo?' },
      { speaker: 'Receptionist', role: 'staff', text: 'Not at all. May I have your confirmation number and surname, please?', es: 'Para nada. ¿Me puede indicar su número de confirmación y apellido, por favor?' },
      { speaker: 'Guest', role: 'guest', text: 'It is LB-219, and my surname is Quesada. Could we switch to a twin room?', es: 'Es LB-219 y mi apellido es Quesada. ¿Podríamos cambiar a una habitación de dos camas?' },
      { speaker: 'Receptionist', role: 'staff', text: 'Let me check. Yes, a twin room is open for May 6 with no extra fee.', es: 'Déjeme revisar. Sí, tenemos dos camas disponibles para el 6 de mayo sin cargo adicional.' },
      { speaker: 'Guest', role: 'guest', text: 'Thank you so much for your help!', es: '¡Muchas gracias por su ayuda!' },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { id: 'q-1', category: 'Hotel Dialogue', prompt: 'How long will the hotel guest stay?', options: ['One night', 'Two nights', 'Three nights'], answerIndex: 1, explanation: 'Friday to Sunday is two nights.', listenText: 'For two nights, from Friday to Sunday.' },
  { id: 'q-2', category: 'Hotel Dialogue', prompt: 'Where is room 242?', options: ['Ground floor', 'Second floor', 'Third floor'], answerIndex: 1, explanation: 'The receptionist says it is on the second floor, to your left from the elevator.' },
  { id: 'q-3', category: 'Restaurant Dialogue', prompt: 'What extra item does the caller need?', options: ['A window', 'A high chair', 'A menu'], answerIndex: 1, explanation: 'She says: "We also need a high chair."' },
  { id: 'q-4', category: 'Restaurant Dialogue', prompt: 'What time is the dinner reservation?', options: ['6:00 p.m.', '7:00 p.m.', '8:00 p.m.'], answerIndex: 1, explanation: 'She asks for seven o’clock.' },
  { id: 'q-5', category: 'Tour Dialogue', prompt: 'What is the total tour price for two?', options: ['$60', '$100', '$120'], answerIndex: 2, explanation: '$60 per person × 2 guests = $120 total.' },
  { id: 'q-6', category: 'Polite Language', prompt: 'Which is a polite request?', options: ['Give me a room.', 'I would like a room.', 'I want room now.'], answerIndex: 1, explanation: '“I would like” is the polite standard form in hospitality.' },
  { id: 'q-7', category: 'Grammar', prompt: '___ nights will you be staying?', options: ['How much', 'How long', 'How many'], answerIndex: 2, explanation: 'Nights are countable, so we use “how many”.' },
  { id: 'q-8', category: 'Prepositions', prompt: 'The elevator is ___ your left.', options: ['to', 'at', 'of'], answerIndex: 0, explanation: 'The fixed directional expression is “to your left”.' },
  { id: 'q-9', category: 'Prepositions', prompt: 'The shuttle leaves ___ 8:00 a.m. ___ Tuesday.', options: ['at / on', 'on / at', 'in / on'], answerIndex: 0, explanation: 'Use “at” for clock times and “on” for days of the week.' },
  { id: 'q-10', category: 'Vocabulary', prompt: 'Which term means a room with two separate beds?', options: ['single room', 'twin room', 'suite'], answerIndex: 1, explanation: 'A twin room has two separate single beds.' },
  { id: 'q-11', category: 'Service Policy', prompt: 'A guest wants to avoid paying if plans change. What should you explain?', options: ['Cancellation policy', 'Tip percentage', 'Main course'], answerIndex: 0, explanation: 'The cancellation policy explains deadlines and change fees.' },
  { id: 'q-12', category: 'Clarifying', prompt: 'If you did not catch a surname on the phone, you ask:', options: ['Forget your name.', 'Could you spell that, please?', 'Speak louder right now.'], answerIndex: 1, explanation: '“Could you spell that, please?” is courteous and accurate.' },
];

export const SIMULATIONS: SimulationScenario[] = [
  {
    id: 'sim-1',
    context: 'Incoming Phone Call · Opening',
    roleLabel: 'Guest calls Lake Breeze Lodge',
    callerLine: '“I need a room next weekend.”',
    options: [
      { label: 'Which dates exactly, please?', feedback: 'Correct: confirm exact check-in and check-out dates before checking availability.', isCorrect: true },
      { label: 'OK, bye.', feedback: 'Ends the call without helping the guest.', isCorrect: false },
      { label: 'Room 5.', feedback: 'Assigns a room with no dates, rate, or guest name.', isCorrect: false },
    ],
  },
  {
    id: 'sim-2',
    context: 'Room Unavailable · Problem Solving',
    roleLabel: 'Double rooms are sold out',
    callerLine: '“Do you have any double rooms left for Saturday?”',
    options: [
      { label: 'No rooms.', feedback: 'Too direct and offers no helpful alternative.', isCorrect: false },
      { label: 'I’m sorry, but we have a twin room available.', feedback: 'Correct: apologize politely and immediately offer an alternative option.', isCorrect: true },
      { label: 'Call another day.', feedback: 'You lose the reservation and solve nothing.', isCorrect: false },
    ],
  },
  {
    id: 'sim-3',
    context: 'Taking Details · Active Listening',
    roleLabel: 'Line has background noise',
    callerLine: '“My surname is spelled W-H-I-T-M-A-N…” (too fast)',
    options: [
      { label: 'Guess it silently.', feedback: 'A misspelled surname can lose the guest’s booking.', isCorrect: false },
      { label: 'Could you spell that again, please?', feedback: 'Correct: ask politely for repetition to keep records accurate.', isCorrect: true },
      { label: 'Skip the name.', feedback: 'Every reservation requires a verified guest name.', isCorrect: false },
    ],
  },
  {
    id: 'sim-4',
    context: 'Closing the Call · Verification',
    roleLabel: 'All details collected',
    callerLine: '“Alright, I think that covers everything.”',
    options: [
      { label: 'Repeat name, dates, room type, and total price.', feedback: 'Correct: verbal confirmation prevents costly mistakes.', isCorrect: true },
      { label: 'Hang up quickly.', feedback: 'The guest gets no chance to spot errors.', isCorrect: false },
      { label: 'Ask for their email password.', feedback: 'Never ask guests for private passwords.', isCorrect: false },
    ],
  },
  {
    id: 'sim-5',
    context: 'Restaurant Request · Special Needs',
    roleLabel: 'Family dinner booking',
    callerLine: '“One guest is vegetarian and we are bringing a baby.”',
    options: [
      { label: 'Noted — I’ll add a high chair and inform our kitchen about the vegetarian meal.', feedback: 'Correct: acknowledge both special requests warmly and confirm action.', isCorrect: true },
      { label: 'They can just order salad later.', feedback: 'Dismisses the guest’s dietary need.', isCorrect: false },
      { label: 'Babies are usually fine on regular chairs.', feedback: 'Unsafe and ignores hospitality standards.', isCorrect: false },
    ],
  },
  {
    id: 'sim-6',
    context: 'Tour Schedule · Weather Question',
    roleLabel: 'Arenal Volcano excursion',
    callerLine: '“What happens if it rains heavily on Tuesday morning?”',
    options: [
      { label: 'Too bad, no refunds ever.', feedback: 'Unhelpful and poorly communicates policy.', isCorrect: false },
      { label: 'Our cancellation policy lets you reschedule free of charge 24 hours ahead.', feedback: 'Correct: give clear policy details and offer a reassuring solution.', isCorrect: true },
      { label: 'I don’t know, ask the driver.', feedback: 'Staff should know basic booking policies.', isCorrect: false },
    ],
  },
];

export const SENTENCE_BUILDERS: SentenceBuilderItem[] = [
  { id: 'sb-0', target: 'I would like to book a double room', es: 'Quisiera reservar una habitación doble', hint: 'Polite request starter' },
  { id: 'sb-1', target: 'Could you spell your name please', es: '¿Podría deletrear su nombre, por favor?', hint: 'Asking to clarify spelling' },
  { id: 'sb-2', target: 'How many nights will you be staying', es: '¿Cuántas noches se va a hospedar?', hint: 'Countable question form' },
  { id: 'sb-3', target: 'Is it too late to change my reservation', es: '¿Es demasiado tarde para cambiar mi reservación?', hint: 'Modification question' },
  { id: 'sb-4', target: 'What time does the shuttle leave', es: '¿A qué hora sale el traslado?', hint: 'Schedule question' },
  { id: 'sb-5', target: 'Breakfast is included in the nightly rate', es: 'El desayuno está incluido en la tarifa por noche', hint: 'Explaining amenities' },
  { id: 'sb-6', target: 'Your table for four is reserved at seven', es: 'Su mesa para cuatro está reservada a las siete', hint: 'Confirming a dinner booking' },
];

export const SPELLING_NAMES: SpellingNameItem[] = [
  { name: 'Vargas', originHint: '6 letters', context: 'Hotel guest arriving Friday' },
  { name: 'Quesada', originHint: '7 letters', context: 'Restaurant booking at 7:00' },
  { name: 'Jimenez', originHint: '7 letters', context: 'Arenal Volcano tour guest' },
  { name: 'Whitman', originHint: '7 letters', context: 'Suite reservation from Boston' },
  { name: 'Schultz', originHint: '7 letters', context: 'Twin room inquiry for May' },
  { name: 'Salazar', originHint: '7 letters', context: 'Shuttle pick-up at 8:00 a.m.' },
  { name: 'Navarro', originHint: '7 letters', context: 'Late check-in note' },
  { name: 'Guzman', originHint: '6 letters', context: 'Window table confirmation' },
  { name: 'Mendez', originHint: '6 letters', context: 'Round trip tour transfer' },
];

export const ROOM_TYPES: RoomType[] = [
  {
    id: 'single',
    name: 'Single Room',
    rate: 50,
    maxGuests: 1,
    beds: '1 Queen Bed',
    view: 'Tropical Garden',
    features: ['Non-smoking', 'Free Wi-Fi', 'Work desk'],
    imageAlt: 'Cozy garden single room style card',
  },
  {
    id: 'double',
    name: 'Double Lake View',
    rate: 75,
    maxGuests: 2,
    beds: '1 King or Double Bed',
    view: 'Lake Arenal Balcony',
    features: ['Private balcony', 'Breakfast included', 'Non-smoking'],
    image: IMAGES.roomDoubleLake,
    imageAlt: 'Sunlit double hotel room with wooden balcony overlooking a tranquil mountain lake',
  },
  {
    id: 'twin',
    name: 'Twin Room',
    rate: 80,
    maxGuests: 2,
    beds: '2 Single Beds',
    view: 'Mountain Ridge',
    features: ['Ideal for friends', 'Ground or 2nd floor', 'Non-smoking'],
    imageAlt: 'Two-bed twin room style card',
  },
  {
    id: 'suite',
    name: 'Family Rainforest Suite',
    rate: 120,
    maxGuests: 4,
    beds: '1 King + Sofa Bed',
    view: 'Rainforest Canopy',
    features: ['Separate lounge', 'Breakfast included', 'Max 4 guests'],
    image: IMAGES.roomSuiteTropical,
    imageAlt: 'Spacious eco-luxury suite with king bed, seating area, and rainforest windows',
  },
];

export const MODEL_SENTENCES = [
  'Dear Mr./Ms. ___,',
  'Thank you for choosing Lake Breeze Lodge.',
  'I am pleased to confirm your reservation for ___ nights, from ___ to ___.',
  'The rate is $___ per night, breakfast included.',
  'Your confirmation code is ___.',
  'Please contact us if you have any special requests.',
];

export const RUBRIC_CRITERIA = [
  'Greeting and courtesy',
  'Questions and structures',
  'Vocabulary',
  'Pronunciation and fluency',
  'Correct confirmation',
];

export const BOOK_TASKS: BookTask[] = [
  {
    id: 0,
    book: 'Universidad Nacional, Basic English for Tourism (2014)',
    pages: 'PDF pages 12–17: introductions and phone calls',
    prompt: 'Role-play: answer the phone at a rural lodge. Greet, give the business and your name, ask who is calling, and offer help.',
    checklist: ['Time-of-day greeting', 'Business + your name', 'Polite offer to help'],
  },
  {
    id: 1,
    book: 'Universidad Nacional, Basic English for Tourism (2014)',
    pages: 'PDF pages 18–20: apologies, could / would',
    prompt: 'The guest got the wrong room and the bill is not right. Apologize and solve it using "Would you like…?"',
    checklist: ['Clear apology', 'Use could / would', 'Offer a concrete solution'],
  },
  {
    id: 2,
    book: 'Berlitz, English for Hotel & Travel, Level 1',
    pages: 'PDF pages 4–9: greeting customers',
    prompt: 'Welcome a walk-in guest, ask for the reservation, and spell the surname.',
    checklist: ['Warm welcome', 'Check reservation name', 'Spell surname aloud'],
  },
  {
    id: 3,
    book: 'Berlitz, English for Hotel & Travel, Level 1',
    pages: 'PDF pages 22–24: changing reservations',
    prompt: 'A guest moves arrival from May 3 to May 6 and wants a twin room. Write the dialogue, including any fee.',
    checklist: ['Confirm old & new dates', 'Room change to twin', 'State fee policy clearly'],
  },
  {
    id: 4,
    book: 'Swisscontact, English for Tourism, Tour & Travel',
    pages: 'PDF pages 88–92: telephone and reservation dialogues',
    prompt: 'Take a call: collect name, dates, room type, phone, e-mail, and special requests.',
    checklist: ['Guest contact info', 'Dates & room type', 'Recap before hanging up'],
  },
  {
    id: 5,
    book: 'Váradi & Fodor, English for Tourism Students',
    pages: 'PDF page 50: booking phrases',
    prompt: 'Write one polite question for: availability, price, breakfast, airport shuttle, and payment.',
    checklist: ['5 complete questions', 'Polite modal verbs', 'Accurate tourism terms'],
  },
];

export const BOOK_PDF_REFS: BookPdfReference[] = [
  {
    title: 'LibroBasicEnglishforTourism-1.pdf (Universidad Nacional)',
    shortName: 'UNA Basic English',
    pages: [12, 13, 14, 15, 16, 17, 18, 19, 20],
  },
  {
    title: 'n27335.pdf (Berlitz Hotel & Travel)',
    shortName: 'Berlitz Level 1',
    pages: [4, 5, 6, 7, 8, 9, 22, 23, 24],
  },
  {
    title: 'pdfcoffee…tour-travel-book-1.pdf (Swisscontact)',
    shortName: 'Swisscontact',
    pages: [88, 89, 90, 91, 92],
  },
  {
    title: 'English_for_Tourism_Students_Vradi_Fodor.pdf',
    shortName: 'Váradi & Fodor',
    pages: [50, 56],
  },
];
