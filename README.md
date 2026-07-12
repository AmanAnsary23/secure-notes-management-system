# 📝 Secure Notes Management System

A production ready full stack Notes Management System built with **Spring Boot**, **React**, **MySQL**, **Redis**, and **JWT Authentication**.

The application allows users to securely register, authenticate, manage personal notes, upload images, search notes instantly, and maintain authenticated sessions using Redis.

---

# 🚀 Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Redis Session Management
- Secure Logout
- Protected Routes
- Auto Logout on Unauthorized Requests (401)

---

## Notes Management

- Create Notes
- Update Notes
- Delete Notes
- View All Notes
- Search Notes
- Upload Note Images
- Image Preview
- Priority Management
- Category Management

---

## Security

- Spring Security
- JWT Token Validation
- Password Encryption using BCrypt
- Redis Token Verification
- User Authorization
- Protected REST APIs

---

## Backend Features

- RESTful APIs
- Layered Architecture
- DTO Pattern
- Global Exception Handling
- Pagination
- Validation
- Image Upload
- Static Resource Serving

---

## Frontend Features

- Responsive Dashboard
- Authentication Pages
- CRUD Operations
- Protected Routes
- Toast Notifications
- Search Functionality
- Image Preview
- Modern UI using Tailwind CSS

---

# 🛠 Tech Stack

## Backend

- Java 21
- Spring Boot 3
- Spring Security
- Spring Data JPA
- MySQL
- Redis
- JWT
- Maven

## Frontend

- React
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hot Toast
- Lucide Icons

---

# 📂 Project Structure

```
Secure Notes Management System
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── security
│   ├── dto
│   ├── entity
│   ├── exception
│   └── config
│
└── frontend
    ├── components
    ├── pages
    ├── services
    ├── context
    ├── routes
    └── assets
```

---

# 📸 Screenshots

## Login Page

> Add Screenshot Here

<img width="1913" height="961" alt="loginin" src="https://github.com/user-attachments/assets/4d92cb6c-31e3-4c79-af34-85aad84077ab" />


---

## Register Page

> Add Screenshot Here

<img width="1913" height="961" alt="Register" src="https://github.com/user-attachments/assets/682dfdd5-5a6e-4178-9502-84f2a1d14e09" />

---

## Dashboard

> Add Screenshot Here

![Dashboard](images/dashboard.png)

---

## Create Note

> Add Screenshot Here

<img width="1913" height="961" alt="Dashboard" src="https://github.com/user-attachments/assets/d3e5ebcb-5023-4e27-9366-47a4b622e8b6" />

---

## Search Notes

> Add Screenshot Here

<img width="1913" height="961" alt="Search " src="https://github.com/user-attachments/assets/2c53cde8-fb23-43e6-893d-d18a9224156d" />

---

# 🔄 Application Flow

```
User
      │
      ▼
React Frontend
      │
Axios API Calls
      │
      ▼
Spring Boot REST APIs
      │
Spring Security Filter
      │
JWT Authentication
      │
Redis Session Validation
      │
Business Logic
      │
JPA Repository
      │
MySQL Database
```

---

# 🔐 Authentication Flow

```
Register
      │
      ▼
User Saved
      │
      ▼
Login
      │
      ▼
JWT Generated
      │
      ▼
JWT Stored in Redis
      │
      ▼
JWT Sent to Frontend
      │
      ▼
Stored in Local Storage
      │
      ▼
Authorization Header
      │
      ▼
JWT Filter
      │
      ▼
Redis Validation
      │
      ▼
Protected APIs
```

---

# 📚 What I Learned

## Backend

- Spring Boot Project Structure
- Layered Architecture
- Spring Security
- JWT Authentication
- Redis Session Management
- REST API Design
- DTO Pattern
- Entity Relationships
- Spring Data JPA
- Pagination
- Validation
- Exception Handling
- Image Upload
- Static Resource Mapping

---

## Frontend

- React Fundamentals
- React Hooks
- State Management
- React Router
- Protected Routes
- Axios Interceptors
- API Integration
- File Upload
- Search Functionality
- Component Based Architecture
- Tailwind CSS
- Responsive UI Design

---

## Security Concepts

- Stateless Authentication
- Authorization
- BCrypt Password Encryption
- JWT Validation
- Redis Token Storage
- Session Management
- API Security

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/secure-notes-management-system.git
```

---

## Backend

```bash
cd backend
```

Configure

```
application.properties
```

Run

```bash
mvn spring-boot:run
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# 🌐 API Endpoints

## Authentication

| Method | Endpoint |
|----------|----------------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| POST | /api/auth/logout |

---

## Notes

| Method | Endpoint |
|----------|----------------|
| GET | /api/notes/search |
| POST | /api/notes |
| PUT | /api/notes/{id} |
| DELETE | /api/notes/{id} |
| POST | /api/notes/{id}/image |

---

# 🔮 Future Improvements

- Docker Support
- Refresh Tokens
- Role Based Authorization
- Email Verification
- Password Reset
- Note Sharing
- Dark / Light Theme
- Markdown Notes
- Favorites
- Archive Notes
- Soft Delete
- Tags
- Notification System

---

# ⭐ Key Highlights

- JWT Authentication
- Redis Session Management
- Spring Security
- CRUD Operations
- Image Upload
- Search Functionality
- Pagination
- Protected Routes
- Auto Logout
- Responsive UI
- RESTful APIs
- Layered Architecture

---

# 👨‍💻 Author

**Aman Ansary**

Backend Developer | Java | Spring Boot | React

GitHub

https://github.com/AmanAnsary23

LinkedIn

> Add Your LinkedIn URL

---

## ⭐ If you found this project useful, consider giving it a Star.
