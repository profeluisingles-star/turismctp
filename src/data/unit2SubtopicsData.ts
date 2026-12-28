import { EXTENDED_IMAGES } from './curriculum';

export type ExtendedSubtopicId =
  | 't4'
  | 't5'
  | 't6'
  | 't7'
  | 't8'
  | 't9'
  | 't10'
  | 't11'
  | 't12'
  | 't13'
  | 't14'
  | 't15'
  | 't16'
  | 't17'
  | 't18'
  | 't19'
  | 't20'
  | 't21'
  | 't22'
  | 't23'
  | 't24'
  | 't25'
  | 't26';

export interface SubtopicLessonBlock {
  hoursLabel: string;
  title: string;
  focus: string;
  activity: string;
}

export interface SubtopicVocab {
  id: string;
  category: string;
  en: string;
  es: string;
  example: string;
  exampleEs: string;
}

export interface SubtopicDialogue {
  id: string;
  title: string;
  setting: string;
  lines: Array<{ speaker: string; role: 'staff' | 'guest'; text: string; es: string }>;
}

export interface SubtopicQuiz {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface SubtopicSim {
  id: string;
  context: string;
  guestLine: string;
  options: Array<{ label: string; feedback: string; isCorrect: boolean }>;
}

export interface ExtendedSubtopicData {
  id: ExtendedSubtopicId;
  grade?: 10 | 11 | 12;
  unitId:
    | 'g10-u2'
    | 'g10-u3'
    | 'g11-u1'
    | 'g11-u2'
    | 'g11-u3'
    | 'g11-u4'
    | 'g12-u1'
    | 'g12-u2'
    | 'g12-u3';
  unitNumber: 1 | 2 | 3 | 4;
  prefix: string;
  number: string;
  hours: 5 | 10;
  pacing: string;
  scheduleNote?: string;
  shortTitle: string;
  title: string;
  titleEs: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  achievements: string[];
  lessonPlan: SubtopicLessonBlock[];
  grammarTitle: string;
  grammarRule: string;
  grammarExamples: string[];
  vocabCategories: string[];
  vocab: SubtopicVocab[];
  dialogues: SubtopicDialogue[];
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
  quiz: SubtopicQuiz[];
  simulations: SubtopicSim[];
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

export const UNIT2_SUBTOPICS: Record<'t4' | 't5' | 't6', ExtendedSubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 2.1 PROCEDURES (10 HOURS · APR W1–W4)
  // ═══════════════════════════════════════════════════════════════════════════
  t4: {
    id: 't4',
    unitId: 'g10-u2',
    unitNumber: 2,
    prefix: 'u2t4',
    number: '2.1',
    hours: 10,
    pacing: 'APR W1–W4',
    shortTitle: 'Procedures',
    title: 'Restaurant Procedures & Table Service',
    titleEs: 'Procedimientos de Restaurante y Servicio de Mesa',
    subtitle:
      'Step-by-step front-of-house service: setting tables, handling cutlery & trays safely, greeting and seating, taking accurate orders, confirming specifications, and closing the check.',
    image: EXTENDED_IMAGES.restaurantDining,
    imageAlt: 'Warm restaurant dining room prepared for table service at an eco-lodge',
    achievements: [
      'Follow instructions to complete a procedure.',
      'Describe procedures to complete a task.',
      'Interpret and clarify specifications prepared by others.',
      'Confirm actions taken.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Pre-Opening Setup & Utensils',
        focus: 'Hours 1–4: Table settings, cutlery placement, napkins, serving trays, tongs, and sanitation procedures.',
        activity: 'Study Setup & Equipment terms, complete the Table Setting Matcher inside the Practice Lab, and run Memory Match.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Service Sequence & Order Taking',
        focus: 'Hours 5–8: Seating guests, taking orders with allergy notes, reading back orders, kitchen pass workflow, and refills.',
        activity: 'Sequence the 7-step service flow in the Lab, practice both service dialogues (role-hiding), read the passage, and run Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Clearing, Billing & Assessment',
        focus: 'Hours 9–10: Clearing safely after guests finish, splitting checks politely, and confirming every action taken.',
        activity: 'Complete the 10-question Quiz, 3 service Simulations, SOP Writing Task with rubric, and download your 10h Evidence Report.',
      },
    ],
    grammarTitle: 'Sequencing Words & Imperatives for Procedures',
    grammarRule:
      'Use imperatives (“Place the fork on the left.”) for instructions and sequencers (“First, Next, Then, After that, Finally”) to describe restaurant procedures clearly.',
    grammarExamples: [
      'First, inspect every table setting and wipe the menu covers.',
      'Then, repeat the order back to confirm any allergy notes.',
      'Finally, wait until everyone finishes before clearing the plates.',
    ],
    vocabCategories: ['Table Setup', 'Service Actions', 'Safety & Pass'],
    vocab: [
      { id: 'u2t4-s0', category: 'Table Setup', en: 'table setting', es: 'montaje de mesa', example: 'Check each table setting before opening at noon.', exampleEs: 'Revise cada montaje antes de abrir al mediodía.' },
      { id: 'u2t4-s1', category: 'Table Setup', en: 'cutlery', es: 'cubiertos', example: 'Place clean cutlery on the napkin beside the plate.', exampleEs: 'Coloque los cubiertos limpios sobre la servilleta.' },
      { id: 'u2t4-s2', category: 'Table Setup', en: 'side plate', es: 'plato auxiliar', example: 'Set the side plate to the left of the fork.', exampleEs: 'Coloque el plato auxiliar a la izquierda del tenedor.' },
      { id: 'u2t4-s3', category: 'Table Setup', en: 'cloth napkin', es: 'servilleta de tela', example: 'Fold one fresh cloth napkin at each seat.', exampleEs: 'Doble una servilleta de tela en cada puesto.' },
      { id: 'u2t4-s4', category: 'Table Setup', en: 'serving tray', es: 'bandeja de servicio', example: 'Balance drinks evenly on the serving tray.', exampleEs: 'Equilibre las bebidas en la bandeja de servicio.' },
      { id: 'u2t4-s5', category: 'Table Setup', en: 'serving tongs', es: 'pinzas de servicio', example: 'Use clean serving tongs for bread and salad.', exampleEs: 'Use pinzas limpias para pan y ensalada.' },
      { id: 'u2t4-s6', category: 'Table Setup', en: 'order pad', es: 'libreta de pedidos', example: 'Write every allergy note clearly on your order pad.', exampleEs: 'Escriba cada nota de alergia en su libreta.' },

      { id: 'u2t4-a0', category: 'Service Actions', en: 'seat guests', es: 'acomodar a los clientes', example: 'Smile and seat guests at a clean table promptly.', exampleEs: 'Sonría y acomode a los clientes prontamente.' },
      { id: 'u2t4-a1', category: 'Service Actions', en: 'take the order', es: 'tomar el pedido', example: 'Give guests five minutes before you take the order.', exampleEs: 'Dé cinco minutos antes de tomar el pedido.' },
      { id: 'u2t4-a2', category: 'Service Actions', en: 'confirm the order', es: 'confirmar el pedido', example: 'Always read back and confirm the order before leaving.', exampleEs: 'Siempre repita y confirme el pedido.' },
      { id: 'u2t4-a3', category: 'Service Actions', en: 'refill', es: 'rellenar bebida', example: 'Offer a water or iced tea refill politely.', exampleEs: 'Ofrezca rellenar agua o té frío con amabilidad.' },
      { id: 'u2t4-a4', category: 'Service Actions', en: 'clear the table', es: 'retirar los platos', example: 'Ask permission before you clear the table.', exampleEs: 'Pida permiso antes de retirar los platos.' },
      { id: 'u2t4-a5', category: 'Service Actions', en: 'present the check', es: 'entregar la cuenta', example: 'Present the check inside a clean folder.', exampleEs: 'Entregue la cuenta en una carpeta limpia.' },
      { id: 'u2t4-a6', category: 'Service Actions', en: 'split the bill', es: 'dividir la cuenta', example: 'We can split the bill by guest or card.', exampleEs: 'Podemos dividir la cuenta por persona o tarjeta.' },

      { id: 'u2t4-k0', category: 'Safety & Pass', en: 'kitchen pass', es: 'pase de cocina', example: 'Pick up hot dishes promptly at the kitchen pass.', exampleEs: 'Recoja platos calientes en el pase de cocina.' },
      { id: 'u2t4-k1', category: 'Safety & Pass', en: 'cross-contamination', es: 'contaminación cruzada', example: 'Clean cutting boards prevent cross-contamination.', exampleEs: 'Tablas limpias evitan contaminación cruzada.' },
      { id: 'u2t4-k2', category: 'Safety & Pass', en: 'sanitize', es: 'desinfectar', example: 'Sanitize every dining table after guests depart.', exampleEs: 'Desinfecte cada mesa al retirarse los clientes.' },
      { id: 'u2t4-k3', category: 'Safety & Pass', en: 'hot plate warning', es: 'aviso de plato caliente', example: 'Always announce a hot plate warning when serving.', exampleEs: 'Siempre avise si el plato está caliente.' },
      { id: 'u2t4-k4', category: 'Safety & Pass', en: 'allergy alert', es: 'alerta de alergia', example: 'Verbally inform the chef of every allergy alert.', exampleEs: 'Avise verbalmente al chef cada alergia.' },
      { id: 'u2t4-k5', category: 'Safety & Pass', en: 'check back', es: 'revisar satisfacción', example: 'Do a quick two-minute check back after serving food.', exampleEs: 'Verifique a los dos minutos que todo esté bien.' },
    ],
    dialogues: [
      {
        id: 't4-d1',
        title: 'Pre-Opening Briefing',
        setting: 'Fogón Tronadora · 11:30 a.m.',
        lines: [
          { speaker: 'Supervisor', role: 'staff', text: 'First, sanitize all terrace tables and verify each table setting has clean cutlery and a folded napkin.', es: 'Primero desinfecten las mesas y verifiquen cubiertos y servilleta.' },
          { speaker: 'Server', role: 'guest', text: 'Done! I also stocked clean serving tongs at the salad bar and placed extra menus at the host stand.', es: '¡Listo! También puse pinzas limpias y menús extra en la entrada.' },
          { speaker: 'Supervisor', role: 'staff', text: 'Great work. Remember to check the order pad for allergy notes and inform the chef directly at the kitchen pass.', es: 'Buen trabajo. Revisen alergias en la libreta e informen al chef en el pase.' },
        ],
      },
      {
        id: 't4-d2',
        title: 'Confirming Specifications & Check Back',
        setting: 'Lunch Service · Table 4',
        lines: [
          { speaker: 'Server', role: 'staff', text: 'To confirm your order: one grilled tilapia with steamed vegetables, no butter, and one passionfruit juice. Is that correct?', es: 'Para confirmar: una tilapia con vegetales al vapor sin mantequilla y un fresco de maracuyá. ¿Correcto?' },
          { speaker: 'Guest', role: 'guest', text: 'Yes, perfect! Thank you for checking.', es: 'Sí, ¡perfecto! Gracias por verificar.' },
          { speaker: 'Server', role: 'staff', text: 'Careful, the plate is warm. I will check back in two minutes and bring a water refill anytime.', es: 'Cuidado, el plato está caliente. Vuelvo en dos minutos para verificar.' },
        ],
      },
    ],
    reading: {
      title: 'Why Clear Service Procedures Prevent Mistakes',
      passage:
        'A calm, well-organized restaurant depends on consistent procedures before the first guest arrives. Before noon, servers sanitize surfaces, inspect cutlery and side plates, and confirm today’s specials with the kitchen. During service, following a clear sequence—seating warmly, listening closely, repeating orders back, alerting the chef to any allergy, and announcing hot plates—keeps guests safe and confident. Finally, checking back two minutes after serving catches mistakes early, while waiting until everyone finishes before clearing plates shows genuine Costa Rican hospitality.',
      questions: [
        { id: 't4r-1', prompt: 'What should servers inspect before the first guest arrives?', options: ['Sanitized surfaces, cutlery, side plates, and daily specials', 'Tomorrow’s weather report only', 'Parking receipts'], answerIndex: 0 },
        { id: 't4r-2', prompt: 'Why do servers do a two-minute check back after serving?', options: ['To catch any order mistake early', 'To ask guests to leave immediately', 'To turn off the lights'], answerIndex: 0 },
        { id: 't4r-3', prompt: 'When is it polite to clear main course plates?', options: ['While guests are still eating', 'Once everyone at the table has finished', 'Before bringing drinks'], answerIndex: 1 },
      ],
    },
    quiz: [
      { id: 'u2t4q-1', category: 'Setup', prompt: 'Where is the side plate normally placed?', options: ['To the left of the fork', 'Under the chair', 'Inside the water glass'], answerIndex: 0, explanation: 'Standard service sets the side plate to the left.' },
      { id: 'u2t4q-2', category: 'Equipment', prompt: 'What helps you carry multiple cold glasses steadily?', options: ['Serving tray', 'Order pad', 'Menu folder'], answerIndex: 0, explanation: 'A balanced tray prevents spills.' },
      { id: 'u2t4q-3', category: 'Safety', prompt: 'How do you prevent allergen cross-contamination?', options: ['Clean separate boards and tongs + inform the chef', 'Ignore allergy notes', 'Mix all sauces together'], answerIndex: 0, explanation: 'Separate tools and clear communication protect guests.' },
      { id: 'u2t4q-4', category: 'Order Taking', prompt: 'What should you do right after writing down a table’s order?', options: ['Read back and confirm every detail', 'Walk away silently', 'Guess the drinks'], answerIndex: 0, explanation: 'Read-back catches missing modifications before cooking.' },
      { id: 'u2t4q-5', category: 'Serving', prompt: 'What should you say if a ceramic dish just came from the grill?', options: ['“Careful, the plate is very hot.”', 'Nothing at all', '“Catch it!”'], answerIndex: 0, explanation: 'Warning guests prevents accidental burns.' },
      { id: 'u2t4q-6', category: 'Etiquette', prompt: 'When should you clear a table’s plates?', options: ['After everyone finishes eating', 'When one bite remains', 'During greetings'], answerIndex: 0, explanation: 'Clearing early makes guests feel rushed.' },
      { id: 'u2t4q-7', category: 'Billing', prompt: 'How should you present the guest check?', options: ['Inside a clean folder with a polite thank you', 'Thrown across the table', 'Shouted aloud'], answerIndex: 0, explanation: 'A check folder is discreet and courteous.' },
      { id: 'u2t4q-8', category: 'Grammar', prompt: '___ sanitize the tables; ___ set the clean cutlery.', options: ['First / Then', 'Finally / Never', 'Yesterday / First'], answerIndex: 0, explanation: 'Use First / Then to organize ordered steps.' },
    ],
    simulations: [
      {
        id: 'u2t4s-1',
        context: 'Serving Hot Food',
        guestLine: 'A guest reaches toward a sizzling cast-iron skillet as you place it down.',
        options: [
          { label: 'Politely say “Careful, the skillet is very hot!” and place it safely on a trivet.', feedback: 'Correct! Prevents burns with clear, calm service.', isCorrect: true },
          { label: 'Stay silent and watch.', feedback: 'Unsafe and negligent hospitality.', isCorrect: false },
          { label: 'Drop it quickly.', feedback: 'Dangerous to both guest and server.', isCorrect: false },
        ],
      },
      {
        id: 'u2t4s-2',
        context: 'Wrong Side Dish Sent',
        guestLine: '“Excuse me, I ordered steamed vegetables, not French fries.”',
        options: [
          { label: 'I sincerely apologize! I will bring your fresh steamed vegetables right away.', feedback: 'Perfect! Polite apology and fast correction.', isCorrect: true },
          { label: 'Just eat the fries anyway.', feedback: 'Dismissive and unprofessional.', isCorrect: false },
          { label: 'Blame the kitchen loudly.', feedback: 'Never blame teammates in front of guests.', isCorrect: false },
        ],
      },
      {
        id: 'u2t4s-3',
        context: 'Payment Procedure',
        guestLine: '“Could we split the check evenly between three cards?”',
        options: [
          { label: 'Certainly! I will prepare three separate receipts and bring the card reader right back.', feedback: 'Polite, accurate, and accommodating.', isCorrect: true },
          { label: 'That is impossible, pay cash.', feedback: 'Unhelpful when card splitting is standard.', isCorrect: false },
          { label: 'Walk away without answering.', feedback: 'Poor service etiquette.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Write a 5-Step Restaurant Opening Procedure',
      instructions: 'Write 45–75 words instructing a new student server how to prepare tables and handle orders safely before lunch service. Use First, Next, Then, After that, Finally.',
      minWords: 45,
      maxWords: 75,
      starters: ['First, sanitize', 'Next, inspect each table setting', 'Then, write every allergy note', 'After that, confirm', 'Finally, present the check'],
      placeholder: 'First, sanitize every table on the terrace before opening at noon. Next, inspect each table setting…',
      checklist: ['Uses clear sequencing words (First, Next, Then, Finally)', 'Mentions sanitation or allergy safety', 'Includes order confirmation / read-back', 'Mentions polite clearing or check presentation'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2.2 TYPES OF FOODS AND DRINKS (10 HOURS · MAY W1–W4)
  // ═══════════════════════════════════════════════════════════════════════════
  t5: {
    id: 't5',
    unitId: 'g10-u2',
    unitNumber: 2,
    prefix: 'u2t5',
    number: '2.2',
    hours: 10,
    pacing: 'MAY W1–W4',
    shortTitle: 'Foods & Drinks',
    title: 'Types of Foods, Drinks, Textures & Methods',
    titleEs: 'Tipos de Alimentos, Bebidas, Texturas y Métodos',
    subtitle:
      'Describe Costa Rican dishes, tropical drinks, cooking methods, textures, mixtures, and cause/effect of ingredients so you can recommend the best option to every traveler.',
    image: EXTENDED_IMAGES.unit2Gastronomy,
    imageAlt: 'Traditional Costa Rican casado lunch with grilled fish, rice, beans, plantains, and juice',
    achievements: [
      'Describe textures, mixtures, causes and effects of food and drinks.',
      'Follow procedures.',
      'Suggest customers/clients the best alternative.',
      'Summarize information to provide alternatives to clients.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Costa Rican Cuisine & Drinks',
        focus: 'Hours 1–4: Traditional breakfast, lunch, desserts, fresco natural, agua dulce, and Tilarán chorreado coffee.',
        activity: 'Study Costa Rican Dishes & Drinks terms, play Memory Match, and test recommendations in the Dish & Texture Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Textures, Mixtures & Cooking Methods',
        focus: 'Hours 5–8: Crispy, tender, creamy, savory; grilled, steamed, marinated; explaining how ingredients affect taste and texture.',
        activity: 'Practice both food-description dialogues, read the Lake-to-Table texture passage, and train with Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Recommending Alternatives & Assessment',
        focus: 'Hours 9–10: Matching dishes to traveler preferences and summarizing options clearly.',
        activity: 'Complete the 10-question Quiz, 3 Simulations, Dish Recommendation Writing task, and download your 10h Report.',
      },
    ],
    grammarTitle: 'Sensory Adjectives & Cause/Effect Phrases',
    grammarRule:
      'Pair textures + cooking methods (“crispy twice-fried plantains”) and explain cause/effect using “because”, “when”, or “so” (“Because the fish is marinated in lime, it tastes bright and fresh.”).',
    grammarExamples: [
      'Frying green plantains twice keeps the patacones crispy outside and tender inside.',
      'Blending ripe mango with yogurt creates a creamy tropical smoothie.',
      'Since Tilarán coffee is brewed in a cloth chorreador, it tastes smooth and aromatic.',
    ],
    vocabCategories: ['CR Dishes', 'Beverages', 'Textures & Methods'],
    vocab: [
      { id: 'u2t5-d0', category: 'CR Dishes', en: 'casado', es: 'casado típico', example: 'Our casado pairs rice, beans, plantains, salad, and fish.', exampleEs: 'El casado une arroz, frijoles, plátano, ensalada y pescado.' },
      { id: 'u2t5-d1', category: 'CR Dishes', en: 'gallo pinto', es: 'gallo pinto', example: 'Warm gallo pinto is Costa Rica’s classic breakfast.', exampleEs: 'El gallo pinto caliente es el desayuno típico.' },
      { id: 'u2t5-d2', category: 'CR Dishes', en: 'patacones', es: 'patacones', example: 'Patacones are smashed green plantains served with beans.', exampleEs: 'Los patacones son plátano verde frito con frijoles.' },
      { id: 'u2t5-d3', category: 'CR Dishes', en: 'ceviche', es: 'ceviche', example: 'Fresh white fish ceviche is cured in lime juice.', exampleEs: 'El ceviche de pescado se marina en limón.' },
      { id: 'u2t5-d4', category: 'CR Dishes', en: 'sweet plantains', es: 'plátanos maduros', example: 'Sweet plantains caramelize beautifully when cooked.', exampleEs: 'Los maduros se caramelizan al cocinarlos.' },
      { id: 'u2t5-d5', category: 'CR Dishes', en: 'arroz con pollo', es: 'arroz con pollo', example: 'Traditional arroz con pollo is served at celebrations.', exampleEs: 'El arroz con pollo se sirve en celebraciones.' },
      { id: 'u2t5-d6', category: 'CR Dishes', en: 'tres leches', es: 'pastel tres leches', example: 'Tres leches cake is soft, moist, and lightly spiced.', exampleEs: 'El tres leches es suave, húmedo y con canela.' },

      { id: 'u2t5-b0', category: 'Beverages', en: 'fresco natural', es: 'fresco natural', example: 'Our fresco natural is blended fresh from local fruit.', exampleEs: 'El fresco natural se prepara con fruta local.' },
      { id: 'u2t5-b1', category: 'Beverages', en: 'agua dulce', es: 'agua dulce', example: 'Guests enjoy warm agua dulce on cool mountain evenings.', exampleEs: 'Los huéspedes disfrutan agua dulce tibia.' },
      { id: 'u2t5-b2', category: 'Beverages', en: 'chorreado coffee', es: 'café chorreado', example: 'Chorreado coffee uses a traditional wooden stand and sock filter.', exampleEs: 'El café chorreado usa soporte y filtro de tela.' },
      { id: 'u2t5-b3', category: 'Beverages', en: 'smoothie', es: 'batido espeso', example: 'We blend banana and papaya into a creamy smoothie.', exampleEs: 'Licuamos banano y papaya en un batido cremoso.' },
      { id: 'u2t5-b4', category: 'Beverages', en: 'sparkling water', es: 'agua con gas', example: 'Would you prefer still water or sparkling water?', exampleEs: '¿Prefiere agua sin gas o con gas?' },
      { id: 'u2t5-b5', category: 'Beverages', en: 'herbal tea', es: 'té de hierbas', example: 'Chamomile herbal tea helps travelers relax after a hike.', exampleEs: 'El té de manzanilla ayuda a relajarse.' },

      { id: 'u2t5-t0', category: 'Textures & Methods', en: 'crispy', es: 'crujiente', example: 'Double-frying makes the edges golden and crispy.', exampleEs: 'Freír dos veces deja los bordes crujientes.' },
      { id: 'u2t5-t1', category: 'Textures & Methods', en: 'creamy', es: 'cremoso', example: 'Avocado gives the dressing a smooth, creamy texture.', exampleEs: 'El aguacate aporta textura cremosa al aderezo.' },
      { id: 'u2t5-t2', category: 'Textures & Methods', en: 'tender', es: 'tierno / suave', example: 'Low heat keeps the grilled tilapia moist and tender.', exampleEs: 'El fuego bajo mantiene la tilapia tierna.' },
      { id: 'u2t5-t3', category: 'Textures & Methods', en: 'savory', es: 'salado / sabroso', example: 'Garlic and culantro create a rich savory aroma.', exampleEs: 'El ajo y culantro crean un aroma sabroso.' },
      { id: 'u2t5-t4', category: 'Textures & Methods', en: 'grilled', es: 'a la plancha / parrilla', example: 'Grilled fish is a lighter alternative to fried food.', exampleEs: 'El pescado a la plancha es más ligero.' },
      { id: 'u2t5-t5', category: 'Textures & Methods', en: 'steamed', es: 'al vapor', example: 'Steamed vegetables keep their bright color and crunch.', exampleEs: 'Los vegetales al vapor conservan color y textura.' },
      { id: 'u2t5-t6', category: 'Textures & Methods', en: 'marinade', es: 'marinado', example: 'Citrus marinade softens white fish naturally.', exampleEs: 'El marinado cítrico suaviza el pescado blanco.' },
    ],
    dialogues: [
      {
        id: 't5-d1',
        title: 'Describing Textures & Cooking Effects',
        setting: 'Lunch Service · Terrace Table',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'What is the difference between patacones and sweet plantains?', es: '¿Cuál es la diferencia entre patacones y plátanos maduros?' },
          { speaker: 'Server', role: 'staff', text: 'Patacones are made from green plantains fried twice, so they taste savory and crispy. Sweet plantains are ripe, so they become soft and caramelized.', es: 'Los patacones son de plátano verde fritos dos veces, crujientes y salados. Los maduros quedan suaves y caramelizados.' },
          { speaker: 'Guest', role: 'guest', text: 'Let us try both! And a passionfruit fresco natural, please.', es: '¡Probemos ambos! Y un fresco natural de maracuyá.' },
        ],
      },
      {
        id: 't5-d2',
        title: 'Suggesting a Lighter Alternative',
        setting: 'Dinner Service · Guest Preference',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'I want something local, but not heavy or fried tonight.', es: 'Quiero algo típico pero no pesado ni frito hoy.' },
          { speaker: 'Server', role: 'staff', text: 'I recommend our grilled lake tilapia with steamed vegetables and lime ceviche on the side. It is light, tender, and very refreshing.', es: 'Recomiendo tilapia a la plancha con vegetales al vapor y ceviche. Es ligero, tierno y refrescante.' },
        ],
      },
    ],
    reading: {
      title: 'How Cooking Methods Shape Taste & Texture',
      passage:
        'Great hospitality servers explain more than dish names—they help travelers imagine how a dish feels and tastes. In Costa Rica, green plantains become crispy and savory when twice-fried into patacones, while ripe yellow plantains turn soft and sweet as maduros. Placing fresh white fish into lime juice marinade firms the fish without heat and creates a bright, refreshing ceviche. Meanwhile, grilling local tilapia and steaming seasonal vegetables produces a lighter, tender meal that balances rich tropical sauces.',
      questions: [
        { id: 't5r-1', prompt: 'What effect does lime juice marinade have on white fish?', options: ['It firms and flavors it without heat', 'It freezes the fish', 'It makes it taste like chocolate'], answerIndex: 0 },
        { id: 't5r-2', prompt: 'How do sweet plantains differ from patacones?', options: ['They are ripe, soft, and sweet', 'They are frozen ice cubes', 'They are made of rice'], answerIndex: 0 },
        { id: 't5r-3', prompt: 'Which cooking methods create a lighter meal?', options: ['Grilling and steaming', 'Triple deep-frying', 'Adding heavy sugar'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'u2t5q-1', category: 'Dishes', prompt: 'Which traditional dish is Costa Rica’s classic warm breakfast?', options: ['Gallo pinto', 'Tres leches', 'Ceviche'], answerIndex: 0, explanation: 'Gallo pinto (rice and black beans) is the signature breakfast.' },
      { id: 'u2t5q-2', category: 'Textures', prompt: 'What texture best describes twice-fried patacones?', options: ['Crispy', 'Runny', 'Frozen'], answerIndex: 0, explanation: 'Twice-frying creates a golden, crispy exterior.' },
      { id: 'u2t5q-3', category: 'Drinks', prompt: 'How is Tilarán chorreado coffee prepared?', options: ['In a wooden stand with a reusable cloth filter', 'In a soda can', 'With lime juice'], answerIndex: 0, explanation: 'The chorreador uses a cloth sock filter.' },
      { id: 'u2t5q-4', category: 'Cause/Effect', prompt: 'Why do we add avocado to a blended house dressing?', options: ['To give it a smooth, creamy texture', 'To make it bitter', 'To burn the pan'], answerIndex: 0, explanation: 'Avocado naturally creates a rich, creamy blend.' },
      { id: 'u2t5q-5', category: 'Methods', prompt: 'Which method cooks vegetables using hot vapor with no oil?', options: ['Steamed', 'Deep-fried', 'Caramelized'], answerIndex: 0, explanation: 'Steaming keeps vegetables light and vibrant.' },
      { id: 'u2t5q-6', category: 'Beverages', prompt: 'What is “agua dulce” traditionally brewed from?', options: ['Sugarcane (tapa de dulce)', 'Saltwater', 'Coffee beans'], answerIndex: 0, explanation: 'Unrefined sugarcane block dissolves into warm sweet water.' },
      { id: 'u2t5q-7', category: 'Alternatives', prompt: 'A guest asks for a light lunch with no fried items. What do you suggest?', options: ['Grilled tilapia with steamed vegetables', 'Double fries with cheese', 'Only cake'], answerIndex: 0, explanation: 'Grilled + steamed is light, local, and satisfying.' },
      { id: 'u2t5q-8', category: 'Dessert', prompt: 'Which cake is soaked in three sweet milks and topped with cinnamon?', options: ['Tres leches', 'Casado', 'Patacones'], answerIndex: 0, explanation: 'Tres leches is Costa Rica’s beloved dessert.' },
    ],
    simulations: [
      {
        id: 'u2t5s-1',
        context: 'Texture Question',
        guestLine: '“I do not like spicy food. Is the ceviche very spicy?”',
        options: [
          { label: 'Not at all! It is marinated in fresh lime, cilantro, and sweet pepper—bright and mild, with hot sauce optional on the side.', feedback: 'Clear, helpful, and accurately explains ingredients.', isCorrect: true },
          { label: 'Maybe, try it and see.', feedback: 'Unhelpful and risks discomfort.', isCorrect: false },
          { label: 'Yes, everything here burns.', feedback: 'Inaccurate and discourages orders.', isCorrect: false },
        ],
      },
      {
        id: 'u2t5s-2',
        context: 'Drink Pairing',
        guestLine: '“We just finished a windy hike. Could you recommend a warm local drink?”',
        options: [
          { label: 'Try our warm agua dulce from sugarcane or freshly brewed Tilarán chorreado coffee!', feedback: 'Authentic local pairing suited to the weather.', isCorrect: true },
          { label: 'Only cold soda.', feedback: 'Ignores the guest’s request for a warm drink.', isCorrect: false },
          { label: 'Tap water.', feedback: 'Misses a hospitality moment.', isCorrect: false },
        ],
      },
      {
        id: 'u2t5s-3',
        context: 'Cooking Alternative',
        guestLine: '“Can I get my fish lighter instead of fried?”',
        options: [
          { label: 'Of course! We can prepare the tilapia grilled with fresh herbs and steamed seasonal vegetables.', feedback: 'Flexible, healthy, and professional.', isCorrect: true },
          { label: 'No changes ever allowed.', feedback: 'Inflexible service.', isCorrect: false },
          { label: 'Take off the breading yourself.', feedback: 'Unacceptable kitchen standard.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Recommend Two Local Dishes by Texture & Method',
      instructions: 'Write 45–75 words recommending one Costa Rican dish and one drink to an international guest. Include cooking methods, texture words (crispy, creamy, tender), and one cause/effect phrase.',
      minWords: 45,
      maxWords: 75,
      starters: ['For an authentic taste of Tronadora, try', 'It is prepared grilled / twice-fried, so', 'Its texture is', 'Pair it with our refreshing'],
      placeholder: 'For an authentic taste of Tronadora, try our grilled tilapia Casado with crispy patacones…',
      checklist: ['Names 1 dish and 1 traditional drink', 'Uses at least 2 texture adjectives', 'Mentions cooking method', 'Explains one taste/texture effect (because / so)'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2.3 TYPES OF MENUS (10 HOURS · JUN W3–JUL W4)
  // ═══════════════════════════════════════════════════════════════════════════
  t6: {
    id: 't6',
    unitId: 'g10-u2',
    unitNumber: 2,
    prefix: 'u2t6',
    number: '2.3',
    hours: 10,
    pacing: 'JUN W3–JUL W4',
    shortTitle: 'Types of Menus',
    title: 'Types of Menus, Diets & Costa Rican Billing',
    titleEs: 'Tipos de Menú, Restricciones y Facturación',
    subtitle:
      'Compare à la carte, table d’hôte, buffet, tasting, and kids menus; explain dietary labels clearly; and recommend the best menu with accurate 10% service + 13% IVA pricing.',
    image: EXTENDED_IMAGES.g12RoomService,
    imageAlt: 'Curated hospitality menu and table presentation for lodge dining',
    achievements: [
      'Talk about similarities and differences about menus.',
      'Describe textures, mixtures, causes and effects of foods and drinks.',
      'Choose a variety of possible alternatives to suit a demand.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Comparing Menu Formats',
        focus: 'Hours 1–4: À la carte, table d’hôte, buffet, tasting menu, combo meal, and kids menu—pricing & best use cases.',
        activity: 'Study Menu Formats terms, play Memory Match, and test scenarios in the Menu Recommender & Billing Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Dietary Labels & Allergen Care',
        focus: 'Hours 5–8: Vegetarian, gluten-free, dairy-free, nut allergy, vegan, spicy/mild icons, and seasonal farm menus.',
        activity: 'Practice both menu-comparison dialogues, read the Menu Planning passage, and train with Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Billing Accuracy & Final Evaluation',
        focus: 'Hours 9–10: Explaining Costa Rica’s 10% service charge + 13% IVA clearly when presenting any menu quote.',
        activity: 'Complete the 10-question Quiz, 3 Simulations, Menu Card Writing task, and download your 10h Evidence Report.',
      },
    ],
    grammarTitle: 'Comparatives & Contrast Phrases for Menus',
    grammarRule:
      'Compare menu formats using “whereas / while / unlike / more flexible than / faster than” to guide guests clearly toward the best match.',
    grammarExamples: [
      'À la carte is more flexible than a set menu, whereas table d’hôte is faster for large groups.',
      'Unlike a buffet, a tasting menu serves small chef-curated courses at your table.',
      'Both our vegetarian and traditional casados are naturally gluten-free with corn tortillas.',
    ],
    vocabCategories: ['Menu Formats', 'Dietary Labels', 'Pricing & Notes'],
    vocab: [
      { id: 'u2t6-m0', category: 'Menu Formats', en: 'à la carte', es: 'a la carta', example: 'Each dish is priced individually on the à la carte menu.', exampleEs: 'Cada plato se cobra aparte a la carta.' },
      { id: 'u2t6-m1', category: 'Menu Formats', en: 'table d’hôte', es: 'menú fijo del día', example: 'Table d’hôte bundles starter, main, and drink for $18.', exampleEs: 'El menú fijo agrupa entrada, plato y bebida.' },
      { id: 'u2t6-m2', category: 'Menu Formats', en: 'buffet', es: 'bufé', example: 'Sunday lunch features a hot and cold buffet.', exampleEs: 'El domingo se sirve bufé caliente y frío.' },
      { id: 'u2t6-m3', category: 'Menu Formats', en: 'tasting menu', es: 'menú de degustación', example: 'Our five-course tasting menu showcases Arenal ingredients.', exampleEs: 'El menú degustación destaca sabores de Arenal.' },
      { id: 'u2t6-m4', category: 'Menu Formats', en: 'kids menu', es: 'menú infantil', example: 'Smaller mild portions appear on our kids menu.', exampleEs: 'Hay porciones pequeñas en el menú infantil.' },
      { id: 'u2t6-m5', category: 'Menu Formats', en: 'combo meal', es: 'combo', example: 'The express combo meal suits busy tour groups.', exampleEs: 'El combo expreso sirve para grupos turísticos.' },
      { id: 'u2t6-m6', category: 'Menu Formats', en: 'beverage list', es: 'carta de bebidas', example: 'Natural juices and coffees appear on the beverage list.', exampleEs: 'Jugos y cafés figuran en la carta de bebidas.' },

      { id: 'u2t6-d0', category: 'Dietary Labels', en: 'gluten-free', es: 'libre de gluten', example: 'Corn tortillas keep this dish naturally gluten-free.', exampleEs: 'Las tortillas de maíz lo hacen sin gluten.' },
      { id: 'u2t6-d1', category: 'Dietary Labels', en: 'vegetarian', es: 'vegetariano', example: 'Our vegetarian casado includes grilled cheese and avocado.', exampleEs: 'El casado vegetariano lleva queso y aguacate.' },
      { id: 'u2t6-d2', category: 'Dietary Labels', en: 'dairy-free', es: 'sin lácteos', example: 'We cook with olive oil instead of butter for dairy-free guests.', exampleEs: 'Cocinamos sin mantequilla para evitar lácteos.' },
      { id: 'u2t6-d3', category: 'Dietary Labels', en: 'nut allergy', es: 'alergia a frutos secos', example: 'Please alert the chef immediately for any nut allergy.', exampleEs: 'Avise al chef de inmediato por alergia a nueces.' },
      { id: 'u2t6-d4', category: 'Dietary Labels', en: 'spicy / mild', es: 'picante / suave', example: 'Chile panameño is spicy; salsa lizano is mild.', exampleEs: 'El chile panameño pica; la salsa lizano es suave.' },
      { id: 'u2t6-d5', category: 'Dietary Labels', en: 'seasonal ingredients', es: 'ingredientes de temporada', example: 'Menus change monthly using seasonal ingredients.', exampleEs: 'El menú cambia según temporada.' },
      { id: 'u2t6-d6', category: 'Dietary Labels', en: 'portion size', es: 'tamaño de porción', example: 'Our starters have a generous portion size to share.', exampleEs: 'Las entradas son amplias para compartir.' },

      { id: 'u2t6-p0', category: 'Pricing & Notes', en: 'fixed price', es: 'precio fijo', example: 'A fixed price simplifies budgeting for tour leaders.', exampleEs: 'Un precio fijo facilita el presupuesto.' },
      { id: 'u2t6-p1', category: 'Pricing & Notes', en: 'service charge', es: 'cargo de servicio (10%)', example: 'Costa Rica includes a 10% service charge on dining bills.', exampleEs: 'Se incluye el 10% de servicio en restaurantes.' },
      { id: 'u2t6-p2', category: 'Pricing & Notes', en: 'IVA tax', es: 'impuesto IVA (13%)', example: 'All checks also show the 13% national IVA tax.', exampleEs: 'Todas las facturas muestran el 13% de IVA.' },
      { id: 'u2t6-p3', category: 'Pricing & Notes', en: 'daily special', es: 'especial del día', example: 'Today’s daily special is grilled sea bass with mango salsa.', exampleEs: 'El especial es corvina con salsa de mango.' },
      { id: 'u2t6-p4', category: 'Pricing & Notes', en: 'allergen key', es: 'leyenda de alérgenos', example: 'Check the allergen key printed at the bottom of the menu.', exampleEs: 'Revise la leyenda de alérgenos al pie del menú.' },
      { id: 'u2t6-p5', category: 'Pricing & Notes', en: 'per person', es: 'por persona', example: 'The Sunday buffet is twenty dollars per person.', exampleEs: 'El bufé dominical cuesta veinte dólares por persona.' },
    ],
    dialogues: [
      {
        id: 't6-d1',
        title: 'Choosing a Menu for a Tour Bus',
        setting: 'Group Coordinator Call',
        lines: [
          { speaker: 'Guide', role: 'guest', text: 'We have twenty travelers arriving for just one hour. Should we use à la carte or table d’hôte?', es: 'Tenemos veinte viajeros por una hora. ¿Usamos carta o menú fijo?' },
          { speaker: 'Host', role: 'staff', text: 'Table d’hôte is much faster than à la carte for large groups. Everyone gets starter, main, and drink for $18 per person plus tax.', es: 'El menú fijo es mucho más rápido para grupos. Incluye entrada, plato y bebida por $18.' },
        ],
      },
      {
        id: 't6-d2',
        title: 'Explaining Dietary Symbols',
        setting: 'Dinner Table · Menu Check',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'What does “DF” and “GF” next to the Casado mean?', es: '¿Qué significan “DF” y “GF” junto al casado?' },
          { speaker: 'Server', role: 'staff', text: 'GF means gluten-free and DF means dairy-free. Both options are cooked without wheat or butter.', es: 'GF es libre de gluten y DF sin lácteos, cocinados sin trigo ni mantequilla.' },
        ],
      },
    ],
    reading: {
      title: 'Matching the Right Menu Format to Every Traveler',
      passage:
        'A smart rural restaurant chooses its menu format carefully. Solo travelers who enjoy flexibility usually prefer à la carte, where every item has an individual price. Tour groups on tight schedules succeed with a table d’hôte set menu because fixed courses speed up the kitchen and keep budgets predictable. Families appreciate Sunday buffets and mild kids menus, while gastronomy travelers love curated tasting menus. Regardless of format, clear dietary icons (GF, V, DF) and transparent Costa Rican taxes (10% service + 13% IVA) earn immediate guest trust.',
      questions: [
        { id: 't6r-1', prompt: 'Which menu format is best for a tour bus with only one hour for lunch?', options: ['Table d’hôte set menu', 'Seven-course surprise menu', 'Unlisted dishes'], answerIndex: 0 },
        { id: 't6r-2', prompt: 'Why do solo guests often like à la carte?', options: ['It gives flexibility to pick and pay per dish', 'It forces one fixed dish', 'It removes drinks'], answerIndex: 0 },
        { id: 't6r-3', prompt: 'Which taxes appear transparently on Costa Rican restaurant checks?', options: ['10% service charge + 13% IVA tax', '50% luxury fee', 'No taxes ever'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'u2t6q-1', category: 'Menus', prompt: 'On an à la carte menu, how do guests pay?', options: ['Individual price per dish', 'One single entry fee', 'Free on Tuesdays'], answerIndex: 0, explanation: 'À la carte prices each dish separately.' },
      { id: 'u2t6q-2', category: 'Comparison', prompt: 'Unlike a buffet, how is a tasting menu served?', options: ['Small chef-curated courses brought to your table', 'Guests serve themselves from trays', 'Only sandwiches'], answerIndex: 0, explanation: 'Tasting menus are table-served sample courses.' },
      { id: 'u2t6q-3', category: 'Diets', prompt: 'What does “DF” stand for on an English menu?', options: ['Dairy-free', 'Deep-fried', 'Double fork'], answerIndex: 0, explanation: 'DF flags dishes made without milk, butter, or cheese.' },
      { id: 'u2t6q-4', category: 'Billing', prompt: 'On a $50 subtotal in Costa Rica, how much is the 10% service charge?', options: ['$5.00', '$10.00', '$13.00'], answerIndex: 0, explanation: '10% of $50 = $5.00.' },
      { id: 'u2t6q-5', category: 'Billing', prompt: 'On a $100 subtotal, how much is Costa Rica’s 13% IVA tax?', options: ['$13.00', '$10.00', '$3.00'], answerIndex: 0, explanation: '13% of $100 = $13.00.' },
      { id: 'u2t6q-6', category: 'Menus', prompt: 'Which menu best fits visiting families with young children?', options: ['Kids menu & Sunday buffet', 'Spicy chili tasting only', 'Late-night espresso bar'], answerIndex: 0, explanation: 'Mild, smaller portions keep kids happy.' },
      { id: 'u2t6q-7', category: 'Contrast', prompt: 'Complete: “Table d’hôte is faster for groups, ___ à la carte is more flexible.”', options: ['whereas', 'because', 'always'], answerIndex: 0, explanation: '“whereas” expresses a clear contrast.' },
      { id: 'u2t6q-8', category: 'Safety', prompt: 'If a guest mentions a severe nut allergy, what is step 1?', options: ['Verify ingredients directly with the chef', 'Guess politely', 'Wait until dessert'], answerIndex: 0, explanation: 'Always double-check allergen lists with the kitchen.' },
    ],
    simulations: [
      {
        id: 'u2t6s-1',
        context: 'Group Budget Question',
        guestLine: '“We have 18 students on a tight budget and 45 minutes to eat. Which menu works best?”',
        options: [
          { label: 'Our table d’hôte set menu is fastest and gives one predictable price per person including a drink.', feedback: 'Spot on! Matches both timing and budget constraints.', isCorrect: true },
          { label: 'Everyone order separately from 40 dishes.', feedback: 'Slows kitchen turnaround and misses the bus schedule.', isCorrect: false },
          { label: 'We cannot serve groups.', feedback: 'Loses valuable business.', isCorrect: false },
        ],
      },
      {
        id: 'u2t6s-2',
        context: 'Bill Question',
        guestLine: '“Why are there two percentages on the bottom of my check?”',
        options: [
          { label: 'In Costa Rica, restaurants include a 10% service charge and 13% IVA national sales tax.', feedback: 'Transparent, polite, and accurate explanation.', isCorrect: true },
          { label: 'Just pay it without asking.', feedback: 'Rude and creates mistrust.', isCorrect: false },
          { label: 'It is a tourist surprise fee.', feedback: 'Incorrect and damages credibility.', isCorrect: false },
        ],
      },
      {
        id: 'u2t6s-3',
        context: 'Dietary Request',
        guestLine: '“Are any of your menu items both vegetarian AND gluten-free?”',
        options: [
          { label: 'Yes! Our Vegetarian Harvest Casado and Crispy Patacones with Black Beans are both vegetarian and gluten-free.', feedback: 'Confident, accurate menu knowledge!', isCorrect: true },
          { label: 'No, only steaks.', feedback: 'Incorrect and unhelpful.', isCorrect: false },
          { label: 'I never read our menu.', feedback: 'Unprofessional.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Design a Short Bilingual Menu Recommendation',
      instructions: 'Write 45–75 words comparing two menu formats (e.g., à la carte vs. table d’hôte) and recommending one to a visiting group, mentioning at least one dietary label and tax note.',
      minWords: 45,
      maxWords: 75,
      starters: ['For your group, I recommend our', 'Whereas à la carte offers', 'All dishes are marked clearly (GF / V / DF)', 'Prices exclude 10% service and 13% IVA'],
      placeholder: 'For your tour group, I recommend our table d’hôte set menu because it is faster than à la carte…',
      checklist: ['Compares 2 menu formats clearly', 'Gives a clear recommendation with reason', 'Mentions dietary label (GF / V / DF)', 'Explains 10% service + 13% IVA accurately'],
    },
  },
};

export const UNIT2_SUBTOPIC_ORDER: Array<'t4' | 't5' | 't6'> = ['t4', 't5', 't6'];

