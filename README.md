# FeathersJS User Management API

This is a **backend API** built with [FeathersJS](https://feathersjs.com/) and **PostgreSQL**.  
It provides CRUD operations for managing users and connects with a frontend (React + Ant Design) dashboard.

---

## Features
- User CRUD (Create, Read, Update, Delete using Patch)
- PostgreSQL database integration
- FeathersJS RESTful API
- Only returns non-deleted (`deleted: false`) users
- Easy integration with frontend (React/Ant Design)

---

## Tech Stack
- **Node.js**
- **FeathersJS**
- **PostgreSQL**
- **Sequelize ORM**
- **Express**

---

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/sreedev-ds/feathers-users-backend.git
cd feathers-users-backend

---
```bash
npm install
---

```sql
CREATE DATABASE feathers_users_db;
---

```env
PORT=3030
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=feathers_users_db
DB_USER=postgres
DB_PASS=your_password
---


```bash
npm run migrate
---

```bash
npm start
---

API_Endpoints

GET /users
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
PATCH /users/:id
DELETE /users/:id
---

```Test
http://localhost:3030/health

---

```bash
feathers-user-api/
│── src/
│   ├── services/    # Feathers services 
│   ├── models/      # Sequelize models
│   ├── hooks/       # Custom hooks
│   ├── app.js       # App configuration
│── config/          # DB config
│── .env             # Environment variables
│── package.json
│── README.md

---


