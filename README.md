# EventHub Web Dashboard 🚀

A modern, responsive, high-performance **EventHub Campus Fest & Event Operating System** dashboard built with **React.js (Vite)**, **Tailwind CSS**, **Recharts**, and **Lucide React**.

Combines a minimalist **Snow UI / Figma SaaS layout** with the signature **EventHub energetic orange brand theme**, sub-3ms Redis gate scanning diagnostics, Qdrant rulebook vectorization, and LangGraph agent operations across **Student**, **Faculty**, and **Student Coordinator** roles.

---

## 🎨 Visual Design System & Brand Palette

* **Layout & Geometry:** Snow UI airy card-based grid architecture with `1px solid #E5E7EB` borders, soft `rounded-2xl` surfaces, and geometric `Plus Jakarta Sans` typography.
* **Brand Colors:**
  * **Primary Accent:** Energetic Orange (`#FF6B00`, hover `#E65100`, soft tint `#FFF7ED`, subtle ring `#FFEDD5`)
  * **Canvas & Surfaces:** Ice-Gray Canvas (`#F8F9FA`), Pure White Cards & Sidebar (`#FFFFFF`)
  * **Semantic Status:** Deep Charcoal (`#111827`), Muted Slate (`#6B7280`), Emerald Green (`#10B981` / `#ECFDF5`), Amber (`#F59E0B` / `#FFFBEB`), Rose (`#EF4444` / `#FEF2F2`)
* **Signature Watermark Footer:** Edge-to-edge oversized `EventHub` watermark wordmark with subtle bottom gradient mask anchor and minimalist meta row with X and Instagram icons.

---

## ⚡ Role-Based Workflows & Backend API Endpoints

The dashboard connects to **Core Backend API** on port `8000` (`/api/v1`) and **AI Microservice** on port `8001` (`/api`), with Bearer token authentication and seamless hybrid fallback:

### 1. Overview & Analytics (Shared Metrics)
* **4 Summary KPI Cards:**
  1. Upcoming Events (`GET /api/v1/events?status=Upcoming`)
  2. Registered Teams (`GET /api/v1/events` total & pending verification)
  3. Live Gate Check-Ins (real-time Redis counter from `GET /api/v1/events/{{eventId}}/event-day-data`)
  4. Food Passes Scanned (atomic Redis coupon claim counters)
* **Recharts Visualizations:**
  * Smooth area chart with `#FF6B00` gradient fill showing daily registration velocity and gate turnstile scans.
  * Stacked bar chart comparing cross-department participation (`AIML`, `CSE`, `ISE`, `ECE`, etc.).

### 2. Student Workflow View
* **Campus Events Grid / Table:** Browse published hackathons, coding duels, and robotics arenas with live fee and seat status.
* **Team Registration Drawer (`POST /api/v1/teams/register`):** Dynamic repeatable member rows, UPI transaction ID verification, and instant turnstile pass QR generation.
* **Student RAG Event Assistant (`POST /api/v1/ai/rag/chat`):** Semantic rulebook vector search with Qdrant similarity scores and automatic PII masking guardrails.

### 3. Faculty & Fest In-Charge View
* **Create Event Form (`POST /api/v1/events`):** Publish technical competitions with dates, fees, and rules.
* **Rulebook PDF Vectorizer Dropzone (`POST /api/v1/events/{{eventId}}/ai-documents`):** Multipart document uploader with Qdrant sync status and manual **"Re-Index AI Knowledge"** trigger (`POST /api/v1/events/{{eventId}}/ai-sync`).
* **Coordinator Invitation Manager (`POST /api/v1/events/{{eventId}}/coordinators`):** Generate one-time `INV-XXXXXX` codes with one-click copy.
* **Redis In-Memory Pre-Warm (`POST /api/v1/events/{{eventId}}/load-event-data`):** High-priority orange card to lock confirmed rosters in Redis for sub-millisecond turnstile response times.
* **LangGraph Operations Co-Pilot (`POST /api/v1/ai/agent/query`):** Multi-turn conversational AI querying real-time budget ledgers, gate throughput, and operational summaries.

### 4. Student Coordinator View
* **Coordinator Onboarding Card (`POST /api/v1/users/onboard-coordinator`):** Submit invitation code, bank account details, and UPI ID for honorarium disbursement.
* **Entrance Gate Check-In (`POST /api/v1/teams/check-in`):** Optical / simulated QR scanner with sub-3ms Redis verification and duplicate check-in alerts.
* **Food Pass Validator (`POST /api/v1/teams/scan-food`):** Meal slot selector (`breakfast`, `lunch`, `snacks`) with atomic duplicate-claim protection.

---

## 🚀 Running the Project

### Development Server
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Testing Backend Microservices
Click the **Sliders / Settings icon** in the top header to:
* Set custom Core API Base URL (e.g. `http://localhost:8000/api/v1`)
* Set AI Microservice URL (e.g. `http://localhost:8001/api`)
* Test connection latency (`GET /health` on port `8001`)
* Toggle between **Hybrid (Smart Fallback)**, **Strict Live Backend**, and **Offline Demo Mock** modes.
