import { EXTENDED_IMAGES } from './curriculum';
import { GRADE12_U1_SUBTOPICS } from './grade12SubtopicsU1';
import { GRADE12_U2_SUBTOPICS } from './grade12SubtopicsU2';
import type { ExtendedSubtopicData } from './unit2SubtopicsData';

export const GRADE12_U3_SUBTOPICS: Record<'t24' | 't25' | 't26', ExtendedSubtopicData> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 3 · 3.1 ECOSYSTEMS, HABITATS, FLORA & FAUNA (10 H · MAY W4–JUN W1)
  // ═══════════════════════════════════════════════════════════════════════════
  t24: {
    id: 't24',
    grade: 12,
    unitId: 'g12-u3',
    unitNumber: 3,
    prefix: 'g12t24',
    number: '3.1',
    hours: 10,
    pacing: 'MAY W4–JUN W1',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Ecosystems & Wildlife',
    title: 'Ecosystems, Habitats, Flora and Fauna',
    titleEs: 'Ecosistemas, Hábitats, Flora y Fauna',
    subtitle:
      'Interpret Costa Rica’s rainforests, cloud forests, dry forests, and marine habitats, describing endemic flora, iconic wildlife, and ecological connections.',
    image: EXTENDED_IMAGES.grade12Biodiversity,
    imageAlt: 'Suspension bridge crossing lush Costa Rican cloud forest canopy',
    achievements: [
      'Students describe places, animals, events, flora, causes and effects.',
      'Students use variety communication exchanges to solve a problem.',
      'Students choose a variety of possible alternatives to suit a demand / a complaint / an inquiry.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'Costa Rica’s Four Main Life Zones',
        focus: 'Hours 1–4: Tropical rainforest, cloud forest, dry forest, and coastal/marine ecosystems — climate, layers, and plant adaptations.',
        activity: 'Master the 18 biodiversity terms, play Memory Match, and guide habitats in the Life Zone & Species Interpreter Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Flora, Fauna & Eco-Relationships',
        focus: 'Hours 5–8: Resplendent quetzal, sloths, scarlet macaws, orchids, bromeliads, pollination, symbiosis, and seasonal spotting alternatives.',
        activity: 'Role-play both nature-walk dialogues, read the 6% biodiversity passage, and complete Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: '3-Minute Spotter Talk & Assessment',
        focus: 'Hours 9–10: Answering wildlife inquiries when animals hide and delivering an engaging nature-guide talk.',
        activity: 'Finish the 8-question Quiz, 3 Simulations, Spotter Guide Writing task, and export your 10h Report.',
      },
    ],
    grammarTitle: 'Relative Clauses (which / that / where)',
    grammarRule:
      'Connect habitats and species naturally using “where” for places and “that / which” for animals, plants, and features.',
    grammarExamples: [
      'Monteverde is a misty cloud forest where orchids and resplendent quetzals thrive.',
      'The three-toed sloth is a gentle mammal that spends most of its life in the canopy.',
      'Bromeliads are epiphytes which collect rainwater inside their leaves for tiny tree frogs.',
    ],
    vocabCategories: ['Ecosystems & Layers', 'Iconic Fauna', 'Flora & Ecology'],
    vocab: [
      { id: 'g12t24-0', category: 'Ecosystems & Layers', en: 'cloud forest', es: 'bosque nuboso', example: 'Constant mist cools trees in the Monteverde cloud forest.', exampleEs: 'La neblina constante refresca el bosque nuboso.' },
      { id: 'g12t24-1', category: 'Ecosystems & Layers', en: 'tropical dry forest', es: 'bosque seco tropical', example: 'Guanacaste protects rare Central American tropical dry forest.', exampleEs: 'Guanacaste protege bosque seco tropical único.' },
      { id: 'g12t24-2', category: 'Ecosystems & Layers', en: 'canopy', es: 'dosel del bosque', example: 'Hanging bridges let travelers observe wildlife in the canopy.', exampleEs: 'Los puentes colgantes permiten observar vida en el dosel.' },
      { id: 'g12t24-3', category: 'Ecosystems & Layers', en: 'understory', es: 'sotobosque', example: 'Red-eyed tree frogs hide in the shaded understory.', exampleEs: 'Las ranas de ojos rojos descansan en el sotobosque.' },
      { id: 'g12t24-4', category: 'Ecosystems & Layers', en: 'mangrove', es: 'manglar', example: 'Coastal mangroves shelter baby fish and filter saltwater.', exampleEs: 'Los manglares protegen crías de peces y filtran agua.' },
      { id: 'g12t24-5', category: 'Ecosystems & Layers', en: 'biodiversity', es: 'biodiversidad', example: 'Costa Rica hosts nearly six percent of global biodiversity.', exampleEs: 'Costa Rica alberga casi el 6% de la biodiversidad mundial.' },
      { id: 'g12t24-6', category: 'Iconic Fauna', en: 'resplendent quetzal', es: 'quetzal resplandeciente', example: 'Watch quietly for the resplendent quetzal near wild avocados.', exampleEs: 'Busque en silencio al quetzal cerca del aguacatillo.' },
      { id: 'g12t24-7', category: 'Iconic Fauna', en: 'sloth', es: 'perezoso', example: 'Two-toed and three-toed sloths camouflage well in branches.', exampleEs: 'Los perezosos se camuflan muy bien entre las ramas.' },
      { id: 'g12t24-8', category: 'Iconic Fauna', en: 'scarlet macaw', es: 'lapa roja', example: 'Pair-bonded scarlet macaws fly loudly above Carara.', exampleEs: 'Las lapas rojas vuelan en pareja sobre Carara.' },
      { id: 'g12t24-9', category: 'Iconic Fauna', en: 'howler monkey', es: 'mono congo / aullador', example: 'You can hear a howler monkey echoing across Lake Arenal.', exampleEs: 'El mono congo se escucha resonar sobre el lago.' },
      { id: 'g12t24-10', category: 'Iconic Fauna', en: 'keel-billed toucan', es: 'tucán pico iris', example: 'The keel-billed toucan tosses ripe fruit with its bright beak.', exampleEs: 'El tucán pico iris lanza fruta madura con su pico.' },
      { id: 'g12t24-11', category: 'Iconic Fauna', en: 'endemic', es: 'endémico', example: 'An endemic species lives naturally nowhere else on Earth.', exampleEs: 'Una especie endémica vive solo en una región específica.' },
      { id: 'g12t24-12', category: 'Flora & Ecology', en: 'bromeliad', es: 'bromelia', example: 'Each bromeliad forms a miniature aerial pond for tadpoles.', exampleEs: 'Cada bromelia forma un mini estanque para renacuajos.' },
      { id: 'g12t24-13', category: 'Flora & Ecology', en: 'epiphyte', es: 'planta epífita', example: 'An epiphyte grows on branches without harming the host tree.', exampleEs: 'Una epífita crece en ramas sin dañar el árbol.' },
      { id: 'g12t24-14', category: 'Flora & Ecology', en: 'guaria morada', es: 'guaria morada', example: 'La guaria morada orchid is Costa Rica’s national flower.', exampleEs: 'La guaria morada es la flor nacional de Costa Rica.' },
      { id: 'g12t24-15', category: 'Flora & Ecology', en: 'pollination', es: 'polinización', example: 'Hummingbirds and bats drive tropical forest pollination.', exampleEs: 'Colibríes y murciélagos impulsan la polinización.' },
      { id: 'g12t24-16', category: 'Flora & Ecology', en: 'habitat', es: 'hábitat', example: 'Protecting native trees restores vital wildlife habitat.', exampleEs: 'Proteger árboles nativos restaura el hábitat.' },
      { id: 'g12t24-17', category: 'Flora & Ecology', en: 'food web', es: 'red trófica', example: 'Every frog, insect, and orchid connects inside the food web.', exampleEs: 'Cada rana, insecto y orquídea integra la red trófica.' },
    ],
    dialogues: [
      {
        id: 'g12t24-d1',
        title: 'Cloud Forest Suspension Bridge Interpretation',
        setting: 'Monteverde / Arenal Hanging Bridges Trail',
        lines: [
          { speaker: 'Guide', role: 'staff', text: 'Look right into the canopy above this bridge. That is a bromeliad — an epiphyte that catches rainwater without harming the tree.', es: 'Miren al dosel sobre el puente. Esa es una bromelia — una epífita que recoge lluvia sin dañar el árbol.' },
          { speaker: 'Tourist', role: 'guest', text: 'Why are tiny frogs living inside the plant leaves?', es: '¿Por qué viven ranitas dentro de las hojas?' },
          { speaker: 'Guide', role: 'staff', text: 'The collected water forms a safe mini-pond where tadpoles grow, far above predators on the forest floor. That is a classic rainforest relationship.', es: 'El agua acumulada forma un mini estanque seguro donde crecen renacuajos, lejos de depredadores del suelo.' },
          { speaker: 'Tourist', role: 'guest', text: 'Amazing! Can we also spot a resplendent quetzal here?', es: '¡Asombroso! ¿También podemos ver un quetzal aquí?' },
          { speaker: 'Guide', role: 'staff', text: 'Because wild avocados ripen best between February and June, quetzals are easiest to spot then — keep binoculars ready near the upper ridges!', es: 'Como los aguacatillos maduran mejor de febrero a junio, es más fácil verlos entonces — ¡tengan binoculares listos!' },
        ],
      },
      {
        id: 'g12t24-d2',
        title: 'When Wildlife Hides — Smart Alternatives',
        setting: 'Arenal Nature Trail',
        lines: [
          { speaker: 'Tourist', role: 'guest', text: 'We walked for an hour and have not seen a sloth or toucan yet — we are disappointed.', es: 'Caminamos una hora sin ver perezosos ni tucanes — estamos decepcionados.' },
          { speaker: 'Guide', role: 'staff', text: 'Wild animals move freely and hide during warm midday hours. As an alternative, let us scan the lower understory for leafcutter ants, poison-dart frogs, and guaria morada orchids right now.', es: 'La fauna silvestre se mueve libre y se oculta al mediodía. Como alternativa busquemos en el sotobosque hormigas zompopas, ranas y guaria morada.' },
          { speaker: 'Tourist', role: 'guest', text: 'And what about seeing larger mammals?', es: '¿Y para ver mamíferos más grandes?' },
          { speaker: 'Guide', role: 'staff', text: 'Our dawn walk at six a.m. or dusk night walk catches howler monkeys, sloths, and frogs when they are most active.', es: 'La caminata a las 6 a.m. o el tour nocturno muestra monos, perezosos y ranas cuando están más activos.' },
        ],
      },
    ],
    reading: {
      title: 'Why Small Costa Rica Holds Extraordinary Biodiversity',
      passage:
        'Although Costa Rica covers only 0.03% of Earth’s land surface, it shelters roughly 6% of the world’s known biodiversity. Two key reasons explain this wealth: first, the country acts as a biological land bridge linking North and South American wildlife; second, steep mountain ranges and two coastlines create dramatically different life zones within short drives. A traveler can wake up in cool cloud forests where quetzals nest, drive past active volcanic rainforests with howler monkeys and sloths, and reach Guanacaste’s tropical dry forest or coastal mangroves by sunset.',
      questions: [
        { id: 'g12t24r-1', prompt: 'Approximately what share of global biodiversity lives in Costa Rica?', options: ['About 6%', 'About 60%', 'Less than 0.01%'], answerIndex: 0 },
        { id: 'g12t24r-2', prompt: 'Which geographic role helped mix species from two continents?', options: ['Acting as a land bridge between North & South America', 'Being covered in glaciers', 'Having no mountains'], answerIndex: 0 },
        { id: 'g12t24r-3', prompt: 'What allows so many life zones inside one small country?', options: ['Steep mountains and two coastlines', 'One flat desert', 'Year-round snow'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t24q-1', category: 'Ecosystems', prompt: 'Which misty high-elevation habitat is home to resplendent quetzals?', options: ['Cloud forest', 'Coral reef', 'Desert dune'], answerIndex: 0, explanation: 'Quetzals nest and feed in cool mountain cloud forests.' },
      { id: 'g12t24q-2', category: 'Ecology', prompt: 'A plant that grows on tree branches without harming the host is an:', options: ['Epiphyte', 'Parasite only', 'Predator'], answerIndex: 0, explanation: 'Orchids and bromeliads are classic epiphytes.' },
      { id: 'g12t24q-3', category: 'Grammar', prompt: 'Monteverde is a forest ___ many rare orchids bloom.', options: ['where', 'who', 'did'], answerIndex: 0, explanation: 'Use relative adverb “where” for locations.' },
      { id: 'g12t24q-4', category: 'Vocabulary', prompt: 'A species that exists naturally ONLY in one region is:', options: ['Endemic', 'Domestic', 'Imported'], answerIndex: 0, explanation: 'Endemic species require special protection because they exist nowhere else.' },
      { id: 'g12t24q-5', category: 'Flora', prompt: 'Which orchid is Costa Rica’s national flower?', options: ['Guaria morada', 'Red tulip', 'Pine cone'], answerIndex: 0, explanation: 'The vibrant purple guaria morada symbolizes Costa Rican heritage.' },
      { id: 'g12t24q-6', category: 'Ecosystems', prompt: 'Coastal trees whose roots protect baby fish and filter water are:', options: ['Mangroves', 'Cacti', 'Bamboos'], answerIndex: 0, explanation: 'Mangroves are vital coastal nurseries.' },
      { id: 'g12t24q-7', category: 'Grammar', prompt: 'Sloths are gentle mammals ___ sleep high in the canopy.', options: ['that', 'where', 'when'], answerIndex: 0, explanation: 'Use “that” or “which” for animals in relative clauses.' },
      { id: 'g12t24q-8', category: 'Service', prompt: 'If guests see no monkeys at midday, a strong guide should:', options: ['Highlight insects/flora and suggest a dawn or night walk', 'Promise a caged animal', 'End the tour silently'], answerIndex: 0, explanation: 'Good interpreters show micro-habitats and ethical alternatives.' },
    ],
    simulations: [
      {
        id: 'g12t24s-1',
        context: 'Disappointed Wildlife Hiker',
        guestLine: '“We came to Costa Rica just to see a sloth, and none are visible right now!”',
        options: [
          { label: 'Wild sloths camouflage expertly and rest high up at noon. Let us focus our spotting scope on nearby cecropia trees, and I can also book our dawn birding walk where wildlife is most active.', feedback: 'Correct: manages expectations ethically and gives a helpful alternative.', isCorrect: true },
          { label: 'Let us shake the tree branch until one falls down.', feedback: 'Harms wildlife and breaks SINAC ethics.', isCorrect: false },
        ],
      },
      {
        id: 'g12t24s-2',
        context: 'Why Dry Forest Loses Leaves',
        guestLine: '“Why do the trees in Guanacaste look dry in February?”',
        options: [
          { label: 'That is our tropical dry forest! Trees drop their leaves during the dry season to save water, then turn bright green again when May rains return.', feedback: 'Correct: clear cause-and-effect interpretation.', isCorrect: true },
          { label: 'Because every tree in the province died.', feedback: 'Incorrect ecological explanation.', isCorrect: false },
        ],
      },
      {
        id: 'g12t24s-3',
        context: 'Tourist Wants to Touch a Frog',
        guestLine: '“That colorful frog is so cute — can I hold it for a selfie?”',
        options: [
          { label: 'Please admire it from a safe distance without touching. Our skin oils can harm amphibians, and bright colors warn predators of toxins.', feedback: 'Correct: polite protection of both guest and wildlife.', isCorrect: true },
          { label: 'Sure, pass it to your kids!', feedback: 'Unsafe for both animal and tourists.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Mini Nature-Guide Spotter Script',
      instructions: 'Write 60–90 words describing one Costa Rican ecosystem, two species found there (using relative clauses), and one cause/effect ecological fact.',
      minWords: 60,
      maxWords: 90,
      starters: ['Welcome to our tropical', 'This is a rich habitat where', 'Look closely at the', 'Because this ecosystem receives'],
      placeholder: 'Welcome to our misty cloud forest near Arenal! This is a rich habitat where bromeliads and orchids grow…',
      checklist: ['Names a Costa Rican ecosystem', 'Describes 2 species accurately', 'Uses relative clauses (where / that / which)', 'Explains one ecological cause/effect'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 3 · 3.2 CONSERVATION AREAS & RESERVES (10 H · JUN W2–W3)
  // ═══════════════════════════════════════════════════════════════════════════
  t25: {
    id: 't25',
    grade: 12,
    unitId: 'g12-u3',
    unitNumber: 3,
    prefix: 'g12t25',
    number: '3.2',
    hours: 10,
    pacing: 'JUN W2–W3',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Protected Areas',
    title: 'Conservation Areas: National Parks, Refuges and Others',
    titleEs: 'Áreas de Conservación: Parques, Refugios y Más',
    subtitle:
      'Compare SINAC protected-area categories (National Parks, Biological Reserves, Wildlife Refuges, Wetlands, Marine Reserves), climate zones, and visitor ethics.',
    image: EXTENDED_IMAGES.arenalTour,
    imageAlt: 'Scenic trail overlooking Arenal Volcano national conservation area surrounded by rainforest',
    achievements: [
      'Students describe climate conditions, classifications, and others, of Conservation Areas.',
      'Students describe places, events, objects, textures, mixtures, causes and effects, and others.',
      'Students talk about similarities and differences of something: a procedure, a place, and others.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'SINAC Categories & Protection Levels',
        focus: 'Hours 1–4: National Park vs. Biological Reserve vs. Wildlife Refuge vs. Forest Reserve vs. Protected Zone vs. Wetland.',
        activity: 'Study the 18 reserve terms, play Memory Match, and match travelers in the Protected Area Category Advisor Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Comparing Two Parks & Microclimates',
        focus: 'Hours 5–8: Arenal/Guanacaste/Monteverde climates, rainfall comparisons, biological corridors, and ethical rules.',
        activity: 'Practice both park-comparison dialogues, read the SINAC classification overview, and complete Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Visitor Briefing Card & Assessment',
        focus: 'Hours 9–10: Explaining similarities/differences across parks and authoring a responsible visitor briefing card.',
        activity: 'Take the 8-question Quiz, 3 Simulations, write a Park Visitor Briefing, and export your 10h Report.',
      },
    ],
    grammarTitle: 'Comparatives & Modals of Deduction/Obligation',
    grammarRule:
      'Contrast protected areas with comparatives (“more restrictive than”, “drier than”, “similar to”) and enforce ethics with “must / must not / should”.',
    grammarExamples: [
      'Biological reserves are more restrictive than national parks because they prioritize scientific research.',
      'Palo Verde wetland is much drier in March than Arenal’s misty rainforest.',
      'Visitors must stay on marked trails and should bring reusable water bottles.',
    ],
    vocabCategories: ['SINAC Categories', 'Climate & Geography', 'Park Ethics'],
    vocab: [
      { id: 'g12t25-0', category: 'SINAC Categories', en: 'national park', es: 'parque nacional', example: 'Arenal Volcano is a famous national park open to visitors.', exampleEs: 'Volcán Arenal es un parque nacional abierto a visitantes.' },
      { id: 'g12t25-1', category: 'SINAC Categories', en: 'biological reserve', es: 'reserva biológica', example: 'A biological reserve restricts tourism to protect ecosystems.', exampleEs: 'Una reserva biológica limita el turismo para investigación.' },
      { id: 'g12t25-2', category: 'SINAC Categories', en: 'wildlife refuge', es: 'refugio de vida silvestre', example: 'Ostional wildlife refuge guards sea turtle nesting beaches.', exampleEs: 'El refugio Ostional protege el desove de tortugas.' },
      { id: 'g12t25-3', category: 'SINAC Categories', en: 'wetland', es: 'humedal', example: 'Palo Verde wetland attracts thousands of migratory herons.', exampleEs: 'El humedal Palo Verde atrae miles de garzas migratorias.' },
      { id: 'g12t25-4', category: 'SINAC Categories', en: 'marine reserve', es: 'reserva marina', example: 'Commercial fishing is restricted inside a marine reserve.', exampleEs: 'La pesca comercial está regulada en la reserva marina.' },
      { id: 'g12t25-5', category: 'SINAC Categories', en: 'biological corridor', es: 'corredor biológico', example: 'A biological corridor links two isolated park habitats.', exampleEs: 'Un corredor biológico une dos hábitats aislados.' },
      { id: 'g12t25-6', category: 'Climate & Geography', en: 'microclimate', es: 'microclima', example: 'Elevation shifts create cool microclimates near Arenal.', exampleEs: 'La altura crea microclimas frescos cerca de Arenal.' },
      { id: 'g12t25-7', category: 'Climate & Geography', en: 'annual rainfall', es: 'precipitación anual', example: 'Caribbean parks receive far higher annual rainfall.', exampleEs: 'Los parques del Caribe reciben mucha más lluvia anual.' },
      { id: 'g12t25-8', category: 'Climate & Geography', en: 'dry season', es: 'estación seca (verano)', example: 'Dry season runs roughly from December through April.', exampleEs: 'La estación seca abarca de diciembre a abril.' },
      { id: 'g12t25-9', category: 'Climate & Geography', en: 'green season', es: 'estación verde / lluviosa', example: 'Afternoon showers during green season keep forests lush.', exampleEs: 'Las lluvias de la estación verde mantienen el bosque vivo.' },
      { id: 'g12t25-10', category: 'Climate & Geography', en: 'elevation', es: 'altitud / elevación', example: 'Cloud forests begin at higher elevation than lowlands.', exampleEs: 'El bosque nuboso empieza a mayor altitud que la llanura.' },
      { id: 'g12t25-11', category: 'Climate & Geography', en: 'buffer zone', es: 'zona de amortiguamiento', example: 'Community farms often lie inside a park buffer zone.', exampleEs: 'Fincas comunitarias suelen ubicarse en amortiguamiento.' },
      { id: 'g12t25-12', category: 'Park Ethics', en: 'carry-in, carry-out', es: 'lo que trae, se lo lleva', example: 'Follow carry-in, carry-out rules for every wrapper.', exampleEs: 'Aplique la regla de llevarse de vuelta sus residuos.' },
      { id: 'g12t25-13', category: 'Park Ethics', en: 'marked trail', es: 'sendero marcado', example: 'Stay on the marked trail to protect fragile seedlings.', exampleEs: 'Permanezca en el sendero marcado para cuidar brotes.' },
      { id: 'g12t25-14', category: 'Park Ethics', en: 'reservation permit', es: 'permiso de ingreso', example: 'Book your SINAC reservation permit online before arrival.', exampleEs: 'Reserve su permiso SINAC en línea antes de ir.' },
      { id: 'g12t25-15', category: 'Park Ethics', en: 'no feeding wildlife', es: 'no alimentar fauna', example: 'Obey no feeding wildlife signs to prevent sick animals.', exampleEs: 'No alimente fauna para evitar enfermedades animales.' },
      { id: 'g12t25-16', category: 'Park Ethics', en: 'quiet hours', es: 'silencio / bajo ruido', example: 'Keep voices soft so all visitors enjoy forest sounds.', exampleEs: 'Hable en voz baja para disfrutar sonidos del bosque.' },
      { id: 'g12t25-17', category: 'Park Ethics', en: 'ecotourism ethics', es: 'ética del ecoturismo', example: 'Respectful ecotourism ethics preserve parks for generations.', exampleEs: 'La ética ecoturística preserva parques a futuro.' },
    ],
    dialogues: [
      {
        id: 'g12t25-d1',
        title: 'Comparing Two Protected Areas for Travelers',
        setting: 'Regional Tour Desk',
        lines: [
          { speaker: 'Traveler', role: 'guest', text: 'What is the difference between a National Park and a Biological Reserve?', es: '¿Cuál es la diferencia entre Parque Nacional y Reserva Biológica?' },
          { speaker: 'Guide', role: 'staff', text: 'National parks protect nature while welcoming hiking and education. Biological reserves are much more restrictive — their main goal is pure scientific research with minimal human impact.', es: 'Los parques nacionales permiten caminatas y educación. Las reservas biológicas son más estrictas — se enfocan en investigación científica.' },
          { speaker: 'Traveler', role: 'guest', text: 'Which suits us if we love birding and flat trails?', es: '¿Cuál nos conviene si amamos las aves y senderos planos?' },
          { speaker: 'Guide', role: 'staff', text: 'Palo Verde wetland is drier and flatter than Arenal, making it unbeatable for migratory birds in the dry season.', es: 'El humedal Palo Verde es más seco y plano que Arenal, excelente para aves migratorias en verano.' },
        ],
      },
      {
        id: 'g12t25-d2',
        title: 'Explaining Ethical Park Rules Before Entering',
        setting: 'Park Ranger Station',
        lines: [
          { speaker: 'Ranger', role: 'staff', text: 'Good morning! May I check your online SINAC reservation permit and confirm you brought reusable bottles?', es: '¡Buenos días! ¿Reviso su permiso en línea SINAC y confirmo botellas reutilizables?' },
          { speaker: 'Visitor', role: 'guest', text: 'Yes, here is our QR code. Is it okay to share crackers with coatis?', es: 'Sí, aquí el código QR. ¿Podemos dar galletas a los pizotes?' },
          { speaker: 'Ranger', role: 'staff', text: 'Please do not! Feeding wildlife makes animals dependent on humans and harms their health. Stay on marked trails and carry out all trash.', es: '¡Por favor no! Alimentar fauna vuelve dependientes a los animales y los enferma. Siga senderos marcados y lleve su basura.' },
        ],
      },
    ],
    reading: {
      title: 'How Biological Corridors & SINAC Categories Work Together',
      passage:
        'Costa Rica’s protected area network covers more than a quarter of its national territory under SINAC. Each category fulfills a distinct purpose: National Parks protect scenic ecosystems for public learning, Biological Reserves safeguard fragile biodiversity primarily for research, Wildlife Refuges manage nesting grounds like Ostional under public or mixed ownership, and Wetlands preserve migratory bird nurseries. Because parks alone can become isolated islands, biological corridors connect surrounding private farms and buffer zones so jaguars, monkeys, and birds can move safely across diverse microclimates.',
      questions: [
        { id: 'g12t25r-1', prompt: 'Which category is the most restrictive for general tourism?', options: ['Biological reserve', 'City plaza', 'Hotel lobby'], answerIndex: 0 },
        { id: 'g12t25r-2', prompt: 'What important job do biological corridors perform?', options: ['Connecting isolated habitats for animal movement', 'Building highways through nests', 'Selling plastic bags'], answerIndex: 0 },
        { id: 'g12t25r-3', prompt: 'Which category specifically protects sea turtle nesting beaches like Ostional?', options: ['Wildlife refuge', 'Parking zone', 'Conference hall'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t25q-1', category: 'Categories', prompt: 'Which category focuses primarily on scientific research with strict limits?', options: ['Biological reserve', 'Souvenir market', 'Beach bar'], answerIndex: 0, explanation: 'Biological reserves limit entry to minimize disturbance.' },
      { id: 'g12t25q-2', category: 'Geography', prompt: 'A green strip connecting two parks so wildlife can cross safely is a:', options: ['Biological corridor', 'Express lane', 'Buffer bill'], answerIndex: 0, explanation: 'Corridors maintain genetic diversity across fragmented areas.' },
      { id: 'g12t25q-3', category: 'Ethics', prompt: 'What does “carry-in, carry-out” require hikers to do?', options: ['Take all personal trash back out of the park', 'Drop fruit peels on trails', 'Feed monkeys snacks'], answerIndex: 0, explanation: 'Leave no trace protects delicate ecosystems.' },
      { id: 'g12t25q-4', category: 'Climate', prompt: 'Costa Rica’s rainy period (May–November) is promoted as:', options: ['Green season', 'Winter frost', 'Tundra time'], answerIndex: 0, explanation: 'Green season highlights lush forests and fewer crowds.' },
      { id: 'g12t25q-5', category: 'Grammar', prompt: 'Biological reserves are ___ restrictive than national parks.', options: ['more', 'most', 'very'], answerIndex: 0, explanation: 'Comparative form uses “more + adjective + than”.' },
      { id: 'g12t25q-6', category: 'Categories', prompt: 'Which ecosystem protects migratory birds in Palo Verde?', options: ['Wetland', 'Desert canyon', 'Glacier'], answerIndex: 0, explanation: 'Seasonal wetlands feed thousands of water birds.' },
      { id: 'g12t25q-7', category: 'Rules', prompt: 'Visitors ___ feed wild coatis or monkeys inside parks.', options: ['must not', 'should always', 'may politely'], answerIndex: 0, explanation: 'Strong obligation/prohibition uses “must not”.' },
      { id: 'g12t25q-8', category: 'Permits', prompt: 'Before arriving at major Costa Rican parks, travelers need a:', options: ['SINAC online reservation permit', 'Wedding invitation', 'Laundry slip'], answerIndex: 0, explanation: 'Online permits regulate daily visitor carrying capacity.' },
    ],
    simulations: [
      {
        id: 'g12t25s-1',
        context: 'Comparing Two Destinations',
        guestLine: '“Should we visit Arenal or Palo Verde if we want calm flat trails and lots of herons?”',
        options: [
          { label: 'Palo Verde wetland is drier and flatter than Arenal, so it is ideal for easy walking and spotting migratory water birds.', feedback: 'Correct: uses clear comparative facts to match traveler goals.', isCorrect: true },
          { label: 'They are completely identical places.', feedback: 'Ignores climate and terrain differences.', isCorrect: false },
        ],
      },
      {
        id: 'g12t25s-2',
        context: 'Off-Trail Request',
        guestLine: '“Can we climb past the rope fence for a closer volcano photo?”',
        options: [
          { label: 'For your safety and to protect fragile soil, visitors must stay on marked trails. I can show you the best panoramic viewpoint just ahead.', feedback: 'Correct: firm safety rule paired with a helpful alternative.', isCorrect: true },
          { label: 'Sure, jump the fence if no ranger looks.', feedback: 'Unsafe and violates park regulations.', isCorrect: false },
        ],
      },
      {
        id: 'g12t25s-3',
        context: 'Green Season Worry',
        guestLine: '“We are visiting in October — is everything ruined by rain?”',
        options: [
          { label: 'Not at all! Mornings are often sunny, forests look extra lush during green season, and trails are quieter — just pack a light rain jacket.', feedback: 'Correct: accurate microclimate guidance and positive framing.', isCorrect: true },
          { label: 'Yes, cancel your whole trip immediately.', feedback: 'Inaccurate and discourages tourism.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Responsible Park Visitor Briefing Card',
      instructions: 'Write 60–90 words comparing two protected-area types (or parks), explaining their climate difference, and listing 3 mandatory visitor rules.',
      minWords: 60,
      maxWords: 90,
      starters: ['Compared to a national park,', 'Weather varies by microclimate:', 'Before entering, visitors must', 'By following ecotourism ethics,'],
      placeholder: 'Compared to a national park, a biological reserve is more restrictive because…',
      checklist: ['Compares 2 protected categories or parks', 'Mentions climate or season differences', 'Includes 3 clear must / must not rules', 'Explains why rules protect nature'],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 12TH · UNIT 3 · 3.3 GENERAL COSTA RICAN HISTORY (10 H · JUN W4–AUG W2)
  // ═══════════════════════════════════════════════════════════════════════════
  t26: {
    id: 't26',
    grade: 12,
    unitId: 'g12-u3',
    unitNumber: 3,
    prefix: 'g12t26',
    number: '3.3',
    hours: 10,
    pacing: 'JUN W4–AUG W2',
    scheduleNote: 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)',
    shortTitle: 'Costa Rican History',
    title: 'General Costa Rican History',
    titleEs: 'Historia General de Costa Rica',
    subtitle:
      'Narrate defining chapters of Costa Rica’s story — pre-Columbian indigenous cultures, independence, coffee & painted oxcarts, army abolition (1948), and Guanacaste/Lake Arenal heritage.',
    image: EXTENDED_IMAGES.g12Heritage,
    imageAlt: 'Traditional hand-painted Costa Rican wooden oxcart wheel beside coffee plants',
    achievements: [
      'Students describe events, causes and effects and produce clear pieces of speech to be understood by others, agree or disagree.',
      'Students ask for opinions, preferences, and desires.',
      'Students engage listeners’ attention verbally and non verbally.',
      'Students clarify and restate information as needed.',
    ],
    lessonPlan: [
      {
        hoursLabel: 'Day 1 · 4 Hours',
        title: 'From Indigenous Roots to Independence',
        focus: 'Hours 1–4: Pre-Columbian stone spheres & Chorotega pottery, colonial era, 1821 independence, and 1824 Annexation of Guanacaste.',
        activity: 'Study the 18 history terms, play Memory Match, and arrange events in the Historical Timeline Sequencer Lab.',
      },
      {
        hoursLabel: 'Day 2 · 4 Hours',
        title: 'Coffee, Oxcarts, Peace & Modern Tourism',
        focus: 'Hours 5–8: Golden Bean coffee economy, UNESCO painted oxcarts, 1856 heritage, 1948 army abolition, and 1970s Tronadora/Lake Arenal relocation.',
        activity: 'Role-play both heritage-tour dialogues, read the Peace & Conservation passage, and practice Listening Dictation.',
      },
      {
        hoursLabel: 'Day 3 · 2 Hours',
        title: 'Cultural Storytelling & Final Evaluation',
        focus: 'Hours 9–10: Engaging listeners, asking for opinions (“What surprised you most?”), agreeing/disagreeing politely, and closing a mini-tour.',
        activity: 'Finish the 8-question Quiz, 3 Simulations, Heritage Mini-Tour Script, and export your 10h Report.',
      },
    ],
    grammarTitle: 'Past Simple, Past Continuous & Time Connectors',
    grammarRule:
      'Sequence historical stories clearly with time connectors (“Before…”, “In 1824…”, “While…”, “Afterwards…”), and invite audience reactions (“What do you think made that decision so bold?”).',
    grammarExamples: [
      'While Costa Rica was developing its coffee trade, hand-painted oxcarts carried beans to the port.',
      'In 1948, Costa Rica abolished its army and invested heavily in schools, health care, and parks.',
      'In 1824, the people of Guanacaste chose to join Costa Rica peacefully.',
    ],
    vocabCategories: ['Key Eras & Dates', 'Symbols & Heritage', 'Storytelling Cues'],
    vocab: [
      { id: 'g12t26-0', category: 'Key Eras & Dates', en: 'pre-Columbian', es: 'precolombino', example: 'Museums display pre-Columbian gold, jade, and stone spheres.', exampleEs: 'Los museos exhiben oro, jade y esferas precolombinas.' },
      { id: 'g12t26-1', category: 'Key Eras & Dates', en: 'Chorotega', es: 'cultura chorotega', example: 'Chorotega artisans crafted fine pottery across Guanacaste.', exampleEs: 'Artesanos chorotegas moldearon fina cerámica en Guanacaste.' },
      { id: 'g12t26-2', category: 'Key Eras & Dates', en: 'independence', es: 'independencia (1821)', example: 'Central America declared independence from Spain in 1821.', exampleEs: 'Centroamérica declaró independencia de España en 1821.' },
      { id: 'g12t26-3', category: 'Key Eras & Dates', en: 'annexation', es: 'anexión del Partido de Nicoya', example: 'July 25 celebrates the 1824 annexation of Guanacaste.', exampleEs: 'El 25 de julio celebra la Anexión de Guanacaste en 1824.' },
      { id: 'g12t26-4', category: 'Key Eras & Dates', en: 'army abolition', es: 'abolición del ejército (1948)', example: 'Army abolition freed funds for public teachers and parks.', exampleEs: 'La abolición del ejército impulsó educación y parques.' },
      { id: 'g12t26-5', category: 'Key Eras & Dates', en: 'hydroelectric dam', es: 'represa hidroeléctrica', example: 'In the 1970s, the Lake Arenal dam reshaped Old Tronadora.', exampleEs: 'En los 70, la represa reubicó al antiguo Tronadora.' },
      { id: 'g12t26-6', category: 'Symbols & Heritage', en: 'painted oxcart', es: 'carreta típica pintada', example: 'The colorful painted oxcart is a UNESCO heritage icon.', exampleEs: 'La carreta pintada es patrimonio cultural UNESCO.' },
      { id: 'g12t26-7', category: 'Symbols & Heritage', en: 'golden bean', es: 'grano de oro (café)', example: 'Coffee earned the nickname “golden bean” for boosting trade.', exampleEs: 'El café se llamó “grano de oro” por impulsar la economía.' },
      { id: 'g12t26-8', category: 'Symbols & Heritage', en: 'stone spheres', es: 'esferas de piedra', example: 'Ancient stone spheres of Diquís remain a fascinating mystery.', exampleEs: 'Las esferas del Diquís siguen fascinando al mundo.' },
      { id: 'g12t26-9', category: 'Symbols & Heritage', en: 'heritage', es: 'patrimonio cultural', example: 'Oral storytelling keeps rural Guanacaste heritage alive.', exampleEs: 'La narración oral mantiene vivo el patrimonio rural.' },
      { id: 'g12t26-10', category: 'Symbols & Heritage', en: 'democracy', es: 'democracia', example: 'Costa Rica is known as Central America’s oldest democracy.', exampleEs: 'Costa Rica destaca por su democracia duradera.' },
      { id: 'g12t26-11', category: 'Symbols & Heritage', en: 'pura vida', es: 'pura vida', example: '“Pura vida” reflects gratitude, calm, and warm hospitality.', exampleEs: '“Pura vida” refleja gratitud, calma y hospitalidad.' },
      { id: 'g12t26-12', category: 'Storytelling Cues', en: 'eye contact', es: 'contacto visual', example: 'Hold warm eye contact to keep listeners engaged.', exampleEs: 'Mantenga contacto visual cálido con su audiencia.' },
      { id: 'g12t26-13', category: 'Storytelling Cues', en: 'in other words', es: 'en otras palabras', example: 'In other words, peace funded education and conservation.', exampleEs: 'En otras palabras, la paz financió educación y ambiente.' },
      { id: 'g12t26-14', category: 'Storytelling Cues', en: 'turning point', es: 'punto de inflexión', example: '1948 was a major turning point in national history.', exampleEs: '1948 fue un gran punto de inflexión nacional.' },
      { id: 'g12t26-15', category: 'Storytelling Cues', en: 'relocation', es: 'reubicación', example: 'The community relocation built modern Tronadora on higher hills.', exampleEs: 'La reubicación levantó al Tronadora moderno en lo alto.' },
      { id: 'g12t26-16', category: 'Storytelling Cues', en: 'perspective', es: 'perspectiva / opinión', example: 'I love hearing your perspective — what surprised you most?', exampleEs: 'Me encanta su opinión — ¿qué le sorprendió más?' },
      { id: 'g12t26-17', category: 'Storytelling Cues', en: 'respectfully agree', es: 'estar de acuerdo con respeto', example: 'I agree with your point about peace supporting eco-tourism.', exampleEs: 'Coincido con usted en que la paz apoya al ecoturismo.' },
    ],
    dialogues: [
      {
        id: 'g12t26-d1',
        title: 'Storytelling About the Painted Oxcart & 1948 Peace',
        setting: 'Cultural Heritage Stop — Sarchí / Tronadora',
        lines: [
          { speaker: 'Guide', role: 'staff', text: 'Imagine traveling muddy mountain roads over a century ago! While farmers were exporting the golden bean — coffee — hand-painted oxcarts carried every sack to the coast.', es: '¡Imaginen caminos de barro hace un siglo! Mientras exportaban café, las carretas pintadas llevaban cada saco a la costa.' },
          { speaker: 'Guest', role: 'guest', text: 'And is it true Costa Rica really has no army?', es: '¿Y es cierto que Costa Rica realmente no tiene ejército?' },
          { speaker: 'Guide', role: 'staff', text: 'Yes! That 1948 turning point allowed funds to shift toward teachers, hospitals, and national parks. What do you think surprised you most about that story?', es: '¡Sí! Ese hito de 1948 permitió invertir en docentes, hospitales y parques. ¿Qué les sorprendió más de esa historia?' },
          { speaker: 'Guest', role: 'guest', text: 'I completely agree that investing in peace and nature makes visiting Costa Rica feel so welcoming.', es: 'Coincido totalmente en que invertir en paz y naturaleza hace muy acogedora la visita.' },
        ],
      },
      {
        id: 'g12t26-d2',
        title: 'Sharing the History of Lake Arenal & Tronadora',
        setting: 'Lake Arenal Scenic Overlook',
        lines: [
          { speaker: 'Guest', role: 'guest', text: 'Wait — was this giant lake always here naturally?', es: 'Espere — ¿este gran lago siempre estuvo aquí naturalmente?' },
          { speaker: 'Guide', role: 'staff', text: 'Great question! Before the 1970s hydroelectric dam, Lake Arenal was much smaller. When the lake expanded to generate clean electricity, the original town of Tronadora relocated uphill to where our school stands today.', es: '¡Buena pregunta! Antes de la represa en los 70, el lago era mucho más pequeño. Al ampliarse para energía limpia, el antiguo Tronadora se reubicó en la colina donde hoy está nuestro colegio.' },
          { speaker: 'Guest', role: 'guest', text: 'In other words, the lake gave Costa Rica renewable energy AND a new tourism valley?', es: 'En otras palabras, ¿el lago dio energía renovable y un valle turístico?' },
          { speaker: 'Guide', role: 'staff', text: 'Exactly — you summarized it perfectly!', es: '¡Exacto — lo resumió a la perfección!' },
        ],
      },
    ],
    reading: {
      title: 'Peace, Coffee & Clean Energy: Three Pillars of Modern Costa Rica',
      passage:
        'Costa Rica’s modern identity grew from centuries of resilient communities. Long before Spanish arrival, Chorotega and southern indigenous cultures created exquisite pottery, jade carvings, and mysterious stone spheres. After declaring independence in 1821 and peacefully welcoming Guanacaste in 1824, the coffee “golden bean” trade inspired vibrant painted oxcarts. Then, in 1948, Costa Rica abolished its army — a bold turning point that redirected spending to universal education and conservation. Later, in the 1970s, the Lake Arenal hydroelectric dam expanded clean renewable energy while resilient families relocated Old Tronadora into the vibrant community welcoming travelers today.',
      questions: [
        { id: 'g12t26r-1', prompt: 'What happened in 1948 that transformed national priorities?', options: ['Costa Rica abolished its army', 'The first volcano erupted', 'Coffee disappeared completely'], answerIndex: 0 },
        { id: 'g12t26r-2', prompt: 'Why did the original town of Tronadora relocate in the 1970s?', options: ['Expansion of the Lake Arenal hydroelectric dam', 'To build a ski resort', 'Because of an ocean tide'], answerIndex: 0 },
        { id: 'g12t26r-3', prompt: 'Which colorful folk art carried coffee across mountain roads?', options: ['Hand-painted wooden oxcarts', 'Metal airplanes', 'Glass sailboats'], answerIndex: 0 },
      ],
    },
    quiz: [
      { id: 'g12t26q-1', category: 'Dates', prompt: 'In which year did Central America declare independence from Spain?', options: ['1821', '1948', '1999'], answerIndex: 0, explanation: 'September 15, 1821 marks independence.' },
      { id: 'g12t26q-2', category: 'Guanacaste', prompt: 'What does July 25 commemorate every year in Costa Rica?', options: ['The 1824 Annexation of Guanacaste', 'First coffee harvest', 'Oxcart parade only'], answerIndex: 0, explanation: 'Guanacaste chose peacefully to join Costa Rica in 1824.' },
      { id: 'g12t26q-3', category: 'Heritage', prompt: 'Which UNESCO symbol originally carried coffee beans to ports?', options: ['Painted oxcart', 'Surfboard', 'Steam train'], answerIndex: 0, explanation: 'Hand-painted oxcarts represent Costa Rican rural heritage.' },
      { id: 'g12t26q-4', category: 'Turning Point', prompt: 'What major investment followed army abolition in 1948?', options: ['Education, health care, and nature conservation', 'Submarines and jets', 'Walls along every beach'], answerIndex: 0, explanation: 'Peace budgets strengthened schools and protected areas.' },
      { id: 'g12t26q-5', category: 'Local History', prompt: 'Which project reshaped Old Tronadora and enlarged Lake Arenal in the 1970s?', options: ['The hydroelectric dam project', 'A coastal canal', 'A desert highway'], answerIndex: 0, explanation: 'Lake Arenal generates vital clean hydroelectric power.' },
      { id: 'g12t26q-6', category: 'Grammar', prompt: '“While farmers ___ coffee, oxcarts transported sacks.”', options: ['were harvesting', 'harvests', 'will harvest'], answerIndex: 0, explanation: 'Use past continuous after “while” for background actions.' },
      { id: 'g12t26q-7', category: 'Storytelling', prompt: 'Which question invites tourists to share their opinion politely?', options: ['What surprised you most about that story?', 'Did you sleep?', 'Are you bored yet?'], answerIndex: 0, explanation: 'Open-ended questions engage listeners actively.' },
      { id: 'g12t26q-8', category: 'Pre-Columbian', prompt: 'Famous pre-Columbian archaeological mysteries found in southern CR are:', options: ['Stone spheres', 'Marble pyramids', 'Steel bridges'], answerIndex: 0, explanation: 'The Diquís stone spheres are a UNESCO World Heritage site.' },
    ],
    simulations: [
      {
        id: 'g12t26s-1',
        context: 'Clarifying a Date',
        guestLine: '“Wait — did Guanacaste join Costa Rica in 1948 or 1824?”',
        options: [
          { label: 'Great check! Guanacaste joined peacefully in 1824. Later, in 1948, Costa Rica abolished its army.', feedback: 'Correct: restates and clarifies two distinct milestones cleanly.', isCorrect: true },
          { label: 'Both happened yesterday.', feedback: 'Confusing and inaccurate.', isCorrect: false },
        ],
      },
      {
        id: 'g12t26s-2',
        context: 'Respectful Disagreement',
        guestLine: '“I think coffee is not really important to Costa Rican history anymore.”',
        options: [
          { label: 'I see your perspective since eco-tourism is huge today! At the same time, coffee built our early roads, schools, and oxcart heritage.', feedback: 'Correct: polite agreement/disagreement acknowledging both eras.', isCorrect: true },
          { label: 'You are completely wrong, stop talking.', feedback: 'Disrespectful toward guest opinion.', isCorrect: false },
        ],
      },
      {
        id: 'g12t26s-3',
        context: 'Engaging Listeners Non-Verbally',
        guestLine: '“How do you keep a large tour group interested during a history talk?”',
        options: [
          { label: 'Keep warm eye contact, gesture toward landmarks like Lake Arenal, vary your voice, and ask listeners what surprised them most.', feedback: 'Correct: combines verbal and non-verbal engagement.', isCorrect: true },
          { label: 'Read fast from your phone staring at the ground.', feedback: 'Loses audience attention immediately.', isCorrect: false },
        ],
      },
    ],
    writing: {
      title: 'Cultural Heritage Mini-Tour Script',
      instructions: 'Write 65–95 words narrating 3 key milestones of Costa Rican or Lake Arenal/Tronadora history in chronological order, ending with a question for guests.',
      minWords: 65,
      maxWords: 95,
      starters: ['Long before modern eco-tourism,', 'Later, in 1824 and 1948,', 'Here at Lake Arenal in the 1970s,', 'Tell me — what part of'],
      placeholder: 'Long before modern eco-tourism, indigenous cultures crafted fine Chorotega pottery and stone spheres…',
      checklist: ['Includes 3 accurate milestones in order', 'Uses time connectors and past simple', 'Includes local Tronadora or Arenal context', 'Ends with an engaging question for guests'],
    },
  },
};

export const GRADE12_SUBTOPICS: Record<
  't18' | 't19' | 't20' | 't21' | 't22' | 't23' | 't24' | 't25' | 't26',
  ExtendedSubtopicData
> = {
  ...GRADE12_U1_SUBTOPICS,
  ...GRADE12_U2_SUBTOPICS,
  ...GRADE12_U3_SUBTOPICS,
};

export const GRADE12_UNIT_SUBTOPIC_IDS: Record<
  'g12-u1' | 'g12-u2' | 'g12-u3',
  Array<'t18' | 't19' | 't20' | 't21' | 't22' | 't23' | 't24' | 't25' | 't26'>
> = {
  'g12-u1': ['t18', 't19', 't20'],
  'g12-u2': ['t21', 't22', 't23'],
  'g12-u3': ['t24', 't25', 't26'],
};
