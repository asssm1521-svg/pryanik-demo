// ============================================================
//  НАСТРОЙКИ САЙТА «Пряник». Правь только текст внутри кавычек.
// ============================================================
window.SITE = {
  brand: "Пряник",
  businessType: "кондитерская студия",
  tagline: "Кондитерская студия · Новосибирск",
  lead: "Расписные пряники на заказ: к праздникам, для детских садов и школ, с логотипом вашей компании. Есть доставка.",
  description: "Кондитерская студия «Пряник» в Новосибирске. Расписные пряники на заказ: праздничные, детские, именные и с логотипом. Доставка.",

  // Категории заказов. Цены условные: уточнить у владельца и вписать в price
  services: [
    { name: "Праздничные наборы",  note: "Новый год, День осени и другие праздники", price: "по запросу" },
    { name: "Детские пряники",     note: "День рождения, детский сад, школа, выпускной", price: "по запросу" },
    { name: "Пряники с логотипом", note: "Подарки партнёрам и сотрудникам",           price: "по запросу" },
    { name: "Именные пряники",     note: "С именем и поздравлением",                  price: "по запросу" }
  ],

  bookingText: "Расскажите, что хотите заказать: тема, количество и дата получения. Мы перезвоним, уточним детали и срок.",
  successText: "Заявка принята. Мы перезвоним и уточним детали.",
  consentText: "Нажимая кнопку, вы соглашаетесь на обработку персональных данных",

  booking: null,
  promo: null,
  masters: [],
  reviews: [],
  gallery: [
    { src: "images/gift.jpg",      alt: "Пряник-подарок с ленточкой" },
    { src: "images/butterfly.jpg", alt: "Пряники с бабочками и бантом" },
    { src: "images/sheep.jpg",     alt: "Новогодние пряники с барашками" },
    { src: "images/capybara1.jpg", alt: "Пряник с капибарой в шарфе" },
    { src: "images/cat.jpg",       alt: "Пряник с рыжим котёнком" },
    { src: "images/reindeer.jpg",  alt: "Новогодние пряники" },
    { src: "images/book.jpg",      alt: "Осенний пряник с книгой и листьями" },
    { src: "images/capybara2.jpg", alt: "Осенние пряники с капибарами" }
  ],
  heroImage: "",

  comment: { label: "Что нужно (количество, тема, пожелания)", placeholder: "Например: 20 пряников на день рождения, тема «Единорог»" },

  address: ["ЖК Радужный каскад, Стартовая улица, 1", "Новосибирск"],
  phone: "+7 923 703-40-40",
  hours: "Ежедневно 10:00–22:00, по предварительному звонку",

  // Ссылки на мессенджеры и ВКонтакте: возьми из карточки студии
  telegram: "",
  whatsapp: "",
  vk: "",

  workerUrl: "https://cherta-form.asssm1521.workers.dev",
  accent: "#b5651d",

  // Светлая красочная тема
  theme: {
    scheme: "light",
    bg: "#fff8ef",
    ink: "#3b2a22",
    muted: "#7d6556",
    line: "#ecd9c6",
    accent: "#b5651d",
    onAccent: "#ffffff",
    surface: "#ffffff",
    danger: "#b3261e",
    fontHead: '"Nunito", "Segoe UI", sans-serif',
    fontBody: '"Nunito", "Segoe UI", sans-serif',
    headWeight: "800",
    fontsUrl: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap",
    background: "radial-gradient(circle at 10% 6%, #ffd6e0 0, transparent 34%), radial-gradient(circle at 92% 14%, #d3f0e0 0, transparent 32%), radial-gradient(circle at 80% 46%, #fff1b8 0, transparent 34%), radial-gradient(circle at 6% 68%, #d6e6ff 0, transparent 34%), radial-gradient(circle at 90% 92%, #ffd9c2 0, transparent 34%), #fff8ef"
  },
  decoration: "",

  demo: true,
  demoText: "Макет сайта для кондитерской студии «Пряник». Тексты и цены условные, фото будут ваши",

  labels: {
    "nav-services": "Каталог",
    "nav-booking": "Заказ",
    "services-eyebrow": "Что делаем",
    "services-title": "Пряники на заказ",
    "booking-eyebrow": "Заказ",
    "booking-title": "Оставить заявку",
    "gallery-eyebrow": "Работы",
    "gallery-title": "Наши пряники",
    "service-label": "Что заказать",
    "service-placeholder": "Выберите тему",
    "date-label": "Дата получения",
    submit: "Оставить заявку",
    bookCta: "Заказать",
    formError: "Заполните имя, телефон, тему и дату."
  },

  legal: { owner: "Кондитерская студия «Пряник»", inn: "", email: "" },
  cookieBanner: false
};
