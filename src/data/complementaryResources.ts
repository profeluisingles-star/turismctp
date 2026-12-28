export interface PhraseItem {
  category: 'Front Desk' | 'Restaurant' | 'Phone & Email' | 'Tours & Wildlife' | 'Emergencies' | 'Service Recovery';
  en: string;
  es: string;
  tip: string;
}

export const TOURISM_PHRASEBOOK: PhraseItem[] = [
  { category: 'Front Desk', en: 'Welcome to Lake Breeze Eco-Lodge! May I see your passport or ID to begin check-in?', es: '¡Bienvenidos! ¿Puedo ver su pasaporte o identificación para registrar su ingreso?', tip: 'Use a warm smile and steady eye contact.' },
  { category: 'Front Desk', en: 'Complimentary breakfast is served from six-thirty to ten a.m. on the lake terrace.', es: 'El desayuno incluido se sirve de 6:30 a 10:00 a.m. en la terraza del lago.', tip: 'Say “six-thirty” naturally instead of “six and thirty”.' },
  { category: 'Front Desk', en: 'Would you like assistance carrying your luggage to your bungalow?', es: '¿Desea ayuda para llevar su equipaje a su bungalow?', tip: '“Luggage” is uncountable (never say “luggages”).' },
  { category: 'Restaurant', en: 'Are you ready to order, or would you prefer a few more minutes with the menu?', es: '¿Están listos para ordenar o prefieren unos minutos más?', tip: 'Gives guests space without rushing.' },
  { category: 'Restaurant', en: 'Do you have any food allergies or dietary restrictions we should share with the chef?', es: '¿Tiene alguna alergia o restricción alimentaria que debamos avisar al chef?', tip: 'Ask before finalizing mains.' },
  { category: 'Restaurant', en: 'Please note that Costa Rican bills already include the ten-percent service charge.', es: 'Tome en cuenta que la factura en Costa Rica ya incluye el 10% de servicio.', tip: 'Helpful transparency for international travelers.' },
  { category: 'Phone & Email', en: 'Good morning, Reservations desk, this is Carlos speaking. How may I assist you?', es: 'Buenos días, Reservaciones, le habla Carlos. ¿En qué le puedo ayudar?', tip: 'Give business + department + your name.' },
  { category: 'Phone & Email', en: 'Could you kindly spell your surname using words like A as in Alpha?', es: '¿Podría deletrear su apellido usando palabras como A de Alfa?', tip: 'Prevents errors with unfamiliar surnames.' },
  { category: 'Phone & Email', en: 'May I place you on a brief hold while I check availability for those dates?', es: '¿Me permite ponerle en breve espera mientras reviso disponibilidad?', tip: 'Always ask permission before pressing Hold.' },
  { category: 'Tours & Wildlife', en: 'Keep your voices soft and stay on marked trails so wildlife feels safe.', es: 'Mantengan voz suave y sigan senderos marcados para cuidar la fauna.', tip: 'Polite conservation briefing.' },
  { category: 'Tours & Wildlife', en: 'In Guanacaste, dry season runs from December through April, while green season starts in May.', es: 'En Guanacaste, el verano va de diciembre a abril y la época verde empieza en mayo.', tip: 'Frame rainy months positively as “green season”.' },
  { category: 'Tours & Wildlife', en: 'Look quietly near the canopy — that bromeliad holds a miniature frog habitat.', es: 'Miren en silencio hacia el dosel — esa bromelia alberga un microhábitat de ranas.', tip: 'Point gently; never shine bright flashes at animals.' },
  { category: 'Emergencies', en: 'Please stay calm and walk — do not run — toward the marked green assembly point.', es: 'Mantengan la calma y caminen hacia el punto de reunión verde.', tip: 'Use clear, short imperative sentences.' },
  { category: 'Emergencies', en: 'Remember Costa Rica’s single emergency number is nine-one-one (911).', es: 'Recuerde que el número único de emergencias en Costa Rica es 911.', tip: 'State digits individually: “nine-one-one”.' },
  { category: 'Emergencies', en: 'If caught in a rip current, float calmly and swim parallel to the shoreline.', es: 'Si lo atrapa una corriente de resaca, flote con calma y nade paralelo a la playa.', tip: 'Crucial safety brief for Pacific & Caribbean beaches.' },
  { category: 'Service Recovery', en: 'I sincerely apologize for the mix-up — allow me to fix this immediately at no extra charge.', es: 'Me disculpo sinceramente por la confusión — permítame corregirlo sin costo extra.', tip: 'LAST Step: Listen, Apologize, Solve, Thank.' },
  { category: 'Service Recovery', en: 'Thank you for bringing this to our attention and for your patience while we resolved it.', es: 'Gracias por avisarnos y por su paciencia mientras lo resolvimos.', tip: 'Always close recovery warmly.' },
];

export interface PronunciationTip {
  word: string;
  tricky: string;
  soundGuide: string;
  meaningEs: string;
}

export const PRONUNCIATION_TRAPS: PronunciationTip[] = [
  { word: 'comfortable', tricky: 'NO “com-for-ta-ble” (4 syllables)', soundGuide: 'KUMF-ter-bul (3 syllables)', meaningEs: 'cómodo' },
  { word: 'vegetable', tricky: 'NO “ve-ge-ta-ble”', soundGuide: 'VEJ-tuh-bul (3 syllables)', meaningEs: 'vegetal' },
  { word: 'suite', tricky: 'NO “suit” (traje)', soundGuide: 'SWEET (igual que “dulce”)', meaningEs: 'suite de hotel' },
  { word: 'receipt', tricky: 'Silent “P”', soundGuide: 'ri-SEET', meaningEs: 'recibo / factura' },
  { word: 'itinerary', tricky: 'Clear stress on “tin”', soundGuide: 'ai-TIN-uh-rer-ee', meaningEs: 'itinerario' },
  { word: 'reservation', tricky: 'Soft “z” sound', soundGuide: 'rez-er-VAY-shun', meaningEs: 'reservación' },
  { word: 'salmon', tricky: 'Silent “L”', soundGuide: 'SAM-un', meaningEs: 'salmón' },
  { word: 'island', tricky: 'Silent “S”', soundGuide: 'EYE-land', meaningEs: 'isla' },
  { word: 'queue', tricky: 'Only pronounce “Q”', soundGuide: 'KYOO', meaningEs: 'fila / espera' },
  { word: 'gluten', tricky: 'Long “u” sound', soundGuide: 'GLOO-ten', meaningEs: 'gluten' },
  { word: 'allergy', tricky: 'Stress on first syllable', soundGuide: 'AL-er-jee', meaningEs: 'alergia' },
  { word: 'biodegradable', tricky: 'Steady rhythm', soundGuide: 'bai-oh-di-GRAY-duh-bul', meaningEs: 'biodegradable' },
];

export interface RolePlayCard {
  id: string;
  grade: '10th' | '11th' | '12th';
  title: string;
  setting: string;
  roleA: string;
  roleB: string;
  goal: string;
}

export const ROLEPLAY_CUE_CARDS: RolePlayCard[] = [
  { id: 'rp1', grade: '10th', title: 'Lakeview Reservation & Early Check-In', setting: 'Hotel Front Desk', roleA: 'Receptionist: greet, confirm 2 nights, rate + 13% IVA, offer luggage storage.', roleB: 'Guest: arrive at 10 a.m., ask for quiet lake-view room & spell surname.', goal: 'Confirm booking clearly with read-back.' },
  { id: 'rp2', grade: '10th', title: 'Local Gastronomy & Allergy Check', setting: 'Fogón Tronadora', roleA: 'Server: recommend casado & patacones, check allergies, explain 10% service charge.', roleB: 'Diner: lactose-intolerant, ask about gallo pinto ingredients & fresh juice.', goal: 'Take an accurate, safe order.' },
  { id: 'rp3', grade: '10th', title: 'Wedding Terrace Rain Backup', setting: 'Events Pavilion', roleA: 'Event Host: explain indoor pavilion backup plan, capacity, and coffee break.', roleB: 'Organizer: worried about afternoon green-season showers for 60 guests.', goal: 'Reassure client with concrete Plan B.' },
  { id: 'rp4', grade: '11th', title: 'Check-Out Folio Discrepancy', setting: 'Reception Checkout', roleA: 'Agent: apologize calmly, review invoice, remove duplicate laundry fee.', roleB: 'Guest: politely question a $12 charge you never requested.', goal: 'Resolve folio professionally.' },
  { id: 'rp5', grade: '11th', title: 'Beach Rip-Current Safety Briefing', setting: 'Guanacaste Coast', roleA: 'Guide: explain red flag warning, rip current escape, and sun protection.', roleB: 'Family: eager to swim far out where waves look rough.', goal: 'Keep visitors safe without sounding rude.' },
  { id: 'rp6', grade: '11th', title: 'Earthquake Calm Evacuation', setting: 'Eco-Lodge Lobby', roleA: 'Staff: give drop-cover-hold-on cues and guide toward assembly point.', roleB: 'Tourist: startled by tremor, asking whether to grab heavy bags or run.', goal: 'Lead calm, clear English emergency instructions.' },
  { id: 'rp7', grade: '12th', title: 'Corporate MICE Headcount Jump', setting: 'Conference Sales Office', roleA: 'Planner: suggest switching U-shape → classroom style + spare HDMI.', roleB: 'Executive: announce 14 extra delegates registered overnight with laptops.', goal: 'Maintain safe capacity & confirm updated quote.' },
  { id: 'rp8', grade: '12th', title: 'Call Center Warm Transfer & Ticket', setting: 'Arenal Travel Support', roleA: 'Agent: verify ID, ask hold permission, log TC-512, brief supervisor.', roleB: 'Caller: double-charged $95 shuttle, frustrated about repeating story.', goal: 'De-escalate and perform a warm transfer.' },
  { id: 'rp9', grade: '12th', title: 'Cloud Forest & Wildlife Ethics', setting: 'Hanging Bridges Trail', roleA: 'Guide: use relative clauses to interpret quetzals/bromeliads & no-touch rule.', roleB: 'Hiker: disappointed not to see sloths yet, wants to touch colorful frog.', goal: 'Educate respectfully & suggest dawn walk.' },
  { id: 'rp10', grade: '12th', title: 'Lake Arenal & Tronadora Heritage Talk', setting: 'Scenic Overlook', roleA: 'Guide: narrate 1824 Guanacaste, 1948 peace & 1970s dam relocation.', roleB: 'Traveler: ask why Lake Arenal looks so huge and invite comparison.', goal: 'Deliver engaging 2-minute cultural story.' },
];

export interface GrammarQuickRef {
  grade: string;
  structure: string;
  formula: string;
  example: string;
}

export const GRAMMAR_CHEAT_SHEET: GrammarQuickRef[] = [
  { grade: '10th', structure: 'Polite Requests & Offers', formula: 'Would you like…? / Could I have…? / May I…?', example: 'May I confirm your check-out date and email address?' },
  { grade: '10th', structure: 'There is / There are', formula: 'There is + singular · There are + plural', example: 'There are two hammocks on the private terrace.' },
  { grade: '10th', structure: 'Going to (Event Plans)', formula: 'be + going to + base verb', example: 'The artisans are going to display ceramics at 10 a.m.' },
  { grade: '11th', structure: 'First Conditional (Eco / Refunds)', formula: 'If + present, will + base verb', example: 'If you cancel 48 hours early, we will refund 100%.' },
  { grade: '11th', structure: 'Imperatives & Safety Modals', formula: 'Stay / Walk · must / must not / should', example: 'You must stay inside the green zone during high tide.' },
  { grade: '11th', structure: 'Present Perfect (Certifications)', formula: 'has / have + past participle', example: 'Costa Rica has protected over 25% of its territory.' },
  { grade: '12th', structure: 'Passive Voice (Services)', formula: 'is / are + past participle', example: 'Express laundry is returned within four hours.' },
  { grade: '12th', structure: 'Relative Clauses (Biodiversity)', formula: 'where (place) · that / which (species/things)', example: 'Monteverde is a cloud forest where quetzals nest.' },
  { grade: '12th', structure: 'Past Simple & Continuous (History)', formula: 'while + was/were -ing, past simple', example: 'While farmers were harvesting coffee, oxcarts hauled sacks.' },
];

export const COSTA_RICA_QUICK_FACTS = [
  { label: 'IVA (Value-Added Tax)', value: '13%', note: 'Applies to lodging, tours, and commercial services.' },
  { label: 'Restaurant Service Charge', value: '10%', note: 'Included by law on sit-down dining bills in Costa Rica.' },
  { label: 'Emergency Number', value: '911', note: 'Single national line (police, ambulance, firefighters).' },
  { label: 'Main Seasons', value: 'Dry / Green', note: 'Dry: Dec–Apr · Green (lush rain showers): May–Nov.' },
  { label: 'Currency', value: 'CRC (₡)', note: 'Colón costarricense (USD widely accepted in tourism).' },
  { label: 'Key Eco-Seals', value: 'CST / BAE', note: 'Certificación de Sostenibilidad Turística & Bandera Azul.' },
];
