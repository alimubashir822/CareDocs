Created & Developed by [Mubashir Ali](#developer-creator) (Full-Stack Healthcare Technology Engineer | AI Healthcare Solutions Builder)

# CareDocs — Healthcare Knowledge Operating System (HKOS)

> **The right healthcare knowledge. Delivered at the right moment.**

CareDocs is an enterprise-grade **Healthcare Knowledge Operating System** — the single source of truth for every clinical policy, SOP, staff training course, patient education guide, and organizational workflow. Built for hospitals, radiology centers, dental networks, and multi-location healthcare groups.

---

## 🌐 Live Demo

Visit the platform at: [http://localhost:3000](http://localhost:3000)

Healthcare system by **[Med Clinic X](https://www.medclinicx.com/)**

---

## ✨ Key Features

### 🧠 AI Clinical Copilot
- Multi-agent AI assistant with specialized personas: Knowledge, Policy, Learning, Patient Education, Search, Analytics, and Compliance agents.
- Context-aware knowledge recommendations based on patient schedules and clinical workflows.
- Natural language Q&A against approved clinical databases.

### 📋 Policy & SOP Management
- Full document lifecycle: Draft → Clinical Review → Legal Review → Approved → Published.
- Visual lifecycle stepper displayed inside every policy detail drawer.
- AI Policy Impact Analysis: maps which staff need retraining and which patient booklets need updating when a policy changes.
- Version history timeline for every document.

### 🎓 Staff Learning Academy
- Role-based training pathways for HIPAA, Infection Control, Sedation, CPR, and more.
- Auto-generated quizzes and compliance completion tracking.
- Compliance rate charts by department with gap identification.

### 🏥 Patient Education Center
- Converts raw clinical protocols into simplified multi-language patient guides (English, Spanish, Arabic, French, Urdu).
- AI-powered simplification with one-click generation.

### 🚨 Global Emergency Mode
- Full-screen emergency overlay with one-click activation.
- Displays cardiac/sedation crash checklists, reversal agent guides, and emergency contact directory.

### 📊 Quality Improvement (QI) Hub
- Track clinical quality initiatives with metrics, progress bars, and ownership assignments.
- Links each QI project to its governing policy and associated training courses.

### 🔍 Incident Learning Center
- Log clinical safety incidents and near-misses.
- AI root-cause diagnosis with corrective action workflow (Logged → Root Cause → SOP Updated → Retraining Assigned).
- Automatic staff retraining triggers on incident resolution.

### 🔗 Integration Marketplace
- Connect to Epic EHR, Oracle Cerner, OpenDental, SharePoint, Google Drive, Slack, Microsoft Teams, and AWS S3.
- One-click SSL-encrypted system connections.

### 🧬 Institutional Memory
- Preserve veteran clinical playbooks, lessons learned, and workflow tips before staff rotate or retire.
- Peer endorsement system with upvoting.

### 🛒 Knowledge Marketplace
- Import curated knowledge packs: HIPAA Security, OSHA Compliance, Dental Presets, Radiology Standards, and more.
- One-click installation directly into your organization's knowledge base.

### ⌨️ Global Command Palette (Ctrl+K)
- Spotlight-style navigation available from anywhere in the dashboard.
- Instantly jump to any page or portal.

---

## 🏗️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Database ORM** | [Prisma](https://www.prisma.io/) |
| **Database** | SQLite (development) / PostgreSQL (production) |
| **AI** | Google Gemini 2.0 Flash via Vercel AI SDK |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Fonts** | Geist Sans / Geist Mono (Google Fonts) |
| **Auth** | Cookie-based session authentication |

---

## 📁 Project Structure

```
CareDocs/
├── app/
│   ├── layout.tsx                    # Root layout with metadata & favicon
│   ├── page.tsx                      # Public marketing landing page
│   ├── globals.css                   # Global design tokens & CSS variables
│   ├── icon.png                      # App favicon (Next.js auto-detected)
│   ├── login/
│   │   └── page.tsx                  # Login page with demo role selectors
│   └── dashboard/
│       ├── layout.tsx                # Auth-protected dashboard layout
│       ├── layout-client.tsx         # Sidebar, header, copilot drawer, command palette
│       ├── page.tsx                  # Dashboard overview (server)
│       ├── dashboard-client.tsx      # Dashboard with AI daily briefing & schedule
│       ├── knowledge/page.tsx        # AI Knowledge Search
│       ├── learning/page.tsx         # Staff Learning Academy
│       ├── policies/
│       │   ├── page.tsx              # Policies hub (server)
│       │   └── policies-client.tsx   # Policies with lifecycle stepper & impact tabs
│       ├── patient-education/        # Patient Education Generator (multilingual)
│       ├── marketplace/              # Knowledge Marketplace
│       ├── quality-improvement/      # QI Hub
│       ├── incidents/                # Incident Learning Center
│       ├── integrations/             # Integration Marketplace
│       └── memory/                   # Institutional Memory
├── components/
│   └── dashboard-charts.tsx          # Recharts compliance & search trend charts
├── lib/
│   ├── auth-actions.ts               # Session login/logout server actions
│   ├── copilot-actions.ts            # Gemini AI Copilot server action
│   └── document-actions.ts           # Document CRUD & marketplace server actions
├── prisma/
│   ├── schema.prisma                 # Database schema
│   └── seed.ts                       # Seed script with demo users & documents
├── public/
│   └── logo.png                      # CareDocs brand logo
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/caredocs.git
cd caredocs
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
# Required: Gemini AI API Key for the AI Copilot
GEMINI_API_KEY=your_gemini_api_key_here
```

> Get your free API key at [Google AI Studio](https://aistudio.google.com/)

### 4. Set Up the Database

```bash
# Push the Prisma schema to create the SQLite database
npx prisma db push

# Seed the database with demo users and sample documents
npx prisma db seed
```

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 👥 Demo Accounts

The seed script creates the following test accounts. Use any of these on the login page:

| Name | Role | Email |
|---|---|---|
| Dr. Sarah Jenkins | Administrator | `admin@medknow.com` |
| Dr. Robert Chen | Clinician / Doctor | `doctor@medknow.com` |
| Nurse Emily Taylor | Nursing Staff | `nurse@medknow.com` |
| John Doe | Administrative Staff | `staff@medknow.com` |

> **Password:** Any value (demo mode — email-only authentication)

---

## 🗄️ Database Schema (Key Models)

| Model | Description |
|---|---|
| `Organization` | Multi-tenant root entity (clinic / hospital group) |
| `Department` | Sub-unit within an organization (Radiology, Dental, etc.) |
| `User` | Staff members with role-based access |
| `Document` | Policies, SOPs, clinical guides, patient education content |
| `Category` | Document classification taxonomy |
| `CourseEnrollment` | Staff training assignment and completion tracking |

---

## 🔑 Key Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Create the optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint checks |
| `npx prisma studio` | Open the Prisma database browser |
| `npx prisma db push` | Sync schema to database |
| `npx prisma db seed` | Seed demo data |

---

## 🎨 Design System

CareDocs uses a premium dark-mode design with:
- **Color palette:** Deep slate/navy backgrounds with teal (`#0d9488`) primary and cyan accent.
- **Glassmorphism:** Frosted glass cards and header elements.
- **Typography:** Geist Sans (UI) / Geist Mono (code/data).
- **Animations:** Micro-animations via Tailwind `animate-*` utilities.
- **Components:** Responsive sidebar, command palette, slide-out AI drawer, lifecycle steppers.

---

## 📱 Responsive Breakpoints

| Breakpoint | Range | Prefix |
|---|---|---|
| Mobile | 320px – 480px | *(default)* |
| Small tablet | 481px – 640px | `sm:` |
| Tablet | 641px – 1024px | `md:` |
| Desktop | 1025px – 1440px | `lg:` |
| Large screen | 1441px+ | `xl:` |

---

## 🔒 Security & Compliance

- **HIPAA-aware architecture:** Organization-level data isolation.
- **Role-based access control:** Admins, Clinicians, Nurses, and Staff have different views.
- **Session authentication:** HttpOnly cookie-based sessions.
- **Secure integrations:** SSL-encrypted EHR and productivity tool connectors.

---

## 🤝 Contributing

1. Fork the repository.
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request.

---

## 📄 License

This project is proprietary software developed for **[Med Clinic X](https://www.medclinicx.com/)**.

All rights reserved © 2026 CareDocs / Med Clinic X.

---

*Built with ❤️ for healthcare organizations that believe the right knowledge, delivered at the right moment, saves lives.*

---

<a id="developer-creator"></a>
## 👤 Developer & Creator

I am a Full-Stack Healthcare Technology Developer specializing in building modern, scalable, and AI-powered healthcare platforms. I create high-performance digital solutions using React.js, Next.js, TypeScript, and Tailwind CSS to deliver fast, secure, and user-friendly experiences.

My expertise covers complete application development, from frontend architecture and responsive interfaces to backend systems powered by Node.js, REST APIs, GraphQL, PostgreSQL, and Prisma ORM. I build reliable platforms designed for scalability, performance, and long-term growth.

I work with modern cloud infrastructure including AWS, Vercel Edge, Google Cloud, Cloudflare CDN, Docker, and CI/CD pipelines to deploy secure and optimized applications.

With a strong focus on healthcare technology, I develop solutions including patient portals, AI automation systems, EHR integrations, and healthcare applications built around industry standards such as FHIR APIs and HIPAA compliance requirements.

My goal is to combine modern software engineering, cloud technologies, and healthcare innovation to help organizations build smarter digital experiences that improve patient engagement, operational efficiency, and healthcare delivery.

### 📫 Connect with Me

- 💼 **LinkedIn**: <a href="https://linkedin.com/in/mubashirali822" target="_blank" rel="noopener noreferrer">mubashirali822</a>
- 📧 **Email**: <a href="mailto:alimubashir822@gmail.com" target="_blank" rel="noopener noreferrer">alimubashir822@gmail.com</a>
- 🌐 **Website**: <a href="https://www.medclinicx.com/" target="_blank" rel="noopener noreferrer">medclinicx.com</a>
- 🏥 **View More Healthcare Solutions**: <a href="https://www.medclinicx.com/demo" target="_blank" rel="noopener noreferrer">medclinicx.com/demo</a>

⭐ *Building the next generation of digital healthcare technology.*
