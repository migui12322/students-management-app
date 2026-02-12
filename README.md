🎓 Students Management App

A Full Stack Student Management System developed using React (Frontend) and Node.js + Express + SQLite (Backend).

The application allows users to create, view, update, deactivate, and manage student records through a RESTful API architecture.

🚀 Technologies Used
🔹 Frontend

React

React Router DOM

Axios

JavaScript (ES6+)

CSS

🔹 Backend

Node.js

Express

SQLite

CORS

🏗️ Project Architecture

Client–Server architecture following REST principles:

Frontend (React SPA)
↓
Axios (HTTP Requests)
↓
Backend (Express REST API)
↓
SQLite Database

The project follows a layered structure:

Routes

Controllers

Database

API Services (Frontend)

📂 Project Structure
Backend
backend/
│
├── database/
│   └── database.js
│
├── controllers/
│   └── students_controller.js
│
├── routes/
│   ├── students_routes.js
│   └── statistics_routes.js
│
├── app.js
└── package.json

Frontend
frontend/
│
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentDetail.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Students.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── api-service.js
│   │
│   └── App.jsx
│
└── package.json

🗄️ Database Schema

Main table: students

CREATE TABLE students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  major TEXT NOT NULL,
  semester INTEGER,
  gpa REAL,
  enrollment_date TEXT NOT NULL,
  is_active INTEGER DEFAULT 1
);


A soft delete mechanism is implemented using the is_active field.

🔌 API Endpoints

Base URL:

http://localhost:3000/api

📌 Students
Method	Endpoint	Description
GET	/students	Retrieve all students
GET	/students/:id	Retrieve a student by ID
POST	/students	Create a new student
PUT	/students/:id	Update a student (full update)
PATCH	/students/:id	Partial update
DELETE	/students/:id	Deactivate student (soft delete)
🖥️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/migui12322/students-management-app.git
cd students-management-app

2️⃣ Backend Setup

Navigate to backend folder:

cd backend
npm install
node app.js


Server will run at:

http://localhost:3000

3️⃣ Frontend Setup

Open a new terminal:

cd frontend
npm install
npm run dev


or if using Create React App:

npm start


Frontend runs at:

http://localhost:5173


(or the configured port)

✨ Features

Create students

View all students

Filter by major, semester, and active status

View detailed student information

Edit student records

Soft delete (deactivate students)

Backend validations:

Valid email format

GPA between 0.0 and 4.0

Semester between 1 and 12

Required field validation

Duplicate email prevention

🔐 Validation & Error Handling

Proper HTTP status codes (400, 404, 409, 500)

Server-side validation for data integrity

Prevention of NULL values for is_active

Centralized API request handling via Axios

Clean separation of concerns between layers

📚 Design Principles Applied

RESTful API design

Component-based frontend architecture

Separation of responsibilities

Reusable components

Centralized API service layer

Soft delete strategy for data integrity

Client–Server communication using JSON

👨‍💻 Author

Miguel

Luis Terán 30.372.396
Andrés Carrilo 30.586.417
Rodrigo Rodríguez 28.241.719
Neybel Pedroza 30.586.105
ademic Project – Student Management System
