# FUTURE_FS_02: Mini CRM Web Application

> **Track Code:** FS (Full Stack Web Development)  
> **Task Number:** Task 2 — Mini CRM Application  
> **Internship Program:** Future Interns

A lightweight, full-stack Client Relationship Management (CRM) web application built with the MERN stack. Designed to track incoming leads, manage client status pipelines, and record timestamped notes with full light/dark mode support.

---

## Demo Credentials & Access

To test the application locally without creating a new user:

- **Email:** `admin@demo.com`
- **Password:** `admin123`

---

## Features

- **Lead Management:** Create, view, update, and delete lead records with status progression (`New`, `Contacted`, `Converted`, `Lost`).
- **Responsive Interface:** Adaptive layout with a desktop table view and mobile card view.
- **Client Search & Filtering:** Filter leads dynamically by keyword or status.
- **Timestamped Notes:** Add and view multiple follow-up notes per lead.
- **Authentication:** Secure login using JSON Web Tokens (JWT) & `bcryptjs`.
- **Theme Toggle:** Persistent light and dark mode toggling across all screens.

---

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Lucide React, Axios
- **Backend:** Node.js, Express.js (ES Modules)
- **Database:** MongoDB with Mongoose ORM
- **Authentication:** JSON Web Tokens (JWT)

---

## Repository Structure

```text
FUTURE_FS_02/
├── client/                 # Frontend React Application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Dashboard & Auth views
│   │   └── services/       # Axios API layer
│   ├── package.json
│   └── vite.config.js
├── server/                 # Backend Express Application
│   ├── config/             # DB connection logic
│   ├── controllers/        # Route logic
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   └── server.js           # Server entry point
├── .gitignore              # Root Git ignore rule
└── README.md