import { EXTENDED_IMAGES } from './curriculum';
import type { ExtendedSubtopicData } from './unit2SubtopicsData';

export const GRADE12_U2_SUBTOPICS: Record<'t21' | 't22' | 't23', ExtendedSubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 2 · 2.1 PHONE, FOOD EXPRESS & ROOM SERVICE (10 H · APR W2–W4)
  // ═══════════════════════════════════════════════════════════════════════════
  t21: {
    id: 't21',
    grade: 12,
    unitId: 'g12-u2',
    unitNumber: 2,
    prefix: 'g12t21',
    number: '2.1',
    hours: 10,
    pacing: 'APR W2–W4',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Phone & Room Service',
    title: 'Taking Orders by Phone, Food Express and Room Service',
    titleEs: 'Pedidos por Teléfono, Express y Habitación',
    subtitle:
      'Take accurate remote food orders by phone, confirm room numbers or delivery addresses, verify allergies and condiments, state ETA, and read back every item.',
    image: EXTENDED_IMAGES.g12RoomService,
    imageAlt: 'Room service breakfast tray with tropical fruit, gallo pinto, and coffee overlooking rainforest',
    achievements: [
      'Students listen carefully to give the appropriate response by phone.',
      'Students communicate with customers to confirm specifications and requests.',
      'Students interpret and clarify expectations prepared by others.',
      'Students analyze and troubleshoot process related to problems.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Room Service & Delivery Call Flow',
        focus: 'Hours 1–4: Warm greeting, verifying room number/surname or address, order entry, condiments, cutlery, and payment method.',
        activity: 'Master the 18 remote-order terms, play Memory Match, and complete tickets in the Room Service Order Ticket Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Read-Back Accuracy & Troubleshooting',
        focus: 'Hours 5–8: Catching misheard numbers, allergy notes, delivery fees, substitutions, and ETA delays calmly.',
        activity: 'Practice both phone-order dialogues, complete the reading check, and train accuracy with Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Address Corrections & Evaluation',
        focus: 'Hours 9–10: Confirming modified orders clearly and logging complete, error-free kitchen tickets.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Order Ticket Writing task, and download your 10h Report.',
      },
    ],
    grammarTitle: 'Clarification Questions & Polite Read-Back Stems',
    grammarRule:
      'Confirm remote orders before sending to the kitchen with read-back stems (“Just to confirm…”, “Did you say room 214 or 240?”, “Would you like that charged to your room?”).',
    grammarExamples: [
      'Just to confirm, that is one grilled fish casado with no onions for room 214, correct?',
      'Did you say two iced coffees or one hot coffee with almond milk?',
      'Your estimated delivery time is twenty-five minutes including a three-dollar delivery fee.',
    ],
    vocabCategories: ['Order Details', 'Delivery & Timing', 'Payment & Accuracy'],
    vocab: [
      { id: 'g12t21-0', category: 'Order Details', en: 'room service', es: 'servicio a la habitación', example: 'Room service operates from seven a.m. until ten p.m.', exampleEs: 'Servicio a la habitación opera de 7 a.m. a 10 p.m.' },
      { id: 'g12t21-1', category: 'Order Details', en: 'room number', es: 'número de habitación', example: 'May I confirm your room number and last name?', exampleEs: '¿Puedo confirmar su número de cuarto y apellido?' },
      { id: 'g12t21-2', category: 'Order Details', en: 'food allergy', es: 'alergia alimentaria', example: 'Please flag any peanut or shellfish food allergy on the ticket.', exampleEs: 'Marque cualquier alergia al maní o mariscos en la comanda.' },
      { id: 'g12t21-3', category: 'Order Details', en: 'condiments', es: 'aderezos / condimentos', example: 'Would you like Salsa Lizano or hot sauce as condiments?', exampleEs: '¿Desea Salsa Lizano o chile como condimentos?' },
      { id: 'g12t21-4', category: 'Order Details', en: 'cutlery', es: 'cubiertos', example: 'Should we include reusable cutlery and cloth napkins?', exampleEs: '¿Incluimos cubiertos reutilizables y servilletas de tela?' },
      { id: 'g12t21-5', category: 'Order Details', en: 'substitution', es: 'sustitución', example: 'Can I make a substitution of salad instead of fries?', exampleEs: '¿Puedo sustituir las papas por ensalada?' },
      { id: 'g12t21-6', category: 'Delivery & Timing', en: 'estimated time', es: 'tiempo estimado (ETA)', example: 'Your estimated time of arrival is thirty minutes.', exampleEs: 'Su tiempo estimado de llegada es treinta minutos.' },
      { id: 'g12t21-7', category: 'Delivery & Timing', en: 'delivery fee', es: 'costo de envío', example: 'Food Express adds a three-dollar delivery fee.', exampleEs: 'Food Express agrega un costo de envío de tres dólares.' },
      { id: 'g12t21-8', category: 'Delivery & Timing', en: 'landmark', es: 'punto de referencia', example: 'Please share a clear street landmark near your cabin.', exampleEs: 'Indique un punto de referencia cerca de su cabaña.' },
      { id: 'g12t21-9', category: 'Delivery & Timing', en: 'contactless drop-off', es: 'entrega sin contacto', example: 'Request contactless drop-off outside your villa door.', exampleEs: 'Solicite entrega sin contacto fuera de su villa.' },
      { id: 'g12t21-10', category: 'Delivery & Timing', en: 'rush order', es: 'pedido urgente', example: 'Mark the replacement fish as a rush order for the chef.', exampleEs: 'Marque el reemplazo de pescado como pedido urgente.' },
      { id: 'g12t21-11', category: 'Delivery & Timing', en: 'insulated bag', es: 'bolso térmico', example: 'Hot dishes travel inside an insulated bag.', exampleEs: 'Los platillos calientes viajan en bolso térmico.' },
      { id: 'g12t21-12', category: 'Payment & Accuracy', en: 'read-back', es: 'repetir para confirmar', example: 'Always finish phone orders with a full read-back.', exampleEs: 'Termine todo pedido telefónico repitiéndolo completo.' },
      { id: 'g12t21-13', category: 'Payment & Accuracy', en: 'charge to room', es: 'cargar a la habitación', example: 'May I charge this breakfast to room 302?', exampleEs: '¿Puedo cargar este desayuno a la habitación 302?' },
      { id: 'g12t21-14', category: 'Payment & Accuracy', en: 'card on arrival', es: 'tarjeta al recibir', example: 'Our driver brings a wireless terminal for card on arrival.', exampleEs: 'El mensajero lleva datáfono para tarjeta al recibir.' },
      { id: 'g12t21-15', category: 'Payment & Accuracy', en: 'exact change', es: 'cambio exacto', example: 'Do you need change for twenty dollars or exact change?', exampleEs: '¿Ocupa vuelto de veinte dólares o paga exacto?' },
      { id: 'g12t21-16', category: 'Payment & Accuracy', en: 'special instructions', es: 'instrucciones especiales', example: 'Write “ring bell softly, baby sleeping” in special instructions.', exampleEs: 'Anote “tocar suave, bebé durmiendo” en instrucciones.' },
      { id: 'g12t21-17', category: 'Payment & Accuracy', en: 'order ticket', es: 'comanda / boleta de pedido', example: 'Double-check every modifier on the printed order ticket.', exampleEs: 'Revise cada modificación en la comanda impresa.' },
    ],
    dialogues: [
      {
        id: 'g12t21-d1',
        title: 'Room Service Order with Allergy Check',
        setting: 'In-Room Dining Phone Line',
        lines: [
          { speaker: 'Attendant', role: 'staff', text: 'Good evening, Room Service, this is Mateo speaking. May I have your room number and surname?', es: 'Buenas noches, Servicio a la Habitación, le habla Mateo. ¿Su cuarto y apellido?' },
          { speaker: 'Guest', role: 'guest', text: 'Room 208, Vargas. I would like one vegetarian casado, no cheese, and hot chamomile tea.', es: 'Cuarto 208, Vargas. Quisiera un casado vegetariano, sin queso, y té de manzanilla.' },
          { speaker: 'Attendant', role: 'staff', text: 'Thank you. Do you have any food allergy we should alert the chef about, and would you like Salsa Lizano on the side?', es: 'Gracias. ¿Tiene alguna alergia que debamos avisar al chef, y desea Salsa Lizano aparte?' },
          { speaker: 'Guest', role: 'guest', text: 'Mild lactose intolerance, please, and yes to Salsa Lizano. Charge it to my room.', es: 'Intolerancia leve a la lactosa, sí a la Salsa Lizano. Cárguelo al cuarto.' },
          { speaker: 'Attendant', role: 'staff', text: 'To read back: one vegan-style casado without cheese, Salsa Lizano, and chamomile tea for room 208. ETA is twenty-five minutes.', es: 'Para confirmar: un casado sin queso, Salsa Lizano y té de manzanilla para la 208. Entrega estimada en 25 minutos.' },
        ],
      },
      {
        id: 'g12t21-d2',
        title: 'Food Express Address & Delivery Fee Check',
        setting: 'Tronadora Food Express Line',
        lines: [
          { speaker: 'Agent', role: 'staff', text: 'Tronadora Express, good afternoon! How may I take your order?', es: '¡Tronadora Express, buenas tardes! ¿En qué le ayudo con su pedido?' },
          { speaker: 'Caller', role: 'guest', text: 'Two chicken wraps, extra cutlery, and please deliver to the green cabins by the lake.', es: 'Dos wraps de pollo, cubiertos extra, y entregar en las cabañas verdes junto al lago.' },
          { speaker: 'Agent', role: 'staff', text: 'Could you share a street landmark so our driver finds you quickly? Also, there is a three-dollar delivery fee and ETA is thirty minutes.', es: '¿Me indica un punto de referencia para el mensajero? El envío cuesta tres dólares y tarda treinta minutos.' },
          { speaker: 'Caller', role: 'guest', text: 'Two hundred meters west of the park church. I will pay by card on arrival.', es: 'Doscientos metros al oeste de la iglesia del parque. Pagaré con tarjeta al recibir.' },
        ],
      },
    ],
    reading: {
      title: 'Why Read-Back Prevents 90% of Delivery Mistakes',
      passage:
        'Over the phone, staff cannot rely on pointing at a menu or reading body language. Similar-sounding numbers like “14” and “40” or rushed requests often cause wrong deliveries. Professional room service and Food Express operators follow a five-step protocol: greet clearly, gather room number or address plus a landmark, check allergies and condiments, verify payment method, and perform a complete item-by-item read-back with the total price and estimated time of arrival. When a dish is delivered incorrectly despite these checks, staff apologize immediately and send a rush order replacement at no extra charge.',
      questions: [
        { id: 'g12t21r-1', prompt: 'Why is read-back especially important on phone orders?', options: ['Staff cannot see pointing or read lip movements', 'Menus are written in Morse code', 'Guests never ask questions'], answerIndex: 0 },
        { id: 'g12t21r-2', prompt: 'Which detail helps Food Express drivers locate rural cabins?', options: ['A clear street landmark', 'The guest’s shoe size', 'Previous hotel room color'], answerIndex: 0 },
        { id: 'g12t21r-3', prompt: 'How should staff fix a wrong delivered dish?', options: ['Apologize and send a rush replacement free', 'Charge double for redelivery', 'Tell the guest to walk to the kitchen'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t21q-1', category: 'Accuracy', prompt: 'Which step catches “room 214” vs. “room 240” errors before cooking?', options: ['Repeating numbers during read-back', 'Hanging up quickly', 'Skipping surname'], answerIndex: 0, explanation: 'Reading back digits clearly eliminates sound-alike mistakes.' },
      { id: 'g12t21q-2', category: 'Delivery', prompt: 'What does ETA stand for in Food Express?', options: ['Estimated Time of Arrival', 'Extra Tomato Amount', 'Evening Table Area'], answerIndex: 0, explanation: 'ETA tells the customer roughly when the meal will arrive.' },
      { id: 'g12t21q-3', category: 'Service', prompt: 'A caller mentions a peanut allergy. What must you do?', options: ['Flag the allergy clearly on the kitchen ticket', 'Ignore it to save time', 'Add peanuts on the side'], answerIndex: 0, explanation: 'Allergies are safety-critical and must always be flagged.' },
      { id: 'g12t21q-4', category: 'Payment', prompt: 'Which phrase asks how a hotel guest wants to settle a tray?', options: ['Would you like to charge this to your room?', 'Give me cash right now.', 'Leave coins outside.'], answerIndex: 0, explanation: 'Polite closed options clarify room charge vs. card.' },
      { id: 'g12t21q-5', category: 'Vocabulary', prompt: 'Forks, knives, and spoons packed with delivery are called:', options: ['Cutlery', 'Condiments', 'Landmarks'], answerIndex: 0, explanation: 'Cutlery refers to eating utensils.' },
      { id: 'g12t21q-6', category: 'Delivery', prompt: 'Which bag keeps hot casados warm during transit?', options: ['Insulated bag', 'Paper envelope', 'Dry towel'], answerIndex: 0, explanation: 'Insulated delivery bags retain heat safely.' },
      { id: 'g12t21q-7', category: 'Grammar', prompt: 'Which question politely clarifies a misheard order?', options: ['Did you say two iced coffees or one hot coffee?', 'Speak louder!', 'Wrong order!'], answerIndex: 0, explanation: 'Offering the two options respectfully verifies exact intent.' },
      { id: 'g12t21q-8', category: 'Troubleshooting', prompt: 'A replacement dish for a delayed guest should be marked as a:', options: ['Rush order', 'Cancelled ticket', 'Tomorrow breakfast'], answerIndex: 0, explanation: 'Marking a rush order alerts the kitchen to prioritize it.' },
    ],
    simulations: [
      {
        id: 'g12t21s-1',
        context: 'Unclear Room Number',
        guestLine: '“Please bring two coffees to room two-fifteen — oh wait, my key says two-fifty.”',
        options: [
          { label: 'Thank you for checking! To confirm, two hot coffees to room two-five-zero — is that correct?', feedback: 'Correct: confirms digit by digit with a friendly tone.', isCorrect: true },
          { label: 'I will guess and leave it in the hallway.', feedback: 'Causes wrong deliveries and complaints.', isCorrect: false },
        ],
      },
      {
        id: 'g12t21s-2',
        context: 'Delivery Fee Surprise',
        guestLine: '“Wait, why is my bill $23 when the two burgers cost $20?”',
        options: [
          { label: 'There is a standard $3 Food Express delivery fee, which covers insulated transport to your cabin. Would you like to keep the order?', feedback: 'Correct: transparent explanation and polite confirmation.', isCorrect: true },
          { label: 'Because we felt like adding $3.', feedback: 'Unprofessional and rude.', isCorrect: false },
        ],
      },
      {
        id: 'g12t21s-3',
        context: 'Wrong Dish Delivered',
        guestLine: '“I ordered vegetarian pasta, not chicken pasta!”',
        options: [
          { label: 'I sincerely apologize for the mix-up. I am marking a rush vegetarian pasta right now at no extra charge — ETA twelve minutes.', feedback: 'Correct: owns error, acts fast, sets realistic ETA.', isCorrect: true },
          { label: 'Just pick out the chicken pieces.', feedback: 'Unacceptable for dietary and allergy safety.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Complete Phone Order Kitchen Ticket',
      instructions: 'Write 50–75 words summarizing a full phone or room-service order (guest/room or landmark, items, modifier/allergy, payment, ETA).',
      minWords: 50,
      maxWords: 75,
      starters: ['Order Ticket #RS-204 for', 'Items confirmed:', 'Allergy / special note:', 'Payment & ETA:'],
      placeholder: 'Order Ticket #RS-204 for Ms. Rojas, Room 312. Items confirmed: one grilled fish casado…',
      checklist: ['Includes room number or address + landmark', 'Lists allergy or condiment modifier', 'States payment method clearly', 'Includes delivery fee (if any) and ETA'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 2 · 2.2 TAKING ORDERS AT A RESTAURANT (10 H · MAY W1–W2)
  // ═══════════════════════════════════════════════════════════════════════════
  t22: {
    id: 't22',
    grade: 12,
    unitId: 'g12-u2',
    unitNumber: 2,
    prefix: 'g12t22',
    number: '2.2',
    hours: 10,
    pacing: 'MAY W1–W2',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Restaurant Orders',
    title: 'Taking Orders at a Restaurant',
    titleEs: 'Toma de Pedidos en el Restaurante',
    subtitle:
      'Guide multi-course tables sequentially, ask cooking preferences, upsell local pairings, split checks accurately, and recover gracefully from kitchen errors.',
    image: EXTENDED_IMAGES.restaurantDining,
    imageAlt: 'Warm tropical restaurant table prepared for hospitality dining service',
    achievements: [
      'Students perform factual communication to start, keep and end up a conversation.',
      'Students communicate with peers/customers to confirm specifications and requirements.',
      'Students give recommendations and perform factual communication to start a conversation.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Sequencing Table Orders & Preferences',
        focus: 'Hours 1–4: Greeting, drinks, starters, mains, cooking doneness (rare to well-done), side dishes, and position numbers.',
        activity: 'Learn the 18 dining-service terms, play Memory Match, and serve guests in the Table-of-4 & Recovery Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Upselling Pairings & Service Recovery',
        focus: 'Hours 5–8: Recommending local Guanacaste specials, handling split checks, and LAST recovery (Listen, Apologize, Solve, Thank).',
        activity: 'Role-play both table dialogues, read the dining recovery guide, and practice Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Multi-Course Closing & Evaluation',
        focus: 'Hours 9–10: Dessert upselling, coffee pairings, presenting accurate checks, and warm farewells.',
        activity: 'Take the 8-question Quiz, 3 Simulations, write a Recovery Dialog Script, and export your 10h Report.',
      },
    ],
    grammarTitle: 'Indirect Questions & Polite Apology/Recovery Stems',
    grammarRule:
      'Sound refined at the table with indirect stems (“Could you tell me how you would like your steak?”) and calm recovery (“I am truly sorry about that — allow me to replace it right away.”).',
    grammarExamples: [
      'Could I interest you in our fresh passion-fruit mojito to start?',
      'May I confirm whether you would prefer your tenderloin medium-rare or well-done?',
      'I am truly sorry the soup arrived lukewarm — I will bring a steaming fresh bowl right now.',
    ],
    vocabCategories: ['Courses & Sides', 'Doneness & Pairings', 'Check & Recovery'],
    vocab: [
      { id: 'g12t22-0', category: 'Courses & Sides', en: 'starter / appetizer', es: 'entrada / aperitivo', example: 'Our crispy patacones make a wonderful shared starter.', exampleEs: 'Nuestros patacones crujientes son una gran entrada.' },
      { id: 'g12t22-1', category: 'Courses & Sides', en: 'main course', es: 'plato fuerte', example: 'Are you ready to order your main course now?', exampleEs: '¿Están listos para ordenar su plato fuerte?' },
      { id: 'g12t22-2', category: 'Courses & Sides', en: 'side dish', es: 'acompañamiento', example: 'Choose sweet plantains or roasted vegetables as a side dish.', exampleEs: 'Elija plátano maduro o vegetales como acompañamiento.' },
      { id: 'g12t22-3', category: 'Courses & Sides', en: 'daily special', es: 'especial del día', example: 'Tonight’s daily special is freshly caught sea bass.', exampleEs: 'El especial de hoy es corvina fresca.' },
      { id: 'g12t22-4', category: 'Courses & Sides', en: 'dessert tray', es: 'bandeja de postres', example: 'Would you care to see our homemade dessert tray?', exampleEs: '¿Desean ver nuestra bandeja de postres caseros?' },
      { id: 'g12t22-5', category: 'Courses & Sides', en: 'garnish', es: 'decoración / guarnición', example: 'Hold the cilantro garnish on seat number three.', exampleEs: 'Omita la decoración de culantro en el puesto tres.' },
      { id: 'g12t22-6', category: 'Doneness & Pairings', en: 'medium-rare', es: 'término medio rojo', example: 'Chef recommends ordering the ribeye medium-rare.', exampleEs: 'El chef recomienda el ribeye término medio rojo.' },
      { id: 'g12t22-7', category: 'Doneness & Pairings', en: 'medium-well', es: 'término tres cuartos', example: 'Medium-well leaves only a faint hint of pink inside.', exampleEs: 'Tres cuartos deja solo un leve tono rosado.' },
      { id: 'g12t22-8', category: 'Doneness & Pairings', en: 'well-done', es: 'bien cocido', example: 'Well-done steaks require a few extra minutes on the grill.', exampleEs: 'La carne bien cocida requiere minutos extra en parrilla.' },
      { id: 'g12t22-9', category: 'Doneness & Pairings', en: 'pairing', es: 'maridaje / combinación', example: 'Fresh mango juice makes a refreshing pairing for spicy fish.', exampleEs: 'El jugo de mango combina fresco con pescado picante.' },
      { id: 'g12t22-10', category: 'Doneness & Pairings', en: 'upselling', es: 'venta sugerida', example: 'Warm upselling suggests local desserts without pressuring.', exampleEs: 'La venta sugerida ofrece postres sin presionar.' },
      { id: 'g12t22-11', category: 'Doneness & Pairings', en: 'seat number', es: 'número de puesto', example: 'Record each dish by seat number so runners serve smoothly.', exampleEs: 'Anote cada plato por número de silla para servir exacto.' },
      { id: 'g12t22-12', category: 'Check & Recovery', en: 'split bill', es: 'cuenta separada', example: 'Of course, we can prepare a split bill by seat.', exampleEs: 'Claro, preparamos cuenta separada por persona.' },
      { id: 'g12t22-13', category: 'Check & Recovery', en: 'service charge', es: 'servicio 10% (CR)', example: 'In Costa Rica, a ten-percent service charge is included.', exampleEs: 'En Costa Rica se incluye el 10% de servicio.' },
      { id: 'g12t22-14', category: 'Check & Recovery', en: 'lukewarm', es: 'tibio (no caliente)', example: 'If soup arrives lukewarm, replace it immediately.', exampleEs: 'Si una sopa llega tibia, reemplácela de inmediato.' },
      { id: 'g12t22-15', category: 'Check & Recovery', en: 'complimentary dessert', es: 'postre de cortesía', example: 'Our manager offered a complimentary dessert after the delay.', exampleEs: 'El gerente ofreció postre de cortesía por la demora.' },
      { id: 'g12t22-16', category: 'Check & Recovery', en: 'kitchen fire', es: 'marchar / enviar a cocina', example: 'Wait to fire the main courses until starters are cleared.', exampleEs: 'Espere a marchar los fuertes tras retirar entradas.' },
      { id: 'g12t22-17', category: 'Check & Recovery', en: 'check-back', es: 'revisar satisfacción en mesa', example: 'Do a two-minute check-back after serving main plates.', exampleEs: 'Haga revisión a los dos minutos de servir platos.' },
    ],
    dialogues: [
      {
        id: 'g12t22-d1',
        title: 'Taking a Table-of-Four Order & Pairing',
        setting: 'Mirador Lakeview Restaurant',
        lines: [
          { speaker: 'Server', role: 'staff', text: 'Welcome back! May I recommend our crispy patacones with black bean dip as a starter to share?', es: '¡Bienvenidos! ¿Puedo recomendar patacones con frijoles molidos como entrada para compartir?' },
          { speaker: 'Guest 1', role: 'guest', text: 'Yes, please! For my main course, I will have the beef tenderloin.', es: '¡Sí por favor! De plato fuerte quiero el lomito de res.' },
          { speaker: 'Server', role: 'staff', text: 'Excellent choice. Could you tell me how you would like your tenderloin cooked — medium-rare, medium, or well-done?', es: 'Excelente elección. ¿Cómo desea el término — medio rojo, medio o bien cocido?' },
          { speaker: 'Guest 1', role: 'guest', text: 'Medium-rare with sweet plantains as my side dish. And may we have a split bill later?', es: 'Medio rojo con plátano maduro. ¿Y luego nos traen cuenta separada?' },
          { speaker: 'Server', role: 'staff', text: 'Absolutely — I have recorded seat numbers so splitting the check at the end will be effortless.', es: 'Con mucho gusto — anoté los puestos para que separar la cuenta sea fácil.' },
        ],
      },
      {
        id: 'g12t22-d2',
        title: 'Recovering From a Mixed-Up Side Dish',
        setting: 'Evening Dining Service',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Excuse me, I asked for roasted vegetables, not French fries, and this soup is lukewarm.', es: 'Disculpe, pedí vegetales asados, no papas, y esta sopa está tibia.' },
          { speaker: 'Server', role: 'staff', text: 'I am truly sorry about both errors. Let me bring you a fresh steaming bowl of soup and roasted vegetables right away — I will ask the chef to fire them first.', es: 'Lamento mucho ambos errores. Le traigo ya mismo una sopa bien caliente y los vegetales asados — pediré al chef prioridad.' },
          { speaker: 'Guest', role: 'guest', text: 'Thank you for fixing that so politely.', es: 'Gracias por resolverlo tan amablemente.' },
          { speaker: 'Server', role: 'staff', text: 'Thank you for your patience. Enjoy, and I will check back in two minutes to make sure everything is perfect.', es: 'Gracias por su paciencia. Provecho, regreso en dos minutos para verificar todo.' },
        ],
      },
    ],
    reading: {
      title: 'The Four-Step Table Recovery Rule (LAST)',
      passage:
        'Even in busy kitchens, an occasional dish may arrive lukewarm or with the wrong side dish. Top Costa Rican restaurants train servers in LAST recovery: Listen without interrupting, Apologize sincerely without blaming the kitchen, Solve the issue immediately by replacing or adjusting the check, and Thank the guest for letting staff make it right. Recording every order by seat number also speeds up dining runners and makes split bills painless for traveling groups — while remembering that Costa Rican restaurant bills already include a standard 10% service charge.',
      questions: [
        { id: 'g12t22r-1', prompt: 'What does the “A” in LAST recovery stand for?', options: ['Apologize sincerely without blaming', 'Argue with the customer', 'Avoid the table'], answerIndex: 0 },
        { id: 'g12t22r-2', prompt: 'Why do servers record orders by seat number?', options: ['Accurate plate delivery and easy split bills', 'To decorate the kitchen wall', 'To skip greetings'], answerIndex: 0 },
        { id: 'g12t22r-3', prompt: 'What percentage service charge is standard on Costa Rican restaurant bills?', options: ['10%', '35%', '0% always'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t22q-1', category: 'Doneness', prompt: 'Which steak temperature is warm and bright red inside?', options: ['Medium-rare', 'Well-done', 'Burnt'], answerIndex: 0, explanation: 'Medium-rare leaves a warm, tender red center.' },
      { id: 'g12t22q-2', category: 'Courses', prompt: 'Shared small bites served before the main course are called:', options: ['Starters / appetizers', 'Side checks', 'Check-backs'], answerIndex: 0, explanation: 'Starters open the meal before entrées.' },
      { id: 'g12t22q-3', category: 'Service', prompt: 'When should a server do the two-minute check-back?', options: ['Shortly after main dishes arrive', 'After guests leave the hotel', 'Before guests sit down'], answerIndex: 0, explanation: 'A two-minute check catches missing items or temperature issues early.' },
      { id: 'g12t22q-4', category: 'Billing', prompt: 'Separate checks prepared for friends at one table are called a:', options: ['Split bill', 'Rush ticket', 'Daily special'], answerIndex: 0, explanation: 'Split bills separate each diner’s items cleanly.' },
      { id: 'g12t22q-5', category: 'Recovery', prompt: 'Soup arrives lukewarm. What is the BEST first response?', options: ['Apologize sincerely and offer a hot replacement', 'Blame the cook loudly', 'Ignore the table'], answerIndex: 0, explanation: 'Own the issue warmly and replace the dish promptly.' },
      { id: 'g12t22q-6', category: 'Grammar', prompt: 'Which phrasing is the most polite indirect question?', options: ['Could you tell me how you would like your steak?', 'How you want meat?', 'Tell me steak now.'], answerIndex: 0, explanation: 'Indirect phrasing softens requests gracefully.' },
      { id: 'g12t22q-7', category: 'Upselling', prompt: 'Suggesting passion-fruit juice alongside grilled fish is an example of:', options: ['Upselling / pairing', 'Escalation', 'Evacuation'], answerIndex: 0, explanation: 'Pairing complementary drinks enhances the meal.' },
      { id: 'g12t22q-8', category: 'Local Context', prompt: 'On Costa Rican restaurant bills, the legal service charge is:', options: ['10%', '25%', '2%'], answerIndex: 0, explanation: 'Law includes a 10% service charge on sit-down dining bills.' },
    ],
    simulations: [
      {
        id: 'g12t22s-1',
        context: 'Group Split Check',
        guestLine: '“We are four coworkers — can we pay separately when we finish?”',
        options: [
          { label: 'Of course! I have each order listed by seat number, so I will bring four split bills right after dessert.', feedback: 'Correct: proactive organization makes group billing smooth.', isCorrect: true },
          { label: 'No, figure out the math yourselves.', feedback: 'Unhelpful and hurts tips and reviews.', isCorrect: false },
        ],
      },
      {
        id: 'g12t22s-2',
        context: 'Undercooked Steak',
        guestLine: '“I ordered well-done, but this tenderloin is very pink inside.”',
        options: [
          { label: 'I am so sorry about that. Let me take this back right away and have our chef prepare a fresh well-done cut for you — may I refresh your drink?', feedback: 'Correct: follows LAST recovery without defensiveness.', isCorrect: true },
          { label: 'Actually, pink tastes way better.', feedback: 'Dismisses the guest’s preference.', isCorrect: false },
        ],
      },
      {
        id: 'g12t22s-3',
        context: 'Dessert Upsell',
        guestLine: '“That dinner was delicious, thank you.”',
        options: [
          { label: 'I am delighted you enjoyed it! Would you care to share our warm tres leches cake paired with fresh Chorreador coffee?', feedback: 'Correct: natural, appetizing upsell after positive feedback.', isCorrect: true },
          { label: 'Okay, here is the door.', feedback: 'Misses dessert opportunity and feels abrupt.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Dine-In Service & Recovery Dialogue',
      instructions: 'Write 55–85 words scripting a server resolving a wrong side dish or temperature complaint using LAST recovery plus one polite pairing or dessert offer.',
      minWords: 55,
      maxWords: 85,
      starters: ['I am truly sorry about', 'Let me ask the chef to', 'Thank you for your patience.', 'Before we bring your split bill,'],
      placeholder: 'Guest: Excuse me, this soup is lukewarm. Server: I am truly sorry about that…',
      checklist: ['Apologizes sincerely without blaming kitchen', 'Solves the mistake clearly and fast', 'Thanks the guest warmly', 'Uses polite indirect phrasing'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 2 · 2.3 CALL CENTERS (10 H · MAY W3)
  // ═══════════════════════════════════════════════════════════════════════════
  t23: {
    id: 't23',
    grade: 12,
    unitId: 'g12-u2',
    unitNumber: 2,
    prefix: 'g12t23',
    number: '2.3',
    hours: 10,
    pacing: 'MAY W3',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Call Centers',
    title: 'Call Centers',
    titleEs: 'Centros de Llamadas (Call Centers)',
    subtitle:
      'Deliver professional English customer support calls: authenticate callers, ask permission for holds, perform warm transfers, handle accents patiently, and log ticket numbers.',
    image: EXTENDED_IMAGES.g11FrontDesk,
    imageAlt: 'Hospitality front desk agent with headset answering customer support calls professionally',
    achievements: [
      'Students listen carefully to provide the best solution to a problem and confirm actions taken.',
      'Students negotiate meaning with peers/customers to complete a task.',
      'Students handle language varieties to complete a task successfully when dealing with customers.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Call Center Etiquette & Verification',
        focus: 'Hours 1–4: Opening script, caller verification, active listening cues, hold permission, mute vs. hold, and warm vs. cold transfer.',
        activity: 'Master the 18 call-center terms, play Memory Match, and practice flows in the Support Call & Ticket Logger Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Language Varieties & Escalations',
        focus: 'Hours 5–8: Negotiating meaning across accents politely, soothing frustrated callers, issuing ticket IDs, and escalating billing cases.',
        activity: 'Role-play both call-center scripts, complete the SLA reading check, and train ear accuracy with Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Case Notes & Final QA Check',
        focus: 'Hours 9–10: Writing concise post-call ticket notes, confirming next-step ETAs, and completing formal call closings.',
        activity: 'Take the 8-question Quiz, 3 Simulations, log a Support Ticket Note, and export your 10h Report.',
      },
    ],
    grammarTitle: 'Softening Phrases, Polite Transitions & Formal Closing',
    grammarRule:
      'Keep calls calm with softening modals (“May I place you on a brief hold?”, “Could you repeat that spelling once more?”) and clear transitions (“Thank you for your patience — I have verified…”).',
    grammarExamples: [
      'May I place you on a brief hold for up to two minutes while I check with billing?',
      'Could you kindly spell your surname using words like A as in Alpha?',
      'Your escalation ticket number is TC-408, and our supervisor will follow up within 24 hours.',
    ],
    vocabCategories: ['Call Handling', 'Transfers & Escalation', 'Quality & Tickets'],
    vocab: [
      { id: 'g12t23-0', category: 'Call Handling', en: 'brief hold', es: 'breve espera en línea', example: 'Always ask before placing a caller on a brief hold.', exampleEs: 'Siempre pida permiso antes de poner en espera.' },
      { id: 'g12t23-1', category: 'Call Handling', en: 'active listening', es: 'escucha activa', example: 'Show active listening with “I understand” and short notes.', exampleEs: 'Muestre escucha activa con “Comprendo” y notas.' },
      { id: 'g12t23-2', category: 'Call Handling', en: 'caller verification', es: 'verificación del cliente', example: 'Complete caller verification using email and booking ID.', exampleEs: 'Verifique al cliente usando correo y reserva.' },
      { id: 'g12t23-3', category: 'Call Handling', en: 'rephrase', es: 'reformular / parafrasear', example: 'Rephrase technical policies in simple everyday English.', exampleEs: 'Reformule políticas técnicas en inglés sencillo.' },
      { id: 'g12t23-4', category: 'Call Handling', en: 'background noise', es: 'ruido de fondo', example: 'Apologies for the background noise — could you repeat the date?', exampleEs: 'Disculpe el ruido de fondo — ¿repite la fecha?' },
      { id: 'g12t23-5', category: 'Call Handling', en: 'empathy statement', es: 'frase de empatía', example: 'Begin upset calls with a sincere empathy statement.', exampleEs: 'Inicie llamadas tensas con empatía sincera.' },
      { id: 'g12t23-6', category: 'Transfers & Escalation', en: 'warm transfer', es: 'transferencia asistida', example: 'In a warm transfer, brief the coworker before connecting.', exampleEs: 'En transferencia asistida, informe antes al colega.' },
      { id: 'g12t23-7', category: 'Transfers & Escalation', en: 'cold transfer', es: 'transferencia ciega', example: 'Avoid cold transfers that force callers to repeat everything.', exampleEs: 'Evite transferencias ciegas donde repiten todo.' },
      { id: 'g12t23-8', category: 'Transfers & Escalation', en: 'escalation', es: 'escalamiento a supervisor', example: 'Log an escalation when a refund exceeds agent limits.', exampleEs: 'Escale el caso cuando el monto supera su límite.' },
      { id: 'g12t23-9', category: 'Transfers & Escalation', en: 'supervisor', es: 'supervisor', example: 'My billing supervisor will review this charge today.', exampleEs: 'Mi supervisor de facturación revisará hoy el cargo.' },
      { id: 'g12t23-10', category: 'Transfers & Escalation', en: 'callback', es: 'devolución de llamada', example: 'Can I schedule a callback to your mobile number?', exampleEs: '¿Agendo una devolución de llamada a su celular?' },
      { id: 'g12t23-11', category: 'Transfers & Escalation', en: 'dead air', es: 'silencio largo en llamada', example: 'Never leave callers waiting in uncomfortable dead air.', exampleEs: 'Nunca deje silencios largos sin avisar al cliente.' },
      { id: 'g12t23-12', category: 'Quality & Tickets', en: 'ticket number', es: 'número de caso / tiquete', example: 'Share the ticket number clearly before closing the call.', exampleEs: 'Brinde el número de caso antes de colgar.' },
      { id: 'g12t23-13', category: 'Quality & Tickets', en: 'follow-up', es: 'seguimiento', example: 'Send an email follow-up confirming every action taken.', exampleEs: 'Envíe correo de seguimiento confirmando lo realizado.' },
      { id: 'g12t23-14', category: 'Quality & Tickets', en: 'resolution time', es: 'tiempo de resolución', example: 'Standard resolution time for billing tickets is 24 hours.', exampleEs: 'El tiempo de resolución es de 24 horas.' },
      { id: 'g12t23-15', category: 'Quality & Tickets', en: 'call log', es: 'registro de llamada', example: 'Enter exact amounts and promises in the CRM call log.', exampleEs: 'Registre montos y acuerdos exactos en el sistema.' },
      { id: 'g12t23-16', category: 'Quality & Tickets', en: 'first-call resolution', es: 'resolución en primera llamada', example: 'Aim for first-call resolution whenever possible.', exampleEs: 'Busque resolver en la primera llamada siempre.' },
      { id: 'g12t23-17', category: 'Quality & Tickets', en: 'formal closing', es: 'despedida formal', example: 'End with a formal closing asking if anything else is needed.', exampleEs: 'Cierre preguntando si necesita algo adicional.' },
    ],
    dialogues: [
      {
        id: 'g12t23-d1',
        title: 'Hold Permission, Warm Transfer & Ticket ID',
        setting: 'Arenal Travel Customer Support Center',
        lines: [
          { speaker: 'Agent', role: 'staff', text: 'Thank you for calling Arenal Travel Support, this is Sofia. How may I assist you today?', es: 'Gracias por llamar a Soporte Arenal, le atiende Sofía. ¿Cómo le ayudo?' },
          { speaker: 'Caller', role: 'guest', text: 'Hello, I was billed twice for my shuttle transfer last Friday.', es: 'Hola, me cobraron dos veces mi traslado el viernes pasado.' },
          { speaker: 'Agent', role: 'staff', text: 'I understand how frustrating a double charge is — let me help right away. May I place you on a brief hold while I verify the invoice?', es: 'Comprendo lo molesto de un cobro doble — ya le ayudo. ¿Me permite ponerle en breve espera mientras reviso?' },
          { speaker: 'Caller', role: 'guest', text: 'Yes, please go ahead.', es: 'Sí, adelante.' },
          { speaker: 'Agent', role: 'staff', text: 'Thank you for waiting. I have logged escalation ticket TC-408 and will do a warm transfer to our billing supervisor so you do not have to repeat anything.', es: 'Gracias por esperar. Registré el caso TC-408 y haré una transferencia asistida al supervisor para que no repita nada.' },
        ],
      },
      {
        id: 'g12t23-d2',
        title: 'Handling Different Accents & Clarifying Meaning',
        setting: 'International Reservation Support Desk',
        lines: [
          { speaker: 'Caller', role: 'guest', text: 'Hi mate, I need to shift me booking from Chewsday to Fursday — got a flight delay.', es: 'Hola, necesito mover mi reserva del martes al jueves por un retraso.' },
          { speaker: 'Agent', role: 'staff', text: 'Of course, I would be happy to check that! Just to make sure I heard clearly — moving your check-in from Tuesday to Thursday, right?', es: '¡Con mucho gusto reviso! Para confirmar — mover el ingreso de martes a jueves, ¿correcto?' },
          { speaker: 'Caller', role: 'guest', text: 'Spot on, cheers!', es: '¡Exacto, gracias!' },
          { speaker: 'Agent', role: 'staff', text: 'Done! I updated booking CR-719 and sent a confirmation email follow-up. Is there anything else I may assist you with today?', es: '¡Listo! Actualicé la reserva CR-719 y envié correo de seguimiento. ¿Algo más en que ayudarle?' },
        ],
      },
    ],
    reading: {
      title: 'Why Costa Rica Excels in Bilingual Support Centers',
      passage:
        'Costa Rica is a leading hub for international tourism and customer-support call centers thanks to its warm hospitality culture and bilingual talent. High-scoring agents never place callers on hold silently, avoid cold transfers that force angry customers to repeat their story, and adapt patiently to US, UK, Australian, and European accents by paraphrasing dates and spelling surnames. At the end of every support interaction, agents confirm actions taken, share a trackable ticket number, state the expected resolution time, and write accurate notes inside the CRM call log.',
      questions: [
        { id: 'g12t23r-1', prompt: 'What makes a warm transfer better than a cold transfer?', options: ['The next agent is briefed so callers do not repeat', 'It hangs up faster', 'It hides the ticket number'], answerIndex: 0 },
        { id: 'g12t23r-2', prompt: 'How should agents handle unfamiliar international accents?', options: ['Patiently paraphrase and confirm key facts', 'Mock the caller’s voice', 'Transfer immediately without helping'], answerIndex: 0 },
        { id: 'g12t23r-3', prompt: 'What must be recorded before closing every support ticket?', options: ['Actions taken, amounts, and follow-up ETA', 'Lunch menu items', 'Agent’s home address'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t23q-1', category: 'Etiquette', prompt: 'What should you ALWAYS say before clicking the hold button?', options: ['May I place you on a brief hold?', 'Wait!', 'Say nothing'], answerIndex: 0, explanation: 'Always ask polite permission before placing someone on hold.' },
      { id: 'g12t23q-2', category: 'Transfers', prompt: 'Explaining the issue to your supervisor BEFORE connecting the caller is a:', options: ['Warm transfer', 'Cold transfer', 'Dead air'], answerIndex: 0, explanation: 'Warm transfers save customers from repeating their problem.' },
      { id: 'g12t23q-3', category: 'Tickets', prompt: 'Which reference lets ANY agent track an ongoing issue later?', options: ['Ticket number', 'Coffee break', 'Room key'], answerIndex: 0, explanation: 'Ticket numbers tie all emails and notes to one case.' },
      { id: 'g12t23q-4', category: 'Accents', prompt: 'If a caller says “Chewsday” and you want to verify, say:', options: ['Just to confirm, you mean Tuesday, correct?', 'Speak proper English!', 'I do not understand you.'], answerIndex: 0, explanation: 'Respectful confirmation clarifies meaning smoothly.' },
      { id: 'g12t23q-5', category: 'Empathy', prompt: 'A caller is stressed about a double charge. Best opening?', options: ['I understand how frustrating that is — let me help right away.', 'Calm down right now.', 'Call back next year.'], answerIndex: 0, explanation: 'Empathy lowers tension before problem solving.' },
      { id: 'g12t23q-6', category: 'Quality', prompt: 'Long silent pauses while searching your screen are called:', options: ['Dead air', 'First-call resolution', 'Callback'], answerIndex: 0, explanation: 'Check in with callers every 30–60 seconds to prevent dead air.' },
      { id: 'g12t23q-7', category: 'Security', prompt: 'Before editing a customer’s reservation, always perform:', options: ['Caller verification', 'A cold transfer', 'A loud greeting'], answerIndex: 0, explanation: 'Verifying email/booking ID protects customer privacy.' },
      { id: 'g12t23q-8', category: 'Closing', prompt: 'Which line belongs in a formal call-center closing?', options: ['Is there anything else I may assist you with today?', 'Bye.', 'Finally done!'], answerIndex: 0, explanation: 'Confirm no open questions remain before ending politely.' },
    ],
    simulations: [
      {
        id: 'g12t23s-1',
        context: 'Angry Double-Charge Caller',
        guestLine: '“This is ridiculous! You charged my credit card $180 twice!”',
        options: [
          { label: 'I sincerely apologize for the stress this caused. May I place you on a brief hold to verify the duplicate charge and open an urgent refund ticket?', feedback: 'Correct: validates feelings, asks hold permission, offers concrete fix.', isCorrect: true },
          { label: 'Stop yelling or I will hang up.', feedback: 'Escalates conflict instead of de-escalating.', isCorrect: false },
        ],
      },
      {
        id: 'g12t23s-2',
        context: 'Spelling Over Bad Audio',
        guestLine: '“My surname is… *static* … McAllister.”',
        options: [
          { label: 'Apologies for the line noise — could you kindly spell your surname slowly using words like A as in Alpha?', feedback: 'Correct: patient, polite phonetic verification.', isCorrect: true },
          { label: 'I will just type “Guest” instead.', feedback: 'Breaks verification and CRM accuracy.', isCorrect: false },
        ],
      },
      {
        id: 'g12t23s-3',
        context: 'Need to Transfer to Billing',
        guestLine: '“Wait — am I going to have to tell this whole story again?”',
        options: [
          { label: 'Not at all. I will do a warm transfer and brief our billing supervisor on your invoice and ticket TC-512 before connecting you.', feedback: 'Correct: reassures caller with warm-transfer standard.', isCorrect: true },
          { label: 'Probably yes, good luck.', feedback: 'Frustrating cold-transfer mindset.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'CRM Support Ticket & Call Log Note',
      instructions: 'Write 50–80 words logging a completed customer-support call (ticket ID, verified caller, issue, action taken, warm transfer or follow-up ETA).',
      minWords: 50,
      maxWords: 80,
      starters: ['Ticket TC-512 — Caller verified:', 'Issue reported:', 'Action taken:', 'Follow-up ETA & status:'],
      placeholder: 'Ticket TC-512 — Caller verified: David Miller (booking CR-882). Issue reported: duplicate shuttle fee…',
      checklist: ['Includes ticket number and verification', 'Summarizes issue neutrally', 'States exact action taken', 'Specifies follow-up ETA clearly'],
    },
  },
};
