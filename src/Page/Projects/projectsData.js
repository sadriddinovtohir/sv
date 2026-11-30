import uzfixcar from "../../assets/img/uzfixcar.webp"
import tomservis from "../../assets/img/tomservis.webp"
import uymakon from "../../assets/img/uymakon.webp"
import gitpodClone from "../../assets/img/gitpodClone.webp"
import karvon from "../../assets/img/karvon.webp"
import cooksDelight from "../../assets/img/cooksDelight.webp"
import rentcars from "../../assets/img/rentcars.webp"
import RadioatorPro from "../../assets/img/RadioatorPro.webp"
import bizCore from "../../assets/img/bizCore.webp"
import sun_energy_img from "../../assets/img/sun_energy_img.webp"
import ITPARKIMG from "../../assets/img/ITPARK.webp"
import clubMraa from "../../assets/img/image.webp"
import zukkoCrm from "../../assets/img/zukkoCrm.webp"
import zukkoLms from "../../assets/img/zukkoLms.webp"
import studanceCrm from "../../assets/img/studanceCrm.webp"
import studanceBackend from "../../assets/img/studanceBackend.webp"
import gapBot from "../../assets/img/gapBot.png"
import kallaPocha from "../../assets/img/kallaPocha.png"
import viraAi from "../../assets/img/viraAi.jpg"
import pydjango from "../../assets/img/pydjango.png"

/**
 * Order of the stack groups on the detail page. Each key maps to a
 * `PROJECT_STACK_<KEY>` translation for its heading.
 */
export const STACK_GROUPS = ["web", "mobile", "backend", "services", "testing"]

/**
 * Filter tabs on the projects page, in order. Each key maps to a
 * `PROJECTS_FILTER_<KEY>` translation; a project lists its keys in `categories`.
 */
export const PROJECT_CATEGORIES = ["all", "web", "backend", "mobile", "bot", "ai"]

// UzFixCar's mobile app and backend also get their own cards, so these lists are shared.
const UZFIXCAR_MOBILE = [
  "React Native", "Expo", "Expo Router", "TypeScript", "Hermes", "Metro",
  "Zustand", "TanStack React Query", "Axios", "Zod", "i18next", "react-i18next",
  "AsyncStorage", "Expo SecureStore", "Expo Location", "Expo Notifications",
  "Expo Image Picker", "Expo Image Manipulator", "Expo Linking", "Expo Constants",
  "Expo Device", "Expo Splash Screen", "Expo Status Bar", "Expo Updates (OTA)",
  "React Native WebView", "React Native SVG", "React Native Safe Area Context",
  "React Native Screens", "React Native Toast Message", "Lucide React Native",
  "Expo Vector Icons", "Yandex Maps JS API", "Google reCAPTCHA", "WebSocket",
  "Firebase Cloud Messaging", "Expo Push", "Payme", "EAS Build", "EAS Update",
  "GitHub Actions",
]

const UZFIXCAR_BACKEND = [
  "Node.js", "TypeScript", "Express", "MongoDB", "Mongoose", "Redis", "ioredis",
  "Zod", "jsonwebtoken", "argon2", "Helmet", "cors", "cookie-parser", "compression",
  "express-rate-limit", "rate-limit-redis", "ws (WebSocket)", "multer", "sharp",
  "heic-convert", "pdfkit", "dejavu-fonts-ttf", "exceljs", "nodemailer", "aws4fetch",
  "pino", "pino-http", "pino-pretty", "swagger-jsdoc", "swagger-ui-express",
  "date-fns", "nanoid", "dotenv", "tsx", "ESLint", "typescript-eslint",
  "Docker", "Docker Compose", "Caddy", "GitHub Actions", "Git",
]

const UZFIXCAR_SERVICES = [
  "MongoDB Atlas", "Hetzner Cloud (VPS)", "Ubuntu", "Cloudflare R2",
  "Payme (Merchant + Subscribe API)", "Eskiz.uz (SMS)", "Telegram Bot API",
  "Expo Push Notifications", "Google reCAPTCHA v2", "Google OAuth", "Gmail SMTP",
  "Yandex Navigator / Maps", "Google Maps",
]

// Zukko is three repos (CRM, public site, API) sharing one backend, so the
// backend and infra lists are reused across all three cards.
const ZUKKO_API = "https://zukko-backend-p6aw.onrender.com"
const ZUKKO_CRM_URL = "https://zukko-crm.netlify.app/"

const ZUKKO_BACKEND = [
  "Node.js", "Express", "Prisma ORM", "PostgreSQL", "jsonwebtoken", "bcryptjs",
  "Zod", "Helmet", "cors", "compression", "express-rate-limit", "multer",
  "In-memory TTL cache", "Multi-tenant architecture", "RBAC (4 roles)", "REST API",
]

const ZUKKO_SERVICES = [
  "Render (API)", "Render PostgreSQL", "Netlify (CRM + Web)", "GitLab",
  "Content Security Policy", "HSTS",
]

// Studance is two repos (web app + API); the backend card reuses the same lists.
const STUDANCE_URL = "https://studence.netlify.app/"

const STUDANCE_BACKEND = [
  "Node.js 22", "Express 5", "Prisma ORM", "PostgreSQL", "Zod", "jsonwebtoken",
  "bcryptjs", "Helmet", "cors", "compression", "express-rate-limit", "morgan",
  "multer", "nodemailer", "web-push (VAPID)", "Server-Sent Events (SSE)",
  "RBAC (4 roles)", "REST API", "i18n (uz/ru/en)", "node:test", "supertest",
  "embedded-postgres",
]

const STUDANCE_SERVICES = [
  "Render (API)", "Netlify (Web)", "Neon / Supabase PostgreSQL", "Cloudinary",
  "SMTP (e-mail)", "Web Push", "GitLab",
]

/**
 * Tech names aren't translated, so big projects keep their stack here, grouped,
 * instead of repeating it in every locale file. Small projects still use their
 * `techKey` translation as a flat list.
 *
 * `highlights` are the few tags shown on the card; the rest collapse into "+N".
 * `demoAccess` shows a "ready-made logins per role — contact me" banner on the
 * detail page; credentials are handed out personally, never published here.
 * `pendingDeploy` shows a "not on a server yet — contact me to try it" banner.
 * `paused` shows a "ran for a while, now stopped — can be relaunched" banner.
 * `telegramContact` shows a "built with AI — message on Telegram, he'll reply" banner.
 * `categories` decides which filter tabs on the projects page show the card.
 */
export const TELEGRAM_CONTACT = "https://t.me/tohir_sadriddinov"

export const PROJECTS = [
  {
    id: "uzfixcar",
    categories: ["web"],
    img: uzfixcar,
    titleKey: "PROJECT_UZFIXCAR_TITLE",
    descKey: "PROJECT_UZFIXCAR_DESC",
    link: "https://www.uzfixcar.com/login",
    users: "50+",
    highlights: ["React", "React Native", "Node.js", "MongoDB"],
    stack: {
      web: [
        "React", "React DOM", "Vite", "@vitejs/plugin-react", "React Router DOM",
        "TanStack React Query", "React Hook Form", "Axios", "i18next", "react-i18next",
        "Tailwind CSS", "PostCSS", "Autoprefixer", "tailwind-merge", "tw-animate-css",
        "class-variance-authority", "clsx", "shadcn", "Radix UI", "Vaul",
        "Lucide React", "Remix Icon", "Chart.js", "react-chartjs-2", "react-hot-toast",
        "jwt-decode", "@react-oauth/google", "react-google-recaptcha",
        "Fontsource Geist", "Fontsource Inter", "Yandex Maps JS API",
        "JavaScript", "TypeScript", "CSS", "ESLint", "@eslint/js",
        "eslint-plugin-react", "eslint-plugin-react-hooks", "eslint-plugin-react-refresh",
        "globals", "@types/react", "@types/react-dom",
      ],
      mobile: UZFIXCAR_MOBILE,
      backend: UZFIXCAR_BACKEND,
      services: UZFIXCAR_SERVICES,
      testing: [
        "Vitest", "jsdom", "Testing Library (React)", "Testing Library (jest-dom)",
        "Testing Library (user-event)", "Jest (jest-expo)", "React Test Renderer",
      ],
    },
  },
  {
    id: "uzfixcar-mobile",
    categories: ["mobile"],
    img: uzfixcar,
    titleKey: "PROJECT_UZFIXCAR_MOBILE_TITLE",
    descKey: "PROJECT_UZFIXCAR_MOBILE_DESC",
    link: "https://www.uzfixcar.com/",
    users: "50+",
    highlights: ["React Native", "Expo", "TypeScript", "Zustand"],
    stack: {
      mobile: UZFIXCAR_MOBILE,
      testing: ["Jest (jest-expo)", "React Test Renderer"],
    },
  },
  {
    id: "uzfixcar-backend",
    categories: ["backend"],
    img: uzfixcar,
    titleKey: "PROJECT_UZFIXCAR_BACKEND_TITLE",
    descKey: "PROJECT_UZFIXCAR_BACKEND_DESC",
    link: "https://www.uzfixcar.com/",
    users: "50+",
    highlights: ["Node.js", "Express", "MongoDB", "Redis"],
    stack: {
      backend: UZFIXCAR_BACKEND,
      services: UZFIXCAR_SERVICES,
    },
  },
  {
    id: "vira-ai",
    categories: ["ai", "bot"],
    img: viraAi,
    titleKey: "PROJECT_VIRA_TITLE",
    descKey: "PROJECT_VIRA_DESC",
    link: TELEGRAM_CONTACT,
    badge: "AI Built",
    telegramContact: true,
    highlights: ["AI Agent", "Gmail", "Telegram", "LinkedIn"],
    stack: {
      backend: [
        "AI Agent", "LLM", "Tool calling", "Speech-to-Text", "Text-to-Speech",
        "Scheduled reminders", "Word (.docx)", "Excel (.xlsx)", "Code generation",
        "Meeting notes & summaries",
      ],
      services: [
        "Gmail", "Telegram", "Phone calls", "SMS", "LinkedIn", "hh.uz", "Upwork",
        "Google Calendar", "Google Meet / Zoom",
      ],
    },
  },
  {
    id: "zukko-crm",
    categories: ["web"],
    img: zukkoCrm,
    titleKey: "PROJECT_ZUKKO_CRM_TITLE",
    descKey: "PROJECT_ZUKKO_CRM_DESC",
    link: ZUKKO_CRM_URL,
    gitlab: "https://gitlab.com/zukko1/zukko-crm",
    demoAccess: true,
    highlights: ["React 19", "TypeScript", "TanStack Query", "Node.js"],
    stack: {
      web: [
        "React 19", "React DOM", "TypeScript", "Vite", "@vitejs/plugin-react",
        "React Router DOM", "TanStack React Query", "Tailwind CSS 4", "@tailwindcss/vite",
        "tw-animate-css", "shadcn/ui", "Radix UI (Dialog, Slot, Switch, Tabs)",
        "class-variance-authority", "clsx", "tailwind-merge", "Lucide React", "Sonner",
        "Fontsource Space Grotesk", "Code splitting / lazy routes", "Dark mode",
      ],
      backend: ZUKKO_BACKEND,
      services: ZUKKO_SERVICES,
    },
  },
  {
    id: "zukko-web",
    categories: ["web"],
    img: zukkoLms,
    titleKey: "PROJECT_ZUKKO_WEB_TITLE",
    descKey: "PROJECT_ZUKKO_WEB_DESC",
    link: "https://zukko-veb.netlify.app/",
    gitlab: "https://gitlab.com/zukko1/zukko-lms",
    demoAccess: true,
    highlights: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
    stack: {
      web: [
        "Next.js 15 (App Router)", "React 19", "React DOM", "TypeScript",
        "React Server Components", "ISR", "Tailwind CSS 4", "@tailwindcss/postcss",
        "tw-animate-css", "shadcn/ui", "Radix UI Slot", "class-variance-authority",
        "clsx", "tailwind-merge", "Lucide React", "next/font (Space Grotesk)",
        "API rewrites / image proxy", "Dark mode",
      ],
      backend: ZUKKO_BACKEND,
      services: ZUKKO_SERVICES,
    },
  },
  {
    id: "zukko-backend",
    categories: ["backend"],
    img: zukkoCrm,
    titleKey: "PROJECT_ZUKKO_BACKEND_TITLE",
    descKey: "PROJECT_ZUKKO_BACKEND_DESC",
    // The API has no UI of its own, so "Live Demo" opens the CRM that runs on it.
    link: ZUKKO_CRM_URL,
    gitlab: "https://gitlab.com/zukko1/zukko-backend",
    api: `${ZUKKO_API}/api/health`,
    demoAccess: true,
    highlights: ["Node.js", "Express", "Prisma", "PostgreSQL"],
    stack: {
      backend: ZUKKO_BACKEND,
      services: ZUKKO_SERVICES,
    },
  },
  {
    id: "studance-crm",
    categories: ["web"],
    img: studanceCrm,
    titleKey: "PROJECT_STUDANCE_CRM_TITLE",
    descKey: "PROJECT_STUDANCE_CRM_DESC",
    link: STUDANCE_URL,
    gitlab: "https://gitlab.com/sadriddinovtohir/studance-crm",
    demoAccess: true,
    highlights: ["React 19", "TanStack Query", "Tailwind CSS", "Node.js"],
    stack: {
      web: [
        "React 19", "React DOM", "Vite", "@vitejs/plugin-react", "React Router DOM 7",
        "TanStack React Query", "Axios", "React Hook Form", "@hookform/resolvers", "Zod",
        "Tailwind CSS", "tailwindcss-animate", "PostCSS", "Autoprefixer", "shadcn/ui",
        "Radix UI (Dialog, Alert Dialog, Select, Popover, Tabs, Tooltip, Avatar)",
        "class-variance-authority", "clsx", "tailwind-merge", "Lucide React",
        "Chart.js", "react-chartjs-2", "react-toastify", "jwt-decode", "use-debounce",
        "SheetJS (xlsx)", "Service Worker", "Web Push", "Custom i18n (uz/ru/en)",
        "Dark mode", "Vendor chunk splitting", "ESLint",
      ],
      backend: STUDANCE_BACKEND,
      services: STUDANCE_SERVICES,
    },
  },
  {
    id: "studance-backend",
    categories: ["backend"],
    img: studanceBackend,
    titleKey: "PROJECT_STUDANCE_BACKEND_TITLE",
    descKey: "PROJECT_STUDANCE_BACKEND_DESC",
    // The API has no UI of its own, so "Live Demo" opens the web app that runs on it.
    link: STUDANCE_URL,
    gitlab: "https://gitlab.com/sadriddinovtohir/studance-backent",
    demoAccess: true,
    highlights: ["Node.js", "Express 5", "Prisma", "PostgreSQL"],
    stack: {
      backend: STUDANCE_BACKEND,
      services: STUDANCE_SERVICES,
    },
  },
  {
    id: "pydjango-akademiya",
    categories: ["web"],
    img: pydjango,
    titleKey: "PROJECT_PYDJANGO_TITLE",
    descKey: "PROJECT_PYDJANGO_DESC",
    link: "https://pythondarslari.vercel.app/",
    highlights: ["JavaScript", "Pyodide", "Python", "Django"],
    stack: {
      web: [
        "HTML", "CSS", "Vanilla JavaScript", "SPA (hash routing)", "Pyodide (Python in browser)",
        "localStorage", "Progress export / import (JSON)", "Ctrl+K search", "Bookmarks",
        "Notes", "Playground", "Dark / light theme", "Font size settings", "Daily streak",
        "Quizzes", "Exercises", "Syntax highlighting (Pygments)",
      ],
      backend: ["Python build script (content generator)", "Markdown → HTML"],
      services: ["Vercel", "jsDelivr CDN"],
    },
  },
  {
    id: "gap-bot",
    categories: ["bot"],
    img: gapBot,
    titleKey: "PROJECT_GAP_TITLE",
    descKey: "PROJECT_GAP_DESC",
    link: "https://t.me/Gapni_Kim_oladi_Bot",
    giturl: "https://github.com/sadriddinovtohir/gap",
    pendingDeploy: true,
    highlights: ["Python 3.12", "aiogram 3", "SQLite", "Docker"],
    stack: {
      backend: [
        "Python 3.12", "aiogram 3", "asyncio", "SQLite", "Auto migrations",
        "Long polling", "i18n (uz-Latn / uz-Cyrl / ru)", "Excel export", "Image export",
        "Scheduled reminders (Asia/Tashkent)",
      ],
      services: ["Telegram Bot API", "Docker", "Docker Compose"],
    },
  },
  {
    id: "kallapocha-bot",
    categories: ["bot"],
    img: kallaPocha,
    titleKey: "PROJECT_KALLAPOCHA_TITLE",
    descKey: "PROJECT_KALLAPOCHA_DESC",
    // The bot is switched off, so "Live Demo" opens the repo instead.
    link: "https://github.com/sadriddinovtohir/Yashil-Makon",
    giturl: "https://github.com/sadriddinovtohir/Yashil-Makon",
    paused: true,
    highlights: ["Node.js", "Telegraf", "JSON storage", "i18n"],
    stack: {
      backend: [
        "Node.js 18+", "Telegraf 4", "dotenv", "JSON file storage (db.json)",
        "Long polling", "i18n (uz-Latn / uz-Cyrl / ru)", "Role-based access (owner / staff / customer)",
        "Flood protection", "Input sanitizing", "Timezone (Asia/Tashkent)",
      ],
      services: ["Telegram Bot API", "PM2"],
    },
  },
  {
    id: "rentcars",
    categories: ["web"],
    img: rentcars,
    titleKey: "PROJECT_RENTCARS_TITLE",
    descKey: "PROJECT_RENTCARS_DESC",
    link: "https://car-indol-ten.vercel.app/",
  },
  {
    id: "cooks-delight",
    categories: ["web"],
    img: cooksDelight,
    titleKey: "PROJECT_COOKS_TITLE",
    descKey: "PROJECT_COOKS_DESC",
    link: "https://food-two-rosy.vercel.app/",
  },
  {
    id: "tomservis",
    categories: ["web"],
    img: tomservis,
    titleKey: "PROJECT_TOMSERVIS_TITLE",
    descKey: "PROJECT_TOMSERVIS_DESC",
    techKey: "PROJECT_TOMSERVIS_TECH",
    link: "https://tom-service.vercel.app/",
  },
  {
    id: "uymakon",
    categories: ["web"],
    img: uymakon,
    titleKey: "PROJECT_UYMAKON_TITLE",
    descKey: "PROJECT_UYMAKON_DESC",
    techKey: "PROJECT_UYMAKON_TECH",
    link: "https://uy-makon.vercel.app/",
  },
  {
    id: "karvon",
    categories: ["web"],
    img: karvon,
    titleKey: "PROJECT_KARVON_TITLE",
    descKey: "PROJECT_KARVON_DESC",
    techKey: "PROJECT_KARVON_TECH",
    link: "https://karvon-eta.vercel.app/",
  },
  {
    id: "gitpod",
    categories: ["web"],
    img: gitpodClone,
    titleKey: "PROJECT_GITPOD_TITLE",
    descKey: "PROJECT_GITPOD_DESC",
    techKey: "PROJECT_GITPOD_TECH",
    link: "https://gitpod-lemon.vercel.app/",
  },
  {
    id: "backend",
    categories: ["backend", "ai"],
    img: bizCore,
    titleKey: "PROJECT_BACKEND_TITLE",
    descKey: "PROJECT_BACKEND_DESC",
    techKey: "PROJECT_BACKEND_TECH",
    link: "https://github.com/sadriddinovtohir",
    giturl: "https://github.com/sadriddinovtohir",
    badge: "AI Built",
  },
  {
    id: "itpark",
    categories: ["web"],
    img: ITPARKIMG,
    titleKey: "PROJECT_ITPARK_TITLE",
    descKey: "PROJECT_ITPARK_DESC",
    techKey: "PROJECT_ITPARK_TECH",
    link: "https://www.it-park.uz/",
  },
  {
    id: "sun-energy",
    categories: ["web"],
    img: sun_energy_img,
    titleKey: "PROJECT_SUN_ENERGY_TITLE",
    descKey: "PROJECT_SUN_ENERGY_DESC",
    techKey: "PROJECT_SUN_ENERGY_TECH",
    link: "https://quyosh-panellari-admin.netlify.app/",
    giturl: "https://github.com/MaxmudAxmedov/admin-sun-energy",
  },
  {
    id: "react-native",
    categories: ["mobile"],
    img: clubMraa,
    titleKey: "PROJECT_REACTNATIVE_TITLE",
    descKey: "PROJECT_REACTNATIVE_DESC",
    techKey: "PROJECT_REACTNATIVE_TECH",
    link: "https://github.com/sadriddinovtohir",
    giturl: "https://github.com/sadriddinovtohir",
  },
  {
    id: "radiator-pro",
    categories: ["web"],
    img: RadioatorPro,
    titleKey: "RADIATORPRO_TITLE",
    descKey: "RADIATORPRO_DESC",
    techKey: "RADIATORPRO_TECH",
    link: "https://radiator-pro.vercel.app/",
  },
]

/**
 * Resolves a raw project into what the UI renders: translated title/desc, the
 * card tags (`tech`) and the total number of distinct technologies.
 */
export function localizeProject(p, t) {
  if (p.stack) {
    const total = new Set(Object.values(p.stack).flat()).size
    return { ...p, title: t(p.titleKey), desc: t(p.descKey), tech: p.highlights, techTotal: total }
  }
  // Projects without a `techKey` simply list no technologies.
  const tech = p.techKey ? t(p.techKey, { returnObjects: true }) : []
  const list = Array.isArray(tech) ? tech : []
  return { ...p, title: t(p.titleKey), desc: t(p.descKey), tech: list, techTotal: list.length }
}
