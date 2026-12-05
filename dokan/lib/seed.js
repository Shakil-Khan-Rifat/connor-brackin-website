// Demo content for a fresh store. Everything here is editable from the admin panel.
const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

module.exports = function seed() {
  const now = Date.now();
  const day = 86400000;

  const categories = [
    { id: 'fashion', name: 'ফ্যাশন', image: u('1490481651871-ab68de25d43d'), tagline: 'নতুন সিজনের কালেকশন' },
    { id: 'gadgets', name: 'গ্যাজেট', image: u('1505740420928-5e560c06d30e'), tagline: 'স্মার্ট লাইফের সঙ্গী' },
    { id: 'beauty', name: 'বিউটি ও কেয়ার', image: u('1620916566398-39f1143ab7be'), tagline: 'নিজের যত্নে সেরাটা' },
    { id: 'home', name: 'হোম ও লিভিং', image: u('1586023492125-27b2c045efd7'), tagline: 'ঘর সাজান মনের মতো' },
    { id: 'accessories', name: 'এক্সেসরিজ', image: u('1584917865442-de89df76afd3'), tagline: 'স্টাইলের শেষ ছোঁয়া' },
  ];

  const p = (o, i) => ({
    id: 'p' + (1001 + i),
    active: true,
    featured: false,
    badge: '',
    stock: 25,
    options: [],
    comparePrice: 0,
    sold: 0,
    createdAt: now - i * day,
    ...o,
  });

  const products = [
    { title: 'ক্লাসিক মিনিমাল রিস্টওয়াচ', category: 'accessories', price: 2450, comparePrice: 3200, featured: true, badge: 'বেস্টসেলার', sold: 214,
      images: [u('1523275335684-37898b6baf30'), u('1524592094714-0f0654e20314')],
      description: 'পরিচ্ছন্ন ডায়াল, হালকা স্টেইনলেস স্টিল বডি আর আরামদায়ক স্ট্র্যাপ। অফিস থেকে আড্ডা, সব জায়গায় মানিয়ে যায়।\n\n• ওয়াটার রেজিস্ট্যান্ট (৩ ATM)\n• জাপানি কোয়ার্টজ মুভমেন্ট\n• ৬ মাসের ওয়ারেন্টি',
      options: [{ name: 'রং', values: ['সিলভার', 'গোল্ড', 'ব্ল্যাক'] }] },
    { title: 'ওয়্যারলেস নয়েজ-ক্যানসেলিং হেডফোন', category: 'gadgets', price: 4890, comparePrice: 6500, featured: true, badge: 'নতুন', sold: 132,
      images: [u('1505740420928-5e560c06d30e'), u('1583394838336-acd977736f90')],
      description: 'একটানা ৪০ ঘণ্টা ব্যাটারি, গভীর বেস আর অ্যাকটিভ নয়েজ ক্যানসেলিং। ভ্রমণ, কাজ বা গান শোনার জন্য আদর্শ।\n\n• ব্লুটুথ ৫.৩\n• ১০ মিনিট চার্জে ৫ ঘণ্টা প্লেব্যাক\n• ফোল্ডেবল ডিজাইন' },
    { title: 'রানার এয়ার স্নিকার্স', category: 'fashion', price: 3650, comparePrice: 4200, featured: true, sold: 341,
      images: [u('1542291026-7eec264c27ff'), u('1600185365483-26d7a4cc7519')],
      description: 'হালকা ওজনের মেশ আপার আর কুশনড সোল — সারাদিন হাঁটলেও পা থাকবে আরামে।',
      options: [{ name: 'সাইজ', values: ['৩৯', '৪০', '৪১', '৪২', '৪৩', '৪৪'] }] },
    { title: 'হাইড্রেটিং ফেস সিরাম', category: 'beauty', price: 1250, comparePrice: 1600, featured: true, badge: 'জনপ্রিয়', sold: 512,
      images: [u('1620916566398-39f1143ab7be'), u('1612817288484-6f916006741a')],
      description: 'হায়ালুরোনিক অ্যাসিড ও ভিটামিন বি৫ সমৃদ্ধ হালকা সিরাম। ত্বককে রাখে সতেজ, কোমল ও উজ্জ্বল।\n\n• সব ধরনের ত্বকের জন্য\n• প্যারাবেন ফ্রি\n• ৩০ মিলি' },
    { title: 'প্রিমিয়াম কটন বেসিক টি-শার্ট', category: 'fashion', price: 690, comparePrice: 950, sold: 820,
      images: [u('1521572163474-6864f9cf17ab'), u('1503341504253-dff4815485f1')],
      description: '১০০% কম্বড কটন, ১৮০ জিএসএম। নরম, টেকসই আর বারবার ধোয়ার পরও আকার ঠিক থাকে।',
      options: [{ name: 'সাইজ', values: ['M', 'L', 'XL', 'XXL'] }, { name: 'রং', values: ['সাদা', 'কালো', 'নেভি'] }] },
    { title: 'লেদার টোট ব্যাগ', category: 'accessories', price: 2890, comparePrice: 0, featured: true, sold: 96,
      images: [u('1584917865442-de89df76afd3'), u('1548036328-c9fa89d128fa')],
      description: 'প্রশস্ত, মজবুত আর স্টাইলিশ। ল্যাপটপ, বই আর দৈনন্দিন প্রয়োজনীয় সবকিছু একসাথে।' },
    { title: 'স্মার্টওয়াচ প্রো', category: 'gadgets', price: 5490, comparePrice: 6990, badge: 'অফার', sold: 177,
      images: [u('1546868871-7041f2a55e12'), u('1523275335684-37898b6baf30')],
      description: 'হার্ট রেট, ঘুম ও স্টেপ ট্র্যাকিং, নোটিফিকেশন আর ৭ দিনের ব্যাটারি — সব এক ঘড়িতে।' },
    { title: 'সিরামিক কফি মগ সেট (২ পিস)', category: 'home', price: 850, comparePrice: 1100, sold: 260,
      images: [u('1514228742587-6b1558fcca3d'), u('1610701596007-11502861dcfa')],
      description: 'হাতে তৈরি ফিনিশের সিরামিক মগ। সকালের চা-কফি হোক আরও সুন্দর।' },
    { title: 'নর্ডিক অ্যাকসেন্ট চেয়ার', category: 'home', price: 8900, comparePrice: 11500, featured: true, sold: 41,
      images: [u('1586023492125-27b2c045efd7'), u('1592078615290-033ee584e267')],
      description: 'কাঠের মজবুত ফ্রেম আর নরম কুশন। বসার ঘর, বেডরুম বা পড়ার কোণে — সবখানে মানানসই।' },
    { title: 'সিগনেচার পারফিউম ৫০ মিলি', category: 'beauty', price: 2190, comparePrice: 2800, sold: 158,
      images: [u('1594035910387-fea47794261f'), u('1585386959984-a4155224a1ad')],
      description: 'উষ্ণ কাঠ আর ফুলের মিশ্রণে দীর্ঘস্থায়ী সুবাস। ৮–১০ ঘণ্টা স্থায়ী।' },
    { title: 'পোলারয়েড ইনস্ট্যান্ট ক্যামেরা', category: 'gadgets', price: 7800, comparePrice: 0, badge: 'নতুন', sold: 23,
      images: [u('1526170375885-4d8ecf77b99f')],
      description: 'ক্লিক করুন আর মুহূর্তেই হাতে পান ছবি। ভ্রমণ আর উৎসবের স্মৃতি ধরে রাখুন।' },
    { title: 'ট্রাভেল ব্যাকপ্যাক', category: 'accessories', price: 2350, comparePrice: 2990, sold: 189,
      images: [u('1553062407-98eeb64c6a62')],
      description: 'ওয়াটার-রেজিস্ট্যান্ট ফ্যাব্রিক, ১৫.৬" ল্যাপটপ স্লিভ আর ইউএসবি চার্জিং পোর্ট।' },
    { title: 'পোলারাইজড সানগ্লাস', category: 'accessories', price: 1150, comparePrice: 1500, sold: 302,
      images: [u('1572635196237-14b3f281503f')],
      description: 'UV400 সুরক্ষা আর হালকা ফ্রেম। রোদেও চোখ থাকবে আরামে।' },
    { title: 'ওভারসাইজ হুডি', category: 'fashion', price: 1590, comparePrice: 1990, sold: 145,
      images: [u('1556821840-3a63f95609a7')],
      description: 'ভেতরে নরম ফ্লিস, রিল্যাক্সড ফিট। শীতের সন্ধ্যার প্রিয় সঙ্গী।',
      options: [{ name: 'সাইজ', values: ['M', 'L', 'XL'] }] },
    { title: 'স্কিনকেয়ার এসেনশিয়াল কিট', category: 'beauty', price: 2650, comparePrice: 3400, badge: 'কম্বো', sold: 88,
      images: [u('1608571423902-eed4a5ad8108'), u('1571781926291-c477ebfd024b')],
      description: 'ক্লিনজার, টোনার, ময়েশ্চারাইজার ও সানস্ক্রিন — প্রতিদিনের রুটিনের সম্পূর্ণ সেট।' },
    { title: 'মিনিমাল ডেস্ক ল্যাম্প', category: 'home', price: 1890, comparePrice: 0, sold: 64,
      images: [u('1524758631624-e2822e304c36')],
      description: 'তিন লেভেলের ব্রাইটনেস, চোখের আরামদায়ক উষ্ণ আলো। পড়া ও কাজের জন্য আদর্শ।' },
  ].map(p);

  const sampleOrders = [
    { name: 'রাকিব হাসান', phone: '01711223344', district: 'ঢাকা', address: 'বাড়ি ১২, রোড ৫, ধানমন্ডি', status: 'pending', items: [[0, 1], [3, 2]], ago: 0.1 },
    { name: 'নুসরাত জাহান', phone: '01819556677', district: 'চট্টগ্রাম', address: 'আগ্রাবাদ, বাণিজ্যিক এলাকা', status: 'confirmed', items: [[2, 1]], ago: 0.6 },
    { name: 'তানভীর আহমেদ', phone: '01922334455', district: 'ঢাকা', address: 'সেক্টর ৭, উত্তরা', status: 'shipped', items: [[1, 1], [4, 3]], ago: 1.3 },
    { name: 'সাদিয়া ইসলাম', phone: '01611998877', district: 'সিলেট', address: 'জিন্দাবাজার', status: 'delivered', items: [[5, 1]], ago: 2.2 },
    { name: 'মাহমুদুল করিম', phone: '01511442233', district: 'রাজশাহী', address: 'সাহেব বাজার', status: 'delivered', items: [[7, 2], [9, 1]], ago: 3.4 },
    { name: 'ফারহানা আক্তার', phone: '01312665544', district: 'ঢাকা', address: 'মিরপুর ১০', status: 'cancelled', items: [[12, 1]], ago: 4.5 },
    { name: 'আরিফ চৌধুরী', phone: '01755889900', district: 'খুলনা', address: 'সোনাডাঙ্গা', status: 'delivered', items: [[6, 1]], ago: 5.6 },
  ];

  const settings = {
    storeName: 'দোকান',
    tagline: 'প্রতিদিনের সেরা জিনিস, এক ঠিকানায়',
    logoText: 'দোকান',
    accent: '#ff5a36',
    phone: '০১৭০০-০০০০০০',
    whatsapp: '8801700000000',
    email: 'hello@example.com',
    address: 'ঢাকা, বাংলাদেশ',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    announcements: [
      'সারা বাংলাদেশে ক্যাশ অন ডেলিভারি',
      '৳২,৫০০+ অর্ডারে ফ্রি ডেলিভারি',
      'পণ্য হাতে পেয়ে টাকা দিন',
      '৭ দিনের সহজ রিটার্ন',
    ],
    heroEyebrow: 'নতুন কালেকশন ২০২৬',
    heroTitle: 'যা ভালোবাসেন, তা-ই এখন দরজায়',
    heroSubtitle: 'বাছাই করা মানসম্মত পণ্য, ন্যায্য দাম আর ঝামেলাহীন ক্যাশ অন ডেলিভারি। অর্ডার করুন আজই, টাকা দিন পণ্য হাতে পেয়ে।',
    heroImages: [u('1483985988355-763728e1935b', 1200), u('1441986300917-64674bd600d8', 900), u('1515886657613-9f3515b0c78f', 900)],
    promoTitle: 'মেগা উইকেন্ড সেল',
    promoText: 'নির্বাচিত পণ্যে ৪০% পর্যন্ত ছাড়। সীমিত সময়ের অফার।',
    promoImage: u('1607082348824-0a96f2a4b9da', 1600),
    promoEnds: new Date(now + 3 * day).toISOString().slice(0, 16),
    deliveryInsideDhaka: 70,
    deliveryOutsideDhaka: 130,
    freeDeliveryMin: 2500,
    reviews: [
      { name: 'সুমাইয়া রহমান', city: 'ঢাকা', text: 'অর্ডার করার পরদিনই পণ্য হাতে পেয়েছি। প্যাকেজিং দারুণ, আর পণ্য হুবহু ছবির মতো।' },
      { name: 'ইমরান হোসেন', city: 'চট্টগ্রাম', text: 'ক্যাশ অন ডেলিভারি থাকায় নিশ্চিন্তে অর্ডার করেছি। কোয়ালিটি সত্যিই প্রিমিয়াম।' },
      { name: 'তাসনিম আক্তার', city: 'সিলেট', text: 'কাস্টমার সার্ভিস খুবই আন্তরিক। সাইজ বদলাতে চেয়েছিলাম, এক দিনেই সমাধান।' },
      { name: 'রাশেদ খান', city: 'রাজশাহী', text: 'দাম অনুযায়ী মান অসাধারণ। পরিবারের জন্য আবারও অর্ডার করব।' },
      { name: 'নাফিসা ইসলাম', city: 'খুলনা', text: 'ওয়েবসাইট থেকে অর্ডার করা এত সহজ! দুই মিনিটেই কাজ শেষ।' },
      { name: 'জুবায়ের আহমেদ', city: 'গাজীপুর', text: 'ডেলিভারি ম্যান খুবই ভদ্র ছিলেন। পণ্য দেখে তারপর টাকা দিয়েছি।' },
    ],
    faqs: [
      { q: 'কীভাবে অর্ডার করব?', a: 'পছন্দের পণ্য কার্টে যোগ করুন, তারপর চেকআউটে আপনার নাম, মোবাইল নম্বর ও ঠিকানা দিন। আমরা ফোন করে অর্ডার নিশ্চিত করব।' },
      { q: 'টাকা কীভাবে পরিশোধ করব?', a: 'আমরা শুধুমাত্র ক্যাশ অন ডেলিভারি নিই। পণ্য হাতে পেয়ে, দেখে নিয়ে ডেলিভারি ম্যানকে টাকা দিন। আগে কোনো টাকা দিতে হবে না।' },
      { q: 'ডেলিভারি পেতে কত দিন লাগে?', a: 'ঢাকার ভিতরে সাধারণত ১–২ দিন এবং ঢাকার বাইরে ২–৪ কর্মদিবসের মধ্যে ডেলিভারি দেওয়া হয়।' },
      { q: 'পণ্য পছন্দ না হলে কী করব?', a: 'পণ্যে ত্রুটি থাকলে বা ভুল পণ্য পেলে ৭ দিনের মধ্যে আমাদের জানান। আমরা বিনা খরচে পরিবর্তন করে দেব।' },
      { q: 'ডেলিভারি চার্জ কত?', a: 'ঢাকার ভিতরে ৳৭০ এবং ঢাকার বাইরে ৳১৩০। ৳২,৫০০ বা তার বেশি অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি।' },
    ],
    aboutText: 'আমরা বিশ্বাস করি অনলাইনে কেনাকাটা হওয়া উচিত সহজ, নিরাপদ আর আনন্দের। তাই প্রতিটি পণ্য আমরা যাচাই করে বাছাই করি এবং পৌঁছে দিই আপনার দরজায় — টাকা দেবেন পণ্য হাতে পেয়ে।',
  };

  const orders = sampleOrders.map((o, i) => {
    const items = o.items.map(([pi, qty]) => ({
      productId: products[pi].id, title: products[pi].title, image: products[pi].images[0],
      price: products[pi].price, qty, options: {},
    }));
    const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
    const delivery = subtotal >= settings.freeDeliveryMin ? 0 : (o.district === 'ঢাকা' ? settings.deliveryInsideDhaka : settings.deliveryOutsideDhaka);
    const created = now - o.ago * day;
    return {
      id: String(1001 + i), createdAt: created, status: o.status,
      customer: { name: o.name, phone: o.phone, district: o.district, address: o.address, note: '' },
      items, subtotal, delivery, total: subtotal + delivery, payment: 'cod',
      history: [{ status: o.status, at: created }],
    };
  });

  return { settings, categories, products, orders, counters: { order: 1000 + orders.length } };
};
