/**
 * ✏️ ALL WEBSITE TEXT LIVES HERE.
 * Edit the English (en) and Arabic (ar) values to put in your real name, services and projects.
 */
export type Lang = "en" | "ar";

export const contactInfo = {
  email: "elshazlyyoussef10@gmail.com",
  socials: [
    { name: "GitHub", url: "https://github.com/" },
    { name: "LinkedIn", url: "https://linkedin.com/" },
    { name: "Dribbble", url: "https://dribbble.com/" },
    { name: "X", url: "https://x.com/" },
  ],
};

const en = {
  meta: { title: "Youssef Elshazly — Freelance Web Designer & Developer", description: "Portfolio of Youssef Elshazly, a freelance web designer and developer crafting fast, beautiful websites." },
  nav: { services: "Services", work: "Work", about: "About", skills: "Skills", testimonials: "Testimonials", contact: "Contact", hire: "Hire me", langToggle: "عربي", themeToggle: "Toggle theme", menu: "Menu" },
  hero: {
    available: "Available for new projects",
    name: "Youssef Elshazly",
    title: "Freelance Web Designer & Developer",
    tagline: "I design and build fast, elegant websites that help small businesses and startups stand out and grow.",
    hire: "Hire me",
    work: "View my work",
    photoAlt: "Portrait of Youssef Elshazly",
  },
  services: {
    eyebrow: "Services",
    heading: "What I can do for you",
    items: [
      { icon: "palette", title: "Web Design", text: "Clean, user-focused interfaces designed to convert visitors into customers." },
      { icon: "code", title: "Web Development", text: "Fast, accessible and responsive websites built with modern technology." },
      { icon: "sparkles", title: "Branding", text: "Logos, color systems and visual identities that make you memorable." },
      { icon: "message", title: "Consulting", text: "Clear advice on strategy, performance and the right tools for your goals." },
    ],
  },
  portfolio: {
    eyebrow: "Portfolio",
    heading: "Selected work",
    items: [
      { title: "Bloom Café", category: "Web Design", text: "A warm, mobile-first website and online menu for a local coffee shop." },
      { title: "Northwind SaaS", category: "Development", text: "Marketing site and dashboard for a B2B analytics startup." },
      { title: "Atlas Studio", category: "Branding", text: "Full brand identity for an architecture studio, from logo to guidelines." },
      { title: "Fitly App", category: "Web Design", text: "Landing page for a fitness tracking app, boosting sign-ups by 40%." },
      { title: "Verde Market", category: "E-commerce", text: "An online store for organic groceries with a smooth checkout." },
      { title: "Lumen Agency", category: "Development", text: "A fast, animated portfolio site for a creative agency." },
    ],
  },
  about: {
    eyebrow: "About me",
    heading: "Design with purpose, code with care",
    bio: [
      "I'm Youssef, a freelance designer and developer with a passion for building websites that look great and work even better.",
      "I partner closely with clients from first sketch to launch, keeping things simple, transparent and on schedule.",
    ],
    stats: [
      { value: "8+", label: "Years of experience" },
      { value: "120+", label: "Projects completed" },
      { value: "90+", label: "Happy clients" },
    ],
  },
  skills: {
    eyebrow: "Skills",
    heading: "Tools & expertise",
    bars: [
      { name: "UI / UX Design", level: 95 },
      { name: "HTML & CSS", level: 95 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "React", level: 85 },
      { name: "Branding", level: 80 },
    ],
    badges: ["Figma", "React", "Next.js", "Tailwind CSS", "Node.js", "WordPress", "Webflow", "SEO", "Accessibility", "Adobe Illustrator"],
  },
  testimonials: {
    eyebrow: "Testimonials",
    heading: "What clients say",
    items: [
      { quote: "Youssef completely transformed our online presence. The new site is beautiful and our bookings doubled.", name: "Sarah Chen", role: "Owner, Bloom Café" },
      { quote: "Professional, fast and a pleasure to work with. Youssef understood exactly what we needed.", name: "James Walker", role: "CEO, Northwind" },
      { quote: "Our new brand finally feels like us. Highly recommended for any creative project.", name: "Lina Haddad", role: "Founder, Atlas Studio" },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let's work together",
    text: "Have a project in mind? Send me a message and I'll get back to you within 24 hours.",
    name: "Name", email: "Email", message: "Message",
    namePh: "Your name", emailPh: "you@example.com", messagePh: "Tell me about your project…",
    send: "Send message",
    sending: "Sending…",
    successTitle: "Message sent!",
    successText: "Thanks for reaching out — I'll reply soon.",
    errors: { name: "Please enter your name", email: "Please enter a valid email", message: "Message should be at least 10 characters", tooLong: "Too long" },
    emailLabel: "Email me",
    followLabel: "Follow me",
  },
  footer: { rights: "All rights reserved.", backToTop: "Back to top" },
};

const ar: typeof en = {
  meta: { title: "يوسف الشاذلي — مصمم ومطور مواقع مستقل", description: "معرض أعمال يوسف الشاذلي، مصمم ومطور مواقع مستقل يبني مواقع سريعة وجميلة." },
  nav: { services: "الخدمات", work: "الأعمال", about: "نبذة", skills: "المهارات", testimonials: "آراء العملاء", contact: "تواصل", hire: "وظّفني", langToggle: "EN", themeToggle: "تبديل المظهر", menu: "القائمة" },
  hero: {
    available: "متاح لمشاريع جديدة",
    name: "يوسف الشاذلي",
    title: "مصمم ومطور مواقع مستقل",
    tagline: "أصمم وأبني مواقع سريعة وأنيقة تساعد الشركات الصغيرة والناشئة على التميّز والنمو.",
    hire: "وظّفني",
    work: "شاهد أعمالي",
    photoAlt: "صورة يوسف الشاذلي",
  },
  services: {
    eyebrow: "الخدمات",
    heading: "ماذا يمكنني أن أقدّم لك",
    items: [
      { icon: "palette", title: "تصميم المواقع", text: "واجهات نظيفة تركّز على المستخدم وتحوّل الزوار إلى عملاء." },
      { icon: "code", title: "تطوير المواقع", text: "مواقع سريعة ومتجاوبة وسهلة الوصول مبنية بأحدث التقنيات." },
      { icon: "sparkles", title: "الهوية البصرية", text: "شعارات وألوان وهويات بصرية تجعل علامتك لا تُنسى." },
      { icon: "message", title: "الاستشارات", text: "نصائح واضحة حول الاستراتيجية والأداء والأدوات المناسبة لأهدافك." },
    ],
  },
  portfolio: {
    eyebrow: "الأعمال",
    heading: "أعمال مختارة",
    items: [
      { title: "مقهى بلوم", category: "تصميم مواقع", text: "موقع دافئ وقائمة طعام إلكترونية لمقهى محلي." },
      { title: "نورثويند", category: "تطوير", text: "موقع تسويقي ولوحة تحكم لشركة تحليلات ناشئة." },
      { title: "استوديو أطلس", category: "هوية بصرية", text: "هوية متكاملة لاستوديو معماري من الشعار إلى الدليل." },
      { title: "تطبيق فِتلي", category: "تصميم مواقع", text: "صفحة هبوط لتطبيق لياقة رفعت التسجيلات بنسبة ٤٠٪." },
      { title: "فيردي ماركت", category: "متجر إلكتروني", text: "متجر إلكتروني للبقالة العضوية بتجربة شراء سلسة." },
      { title: "وكالة لومن", category: "تطوير", text: "موقع سريع ومتحرك لوكالة إبداعية." },
    ],
  },
  about: {
    eyebrow: "نبذة عني",
    heading: "تصميم بهدف، وبرمجة بعناية",
    bio: [
      "أنا يوسف، مصمم ومطور مستقل شغوف ببناء مواقع تبدو رائعة وتعمل بشكل أفضل.",
      "أعمل عن قرب مع عملائي من أول فكرة حتى الإطلاق، ببساطة ووضوح والتزام بالمواعيد.",
    ],
    stats: [
      { value: "+٨", label: "سنوات خبرة" },
      { value: "+١٢٠", label: "مشروع منجز" },
      { value: "+٩٠", label: "عميل سعيد" },
    ],
  },
  skills: {
    eyebrow: "المهارات",
    heading: "الأدوات والخبرات",
    bars: [
      { name: "تصميم واجهات وتجربة المستخدم", level: 95 },
      { name: "HTML و CSS", level: 95 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "React", level: 85 },
      { name: "الهوية البصرية", level: 80 },
    ],
    badges: ["Figma", "React", "Next.js", "Tailwind CSS", "Node.js", "WordPress", "Webflow", "SEO", "إمكانية الوصول", "Adobe Illustrator"],
  },
  testimonials: {
    eyebrow: "آراء العملاء",
    heading: "ماذا يقول العملاء",
    items: [
      { quote: "غيّر يوسف حضورنا الرقمي بالكامل. الموقع الجديد رائع وتضاعفت حجوزاتنا.", name: "سارة تشين", role: "مالكة مقهى بلوم" },
      { quote: "محترف وسريع ومن الممتع العمل معه. فهم تماماً ما نحتاجه.", name: "جيمس ووكر", role: "الرئيس التنفيذي، نورثويند" },
      { quote: "هويتنا الجديدة تعبّر عنا أخيراً. أنصح به لأي مشروع إبداعي.", name: "لينا حداد", role: "مؤسسة استوديو أطلس" },
    ],
  },
  contact: {
    eyebrow: "تواصل",
    heading: "لنعمل معاً",
    text: "لديك مشروع في ذهنك؟ أرسل لي رسالة وسأرد عليك خلال ٢٤ ساعة.",
    name: "الاسم", email: "البريد الإلكتروني", message: "الرسالة",
    namePh: "اسمك", emailPh: "you@example.com", messagePh: "أخبرني عن مشروعك…",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    successTitle: "تم إرسال الرسالة!",
    successText: "شكراً لتواصلك — سأرد قريباً.",
    errors: { name: "يرجى إدخال اسمك", email: "يرجى إدخال بريد إلكتروني صحيح", message: "يجب ألا تقل الرسالة عن ١٠ أحرف", tooLong: "النص طويل جداً" },
    emailLabel: "راسلني",
    followLabel: "تابعني",
  },
  footer: { rights: "جميع الحقوق محفوظة.", backToTop: "العودة للأعلى" },
};

export const content = { en, ar };
export type Content = typeof en;
