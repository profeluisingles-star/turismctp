export type Unit2VocabCategory = 'Procedures' | 'Foods & Drinks' | 'Menus & Diets';

export interface Unit2VocabItem {
  id: string;
  category: Unit2VocabCategory;
  en: string;
  es: string;
  example: string;
  exampleEs: string;
}

export interface Unit2MenuItem {
  id: string;
  section: 'Starters' | 'Main Courses' | 'Drinks' | 'Desserts';
  name: string;
  description: string;
  price: number;
  tags: Array<'Local Specialty' | 'Vegetarian' | 'Gluten-Free' | 'Dairy-Free'>;
}

export interface Unit2Dialogue {
  id: string;
  title: string;
  setting: string;
  lines: Array<{ speaker: string; role: 'staff' | 'guest'; text: string; es: string }>;
}

export interface Unit2QuizItem {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Unit2SimItem {
  id: string;
  context: string;
  guestLine: string;
  options: Array<{ label: string; feedback: string; isCorrect: boolean }>;
}

export interface Unit2MenuComparison {
  format: string;
  pricing: string;
  bestFor: string;
  keyFeature: string;
}

export interface Unit2ReadingQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
}

export const UNIT2_VOCAB: Unit2VocabItem[] = [
  // Procedures & Equipment (12)
  { id: 'u2-p0', category: 'Procedures', en: 'table setting', es: 'montaje de mesa', example: 'Check each table setting before opening at noon.', exampleEs: 'Revise cada montaje de mesa antes de abrir al mediodía.' },
  { id: 'u2-p1', category: 'Procedures', en: 'cutlery', es: 'cubiertos', example: 'Place clean cutlery on the napkin beside the plate.', exampleEs: 'Coloque los cubiertos limpios sobre la servilleta.' },
  { id: 'u2-p2', category: 'Procedures', en: 'napkin', es: 'servilleta', example: 'Here is an extra cloth napkin for your table.', exampleEs: 'Aquí tiene una servilleta de tela adicional.' },
  { id: 'u2-p3', category: 'Procedures', en: 'serving tray', es: 'bandeja de servicio', example: 'Carry cold drinks steadily on the serving tray.', exampleEs: 'Lleve las bebidas frías con firmeza en la bandeja.' },
  { id: 'u2-p4', category: 'Procedures', en: 'side plate', es: 'plato auxiliar / de pan', example: 'Set the side plate to the left of the fork.', exampleEs: 'Coloque el plato auxiliar a la izquierda del tenedor.' },
  { id: 'u2-p5', category: 'Procedures', en: 'order pad', es: 'libreta de pedidos', example: 'Confirm every allergy note on your order pad.', exampleEs: 'Confirme cada nota de alergia en su libreta de pedidos.' },
  { id: 'u2-p6', category: 'Procedures', en: 'seat guests', es: 'acomodar a los clientes', example: 'I will be happy to seat guests on the lake terrace.', exampleEs: 'Con gusto acomodaré a los clientes en la terraza.' },
  { id: 'u2-p7', category: 'Procedures', en: 'refill', es: 'rellenar / volver a servir', example: 'Would you like a refill of your iced coffee?', exampleEs: '¿Le gustaría que le rellene su café frío?' },
  { id: 'u2-p8', category: 'Procedures', en: 'clear the table', es: 'retirar los platos', example: 'Wait until everyone finishes before you clear the table.', exampleEs: 'Espere a que todos terminen antes de retirar los platos.' },
  { id: 'u2-p9', category: 'Procedures', en: 'service charge', es: 'impuesto de servicio (10%)', example: 'In Costa Rica, a 10% service charge is included.', exampleEs: 'En Costa Rica se incluye un 10% de servicio.' },
  { id: 'u2-p10', category: 'Procedures', en: 'split the bill', es: 'dividir la cuenta', example: 'Sure, we can split the bill into two cards.', exampleEs: 'Claro, podemos dividir la cuenta en dos tarjetas.' },
  { id: 'u2-p11', category: 'Procedures', en: 'kitchen pass', es: 'pase de cocina', example: 'Hot plates wait under the lamp at the kitchen pass.', exampleEs: 'Los platos calientes esperan en el pase de cocina.' },

  // Foods, Drinks & CR Cuisine (12)
  { id: 'u2-f0', category: 'Foods & Drinks', en: 'casado', es: 'casado típico', example: 'Our casado includes rice, beans, plantains, salad, and fish.', exampleEs: 'Nuestro casado incluye arroz, frijoles, plátano, ensalada y pescado.' },
  { id: 'u2-f1', category: 'Foods & Drinks', en: 'gallo pinto', es: 'gallo pinto', example: 'Breakfast features warm gallo pinto with fresh eggs.', exampleEs: 'El desayuno incluye gallo pinto caliente con huevos frescos.' },
  { id: 'u2-f2', category: 'Foods & Drinks', en: 'patacones', es: 'patacones (plátano verde frito)', example: 'Crispy patacones are served with mashed black beans.', exampleEs: 'Los patacones crujientes se sirven con frijoles molidos.' },
  { id: 'u2-f3', category: 'Foods & Drinks', en: 'ceviche', es: 'ceviche', example: 'The lime-cured fish ceviche is refreshing at lunch.', exampleEs: 'El ceviche de pescado en limón es refrescante.' },
  { id: 'u2-f4', category: 'Foods & Drinks', en: 'fresco natural', es: 'fresco natural de fruta', example: 'Today our fresco natural is passionfruit or guanabana.', exampleEs: 'Hoy nuestro fresco natural es de maracuyá o guanábana.' },
  { id: 'u2-f5', category: 'Foods & Drinks', en: 'agua dulce', es: 'agua dulce', example: 'Would you like warm agua dulce brewed from sugarcane?', exampleEs: '¿Le gustaría agua dulce caliente de tapa de dulce?' },
  { id: 'u2-f6', category: 'Foods & Drinks', en: 'grilled', es: 'a la parrilla / plancha', example: 'We recommend the grilled lake tilapia with herbs.', exampleEs: 'Recomendamos la tilapia del lago a la plancha con hierbas.' },
  { id: 'u2-f7', category: 'Foods & Drinks', en: 'steamed', es: 'al vapor', example: 'Seasonal vegetables can be prepared steamed.', exampleEs: 'Los vegetales de temporada pueden prepararse al vapor.' },
  { id: 'u2-f8', category: 'Foods & Drinks', en: 'sweet plantains', es: 'plátanos maduros', example: 'Caramelized sweet plantains balance savory beans.', exampleEs: 'Los plátanos maduros equilibran el sabor de los frijoles.' },
  { id: 'u2-f9', category: 'Foods & Drinks', en: 'house dressing', es: 'aderezo de la casa', example: 'Our salad uses a light mango house dressing.', exampleEs: 'Nuestra ensalada lleva un aderezo ligero de mango.' },
  { id: 'u2-f10', category: 'Foods & Drinks', en: 'chorreado coffee', es: 'café chorreado', example: 'Local Tilarán coffee is brewed fresh using a chorreador.', exampleEs: 'El café local de Tilarán se prepara en chorreador.' },
  { id: 'u2-f11', category: 'Foods & Drinks', en: 'tres leches', es: 'pastel tres leches', example: 'Tres leches cake is our most requested dessert.', exampleEs: 'El pastel tres leches es nuestro postre más pedido.' },

  // Menus & Dietary Needs (12)
  { id: 'u2-m0', category: 'Menus & Diets', en: 'à la carte', es: 'a la carta', example: 'Each dish is priced separately on our à la carte menu.', exampleEs: 'Cada plato tiene precio separado en nuestro menú a la carta.' },
  { id: 'u2-m1', category: 'Menus & Diets', en: 'table d’hôte', es: 'menú fijo del día', example: 'Our table d’hôte offers starter, main, and drink for $18.', exampleEs: 'El menú fijo ofrece entrada, plato fuerte y bebida por $18.' },
  { id: 'u2-m2', category: 'Menus & Diets', en: 'buffet', es: 'bufé', example: 'Sunday lunch is served as a traditional buffet.', exampleEs: 'El almuerzo del domingo se sirve como bufé típico.' },
  { id: 'u2-m3', category: 'Menus & Diets', en: 'kids menu', es: 'menú infantil', example: 'Smaller portions are available on our kids menu.', exampleEs: 'Hay porciones pequeñas en nuestro menú infantil.' },
  { id: 'u2-m4', category: 'Menus & Diets', en: 'gluten-free', es: 'libre de gluten', example: 'Corn tortillas make our gallo pinto naturally gluten-free.', exampleEs: 'Las tortillas de maíz hacen el gallo pinto libre de gluten.' },
  { id: 'u2-m5', category: 'Menus & Diets', en: 'vegetarian', es: 'vegetariano', example: 'We offer a vegetarian casado with avocado and cheese.', exampleEs: 'Ofrecemos casado vegetariano con aguacate y queso.' },
  { id: 'u2-m6', category: 'Menus & Diets', en: 'dairy-free', es: 'sin lácteos', example: 'We can cook that without butter so it is dairy-free.', exampleEs: 'Podemos cocinarlo sin mantequilla para que sea sin lácteos.' },
  { id: 'u2-m7', category: 'Menus & Diets', en: 'nut allergy', es: 'alergia a frutos secos', example: 'Thank you for letting us know about your nut allergy.', exampleEs: 'Gracias por avisarnos sobre su alergia a frutos secos.' },
  { id: 'u2-m8', category: 'Menus & Diets', en: 'daily special', es: 'especial del día', example: 'Today’s daily special is grilled sea bass with mango salsa.', exampleEs: 'El especial del día es corvina a la plancha con salsa de mango.' },
  { id: 'u2-m9', category: 'Menus & Diets', en: 'portion size', es: 'tamaño de porción', example: 'That starter is a generous portion size for sharing.', exampleEs: 'Esa entrada tiene un tamaño generoso para compartir.' },
  { id: 'u2-m10', category: 'Menus & Diets', en: 'beverage list', es: 'carta de bebidas', example: 'Fresh juices and coffee appear on the beverage list.', exampleEs: 'Los jugos frescos y el café aparecen en la carta de bebidas.' },
  { id: 'u2-m11', category: 'Menus & Diets', en: 'seasonal ingredients', es: 'ingredientes de temporada', example: 'We buy seasonal ingredients from local Tronadora farms.', exampleEs: 'Compramos ingredientes de temporada de fincas locales.' },

  // Textures, Mixtures & Cooking Effects (12 — Official MEP Topics 5 & 6)
  { id: 'u2-t0', category: 'Foods & Drinks', en: 'crispy', es: 'crujiente', example: 'Fry green plantains twice so the patacones stay crispy.', exampleEs: 'Fría los plátanos dos veces para que queden crujientes.' },
  { id: 'u2-t1', category: 'Foods & Drinks', en: 'creamy', es: 'cremoso', example: 'Blending avocado with lime creates a creamy dressing.', exampleEs: 'Licuar aguacate con limón crea un aderezo cremoso.' },
  { id: 'u2-t2', category: 'Foods & Drinks', en: 'tender', es: 'tierno / suave', example: 'Slow-cooking keeps the beef tender and juicy.', exampleEs: 'La cocción lenta mantiene la carne tierna y jugosa.' },
  { id: 'u2-t3', category: 'Foods & Drinks', en: 'savory', es: 'salado / sabroso', example: 'Gallo pinto has a savory flavor from garlic and culantro.', exampleEs: 'El gallo pinto tiene un sabor sabroso por el ajo y culantro.' },
  { id: 'u2-t4', category: 'Foods & Drinks', en: 'marinade', es: 'marinado / adobo', example: 'Citrus marinade softens the white fish and adds freshness.', exampleEs: 'El marinado cítrico suaviza el pescado y da frescura.' },
  { id: 'u2-t5', category: 'Foods & Drinks', en: 'garnish', es: 'guarnición / adorno', example: 'Add fresh cilantro as a colorful garnish before serving.', exampleEs: 'Agregue cilantro fresco como adorno antes de servir.' },
  { id: 'u2-p12', category: 'Procedures', en: 'confirm the order', es: 'confirmar el pedido', example: 'Always read back and confirm the order before leaving.', exampleEs: 'Siempre repita y confirme el pedido antes de retirarse.' },
  { id: 'u2-p13', category: 'Procedures', en: 'serving tongs', es: 'pinzas de servicio', example: 'Use clean serving tongs for bread and salad items.', exampleEs: 'Use pinzas limpias para servir pan y ensalada.' },
  { id: 'u2-p14', category: 'Procedures', en: 'cross-contamination', es: 'contaminación cruzada', example: 'Separate cutting boards prevent allergen cross-contamination.', exampleEs: 'Tablas separadas evitan la contaminación cruzada.' },
  { id: 'u2-m12', category: 'Menus & Diets', en: 'tasting menu', es: 'menú de degustación', example: 'Our five-course tasting menu pairs coffee with local desserts.', exampleEs: 'El menú de degustación combina café con postres locales.' },
  { id: 'u2-m13', category: 'Menus & Diets', en: 'combo meal', es: 'combo / plato combinado', example: 'The lunch combo meal includes a main dish and fresco natural.', exampleEs: 'El combo de almuerzo incluye plato fuerte y fresco natural.' },
  { id: 'u2-m14', category: 'Menus & Diets', en: 'spicy / mild', es: 'picante / suave', example: 'Our salsa lizano is mild, while chile panameño is spicy.', exampleEs: 'La salsa lizano es suave y el chile panameño es picante.' },
];

export const UNIT2_MENU: Unit2MenuItem[] = [
  { id: 'm1', section: 'Starters', name: 'Crispy Patacones & Black Beans', description: 'Twice-fried green plantains with seasoned mashed black beans and fresh pico de gallo.', price: 7, tags: ['Local Specialty', 'Vegetarian', 'Gluten-Free', 'Dairy-Free'] },
  { id: 'm2', section: 'Starters', name: 'Tropical Fish Ceviche', description: 'Fresh local white fish cured in lime juice with cilantro, red onion, and sweet pepper.', price: 9, tags: ['Local Specialty', 'Gluten-Free', 'Dairy-Free'] },
  { id: 'm3', section: 'Main Courses', name: 'Casado Lake Breeze', description: 'Grilled tilapia fillet with rice, black beans, sweet plantains, cabbage slaw, and mango salad.', price: 14, tags: ['Local Specialty', 'Gluten-Free', 'Dairy-Free'] },
  { id: 'm4', section: 'Main Courses', name: 'Vegetarian Harvest Casado', description: 'Sautéed seasonal vegetables, fresh avocado, rice, black beans, and sweet plantains.', price: 12, tags: ['Vegetarian', 'Gluten-Free', 'Dairy-Free'] },
  { id: 'm5', section: 'Main Courses', name: 'Arroz con Pollo', description: 'Traditional saffron rice with shredded chicken, garden peas, carrots, and house salad.', price: 13, tags: ['Local Specialty', 'Gluten-Free', 'Dairy-Free'] },
  { id: 'm6', section: 'Drinks', name: 'Fresco Natural (Passionfruit)', description: 'Freshly blended Costa Rican maracuyá juice served cold with ice and purified water.', price: 4, tags: ['Local Specialty', 'Vegetarian', 'Gluten-Free', 'Dairy-Free'] },
  { id: 'm7', section: 'Drinks', name: 'Tilarán Chorreado Coffee', description: 'Single-origin highland roast brewed table-side in a traditional cloth filter.', price: 3.5, tags: ['Local Specialty', 'Vegetarian', 'Gluten-Free', 'Dairy-Free'] },
  { id: 'm8', section: 'Desserts', name: 'Tres Leches Cake', description: 'Soft sponge cake soaked in three sweet milks topped with whipped cream and cinnamon.', price: 6, tags: ['Local Specialty', 'Vegetarian'] },
  { id: 'm9', section: 'Desserts', name: 'Fresh Tropical Fruit Bowl', description: 'Chilled pineapple, papaya, watermelon, and ripe mango with lime zest.', price: 5, tags: ['Vegetarian', 'Gluten-Free', 'Dairy-Free'] },
];

export const UNIT2_DIALOGUES: Unit2Dialogue[] = [
  {
    id: 'seating',
    title: 'Welcoming, Seating & Menu Presentation',
    setting: 'Fogón Tronadora · Host & Server',
    lines: [
      { speaker: 'Server', role: 'staff', text: 'Good afternoon! Welcome to Fogón Tronadora. Right this way to your table by the terrace.', es: '¡Buenas tardes! Bienvenidos a Fogón Tronadora. Por aquí hacia su mesa en la terraza.' },
      { speaker: 'Guest', role: 'guest', text: 'Thank you, the view of the hills is lovely.', es: 'Gracias, la vista a las colinas es hermosa.' },
      { speaker: 'Server', role: 'staff', text: 'Here are our lunch menus. Would you like to start with water or a fresh tropical juice?', es: 'Aquí tienen nuestros menús de almuerzo. ¿Les gustaría comenzar con agua o un jugo natural?' },
      { speaker: 'Guest', role: 'guest', text: 'Two passionfruit juices, please. Could you also tell us today’s daily special?', es: 'Dos frescos de maracuyá, por favor. ¿Podría decirnos cuál es el especial del día?' },
      { speaker: 'Server', role: 'staff', text: 'Certainly! Our special is grilled lake tilapia served with rice, black beans, sweet plantains, and mango salad.', es: '¡Con gusto! Nuestro especial es tilapia del lago a la plancha con arroz, frijoles, maduros y ensalada de mango.' },
    ],
  },
  {
    id: 'dietary',
    title: 'Dietary Restrictions & Billing',
    setting: 'Dinner Service · Allergy Check',
    lines: [
      { speaker: 'Guest', role: 'guest', text: 'Excuse me, I have a gluten allergy. Is the gallo pinto safe for me?', es: 'Disculpe, tengo alergia al gluten. ¿El gallo pinto es seguro para mí?' },
      { speaker: 'Server', role: 'staff', text: 'Yes, it is naturally gluten-free, and we serve it with corn tortillas. I will also alert the chef directly.', es: 'Sí, es naturalmente libre de gluten y lo servimos con tortillas de maíz. Además avisaré directamente al chef.' },
      { speaker: 'Guest', role: 'guest', text: 'Thank you so much. Also, could we split the bill when we finish?', es: 'Muchas gracias. Además, ¿podremos dividir la cuenta al terminar?' },
      { speaker: 'Server', role: 'staff', text: 'Of course! Just remember that in Costa Rica a 10% service charge is included on the final bill.', es: '¡Por supuesto! Solo recuerde que en Costa Rica se incluye el 10% de servicio en la cuenta final.' },
    ],
  },
  {
    id: 'menu-compare',
    title: 'Comparing Menus & Describing Textures',
    setting: 'Tour Group Lunch · Menu Options',
    lines: [
      { speaker: 'Guest', role: 'guest', text: 'What is the difference between your à la carte menu and the table d’hôte?', es: '¿Cuál es la diferencia entre el menú a la carta y el menú fijo?' },
      { speaker: 'Server', role: 'staff', text: 'On the à la carte menu every dish is priced separately. Our table d’hôte offers a starter, main, and drink for one fixed price of $18.', es: 'En el menú a la carta cada plato se paga aparte. El menú fijo incluye entrada, plato fuerte y bebida por $18.' },
      { speaker: 'Guest', role: 'guest', text: 'How would you describe the texture of the patacones and ceviche?', es: '¿Cómo describiría la textura de los patacones y el ceviche?' },
      { speaker: 'Server', role: 'staff', text: 'The patacones are crispy outside and tender inside. Because the fish is marinated in fresh lime juice, the ceviche tastes bright and refreshing.', es: 'Los patacones son crujientes por fuera y suaves por dentro. Como el pescado se marina en limón, el ceviche sabe fresco.' },
    ],
  },
];

export const UNIT2_QUIZ: Unit2QuizItem[] = [
  { id: 'u2q-1', category: 'Procedures', prompt: 'What should a server do before opening the restaurant?', options: ['Clear the tables only after midnight', 'Check each table setting and cutlery', 'Skip reading the daily specials'], answerIndex: 1, explanation: 'Inspecting table settings, napkins, and cutlery ensures smooth guest arrival.' },
  { id: 'u2q-2', category: 'Costa Rican Cuisine', prompt: 'Which traditional lunch dish combines rice, black beans, plantains, salad, and a protein?', options: ['Tres leches', 'Casado', 'Agua dulce'], answerIndex: 1, explanation: 'A casado is the signature balanced Costa Rican lunch plate.' },
  { id: 'u2q-3', category: 'Menus', prompt: 'On an à la carte menu, how are dishes priced?', options: ['One fixed price for everything', 'Each dish has its own separate price', 'Only drinks have prices'], answerIndex: 1, explanation: 'À la carte means every item is ordered and priced individually.' },
  { id: 'u2q-4', category: 'Dietary Needs', prompt: 'A guest cannot eat wheat or barley. Which label should they look for?', options: ['Dairy-free', 'Gluten-free', 'Extra spicy'], answerIndex: 1, explanation: 'Gluten-free dishes avoid wheat, barley, and rye.' },
  { id: 'u2q-5', category: 'Billing', prompt: 'In Costa Rica, what standard charge appears on restaurant bills?', options: ['10% service charge', '30% luxury tax', 'Mandatory $20 seating fee'], answerIndex: 0, explanation: 'Costa Rican restaurants include a 10% service charge (ley de propina) on the check.' },
  { id: 'u2q-6', category: 'Equipment', prompt: 'Which item helps a server carry multiple cold glasses safely?', options: ['Serving tray', 'Side plate', 'Order pad'], answerIndex: 0, explanation: 'A balanced serving tray prevents spills while delivering drinks.' },
  { id: 'u2q-7', category: 'Beverages', prompt: 'What is “chorreado” coffee brewed with?', options: ['A traditional cloth filter', 'A microwave cup', 'Cold soda water'], answerIndex: 0, explanation: 'A chorreador uses a wooden stand and reusable cloth filter sock.' },
  { id: 'u2q-8', category: 'Service Etiquette', prompt: 'When should you clear a guest’s main course plate?', options: ['As soon as one bite is left', 'Once guests have finished eating', 'While they are still chewing'], answerIndex: 1, explanation: 'Wait politely until everyone finishes before clearing plates.' },
  { id: 'u2q-9', category: 'Textures', prompt: 'Why do servers fry green plantains twice for patacones?', options: ['So they become crispy on the outside', 'To freeze them immediately', 'To make them taste like milk'], answerIndex: 0, explanation: 'Twice-frying creates the classic crispy exterior and tender center.' },
  { id: 'u2q-10', category: 'Menu Comparison', prompt: 'How does a table d’hôte menu differ from à la carte?', options: ['It bundles courses for one fixed price', 'It only serves desserts', 'It has no drinks'], answerIndex: 0, explanation: 'Table d’hôte sets one combined price for a fixed group of courses.' },
  { id: 'u2q-11', category: 'Food Safety', prompt: 'What prevents allergen cross-contamination in the kitchen?', options: ['Using separate clean cutting boards and tongs', 'Mixing every sauce together', 'Skipping order notes'], answerIndex: 0, explanation: 'Dedicated utensils and clean boards keep allergic guests safe.' },
  { id: 'u2q-12', category: 'Mixtures & Cause/Effect', prompt: 'What happens when fresh fish is placed in lime juice marinade for ceviche?', options: ['The citrus acid cures the fish and adds bright flavor', 'It turns into ice cream', 'It removes all flavor'], answerIndex: 0, explanation: 'Citrus acidity naturally firms and flavors white fish for ceviche.' },
];

export const UNIT2_SIMS: Unit2SimItem[] = [
  {
    id: 'u2s-1',
    context: 'Allergy Alert',
    guestLine: '“I am severely allergic to peanuts. Does the mango salad dressing contain nuts?”',
    options: [
      { label: 'Probably not, you should be fine.', feedback: 'Unsafe — never guess about severe food allergies.', isCorrect: false },
      { label: 'Let me double-check every ingredient with our chef right away before you order.', feedback: 'Correct: always confirm allergies directly with the kitchen.', isCorrect: true },
      { label: 'Just pick around them if you see any.', feedback: 'Dangerous and unprofessional hospitality practice.', isCorrect: false },
    ],
  },
  {
    id: 'u2s-2',
    context: 'Local Recommendation',
    guestLine: '“We want to try something authentically Costa Rican for lunch. What do you suggest?”',
    options: [
      { label: 'I recommend our Casado Lake Breeze — grilled tilapia with rice, beans, sweet plantains, and mango salad.', feedback: 'Correct: enthusiastic, descriptive, and highlights local ingredients.', isCorrect: true },
      { label: 'We have food on page 2.', feedback: 'Unfriendly and misses the chance to guide the guest.', isCorrect: false },
      { label: 'Just order French fries.', feedback: 'Ignores the guest’s interest in local culture.', isCorrect: false },
    ],
  },
  {
    id: 'u2s-3',
    context: 'Presenting the Check',
    guestLine: '“Could we pay separately by card, please?”',
    options: [
      { label: 'No, that is too much work.', feedback: 'Rude and unhelpful.', isCorrect: false },
      { label: 'Certainly! I will split the bill for you and bring the card reader in a moment.', feedback: 'Correct: accommodating, polite, and clear.', isCorrect: true },
      { label: 'Only cash from one person.', feedback: 'Creates unnecessary friction without offering a solution.', isCorrect: false },
    ],
  },
];

export const UNIT2_MENU_COMPARISON: Unit2MenuComparison[] = [
  { format: 'À la carte', pricing: 'Individual price per dish', bestFor: 'Flexible dining & solo guests', keyFeature: 'Largest freedom to customize starters, mains & sides' },
  { format: 'Table d’hôte (Set)', pricing: 'One fixed bundled price', bestFor: 'Tour groups & business lunches', keyFeature: 'Fast kitchen timing with starter + main + drink' },
  { format: 'Buffet', pricing: 'Single per-person entry fee', bestFor: 'Families & Sunday events', keyFeature: 'Self-service variety of hot and cold dishes' },
  { format: 'Tasting Menu', pricing: 'Fixed chef-curated price', bestFor: 'Food & gastronomy travelers', keyFeature: 'Small sample courses showcasing local ingredients' },
  { format: 'Kids Menu', pricing: 'Lower child portion price', bestFor: 'Visiting families', keyFeature: 'Mild flavors and smaller balanced portions' },
];

export const UNIT2_READING = {
  title: 'From Lake to Table: Rural Gastronomy in Tronadora',
  passage:
    'At Fogón Tronadora, every lunch begins at dawn with local farmers from the Tilarán highlands. Fresh tilapia arrives from sustainable Lake Arenal ponds, while green plantains, red peppers, and aromatic culantro are harvested a few kilometers away. Before opening at noon, servers inspect table settings, confirm allergen notes on the order pad, and review today’s set menu alongside à la carte choices. When visitors ask for authentic Costa Rican flavors, staff describe textures clearly—crispy patacones, tender grilled fish, and creamy mango dressing—because clear details help guests choose confidently. Every dish prepared with fresh seasonal ingredients supports local families and reduces transport emissions.',
  questions: [
    {
      id: 'u2r-1',
      prompt: 'Where does Fogón Tronadora source its tilapia and produce?',
      options: ['Imported frozen from another continent', 'From Lake Arenal ponds and local Tilarán farms', 'From airport vending machines'],
      answerIndex: 1,
    },
    {
      id: 'u2r-2',
      prompt: 'Why do servers describe textures like crispy, tender, and creamy?',
      options: ['To help guests choose dishes confidently', 'To hide the price of the menu', 'To shorten the dinner hour'],
      answerIndex: 0,
    },
    {
      id: 'u2r-3',
      prompt: 'What is one positive effect of using seasonal local ingredients?',
      options: ['It increases transport emissions', 'It supports local families and lowers transport emissions', 'It stops farmers from working'],
      answerIndex: 1,
    },
  ] as Unit2ReadingQuestion[],
};
