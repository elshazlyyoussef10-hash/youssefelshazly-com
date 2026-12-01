/**
 * ✏️ ALL WEBSITE TEXT LIVES HERE.
 * Edit the English (en) and Arabic (ar) values to put in your real name, services and projects.
 */
export type Lang = "en" | "ar";

export const contactInfo = {
  email: "elshazlyyoussef10@gmail.com",
  socials: [
    { name: "GitHub", url: "https://github.com/elshazlyyoussef10-hash" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/youssef-elshazly-3b0b44437" },
  ],
};

const en = {
  meta: {
    title: "Youssef Elshazly — Web Designer · HTML & CSS",
    description: "Portfolio of Youssef Elshazly, a web designer creating clean, responsive websites with HTML and CSS for individuals and small businesses.",
  },
  nav: { services: "Services", work: "Work", about: "About", skills: "Skills", process: "Process", contact: "Contact", hire: "Hire me", langToggle: "عربي", themeToggle: "Toggle theme", menu: "Menu" },
  hero: {
    available: "Available for new projects",
    name: "Youssef Elshazly",
    title: "Web Designer · HTML & CSS",
    tagline: "I design clean, responsive websites for individuals and small businesses.",
    hire: "Hire me",
    work: "View my work",
    photoAlt: "Portrait of Youssef Elshazly",
  },
  services: {
    eyebrow: "Services",
    heading: "What I can do for you",
    items: [
      { icon: "palette", title: "Landing Pages", text: "A focused page that presents your idea, service, or event clearly on any screen." },
      { icon: "code", title: "Portfolio & Personal Websites", text: "A simple website to introduce yourself and bring your work and contact details together." },
      { icon: "sparkles", title: "Responsive, Mobile-Friendly Layouts", text: "Layouts that adapt smoothly to phones, tablets, and desktop screens." },
      { icon: "message", title: "Website Fixes & Improvements", text: "Updates to layout, styling, spacing, and responsiveness for your existing website." },
    ],
  },
  portfolio: {
    eyebrow: "Portfolio",
    heading: "Selected work",
    items: [
      {
        title: "This Portfolio Website",
        category: "Web Design",
        text: "A bilingual, responsive portfolio with dark mode, built to present my services and make it easy to get in touch.",
        url: "https://github.com/elshazlyyoussef10-hash/youssefelshazly-com",
        linkLabel: "View on GitHub",
      },
    ],
    more: {
      title: "See more projects on GitHub",
      text: "Explore my code and follow new projects as I keep learning and building.",
      action: "Open GitHub",
      url: "https://github.com/elshazlyyoussef10-hash",
    },
  },
  about: {
    eyebrow: "About me",
    heading: "Design with purpose, code with care",
    bio: [
      "I'm Youssef, a web designer building clean, responsive websites with HTML and CSS.",
      "I'm currently learning JavaScript and improving my skills through hands-on projects. I can communicate with you in Arabic or English.",
    ],
    stats: [
      { value: "HTML & CSS", label: "Core skills" },
      { value: "JavaScript", label: "Learning now" },
      { value: "2", label: "Languages: Arabic & English" },
    ],
  },
  skills: {
    eyebrow: "Skills",
    heading: "Tools & expertise",
    badges: ["HTML5", "CSS3", "Responsive Design", "Git & GitHub", "JavaScript (learning)"],
  },
  process: {
    eyebrow: "Process",
    heading: "How I work",
    steps: [
      { number: "1", title: "Discuss your idea", text: "We talk about what you need, your goals, and the pages your site should include." },
      { number: "2", title: "Design", text: "I create a clean layout and share it with you for feedback." },
      { number: "3", title: "Build", text: "I turn the design into a responsive website using HTML and CSS." },
      { number: "4", title: "Launch & support", text: "I help you publish the site and make small adjustments after launch." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let's work together",
    text: "Have a project in mind? Send me a message and I'll get back to you as soon as I can.",
    name: "Name", email: "Email", message: "Message",
    namePh: "Your name", emailPh: "you@example.com", messagePh: "Tell me about your project…",
    send: "Send message",
    emailSubject: "Website project inquiry",
    successTitle: "Opening your email app…",
    successText: "Your message is ready to send. If nothing opens, you can copy my email address instead.",
    errors: { name: "Please enter your name", email: "Please enter a valid email", message: "Message should be at least 10 characters", tooLong: "Too long" },
    emailLabel: "Email me",
    copy: "Copy",
    copied: "Copied!",
    copyError: "Could not copy automatically. Please select the email address above.",
    followLabel: "Follow me",
  },
  footer: { rights: "All rights reserved.", backToTop: "Back to top" },
};

const ar: typeof en = {
  meta: {
    title: "يوسف الشاذلي — مصمم مواقع · HTML و CSS",
    description: "معرض أعمال يوسف الشاذلي، مصمم مواقع ينشئ مواقع نظيفة ومتجاوبة باستخدام HTML وCSS للأفراد والشركات الصغيرة.",
  },
  nav: { services: "الخدمات", work: "الأعمال", about: "نبذة", skills: "المهارات", process: "طريقة العمل", contact: "تواصل", hire: "وظّفني", langToggle: "EN", themeToggle: "تبديل المظهر", menu: "القائمة" },
  hero: {
    available: "متاح لمشاريع جديدة",
    name: "يوسف الشاذلي",
    title: "مصمم مواقع · HTML و CSS",
    tagline: "أصمم مواقع نظيفة ومتجاوبة للأفراد والشركات الصغيرة.",
    hire: "وظّفني",
    work: "شاهد أعمالي",
    photoAlt: "صورة يوسف الشاذلي",
  },
  services: {
    eyebrow: "الخدمات",
    heading: "ماذا يمكنني أن أقدّم لك",
    items: [
      { icon: "palette", title: "صفحات الهبوط", text: "صفحة مركّزة تعرض فكرتك أو خدمتك أو فعاليتك بوضوح على أي شاشة." },
      { icon: "code", title: "مواقع الأعمال والمواقع الشخصية", text: "موقع بسيط يعرّف بك ويجمع أعمالك وبيانات التواصل معك في مكان واحد." },
      { icon: "sparkles", title: "تصاميم متجاوبة ومناسبة للموبايل", text: "تصاميم تتكيّف بسلاسة مع شاشات الموبايل والتابلت والكمبيوتر." },
      { icon: "message", title: "إصلاحات وتحسينات المواقع", text: "تعديلات على التخطيط والتنسيق والمسافات والتجاوب لموقعك الحالي." },
    ],
  },
  portfolio: {
    eyebrow: "الأعمال",
    heading: "أعمال مختارة",
    items: [
      {
        title: "موقع معرض الأعمال هذا",
        category: "تصميم مواقع",
        text: "معرض أعمال متجاوب بالعربية والإنجليزية مع وضع ليلي، مصمم لعرض خدماتي وتسهيل التواصل معي.",
        url: "https://github.com/elshazlyyoussef10-hash/youssefelshazly-com",
        linkLabel: "عرض على GitHub",
      },
    ],
    more: {
      title: "شاهد المزيد من المشاريع على GitHub",
      text: "اطّلع على أكوادي وتابع المشاريع الجديدة بينما أواصل التعلم والبناء.",
      action: "فتح GitHub",
      url: "https://github.com/elshazlyyoussef10-hash",
    },
  },
  about: {
    eyebrow: "نبذة عني",
    heading: "تصميم بهدف، وبرمجة بعناية",
    bio: [
      "أنا يوسف، مصمم مواقع أبني مواقع نظيفة ومتجاوبة باستخدام HTML وCSS.",
      "أتعلم JavaScript حالياً وأطوّر مهاراتي من خلال مشاريع عملية، ويمكنني التواصل معك بالعربية أو الإنجليزية.",
    ],
    stats: [
      { value: "HTML و CSS", label: "مهارات أساسية" },
      { value: "JavaScript", label: "أتعلمها حالياً" },
      { value: "٢", label: "اللغتان: العربية والإنجليزية" },
    ],
  },
  skills: {
    eyebrow: "المهارات",
    heading: "الأدوات والخبرات",
    badges: ["HTML5", "CSS3", "تصميم متجاوب", "Git و GitHub", "JavaScript (أتعلمها)"],
  },
  process: {
    eyebrow: "طريقة العمل",
    heading: "كيف أعمل",
    steps: [
      { number: "١", title: "نناقش فكرتك", text: "نتحدث عن احتياجك وأهدافك والصفحات التي يجب أن يتضمنها موقعك." },
      { number: "٢", title: "التصميم", text: "أصمم تخطيطاً نظيفاً وأشاركه معك لمعرفة ملاحظاتك." },
      { number: "٣", title: "البناء", text: "أحوّل التصميم إلى موقع متجاوب باستخدام HTML وCSS." },
      { number: "٤", title: "الإطلاق والدعم", text: "أساعدك في نشر الموقع وإجراء تعديلات بسيطة بعد الإطلاق." },
    ],
  },
  contact: {
    eyebrow: "تواصل",
    heading: "لنعمل معاً",
    text: "لديك مشروع في ذهنك؟ أرسل لي رسالة وسأرد عليك في أقرب وقت ممكن.",
    name: "الاسم", email: "البريد الإلكتروني", message: "الرسالة",
    namePh: "اسمك", emailPh: "you@example.com", messagePh: "أخبرني عن مشروعك…",
    send: "إرسال الرسالة",
    emailSubject: "استفسار عن مشروع موقع",
    successTitle: "جارٍ فتح تطبيق البريد…",
    successText: "رسالتك جاهزة للإرسال. إذا لم يفتح التطبيق، يمكنك نسخ عنوان بريدي بدلاً من ذلك.",
    errors: { name: "يرجى إدخال اسمك", email: "يرجى إدخال بريد إلكتروني صحيح", message: "يجب ألا تقل الرسالة عن ١٠ أحرف", tooLong: "النص طويل جداً" },
    emailLabel: "راسلني",
    copy: "نسخ",
    copied: "تم النسخ!",
    copyError: "تعذّر النسخ تلقائياً. يرجى تحديد عنوان البريد الإلكتروني أعلاه ونسخه.",
    followLabel: "تابعني",
  },
  footer: { rights: "جميع الحقوق محفوظة.", backToTop: "العودة للأعلى" },
};

export const content = { en, ar };
export type Content = typeof en;
