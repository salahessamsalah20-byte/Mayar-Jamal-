export type Lang = "ar" | "en";
export type Cat = "decor" | "textile" | "accessories";
export type WorkId = "frame" | "acrylic" | "mirror" | "cover" | "sleeve" | "glasses";

export const PHONE = "201129680769";
export const PHONE_DISPLAY = "+20 11 29680769";

export const works: { id: WorkId; img: string; cat: Cat }[] = [
  { id: "frame", img: "/images/frame.jpg", cat: "decor" },
  { id: "acrylic", img: "/images/acrylic.jpg", cat: "decor" },
  { id: "mirror", img: "/images/mirror.jpg", cat: "decor" },
  { id: "cover", img: "/images/cover.jpg", cat: "textile" },
  { id: "sleeve", img: "/images/sleeve.jpg", cat: "textile" },
  { id: "glasses", img: "/images/glasses.jpg", cat: "accessories" },
];

const ar = {
  brand: "ميار",
  docTitle: "ميار.com | تجهيزات الأفراح بلمسة يدوية",
  nav: { home: "الرئيسية", works: "أعمالنا", why: "ليه ميار", contact: "تواصل" },
  ui: { light: "الوضع الفاتح", dark: "الوضع الداكن", language: "اللغة", close: "إغلاق", prev: "السابق", next: "التالي", whatsapp: "واتساب" },
  hero: {
    eyebrow: "HANDMADE WEDDING DETAILS",
    sub: "تجهيزات أفراح وهدايا مصنوعة يدويًا بلمسة أنيقة من اللؤلؤ والكريستال والدانتيل، بتتصمم خصيصًا باسمكم.",
    cta1: "اطلبي الآن",
    cta2: "شوفي أعمالنا",
    badge1: "✨ صناعة يدوية",
    badge2: "🤍 بأسمائكم",
  },
  works: {
    title: "أعمالنا",
    sub: "قطع مصنوعة بالحب، كل واحدة فيها حكاية",
    order: "اطلبي هذه القطعة",
    details: "التفاصيل",
    filters: { all: "الكل", decor: "ديكور", textile: "أقمشة", accessories: "إكسسوار" },
    items: {
      frame: { title: "برواز بصمات الضيوف", desc: "برواز أبيض مرصّع بالكريستال مع آية قرآنية والأسماء وتاريخ الزفاف وأماكن لبصمات الأحباب." },
      acrylic: { title: "أكريليك بأسماء العروسين", desc: "قطعة أكريليك شفافة بخط عربي مرايا فضي وقلوب، يعلوها ريشة فضية فخمة." },
      mirror: { title: "مراية الدانتيل المرصّعة", desc: "مراية فضية مزخرفة بالدانتيل الأبيض والاسم مكتوب بحبات الاستراس اللامعة." },
      cover: { title: "غطاء مخدة مطرّز", desc: "قطعة قطيفة بيضاء بحواف اللؤلؤ والدانتيل وزهور لؤلؤية بأوراق ذهبية ورسمة للعروسين." },
      sleeve: { title: "كم دانتيل للعروس", desc: "كم دانتيل فرنسي مطرّز بالخرز والزهور اللؤلؤية والكريستال يدويًا بتفاصيل ناعمة." },
      glasses: { title: "نظارات Mr & Mrs", desc: "نظارات للعروسين بكتابة مميزة، إحداهما مزيّنة بحبات اللؤلؤ للصور التذكارية." },
    },
  },
  why: {
    title: "ليه ميار؟",
    sub: "لأن التفاصيل الصغيرة بتعمل فرق كبير",
    items: [
      { t: "صناعة يدوية", d: "كل قطعة بتتعمل بحب وعناية بالتفاصيل." },
      { t: "بأسمائكم", d: "تخصيص كامل بالأسماء والتاريخ والتصميم." },
      { t: "خامات فاخرة", d: "لؤلؤ، كريستال، دانتيل وأكريليك عالي الجودة." },
      { t: "ذكرى تدوم", d: "هدايا وتجهيزات تفضل مع العروسين العمر كله." },
    ],
  },
  contact: {
    title: "تواصلي معانا",
    sub: "ابعتيلنا فكرتك وهنحولها لقطعة تفرّحك",
    name: "اسمك",
    msg: "اكتبي طلبك (القطعة، الأسماء، التاريخ...)",
    send: "إرسال عبر واتساب",
    orCall: "أو كلمينا مباشرة على",
    hello: "أهلاً ميار",
    iam: "أنا",
  },
  sheet: {
    title: "تفاصيل الطلب",
    sub: "اختاري القطعة وكمّلي التفاصيل، وهنكمل على واتساب",
    piece: "القطعة",
    couple: "أسماء العروسين",
    couplePh: "مثال: أحمد ♡ الشيماء",
    date: "تاريخ الفرح",
    qty: "الكمية",
    gift: "تغليف هدية",
    giftHint: "تغليف فاخر مع كارت إهداء",
    notes: "ملاحظات",
    notesPh: "ألوان، تفاصيل، أي طلب خاص...",
    send: "إرسال الطلب عبر واتساب",
    lines: { want: "حابة أطلب", couple: "الأسماء", date: "التاريخ", qty: "الكمية", gift: "تغليف هدية", yes: "نعم", notes: "ملاحظات" },
  },
  footer: "جميع الحقوق محفوظة",
  defaultMsg: "أهلاً ميار، حابة أستفسر عن أعمالكم",
  customMsg: "أهلاً ميار، حابة أطلب تصميم خاص",
};

const en: typeof ar = {
  brand: "Miar",
  docTitle: "Miar.com | Handmade wedding details",
  nav: { home: "Home", works: "Works", why: "Why Miar", contact: "Contact" },
  ui: { light: "Light mode", dark: "Dark mode", language: "Language", close: "Close", prev: "Previous", next: "Next", whatsapp: "WhatsApp" },
  hero: {
    eyebrow: "HANDMADE WEDDING DETAILS",
    sub: "Handcrafted wedding pieces and gifts, elegantly finished with pearls, crystals and lace — designed just for your names.",
    cta1: "Order now",
    cta2: "View our work",
    badge1: "✨ Handmade",
    badge2: "🤍 Personalized",
  },
  works: {
    title: "Our Work",
    sub: "Pieces made with love, each with its own story",
    order: "Order this piece",
    details: "Details",
    filters: { all: "All", decor: "Decor", textile: "Textile", accessories: "Accessories" },
    items: {
      frame: { title: "Guest Fingerprint Frame", desc: "A white crystal-studded frame with a Quran verse, names, the wedding date and slots for loved ones' fingerprints." },
      acrylic: { title: "Couple Names Acrylic", desc: "Clear acrylic with mirrored silver Arabic calligraphy and hearts, topped with a luxe silver feather." },
      mirror: { title: "Lace Crystal Mirror", desc: "An ornate silver mirror with white lace and the name set in sparkling rhinestones." },
      cover: { title: "Embroidered Cushion Cover", desc: "White velvet with pearl and lace trim, pearl flowers with gold leaves and an illustration of the couple." },
      sleeve: { title: "Bridal Lace Sleeve", desc: "French lace sleeve hand-embroidered with beads, pearl flowers and crystals in delicate detail." },
      glasses: { title: "Mr & Mrs Sunglasses", desc: "Sunglasses for the couple with custom lettering, one adorned with pearls for memorable photos." },
    },
  },
  why: {
    title: "Why Miar?",
    sub: "Because the little details make all the difference",
    items: [
      { t: "Handmade", d: "Every piece is made with love and care for detail." },
      { t: "Personalized", d: "Fully customized with names, dates and design." },
      { t: "Premium materials", d: "High-quality pearls, crystals, lace and acrylic." },
      { t: "Lasting memories", d: "Gifts and pieces that stay with the couple for life." },
    ],
  },
  contact: {
    title: "Get in touch",
    sub: "Send us your idea and we'll turn it into something special",
    name: "Your name",
    msg: "Write your request (piece, names, date...)",
    send: "Send via WhatsApp",
    orCall: "Or reach us directly at",
    hello: "Hello Miar",
    iam: "I'm",
  },
  sheet: {
    title: "Order details",
    sub: "Pick a piece and fill in the details — we'll continue on WhatsApp",
    piece: "Piece",
    couple: "Couple names",
    couplePh: "e.g. Ahmed ♡ Shaimaa",
    date: "Wedding date",
    qty: "Quantity",
    gift: "Gift wrapping",
    giftHint: "Premium wrapping with a greeting card",
    notes: "Notes",
    notesPh: "Colors, details, any special request...",
    send: "Send order via WhatsApp",
    lines: { want: "I'd like to order", couple: "Names", date: "Date", qty: "Quantity", gift: "Gift wrapping", yes: "Yes", notes: "Notes" },
  },
  footer: "All rights reserved",
  defaultMsg: "Hello Miar, I'd like to ask about your work",
  customMsg: "Hello Miar, I'd like a custom design",
};

export const dict = { ar, en };
export type Dict = typeof ar;

export const wa = (text?: string) => `https://wa.me/${PHONE}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
