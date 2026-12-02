// Content for Esther Tuliomanu, The Holistic PT.
// Sources: hometutukaka.nz/esther-tuliomanu, hometutukaka.nz/corefitness and @the.holisticpt on Instagram.

export const links = {
  instagram: 'https://www.instagram.com/the.holisticpt/',
  facebook: 'https://www.facebook.com/esthertuliomanu.holisticpt',
  email: 'mailto:home.tutukaka@gmail.com',
  phone: 'tel:+64275403243',
  bookNavigate: 'https://corefitnesstutukaka.setmore.com/team/r750a9258c664b54170f81a869234094353be8541',
  bookFireIce: 'https://www.picktime.com/b8f28dda-c1c6-45d1-957e-030d34939fde',
  lesMills: 'https://www.lesmills.co.nz/group-fitness/classes',
  wakaAma: 'https://www.wakaama.co.nz/',
  corefitness: 'https://www.hometutukaka.nz/corefitness',
  littleHouse: 'https://www.hometutukaka.nz/accommodation',
  contactForm: 'https://www.hometutukaka.nz/contact',
}

export const contact = {
  phone: '027 540 3243',
  email: 'home.tutukaka@gmail.com',
  address: 'Shop 9, 11 Marina Road, Tutukaka',
}

export const crawl = [
  'Breathwork',
  'Functional fitness',
  'Les Mills BodyBalance',
  'Breath, Fire & Ice',
  'Waka-ama',
  'Ayurveda',
  'Primordial Sound Meditation',
  'Well-being coaching',
  'QHHT',
  'E.A.P. support',
]

export const stats = [
  { value: 30, suffix: '+', label: 'years in the fitness industry' },
  { value: 25, label: 'years racing waka-ama at an elite level' },
  { value: 20, label: 'years building CoreFitness Tutukaka' },
  { value: 5, label: 'holistic certifications, and still studying' },
]

export const pillars = [
  {
    word: 'Body',
    reo: 'Tinana',
    body: 'Become the best version of yourself by co-creating a personalised programme that brings together exercise, nutrition, breath and daily habits suited to your own needs and goals.',
  },
  {
    word: 'Mind',
    reo: 'Hinengaro',
    body: 'Calm your mind with mindful meditation, breath and lifestyle tools that ease stress and anxiety.',
  },
  {
    word: 'Spirit',
    reo: 'Wairua',
    body: 'Enliven your wairua by weaving in regular movement, healthy sleep, good nutrition, emotional freedom, mindfulness and self-care practices.',
  },
]

export const services = [
  {
    name: 'Navigate Services',
    kind: '1:1 sessions',
    body: 'An integration of everything I offer: breathwork fundamentals, one-on-one strength, flexibility, functional fitness and well-being training, built around your individual needs. Each session is approx. 60 minutes.',
    prices: [
      ['One-off session', '$120'],
      ['6 × Navigate sessions, catered to you', '$600'],
    ],
    cta: 'Book Navigate',
    href: links.bookNavigate,
  },
  {
    name: 'Holistic Wellbeing',
    kind: '1:1 sessions · E.A.P.',
    body: 'An integration of my training in counselling, life coaching, Ayurvedic health and well-being, meditation, breathwork facilitation and QHHT. Available for E.A.P. services.',
    prices: [
      ['One-off session', '$120'],
      ['6 × sessions, catered to you', '$600'],
    ],
    cta: 'Enquire',
    href: links.email,
  },
  {
    name: 'Guided Breath, Fire & Ice',
    kind: 'Group workshop',
    body: 'Guided breathwork, then sauna and ice bath. 8–10 people, 1.5–2 hours.',
    prices: [['Per person', '$50']],
    cta: 'Book Fire & Ice',
    href: links.bookFireIce,
  },
  {
    name: 'Waka-ama Workshop',
    kind: 'On the water',
    body: 'An introduction to waka paddling. Learn paddle technique, gain insights from expert paddlers and experience the world of waka-ama on the Tutukaka moana.',
    prices: [['Depends on group size', 'P.O.A.']],
    cta: 'Enquire',
    href: links.email,
  },
  {
    name: 'Breath Work Mechanics & Journey',
    kind: '2-hour workshop',
    body: 'Breath mechanics and fundamentals. Learn how to make positive physical, mental and emotional changes by changing the way you breathe, with techniques and tools to increase productivity and reduce stress.',
    prices: [['Price on application', 'P.O.A.']],
    cta: 'Enquire',
    href: links.email,
  },
]

// Weekly timetable at CoreFitness Tutukaka, from the studio's class board and recent Instagram posts.
// `esther: true` marks the classes Esther teaches.
export const timetable = [
  { day: 'Mon', classes: [['9:00am', 'Functional Circuit', true], ['6:00pm', 'Yoga with Nicky']] },
  { day: 'Tue', classes: [['9:00am', 'Les Mills BodyBalance', true], ['6:00pm', 'Just Breathe', true]] },
  { day: 'Wed', classes: [['9:00am', 'Functional Circuit', true], ['6:00pm', 'Circuit with Steve']] },
  { day: 'Thu', classes: [['8:30am', 'Pilates'], ['6:00pm', 'Grit Cardio / Athletic']] },
  { day: 'Fri', classes: [['9:00am', 'Les Mills BodyBalance', true]] },
  { day: 'Sat', classes: [['8:00am', 'Les Mills BodyPump'], ['9:30am', 'Breath, Mobility & Strength', true]] },
  { day: 'Sun', classes: [['5:30pm', 'Grit Strength with Sophie']] },
]

export const testimonials = [
  {
    quote:
      'Beginning Holistic PT sessions with Esther has been empowering. The regime Esther designed for me has improved my overall body connection and is very grounding. I know that I will continue to gain strength, flexibility, and overall body consciousness and balance.',
    who: 'Holistic PT client',
  },
  {
    quote: 'Esther is amazing. I was lucky enough to have her help me with my recovery after my spinal cord injury.',
    who: 'eva_timeandspace, on Instagram',
  },
  {
    quote: 'Highly recommended PT.',
    who: 'Hikurangi PT Studio, on Instagram',
  },
]

export const glossary = [
  {
    id: 'functionalfitness',
    title: 'Functional Fitness',
    body: [
      'Functional fitness seeks to build strength, flexibility and balance for navigating the physical world and the objects in it. We do this by replicating and practising the movements the real world asks of us: squatting, pulling, pushing, bending, climbing, walking and running.',
      'We prioritise natural movements over exercises done on a machine. In everyday life you probably won’t push weights along a guided track while seated, but you will lift something from the floor and raise it above your head, like loading your luggage into the overhead bin on a plane. That’s why we encourage free weights: they make you balance and control objects just as you do day to day.',
      'We also use compound exercises, where more than one muscle group works together, so they mirror the way your body actually moves. That’s different from isolation exercises like biceps curls, which train just one muscle to move one particular way.',
    ],
  },
  {
    id: 'bachelorofappliedsciences',
    title: 'Bachelor of Applied Science (Psychology)',
    body: [
      'OP701026, Open Polytechnic of New Zealand, studying part-time. Completed papers: 73197 Counselling Theory, 73195 General and Applied Psychology, 73196 Social and Individual Psychology, and 73131 The Psychology of Grief.',
    ],
  },
  {
    id: 'xpthighperformance',
    title: 'XPT High-Performance Breathwork Coach',
    body: [
      'Breathing influences every system and function in the body. Done well, it promotes oxygen transport to the vital organs and tissues. Breath can be the doorway to a calm, relaxed state, used to manage fear, anxiety, anger and stress while promoting restful sleep. Through correct breathing habits, new levels of health, performance, fitness and wellness become possible, for any activity.',
      'XPT’s Performance Breathing® programme began with legendary big-wave surfer and XPT founder Laird Hamilton. To improve his breath-hold and stay calm when held under giant waves, Laird took up the ancient Polynesian practice of carrying heavy stones underwater. That grew into breath-hold and breathing practice on dry land, shaped by dozens of methods and teachers.',
      'The programme combines ancient practice with modern science, curated by XPT breathing advisors and fitness experts, to enhance performance for everyone from professional athletes, elite military units and executives to young children and the elderly. Its methods are grouped into three categories, each applied for a specific result.',
    ],
  },
  {
    id: 'ayurvedichealthinstructor',
    title: 'Chopra Certified Ayurvedic Health Instructor',
    body: [
      'Ayurveda translates as “the science of life”. Thousands of years before modern medicine gave us evidence for the mind–body connection, the sages of India developed Ayurveda, still one of the world’s most sophisticated total-health systems. It highlights how our physical health is bound up with our emotions, our stresses and the state of our relationships.',
      'It teaches that health is a by-product of enlightened living, and gently guides us to take part in our own healing. The most powerful tool we have for healing is our own body, mind and spirit.',
      'Ayurveda is personalised lifestyle medicine. To be truly healthy we look after mind, body, spirit and environment together. Every recommendation is based on your unique dosha combination, and the lifestyle choices best suited to it.',
    ],
  },
  {
    id: 'primordialsoundmeditationteacher',
    title: 'Chopra Certified Primordial Sound Meditation Teacher',
    body: [
      'A mantra-based meditation practice from the Chopra tradition, taught one-on-one, using a personal mantra to settle the mind into stillness.',
    ],
  },
  {
    id: 'choprawellbeingcoach',
    title: 'Chopra Certified Well-Being Coach',
    body: [
      'To enter the Chopra Coaching programme you first need certification in both Chopra Meditation and Chopra Health. That grounding in meditation and Ayurveda widens the wellness options a coach can offer, and helps clients tap into their full potential.',
      'Chopra coaches offer knowledge and guidance based on a client’s needs, including needs the client may not have named yet. Coaching anchors you in the present and paves the way for future goals: accepting the way things are, and co-creating a plan to move forward.',
      'By listening closely, a coach helps you uncover your own answers, make your own plans and own your results. The role is to help you deepen trust in your own innate wisdom.',
    ],
  },
  {
    id: 'qhhtpractitioner',
    title: 'QHHT® Practitioner, Level 2',
    body: [
      'Quantum Healing Hypnosis Technique reaches the somnambulistic level of trance, the deepest level of hypnosis, which we naturally pass through twice a day: just before waking and just before falling asleep.',
      'The method was refined over almost 50 years by Dolores Cannon, a pioneer of past-life regression. It bypasses the chatter of the conscious mind to reach what she called the Subconscious, or the SC: the part of us that is always connected to the Source, sometimes described as the Higher Self or the Oversoul.',
      'QHHT® is open to people of any background, culture, religion or belief. Sessions explore where mental and physical ailments come from, whether past lives or lessons in this one, and how they might be supported.',
    ],
  },
]

export const gallery = [
  { src: 'core-door.jpg', alt: 'The CoreFitness Tutukaka shopfront with open doors and gold signage', cap: 'CoreFitness Tutukaka' },
  { src: 'plates.jpg', alt: 'Coloured bumper plates stacked on a rack', cap: 'Free weights first' },
  { src: 'ig-press.jpg', alt: 'Esther pressing two weight plates overhead in the gym', cap: 'Strength, at any age', pos: '50% 8%' },
  { src: 'ig-breath.jpg', alt: 'A group lying on mats under fairy lights during a breathwork session', cap: 'Breathwork night', pos: '50% 60%' },
  { src: 'gym-pull.jpg', alt: 'A member working on a pull-down machine by sunny windows', cap: 'Open 7am–10pm', pos: '72% 50%' },
  { src: 'bikes.jpg', alt: 'A row of spin bikes and an air bike against a white brick wall', cap: 'Grit & cardio' },
]
