# 🗂 Media Vault

A full-stack learning application built to explore:

- 🔐 Authentication with JWT
- ☁️ AWS S3 for file storage
- 🛢️ PostgreSQL via Prisma ORM
- 🚀 Redis for session/token management
- 📦 Docker for containerized development
- 🧪 API testing with Jest & Supertest
- 🎨 Responsive UI with Tailwind CSS & Framer Motion

---

## 📚 Purpose

**Media Vault** is a secure file manager built with a modern Node.js and Next.js stack. It serves as a sandbox for learning and experimenting with:

- Building and protecting RESTful APIs
- Uploading & downloading files to/from S3
- Managing user sessions and visibility settings
- Writing integration tests for backend logic
- Deploying services via Docker

---

## 🛠 Tech Stack

| Layer        | Technology                       |
| ------------ | -------------------------------- |
| Frontend     | Next.js, Tailwind, Framer Motion |
| Backend API  | Node.js, Express, JWT, Redis     |
| Database     | PostgreSQL (via Prisma ORM)      |
| File Storage | AWS S3                           |
| Auth         | JWT + Middleware                 |
| Dev Tools    | Docker, Jest, Supertest          |

---

## 🚧 Features

- ✅ Login + Auth token management
- ✅ File upload with privacy toggles
- ✅ File listing, download, delete
- ✅ S3 signed URLs
- ✅ Responsive UI with animations
- ✅ Tests for upload, delete, fetch
- ✅ Containerized via Docker

---

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/your-username/media-vault.git
cd media-vault

# Set environment variables
cp .env.example .env

# Start services
docker-compose up --build
```

- Test JWT token added for testing.
