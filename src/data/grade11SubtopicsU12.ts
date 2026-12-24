import { EXTENDED_IMAGES } from './curriculum';
import type { ExtendedSubtopicData } from './unit2SubtopicsData';

export const GRADE11_U12_SUBTOPICS: Record<'t10' | 't11' | 't12' | 't13' | 't14', ExtendedSubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 1 · 1.1 REGISTERING & CHECKING OUT (5 H · FEB W1–W3)
  // ═══════════════════════════════════════════════════════════════════════════
  t10: {
    id: 't10',
    grade: 11,
    unitId: 'g11-u1',
    unitNumber: 1,
    prefix: 'g11t10',
    number: '1.1',
    hours: 5,
    pacing: 'FEB W1–W3',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Registering & Check-Out',
    title: 'Registering Guests & Checking Out',
    titleEs: 'Registro de Huéspedes y Salida',
    subtitle:
      'Complete guest registration cards, verify passports & deposits, hand out key cards, review final folios/invoices, and close stays with warm hospitality.',
    image: EXTENDED_IMAGES.g11FrontDesk,
    imageAlt: 'Teak eco-lodge front desk ready for guest check-in and check-out',
    achievements: [
      'Students initiate, hold and end up a conversation.',
      'Students communicate instructions, detailed product specifications, and standards for internal operations.',
      'Students perform factual communication to start a conversation.',
      'Students perform in written English by using types of writing devices.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Check-In Greetings & Registration Cards',
        focus: 'Hours 1–2: Welcoming arriving guests, verifying surnames, checking passport/ID, signing registration cards, and explaining breakfast/Wi-Fi hours.',
        activity: 'Study Check-In vocab, play Memory Match, and complete a live registration inside the Front Desk Folio Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Key Cards, Folios & Late Check-Out',
        focus: 'Hours 3–4: Issuing room keys, explaining deposits & incidentals, verifying mini-bar/dining charges, and negotiating late check-out.',
        activity: 'Practice both desk dialogues with role-hiding, read the Smooth Check-Out passage, and train with Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Invoice Accuracy & Evaluation',
        focus: 'Hour 5: Reviewing itemized invoices, apologizing for billing errors, and wishing guests safe travels.',
        activity: 'Complete the 8-question Quiz, 3 Front Desk Simulations, Thank-You Note Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Polite Requests & Past Simple for Stay Reviews',
    grammarRule:
      'Use “Could I see… / May I have…” to request documents politely at check-in, and past simple (“Did you enjoy your stay?” / “Everything was prepared.”) at check-out.',
    grammarExamples: [
      'Could I see your passport and a credit card for incidentals, please?',
      'Your room is on the second floor; please tap your key card gently on the lock.',
      'Did you enjoy your stay at Lake Breeze Lodge? Here is your paid invoice.',
    ],
    vocabCategories: ['Check-In Desk', 'Room & Keys', 'Check-Out & Billing'],
    vocab: [
      { id: 'g11t10-c0', category: 'Check-In Desk', en: 'registration card', es: 'tarjeta de registro', example: 'Please review and sign the registration card.', exampleEs: 'Revise y firme la tarjeta de registro.' },
      { id: 'g11t10-c1', category: 'Check-In Desk', en: 'passport / ID', es: 'pasaporte / identificación', example: 'Could I copy your passport for hotel records?', exampleEs: '¿Me permite copiar su pasaporte?' },
      { id: 'g11t10-c2', category: 'Check-In Desk', en: 'reservation code', es: 'código de reservación', example: 'Your reservation code is CR-408.', exampleEs: 'Su código de reserva es CR-408.' },
      { id: 'g11t10-c3', category: 'Check-In Desk', en: 'security deposit', es: 'depósito de garantía', example: 'The security deposit returns automatically at check-out.', exampleEs: 'El depósito se devuelve al salir.' },
      { id: 'g11t10-c4', category: 'Check-In Desk', en: 'incidental charges', es: 'cargos adicionales', example: 'Meals and laundry count as incidental charges.', exampleEs: 'Comidas y lavandería son cargos adicionales.' },
      { id: 'g11t10-c5', category: 'Check-In Desk', en: 'early check-in', es: 'entrada anticipada', example: 'Early check-in depends on housekeeping readiness.', exampleEs: 'La entrada anticipada depende de limpieza.' },

      { id: 'g11t10-r0', category: 'Room & Keys', en: 'key card', es: 'tarjeta llave', example: 'Tap the key card until the green light flashes.', exampleEs: 'Acerque la llave hasta ver la luz verde.' },
      { id: 'g11t10-r1', category: 'Room & Keys', en: 'room assignment', es: 'asignación de habitación', example: 'Your room assignment is Suite 204 overlooking the lake.', exampleEs: 'Su habitación es la Suite 204 frente al lago.' },
      { id: 'g11t10-r2', category: 'Room & Keys', en: 'bellhop', es: 'botones / maletero', example: 'Our bellhop will carry your bags upstairs.', exampleEs: 'El botones subirá sus maletas.' },
      { id: 'g11t10-r3', category: 'Room & Keys', en: 'luggage storage', es: 'bodega de equipaje', example: 'We offer free luggage storage after check-out.', exampleEs: 'Ofrecemos guardaequipaje gratis al salir.' },
      { id: 'g11t10-r4', category: 'Room & Keys', en: 'Wi-Fi password', es: 'clave del wifi', example: 'The Wi-Fi password is printed inside the key folder.', exampleEs: 'La clave wifi está en el sobre de la llave.' },
      { id: 'g11t10-r5', category: 'Room & Keys', en: 'deactivate', es: 'desactivar', example: 'We deactivate lost key cards immediately for safety.', exampleEs: 'Desactivamos tarjetas perdidas por seguridad.' },

      { id: 'g11t10-b0', category: 'Check-Out & Billing', en: 'invoice / folio', es: 'factura / estado de cuenta', example: 'Please review your final invoice before signing.', exampleEs: 'Revise su factura final antes de firmar.' },
      { id: 'g11t10-b1', category: 'Check-Out & Billing', en: 'late check-out', es: 'salida tardía', example: 'Late check-out until 1 p.m. is subject to availability.', exampleEs: 'La salida tardía depende de disponibilidad.' },
      { id: 'g11t10-b2', category: 'Check-Out & Billing', en: 'express check-out', es: 'salida rápida', example: 'Use express check-out by emailing us your confirmation.', exampleEs: 'Use salida rápida confirmando por correo.' },
      { id: 'g11t10-b3', category: 'Check-Out & Billing', en: 'balance due', es: 'saldo pendiente', example: 'Your balance due is zero — all charges are settled.', exampleEs: 'Su saldo pendiente es cero.' },
      { id: 'g11t10-b4', category: 'Check-Out & Billing', en: 'receipt', es: 'recibo / comprobante', example: 'Would you like a printed or emailed receipt?', exampleEs: '¿Prefiere recibo impreso o por correo?' },
      { id: 'g11t10-b5', category: 'Check-Out & Billing', en: 'safe travels', es: 'buen viaje', example: 'Thank you for visiting Tronadora, and safe travels!', exampleEs: '¡Gracias por visitarnos y buen viaje!' },
    ],
    dialogues: [
      {
        id: 't10-d1',
        title: 'Welcoming & Registering a Guest',
        setting: 'Lake Breeze Lodge · Reception Desk',
        lines: [
          { speaker: 'Receptionist', role: 'staff', text: 'Good afternoon, welcome! Do you have a reservation under your surname?', es: '¡Buenas tardes, bienvenido! ¿Tiene reservación bajo su apellido?' },
          { speaker: 'Guest', role: 'guest', text: 'Yes, under Ms. Morales, reservation CR-408 for two nights.', es: 'Sí, a nombre de la Sra. Morales, código CR-408 por dos noches.' },
          { speaker: 'Receptionist', role: 'staff', text: 'Found it! Could I see your passport and have you sign this registration card? Breakfast is from 7 to 10 a.m. and your key card opens Room 114.', es: '¡Encontrada! ¿Me permite su pasaporte y firmar la tarjeta? Desayuno de 7 a 10 y su llave abre la 114.' },
        ],
      },
      {
        id: 't10-d2',
        title: 'Express Check-Out & Invoice Review',
        setting: 'Morning Departure · 10:45 a.m.',
        lines: [
          { speaker: 'Receptionist', role: 'staff', text: 'Good morning! Did you enjoy your stay? Here is your itemized invoice including two nights and one dinner.', es: '¡Buenos días! ¿Disfrutó su estadía? Aquí está su factura con dos noches y una cena.' },
          { speaker: 'Guest', role: 'guest', text: 'Everything looks correct. Could I pay by card and leave our bags until noon?', es: 'Todo se ve bien. ¿Puedo pagar con tarjeta y dejar las maletas hasta mediodía?' },
          { speaker: 'Receptionist', role: 'staff', text: 'Of course! Your emailed receipt is on the way, and our luggage storage is completely free. Safe travels!', es: '¡Por supuesto! El recibo va en camino y la bodega de equipaje es gratis. ¡Buen viaje!' },
        ],
      },
    ],
    reading: {
      title: 'Why First and Last Impressions Matter at Front Desk',
      passage:
        'A traveler remembers the first five minutes of check-in and the final five minutes of check-out longest. At arrival, greeting with eye contact, spelling the surname accurately, copying ID safely, and clearly explaining breakfast hours, Wi-Fi access, and check-out time immediately builds trust. At departure, reviewing the final invoice calmly before charging the card prevents surprise disputes, while offering free luggage storage for late shuttles leaves guests eager to return to Tronadora.',
      questions: [
        { id: 't10r-1', prompt: 'Which two moments do hotel guests remember longest?', options: ['First 5 min of check-in and final 5 min of check-out', 'Only the parking gate', 'Midnight cleaning'], answerIndex: 0 },
        { id: 't10r-2', prompt: 'Why review the itemized invoice before charging the card?', options: ['To prevent billing surprises and disputes', 'To double the total', 'To skip giving a receipt'], answerIndex: 0 },
        { id: 't10r-3', prompt: 'What free service helps guests whose shuttle leaves after check-out?', options: ['Luggage storage', 'Free airplanes', 'Unsecured street drop'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t10q-1', category: 'Check-In', prompt: 'What card does every arriving guest sign?', options: ['Registration card', 'Boarding pass', 'Recipe card'], answerIndex: 0, explanation: 'Records ID, dates, and hotel terms.' },
      { id: 'g11t10q-2', category: 'Security', prompt: 'If a guest loses a key card, what is your FIRST action?', options: ['Deactivate the old card and verify ID before issuing a new one', 'Give them a master key', 'Ignore it'], answerIndex: 0, explanation: 'Protects guest safety immediately.' },
      { id: 'g11t10q-3', category: 'Billing', prompt: 'Restaurant meals charged to the room are called:', options: ['Incidental charges', 'Key cards', 'Refunds'], answerIndex: 0, explanation: 'Extra on-property expenses appear on the folio.' },
      { id: 'g11t10q-4', category: 'Check-Out', prompt: 'The itemized list of room nights and extras is the:', options: ['Invoice / folio', 'Brochure', 'Waiver'], answerIndex: 0, explanation: 'Invoices list every charge transparently.' },
      { id: 'g11t10q-5', category: 'Grammar', prompt: 'Which check-in request is most polite?', options: ['“Could I see your passport, please?”', '“Give me your ID now.”', '“Passport!”'], answerIndex: 0, explanation: '“Could I…” softens front-desk requests.' },
      { id: 'g11t10q-6', category: 'Policy', prompt: 'What does “balance due: $0.00” mean?', options: ['All charges are paid in full', 'Pay double', 'Room canceled'], answerIndex: 0, explanation: 'Zero balance means nothing else is owed.' },
      { id: 'g11t10q-7', category: 'Service', prompt: 'A guest’s bus leaves 3 hours after check-out. Best offer?', options: ['Store luggage safely for free at reception', 'Tell them to sit outside', 'Lock their bags inside'], answerIndex: 0, explanation: 'Complimentary luggage storage adds great value.' },
      { id: 'g11t10q-8', category: 'Closing', prompt: 'Natural check-out question using past simple:', options: ['“Did you enjoy your stay with us?”', '“Do you stayed yesterday?”', '“Enjoy you stay?”'], answerIndex: 0, explanation: 'Use “Did + subject + base verb?” for past experiences.' },
    ],
    simulations: [
      {
        id: 'g11t10s-1',
        context: 'Disputed Mini-Bar Charge',
        guestLine: '“Excuse me, my invoice shows two sodas from the mini-bar, but I never opened it.”',
        options: [
          { label: 'I sincerely apologize for the mistake! Let me remove that charge right now and print a corrected invoice.', feedback: 'Polite, fast, and fixes billing trust instantly.', isCorrect: true },
          { label: 'Pay it anyway, everyone lies.', feedback: 'Unacceptable and damages reputation.', isCorrect: false },
          { label: 'Call the police.', feedback: 'Extreme overreaction.', isCorrect: false },
        ],
      },
      {
        id: 'g11t10s-2',
        context: 'Early Arrival',
        guestLine: '“We arrived at 10 a.m. and check-in is at 2 p.m. Can we leave our suitcases?”',
        options: [
          { label: 'Welcome! We will happily store your bags safely and message you as soon as your room is ready.', feedback: 'Helpful, calm, and hospitable.', isCorrect: true },
          { label: 'Come back in four hours.', feedback: 'Cold and unhelpful.', isCorrect: false },
          { label: 'Leave bags on the road.', feedback: 'Unsafe.', isCorrect: false },
        ],
      },
      {
        id: 'g11t10s-3',
        context: 'Lost Key Card',
        guestLine: '“My spouse lost our key card on the trail near the lake.”',
        options: [
          { label: 'No problem — after confirming your ID, I will deactivate the lost card and encode a fresh one immediately.', feedback: 'Security-first professional response!', isCorrect: true },
          { label: 'We will leave the door unlocked all night.', feedback: 'Serious security risk.', isCorrect: false },
          { label: 'Climb through the window.', feedback: 'Unsafe and unprofessional.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Short Check-Out Thank-You Email',
      instructions: 'Write 40–65 words thanking a departing guest, confirming their invoice balance is $0.00, mentioning receipt delivery, and inviting them back.',
      minWords: 40,
      maxWords: 65,
      starters: ['Dear Guest, thank you for staying', 'This email confirms your final invoice', 'We hope you enjoyed', 'Safe travels and we look forward to'],
      placeholder: 'Dear Ms. Morales, thank you for staying with us at Lake Breeze Lodge…',
      checklist: ['Warm greeting & thank-you', 'Confirms paid invoice / receipt', 'Mentions stay highlight', 'Safe-travels closing'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 1 · 1.2 BOOKING & BUYING TICKETS (5 H · FEB W4–MAR W2)
  // ═══════════════════════════════════════════════════════════════════════════
  t11: {
    id: 't11',
    grade: 11,
    unitId: 'g11-u1',
    unitNumber: 1,
    prefix: 'g11t11',
    number: '1.2',
    hours: 5,
    pacing: 'FEB W4–MAR W2',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Booking & Tickets',
    title: 'Booking & Buying Tickets (Trips & Shows)',
    titleEs: 'Reservación y Compra de Boletos',
    subtitle:
      'Sell national park admissions, shared shuttles, and cultural show tickets; compare one-way vs. round-trip options; and handle refund or change inquiries calmly.',
    image: EXTENDED_IMAGES.arenalTour,
    imageAlt: 'Tourists booking scenic Lake Arenal and volcano excursion tickets',
    achievements: [
      'Students perform in English with a general commitment to understand and be understood by others.',
      'Students understand inquiries, and complaints to complete a task.',
      'Students use the language to apologize and provide a solution.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Ticket Types, Fares & Seat Availability',
        focus: 'Hours 1–2: Admission passes, shuttles, cultural shows, one-way vs. round-trip, adult/student/child rates, and departure times.',
        activity: 'Study Ticket vocab, play Memory Match, and quote passes in the Ticket Counter Calculator Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Inquiries, Changes & Refund Policies',
        focus: 'Hours 3–4: Checking 24-hour refund rules, apologizing for sold-out slots, and offering next-departure alternatives.',
        activity: 'Practice both ticket-counter dialogues, read the Online SINAC Pass passage, and run Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Customer Solutions & Assessment',
        focus: 'Hour 5: Resolving late-bus complaints and double-booking errors professionally.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Ticket Confirmation Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Apologizing & Offering Ticket Alternatives',
    grammarRule:
      'Pair a polite apology (“I apologize for the delay / I am sorry, that bus is sold out.”) with a clear solution (“However, I can book you on the 10:30 a.m. shuttle or issue a full refund.”).',
    grammarExamples: [
      'I am sorry, the 8:00 a.m. shuttle is full; however, two seats remain at 10:30 a.m.',
      'Would you prefer a one-way ticket or a round-trip pass to La Fortuna?',
      'Cancellations made twenty-four hours in advance qualify for a full refund.',
    ],
    vocabCategories: ['Ticket Types', 'Schedules & Fares', 'Policies & Recovery'],
    vocab: [
      { id: 'g11t11-t0', category: 'Ticket Types', en: 'admission ticket', es: 'boleto de entrada', example: 'National park admission tickets must be bought online.', exampleEs: 'Las entradas al parque se compran en línea.' },
      { id: 'g11t11-t1', category: 'Ticket Types', en: 'boarding pass', es: 'pase de abordar', example: 'Show this boarding pass to the shuttle driver.', exampleEs: 'Muestre este pase al chofer.' },
      { id: 'g11t11-t2', category: 'Ticket Types', en: 'one-way', es: 'solo ida', example: 'A one-way ticket to Liberia costs twenty-five dollars.', exampleEs: 'Solo ida a Liberia cuesta $25.' },
      { id: 'g11t11-t3', category: 'Ticket Types', en: 'round-trip', es: 'ida y vuelta', example: 'Round-trip tickets save ten percent over two singles.', exampleEs: 'Ida y vuelta ahorra 10%.' },
      { id: 'g11t11-t4', category: 'Ticket Types', en: 'e-ticket', es: 'boleto digital', example: 'Save your QR e-ticket on your phone offline.', exampleEs: 'Guarde su boleto QR sin internet.' },
      { id: 'g11t11-t5', category: 'Ticket Types', en: 'child discount', es: 'descuento infantil', example: 'Children under twelve receive a child discount.', exampleEs: 'Menores de doce tienen descuento.' },

      { id: 'g11t11-s0', category: 'Schedules & Fares', en: 'departure time', es: 'hora de salida', example: 'Our earliest departure time is 7:30 a.m.', exampleEs: 'La primera salida es a las 7:30 a.m.' },
      { id: 'g11t11-s1', category: 'Schedules & Fares', en: 'arrival time', es: 'hora de llegada', example: 'Estimated arrival time in Monteverde is 11:00 a.m.', exampleEs: 'La llegada estimada es a las 11:00 a.m.' },
      { id: 'g11t11-s2', category: 'Schedules & Fares', en: 'seat availability', es: 'disponibilidad de asientos', example: 'Let me check seat availability for Friday morning.', exampleEs: 'Reviso disponibilidad para el viernes.' },
      { id: 'g11t11-s3', category: 'Schedules & Fares', en: 'sold out', es: 'agotado', example: 'The sunset boat tour is sold out today.', exampleEs: 'El tour al atardecer está agotado.' },
      { id: 'g11t11-s4', category: 'Schedules & Fares', en: 'window seat', es: 'asiento de ventana', example: 'I reserved a window seat facing the volcano.', exampleEs: 'Reservé asiento junto a la ventana.' },
      { id: 'g11t11-s5', category: 'Schedules & Fares', en: 'platform / gate', es: 'andén / puerta', example: 'Board at gate 2 ten minutes early.', exampleEs: 'Aborde en la puerta 2 diez minutos antes.' },

      { id: 'g11t11-p0', category: 'Policies & Recovery', en: 'refund policy', es: 'política de reembolso', example: 'Our refund policy requires 24 hours notice.', exampleEs: 'El reembolso requiere 24 h de aviso.' },
      { id: 'g11t11-p1', category: 'Policies & Recovery', en: 'exchange fee', es: 'cargo por cambio', example: 'There is no exchange fee when switching dates once.', exampleEs: 'No hay cargo por cambiar fecha una vez.' },
      { id: 'g11t11-p2', category: 'Policies & Recovery', en: 'full refund', es: 'reembolso total', example: 'Weather closures receive a full refund.', exampleEs: 'Cierres por clima dan reembolso total.' },
      { id: 'g11t11-p3', category: 'Policies & Recovery', en: 'reschedule', es: 'reprogramar', example: 'We can reschedule your show ticket for tomorrow.', exampleEs: 'Podemos reprogramar su entrada para mañana.' },
      { id: 'g11t11-p4', category: 'Policies & Recovery', en: 'confirmation email', es: 'correo de confirmación', example: 'Check your confirmation email for the QR code.', exampleEs: 'Revise su correo para ver el código QR.' },
      { id: 'g11t11-p5', category: 'Policies & Recovery', en: 'apologize', es: 'disculparse', example: 'Always apologize sincerely before offering an option.', exampleEs: 'Discúlpese antes de ofrecer solución.' },
    ],
    dialogues: [
      {
        id: 't11-d1',
        title: 'Buying Round-Trip Shuttle Tickets',
        setting: 'Lobby Ticket Counter',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Two round-trip tickets to Tenorio Volcano Park tomorrow, please.', es: 'Dos boletos ida y vuelta al Parque Volcán Tenorio mañana.' },
          { speaker: 'Agent', role: 'staff', text: 'Great! Departure is 8:00 a.m. and return is 3:00 p.m. That is $40 per adult including online park passes.', es: 'Salida 8:00 a.m. y regreso 3:00 p.m. Son $40 por adulto con entrada.' },
          { speaker: 'Guest', role: 'guest', text: 'Can we cancel if it pours rain?', es: '¿Podemos cancelar si llueve fuerte?' },
          { speaker: 'Agent', role: 'staff', text: 'Yes — 24 hours notice or official park closure earns a full refund or free reschedule.', es: 'Sí: 24 h de aviso o cierre oficial da reembolso total o reprogramación gratis.' },
        ],
      },
      {
        id: 't11-d2',
        title: 'Sold-Out Show Solution',
        setting: 'Cultural Event Booth',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'We wanted four tickets for tonight’s marimba show, please.', es: 'Queríamos cuatro entradas para el show de marimba de hoy.' },
          { speaker: 'Agent', role: 'staff', text: 'I am very sorry — tonight is sold out! However, four front-row seats are open for Saturday at 7:00 p.m.', es: '¡Lo siento mucho, hoy está agotado! Pero quedan cuatro asientos para el sábado a las 7:00 p.m.' },
        ],
      },
    ],
    reading: {
      title: 'Why Digital Passes Save Time at Costa Rican Parks',
      passage:
        'Many Costa Rican national parks now use timed digital entry passes managed online to protect delicate trails from overcrowding. Front-desk agents help guests pick realistic departure times, compare one-way versus round-trip shuttles, and save QR e-tickets offline because mountain cell signals can drop. When plans shift due to rain or delays, clearly stating the 24-hour refund policy and offering an immediate reschedule turns a frustrating complaint into lasting trust.',
      questions: [
        { id: 't11r-1', prompt: 'Why do parks use timed digital passes?', options: ['To protect delicate trails from overcrowding', 'To stop visitors from hiking', 'To print more paper'], answerIndex: 0 },
        { id: 't11r-2', prompt: 'Why save QR e-tickets offline on your phone?', options: ['Mountain cell signals can drop', 'Phones never need batteries', 'Drivers hide tickets'], answerIndex: 0 },
        { id: 't11r-3', prompt: 'What turns a ticket complaint into lasting trust?', options: ['Clear refund policy + fast reschedule option', 'Ignoring the customer', 'Arguing loudly'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t11q-1', category: 'Tickets', prompt: 'A pass covering BOTH outbound and return trips is:', options: ['Round-trip', 'One-way', 'Expired'], answerIndex: 0, explanation: 'Round-trip includes both directions.' },
      { id: 'g11t11q-2', category: 'Status', prompt: 'If zero seats remain on a boat tour, it is:', options: ['Sold out', 'Boarded', 'Refunded'], answerIndex: 0, explanation: 'Sold out = full capacity.' },
      { id: 'g11t11q-3', category: 'Policy', prompt: 'Moving a ticket from Friday to Saturday is to:', options: ['Reschedule', 'Cancel forever', 'Print twice'], answerIndex: 0, explanation: 'Rescheduling shifts the booking date.' },
      { id: 'g11t11q-4', category: 'Offline', prompt: 'Smart tip before driving into cloud-forest parks:', options: ['Download the QR e-ticket offline', 'Delete your email', 'Forget your passport'], answerIndex: 0, explanation: 'Signal is often weak at park gates.' },
      { id: 'g11t11q-5', category: 'Service', prompt: 'Best reply to a guest upset about a 20-minute bus delay:', options: ['“I apologize for the delay! Let me confirm the exact ETA and offer you water while you wait.”', '“Too bad.”', '“Walk there.”'], answerIndex: 0, explanation: 'Apologize + update + comfort.' },
      { id: 'g11t11q-6', category: 'Fares', prompt: 'Lower ticket pricing for visitors under 12 is a:', options: ['Child discount', 'Late fee', 'Penalty'], answerIndex: 0, explanation: 'Child discounts help traveling families.' },
      { id: 'g11t11q-7', category: 'Refunds', prompt: 'If SINAC closes a trail for safety, guests usually get:', options: ['A full refund or free date change', 'No help ever', 'Extra fines'], answerIndex: 0, explanation: 'Official closures waive penalties.' },
      { id: 'g11t11q-8', category: 'Grammar', prompt: '“I am sorry, that slot is full; ___, seats open at 10:30.”', options: ['however', 'because', 'never'], answerIndex: 0, explanation: '“however” introduces the helpful alternative.' },
    ],
    simulations: [
      {
        id: 'g11t11s-1',
        context: 'Sold-Out Boat Tour',
        guestLine: '“We really wanted the 9 a.m. lake boat tour, but you said it’s full!”',
        options: [
          { label: 'I apologize for the disappointment! We still have two spots on the 1:30 p.m. tour or tomorrow at 9 a.m.', feedback: 'Polite apology + immediate options!', isCorrect: true },
          { label: 'Find another hotel.', feedback: 'Unhelpful and rude.', isCorrect: false },
          { label: 'Squeeze onto the roof.', feedback: 'Unsafe and illegal.', isCorrect: false },
        ],
      },
      {
        id: 'g11t11s-2',
        context: 'Cancellation Request',
        guestLine: '“Our flight was delayed — we need to cancel tomorrow’s afternoon show ticket.”',
        options: [
          { label: 'Since you are notifying us over 24 hours ahead, I can issue a full refund or reschedule you for Friday.', feedback: 'Clear policy + empathetic flexibility.', isCorrect: true },
          { label: 'No refunds under any circumstance ever.', feedback: 'Ignores your 24h policy.', isCorrect: false },
          { label: 'Hang up.', feedback: 'Poor service.', isCorrect: false },
        ],
      },
      {
        id: 'g11t11s-3',
        context: 'Missing QR Pass',
        guestLine: '“The shuttle leaves in 10 minutes and I can’t find my email ticket!”',
        options: [
          { label: 'Stay calm! Give me your surname and I will reprint your boarding pass right now.', feedback: 'Fast, reassuring ticket recovery.', isCorrect: true },
          { label: 'Buy a whole new trip.', feedback: 'Unfair when you have their booking on file.', isCorrect: false },
          { label: 'Guess which bus.', feedback: 'Disorganized.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Ticket Confirmation Message',
      instructions: 'Write 40–65 words confirming 2 round-trip shuttle + park tickets, stating departure/return times, total fare, offline QR tip, and 24h refund rule.',
      minWords: 40,
      maxWords: 65,
      starters: ['Your tickets are confirmed for', 'Departure is at', 'Please save your QR e-ticket', 'Cancellations 24 hours prior'],
      placeholder: 'Your round-trip shuttle and park admission tickets are confirmed for tomorrow…',
      checklist: ['Ticket count & type (round-trip/pass)', 'Departure & return times', 'Total price or confirmation code', '24h refund/reschedule note'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 2 · 2.1 CONSERVATION AREAS (5 H · MAR W2–APR W1)
  // ═══════════════════════════════════════════════════════════════════════════
  t12: {
    id: 't12',
    grade: 11,
    unitId: 'g11-u2',
    unitNumber: 2,
    prefix: 'g11t12',
    number: '2.1',
    hours: 5,
    pacing: 'MAR W2–APR W1',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Conservation Areas',
    title: 'General Information About Conservation Areas',
    titleEs: 'Información General sobre Áreas de Conservación',
    subtitle:
      'Describe Costa Rica’s SINAC protected areas — National Parks, Wildlife Refuges, Biological Reserves, and Wetlands — rules, trails, and visitor highlights.',
    image: EXTENDED_IMAGES.grade12Biodiversity,
    imageAlt: 'Lush Costa Rican rainforest canopy protected within a SINAC conservation area',
    achievements: [
      'Students describe a place, characteristics, and others.',
      'Students choose a variety of possible alternatives to suit a demand.',
      'Students perform in English with a general commitment to understand and be understood by others.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Protected Area Categories & SINAC',
        focus: 'Hours 1–2: Differences between national parks, wildlife refuges, biological reserves, forest reserves, and wetlands.',
        activity: 'Study Conservation vocab, play Memory Match, and match sites in the SINAC Area Finder Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Describing Features & Rules Clearly',
        focus: 'Hours 3–4: Cloud forest vs. dry forest, park rangers, marked trails, entry hours, and “must / should” guidance.',
        activity: 'Practice both park-info dialogues, read the Arenal & Tenorio passage, and train with Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Matching Travelers & Evaluation',
        focus: 'Hour 5: Recommending the best protected area by fitness level, weather, and interest.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Park Info Card Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Describing Places & Modals (Must / Should)',
    grammarRule:
      'Describe habitats with vivid adjectives (“misty cloud forest”, “volcanic turquoise river”) and pair “must/must not” for park rules with “should” for helpful gear tips.',
    grammarExamples: [
      'Tenorio Volcano National Park is famous for its bright turquoise waterfall.',
      'Visitors must stay on marked trails and must not feed wild animals.',
      'You should wear closed hiking shoes because trails can be muddy.',
    ],
    vocabCategories: ['Area Types', 'Habitats & Landmarks', 'Rules & Access'],
    vocab: [
      { id: 'g11t12-a0', category: 'Area Types', en: 'national park', es: 'parque nacional', example: 'National parks protect iconic volcanoes and wildlife.', exampleEs: 'Los parques nacionales protegen volcanes y fauna.' },
      { id: 'g11t12-a1', category: 'Area Types', en: 'wildlife refuge', es: 'refugio de vida silvestre', example: 'Turtles nest inside coastal wildlife refuges.', exampleEs: 'Las tortugas anidan en refugios silvestres.' },
      { id: 'g11t12-a2', category: 'Area Types', en: 'biological reserve', es: 'reserva biológica', example: 'A biological reserve prioritizes research and protection.', exampleEs: 'Prioriza la investigación científica.' },
      { id: 'g11t12-a3', category: 'Area Types', en: 'wetland', es: 'humedal', example: 'Migratory birds rest in seasonal wetlands.', exampleEs: 'Aves migratorias descansan en humedales.' },
      { id: 'g11t12-a4', category: 'Area Types', en: 'protected corridor', es: 'corredor biológico', example: 'Protected corridors connect separate forest patches.', exampleEs: 'Conectan parches de bosque.' },
      { id: 'g11t12-a5', category: 'Area Types', en: 'SINAC', es: 'SINAC (Sistema de Áreas)', example: 'SINAC oversees Costa Rica’s conservation areas.', exampleEs: 'SINAC administra las áreas protegidas.' },

      { id: 'g11t12-h0', category: 'Habitats & Landmarks', en: 'cloud forest', es: 'bosque nuboso', example: 'Cool mist hangs over Monteverde’s cloud forest.', exampleEs: 'La neblina cubre el bosque nuboso.' },
      { id: 'g11t12-h1', category: 'Habitats & Landmarks', en: 'tropical dry forest', es: 'bosque seco tropical', example: 'Guanacaste hosts rare tropical dry forest.', exampleEs: 'Guanacaste posee bosque seco tropical.' },
      { id: 'g11t12-h2', category: 'Habitats & Landmarks', en: 'lookout point', es: 'mirador', example: 'Climb to the lookout point for lake views.', exampleEs: 'Suba al mirador para ver el lago.' },
      { id: 'g11t12-h3', category: 'Habitats & Landmarks', en: 'trail difficulty', es: 'dificultad del sendero', example: 'Always check trail difficulty before starting.', exampleEs: 'Revise la dificultad antes de caminar.' },
      { id: 'g11t12-h4', category: 'Habitats & Landmarks', en: 'biodiversity', es: 'biodiversidad', example: 'Costa Rica shelters remarkable biodiversity.', exampleEs: 'Costa Rica alberga gran biodiversidad.' },
      { id: 'g11t12-h5', category: 'Habitats & Landmarks', en: 'habitat', es: 'hábitat', example: 'Rivers provide vital habitat for otters and birds.', exampleEs: 'Los ríos son hábitat clave.' },

      { id: 'g11t12-r0', category: 'Rules & Access', en: 'park ranger', es: 'guardaparques', example: 'Ask the park ranger about recent weather alerts.', exampleEs: 'Consulte alertas con el guardaparques.' },
      { id: 'g11t12-r1', category: 'Rules & Access', en: 'marked trail', es: 'sendero marcado', example: 'Stay strictly on the marked trail at all times.', exampleEs: 'Permanezca en el sendero marcado.' },
      { id: 'g11t12-r2', category: 'Rules & Access', en: 'no single-use plastic', es: 'cero plástico desechable', example: 'Parks enforce a no single-use plastic rule.', exampleEs: 'Se prohíbe plástico de un solo uso.' },
      { id: 'g11t12-r3', category: 'Rules & Access', en: 'closing hour', es: 'hora de cierre', example: 'Last entry is one hour before closing hour.', exampleEs: 'Última entrada una hora antes del cierre.' },
      { id: 'g11t12-r4', category: 'Rules & Access', en: 'entrance fee', es: 'cuota de entrada', example: 'Your entrance fee funds trail maintenance.', exampleEs: 'Su entrada financia los senderos.' },
      { id: 'g11t12-r5', category: 'Rules & Access', en: 'do not feed wildlife', es: 'no alimentar fauna', example: 'Signs clearly remind guests: do not feed wildlife.', exampleEs: 'Los rótulos prohíben alimentar fauna.' },
    ],
    dialogues: [
      {
        id: 't12-d1',
        title: 'Picking a Conservation Area Near Arenal',
        setting: 'Tourism Information Desk',
        lines: [
          { speaker: 'Visitor', role: 'guest', text: 'We want easy trails with dramatic views and great birdlife.', es: 'Buscamos senderos fáciles con vistas y aves.' },
          { speaker: 'Guide', role: 'staff', text: 'I suggest the Arenal Volcano lookout trail for easy lava views, or Palo Verde wetland if you prefer boats and waterbirds.', es: 'Sugiero el mirador de Arenal o el humedal Palo Verde si prefieren bote y aves.' },
        ],
      },
      {
        id: 't12-d2',
        title: 'Explaining Mandatory Park Rules',
        setting: 'Ranger Entrance Gate',
        lines: [
          { speaker: 'Ranger', role: 'staff', text: 'Welcome! Just a quick reminder: no single-use plastic bottles, stay on the marked trail, and do not feed wildlife.', es: '¡Bienvenidos! Sin botellas desechables, sigan el sendero y no alimenten fauna.' },
          { speaker: 'Visitor', role: 'guest', text: 'Understood! We brought reusable metal flasks and hiking shoes.', es: '¡Entendido! Trajimos termos metálicos y zapatos de montaña.' },
        ],
      },
    ],
    reading: {
      title: 'How SINAC Protects Four Different Habitats',
      passage:
        'Even though Costa Rica is small, SINAC protects over a quarter of its territory through smart categories. National parks welcome visitors to iconic volcanoes and waterfalls, wildlife refuges safeguard nesting turtles and migratory birds, biological reserves restrict crowds to protect scientific research, and wetlands act like giant sponges supporting aquatic wildlife. Knowing each category helps rural tourism guides recommend the right destination while teaching travelers why rules protect these treasures.',
      questions: [
        { id: 't12r-1', prompt: 'Which protected category restricts crowds mainly for scientific research?', options: ['Biological reserve', 'Waterpark', 'Shopping district'], answerIndex: 0 },
        { id: 't12r-2', prompt: 'Which habitat acts like a sponge for aquatic wildlife and migratory birds?', options: ['Wetland', 'Parking lot', 'Desert highway'], answerIndex: 0 },
        { id: 't12r-3', prompt: 'Which organization oversees Costa Rica’s conservation areas?', options: ['SINAC', 'UNESCO Movies', 'Local Banks'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t12q-1', category: 'Agencies', prompt: 'Which national agency manages parks and refuges in Costa Rica?', options: ['SINAC', 'FIFA', 'NASA'], answerIndex: 0, explanation: 'Sistema Nacional de Áreas de Conservación.' },
      { id: 'g11t12q-2', category: 'Categories', prompt: 'Which site protects nesting sea turtles along the coast?', options: ['Wildlife refuge', 'City mall', 'Airport'], answerIndex: 0, explanation: 'Refuges shield critical species habitats.' },
      { id: 'g11t12q-3', category: 'Rules', prompt: 'Visitors ___ bring single-use plastic bottles into national parks.', options: ['must not', 'should always', 'love to'], answerIndex: 0, explanation: 'Plastic bans are strictly enforced.' },
      { id: 'g11t12q-4', category: 'Habitats', prompt: 'Cool, misty high-elevation jungle is called:', options: ['Cloud forest', 'Dry savanna', 'Tundra'], answerIndex: 0, explanation: 'Cloud forests shelter quetzals and orchids.' },
      { id: 'g11t12q-5', category: 'Corridors', prompt: 'What connects two separate forests so animals can migrate safely?', options: ['Protected corridor', 'Billboard', 'Fence'], answerIndex: 0, explanation: 'Biological corridors maintain wildlife movement.' },
      { id: 'g11t12q-6', category: 'Advice', prompt: 'Which modal best offers a helpful gear tip?', options: ['“You should bring closed hiking shoes.”', '“You illegal shoes.”', '“You must not blink.”'], answerIndex: 0, explanation: '“should” gives polite recommendations.' },
      { id: 'g11t12q-7', category: 'Access', prompt: 'Who checks weather alerts and trail closures at the gate?', options: ['Park ranger', 'Chef', 'Reception bell'], answerIndex: 0, explanation: 'Rangers monitor real-time safety conditions.' },
      { id: 'g11t12q-8', category: 'Funding', prompt: 'Entrance fees collected at parks help fund:', options: ['Trail maintenance and wildlife protection', 'Private fireworks', 'Plastic imports'], answerIndex: 0, explanation: 'Fees sustain conservation work.' },
    ],
    simulations: [
      {
        id: 'g11t12s-1',
        context: 'Plastic Bottle Check',
        guestLine: '“Can I carry three disposable water bottles into Tenorio Park?”',
        options: [
          { label: 'Single-use plastic is prohibited inside, so we can lend you reusable flasks and refill them at our lobby station!', feedback: 'Enforces the rule kindly with an instant eco-solution.', isCorrect: true },
          { label: 'Hide them in your pocket.', feedback: 'Breaks conservation laws.', isCorrect: false },
          { label: 'Throw them into the river.', feedback: 'Severe pollution violation.', isCorrect: false },
        ],
      },
      {
        id: 'g11t12s-2',
        context: 'Steep Trail Inquiry',
        guestLine: '“My grandparents want nature views without steep muddy stairs.”',
        options: [
          { label: 'I recommend the flat Arenal lookout loop or a gentle Palo Verde wetland boat safari.', feedback: 'Matches visitor mobility safely and warmly.', isCorrect: true },
          { label: 'Send them straight up a steep cliff.', feedback: 'Unsafe.', isCorrect: false },
          { label: 'Tell them to stay inside the bus.', feedback: 'Misses a wonderful experience.', isCorrect: false },
        ],
      },
      {
        id: 'g11t12s-3',
        context: 'Off-Trail Request',
        guestLine: '“Can I step off the path into the bushes for a closer sloth photo?”',
        options: [
          { label: 'Please stay on the marked trail — stepping off crushes fragile plants and stresses wildlife.', feedback: 'Clear, firm, educational stewardship.', isCorrect: true },
          { label: 'Yes, climb the tree!', feedback: 'Unsafe and illegal.', isCorrect: false },
          { label: 'Shake the branch.', feedback: 'Harms wildlife.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a Short Protected-Area Profile Card',
      instructions: 'Write 40–65 words presenting one Costa Rican conservation area (type, main habitat/highlight, 1 rule using “must”, and 1 packing tip using “should”).',
      minWords: 40,
      maxWords: 65,
      starters: ['Located near Lake Arenal,', 'This protected area is known for', 'Visitors must always', 'You should bring'],
      placeholder: 'Tenorio Volcano National Park is a protected rainforest known for bright turquoise Rio Celeste…',
      checklist: ['Names area & category', 'Describes habitat or landmark', 'Uses “must/must not” rule', 'Uses “should” tip'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 2 · 2.2 COSTA RICAN BEACHES (5 H · APR W1–MAY W1)
  // ═══════════════════════════════════════════════════════════════════════════
  t13: {
    id: 't13',
    grade: 11,
    unitId: 'g11-u2',
    unitNumber: 2,
    prefix: 'g11t13',
    number: '2.2',
    hours: 5,
    pacing: 'APR W1–MAY W1',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Costa Rican Beaches',
    title: 'Costa Rican Beaches & Coastal Safety',
    titleEs: 'Playas de Costa Rica y Seguridad Costera',
    subtitle:
      'Compare Pacific (Guanacaste) and Caribbean beaches, guide families vs. surfers vs. snorkelers, read rip-current and tide flags, and promote Blue Flag care.',
    image: EXTENDED_IMAGES.grade11Beach,
    imageAlt: 'Calm turquoise Guanacaste bay surrounded by tropical dry forest',
    achievements: [
      'Students summarize information to provide alternatives to clients.',
      'Students talk about similarities and differences of places.',
      'Students choose a variety of possible alternatives to suit a demand / a complaint / an inquiry.',
      'Students interpret and clarify expectations prepared by others.',
      'Students keep a pleasant attitude when dealing with peers/customers.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Comparing Pacific & Caribbean Beaches',
        focus: 'Hours 1–2: Calm bays vs. surf breaks, golden/white/volcanic sand, dry vs. rainy coastal seasons, and Blue Flag awards.',
        activity: 'Study Beach & Safety vocab, play Memory Match, and match profiles in the Beach & Rip-Current Advisor Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Tides, Rip Currents & Reef-Safe Care',
        focus: 'Hours 3–4: Low vs. high tide, escaping rip currents safely, warning flags, reef-safe sunscreen, and shade hours.',
        activity: 'Practice both beach-advisory dialogues, read the Safe Swimmer passage, and train with Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Guest Expectations & Assessment',
        focus: 'Hour 5: Comparing two beaches accurately and keeping a warm attitude during weather or wave complaints.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Beach Recommendation Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Comparatives for Beaches & Conditionals for Safety',
    grammarRule:
      'Compare coastlines using “calmer than / warmer than / whereas / unlike”, and explain ocean safety using “If you are caught in…, swim parallel to shore.”',
    grammarExamples: [
      'Playa Hermosa has calmer waves than Tamarindo, making it safer for small children.',
      'Unlike the dry Guanacaste coast, the Caribbean stays lush and green year-round.',
      'If a rip current pulls you out, stay calm and swim parallel to the beach.',
    ],
    vocabCategories: ['Coastal Features', 'Water Safety', 'Activities & Eco'],
    vocab: [
      { id: 'g11t13-c0', category: 'Coastal Features', en: 'sheltered bay', es: 'bahía protegida', example: 'Families love swimming inside a sheltered bay.', exampleEs: 'Las familias prefieren bahías protegidas.' },
      { id: 'g11t13-c1', category: 'Coastal Features', en: 'volcanic sand', es: 'arena volcánica', example: 'Some Pacific beaches feature dark volcanic sand.', exampleEs: 'Algunas playas tienen arena volcánica oscura.' },
      { id: 'g11t13-c2', category: 'Coastal Features', en: 'surf break', es: 'rompiente de olas', example: 'Tamarindo offers a reliable surf break for beginners.', exampleEs: 'Tamarindo tiene olas para principiantes.' },
      { id: 'g11t13-c3', category: 'Coastal Features', en: 'tide pool', es: 'poza de marea', example: 'Kids spot tiny crabs in each tide pool at low tide.', exampleEs: 'Ven cangrejos en las pozas en marea baja.' },
      { id: 'g11t13-c4', category: 'Coastal Features', en: 'low tide / high tide', es: 'marea baja / alta', example: 'Check low tide tables before exploring rocks.', exampleEs: 'Revise la marea baja antes de explorar.' },
      { id: 'g11t13-c5', category: 'Coastal Features', en: 'palm shade', es: 'sombra natural', example: 'Rest under palm shade between noon and two p.m.', exampleEs: 'Descanse bajo la sombra al mediodía.' },

      { id: 'g11t13-s0', category: 'Water Safety', en: 'rip current', es: 'corriente de resaca', example: 'Swim parallel to shore to escape a rip current.', exampleEs: 'Nade paralelo a la orilla en una resaca.' },
      { id: 'g11t13-s1', category: 'Water Safety', en: 'warning flag', es: 'bandera de advertencia', example: 'Red warning flags signal hazardous surf.', exampleEs: 'La bandera roja advierte oleaje peligroso.' },
      { id: 'g11t13-s2', category: 'Water Safety', en: 'lifeguard', es: 'salvavidas', example: 'Ask the lifeguard where safe zones are marked.', exampleEs: 'Consulte las zonas seguras al salvavidas.' },
      { id: 'g11t13-s3', category: 'Water Safety', en: 'parallel to shore', es: 'paralelo a la playa', example: 'Swim parallel to shore, never fight straight back.', exampleEs: 'Nade paralelo, nunca contra la corriente.' },
      { id: 'g11t13-s4', category: 'Water Safety', en: 'hydration', es: 'hidratación', example: 'Keep up hydration with reusable water bottles.', exampleEs: 'Mantenga hidratación con agua propia.' },
      { id: 'g11t13-s5', category: 'Water Safety', en: 'strong undertow', es: 'fuerte resaca', example: 'Stay knee-deep when strong undertow is posted.', exampleEs: 'No entre hondo con fuerte resaca.' },

      { id: 'g11t13-a0', category: 'Activities & Eco', en: 'Blue Flag beach', es: 'playa Bandera Azul', example: 'A Blue Flag beach meets strict cleanliness standards.', exampleEs: 'Cumple altos estándares de limpieza.' },
      { id: 'g11t13-a1', category: 'Activities & Eco', en: 'snorkeling', es: 'esnórquel', example: 'Clear morning bays are perfect for snorkeling.', exampleEs: 'Bahías claras son ideales para esnórquel.' },
      { id: 'g11t13-a2', category: 'Activities & Eco', en: 'reef-safe sunscreen', es: 'bloqueador amigable con arrecifes', example: 'Choose reef-safe sunscreen to protect coral.', exampleEs: 'Use bloqueador seguro para corales.' },
      { id: 'g11t13-a3', category: 'Activities & Eco', en: 'coral reef', es: 'arrecife de coral', example: 'Cahuita protects vibrant living coral reefs.', exampleEs: 'Cahuita protege arrecifes de coral.' },
      { id: 'g11t13-a4', category: 'Activities & Eco', en: 'sea turtle nesting', es: 'desove de tortugas', example: 'Avoid bright flashlights during sea turtle nesting.', exampleEs: 'Evite linternas fuertes en desove.' },
      { id: 'g11t13-a5', category: 'Activities & Eco', en: 'beach cleanup', es: 'limpieza de playa', example: 'Guests can join Saturday’s community beach cleanup.', exampleEs: 'Únase a la limpieza comunitaria de playa.' },
    ],
    dialogues: [
      {
        id: 't13-d1',
        title: 'Comparing Two Beaches for Families vs. Surfers',
        setting: 'Coastal Concierge Desk',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Should we take our six-year-old to Tamarindo or Playa Hermosa?', es: '¿Llevamos a nuestro niño de 6 años a Tamarindo o Playa Hermosa?' },
          { speaker: 'Agent', role: 'staff', text: 'Playa Hermosa is much calmer than Tamarindo for swimming, whereas Tamarindo is ideal if you want surf lessons.', es: 'Playa Hermosa es más tranquila para nadar, mientras Tamarindo es ideal para clases de surf.' },
        ],
      },
      {
        id: 't13-d2',
        title: 'Rip Current Safety Reminder',
        setting: 'Morning Beach Briefing',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'What does that red warning flag on the sand mean?', es: '¿Qué significa la bandera roja en la arena?' },
          { speaker: 'Guide', role: 'staff', text: 'It warns of strong rip currents today. If a current ever pulls you out, stay calm, float, and swim parallel to shore.', es: 'Advierte corrientes de resaca fuertes. Si lo hala, flote con calma y nade paralelo a la playa.' },
        ],
      },
    ],
    reading: {
      title: 'Two Coasts, One Commitment to Clean Safe Beaches',
      passage:
        'Costa Rica offers travelers two very different coastlines just a few hours apart. On the Pacific side in Guanacaste, sheltered bays like Playa Hermosa give families calm water while surf towns draw wave riders. On the Caribbean side, Cahuita protects colorful coral reefs beside lush green jungle. Both coasts share two vital rules: respect rip-current flags (never swim directly against a current—swim parallel to shore) and protect Blue Flag waters with reef-safe sunscreen.',
      questions: [
        { id: 't13r-1', prompt: 'How do you escape a rip current safely?', options: ['Stay calm and swim parallel to shore', 'Swim straight against it', 'Dive deeply under rocks'], answerIndex: 0 },
        { id: 't13r-2', prompt: 'Which Caribbean park protects colorful coral reefs?', options: ['Cahuita', 'Tilarán Dam', 'San José Mall'], answerIndex: 0 },
        { id: 't13r-3', prompt: 'What product helps protect living coral while swimming?', options: ['Reef-safe sunscreen', 'Engine oil', 'Foam cups'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t13q-1', category: 'Safety', prompt: 'Caught in a rip current? Swim:', options: ['Parallel to shore', 'Straight against it', 'Out to open sea'], answerIndex: 0, explanation: 'Narrow rip currents break outward; parallel exits them.' },
      { id: 'g11t13q-2', category: 'Flags', prompt: 'A red warning flag on a beach indicates:', options: ['Hazardous surf / stay cautious', 'Free ice cream', 'Perfect for toddlers'], answerIndex: 0, explanation: 'Red signals dangerous ocean conditions.' },
      { id: 'g11t13q-3', category: 'Eco', prompt: 'Which award honors clean, well-managed beaches in Costa Rica?', options: ['Blue Flag (Bandera Azul)', 'Red Card', 'No Star'], answerIndex: 0, explanation: 'Bandera Azul Ecológica checks water and waste.' },
      { id: 'g11t13q-4', category: 'Tides', prompt: 'Best time to safely observe tide pools with kids:', options: ['Low tide', 'Stormy high tide', 'Midnight'], answerIndex: 0, explanation: 'Low tide exposes calm shallow pools.' },
      { id: 'g11t13q-5', category: 'Contrast', prompt: 'Playa Hermosa is ___ for small children ___ heavy surf breaks.', options: ['calmer / than', 'calmest / that', 'more calmest / of'], answerIndex: 0, explanation: 'Use “calmer than” to compare two beaches.' },
      { id: 'g11t13q-6', category: 'Reefs', prompt: 'Which sunscreen protects coral reefs best?', options: ['Reef-safe mineral sunscreen', 'Spray paint', 'None in midday sun'], answerIndex: 0, explanation: 'Oxybenzone-free lotion protects corals.' },
      { id: 'g11t13q-7', category: 'Wildlife', prompt: 'During sea turtle nesting at night, visitors should avoid:', options: ['Bright white flashlights', 'Whispering quietly', 'Red-filtered guides'], answerIndex: 0, explanation: 'Bright light disorients nesting mothers and hatchlings.' },
      { id: 'g11t13q-8', category: 'Regions', prompt: 'Which region sits along Costa Rica’s coral-rich Caribbean coast?', options: ['Cahuita / Limón', 'Tilarán', 'Liberia'], answerIndex: 0, explanation: 'Cahuita National Park borders the Caribbean Sea.' },
    ],
    simulations: [
      {
        id: 'g11t13s-1',
        context: 'Expectation Mismatch',
        guestLine: '“We expected calm glass water at this surf beach — the waves are too big for our kids!”',
        options: [
          { label: 'I understand! Let me map a short drive to a sheltered Blue Flag bay with calm waves and shade for the afternoon.', feedback: 'Warm attitude + tailored alternative!', isCorrect: true },
          { label: 'Just throw them in anyway.', feedback: 'Dangerous negligence.', isCorrect: false },
          { label: 'Not my fault.', feedback: 'Dismissive.', isCorrect: false },
        ],
      },
      {
        id: 'g11t13s-2',
        context: 'Turtle Nesting Walk',
        guestLine: '“Can I use my bright phone flash to take close-up photos of a sea turtle laying eggs?”',
        options: [
          { label: 'Please keep your flash off — bright light confuses nesting turtles. Our guide uses safe soft red light.', feedback: 'Accurate, respectful conservation guidance!', isCorrect: true },
          { label: 'Yes, shine it right in her eyes.', feedback: 'Harms endangered wildlife.', isCorrect: false },
          { label: 'Sit on her shell.', feedback: 'Illegal and cruel.', isCorrect: false },
        ],
      },
      {
        id: 'g11t13s-3',
        context: 'Snorkel Packing',
        guestLine: '“What should we pack for morning snorkeling in Cahuita?”',
        options: [
          { label: 'Reef-safe sunscreen, reusable water bottle, rash guard, and remember never to touch the coral.', feedback: 'Practical, complete, eco-responsible!', isCorrect: true },
          { label: 'Nothing, just stand on the reef.', feedback: 'Kills living coral.', isCorrect: false },
          { label: 'Plastic bags for fish.', feedback: 'Pollutes the ocean.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Compare Two Costa Rican Beaches',
      instructions: 'Write 40–65 words comparing two beaches (e.g., Playa Hermosa vs. Tamarindo or Cahuita), recommending one for a specific traveler type, and adding 1 ocean-safety rule.',
      minWords: 40,
      maxWords: 65,
      starters: ['For travelers who prefer calm water,', 'Unlike a busy surf break,', 'If you notice a red warning flag,', 'Remember to bring reef-safe sunscreen'],
      placeholder: 'For families with young children, Playa Hermosa is calmer than Tamarindo…',
      checklist: ['Compares 2 beaches clearly', 'Recommends best fit for traveler', 'Includes 1 rip-current/tide/flag tip', 'Mentions eco/Blue Flag care'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 11TH · UNIT 2 · 2.3 TOURS & GROUP OPERATOR (5 H · MAY W3–JUN W3)
  // ═══════════════════════════════════════════════════════════════════════════
  t14: {
    id: 't14',
    grade: 11,
    unitId: 'g11-u2',
    unitNumber: 2,
    prefix: 'g11t14',
    number: '2.3',
    hours: 5,
    pacing: 'MAY W3–JUN W3',
    scheduleNote: 'Week 1 (2h) · Week 2 (2h) · Week 3 (1h)',
    shortTitle: 'Tours & Group Operator',
    title: 'Tours & Group Operator Procedures',
    titleEs: 'Tours y Operadores de Grupos',
    subtitle:
      'Run safe, punctual group departures: accurate headcounts, signed waivers, meeting points, safety briefings, lunch stops, and calm problem-solving.',
    image: EXTENDED_IMAGES.g12Kayak,
    imageAlt: 'Small eco-tour group preparing to depart on a guided Lake Arenal excursion',
    achievements: [
      'Students follow instructions to complete a task, a procedure, cause and effects.',
      'Students describe procedures to guarantee safety on a tour.',
      'Students understand the situation and workplace background to solve problems.',
      'Students give reasons for the choices made.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Week 1 · 2 Hours',
        title: 'Pre-Departure Logistics & Waivers',
        focus: 'Hours 1–2: Manifest check, headcounts, signed waivers, certified guide gear, first-aid pack, and departure punctuality.',
        activity: 'Study Group Tour vocab, play Memory Match, and complete a live dispatch inside the Group Departure Checklist Lab.',
      },
      {
        hoursLabel: 'Week 2 · 2 Hours',
        title: 'Briefings, Cause/Effect & Route Safety',
        focus: 'Hours 3–4: Explaining meeting points twice, weather backup decisions, keeping groups together, and giving clear reasons for safety rules.',
        activity: 'Practice both operator dialogues, read the Zero Left Behind passage, and run Listening Dictation.',
      },
      {
        hoursLabel: 'Week 3 · 1 Hour',
        title: 'Solving Tour Problems & Evaluation',
        focus: 'Hour 5: Handling a late passenger, sudden storm, or broken strap calmly and accurately.',
        activity: 'Complete the 8-question Quiz, 3 Simulations, Safety Briefing Writing task, and download your 5h Report.',
      },
    ],
    grammarTitle: 'Giving Safety Reasons & Cause/Effect',
    grammarRule:
      'Explain procedures with clear reasons (“We take a headcount because nobody must be left behind.” / “Since lightning started, we are moving under shelter.”).',
    grammarExamples: [
      'Every guest must sign the waiver before boarding because insurance requires it.',
      'Please return to the meeting point at noon so we arrive at lunch on schedule.',
      'Since heavy rain is moving in, we will switch to the covered coffee tour.',
    ],
    vocabCategories: ['Pre-Departure', 'On the Tour', 'Safety & Backup'],
    vocab: [
      { id: 'g11t14-p0', category: 'Pre-Departure', en: 'headcount', es: 'conteo de personas', example: 'Run a headcount every time the group boards the van.', exampleEs: 'Cuente las personas al abordar siempre.' },
      { id: 'g11t14-p1', category: 'Pre-Departure', en: 'passenger manifest', es: 'lista de pasajeros', example: 'Tick each name on the passenger manifest.', exampleEs: 'Marque cada nombre en la lista.' },
      { id: 'g11t14-p2', category: 'Pre-Departure', en: 'safety waiver', es: 'exoneración de seguridad', example: 'Collect every signed safety waiver before zip-lining.', exampleEs: 'Recoja cada exoneración firmada.' },
      { id: 'g11t14-p3', category: 'Pre-Departure', en: 'tour operator', es: 'operador turístico', example: 'Always hire a licensed local tour operator.', exampleEs: 'Contrate operadores con licencia.' },
      { id: 'g11t14-p4', category: 'Pre-Departure', en: 'departure briefing', es: 'charla previa de salida', example: 'Give a three-minute departure briefing before moving.', exampleEs: 'Dé charla breve antes de salir.' },
      { id: 'g11t14-p5', category: 'Pre-Departure', en: 'emergency contact', es: 'contacto de emergencia', example: 'Confirm each traveler’s emergency contact number.', exampleEs: 'Confirme contacto de emergencia.' },

      { id: 'g11t14-o0', category: 'On the Tour', en: 'meeting point', es: 'punto de encuentro', example: 'State the exact meeting point and return time twice.', exampleEs: 'Repita dos veces punto y hora de regreso.' },
      { id: 'g11t14-o1', category: 'On the Tour', en: 'lunch stop', es: 'parada de almuerzo', example: 'Our lunch stop features fresh casado near Tilarán.', exampleEs: 'Almorzaremos casado cerca de Tilarán.' },
      { id: 'g11t14-o2', category: 'On the Tour', en: 'pace', es: 'ritmo de caminata', example: 'Keep a comfortable pace for every guest in line.', exampleEs: 'Mantenga un ritmo cómodo para todos.' },
      { id: 'g11t14-o3', category: 'On the Tour', en: 'sweep guide', es: 'guía de cierre', example: 'The sweep guide walks behind the slowest hiker.', exampleEs: 'El guía de cierre va al final del grupo.' },
      { id: 'g11t14-o4', category: 'On the Tour', en: 'restroom break', es: 'parada de baños', example: 'Schedule a ten-minute restroom break at the visitor center.', exampleEs: 'Programe parada de baños de 10 minutos.' },
      { id: 'g11t14-o5', category: 'On the Tour', en: 'on schedule', es: 'a tiempo / en horario', example: 'Clear timing keeps every bus connection on schedule.', exampleEs: 'Buena hora mantiene el itinerario.' },

      { id: 'g11t14-s0', category: 'Safety & Backup', en: 'backup plan', es: 'plan B / respaldo', example: 'Have a rain backup plan ready for outdoor tours.', exampleEs: 'Tenga plan B por lluvia.' },
      { id: 'g11t14-s1', category: 'Safety & Backup', en: 'missing passenger', es: 'pasajero faltante', example: 'Never depart with a missing passenger unconfirmed.', exampleEs: 'Nunca salga si falta un pasajero.' },
      { id: 'g11t14-s2', category: 'Safety & Backup', en: 'two-way radio', es: 'radio de comunicación', example: 'Carry a charged two-way radio in mountain zones.', exampleEs: 'Lleve radio cargado en zonas montañosas.' },
      { id: 'g11t14-s3', category: 'Safety & Backup', en: 'lightning delay', es: 'pausa por tormenta eléctrica', example: 'Pause boat boarding during any lightning delay.', exampleEs: 'Detenga botes si hay rayos.' },
      { id: 'g11t14-s4', category: 'Safety & Backup', en: 'first-aid pack', es: 'botiquín portátil', example: 'Inspect the first-aid pack every morning.', exampleEs: 'Revise el botiquín cada mañana.' },
      { id: 'g11t14-s5', category: 'Safety & Backup', en: 'certified guide', es: 'guía certificado', example: 'ICT trains every certified guide in safety protocols.', exampleEs: 'El ICT capacita a guías certificados.' },
    ],
    dialogues: [
      {
        id: 't14-d1',
        title: 'Pre-Tour Safety Briefing',
        setting: 'Shuttle Door · 7:50 a.m.',
        lines: [
          { speaker: 'Operator', role: 'staff', text: 'Good morning everyone! Manifest check complete — twelve guests total, and all twelve waivers are signed.', es: '¡Buenos días! Lista completa: doce huéspedes y todas las exoneraciones firmadas.' },
          { speaker: 'Operator', role: 'staff', text: 'Our meeting point after the hike is the ranger station at 12:00 noon — I repeat, 12:00 noon — so we stay on schedule for lunch.', es: 'El encuentro es en la estación a las 12:00 mediodía, repito 12:00, para almorzar a tiempo.' },
        ],
      },
      {
        id: 't14-d2',
        title: 'Switching to a Rain Backup Plan',
        setting: 'Lake Arenal Pier · Sudden Storm',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Wait, why are we not boarding the kayaks right now?', es: '¿Por qué no abordamos los kayaks ahora?' },
          { speaker: 'Guide', role: 'staff', text: 'Because lightning is nearby, safety comes first. We are moving to our indoor coffee-roasting backup tour for one hour until the sky clears!', es: 'Por tormenta eléctrica cercana, la seguridad es primero. Vamos al tour de café bajo techo mientras despeja.' },
        ],
      },
    ],
    reading: {
      title: 'The Golden Rule of Group Operations: Zero Guests Left Behind',
      passage:
        'Professional tour operators rely on simple, repeatable habits to protect every guest. Before departing, the team checks the passenger manifest, verifies signed waivers, inspects the portable first-aid pack and two-way radio, and states the meeting point twice. During hikes, a lead guide sets a comfortable pace while a sweep guide walks behind the last visitor. Whenever weather threatens, transparent reasons (“Because lightning is close…”) and a creative backup plan keep morale high and everyone safe.',
      questions: [
        { id: 't14r-1', prompt: 'Who walks behind the last hiker to ensure nobody gets left behind?', options: ['Sweep guide', 'Hotel chef', 'Ticket machine'], answerIndex: 0 },
        { id: 't14r-2', prompt: 'Why repeat the meeting point and return time twice?', options: ['To keep everyone punctual and avoid lost guests', 'To waste five minutes', 'To hide the bus'], answerIndex: 0 },
        { id: 't14r-3', prompt: 'What should happen if lightning approaches a kayak tour?', options: ['Pause immediately and move to a safe backup plan', 'Paddle faster across the center', 'Ignore thunder'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g11t14q-1', category: 'Counting', prompt: 'Verifying all 12 riders are back on the shuttle is a:', options: ['Headcount', 'Menu check', 'Invoice'], answerIndex: 0, explanation: 'Always count before turning on the engine.' },
      { id: 'g11t14q-2', category: 'Paperwork', prompt: 'Which form acknowledges adventure-tour safety rules before zip-lining?', options: ['Safety waiver', 'Postcard', 'Napkin'], answerIndex: 0, explanation: 'Signed waivers confirm safety awareness.' },
      { id: 'g11t14q-3', category: 'Roles', prompt: 'Which guide walks at the back of the line on forest trails?', options: ['Sweep guide', 'Chef', 'Valet'], answerIndex: 0, explanation: 'The sweep guide protects slower hikers.' },
      { id: 'g11t14q-4', category: 'Missing Guest', prompt: 'Before departing if a family is missing at the gate, you:', options: ['Wait, notify rangers, and call their contact', 'Drive away fast', 'Turn off your phone'], answerIndex: 0, explanation: 'Never abandon a guest.' },
      { id: 'g11t14q-5', category: 'Weather', prompt: 'Best backup plan when lightning hits during a boat tour:', options: ['Move to covered shelter & offer indoor activity', 'Swim out', 'Stand under tall lone trees'], answerIndex: 0, explanation: 'Covered shelter keeps guests safe.' },
      { id: 'g11t14q-6', category: 'Comms', prompt: 'Tool that works in mountains where cell signal fails:', options: ['Two-way radio', 'Paper straw', 'Key card'], answerIndex: 0, explanation: 'Radios keep guides linked to base.' },
      { id: 'g11t14q-7', category: 'Timing', prompt: 'Why repeat the meeting point twice during briefings?', options: ['So every traveler clearly remembers time & place', 'For no reason', 'To cancel lunch'], answerIndex: 0, explanation: 'Repetition cuts late arrivals sharply.' },
      { id: 'g11t14q-8', category: 'Grammar', prompt: '“We pause kayaking ___ lightning is dangerous on open water.”', options: ['because', 'unless', 'never'], answerIndex: 0, explanation: 'Use “because” to explain safety reasons clearly.' },
    ],
    simulations: [
      {
        id: 'g11t14s-1',
        context: 'Missing Family at Headcount',
        guestLine: '“We counted 10 on the bus, and the manifest lists 12!”',
        options: [
          { label: 'Stop the shuttle immediately, notify the ranger station, and call the missing family’s emergency contact.', feedback: 'Textbook safety leadership!', isCorrect: true },
          { label: 'Close the doors and leave anyway.', feedback: 'Unacceptable abandonment risk.', isCorrect: false },
          { label: 'Guess they walked home.', feedback: 'Dangerous negligence.', isCorrect: false },
        ],
      },
      {
        id: 'g11t14s-2',
        context: 'Unsigned Waiver',
        guestLine: '“I forgot to sign the zip-line waiver — can I jump on anyway?”',
        options: [
          { label: 'Let’s take one quick minute to read and sign it before gearing up so your insurance coverage is active.', feedback: 'Polite, compliant, and safety-minded.', isCorrect: true },
          { label: 'No rules matter today.', feedback: 'Violates operator liability standards.', isCorrect: false },
          { label: 'Sign it yourself for them.', feedback: 'Fraudulent and illegal.', isCorrect: false },
        ],
      },
      {
        id: 'g11t14s-3',
        context: 'Slower Hiker',
        guestLine: '“I’m worried I am holding up the fast hikers on the trail.”',
        options: [
          { label: 'Not at all! Our sweep guide will walk right with you at a relaxed pace — we all meet at the lookout.', feedback: 'Supportive, respectful, and inclusive!', isCorrect: true },
          { label: 'Run faster or wait alone in the woods.', feedback: 'Unsafe and rude.', isCorrect: false },
          { label: 'Turn back by yourself.', feedback: 'Never split guests unguided.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a 4-Point Pre-Departure Briefing',
      instructions: 'Write 40–65 words welcoming a group of 12 travelers, stating the exact meeting point & return time, 1 safety rule with “because”, and 1 rain backup note.',
      minWords: 40,
      maxWords: 65,
      starters: ['Good morning everyone, our headcount is', 'Please stay with the guide because', 'Our meeting point is', 'In case of heavy rain,'],
      placeholder: 'Good morning everyone! Welcome aboard — our manifest confirms twelve guests…',
      checklist: ['Mentions headcount / waivers', 'States exact meeting point & time', 'Gives 1 safety reason (“because”)', 'Mentions rain backup or contact'],
    },
  },
};
