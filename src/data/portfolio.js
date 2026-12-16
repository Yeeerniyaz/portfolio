export const PROJECTS = [
  {
    title: "CastBox",
    category: "Remote Access",
    year: "2026",
    description:
      "Собственный сервис удалённого доступа для Windows, Linux и Android. Self-hosted инфраструктура на Ubuntu, Docker, Nginx, Headscale mesh-сети и Cloudflare Tunnel.",
    tags: ["Docker", "Nginx", "Headscale", "Linux", "Python"],
    href: "https://castbox.nrty.dev",
    domain: "castbox.nrty.dev",
  },
  {
    title: "NRTY Portal",
    category: "Infrastructure",
    year: "2026",
    description:
      "Единый инженерный портал и доменная инфраструктура с корпоративной почтой, Cloudflare Zero Trust и централизованным деплоем сервисов.",
    tags: ["React", "TypeScript", "Mantine", "Cloudflare"],
    href: "https://nrty.dev",
    domain: "nrty.dev",
  },
  {
    title: "ProCam / ProElectric",
    category: "Web & Automation",
    year: "2025–2026",
    description:
      "Веб-платформа и автоматизация заявок для монтажа видеонаблюдения, СКУД и электромонтажных работ в Алматы.",
    tags: ["React", "Node.js", "Telegram API", "Docker"],
    href: "https://procam.nrty.dev",
    domain: "procam.nrty.dev",
  },
  {
    title: "Royal Banners",
    category: "Web & CRM",
    year: "2025–2026",
    description:
      "Корпоративный сайт и внутренняя админ-система для рекламного производства: калькулятор, заказы, финансы и каталог работ.",
    tags: ["React", "Mantine", "Vite", "REST API"],
    href: "https://banners.nrty.dev",
    domain: "banners.nrty.dev",
  },
  {
    title: "DropIt Cloud",
    category: "Web App",
    year: "2024",
    description:
      "Облачное хранилище файлов с авторизацией, структурой папок и публичными ссылками для обмена документами.",
    tags: ["MongoDB", "Express", "React", "Redux"],
    href: "https://github.com/Yeeerniyaz/dropit",
    domain: "github.com",
  },
  {
    title: "Smart Mirror & Wiren Board",
    category: "IoT & Hardware",
    year: "2024–2025",
    description:
      "Кастомный интерфейс умного зеркала на React/Electron и локальная автоматизация умного дома без облачной зависимости.",
    tags: ["Linux", "Electron", "Wiren Board", "MQTT"],
    href: null,
    domain: "R&D",
  },
];

export const SKILLS = [
  {
    group: "Frontend",
    items: "React, TypeScript, Mantine UI, Vite, HTML/CSS",
  },
  {
    group: "Backend & Bots",
    items: "Node.js, Express, Python, PostgreSQL, MongoDB, Telegram API",
  },
  {
    group: "DevOps & Сети",
    items: "Ubuntu Linux, Docker, Nginx, Cloudflare, VPN / Headscale, TCP/IP",
  },
  {
    group: "Инженерия & IoT",
    items: "Видеонаблюдение, СКУД, электромонтаж, слаботочные сети, Wiren Board",
  },
];

export const EXPERIENCE = [
  {
    period: "2026 — н.в.",
    role: "NRTY & Частная инженерная практика",
    detail:
      "Разработка и поддержка CastBox и веб-проектов на nrty.dev. Монтаж систем видеонаблюдения, электромонтаж, настройка локальных сетей и удалённого доступа в Алматы.",
  },
  {
    period: "2024 — 2026",
    role: "ТОО «ВУШ КЗ» (Whoosh) & коммерческая разработка",
    detail:
      "Техническое обслуживание и диагностика электротранспорта. Параллельная разработка веб-приложений, CRM-панелей и Telegram-ботов под задачи малого бизнеса.",
  },
  {
    period: "2022 — 2024",
    role: "Старт в веб-разработке и IoT",
    detail:
      "Профильные курсы веб-разработки, изучение JavaScript/React/Node.js, администрирование Linux-серверов и эксперименты с умным домом.",
  },
];

export const CONTACTS = [
  {
    label: "Email",
    value: "yerniyaz@nrty.dev",
    href: "mailto:yerniyaz@nrty.dev",
    copyable: true,
  },
  {
    label: "Telegram",
    value: "@yeeeerniyaz",
    href: "https://t.me/yeeeerniyaz",
    copyable: false,
  },
  {
    label: "Телефон / WhatsApp",
    value: "+7 (706) 606-63-23",
    href: "https://wa.me/77066066323",
    copyable: true,
  },
  {
    label: "GitHub",
    value: "github.com/Yeeerniyaz",
    href: "https://github.com/Yeeerniyaz",
    copyable: false,
  },
];
