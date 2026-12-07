// All copy below comes from onesparkfitness.com (Home, About, Plans & Pricing,
// 12 Week Challenge, Book A Class, Contact, Privacy Policy) and from the
// studio's printed class schedule and class-description sheets shown on the site.

export const studio = {
  name: 'One Spark Fitness',
  tagline: 'Ignite Your Fire',
  address: '285 Schuylkill Rd',
  city: 'Phoenixville, PA 19460',
  addressFull: '285 Schuylkill Road, Phoenixville, PA 19460',
  phone: '(610) 321-3687',
  phoneHref: 'tel:+16103213687',
  email: 'onesparkfitness@gmail.com',
  instagram: 'https://www.instagram.com/onesparkfitness/',
  facebook: 'https://www.facebook.com/onesparkfitness',
  memberLogin: 'https://video.mindbody.io/studios/5731211/videos',
  firstClassFree: 'https://clients.mindbodyonline.com/classic/ws?studioid=5731211&stype=41&sTG=23&prodId=100074',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.fitnessmobileapps.onesparkfitness36327&hl=en_US&gl=US',
  appStore: 'https://apps.apple.com/us/app/one-spark-fitness/id6447681493',
  map: 'https://www.google.com/maps/search/?api=1&query=285+Schuylkill+Rd+Phoenixville+PA+19460',
  mapEmbed: 'https://maps.google.com/maps?q=285%20Schuylkill%20Rd%2C%20Phoenixville%2C%20PA%2019460&z=15&output=embed',
  mindbodyWidgetId: 'a21931034fe5',
  leadFormId: '3p4lFsDAnffaiRdsJYzt',
}

export const nav = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/plans-pricing', label: 'Plans & Pricing' },
  { path: '/challenge', label: '12 Week Challenge' },
  { path: '/book-a-class', label: 'Book A Class' },
  { path: '/contact', label: 'Contact' },
]

/* ───────── Home ───────── */
export const home = {
  heroTitle: ['Ignite', 'Your', 'Fire'],
  heroSub: 'High-energy, results-driven group classes for all fitness levels in Phoenixville, PA.',
  philosophyLabel: 'Our Fitness Philosophy',
  philosophy:
    "At One Spark Fitness, we believe in the power of movement and the positive impact it has on both the body and mind. Our experienced instructors are dedicated to helping you slim down, tone up, and boost your overall well-being. It's not just about the workout; it's about embracing a healthier lifestyle.",
  embraceLabel: 'Embrace the Spark',
  embrace: [
    { title: 'Suitable for Beginners', icon: 'seed' },
    { title: 'Varied Schedule', icon: 'calendar' },
    { title: 'Proven Results with Personal Guidance', icon: 'chart' },
    { title: 'Welcoming Community', icon: 'heart' },
  ],
  appTitle: 'Download Our Mobile App',
  appText: 'Download the One Spark Fitness App and create a free account.',
}

/* ───────── Memberships (Home + Plans & Pricing) ───────── */
export const plansIntro = {
  title: 'Plans & Pricing',
  text: 'Achieving your fitness goals has never been easier! Explore our variety of plans tailored to fit your unique needs and lifestyle.',
  text2: 'Start your journey towards a healthier you today!',
}

export const plans = [
  {
    name: ['Drop-In', 'Classes'],
    perks: ['Flexibility to attend any class'],
    price: '$25',
    unit: 'per class',
    note: 'No commitments',
    href: 'https://clients.mindbodyonline.com/classic/ws?studioid=5731211&stype=41&sTG=23&prodId=100002',
  },
  {
    name: ['Virtual', 'Membership'],
    perks: ['Unlimited Access to all live classes', 'Video On Demand library'],
    price: '$60',
    unit: 'per month',
    note: 'Fitness at home',
    href: 'https://clients.mindbodyonline.com/classic/ws?studioid=5731211&stype=40&prodId=109',
  },
  {
    name: ['Monthly', 'Membership'],
    perks: ['Unlimited access to all classes', 'Virtual Access', 'Video On Demand'],
    price: null,
    unit: 'Pricing varies per package',
    note: 'Join our fitness family',
    href: 'https://clients.mindbodyonline.com/classic/ws?studioid=5731211&stype=40',
    featured: true,
  },
]

// From the rate table printed on the studio's class schedule
export const rates = {
  dropIn: [
    ['One class drop in', '$25'],
    ['One day pass', '$30'],
    ['10 class punch card', '$180'],
    ['10 class ZUMBA ONLY card', '$150'],
  ],
  memberships: [
    'Virtual live classes only with On Demand videos',
    'Individual (Unlimited in studio, virtually & VOD)',
    'Individual + 1 accompanying guest',
    'Family membership',
  ],
  individual: 'Individual and Group trainings available upon request/availability. Pricing varies. Call for appointment.',
}

/* ───────── About ───────── */
export const about = {
  welcomeTitle: 'Welcome to One Spark Fitness',
  welcomeSub:
    'We offer fun, energetic group classes for all levels of fitness in Phoenixville, PA. Let us help you ignite your passion for fitness and achieve your health goals.',
  welcomeBody:
    "Stepping into a gym can feel intimidating, but at One Spark, we're dedicated to making everyone feel welcomed and empowered.  Whether you're just starting your fitness journey or are a seasoned athlete, we have a place for you.  This isn't a one-size-fits-all studio, it's a space where all sizes fit.  Whether your goal is to build strength, lose weight, stay healthy or age gracefully, One Spark Fitness is here to support you every step of the way.",
  pullQuote: "This isn't a one-size-fits-all studio, it's a space where all sizes fit.",
  sistersTitle: 'Two Sisters, One Passion',
  sisters: [
    'Rae and Jolie grew up in Chester County, PA.  After graduating from Owen J Roberts High School, Rae attended Temple University and worked for the next 28 years as a nurse. She spent most of her nursing career as an ICU nurse, which she left to develop, implement, and manage an opioid addiction program during the height of the opioid crisis.',
    "Jolie attended Shippensburg University for her undergraduate and obtained her MEd from Cabrini University.  She's lived in 5 different states, but ended up settling in PA.  She taught secondary mathematics for the past 19 years and retired from teaching in June 2022.",
  ],
  whyTitle: 'Why OSF?',
  why:
    'While working their full-time jobs, Rae and Jolie have always had a passion for fitness.  Twelve years ago, they decided to spend the day together and attend a Zumba training, with no real intention to teach.  Little did they know, that day was the One Spark that ignited their journey to open their own fitness studio.',
  groupTitle: 'Group Classes',
  groupLead: 'Attend LIVE classes in person, stream LIVE classes from home or enjoy an ON DEMAND class anytime!',
  groupBody:
    "Join us for our group classes and experience the energy and camaraderie that comes with working out together. Our classes are designed to cater to all fitness levels, so whether you're just starting or looking to challenge yourself, there's a place for you at One Spark Fitness.",
  groupModes: [
    { k: 'Live', t: 'In person', d: 'Attend LIVE classes in person' },
    { k: 'Stream', t: 'From home', d: 'Stream LIVE classes from home' },
    { k: 'On Demand', t: 'Anytime', d: 'Enjoy an ON DEMAND class anytime' },
  ],
}

export const owners = [
  {
    id: 'rae',
    name: 'Rae Leap',
    role: 'Co-Owner',
    img: 'rae.webp',
    lead: 'I LOVE FITNESS!',
    bio: [
      "I LOVE FITNESS! I can’t remember a time in my life that exercise was not part of it. I started with dance at 5 years old, progressed to competitive gymnastics, high school sports and then to health club group fitness workouts. I began teaching Pilates and Yoga classes 27 years ago (wow, I’m aging myself). Then 13 years ago, I got licensed in Zumba as a “fun activity” with my sister. Since then I've obtained my personal training and Barre Above certifications.",
      "My first career was nursing, where I quickly learned the impact that the lack of self-care had on the human body. I'm a firm believer that strength and agility will minimize injuries as we age and maximize our quality of life. I've assisted clients to increase bone density, gain muscle, lose weight, improve balance, build confidence, omit medications, build endurance, and so much more.",
      'This is my WHY for opening up One Spark Fitness.',
    ],
    certs: ['NASM Personal Training Certified', 'Barre Above Certified', 'Zumba Licensed'],
    instagram: 'https://www.instagram.com/raeleap/',
    facebook: 'https://www.facebook.com/ramona.leap',
  },
  {
    id: 'jolie',
    name: 'Jolie Martinez',
    role: 'Co-Owner',
    img: 'jolie.webp',
    lead: 'OSF is truly medicine for the soul.',
    bio: [
      'I have always enjoyed group fitness, from organized sports to attending an aerobic, step, bootcamp or weight lifting class.  However, in 2013, I got licensed to teach Zumba and it truly ignited my passion to lead others in their fitness journeys. There’s nothing better than watching a class smile and laugh while sweating their butts off!  Being at One Spark is my happy place.',
      'In 2019, four months before we opened, I was diagnosed with breast cancer and staying active helped alleviate the negative effects of surgery and chemotherapy. OSF is truly medicine for the soul. When you come into a group fitness class, you are not only attending class for your physical health, but your emotional health as well. Some of my closest relationships were started at the gym and that’s why I love the group exercise atmosphere.',
    ],
    certs: ['NASM Group Exercise Certified', 'NASM Nutrition Certified', 'Strong Nation Licensed', 'Zumba Licensed'],
    instagram: 'https://www.instagram.com/joliemartinez1/',
    facebook: 'https://www.facebook.com/jolie.martinez.1',
  },
]

export const instructors = [
  {
    id: 'alex',
    name: 'Alex Bieleski',
    img: 'alex.webp',
    lead: 'Group fitness is my thing!',
    certs: ['NASM Personal Training Certified', 'Strong Nation Licensed'],
    bio: [
      'Group fitness is my thing! If you had asked me years ago what my fitness routine was, I would have laughed. However, after graduating college, I felt beyond uncomfortable in my skin. It pushed me to make a change and I haven’t looked back. Over the past five years, I have fallen in love with fitness through weight training, and High Intensity Interval Training (HIIT), and have never felt more free.',
      'The energy in the room after a workout class is infectious! It moved me so much I was inspired to take the leap and get my personal training certification. My heart is helping people. Being a certified personal trainer is an incredible opportunity to merge my love for helping people and fitness.',
      'As a newer Phoenixville local, I discovered One Spark Fitness by participating in the six-week challenge. It has been wonderful to experience One Spark Fitness as a member, and now as an instructor. Outside of class, you can catch me working on my Spotify playlist(s), walking my dog Boone, or groovin’ to Zumba tunes during the week!',
      'I’m ready to help inspire you to find the movements that you love to welcome fitness into your life and feel free together!',
    ],
  },
  {
    id: 'grace',
    name: 'Grace Harvey',
    img: 'grace.webp',
    lead: 'Dance fitness, fun and accessible for everyone.',
    certs: ['Zumba Licensed'],
    bio: [
      "I'm a licensed Zumba instructor whose main goal is to make dance fitness fun and accessible for everyone. I combine new rhythms and fresh music with easy to follow cueing to create a class that's great for beginners and still challenging for experts. My favorite rhythms are Hip-Hop, Cumbia, and Dembow. I am always learning and improving my Zumba skills by attending Zumba Jammer choreography sessions and master classes with experienced instructors.",
      "My fitness journey started with gymnastics, which I began as a toddler and didn't stop until I was 16. After leaving competitive gymnastics, I joined the college diving team at West Chester University and competed in D2 1 meter and 3 meter springboard diving. Once my time in college ended, I felt lost trying to find what exercise and wellbeing looked like for me post competitive sports. Zumba quickly became the only thing that would get me active because it was so fun! Since then, I became an instructor in 2022, teaching at local YMCA's and now teaching at One Spark which has allowed me to let loose, have fun, and express myself more authentically as a dancer and an instructor.",
    ],
  },
  {
    id: 'amanda',
    name: 'Amanda Morrell',
    img: 'amanda.webp',
    lead: 'Fitness, dancing and running.',
    certs: ['Zumba Licensed'],
    bio: [
      'I am a licensed Zumba instructor who loves all things fitness, dancing and running.  I have been playing sports since I could walk and have always been an active person. I am so glad that One Spark has become such an important part of my fitness journey. Having maintained around an 80 pound weight loss for the last 10 years, I know how important it is to feel supported and motivated on your journey and One Spark is where you can find that.',
      'When not at One Spark or out on the trail, you can find me acting, singing or dancing at the theater. I have just begun to scratch the surface of my journey with Zumba, fitness, and choreography and cannot wait to dance with you all soon!',
    ],
  },
]

/* ───────── Classes (from the studio's class-description sheet) ───────── */
export const classes = [
  { name: 'Barre', sub: 'Center Floor', tag: 'Strength', d: 'Barre workouts incorporate a fusion of pilates, yoga, and strength based exercises to improve flexibility, agility, tone. It is a complete head to toe workout using body weight, dumbbells, weighted bar, sliders, pilates ball, resistance bands. Blast = express class, higher intensity. Burn = extended class.' },
  { name: 'Blast It Up', sub: 'Upper 30', tag: 'Strength', d: 'Intense 30-minute express strengthening class for upper body. Works everything above the hips.' },
  { name: 'Kindling', sub: 'Lifting', tag: 'Strength', d: 'Resistance training class focused on form of all major lifts. This class is great for beginners to the seasoned lifter.' },
  { name: 'Core Blast', sub: '20 min', tag: 'Core', d: '20-minute express core workout using various equipment.' },
  { name: 'Erupt', sub: 'Cardio Kickboxing', tag: 'Cardio', d: 'This cardio style kickboxing class is non-contact. Instructor will lead participants through boxing and kicking movements to increase heart rate. Get ready to kick some butt (even if it’s just your own).' },
  { name: 'Fan the Flames', sub: 'Stretching and Mobility', tag: 'Mind & Body', d: 'Using stretching and movement to improve range of motion and flexibility.' },
  { name: 'Fire / Flicker', sub: 'Yoga', tag: 'Mind & Body', d: 'Whether you’ve never tried yoga or have practiced for years, this class has something for everyone. This Hatha style class uses a blend of Vinyasa and Iyengar yoga. Participants will be guided through a breath focused practice from pose to pose. Fire is the intense version, while Flicker is a gentler version.' },
  { name: 'Ignite', sub: 'Pilates', tag: 'Mind & Body', d: 'Appropriate for all fitness levels and ages, mat based Pilates strengthens the entire body. The foundation is on strengthening the core, which will then support the strengthening of the limbs. Pilates emphasizes proper postural alignment, stabilization and balance.' },
  { name: 'Light the Fuse', sub: 'Core and Sculpt', tag: 'Core', d: 'Pilates inspired class that focuses on the core, incorporates light hand weights, bands and more.' },
  { name: 'Inferno', sub: 'HIIT', tag: 'Cardio', d: '30 minutes of timed interval training that challenges the whole body and revs up the cardio. This workout will be intense for all levels.' },
  { name: 'Scorch', sub: 'Body Circuit', tag: 'Cardio', d: 'This circuit style class will increase the heart rate while challenging the body. Get ready to scorch some calories. The circuits will vary to work the entire body. No boredom here, variety is the spice of life!' },
  { name: 'STRONG', sub: 'Strong Nation', tag: 'Cardio', d: 'STRONG combines body weight, muscle conditioning, cardio and plyometric training moves synced to music that has been specifically designed to match every single move. Every squat, lunge and burpee is driven by the music, helping you make it to that last rep.' },
  { name: 'STRONG 30', sub: '30 min', tag: 'Cardio', d: 'STRONG 30 packs a challenging total body workout in just 30 minutes. This efficient and focused class helps you fit fitness into any schedule.' },
  { name: 'TNT', sub: 'Trim & Tone', tag: 'Strength', d: 'This class will use various pieces of equipment to work your muscles from head to toe. Participants will gain muscle endurance and strength. Get ready to trim, sculpt and tone.' },
  { name: 'Zumba', sub: 'Dance Fitness', tag: 'Dance', d: 'Zumba is a Latin inspired cardio dance workout that uses music and choreographed steps to form a fitness party atmosphere. When you walk into a Zumba class, you are walking into a dance party.' },
  { name: 'Combustion', sub: 'Small Group Personal Training', tag: 'Strength', d: 'Combustion is a small group personal training class geared to the more experienced lifter.  We will push you to become stronger using lifts and equipment unavailable in a large group setting.' },
]

// Weekly lineup as printed on the studio's schedule sheet
export const week = [
  { day: 'Monday', items: [
    { t: '6:15 – 6:45a', c: 'TNT (Trim & Tone)', who: 'Jolie' },
    { t: '5:30p', c: 'Monday Night Dance Party', who: 'Jolie and Grace' },
    { t: '6:30p', c: 'Barre Ignited · 45min', note: 'Barre/Pilates Fusion', who: 'Rae' },
  ] },
  { day: 'Tuesday', items: [
    { t: '5:15 – 5:50p', c: 'Ring of Fire (Circuit)', note: 'Not streamed', who: 'Alex' },
    { t: '6:00p', c: 'Blast It Up · 30min', who: 'Rae' },
    { t: '6:40 – 7:20p', c: 'Ignite (Pilates)', who: 'Rae' },
  ] },
  { day: 'Wednesday', items: [
    { t: '5:15 – 6:00p', c: 'Zumba', who: 'Amanda & Rae' },
    { t: '6:10 – 7:10p', c: 'Strong 60', note: 'Martial Arts HIIT', who: 'Jolie' },
    { t: '7:15 – 7:45p', c: 'TNT (Trim & Tone)', note: 'New time', who: 'Alex' },
  ] },
  { day: 'Thursday', items: [
    { t: '6:00 – 6:30a', c: 'Strong 30', note: 'Martial Arts HIIT · New time', who: 'Alex' },
    { t: '5:30p', c: 'Inferno w/ Core Blast · 30min', note: 'HIIT', who: 'Jolie' },
    { t: '6:10p', c: 'Zumba', note: 'New time', who: 'Grace' },
  ] },
  { day: 'Friday', items: [
    { t: '7:00 – 7:40a', c: 'Ignite (Pilates)', who: 'Rae' },
    { t: '12:00 – 12:30p', c: 'Blast It Up', who: 'Jolie' },
  ] },
  { day: 'Saturday', items: [
    { t: '9:10 – 10:00a', c: 'Zumba', who: 'Jolie' },
    { t: '10:15 – 11:00a', c: 'TNT (Trim & Tone) · 45min', who: 'Rae' },
  ] },
  { day: 'Sunday', items: [
    { t: '8:30 – 9:30a', c: 'Combustion', note: 'Private / Add’l fee · Not streamed' },
    { t: '9:45 – 10:15a', c: 'Fan The Flames', note: 'Stretching and Mobility' },
  ] },
]

export const bookClass = {
  title: ['Welcome to', 'One Spark Fitness'],
  text: "Welcome to One Spark Fitness, where we ignite your passion for fitness and well-being. Our fun and energetic group classes are designed for all levels of fitness, so whether you're a beginner or a fitness enthusiast, there's a class for you. Join our supportive community in Phoenixville, PA and embark on a journey to a healthier, happier you.",
  firstTime: 'First time visiting?',
  free: 'Enjoy your first class FREE.',
}

/* ───────── 12 Week Challenge ───────── */
export const challenge = {
  title: 'Are You Up For A Challenge?',
  back: 'Our most popular program is back!',
  groups: "We've had 30+ groups complete our 6, 8 or 12 week program with 100% seeing improvement.",
  pillarsLead: 'We focus on the 3 pillars of a transformation:',
  pillars: [
    { n: '01', t: 'Movement', i: 'bolt' },
    { n: '02', t: 'Nutrition', i: 'leaf' },
    { n: '03', t: 'Accountability', i: 'hands' },
  ],
  body: [
    'Most people inherently know it takes effort to change their lifestyle.',
    'However, many do not know exactly how to achieve success.',
    'We will show you step by step and teach you how to be successful beyond the 6, 8 or 12 weeks.',
  ],
  ready: 'Are you ready?',
  submit: 'Submit your information and someone from our team will reach out to you to schedule a free consultation and go over all the details.',
  pricing: 'Pricing based on individual goals.',
  hurry: 'But hurry, spots are limited!',
  galleryTitle: 'Client 6 Week Transformations',
}

/* ───────── Contact ───────── */
export const contact = {
  title: 'Want to Know More?',
  sub: 'Fill out the form below and we will be in touch soon to answer any questions and help you reach your fitness goals.',
  getInTouch: 'Get in Touch',
  getInTouchText: "Have further questions or want to learn more about our classes? Feel free to reach out to us. We'd love to hear from you.",
  thanks: "Thank you for reaching out to One Spark Fitness! We'll get back to you as soon as possible. In the meantime, feel free to explore our website for more information.",
  faqTitle: 'FAQ',
  faqText: "Have questions about our classes or how to get started? Check out our frequently asked questions below. If you don't find what you're looking for, don't hesitate to contact us for more information.",
}

export const faqs = [
  {
    q: 'Where are you located?',
    a: "We are located at 285 Schuylkill Rd in Phoenixville, PA.  We are right behind O'Grady's Restaurant in the strip mall at the top of the hill.  Our studio is between the daycare and the eye doctor.",
    img: 'storefront.webp',
  },
  {
    q: "I haven't worked out in years (or ever,) will I be able to participate in classes?",
    a: "If you haven't worked out in a while or are new to working out, our specialized instructors will guide you through class.  We will help you choose appropriate equipment, give you options to modify the workout if needed and help you execute proper form to avoid injury.  Classes are suitable for all levels...from the novice to the expert, you will have a great workout at OSF.",
  },
  {
    q: 'How do I attend a class?',
    a: "You can sign up for your preferred class in many ways.  You can book a class through our website under the \"BOOK A CLASS\" tab, download our mobile app, sign up using your MindBody account, or simply arrive to your desired class 20 min prior to the start of class and we will help you get signed up.",
    app: true,
  },
  {
    q: 'I am new to lifting.  Which classes do you suggest?',
    a: 'We know how intimidating it can be for anyone, especially a beginner, to walk into a new fitness studio/gym.  However, at One Spark Fitness, we meet everyone where they are and strive to assist them in their fitness journey.  If you would like a more personal introduction to lifting, we suggest you attend our Small Group Personal Training class.  The class is private and limited to 6 participants.  If you are interested in hearing more, please reach out to us to schedule a consultation.',
  },
  {
    q: 'What is Combustion?',
    a: 'Combustion is a small group personal training class geared to the more experienced lifter.  We will push you to become stronger using lifts and equipment unavailable in a large group setting.',
  },
  {
    q: 'Where can I find your schedule?',
    a: "Our schedule can be found below, on our website under 'Book A Class,' and on our Facebook and IG accounts.",
    schedule: true,
  },
]

/* ───────── Privacy ───────── */
export const privacy = [
  { p: 'This privacy policy discloses the privacy practices for onesparkfitness.com. This privacy policy applies solely to information collected by this web site. It will notify you of the following:' },
  { list: [
    'What personally identifiable information is collected from you through the web site, how it is used and with whom it may be shared.',
    'What choices are available to you regarding the use of your data.',
    'The security procedures in place to protect against the misuse of your information.',
    'How you can correct any inaccuracies in the information.',
  ] },
  { h: 'Information Collection, Use, and Sharing' },
  { p: 'We are the sole owners of the information collected on this site. We only have access to/collect information that you voluntarily give us via email or other direct contact from you. We will not sell or rent this information to anyone.' },
  { p: 'We will use your information to respond to you, regarding the reason you contacted us. We will not share your information with any third party outside of our organization.' },
  { p: 'Unless you ask us not to, we may contact you via email in the future to tell you about specials, new products or services, or changes to this privacy policy.' },
  { p: 'OPT IN CONSENT: By submitting your phone number, you are authorizing us to send you text messages and notifications. Message/data rates apply. Reply STOP to unsubscribe to a message sent from us.', strong: true },
  { h: 'Your Access to and Control Over Information' },
  { p: 'You may opt out of any future contacts from us at any time. You can do the following at any time by contacting us via the email address or phone number given on our website:' },
  { list: [
    'See what data we have about you, if any.',
    'Change/correct any data we have about you.',
    'Have us delete any data we have about you.',
    'Express any concern you have about our use of your data.',
  ] },
  { h: 'Security' },
  { p: 'We take precautions to protect your information. When you submit sensitive information via the website, your information is protected both online and offline.' },
  { p: 'While we use encryption to protect sensitive information transmitted online, we also protect your information offline. Only employees who need the information to perform a specific job (for example, billing or customer service) are granted access to personally identifiable information. The computers/servers in which we store personally identifiable information are kept in a secure environment.' },
  { h: 'Updates' },
  { p: 'Our Privacy Policy may change from time to time and all updates will be posted on this page.' },
  { p: 'If you feel that we are not abiding by this privacy policy, you should contact us immediately via telephone at 610-321-3687 or email at onesparkfitness@gmail.com.', contact: true },
]

export const marquee = ['Ignite Your Fire', 'Zumba', 'Barre', 'Pilates', 'HIIT', 'Trim & Tone', 'STRONG', 'Kickboxing', 'Yoga', 'First Class Free']
