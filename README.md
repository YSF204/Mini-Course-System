# 🎓 Lamasia LMS

Lamasia LMS is a comprehensive Learning Management System built with modern web technologies. It provides a complete platform for educational institutions to manage courses, students, instructors, and learning content efficiently.

---

## 📋 Tech Stack

- **Frontend**: React 19, Vite, React Router, Axios, Tailwind CSS
- **Backend**: Spring Boot 3.4, Spring Security, JPA/Hibernate
- **Database**: MySQL (with H2 for testing)
- **Authentication**: JWT-based stateless authentication
- **Languages**: Java 21, JavaScript

---

## ✨ Key Features

- 🔐 **Role-Based Authentication**:  
  Secure login system with distinct roles:
  - `ADMIN`
  - `INSTRUCTOR`
  - `STUDENT`

- 📚 **Course Management**:  
  Create, edit, and organize courses, assign instructors, manage enrollments.

- 👥 **User Management**:  
  Handle user profiles, assign roles, and monitor user activity.

- 📖 **Content Management**:  
  Supports text Content, organized by course structure.

- 📊 **Enrollment System**:  
  Manage student enrollments.

- 📱 **Responsive Design**:  
  Mobile-friendly interface using Tailwind CSS.

---

## 🏗️ System Architecture

- **Frontend**: React 19 + Vite + Axios  
- **Backend**: Spring Boot 3.4 + Spring Security + JPA  
- **Database**: MySQL (H2 for development)  
- **Auth**: JWT (JSON Web Token) for secure communication

---

## 👤 User Roles & Permissions

### 🛠️ `ADMIN`
- Full system access and configuration
- Manage users and roles
- Assign instructors and courses

### 🧑‍🏫 `INSTRUCTOR`
- Create and manage their courses
- Upload content

### 👨‍🎓 `STUDENT`
- Enroll in courses
- Access materials

---

## 🚀 Setup Instructions

> **Prerequisites**:  
> - Java 21  
> - Node.js 18+  
> - MySQL

### Step 1: Clone the Repository
```bash
git clone https://github.com/Palestine-Ploytechnic-University/Ter-stegen-haters
cd Ter-stegen-haters
```

### Step 2: Create MySQL Database
Open MySQL and run:
```sql
CREATE DATABASE lms;
```

### Step 3: Configure Backend
Navigate to `backend/src/main/resources/application.properties` and update these lines with your MySQL credentials:
```ini
spring.datasource.url=jdbc:mysql://localhost:3306/lms
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
```

### Step 4: Build and Run Backend
```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run
```
The backend will run at: `http://localhost:8080`

### Step 5: Setup and Run Frontend
```bash
cd ..
npm install
npm run dev
```
The frontend will run at: `http://localhost:5173`

### Step 6: Access the Application
Open `http://localhost:5173` in your browser to use the application. You can register a new admin or use default credentials if provided.



