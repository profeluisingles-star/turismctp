import type { GradeLevel } from './curriculum';

export interface OfficialTopicAlignment {
  topicId: string;
  pacing: string;
  achievements: string[];
}

export interface OfficialGradePlanMeta {
  grade: GradeLevel;
  title: string;
  weeklyHours: number;
  totalHours: number;
  valuesAndAttitudes: string[];
  requiredEquipment: string[];
  calendarMilestones: Array<{ label: string; window: string; kind: 'break' | 'review' | 'practice' }>;
}

export const OFFICIAL_GRADE_META: Record<GradeLevel, OfficialGradePlanMeta> = {
  10: {
    grade: 10,
    title: 'Plan Anual Inglés para Especialidad Turismo Rural X',
    weeklyHours: 4,
    totalHours: 90,
    valuesAndAttitudes: [
      'Politeness when dealing with others',
      'Friendliness with others',
      'Self-respect for others',
      'Responsibility in every action taken',
      'Respect for the safety rules of the company',
      'Every company has its own culture and it has to be learned by its members and workers',
      'Responsibility when using special machines',
      'Differences and similarities of a place full of technological equipment with one with little technology',
    ],
    requiredEquipment: ['Computers', 'Video Beam', 'TV', 'Headsets', 'Handouts', 'Tape recorder', 'Internet'],
    calendarMilestones: [
      { label: 'Holy Week', window: 'MAR W4', kind: 'break' },
      { label: 'Mid-Year Vacation', window: 'JUL W1–W2', kind: 'break' },
      { label: 'Review & Final Results', window: 'NOV W3–DEC W3', kind: 'review' },
    ],
  },
  11: {
    grade: 11,
    title: 'Plan Anual Inglés para Especialidad Turismo Rural XI',
    weeklyHours: 2,
    totalHours: 40,
    valuesAndAttitudes: [
      'Politeness when dealing with others',
      'Friendliness with others',
      'Self-respect for others',
      'Responsibility in every action taken',
      'Respect for the safety rules of the company',
      'Every company has its own culture and it has to be learned by its members and workers',
      'Responsibility when using special machines',
      'Differences and similarities of a place full of technological equipment with one with little technology',
    ],
    requiredEquipment: ['Computers', 'Video Beam', 'TV', 'Headsets', 'Handouts', 'Tape recorder', 'Internet'],
    calendarMilestones: [
      { label: 'Holy Week', window: 'MAR W4', kind: 'break' },
      { label: 'Mid-Year Vacation', window: 'JUL W1–W2', kind: 'break' },
      { label: 'Review', window: 'OCT W4–DEC W3', kind: 'review' },
    ],
  },
  12: {
    grade: 12,
    title: 'Plan Anual Inglés para Especialidad Turismo Rural XII',
    weeklyHours: 4,
    totalHours: 90,
    valuesAndAttitudes: [
      'Politeness when dealing with others',
      'Friendliness with others',
      'Self-respect for others',
      'Responsibility in every action taken',
      'Respect for the safety rules of the company',
      'Every company has its own culture and it has to be learned by its members and workers',
      'Responsibility when using special machines',
      'Differences and similarities of a place full of technological equipment with one with little technology',
      'Dealing with guests and appreciation of natural resources',
    ],
    requiredEquipment: ['Computers', 'Video Beam', 'TV', 'Headsets', 'Handouts', 'Tape recorder', 'Internet'],
    calendarMilestones: [
      { label: 'Holy Week', window: 'MAR W4', kind: 'break' },
      { label: 'Mid-Year Vacation', window: 'JUL W1–W2', kind: 'break' },
      { label: 'Práctica Peritazgo', window: 'AUG W3–SEP W2', kind: 'practice' },
      { label: 'Práctica Supervisada', window: 'SEP W3–DEC W3', kind: 'practice' },
    ],
  },
};

export const OFFICIAL_TOPIC_ALIGNMENTS: Record<string, OfficialTopicAlignment> = {
  // 10th Grade — Unit 1: Making Reservations (30 h)
  t1: {
    topicId: 't1',
    pacing: 'FEB W1–W3',
    achievements: [
      'Perform factual communication to start, maintain and end up a conversation.',
      'Keep a pleasant attitude when dealing with peers/customers.',
      'Communicate with customers to confirm specifications and requirements.',
      'Know the real situation to offer services.',
    ],
  },
  t2: {
    topicId: 't2',
    pacing: 'FEB W4–MAR W1',
    achievements: [
      'Listen carefully to give the appropriate response by phone.',
      'Understand language varieties to complete a task.',
      'Use basic communication exchanges to complete a procedure.',
      'Perform factual communication to start a conversation.',
    ],
  },
  t3: {
    topicId: 't3',
    pacing: 'MAR W2–W3',
    achievements: [
      'Use basic written exchanges to complete a booking task.',
      'Understand written forms (recipes, faxes, e-mails, telegrams, order and others).',
      'Follow instructions to complete a task.',
      'Write papers or electronic documents to complete written forms with the appropriate information (application, registration, messages, and others).',
    ],
  },

  // 10th Grade — Unit 2: Foods and Drinks (30 h)
  t4: {
    topicId: 't4',
    pacing: 'APR W1–W4',
    achievements: [
      'Follow instructions to complete a procedure.',
      'Describe procedures to complete a task.',
      'Interpret and clarify specifications prepared by others.',
      'Confirm actions taken.',
    ],
  },
  t5: {
    topicId: 't5',
    pacing: 'MAY W1–W4',
    achievements: [
      'Describe textures, mixtures, causes and effects of food and drinks.',
      'Follow procedures.',
      'Suggest customers/clients the best alternative.',
      'Summarize information to provide alternatives to clients.',
    ],
  },
  t6: {
    topicId: 't6',
    pacing: 'JUN W3–JUL W4',
    achievements: [
      'Talk about similarities and differences about menus.',
      'Describe textures, mixtures, causes and effects of foods and drinks.',
      'Choose a variety of possible alternatives to suit a demand.',
    ],
  },

  // 10th Grade — Unit 3: Special Events (30 h)
  t7: {
    topicId: 't7',
    pacing: 'AUG W1–W4',
    achievements: [
      'Choose a variety of possible alternatives to suit a demand.',
      'Describe places and events.',
      'Keep a pleasant attitude when dealing with client/customers.',
      'Respond politely to request, complaints and inquiries.',
    ],
  },
  t8: {
    topicId: 't8',
    pacing: 'SEP W1–OCT W2',
    achievements: [
      'Perform English with a general commitment to understand and be understood by others.',
      'Describe places, events, objects and others.',
      'Talk about similarities and differences of something (a procedure, a place, and others).',
      'Identify characteristics and categories.',
      'Summarize information to provide alternatives.',
    ],
  },
  t9: {
    topicId: 't9',
    pacing: 'OCT W2–NOV W2',
    achievements: [
      'Interpret and clarify expectations prepared by others.',
      'Know the real situation to offer services.',
    ],
  },

  // 11th Grade — Unit 1: Front Desk (10 h)
  t10: {
    topicId: 't10',
    pacing: 'FEB W1–W3',
    achievements: [
      'Students initiate, hold and end up a conversation.',
      'Students communicate instructions, detailed product specifications, and standards for internal operations.',
      'Students perform factual communication to start a conversation.',
      'Students perform in written English by using types of writing devices.',
    ],
  },
  t11: {
    topicId: 't11',
    pacing: 'FEB W4–MAR W2',
    achievements: [
      'Students perform in English with a general commitment to understand and be understood by others.',
      'Students understand inquiries, and complaints to complete a task.',
      'Students use the language to apologize and provide a solution.',
    ],
  },

  // 11th Grade — Unit 2: Tourist Attractions (15 h)
  t12: {
    topicId: 't12',
    pacing: 'MAR W2–APR W1',
    achievements: [
      'Students describe a place, characteristics, and others.',
      'Students choose a variety of possible alternatives to suit a demand.',
      'Students perform in English with a general commitment to understand and be understood by others.',
    ],
  },
  t13: {
    topicId: 't13',
    pacing: 'APR W1–MAY W1',
    achievements: [
      'Students summarize information to provide alternatives to clients.',
      'Students talk about similarities and differences of places.',
      'Students choose a variety of possible alternatives to suit a demand / a complaint / an inquiry.',
      'Students interpret and clarify expectations prepared by others.',
      'Students keep a pleasant attitude when dealing with peers/customers.',
    ],
  },
  t14: {
    topicId: 't14',
    pacing: 'MAY W3–JUN W3',
    achievements: [
      'Students follow instructions to complete a task, a procedure, cause and effects.',
      'Students describe procedures to guarantee safety on a tour.',
      'Students understand the situation and workplace background to solve problems.',
      'Students give reasons for the choices made.',
    ],
  },

  // 11th Grade — Unit 3: Pollution (10 h)
  t15: {
    topicId: 't15',
    pacing: 'JUN W3–AUG W2',
    achievements: [
      'Students describe causes and effects and measures of prevention about pollution.',
      'Students use variety communication exchanges to solve a problem.',
      'Students review procedures, work instructions and make recommendations.',
      'Students analyze and troubleshoot process related to problems.',
    ],
  },
  t16: {
    topicId: 't16',
    pacing: 'AUG W2–SEP W2',
    achievements: [
      'Students be able to transfer information to different forms.',
      'Students choose a variety of possible alternatives to suit a demand / a complaint / an inquiry.',
      'Students ask for opinions, preferences, and desires.',
      'Students clarify and restate information as needed.',
    ],
  },

  // 11th Grade — Unit 4: Safety at Work (5 h)
  t17: {
    topicId: 't17',
    pacing: 'SEP W2–OCT W3',
    achievements: [
      'Students understand and apply safety rules at work.',
      'Students describe a procedure to guarantee safety at work, at home, and others.',
      'Students use the language correctly to apologize and provide a solution.',
      'Students understand the situation and workplace background to solve problems.',
    ],
  },

  // 12th Grade — Unit 1: Hotel Services (30 h)
  t18: {
    topicId: 't18',
    pacing: 'FEB W1–W3',
    achievements: [
      'Students communicate with customers to confirm specifications and requirements.',
      'Students compare and contrast standards to determine appropriate dispositions.',
      'Students summarize information to provide alternatives to clients.',
    ],
  },
  t19: {
    topicId: 't19',
    pacing: 'FEB W4–MAR W3',
    achievements: [
      'Students know the workplace background to suggest actions.',
      'Students keep a pleasant attitude when dealing with customers/clients and understand complaints, compliments, and others and provide the right answer.',
      'Students follow instructions to complete a task, procedure, and to reach a final product.',
      'Students describe places, events, objects, textures, mixtures, causes and effects, and others.',
    ],
  },
  t20: {
    topicId: 't20',
    pacing: 'MAR W3–APR W1',
    achievements: [
      'Students summarize information to provide alternatives to clients.',
      'Students choose a variety of possible alternatives to suit a demand.',
      'Students understand the situation and workplace background to solve problems.',
      'Students understand the real situation and other services / alternatives.',
    ],
  },

  // 12th Grade — Unit 2: Taking Orders (30 h)
  t21: {
    topicId: 't21',
    pacing: 'APR W2–W4',
    achievements: [
      'Students listen carefully to give the appropriate response by phone.',
      'Students communicate with customers to confirm specifications and requests.',
      'Students interpret and clarify expectations prepared by others.',
      'Students analyze and troubleshoot process related to problems.',
    ],
  },
  t22: {
    topicId: 't22',
    pacing: 'MAY W1–W2',
    achievements: [
      'Students perform factual communication to start, keep and end up a conversation.',
      'Students communicate with peers/customers to confirm specifications and requirements.',
      'Students give recommendations and perform factual communication to start a conversation.',
    ],
  },
  t23: {
    topicId: 't23',
    pacing: 'MAY W3',
    achievements: [
      'Students listen carefully to provide the best solution to a problem and confirm actions taken.',
      'Students negotiate meaning with peers/customers to complete a task.',
      'Students handle language varieties to complete a task successfully when dealing with customers.',
    ],
  },

  // 12th Grade — Unit 3: Biodiversity (30 h)
  t24: {
    topicId: 't24',
    pacing: 'MAY W4–JUN W1',
    achievements: [
      'Students describe places, animals, events, flora, causes and effects.',
      'Students use variety communication exchanges to solve a problem.',
      'Students choose a variety of possible alternatives to suit a demand / a complaint / an inquiry.',
    ],
  },
  t25: {
    topicId: 't25',
    pacing: 'JUN W2–W3',
    achievements: [
      'Students describe climate conditions, classifications, and others, of Conservation Areas.',
      'Students describe places, events, objects, textures, mixtures, causes and effects, and others.',
      'Students talk about similarities and differences of something: a procedure, a place, and others.',
    ],
  },
  t26: {
    topicId: 't26',
    pacing: 'JUN W4–AUG W2',
    achievements: [
      'Students describe events, causes and effects and produce clear pieces of speech to be understood by others, agree or disagree.',
      'Students ask for opinions, preferences, and desires.',
      'Students engage listeners’ attention verbally and non verbally.',
      'Students clarify and restate information as needed.',
    ],
  },
};
