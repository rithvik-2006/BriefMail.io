```markdown
# BriefMail

**Privacy-first AI inbox copilot for Gmail.**  
BriefMail connects to your Gmail, syncs recent emails, summarizes each message with local AI using Ollama, extracts urgency/action items, and presents everything in a clean dashboard.

---

## ✨ Features

- **Google OAuth Gmail Integration**  
  Secure Gmail connection using OAuth 2.0

- **Automated Email Syncing**  
  Fetches recent emails manually or on schedule via cron

- **AI-Powered Summaries**  
  Summarizes each email individually using local LLMs via Ollama

- **Urgency Classification**  
  Labels emails as High / Medium / Low priority

- **Action Item Extraction**  
  Detects tasks and next steps from email content

- **Privacy-First Architecture**  
  Runs entirely locally with local PostgreSQL + local Ollama models

- **Modern Dashboard UI**  
  Browse summarized emails in a clean productivity-focused interface

---

## 🛠 Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS  
- **Backend:** Next.js API Routes  
- **Database:** PostgreSQL  
- **ORM:** Prisma  
- **AI Inference:** Ollama  
- **Email Integration:** Gmail API + Google OAuth  
- **Scheduling:** node-cron  

---

## 🧠 How It Works

```text
User Connects Gmail
      ↓
OAuth Tokens Stored Securely
      ↓
Cron / Manual Sync Triggered
      ↓
Recent Emails Pulled from Gmail API
      ↓
Emails Stored in PostgreSQL
      ↓
Ollama Summarizes + Classifies Each Email
      ↓
Dashboard Displays Structured Digest
```

---

## 📸 Demo

*Add screenshots / GIFs here*

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/briefmail.git 
cd briefmail
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Setup Environment Variables

Create `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/briefmail"

GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"
GOOGLE_REDIRECT_URI="http://localhost:3001/api/auth/google/callback"

APP_BASE_URL="http://localhost:3001"
```

---

### 4. Setup Database

```bash
npx prisma migrate dev
```

---

### 5. Start Ollama

Make sure Ollama is installed and running:

```bash
ollama serve
```

Pull required model:

```bash
ollama pull llama3
```

---

### 6. Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3001
```

---

## 🔄 Cron Sync

Run automated email sync worker:

```bash
npm run cron:sync
```

Default schedule:

* Every 24 hours (configurable)

---

## 📂 Project Structure

```text
/app
  /api
    /auth/google
    /emails/sync
  /dashboard

/lib
  gmail.ts
  google.ts
  ollama.ts
  prisma.ts
  syncEmails.ts

/jobs
  syncEmails.mjs

/prisma
  schema.prisma
```

---

## 🔐 Privacy

BriefMail is designed with privacy in mind:

* Emails stay local
* AI inference runs locally via Ollama
* No cloud LLM providers required
* No email data leaves your machine

---

## 🗺 Future Goals

* [ ] Thread Summaries
* [ ] Semantic Inbox Search
* [ ] Ask Your Inbox AI Chat
* [ ] Smart Email Categorization
* [ ] Suggested Reply Drafts
* [ ] Mobile Responsive Dashboard
* [ ] Multi-Account Support

---

## 🧑‍💻 Author

Built by **Rithvik**

---

## 📜 License

MIT License
```