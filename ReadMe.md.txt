FRONTEND DEVELOPER INTERN – FULL STACK ASSIGNMENT
Scalable Web Application with Authentication & Dashboard

--------------------------------------------------

PROJECT OVERVIEW
This project is a full-stack web application developed as part of a Frontend Developer Intern assignment. The application demonstrates real-world frontend development, backend integration, secure authentication, and dashboard functionality using modern tools and best practices.

The goal of this project is to simulate an internship-level product task, focusing on usability, security, clean architecture, and scalability.

--------------------------------------------------

FEATURES

Authentication
• User registration
• User login
• JWT-based authentication
• Secure logout flow
• Token stored in browser for protected access

Dashboard
• Protected dashboard (login required)
• Create tasks
• View user-specific tasks
• Delete tasks

Security
• Password hashing on backend
• JWT token validation
• Protected API routes
• CORS handling

--------------------------------------------------

TECH STACK

Frontend
• React (Vite)
• JavaScript
• Axios
• React Router DOM

Backend
• Python 3.11
• FastAPI
• JWT Authentication
• Uvicorn

--------------------------------------------------

PROJECT FOLDER STRUCTURE

frontend-developer-task/

backend/
• main.py
• requirements.txt
• .env

frontend/
• index.html
• vite.config.js
• package.json
• src/
  • main.jsx
  • App.jsx
  • services/
    • api.js
  • pages/
    • Login.jsx
    • Register.jsx
    • Dashboard.jsx
  • components/
    • Navbar.jsx
    • TaskCard.jsx

--------------------------------------------------

HOW TO RUN THE PROJECT (COMMAND PROMPT)

Prerequisites
• Python 3.11+
• Node.js 18+
• npm

Run Backend (Python – FastAPI)

1. Open Command Prompt
2. Navigate to backend folder
   cd backend
3. Activate virtual environment
   venv\Scripts\activate
4. Start backend server
   uvicorn main:app --reload

Backend runs at:
http://127.0.0.1:8000

Keep this terminal window open.

--------------------------------------------------

Run Frontend (React – Vite)

1. Open a NEW Command Prompt
2. Navigate to frontend folder
   cd frontend
3. Install dependencies
   npm install
4. Start frontend
   npm run dev

Frontend runs at:
http://localhost:5173 or http://localhost:5174
(Open the exact URL shown in the terminal)

--------------------------------------------------

HOW TO TEST THE APPLICATION

1. Open the frontend URL in browser
2. Register a new user
3. Login using registered credentials
4. Dashboard opens automatically
5. Add a new task
6. Verify task appears in the list
7. Delete a task
8. Logout

All flows work end-to-end.

--------------------------------------------------

API DOCUMENTATION

Authentication

Register
POST /register

Request Body:
{
  "name": "User Name",
  "email": "user@email.com",
  "password": "password123"
}

Login
POST /login

Request Body:
{
  "email": "user@email.com",
  "password": "password123"
}

Response:
{
  "token": "JWT_TOKEN"
}

Tasks (Protected – JWT Required)

Get Tasks
GET /tasks

Headers:
Authorization: Bearer JWT_TOKEN

Create Task
POST /tasks

Request Body:
{
  "title": "Task Title",
  "description": "Task Description"
}

Delete Task
DELETE /tasks/{task_id}

--------------------------------------------------

FRONTEND–BACKEND INTEGRATION

• Frontend communicates with backend using Axios
• API base URL configured in services/api.js
• JWT token attached to protected requests
• Backend validates token before allowing access

--------------------------------------------------

SCALABILITY & PRODUCTION READINESS

• Frontend and backend are decoupled
• Stateless JWT authentication
• Modular and maintainable folder structure
• Ready for Docker and cloud deployment
• Easily extendable with pagination, roles, and refresh tokens

--------------------------------------------------

FINAL NOTE

This project represents a real-world, internship-level full-stack application showcasing frontend skills, backend integration, authentication, and scalable architecture.

--------------------------------------------------
