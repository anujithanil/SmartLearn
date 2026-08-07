# 🎓 SmartLearn

An AI-powered Learning Management System (LMS) built with **React**, **Flask**, and **MySQL**. SmartLearn enables educators to create classrooms, upload lecture videos, manage students, and automatically generate AI-powered transcripts, summaries, and quizzes to provide an interactive learning experience.

---

## 📸 Screenshots

### Dashboard


![Dashboard](screenshots/dashboard.png)

---
### Join Class


![Dashboard](screenshots/joinclass.png)

---

### Teacher Dashboard


![Teacher Dashboard](screenshots/teacherdashboard.png)

---

### Classroom View


![Classroom](screenshots/classroomview.png)

---


### Lecture Player


![Lecture Player](screenshots/lectureplayer.png)

---

### AI Generated Summary


![Summary](screenshots/summary.png)

---

### Teacher Quiz Management


![Manage Quiz](screenshots/managequiz.png)

---

## ✨ Features

### 👨‍🏫 Teacher Features

- Secure registration and login using JWT Authentication
- Create and manage classrooms
- Generate unique classroom codes
- Upload lecture videos
- Automatic Cloudinary video storage
- Automatic lecture transcription using Whisper AI
- AI-generated lecture summaries
- AI-generated multiple-choice quizzes
- Manually create quizzes if AI generation fails
- Edit existing quiz questions
- Add new questions
- Delete questions
- Delete entire quizzes
- View classroom lectures
- Track student attendance
- View student quiz performance

---

### 👨‍🎓 Student Features

- Join classrooms using classroom codes
- View enrolled classrooms
- Watch uploaded lecture videos
- Attendance recording
- Read AI-generated lecture summaries
- Attempt quizzes
- Review submitted quizzes
- View correct answers after submission
- Track personal quiz performance

---

### 🤖 AI Features

- Automatic speech-to-text transcription using OpenAI Whisper
- AI-generated lecture summaries using Google Gemini
- Automatic multiple-choice quiz generation
- Manual quiz editing by teachers
- Background AI processing for uploaded lectures

---

## ⚙️ AI Processing Pipeline

```
Teacher Uploads Lecture
          │
          ▼
Cloudinary Video Upload
          │
          ▼
FFmpeg Audio Extraction
          │
          ▼
Whisper Speech-to-Text
          │
          ▼
Google Gemini
    ├── Generate Summary
    └── Generate Quiz
          │
          ▼
Store in MySQL
          │
          ▼
Available to Students
```

---

## 🏗️ System Architecture

```
                React Frontend
                       │
                 REST API Calls
                       │
                 Flask Backend
                       │
      ┌────────────────┼────────────────┐
      │                │                │
 MySQL Database   Cloudinary      AI Services
                                   │
                          ┌────────┴─────────┐
                          │                  │
                      Whisper AI      Google Gemini
```

---

## 🛠️ Technology Stack

### Frontend

- React JS
- React Router
- Axios
- Tailwind CSS
- Lucide Icons

### Backend

- Python Flask
- Flask-JWT-Extended
- Flask-SQLAlchemy
- Flask-Migrate
- Flask-CORS

### Database

- MySQL

### AI

- OpenAI Whisper
- Google Gemini API

### Cloud

- Cloudinary

### Multimedia

- FFmpeg

---

## 📂 Project Structure

```
SmartLearn/

│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── axios.js
│
├── backend/
│   ├── model/
│   ├── routes/
│   ├── service/
│   ├── utils/
│   ├── config.py
│   └── app.py
│
└── README.md
```

---

# 🚀 Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/SmartLearn.git

cd SmartLearn
```

---

## 2. Backend Setup

```bash
cd backend

python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Linux / Mac

```bash
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run Flask

```bash
python run.py
```

---

## 3. Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file.

```text
MYSQL_HOST=

MYSQL_USER=

MYSQL_PASSWORD=

MYSQL_DATABASE=

JWT_SECRET_KEY=

GEMINI_API_KEY=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

---

## 📊 Database

Main tables include

- Users
- Classrooms
- Classroom Members
- Lectures
- Lecture Progress
- Quizzes
- Questions
- Quiz Results
- Student Answers

---

## 🔄 Application Workflow

### Teacher

```
Register/Login

↓

Create Classroom

↓

Share Classroom Code

↓

Upload Lecture Video

↓

Cloudinary Upload

↓

AI Processing

↓

Summary + Quiz Generated

↓

Students Access Lecture
```

---

### Student

```
Login

↓

Join Classroom

↓

Watch Lecture

↓

Attendance Recorded

↓

Read Summary

↓

Attempt Quiz

↓

Review Quiz

↓

Track Performance
```

---

## 🔐 Authentication

- JWT-based authentication
- Role-based authorization
- Teacher and Student access control
- Protected API endpoints

---

## 🌟 Key Highlights

- AI-powered learning platform
- Automated lecture transcription
- Automatic summary generation
- Automatic quiz generation
- Manual quiz management
- Classroom creation and joining
- Secure JWT authentication
- Cloud-based video hosting
- Interactive student learning experience
- Responsive modern UI

---

## 🚧 Future Enhancements

- AI-powered question answering from lecture content
- Student discussion forums
- Assignment submission system
- Email notifications
- Live online classes
- Learning analytics dashboard
- AI-based personalized learning recommendations
- Certificate generation
- Mobile application

---

## 👨‍💻 Author

**Anujith Anil**

B.Tech Computer Science Engineering

Model Engineering College, Kochi

---

## 📜 License

This project is developed for educational and learning purposes.