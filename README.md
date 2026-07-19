<h1 align="center">🔗 Trimora</h1>

<p align="center">
  <strong>A Mern Stack URL Shortener built with Node.js, Express.js, MongoDB & EJS</strong>
</p>

<p align="center">
  Secure Authentication • URL Management • Admin Dashboard 
</p>

<p align="center">
 
  <a href="https://github.com/saijdeep/Trimora">📂 Repository</a>
</p>

---

## 📖 Overview

Trimora is a mern-stack URL shortening platform that enables users to create, organize, and manage shortened links through a secure authentication system.

The application includes role-based authentication, an admin dashboard, email-based password recovery, visit tracking, and complete CRUD functionality for URL management. It is built using the MVC architecture and follows clean backend development practices.

---

## ✨ Key Features

### 🔐 Authentication

- User Registration
- Secure Login
- Logout
- Forgot Password
- Reset Password
- Password Encryption using bcrypt
- Role-Based Authorization

### 🔗 URL Management

- Create Short URLs
- Edit Existing URLs
- Delete URLs
- View Personal URLs
- Unique Short Code Generation
- Click Tracking

### 👤 User Dashboard

- Manage all personal links
- Profile Image Support
- Responsive Dashboard
- Secure Route Protection

### 🛡️ Admin Dashboard

- View all shortened URLs
- Manage platform data
- Protected admin-only routes

### 📧 Email Integration

- Password Reset Emails


---

# 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| Frontend | HTML, CSS, JavaScript, EJS, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | bcrypt, Sessions / JWT (based on implementation) |
| File Upload | Multer |
| Tools | Git, GitHub, VS Code |

---

# 📂 Project Structure

```text
Trimora
│
├── Controllers
├── Middleware
├── Models
├── Routes
├── Views
├── Utils
├── Db
├── src
├── package.json
└── server.js
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/saijdeep/Trimora.git
```

## Navigate

```bash
cd Trimora
```

## Install Dependencies

```bash
npm install
```

## Configure Environment Variables

Create a `.env` file.

```env
PORT=3000

MONGO_URL=your_mongodb_connection_string


```

## Run the Project

```bash
npm start
```

Open:

```
http://localhost:3000
```

---



# 📌 Core Functionalities

- Secure Authentication
- URL Shortening
- URL Redirection
- Visit Tracking
- CRUD Operations
- Password Recovery
- Admin Dashboard
- Role-Based Access
- MVC Architecture
- MongoDB Integration


---

# 🔒 Security

- Password Hashing using bcrypt
- Protected Routes
- Role-Based Authorization
- Secure Session Handling
- Environment Variables
- Input Validation

---

# 📈 Future Enhancements

- QR Code Generation
- Custom Short URLs
- Analytics Dashboard
- Link Expiration
- Dark Mode
- Bulk URL Shortening
- URL Categories

---

# 👨‍💻 Author

**Saijdeep Kaur**

📧 Email: saijdeepkaur@gmail.com

💼 LinkedIn: www.linkedin.com/in/saijdeep-kaur

🐙 GitHub: https://github.com/saijdeep

---

