# Loan DSA Lead & Follow-Up Automation Platform ⚡

A modern SaaS web application for Loan DSA (Direct Selling Agent) businesses. Manages loan leads end-to-end: from lead intake, through automated WhatsApp/SMS/email follow-ups and document collection, to loan disbursal.

---

## Key Features & Extensions Built

1. **Multi-Role Access Control (`admin` vs `dsa`)**: Role-scoped data visibility and lead ownership.
2. **Interactive Kanban Board**: Drag-and-drop lead stage updates powered by Framer Motion, complete with celebration confetti on loan disbursal.
3. **Automated Document List Sender**: Automatically formats and sends a numbered document checklist request to borrowers on Lead creation or when `loan_type` changes. Includes a manual **"Resend Document List"** button on the detail page.
4. **AI Command Agent (Anthropic Claude)**: Accessible via the floating **✨ AI Command Agent** button. Accepts natural language instructions to:
   - **Create New Leads**: e.g., *"Make a new lead for Suresh Gupta amount 1500000 home loan in Delhi"*
   - **Query & Summarize Leads**: e.g., *"Show leads stuck in docs pending"*
   - **Update Stage/Owner**: e.g., *"Move Rajesh Kumar to submitted"*
   - **Draft Customer Messages**: Displays a **Safety Confirmation Preview Modal** before actual dispatch.
   - **Create Reminders & Adjust Rules**: Automatically updates `FollowUpRule` day offsets.
   - Records all actions in `AgentActionLog`.
5. **Reminder History & Completed Tasks Tab**: Action Center includes tab navigation to inspect completed reminder history with timestamps.
6. **24-Hour Overdue Reminder Carry-Forward**: Reminders uncompleted for >24 hours are automatically carried forward to today's priority list.
7. **Urgent DSA WhatsApp Overdue Escalations**: Pushes an urgent WhatsApp overdue alert to the assigned DSA owner's phone number (`+919811223344`) when tasks are overdue by 24 hours. Marked `is_internal: true` to prevent cluttering borrower timelines.

---

## Tech Stack

- **Framework**: Next.js 14+ (App Router), React 19, TypeScript
- **Styling & UI**: Tailwind CSS v4, Lucide Icons, Framer Motion, Sonner Toast Notifications
- **Database & ORM**: Prisma ORM with SQLite (`dev.db`) / PostgreSQL
- **Analytics & Visuals**: Recharts, Canvas Confetti
- **AI Model**: Anthropic Claude API (`ANTHROPIC_API_KEY`) with Whitelisted Intent Parser

---

## Setup & Local Development Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Ensure `.env` contains:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="super-secret-loan-dsa-jwt-key-2026-antigravity"
MESSAGING_MODE="mock" # "mock" or "live"
NEXT_PUBLIC_APP_URL="http://localhost:3002"
ANTHROPIC_API_KEY="your_anthropic_api_key_here"
```

### 3. Initialize & Seed Database
```bash
cmd /c npx prisma db push
cmd /c npm run db:seed
```

### 4. Run Development Server
```bash
cmd /c npx next dev -p 3002
```
Open [http://localhost:3002](http://localhost:3002) in your browser.

---

## Demo Login Credentials

| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@loandsa.com` | `password123` |
| **DSA Agent 1** | `rahul@loandsa.com` | `password123` |
| **DSA Agent 2** | `priya@loandsa.com` | `password123` |
| **DSA Agent 3** | `amit@loandsa.com` | `password123` |
