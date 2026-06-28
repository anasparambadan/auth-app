# 🔐 Full Stack Authentication System

A full-stack authentication system built using **React, TypeScript, Node.js, Express, and MongoDB**.  
This project demonstrates secure user authentication with JWT, password hashing, and form validation.

---

## 🚀 Tech Stack

### Frontend
- React (Vite)
- TypeScript
- Formik
- Yup
- CSS (custom styling)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt.js

---

## ✨ Features

### Authentication
- User registration
- User login
- Password hashing (bcrypt)
- JWT token generation
- Secure login flow

### Validation
- Form validation using Formik + Yup
- Server-side validation
- Duplicate email check

### Architecture
- Full MVC structure (backend)
- Reusable React components
- Clean folder separation (frontend/backend)

---


---

## 🔐 Authentication Flow

### Register
User → React Form → API → Hash Password → MongoDB → JWT Token

### Login
User → API → Verify User → Compare Password → JWT Token

---

## ⚙️ Setup Instructions

### 1. Clone Repo
```bash
git clone https://github.com/your-username/auth-app.git
cd auth-app

###📡 API Routes###
Auth Routes

POST /api/auth/register
POST /api/auth/login


👨‍💻 Author

Anas P