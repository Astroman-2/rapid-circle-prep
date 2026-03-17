# Rapid Circle Interview Prep Application

An interactive full-stack application designed to master the requirements for the **Senior Technical Writer / UX Writer** role at Rapid Circle. 

## 🛠 Tech Stack
- **Frontend:** React, Tailwind CSS (High-End Dark Theme)
- **Backend:** Node.js, Express
- **Database:** PostgreSQL via Prisma ORM
- **Integrations:** YouTube Transcript API, Unsplash Source API

## 🏗️ Technical Architecture

This application follows a **Docs-as-Code** philosophy, treating documentation and interview preparation as a managed software product. 

### 1. Data Layer (Persistence)
- **PostgreSQL & Prisma:** Used to model the 'Transformation Toolkit' hierarchy. This allows for persistent tracking of MCQ scores and stakeholder reactions, demonstrating a data-driven approach to content readiness.

### 2. Logic Layer (API)
- **Express.js:** Orchestrates the 'Transformation Pipeline.' 
  - `POST /api/fetch-transcript`: Leverages the YouTube Transcript API to ingest external SME knowledge.
  - `GET /api/export-pdf`: A custom-built PDF generation engine using `pdfkit` to transform digital roadmaps into printable stakeholder artifacts.

### 3. Presentation Layer (UX)
- **React & Tailwind CSS:** Built with a high-end dark theme to simulate a modern 'Transformation Dashboard.' Uses modular components to separate the **Mock Interview** logic from the **Content Playbooks**.

### 4. Structured Authoring
- **DITA XML Integration:** Includes industry-standard XML samples for gRPC and Power Automate, showcasing expertise in topic-based authoring and content reuse.

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js** (v16 or higher)
- **PostgreSQL** (Running locally or via Docker)

### 2. Installation
```bash
# Install Backend Dependencies
npm install

# Install Frontend Dependencies
cd client && npm install
```

### 3. Database Setup
```bash
npx prisma migrate dev --name init
```

### 4. Running the App
```bash
# Start Backend (from root)
npm run dev

# Start Frontend (from /client)
npm start
```

## 🚀 Features
- **Interactive Playbooks:** Professional documentation layout with real-time reaction tracking.
- **MCQ Scroller:** Knowledge-check module for SAFe Agile and Microsoft Power Automate.
- **Readiness Score:** Live assessment of technical writing competence.
- **Resource Hub:** Curated links for Azure, DevOps, and Transformation frameworks.

## 📦 Getting Started
1. `npm install` in the root directory.
2. Set up your `.env` with a local PostgreSQL `DATABASE_URL`.
3. Run `npx prisma db push` to initialize the schema.
4. Run `npm run dev` to start both the server and client.

---
*Created for Vijay - Portfolio piece for Senior UX Writer Role*