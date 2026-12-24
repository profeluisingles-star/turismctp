import { EXTENDED_IMAGES } from './curriculum';

export type Unit1SubtopicId = 't1' | 't2' | 't3';

export interface Unit1LessonBlock {
  hoursLabel: string;
  title: string;
  focus: string;
  activity: string;
}

export interface Unit1SubVocab {
  id: string;
  category: string;
  en: string;
  es: string;
  example: string;
  exampleEs: string;
}

export interface Unit1SubDialogue {
  id: string;
  title: string;
  setting: string;
  lines: Array<{ speaker: string; role: 'staff' | 'guest'; text: string; es: string }>;
}

export interface Unit1SubQuiz {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Unit1SubSim {
  id: string;
  context: string;
  guestLine: string;
  options: Array<{ label: string; feedback: string; isCorrect: boolean }>;
}

export interface Unit1SubtopicData {
  id: Unit1SubtopicId;
  prefix: 'u1t1' | 'u1t2' | 'u1t3';
  number: 1 | 2 | 3;
  hours: 10;
  pacing: string;
  shortTitle: string;
  title: string;
  titleEs: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  achievements: string[];
  lessonPlan: Unit1LessonBlock[];
  grammarTitle: string;
  grammarRule: string;
  grammarExamples: string[];
  vocabCategories: string[];
  vocab: Unit1SubVocab[];
  dialogues: Unit1SubDialogue[];
  reading: {
    title: string;
    passage: string;
    questions: Array<{
      id: string;
      prompt: string;
      options: string[];
      answerIndex: number;
    }>;
  };
  quiz: Unit1SubQuiz[];
  simulations: Unit1SubSim[];
  writing: {
    title: string;
    instructions: string;
    minWords: number;
    maxWords: number;
    starters: string[];
    placeholder: string;
    checklist: string[];
  };
}

export const UNIT1_SUBTOPICS: Record<Unit1SubtopicId, Unit1SubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // SUB-TOPIC 1.1: AT A RESTAURANT, HOTEL OR TRAVEL AGENCY (10 HOURS)
  // ═══════════════════════════════════════════════════════════════════════════
  t1: {
    id: 't1',
    prefix: 'u1t1',
    number: 1,
    hours: 10,
    pacing: 'FEB W1–W3',
    shortTitle: 'Hotel, Restaurant & Agency',
    title: 'Making Reservations at a Restaurant, Hotel, or Travel Agency',
    titleEs: 'Reservaciones en Restaurante, Hotel o Agencia de Viajes',
    subtitle:
      'Full 10-hour face-to-face reservation training: greeting walk-in guests, confirming rooms, tables, and tour packages, offering polite alternatives, and closing warmly.',
    image: EXTENDED_IMAGES.hotelReception,
    imageAlt: 'Warm teak reception desk inside a boutique Costa Rican eco-lodge',
    achievements: [
      'Perform factual communication to start, maintain and end up a conversation.',
      'Keep a pleasant attitude when dealing with peers/customers.',
      'Communicate with customers to confirm specifications and requirements.',
      'Know the real situation to offer services.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Warm Greetings & Hotel Front Desk',
        focus: 'Hours 1–4: Polite openers, checking availability, room types, check-in/out times, rates, and breakfast inclusions.',
        activity: 'Study Hotel Front Desk vocabulary, practice the Hotel Walk-In dialogue, run Memory Match, and complete the In-Person Desk Lab (Hotel mode).',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Restaurant Seating & Travel Agency Tours',
        focus: 'Hours 5–8: Party sizes, terrace/window seating, high chairs, tour itineraries, pickup times, deposits, and cancellation rules.',
        activity: 'Practice Restaurant & Travel Agency dialogues, switch Desk Lab to Restaurant & Tour modes, read the counter passage, and train with Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Integrated Counter Roleplay & Assessment',
        focus: 'Hours 9–10: Offering polite alternatives when sold out, confirming final details aloud, and documenting a reservation slip.',
        activity: 'Complete the 10-question Quiz, 4 counter Simulations, Walk-In Confirmation Slip writing task, and print/download your 10h Evidence Report.',
      },
    ],
    grammarTitle: 'Polite Requests & Quantifiers for In-Person Bookings',
    grammarRule:
      'Use “would like” / “could I” for polite service requests, “How many” for countable nouns (guests, nights, beds), and “at / on / from… to…” for exact times and dates.',
    grammarExamples: [
      'Good afternoon! How many nights would you like to stay with us?',
      'We have a quiet corner table on the terrace at 7:00 p.m. on Friday.',
      'Our Arenal Volcano tour runs from 8:00 a.m. to 2:00 p.m. and includes lunch.',
    ],
    vocabCategories: ['Hotel Front Desk', 'Restaurant Host', 'Travel Agency'],
    vocab: [
      // Hotel Front Desk (8)
      { id: 'u1t1-h0', category: 'Hotel Front Desk', en: 'walk-in guest', es: 'huésped sin reserva', example: 'Welcome! Do we have a suite for a walk-in guest tonight?', exampleEs: '¡Bienvenido! ¿Tenemos suite para un huésped sin reserva hoy?' },
      { id: 'u1t1-h1', category: 'Hotel Front Desk', en: 'single room', es: 'habitación sencilla', example: 'A single room has one bed and suits solo travelers.', exampleEs: 'Una habitación sencilla tiene una cama para un viajero.' },
      { id: 'u1t1-h2', category: 'Hotel Front Desk', en: 'twin room', es: 'habitación doble (2 camas)', example: 'Our twin room includes two separate single beds.', exampleEs: 'Nuestra habitación doble incluye dos camas individuales.' },
      { id: 'u1t1-h3', category: 'Hotel Front Desk', en: 'double room', es: 'habitación matrimonial', example: 'Couples usually book a double room with a lake view.', exampleEs: 'Las parejas suelen reservar habitación matrimonial con vista al lago.' },
      { id: 'u1t1-h4', category: 'Hotel Front Desk', en: 'check-in time', es: 'hora de entrada', example: 'Our standard check-in time starts at two p.m.', exampleEs: 'Nuestra hora de entrada inicia a las dos de la tarde.' },
      { id: 'u1t1-h5', category: 'Hotel Front Desk', en: 'breakfast included', es: 'desayuno incluido', example: 'Every room rate has typical Costa Rican breakfast included.', exampleEs: 'Toda tarifa incluye desayuno típico costarricense.' },
      { id: 'u1t1-h6', category: 'Hotel Front Desk', en: 'availability', es: 'disponibilidad', example: 'Let me check our availability for Friday and Saturday.', exampleEs: 'Permítame revisar nuestra disponibilidad para viernes y sábado.' },
      { id: 'u1t1-h7', category: 'Hotel Front Desk', en: 'sold out', es: 'agotado / sin cupo', example: 'I am sorry, lakefront cabins are sold out this weekend.', exampleEs: 'Lo siento, las cabañas frente al lago están agotadas.' },

      // Restaurant Host (8)
      { id: 'u1t1-r0', category: 'Restaurant Host', en: 'party of four', es: 'grupo de cuatro personas', example: 'Good evening, I have a table ready for a party of four.', exampleEs: 'Buenas noches, tengo una mesa lista para cuatro personas.' },
      { id: 'u1t1-r1', category: 'Restaurant Host', en: 'window table', es: 'mesa junto a la ventana', example: 'Would you prefer a window table or the garden patio?', exampleEs: '¿Prefiere mesa junto a la ventana o en el patio?' },
      { id: 'u1t1-r2', category: 'Restaurant Host', en: 'high chair', es: 'silla alta para bebé', example: 'We can place a clean high chair beside your booth.', exampleEs: 'Podemos colocar una silla alta limpia junto a su mesa.' },
      { id: 'u1t1-r3', category: 'Restaurant Host', en: 'waiting list', es: 'lista de espera', example: 'May I add your name to our fifteen-minute waiting list?', exampleEs: '¿Puedo agregar su nombre a la lista de espera?' },
      { id: 'u1t1-r4', category: 'Restaurant Host', en: 'booking name', es: 'nombre de la reserva', example: 'May I have the booking name, please?', exampleEs: '¿Me indica a nombre de quién está la reserva?' },
      { id: 'u1t1-r5', category: 'Restaurant Host', en: 'terrace seating', es: 'mesa en la terraza', example: 'Terrace seating offers a lovely sunset view of the hills.', exampleEs: 'La terraza ofrece una vista hermosa del atardecer.' },
      { id: 'u1t1-r6', category: 'Restaurant Host', en: 'private dining', es: 'salón privado', example: 'Families celebrating anniversaries love our private dining room.', exampleEs: 'Las familias disfrutan nuestro salón privado.' },
      { id: 'u1t1-r7', category: 'Restaurant Host', en: 'time slot', es: 'horario disponible', example: 'We have a time slot open at six thirty or eight p.m.', exampleEs: 'Tenemos espacio a las seis y treinta o a las ocho.' },

      // Travel Agency (8)
      { id: 'u1t1-a0', category: 'Travel Agency', en: 'day tour', es: 'excursión de un día', example: 'Our Arenal Volcano day tour returns before sunset.', exampleEs: 'Nuestra excursión al Volcán Arenal regresa antes del atardecer.' },
      { id: 'u1t1-a1', category: 'Travel Agency', en: 'round-trip shuttle', es: 'transporte ida y vuelta', example: 'A round-trip shuttle from Tronadora is included.', exampleEs: 'El transporte ida y vuelta desde Tronadora está incluido.' },
      { id: 'u1t1-a2', category: 'Travel Agency', en: 'itinerary', es: 'itinerario', example: 'Here is your printed itinerary with pickup times.', exampleEs: 'Aquí tiene su itinerario impreso con horas de recogida.' },
      { id: 'u1t1-a3', category: 'Travel Agency', en: 'pickup point', es: 'punto de recogida', example: 'Our guide meets you at the hotel lobby pickup point.', exampleEs: 'El guía lo espera en el lobby como punto de recogida.' },
      { id: 'u1t1-a4', category: 'Travel Agency', en: 'deposit', es: 'depósito / adelanto', example: 'A twenty percent deposit secures your boat tour seats.', exampleEs: 'Un depósito del veinte por ciento asegura sus asientos.' },
      { id: 'u1t1-a5', category: 'Travel Agency', en: 'cancellation policy', es: 'política de cancelación', example: 'Under our cancellation policy, refunds are free 48 hours ahead.', exampleEs: 'Según la política, la cancelación es gratis 48 horas antes.' },
      { id: 'u1t1-a6', category: 'Travel Agency', en: 'guided walk', es: 'caminata guiada', example: 'A bilingual naturalist leads our morning guided walk.', exampleEs: 'Un naturalista bilingüe guía nuestra caminata matutina.' },
      { id: 'u1t1-a7', category: 'Travel Agency', en: 'rate per person', es: 'tarifa por persona', example: 'The rate per person is sixty dollars including park entry.', exampleEs: 'La tarifa por persona es de sesenta dólares con entrada.' },
    ],
    dialogues: [
      {
        id: 't1-d1',
        title: 'Hotel Walk-In Reservation',
        setting: 'Lake Breeze Lodge · Front Desk Counter',
        lines: [
          { speaker: 'Receptionist', role: 'staff', text: 'Good afternoon! Welcome to Lake Breeze Lodge. How may I assist you today?', es: '¡Buenas tardes! Bienvenidos a Lake Breeze Lodge. ¿En qué puedo ayudarles?' },
          { speaker: 'Guest', role: 'guest', text: 'Hello, we would like a double room for two nights, starting today.', es: 'Hola, quisiéramos una habitación matrimonial por dos noches, desde hoy.' },
          { speaker: 'Receptionist', role: 'staff', text: 'Let me check our availability right away. Yes! We have a lake-view double room at $95 per night with breakfast included.', es: 'Permítame revisar disponibilidad. ¡Sí! Tenemos una matrimonial con vista al lago en $95 con desayuno incluido.' },
          { speaker: 'Guest', role: 'guest', text: 'Wonderful. What time is check-in and is parking free?', es: 'Excelente. ¿A qué hora es el ingreso y el parqueo es gratis?' },
          { speaker: 'Receptionist', role: 'staff', text: 'Your room is ready right now, and private parking is completely free. May I see your passport to complete registration?', es: 'Su habitación ya está lista y el parqueo es gratis. ¿Me permite su pasaporte para registrarlo?' },
        ],
      },
      {
        id: 't1-d2',
        title: 'Restaurant Host Desk Booking',
        setting: 'Fogón Tronadora · Entrance Desk',
        lines: [
          { speaker: 'Host', role: 'staff', text: 'Good evening! Would you like to reserve a table for dinner tonight or tomorrow?', es: '¡Buenas noches! ¿Desean reservar mesa para hoy o mañana?' },
          { speaker: 'Guest', role: 'guest', text: 'For tomorrow night at 7:00 p.m., please. A party of four, plus one baby.', es: 'Para mañana a las 7:00 p.m., por favor. Somos cuatro adultos y un bebé.' },
          { speaker: 'Host', role: 'staff', text: 'Certainly! We have a terrace table available at seven. Would you like us to prepare a high chair as well?', es: '¡Con gusto! Tenemos mesa en la terraza a las siete. ¿Desean que preparemos una silla alta?' },
          { speaker: 'Guest', role: 'guest', text: 'Yes, thank you! Under the name Elena Mora.', es: 'Sí, ¡muchas gracias! A nombre de Elena Mora.' },
          { speaker: 'Host', role: 'staff', text: 'Confirmed for Ms. Mora: party of four plus a high chair, tomorrow at 7:00 p.m. on the terrace. We look forward to welcoming you!', es: 'Confirmado para la Sra. Mora: cuatro personas más silla alta, mañana a las 7:00 p.m. en terraza. ¡Los esperamos!' },
        ],
      },
      {
        id: 't1-d3',
        title: 'Travel Agency Tour Counter',
        setting: 'Arenal Explorer Desk · Lobby',
        lines: [
          { speaker: 'Agent', role: 'staff', text: 'Welcome to Arenal Explorer! Are you looking for a half-day or full-day tour?', es: '¡Bienvenidos a Arenal Explorer! ¿Buscan una excursión de medio día o día completo?' },
          { speaker: 'Traveler', role: 'guest', text: 'A day tour to the volcano and hot springs for two adults on Saturday.', es: 'Un tour de un día al volcán y aguas termales para dos adultos el sábado.' },
          { speaker: 'Agent', role: 'staff', text: 'Our Saturday tour is $65 per person. It includes round-trip shuttle, a bilingual guide, park entry, and lunch.', es: 'El tour del sábado cuesta $65 por persona. Incluye transporte, guía bilingüe, entrada al parque y almuerzo.' },
          { speaker: 'Traveler', role: 'guest', text: 'That sounds great. What is the pickup time and cancellation policy?', es: 'Suena genial. ¿A qué hora nos recogen y cuál es la política de cancelación?' },
          { speaker: 'Agent', role: 'staff', text: 'Pickup is at 7:30 a.m. at your hotel lobby. Free cancellation is available up to 48 hours before departure.', es: 'La recogida es a las 7:30 a.m. en el lobby. La cancelación es gratis hasta 48 horas antes.' },
        ],
      },
    ],
    reading: {
      title: 'Face-to-Face Hospitality at Three Tourism Counters',
      passage:
        'Whether a traveler walks into a boutique eco-lodge, a family restaurant, or a rural travel agency, the first thirty seconds build trust. Great front-desk staff smile warmly, make eye contact, and ask clear factual questions: exact dates, number of guests, room or seating preference, and special needs such as a high chair or allergy alert. When a requested room or time slot is sold out, professionals never stop at “No.” Instead, they offer a real alternative—a twin room instead of a double, or terrace seating thirty minutes later. Before handing over an itinerary or key card, they read every detail back aloud so both the guest and the business share the exact same expectations.',
      questions: [
        {
          id: 't1r-1',
          prompt: 'What helps build guest trust during the first thirty seconds at a counter?',
          options: ['Warm smile, eye contact, and clear questions', 'Ignoring the guest to check social media', 'Giving wrong prices quickly'],
          answerIndex: 0,
        },
        {
          id: 't1r-2',
          prompt: 'What should staff do when a requested room or table is sold out?',
          options: ['Close the counter immediately', 'Offer a real polite alternative', 'Tell the guest to leave'],
          answerIndex: 1,
        },
        {
          id: 't1r-3',
          prompt: 'Why do professionals read booking details back aloud before finishing?',
          options: ['To confirm both sides share the exact same details', 'To confuse the traveler', 'To avoid writing anything down'],
          answerIndex: 0,
        },
      ],
    },
    quiz: [
      { id: 'u1t1q-1', category: 'Hotel', prompt: 'What is a “walk-in guest”?', options: ['A traveler who arrives without a prior reservation', 'A chef who delivers vegetables', 'A guest leaving early'], answerIndex: 0, explanation: 'A walk-in arrives directly at the front desk with no booking.' },
      { id: 'u1t1q-2', category: 'Hotel', prompt: 'Which room has TWO separate single beds?', options: ['Single room', 'Twin room', 'Studio bed'], answerIndex: 1, explanation: 'Twin rooms contain two separate single beds.' },
      { id: 'u1t1q-3', category: 'Restaurant', prompt: 'What phrase politely asks how many people will dine?', options: ['How big your group?', 'For how many guests, please?', 'Tell me number now.'], answerIndex: 1, explanation: '“For how many guests, please?” is courteous and natural.' },
      { id: 'u1t1q-4', category: 'Restaurant', prompt: 'If a family brings a toddler, what extra item should you offer?', options: ['A high chair', 'A suitcase rack', 'A passport scanner'], answerIndex: 0, explanation: 'High chairs keep young children safe and comfortable at the table.' },
      { id: 'u1t1q-5', category: 'Travel Agency', prompt: 'Which term describes transportation both to and from the tour?', options: ['One-way drop', 'Round-trip shuttle', 'Standby ticket'], answerIndex: 1, explanation: 'Round-trip means both departure and return transfers are included.' },
      { id: 'u1t1q-6', category: 'Travel Agency', prompt: 'Where should a traveler look to see exact stops and pickup times?', options: ['Itinerary', 'Napkin', 'Key card'], answerIndex: 0, explanation: 'An itinerary outlines the full schedule, stops, and inclusions.' },
      { id: 'u1t1q-7', category: 'Policy', prompt: 'A guest asks about refunds if plans change. Which rule explains this?', options: ['Breakfast menu', 'Cancellation policy', 'Dress code'], answerIndex: 1, explanation: 'The cancellation policy states deadlines and refund rules.' },
      { id: 'u1t1q-8', category: 'Attitude', prompt: 'Double rooms are sold out. What is the best response?', options: ['No rooms. Goodbye.', 'I apologize, we are sold out of double rooms, but we have a twin room available.', 'Try sleeping outside.'], answerIndex: 1, explanation: 'Apologize politely and immediately suggest a real alternative.' },
      { id: 'u1t1q-9', category: 'Grammar', prompt: '___ nights will you stay at Lake Breeze Lodge?', options: ['How much', 'How many', 'How long time'], answerIndex: 1, explanation: '“Nights” is countable, so use “How many”.' },
      { id: 'u1t1q-10', category: 'Grammar', prompt: 'The morning guided walk departs ___ 7:30 a.m. ___ Saturday.', options: ['on / at', 'at / on', 'in / at'], answerIndex: 1, explanation: 'Use “at” for clock times and “on” for days of the week.' },
    ],
    simulations: [
      {
        id: 'u1t1s-1',
        context: 'Hotel Walk-In · Sold-Out Room',
        guestLine: '“Do you have a lakefront cabin available for tonight?”',
        options: [
          { label: 'No, cabins are gone.', feedback: 'Too blunt — no warmth or alternative offered.', isCorrect: false },
          { label: 'I am sorry, lakefront cabins are sold out tonight, but we have a lovely garden-view double room with breakfast included.', feedback: 'Excellent! Polite apology plus a realistic alternative with value.', isCorrect: true },
          { label: 'Come back next year.', feedback: 'Unhelpful and unprofessional.', isCorrect: false },
        ],
      },
      {
        id: 'u1t1s-2',
        context: 'Restaurant Counter · Wait Time',
        guestLine: '“We do not have a reservation. Is there a table for three right now?”',
        options: [
          { label: 'All indoor tables are full right now, but I can seat you on the terrace in ten minutes or add you to our waiting list.', feedback: 'Correct! Sets clear expectations and offers polite options.', isCorrect: true },
          { label: 'Wait somewhere over there.', feedback: 'Gives no clear wait time or direction.', isCorrect: false },
          { label: 'Leave if you did not book.', feedback: 'Rude and turns away business.', isCorrect: false },
        ],
      },
      {
        id: 'u1t1s-3',
        context: 'Travel Agency · Special Need',
        guestLine: '“My mother cannot climb steep stairs. Is the volcano tour suitable?”',
        options: [
          { label: 'I recommend our flat hanging-bridges nature walk or the scenic lake boat tour, both comfortable and accessible.', feedback: 'Great service! Understands the real situation and recommends a safe fit.', isCorrect: true },
          { label: 'Just try walking faster.', feedback: 'Unsafe and dismissive of guest comfort.', isCorrect: false },
          { label: 'Pay first and find out later.', feedback: 'Dishonest and violates hospitality ethics.', isCorrect: false },
        ],
      },
      {
        id: 'u1t1s-4',
        context: 'Closing & Confirming',
        guestLine: '“Great, we will take the two-night twin room package.”',
        options: [
          { label: 'Okay, here is a key.', feedback: 'Skips confirming exact dates, total rate, and policies.', isCorrect: false },
          { label: 'Wonderful! To confirm: a twin room for two nights checking out Sunday, $95 per night including breakfast. Enjoy your stay!', feedback: 'Perfect read-back confirming every key specification warmly.', isCorrect: true },
          { label: 'Sign fast please.', feedback: 'Rushed and unfriendly closing.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Walk-In Reservation Confirmation Slip',
      instructions:
        'Write 40–70 words summarizing a face-to-face reservation (hotel room, restaurant table, OR day tour). Include guest name, date/time, party size, price or special request, and a polite closing.',
      minWords: 40,
      maxWords: 70,
      starters: [
        'Welcome to Lake Breeze Lodge! Your reservation is confirmed for',
        'We have reserved a',
        'Special requests noted:',
        'The total rate is',
        'We look forward to welcoming you on',
      ],
      placeholder: 'Welcome to Lake Breeze Lodge! Your walk-in reservation is confirmed for Mr. & Mrs. Vega…',
      checklist: [
        'Includes guest name and reservation type (hotel / restaurant / tour)',
        'States exact date, time, or number of nights',
        'Mentions party size and any special request',
        'Includes rate/policy or clear next step',
        'Ends with a warm, polite closing',
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SUB-TOPIC 1.2: MAKING RESERVATIONS BY PHONE (10 HOURS)
  // ═══════════════════════════════════════════════════════════════════════════
  t2: {
    id: 't2',
    prefix: 'u1t2',
    number: 2,
    hours: 10,
    pacing: 'FEB W4–MAR W1',
    shortTitle: 'By Phone',
    title: 'Making Reservations by Phone',
    titleEs: 'Reservaciones por Teléfono',
    subtitle:
      'Full 10-hour telephone booking training: professional call openings, active listening without visual cues, NATO phonetic surname spelling, numbers, noisy-line clarification, and full read-back.',
    image: EXTENDED_IMAGES.g11FrontDesk,
    imageAlt: 'Hotel reception desk telephone and registration log overlooking green mountains',
    achievements: [
      'Listen carefully to give the appropriate response by phone.',
      'Understand language varieties to complete a task.',
      'Use basic communication exchanges to complete a procedure.',
      'Perform factual communication to start a conversation.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Phone Etiquette, NATO Spelling & Numbers',
        focus: 'Hours 1–4: Professional call openings, polite hold requests, NATO phonetic spelling (B/P, M/N), and grouping phone digits cleanly.',
        activity: 'Study Phone Etiquette & Spelling terms, use the NATO Phonetic Encoder, complete all 5 Call Dictation challenges, and run Memory Match.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Line Noise, Accents & Rescheduling Calls',
        focus: 'Hours 5–8: Active listening with zero visual cues, handling static/accents respectfully, checking dates, and modifying bookings.',
        activity: 'Practice all 3 telephone dialogues (with role-hiding), read the Clear Calls passage, and practice the Polite Phone Script Builder.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Call Read-Back & Final Assessment',
        focus: 'Hours 9–10: Taking complete bookings by ear, reading back details + confirmation code, and writing an accurate call log.',
        activity: 'Complete the 10-question Quiz, 4 phone Simulations, Phone Booking Log writing task, and print/download your 10h Evidence Report.',
      },
    ],
    grammarTitle: 'Clarifying Questions & Telephone Modals',
    grammarRule:
      'Use “Could you…” / “Would you mind…” to ask callers to repeat, spell, or wait briefly on hold. Group phone numbers cleanly (e.g., 2695-4410 → “two-six-nine-five, four-four-one-zero”).',
    grammarExamples: [
      'Could you spell your last name using the phonetic alphabet, please?',
      'Would you mind holding for just a moment while I check availability?',
      'I am sorry, the line is breaking up. Could you repeat those dates?',
    ],
    vocabCategories: ['Phone Etiquette', 'Clarifying & Spelling', 'Booking Details'],
    vocab: [
      // Phone Etiquette (8)
      { id: 'u1t2-e0', category: 'Phone Etiquette', en: 'Good morning, speaking', es: 'Buenos días, habla…', example: 'Lake Breeze Lodge, this is Sofía speaking. How may I help?', exampleEs: 'Lake Breeze Lodge, habla Sofía. ¿En qué puedo ayudarle?' },
      { id: 'u1t2-e1', category: 'Phone Etiquette', en: 'hold the line', es: 'esperar en la línea', example: 'Could you hold the line for one minute while I check?', exampleEs: '¿Podría esperar en la línea un minuto mientras reviso?' },
      { id: 'u1t2-e2', category: 'Phone Etiquette', en: 'put you through', es: 'transferir / comunicar', example: 'I will put you through to our tour desk right now.', exampleEs: 'Le comunico con nuestra agencia de tours ahora mismo.' },
      { id: 'u1t2-e3', category: 'Phone Etiquette', en: 'call back', es: 'devolver la llamada', example: 'May I take your number so our manager can call back?', exampleEs: '¿Me da su número para que el gerente le devuelva la llamada?' },
      { id: 'u1t2-e4', category: 'Phone Etiquette', en: 'thank you for holding', es: 'gracias por esperar', example: 'Thank you for holding! Friday night is available.', exampleEs: '¡Gracias por esperar! La noche del viernes está disponible.' },
      { id: 'u1t2-e5', category: 'Phone Etiquette', en: 'voicemail', es: 'buzón de voz', example: 'If lines are busy, please leave a clear voicemail.', exampleEs: 'Si las líneas están ocupadas, deje un mensaje claro.' },
      { id: 'u1t2-e6', category: 'Phone Etiquette', en: 'extension number', es: 'número de extensión', example: 'Reach reservations directly at extension 104.', exampleEs: 'Comuníquese con reservaciones en la extensión 104.' },
      { id: 'u1t2-e7', category: 'Phone Etiquette', en: 'bad connection', es: 'mala conexión / señal', example: 'I apologize, we have a bad connection right now.', exampleEs: 'Disculpe, tenemos mala conexión en este momento.' },

      // Clarifying & Spelling (8)
      { id: 'u1t2-c0', category: 'Clarifying & Spelling', en: 'Could you spell that?', es: '¿Podría deletrear eso?', example: 'Could you spell that surname slowly, please?', exampleEs: '¿Podría deletrear ese apellido despacio, por favor?' },
      { id: 'u1t2-c1', category: 'Clarifying & Spelling', en: 'speak more slowly', es: 'hablar más despacio', example: 'Excuse me, could you speak a little more slowly?', exampleEs: 'Disculpe, ¿podría hablar un poco más despacio?' },
      { id: 'u1t2-c2', category: 'Clarifying & Spelling', en: 'phonetic alphabet', es: 'alfabeto fonético', example: 'Use the phonetic alphabet so M and N are never confused.', exampleEs: 'Use el alfabeto fonético para no confundir M y N.' },
      { id: 'u1t2-c3', category: 'Clarifying & Spelling', en: 'double check', es: 'verificar dos veces', example: 'Let me double check your email address letter by letter.', exampleEs: 'Permítame verificar su correo letra por letra.' },
      { id: 'u1t2-c4', category: 'Clarifying & Spelling', en: 'read back', es: 'repetir para confirmar', example: 'Always read back the entire booking before hanging up.', exampleEs: 'Siempre repita toda la reserva antes de colgar.' },
      { id: 'u1t2-c5', category: 'Clarifying & Spelling', en: 'background noise', es: 'ruido de fondo', example: 'Sorry, there is background noise—did you say 7:00 or 8:00?', exampleEs: 'Disculpe el ruido de fondo, ¿dijo 7:00 u 8:00?' },
      { id: 'u1t2-c6', category: 'Clarifying & Spelling', en: 'breaking up', es: 'entrecortada (la llamada)', example: 'Your voice is breaking up. Could you repeat your number?', exampleEs: 'Su voz se entrecorta. ¿Puede repetir su número?' },
      { id: 'u1t2-c7', category: 'Clarifying & Spelling', en: 'catch that', es: 'escuchar / captar', example: 'I did not quite catch that last digit. Was it five or nine?', exampleEs: 'No capté ese último dígito. ¿Era cinco o nueve?' },

      // Booking Details (8)
      { id: 'u1t2-b0', category: 'Booking Details', en: 'confirmation number', es: 'número de confirmación', example: 'Your confirmation number is A-R-N-482.', exampleEs: 'Su número de confirmación es A-R-N-482.' },
      { id: 'u1t2-b1', category: 'Booking Details', en: 'callback number', es: 'número de contacto', example: 'What is the best callback number including country code?', exampleEs: '¿Cuál es el mejor número con código de país?' },
      { id: 'u1t2-b2', category: 'Booking Details', en: 'arrival date', es: 'fecha de llegada', example: 'Let me confirm your arrival date is March 14th.', exampleEs: 'Confirmo que su fecha de llegada es el 14 de marzo.' },
      { id: 'u1t2-b3', category: 'Booking Details', en: 'departure date', es: 'fecha de salida', example: 'Your departure date is Sunday morning before 11:00 a.m.', exampleEs: 'Su fecha de salida es el domingo antes de las 11:00 a.m.' },
      { id: 'u1t2-b4', category: 'Booking Details', en: 'reschedule', es: 'reprogramar', example: 'We can gladly reschedule your dinner booking to 8:00 p.m.', exampleEs: 'Con gusto reprogramamos su cena para las 8:00 p.m.' },
      { id: 'u1t2-b5', category: 'Booking Details', en: 'cancel a booking', es: 'cancelar una reserva', example: 'I need your reference code to cancel a booking safely.', exampleEs: 'Necesito su código para cancelar la reserva de forma segura.' },
      { id: 'u1t2-b6', category: 'Booking Details', en: 'credit card guarantee', es: 'garantía con tarjeta', example: 'We only hold a card to guarantee late arrival.', exampleEs: 'Solo tomamos una tarjeta para garantizar llegada tardía.' },
      { id: 'u1t2-b7', category: 'Booking Details', en: 'country code', es: 'código de país', example: 'Costa Rica’s telephone country code is plus five-zero-six.', exampleEs: 'El código telefónico de Costa Rica es más 506.' },
    ],
    dialogues: [
      {
        id: 't2-d1',
        title: 'Hotel Phone Booking with Spelling',
        setting: 'Incoming Call · Front Desk Line',
        lines: [
          { speaker: 'Receptionist', role: 'staff', text: 'Good morning, Lake Breeze Lodge, this is Mateo speaking. How may I assist you?', es: 'Buenos días, Lake Breeze Lodge, habla Mateo. ¿En qué puedo ayudarle?' },
          { speaker: 'Caller', role: 'guest', text: 'Hi, I would like to book a twin room for two nights, from Friday to Sunday.', es: 'Hola, quisiera reservar una habitación twin por dos noches, de viernes a domingo.' },
          { speaker: 'Receptionist', role: 'staff', text: 'Certainly! Would you mind holding for just a moment while I check? … Thank you for holding. We have a twin room at $90 per night. May I have your surname?', es: '¡Claro! ¿Me permite un momento en línea? … Gracias por esperar. Tenemos twin a $90 la noche. ¿Su apellido?' },
          { speaker: 'Caller', role: 'guest', text: 'It is Whitman — Whiskey, Hotel, India, Tango, Mike, Alpha, November.', es: 'Es Whitman — W-H-I-T-M-A-N en alfabeto fonético.' },
          { speaker: 'Receptionist', role: 'staff', text: 'Got it, Mr. Whitman. Let me read that back: twin room, Friday to Sunday, callback +1-555-204-8812. Your confirmation number is LBL-309.', es: 'Perfecto, Sr. Whitman. Le confirmo: twin, viernes a domingo, número +1-555-204-8812. Confirmación LBL-309.' },
        ],
      },
      {
        id: 't2-d2',
        title: 'Restaurant Phone Call & Background Noise',
        setting: 'Busy Evening Service · Host Line',
        lines: [
          { speaker: 'Host', role: 'staff', text: 'Good afternoon, Fogón Tronadora. How can I help you?', es: 'Buenas tardes, Fogón Tronadora. ¿En qué le puedo ayudar?' },
          { speaker: 'Caller', role: 'guest', text: 'Hello, we need a table for six tonight at… (static) …also one high chair.', es: 'Hola, necesitamos mesa para seis hoy a las… (ruido) …también una silla alta.' },
          { speaker: 'Host', role: 'staff', text: 'I am sorry, there was a little background noise. Did you say seven o’clock or eight o’clock?', es: 'Disculpe, hubo un poco de ruido de fondo. ¿Dijo siete u ocho en punto?' },
          { speaker: 'Caller', role: 'guest', text: 'Seven o’clock, please! Sorry about the traffic noise.', es: '¡Siete en punto, por favor! Disculpe el ruido del tráfico.' },
          { speaker: 'Host', role: 'staff', text: 'No problem at all! Table for six plus one high chair tonight at 7:00 p.m. Thank you for calling!', es: '¡Sin problema! Mesa para seis más silla alta hoy a las 7:00 p.m. ¡Gracias por llamar!' },
        ],
      },
      {
        id: 't2-d3',
        title: 'Rescheduling a Booking by Phone',
        setting: 'Customer Service Line · Modification',
        lines: [
          { speaker: 'Agent', role: 'staff', text: 'Arenal Reservations, Camila speaking. How may I help?', es: 'Reservaciones Arenal, habla Camila. ¿En qué le puedo ayudar?' },
          { speaker: 'Caller', role: 'guest', text: 'My flight was delayed. Could I reschedule my Saturday tour to Sunday morning?', es: 'Mi vuelo se retrasó. ¿Podría reprogramar mi tour del sábado para el domingo?' },
          { speaker: 'Agent', role: 'staff', text: 'Of course! Could I have your confirmation number to double check your booking?', es: '¡Por supuesto! ¿Me indica su número de confirmación para verificar?' },
          { speaker: 'Caller', role: 'guest', text: 'Yes, it is ARN-514, under Claire Bennett.', es: 'Sí, es ARN-514, a nombre de Claire Bennett.' },
          { speaker: 'Agent', role: 'staff', text: 'Thank you, Ms. Bennett. You are now moved to Sunday with 7:30 a.m. pickup at no extra fee. Safe travels!', es: 'Gracias, Sra. Bennett. Queda reprogramada para el domingo a las 7:30 a.m. sin costo adicional. ¡Buen viaje!' },
        ],
      },
    ],
    reading: {
      title: 'Clear Calls Without Seeing the Guest',
      passage:
        'Taking reservations by phone is more challenging than booking in person because you cannot see smiles, hand gestures, or passports. That is why clear tone of voice and careful listening matter so much. Smiling while speaking actually makes your voice sound warmer. When callers have different accents or speak quickly over a weak signal, never pretend you understood—politely ask them to speak slower or spell their surname using the NATO phonetic alphabet (Alpha, Bravo, Charlie…). Grouping phone digits in short pauses prevents errors, and reading back the entire reservation—name, dates, rate, and confirmation code—guarantees the guest arrives to a smooth welcome.',
      questions: [
        {
          id: 't2r-1',
          prompt: 'Why is phone booking more challenging than face-to-face booking?',
          options: ['You cannot see gestures, passports, or facial expressions', 'Telephones are forbidden in hotels', 'Guests never give their names'],
          answerIndex: 0,
        },
        {
          id: 't2r-2',
          prompt: 'What should you do when you do not understand a caller’s accent or fast speech?',
          options: ['Guess the spelling silently', 'Politely ask them to speak slower or spell phonetically', 'Hang up immediately'],
          answerIndex: 1,
        },
        {
          id: 't2r-3',
          prompt: 'What prevents mistakes with names, dates, and confirmation codes before ending the call?',
          options: ['Reading back the full reservation clearly', 'Talking as fast as possible', 'Skipping the confirmation code'],
          answerIndex: 0,
        },
      ],
    },
    quiz: [
      { id: 'u1t2q-1', category: 'Etiquette', prompt: 'What should a professional phone greeting ALWAYS include?', options: ['Business name, your name, and polite offer to help', 'Just “Yeah?”', 'Only the room price'], answerIndex: 0, explanation: 'Callers need to know they reached the right place and who is assisting them.' },
      { id: 'u1t2q-2', category: 'Hold', prompt: 'What is the polite way to put a caller on hold?', options: ['WAIT!', 'Could you hold the line for a moment while I check availability?', 'Stop talking now.'], answerIndex: 1, explanation: 'Ask permission, give a reason, and say thank you when returning.' },
      { id: 'u1t2q-3', category: 'Spelling', prompt: 'Which NATO word represents the letter “M” (to avoid confusing it with “N”)?', options: ['Mike', 'November', 'Metro'], answerIndex: 0, explanation: 'M = Mike; N = November.' },
      { id: 'u1t2q-4', category: 'Spelling', prompt: 'Which NATO word represents the letter “B”?', options: ['Bravo', 'Papa', 'Beta'], answerIndex: 0, explanation: 'B = Bravo; P = Papa.' },
      { id: 'u1t2q-5', category: 'Clarifying', prompt: 'The line has static and you missed the surname. What do you say?', options: ['Forget your name.', 'I am sorry, the line is noisy—could you spell your surname again, please?', 'Spell faster!'], answerIndex: 1, explanation: 'Apologizing briefly and asking politely solves audio issues professionally.' },
      { id: 'u1t2q-6', category: 'Costa Rica', prompt: 'What is Costa Rica’s international telephone country code?', options: ['+1', '+506', '+44'], answerIndex: 1, explanation: 'All Costa Rican phone numbers use +506.' },
      { id: 'u1t2q-7', category: 'Procedures', prompt: 'Why do agents perform a “read-back” before hanging up?', options: ['To double-check dates, name, rate, and contact number', 'To keep the caller waiting longer', 'To avoid giving a confirmation number'], answerIndex: 0, explanation: 'Read-back catches typos before the guest arrives.' },
      { id: 'u1t2q-8', category: 'Changes', prompt: 'A caller wants to move a Saturday booking to Sunday. Which verb describes this?', options: ['Reschedule', 'Overbook', 'Charge'], answerIndex: 0, explanation: 'To reschedule means to change a booking to a new date or time.' },
      { id: 'u1t2q-9', category: 'Numbers', prompt: 'How do you politely check a digit you missed in a phone number?', options: ['I did not quite catch that last digit—was it five or nine?', 'Your phone is broken.', 'Give me a different friend.'], answerIndex: 0, explanation: 'Clarifying the exact digit avoids calling the wrong number.' },
      { id: 'u1t2q-10', category: 'After Hold', prompt: 'What is the first phrase you say when returning from hold?', options: ['Thank you for holding!', 'What do you want again?', 'I forgot you were there.'], answerIndex: 0, explanation: 'Always thank the caller for their patience.' },
    ],
    simulations: [
      {
        id: 'u1t2s-1',
        context: 'Opening the Call',
        guestLine: '(Phone rings twice at Lake Breeze Lodge reservations desk.)',
        options: [
          { label: 'Hello? What do you need?', feedback: 'Unprofessional — missing business name and courteous tone.', isCorrect: false },
          { label: 'Good afternoon, Lake Breeze Lodge, this is Sofía speaking. How may I assist you today?', feedback: 'Perfect! Warm greeting, business name, staff name, and offer to help.', isCorrect: true },
          { label: 'Hold on!', feedback: 'Never put a caller on hold before greeting and asking permission.', isCorrect: false },
        ],
      },
      {
        id: 'u1t2s-2',
        context: 'Different Accent / Fast Speech',
        guestLine: '“We’re arriving Thursday the fifteenth, name’s O’Shaughnessy, ring back on oh-double-seven-four…”',
        options: [
          { label: 'Type a random guess so the call finishes fast.', feedback: 'Risky — loses the booking and looks careless.', isCorrect: false },
          { label: 'Excuse me, could you speak a little more slowly and spell your surname for me, please?', feedback: 'Spot on! Respectful, clear, and ensures accuracy across language varieties.', isCorrect: true },
          { label: 'Speak normal English please.', feedback: 'Rude and disrespectful to international travelers.', isCorrect: false },
        ],
      },
      {
        id: 'u1t2s-3',
        context: 'Checking Availability',
        guestLine: '“Can you check if you have two suites open for Easter week?”',
        options: [
          { label: 'Of course! Would you mind holding for just a moment while I check our calendar?', feedback: 'Correct! Polite permission plus clear reason.', isCorrect: true },
          { label: 'Stay silent for two minutes while clicking.', feedback: 'Dead air makes callers think the call dropped.', isCorrect: false },
          { label: 'Call back tomorrow maybe.', feedback: 'Loses a valuable multi-room booking.', isCorrect: false },
        ],
      },
      {
        id: 'u1t2s-4',
        context: 'Ending the Call Properly',
        guestLine: '“Thank you, that works for us!”',
        options: [
          { label: 'Bye. (Hangs up)', feedback: 'Abrupt and skips read-back & confirmation code.', isCorrect: false },
          { label: 'Before we hang up, let me read back your details and give you confirmation code LBL-412. Thank you for calling Lake Breeze Lodge!', feedback: 'Gold standard telephone closing!', isCorrect: true },
          { label: 'Okay cool, text me.', feedback: 'Too informal for professional hospitality.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Complete Telephone Reservation Log',
      instructions:
        'Write 40–70 words recording a phone booking message for your coworker. Include caller name (with phonetic clue if helpful), callback number, exact dates, room/table/tour request, confirmation number, and follow-up note.',
      minWords: 40,
      maxWords: 70,
      starters: [
        'PHONE BOOKING LOG — Caller:',
        'Callback number:',
        'Requested reservation:',
        'Special notes:',
        'Confirmation code provided:',
      ],
      placeholder: 'PHONE BOOKING LOG — Caller: Thomas Whitman (W-H-I-T-M-A-N). Callback: +1-555-204-8812…',
      checklist: [
        'Caller full name clearly spelled',
        'Callback number with country code',
        'Exact check-in/out dates or dining time',
        'Confirmation number included',
        'Clear next step or follow-up note',
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SUB-TOPIC 1.3: RESERVATIONS BY E-MAIL, LETTERS & FAX (10 HOURS)
  // ═══════════════════════════════════════════════════════════════════════════
  t3: {
    id: 't3',
    prefix: 'u1t3',
    number: 3,
    hours: 10,
    pacing: 'MAR W2–W3',
    shortTitle: 'E-mail, Letters & Fax',
    title: 'Making Reservations by E-mail, Letters, and Fax',
    titleEs: 'Reservaciones por Correo, Cartas y Fax',
    subtitle:
      'Full 10-hour written booking training: formal subject lines, polite salutations, reading booking forms & fax sheets, confirming cancellation terms, and writing error-free confirmations.',
    image: EXTENDED_IMAGES.roomSuiteTropical,
    imageAlt: 'Bright tropical eco-lodge suite with wooden desk and natural light for written correspondence',
    achievements: [
      'Use basic written exchanges to complete a booking task.',
      'Understand written forms (recipes, faxes, e-mails, telegrams, order and others).',
      'Follow instructions to complete a task.',
      'Write papers or electronic documents to complete written forms with the appropriate information (application, registration, messages, and others).',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Formal Tone & Booking E-mails',
        focus: 'Hours 1–4: Formal vs. informal registers, clear subject lines, salutations, unambiguous dates, rates with 13% IVA, and reference codes.',
        activity: 'Study E-mail Structure terms, practice the Formal Booking E-mail dialogue, run Memory Match, and draft messages in the Written Composer Lab (E-mail mode).',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Booking Forms, Fax Sheets & Formal Letters',
        focus: 'Hours 5–8: Scanning TO/FROM, page counts, spotting missing fields on fax sheets, and structuring letterhead quote letters.',
        activity: 'Practice Fax & Group Letter dialogues, switch Composer Lab to Letter & Fax modes, read the Written Confirmations passage, and train with Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Proofreading & Written Confirmation Assessment',
        focus: 'Hours 9–10: Auditing drafts for missing dates, taxes, attachments, and cancellation/no-show terms before sending.',
        activity: 'Complete the 10-question Quiz, 4 written-exchange Simulations, Final Confirmation E-mail writing task, and print/download your 10h Evidence Report.',
      },
    ],
    grammarTitle: 'Formal Written Structures & Dates',
    grammarRule:
      'In hospitality correspondence, use “Dear Mr./Ms. [Surname],”, passive confirmation (“Your reservation has been confirmed”), full unambiguous dates (March 14, 2026 — never 03/04!), and formal closings (“Best regards,” / “Kind regards,”).',
    grammarExamples: [
      'Subject: Reservation Confirmation #LBL-482 — March 14–16 (Ms. Navarro)',
      'We are pleased to confirm your booking for one double room including breakfast.',
      'Please note that free cancellation applies up to 48 hours prior to arrival.',
    ],
    vocabCategories: ['E-mail Structure', 'Formal Letters', 'Forms & Fax'],
    vocab: [
      // E-mail Structure (8)
      { id: 'u1t3-m0', category: 'E-mail Structure', en: 'subject line', es: 'asunto del correo', example: 'Write a clear subject line with guest name and dates.', exampleEs: 'Escriba un asunto claro con nombre y fechas.' },
      { id: 'u1t3-m1', category: 'E-mail Structure', en: 'attachment', es: 'archivo adjunto', example: 'Please find our bilingual tour brochure in the attachment.', exampleEs: 'Encuentre nuestro folleto en el archivo adjunto.' },
      { id: 'u1t3-m2', category: 'E-mail Structure', en: 'CC (carbon copy)', es: 'con copia (CC)', example: 'Place the group coordinator in CC so everyone stays informed.', exampleEs: 'Coloque al coordinador en CC para mantenerlo informado.' },
      { id: 'u1t3-m3', category: 'E-mail Structure', en: 'salutation', es: 'saludo inicial', example: 'Use a polite salutation such as Dear Ms. Morales.', exampleEs: 'Use un saludo formal como Estimada Sra. Morales.' },
      { id: 'u1t3-m4', category: 'E-mail Structure', en: 'sign-off', es: 'despedida formal', example: 'End the message with a professional sign-off like Best regards.', exampleEs: 'Termine con una despedida formal como Saludos cordiales.' },
      { id: 'u1t3-m5', category: 'E-mail Structure', en: 'reply promptly', es: 'responder con prontitud', example: 'Hotels should reply promptly within 24 hours to inquiries.', exampleEs: 'Los hoteles deben responder consultas en menos de 24 horas.' },
      { id: 'u1t3-m6', category: 'E-mail Structure', en: 'written confirmation', es: 'confirmación por escrito', example: 'Always send a written confirmation containing the total rate.', exampleEs: 'Envíe siempre una confirmación escrita con el monto total.' },
      { id: 'u1t3-m7', category: 'E-mail Structure', en: 'reference number', es: 'número de referencia', example: 'Quote your reference number in every future reply.', exampleEs: 'Cite su número de referencia en cada respuesta.' },

      // Formal Letters (8)
      { id: 'u1t3-l0', category: 'Formal Letters', en: 'letterhead', es: 'membrete', example: 'Print official quotes on hotel letterhead with address and phone.', exampleEs: 'Imprima cotizaciones en membrete oficial con datos.' },
      { id: 'u1t3-l1', category: 'Formal Letters', en: 'inside address', es: 'dirección del destinatario', example: 'Type the client’s inside address under the date.', exampleEs: 'Coloque la dirección del cliente debajo de la fecha.' },
      { id: 'u1t3-l2', category: 'Formal Letters', en: 'Dear Sir or Madam', es: 'Estimado señor o señora', example: 'Use Dear Sir or Madam only when no name is provided.', exampleEs: 'Úselo únicamente cuando desconoce el nombre.' },
      { id: 'u1t3-l3', category: 'Formal Letters', en: 'enclosed', es: 'adjunto (en carta física)', example: 'Please find enclosed our signed invoice and map.', exampleEs: 'Adjunto encontrará la factura firmada y el mapa.' },
      { id: 'u1t3-l4', category: 'Formal Letters', en: 'Sincerely yours', es: 'Atentamente', example: 'Close formal letters with Sincerely yours and your title.', exampleEs: 'Cierre cartas formales con Atentamente y su cargo.' },
      { id: 'u1t3-l5', category: 'Formal Letters', en: 'prior to arrival', es: 'antes de la llegada', example: 'Pay the deposit seven days prior to arrival.', exampleEs: 'Pague el depósito siete días antes de la llegada.' },
      { id: 'u1t3-l6', category: 'Formal Letters', en: 'per your request', es: 'según su solicitud', example: 'Per your request, we added two vegetarian lunches.', exampleEs: 'Según su solicitud, añadimos dos almuerzos vegetarianos.' },
      { id: 'u1t3-l7', category: 'Formal Letters', en: 'inquiry', es: 'consulta / solicitud de info', example: 'Thank you for your inquiry about group rates.', exampleEs: 'Gracias por su consulta sobre tarifas de grupo.' },

      // Forms & Fax (8)
      { id: 'u1t3-f0', category: 'Forms & Fax', en: 'fax cover sheet', es: 'portada de fax', example: 'Complete the fax cover sheet with page count and sender.', exampleEs: 'Complete la portada de fax con cantidad de páginas y remitente.' },
      { id: 'u1t3-f1', category: 'Forms & Fax', en: 'registration form', es: 'formulario de registro', example: 'Fill every blank box on the guest registration form.', exampleEs: 'Llene cada casilla del formulario de registro.' },
      { id: 'u1t3-f2', category: 'Forms & Fax', en: 'missing information', es: 'información faltante', example: 'Check each fax carefully for missing information like checkout date.', exampleEs: 'Revise cada fax en busca de datos faltantes como salida.' },
      { id: 'u1t3-f3', category: 'Forms & Fax', en: 'block capitals', es: 'letras mayúsculas de imprenta', example: 'Print your passport name in clear block capitals.', exampleEs: 'Escriba su nombre en letras mayúsculas claras.' },
      { id: 'u1t3-f4', category: 'Forms & Fax', en: 'signature line', es: 'línea de firma', example: 'Do not forget to sign on the bottom signature line.', exampleEs: 'No olvide firmar en la línea inferior.' },
      { id: 'u1t3-f5', category: 'Forms & Fax', en: 'transmission report', es: 'reporte de envío (fax)', example: 'Keep the fax transmission report as proof of delivery.', exampleEs: 'Guarde el reporte de envío como comprobante.' },
      { id: 'u1t3-f6', category: 'Forms & Fax', en: 'terms and conditions', es: 'términos y condiciones', example: 'Read the terms and conditions before confirming payment.', exampleEs: 'Lea los términos y condiciones antes de pagar.' },
      { id: 'u1t3-f7', category: 'Forms & Fax', en: 'no-show fee', es: 'cargo por no presentarse', example: 'A one-night no-show fee applies if guests fail to cancel.', exampleEs: 'Se cobra una noche por no presentarse sin cancelar.' },
    ],
    dialogues: [
      {
        id: 't3-d1',
        title: 'Formal Booking E-mail Exchange',
        setting: 'Reservations Inbox · Written Request & Reply',
        lines: [
          { speaker: 'Guest E-mail', role: 'guest', text: 'Subject: Room Inquiry — April 10–12. Dear Reservations Team, I would like to book one double room for two adults with breakfast. Could you confirm total rate and cancellation rules? Kind regards, David Cruz.', es: 'Asunto: Consulta habitación — 10–12 abril. Estimado equipo, deseo reservar una matrimonial para dos con desayuno. ¿Confirman tarifa total y cancelación? Saludos, David Cruz.' },
          { speaker: 'Hotel Reply', role: 'staff', text: 'Subject: Confirmation #LBL-620 — April 10–12 (Mr. Cruz). Dear Mr. Cruz, Thank you for your inquiry. We are pleased to confirm one lake-view double room from April 10 to April 12.', es: 'Asunto: Confirmación #LBL-620 — 10–12 abril (Sr. Cruz). Estimado Sr. Cruz, confirmamos una matrimonial vista al lago del 10 al 12 de abril.' },
          { speaker: 'Hotel Reply', role: 'staff', text: 'The total rate for two nights is $190 plus 13% IVA ($214.70), including breakfast and parking. Free cancellation applies up to 48 hours prior to arrival. Best regards, Tourism Desk.', es: 'Tarifa total: $190 + 13% IVA ($214.70), incluye desayuno y parqueo. Cancelación gratis hasta 48 horas antes. Saludos cordiales.' },
        ],
      },
      {
        id: 't3-d2',
        title: 'Reviewing a Fax Reservation Sheet',
        setting: 'Back Office · Missing Details Check',
        lines: [
          { speaker: 'Supervisor', role: 'staff', text: 'Did you check the fax cover sheet from Pacific Tours? It says 1 of 2 pages, and the departure date is blank.', es: '¿Revisó la portada de fax de Pacific Tours? Dice página 1 de 2 y falta la fecha de salida.' },
          { speaker: 'Assistant', role: 'guest', text: 'Good catch! I see the check-in date is May 3rd, for eight guests, but no room types are checked.', es: '¡Buena observación! Veo ingreso el 3 de mayo para ocho personas, pero no marcaron tipos de habitación.' },
          { speaker: 'Supervisor', role: 'staff', text: 'Please email them promptly asking for page 2, the checkout date, and room breakdown before holding the rooms.', es: 'Escríbales pronto pidiendo la página 2, fecha de salida y distribución de habitaciones antes de bloquear cupo.' },
        ],
      },
      {
        id: 't3-d3',
        title: 'Formal Group Quote Letter',
        setting: 'Corporate Retreat · Letterhead Reply',
        lines: [
          { speaker: 'Client Letter', role: 'guest', text: 'Dear Sir or Madam, Per our university schedule, we wish to reserve 6 twin rooms and a conference room for July 20–22. Please send your official quote. Sincerely, Dr. Ana Rojas.', es: 'Estimados señores: según nuestro calendario universitario, deseamos reservar 6 twin y un salón del 20 al 22 de julio. Envíen cotización oficial. Atentamente, Dra. Ana Rojas.' },
          { speaker: 'Lodge Letter', role: 'staff', text: 'Dear Dr. Rojas, Thank you for your inquiry. Please find enclosed our formal group quote (#GRP-204) on hotel letterhead including coffee breaks and vegetarian lunch options.', es: 'Estimada Dra. Rojas, adjuntamos nuestra cotización formal (#GRP-204) en membrete con recesos de café y opciones vegetarianas.' },
          { speaker: 'Lodge Letter', role: 'staff', text: 'A 25% deposit is due seven days prior to arrival to guarantee block space. We look forward to hosting your team. Sincerely yours, Reservations Manager.', es: 'Se requiere depósito del 25% siete días antes para garantizar el bloque. Atentamente, Gerente de Reservaciones.' },
        ],
      },
    ],
    reading: {
      title: 'Why Written Confirmations Protect Both Guests and Hotels',
      passage:
        'Emails, formal letters, and fax reservation sheets leave a permanent written record that phone calls cannot match. When reading an incoming booking form or fax, always check for five essential facts: full guest name, exact arrival and departure dates written clearly with month names, number of guests and room type, total price including taxes, and special dietary or accessibility notes. If any detail is missing—like a checkout date or signature line—reply politely before charging a deposit. Finally, always write back with a clear reference number, a professional salutation, and explicit cancellation and no-show terms so there are zero surprises at check-in.',
      questions: [
        {
          id: 't3r-1',
          prompt: 'Why should dates be written with the month name (e.g., March 14) instead of 03/14 or 03/04?',
          options: ['To avoid international day/month confusion', 'Because numbers are illegal in emails', 'To hide the year'],
          answerIndex: 0,
        },
        {
          id: 't3r-2',
          prompt: 'What should you do if a fax reservation form is missing the checkout date?',
          options: ['Guess three nights automatically', 'Reply politely to clarify the missing date before confirming', 'Throw the fax away'],
          answerIndex: 1,
        },
        {
          id: 't3r-3',
          prompt: 'Which closing policy protects the hotel from guests who never arrive or cancel?',
          options: ['Lunch buffet note', 'Cancellation and no-show terms', 'Weather forecast'],
          answerIndex: 1,
        },
      ],
    },
    quiz: [
      { id: 'u1t3q-1', category: 'Subject Line', prompt: 'Which email subject line is clearest for a hotel confirmation?', options: ['hey room', 'Reservation Confirmation #LBL-482 — March 14–16 (Ms. Navarro)', 'URGENT!!!!'], answerIndex: 1, explanation: 'Includes action, reference number, unambiguous dates, and surname.' },
      { id: 'u1t3q-2', category: 'Salutation', prompt: 'Which salutation is formal when you KNOW the guest’s surname is Soto?', options: ['Yo Soto,', 'Dear Ms. Soto,', 'Hey buddy,'], answerIndex: 1, explanation: '“Dear Mr./Ms. [Surname],” is the polite professional standard.' },
      { id: 'u1t3q-3', category: 'Dates', prompt: 'Which date format avoids confusion between Costa Rican and US travelers?', options: ['04/05/26', 'May 4, 2026', '4-5'], answerIndex: 1, explanation: 'Writing out the month name prevents swapping day and month.' },
      { id: 'u1t3q-4', category: 'Fax', prompt: 'What must appear on a fax cover sheet so you know nothing was lost?', options: ['Page count (e.g., Page 1 of 2)', 'Favorite movie', 'Kitchen recipe'], answerIndex: 0, explanation: 'Page count alerts the receiver immediately if a page failed to transmit.' },
      { id: 'u1t3q-5', category: 'Formal Letter', prompt: 'In a physical letter, which word means a brochure or invoice is inside the envelope?', options: ['Enclosed', 'Deleted', 'Spoken'], answerIndex: 0, explanation: 'Use “enclosed” for paper mail and “attached” for emails.' },
      { id: 'u1t3q-6', category: 'E-mail', prompt: 'What does “CC” mean in business email?', options: ['Cancel Call', 'Carbon Copy (keep someone informed)', 'Credit Check'], answerIndex: 1, explanation: 'CC copies a colleague or coordinator so everyone sees the booking.' },
      { id: 'u1t3q-7', category: 'Policy', prompt: 'What is a “no-show fee”?', options: ['A charge when a guest fails to arrive or cancel on time', 'A free welcome juice', 'An extra pillow'], answerIndex: 0, explanation: 'No-show fees compensate the hotel for held, unused rooms.' },
      { id: 'u1t3q-8', category: 'Forms', prompt: 'Why do printed registration forms ask for “block capitals”?', options: ['So handwritten names and passports are easy to read', 'To look angry', 'To use less ink'], answerIndex: 0, explanation: 'Clear capital letters reduce spelling mistakes during check-in.' },
      { id: 'u1t3q-9', category: 'Sign-off', prompt: 'Which closing fits a formal hotel confirmation email?', options: ['Later bro,', 'Best regards,', 'Bye whatever,'], answerIndex: 1, explanation: '“Best regards,” or “Kind regards,” are standard formal closings.' },
      { id: 'u1t3q-10', category: 'Response Time', prompt: 'Within how long should a hotel reply to a written booking inquiry?', options: ['Within 24 hours', 'After one month', 'Never'], answerIndex: 0, explanation: 'Fast, accurate replies within 24 hours build traveler confidence.' },
    ],
    simulations: [
      {
        id: 'u1t3s-1',
        context: 'Missing Information in Fax',
        guestLine: 'Received fax says: “Please book 4 rooms for Mr. Lee, arriving June 10. Signature blank.”',
        options: [
          { label: 'Send a polite reply asking for checkout date, room types, total guests, and a signature before confirming.', feedback: 'Correct! Never finalize an incomplete booking form.', isCorrect: true },
          { label: 'Charge his card for 7 nights anyway.', feedback: 'Unauthorized and dishonest.', isCorrect: false },
          { label: 'Ignore the fax completely.', feedback: 'Poor customer service.', isCorrect: false },
        ],
      },
      {
        id: 'u1t3s-2',
        context: 'Informal Tone Correction',
        guestLine: 'A trainee drafted: “hey!! got ur room ready lol pay cash fast.”',
        options: [
          { label: 'Send it as written to save time.', feedback: 'Damages the lodge’s professional reputation.', isCorrect: false },
          { label: 'Rewrite with a clear subject line, polite salutation, exact rate/tax, cancellation policy, and formal sign-off.', feedback: 'Perfect editorial judgment!', isCorrect: true },
          { label: 'Add more emojis.', feedback: 'Still inappropriate for official booking confirmations.', isCorrect: false },
        ],
      },
      {
        id: 'u1t3s-3',
        context: 'Written Cancellation Request',
        guestLine: 'Guest emails 5 days before arrival asking to cancel Reservation #LBL-311 due to illness.',
        options: [
          { label: 'Reply promptly confirming cancellation #LBL-311 with zero penalty under the 48-hour policy and wish them well.', feedback: 'Warm, accurate, and keeps a loyal future customer.', isCorrect: true },
          { label: 'Refuse to answer so they pay.', feedback: 'Unethical and harms reviews.', isCorrect: false },
          { label: 'Delete the email immediately.', feedback: 'Breaks record-keeping and trust.', isCorrect: false },
        ],
      },
      {
        id: 'u1t3s-4',
        context: 'Attachment Verification',
        guestLine: 'You write “Please find our tour map attached” in an email.',
        options: [
          { label: 'Double-check the PDF file is actually attached before clicking Send.', feedback: 'Smart habit! Prevents frustrating follow-up emails.', isCorrect: true },
          { label: 'Hope they find it on Google.', feedback: 'Careless communication.', isCorrect: false },
          { label: 'Send an empty blank email.', feedback: 'Unprofessional and confusing.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Formal Reservation Confirmation E-mail',
      instructions:
        'Write 55–85 words drafting a complete confirmation e-mail to an international traveler. Include Subject line, polite Salutation, Reference #, exact dates with month names, total rate (+13% IVA), cancellation policy, and formal Sign-off.',
      minWords: 55,
      maxWords: 85,
      starters: [
        'Subject: Reservation Confirmation #LBL-',
        'Dear Ms./Mr.',
        'We are pleased to confirm your booking from',
        'The total rate including 13% IVA is',
        'Free cancellation applies up to 48 hours prior to arrival.',
        'Best regards,',
      ],
      placeholder: 'Subject: Reservation Confirmation #LBL-740 — May 12–15 (Ms. Carter)\n\nDear Ms. Carter,\n\nWe are pleased to confirm…',
      checklist: [
        'Clear Subject line with code, dates, and surname',
        'Formal salutation (Dear Mr./Ms. ...)',
        'Unambiguous dates with month name',
        'Total price & tax/inclusions stated',
        'Cancellation policy and formal sign-off included',
      ],
    },
  },
};

export const UNIT1_SUBTOPIC_ORDER: Unit1SubtopicId[] = ['t1', 't2', 't3'];

export const NATO_ALPHABET: Record<string, string> = {
  A: 'Alpha', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot',
  G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima',
  M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo',
  S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray',
  Y: 'Yankee', Z: 'Zulu',
};

export const PHONE_DICTATION_CASES = [
  { id: 'pd-1', surname: 'WHITMAN', phone: '+1-555-204-8812', clue: 'Canadian family booking a twin room' },
  { id: 'pd-2', surname: 'NAVARRO', phone: '+506-8842-1930', clue: 'Weekend guest from San José' },
  { id: 'pd-3', surname: 'SCHNEIDER', phone: '+49-30-901820', clue: 'Eco-tourism traveler from Germany' },
  { id: 'pd-4', surname: 'BENNETT', phone: '+44-20-7946-0912', clue: 'Tour rescheduling caller from London' },
  { id: 'pd-5', surname: 'MORALES', phone: '+506-2695-4410', clue: 'Restaurant dinner party of six' },
] as const;
