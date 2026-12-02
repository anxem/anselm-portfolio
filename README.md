Below is a clean, comprehensive `README.md` tailored specifically to your portfolio architecture, tech stack (React, Vite, Tailwind CSS v4, Lucide React), projects, and local Ubuntu development workflow.

Copy and save this directly as `README.md` in the root of your `anselm-portfolio` repository:

```markdown
# Anselm Obilor — Developer Portfolio

A modern, high-performance, developer-centric portfolio website engineered with **React**, **Vite**, and **Tailwind CSS v4**. Designed with a dark-slate and cyan terminal aesthetic, modular feature architecture, and responsive layouts across mobile, tablet, and desktop viewports.

---

## ✨ Features

* **Terminal & Systems-Inspired UI:** Dark theme (`#080d1a` / `#0f172a`) accented with high-contrast cyan (`#00f5ff`), emerald (`#10b981`), and monospace typography (`JetBrains Mono` / `Fira Code`).
* **Responsive Navigation:** Sticky glassmorphic navbar with active section tracking and a mobile hamburger drawer.
* **Hero & Identity Showcase:** Hexagonal profile framing with grayscale-to-color hover transitions, quick engineering metrics, and a floating IDE code snippet.
* **Interactive Project Showcase (`Projects.jsx`):**
  * Featured project cards with terminal-style tech stack footers and live CLI previews.
  * Lazy-loaded **Case Study Modal (`ProjectDetailDialog.jsx`)** via `React.lazy` and `Suspense`, complete with keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), image carousel, and architecture highlights.
* **Engineering Journey (`About.jsx`):** Chronicles the transition from Mechanical Engineering (OND) and Full-Stack training at Nerdyeye to building full-stack web, mobile, and CLI systems.
* **Validated Contact System (`Contact.jsx`):**
  * Real-time client-side validation for name, email, and message length.
  * One-click email copy-to-clipboard (`anselmco.lr@gmail.com`) with visual confirmation.
  * Zero-backend `mailto:` fallback and optional environment-based endpoint integration (`VITE_CONTACT_FORM_ENDPOINT`).

---

## 🛠️ Tech Stack

* **Framework:** [React](https://react.dev/) (JSX)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first `@theme` configuration via `@tailwindcss/vite`)
* **Icons:** [Lucide React](https://lucide.dev/) & custom inline brand SVGs (GitHub, LinkedIn, YouTube)

---

## 📁 Project Structure

```text
anselm-portfolio/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Local images (e.g., profile headshot)
│   ├── components/         # Shared UI & layout components
│   │   ├── Navbar.jsx
│   │   └── ProjectDetailDialog.jsx
│   ├── features/           # Page sections & domain modules
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Footer.jsx
│   │   └── Stack.jsx
│   ├── App.jsx             # Main layout & section orchestration
│   ├── index.css           # Tailwind v4 @import and @theme design tokens
│   └── main.jsx            # React DOM entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md

```

---

## 🚀 Getting Started (Local Setup)

### Prerequisites

* **Node.js** (v18+ recommended)
* **npm** (v9+)

### 1. Clone the Repository

```bash
git clone [https://github.com/anxem/anselm-portfolio.git](https://github.com/anxem/anselm-portfolio.git)
cd anselm-portfolio

```

### 2. Install Dependencies

```bash
npm install

```

### 3. Add Your Profile Image

Place your portrait image inside `src/assets/` (e.g., `src/assets/profile.jpg`) and verify the import path in `src/features/Hero.jsx`:

```jsx
import profileImg from '../assets/profile.jpg';

```

### 4. Start the Development Server

```bash
npm run dev

```

Open the local URL displayed in your terminal (typically `http://localhost:5173`).

---

## ⚙️ Optional Configuration

### Background Contact Form Delivery

By default, submitting the contact form validates user input and opens the visitor's default email client pre-filled to `anselmco.lr@gmail.com`.

To enable silent background submissions via a service like [Formspree](https://formspree.io/):

1. Create a `.env` file in the project root:
```env
VITE_CONTACT_FORM_ENDPOINT=[https://formspree.io/f/your_form_id](https://formspree.io/f/your_form_id)

```


2. Restart the Vite dev server (`npm run dev`).

---

## 📦 Production Build

To generate an optimized production bundle:

```bash
npm run build

```

To preview the production build locally before deploying:

```bash
npm run preview

```

> **Note for Linux/Ubuntu Deployments:** File imports in Vite are strictly case-sensitive (e.g., `./features/Stack` requires `Stack.jsx`). Ensure exact casing is preserved when adding new components or assets.

---

## 📬 Connect

* **GitHub:** [github.com/anxem](https://github.com/anxem)
* **LinkedIn:** [linkedin.com/in/chibuzor-obilor-4114421b](https://www.linkedin.com/in/chibuzor-obilor-4114421b)
* **YouTube:** [youtube.com/@anselmobilor](https://www.google.com/search?q=https://youtube.com/%40anselmobilor)
* **Email:** [anselmco.lr@gmail.com](https://www.google.com/search?q=mailto%3Aanselmco.lr%40gmail.com)

---

## 📄 License

This project is open source and available under the [MIT License](https://www.google.com/search?q=LICENSE).

```

```