export const DOMAINS = [
  { id: "all", label: "Все системы", color: "#161614" },
  { id: "devops", label: "DevOps & Сети", color: "#1d4ed8" },
  { id: "frontend", label: "Web & Frontend", color: "#0f766e" },
  { id: "backend", label: "Backend & Автоматизация", color: "#b45309" },
  { id: "iot", label: "IoT & Инженерия", color: "#57534e" },
];

export const SPEC_RAIL = [
  { key: "Роль", value: "Fullstack · DevOps · Системы безопасности" },
  { key: "Экосистема", value: "nrty.dev", href: "https://nrty.dev" },
  { key: "Локация", value: "Алматы, Казахстан (UTC+5)" },
  { key: "Формат", value: "Удалённо / Алматы / Проекты" },
  { key: "GitHub", value: "github.com/Yeeerniyaz", href: "https://github.com/Yeeerniyaz" },
];

export const PROJECTS = [
  {
    id: "castbox",
    index: "01",
    title: "CastBox",
    category: "Remote Access",
    domainKey: "devops",
    year: "2026",
    status: "LIVE",
    summary:
      "Собственный сервис удалённого доступа для Windows, Linux и Android. Self-hosted инфраструктура на Ubuntu, Docker, Nginx, Headscale mesh-сети и Cloudflare Tunnel.",
    architecture:
      "Независимый relay и rendezvous-сервер, приватная mesh-сеть на Headscale, автоматическая генерация PDF-инструкций и рассылка через корпоративный SMTP.",
    tags: ["Docker", "Nginx", "Headscale", "Linux", "Python"],
    href: "https://castbox.nrty.dev",
    domain: "castbox.nrty.dev",
  },
  {
    id: "nrty-portal",
    index: "02",
    title: "NRTY Portal",
    category: "Infrastructure",
    domainKey: "devops",
    year: "2026",
    status: "LIVE",
    summary:
      "Единый инженерный портал и доменная инфраструктура с корпоративной почтой, Cloudflare Zero Trust и централизованным деплоем сервисов.",
    architecture:
      "Маршрутизация сервисов через Cloudflare Tunnel без открытых портов на сервере, доменная почта @nrty.dev с маршрутизацией и единый индекс проектов.",
    tags: ["HTML / CSS", "Nginx", "Cloudflare", "Docker"],
    href: "https://nrty.dev",
    domain: "nrty.dev",
  },
  {
    id: "procam",
    index: "03",
    title: "ProCam / ProElectric",
    category: "Web & Automation",
    domainKey: "backend",
    year: "2025–2026",
    status: "LIVE",
    summary:
      "Веб-платформа и автоматизация заявок для монтажа видеонаблюдения, СКУД и электромонтажных работ в Алматы.",
    architecture:
      "Фронтенд с расчётом типовых конфигураций, бэкенд-приём заявок и мгновенная доставка уведомлений инженерам через Telegram Bot API.",
    tags: ["React", "Node.js", "Telegram API", "Docker"],
    href: "https://procam.nrty.dev",
    domain: "procam.nrty.dev",
  },
  {
    id: "royal-banners",
    index: "04",
    title: "Royal Banners",
    category: "Web & Catalog",
    domainKey: "frontend",
    year: "2025–2026",
    status: "LIVE",
    summary:
      "Корпоративный сайт и каталог наружной рекламы и баннерного производства с быстрым расчётом и заявками через WhatsApp.",
    architecture:
      "Лёгкий клиентский SPA без зависимости от бэкенд-сервера, цветовая маркировка форматов печати и прямая передача параметров заказа в WhatsApp.",
    tags: ["React", "Vite", "CSS", "WhatsApp API"],
    href: "https://banners.nrty.dev",
    domain: "banners.nrty.dev",
  },
  {
    id: "dropit",
    index: "05",
    title: "DropIt Cloud",
    category: "Web App",
    domainKey: "backend",
    year: "2024",
    status: "GIT",
    summary:
      "Облачное хранилище файлов с авторизацией, структурой папок и публичными ссылками для обмена документами.",
    architecture:
      "JWT-авторизация, загрузка и каталогизация файлов, управление состоянием в Redux и REST API на Express + MongoDB.",
    tags: ["MongoDB", "Express", "React", "Redux"],
    href: "https://github.com/Yeeerniyaz/dropit",
    domain: "github.com/Yeeerniyaz/dropit",
  },
  {
    id: "smart-mirror",
    index: "06",
    title: "Smart Mirror & Wiren Board",
    category: "IoT & Hardware",
    domainKey: "iot",
    year: "2024–2025",
    status: "R&D",
    summary:
      "Кастомный интерфейс умного зеркала на React/Electron и локальная автоматизация умного дома без облачной зависимости.",
    architecture:
      "Обмен телеметрией и управление реле через локальный MQTT-брокер на промышленном контроллере Wiren Board.",
    tags: ["Linux", "Electron", "Wiren Board", "MQTT"],
    href: null,
    domain: "R&D · Local Hardware",
  },
];

export const SKILLS = [
  {
    code: "01",
    domainKey: "frontend",
    color: "#0f766e",
    group: "Frontend",
    items: ["React", "TypeScript", "Vite", "HTML5 / CSS3", "Адаптивная вёрстка"],
  },
  {
    code: "02",
    domainKey: "backend",
    color: "#b45309",
    group: "Backend & Bots",
    items: ["Node.js", "Express", "Python", "PostgreSQL", "MongoDB", "Telegram API"],
  },
  {
    code: "03",
    domainKey: "devops",
    color: "#1d4ed8",
    group: "DevOps & Сети",
    items: ["Ubuntu Linux", "Docker", "Nginx", "Cloudflare Tunnel", "Headscale / VPN", "TCP/IP"],
  },
  {
    code: "04",
    domainKey: "iot",
    color: "#57534e",
    group: "Инженерия & IoT",
    items: ["Видеонаблюдение (CCTV)", "СКУД", "Электромонтаж", "Слаботочные сети", "Wiren Board"],
  },
];

export const EXPERIENCE = [
  {
    period: "2026 — н.в.",
    role: "NRTY & Частная инженерная практика",
    location: "Алматы / Удалённо",
    detail:
      "Разработка и поддержка CastBox и веб-проектов на nrty.dev. Монтаж систем видеонаблюдения, электромонтаж, настройка локальных сетей и удалённого доступа в Алматы.",
  },
  {
    period: "2024 — 2026",
    role: "ТОО «ВУШ КЗ» (Whoosh) & коммерческая разработка",
    location: "Алматы",
    detail:
      "Техническое обслуживание и диагностика электротранспорта. Параллельная разработка веб-приложений, CRM-панелей и Telegram-ботов под задачи малого бизнеса.",
  },
  {
    period: "2022 — 2024",
    role: "Старт в веб-разработке и IoT",
    location: "Алматы",
    detail:
      "Профильные курсы веб-разработки, изучение JavaScript/React/Node.js, администрирование Linux-серверов и проекты на базе локального умного дома.",
  },
];

export const CONTACTS = [
  {
    id: "email",
    label: "Email",
    value: "yerniyaz@nrty.dev",
    href: "mailto:yerniyaz@nrty.dev",
    actionText: "Написать",
    copyValue: "yerniyaz@nrty.dev",
  },
  {
    id: "telegram",
    label: "Telegram",
    value: "@yeeeerniyaz",
    href: "https://t.me/yeeeerniyaz",
    actionText: "Открыть чат",
    copyValue: null,
  },
  {
    id: "whatsapp",
    label: "Телефон / WhatsApp",
    value: "+7 (706) 606-63-23",
    href: "https://wa.me/77066066323",
    actionText: "Написать в WhatsApp",
    copyValue: "+77066066323",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Yeeerniyaz",
    href: "https://github.com/Yeeerniyaz",
    actionText: "Профиль",
    copyValue: null,
  },
];
