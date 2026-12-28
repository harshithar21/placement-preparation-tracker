# Placement Preparation Tracker

A full-stack web application designed to help students organize and monitor their placement preparation in one place.

## Features

### 1. Application Tracker
- Add company names and job roles.
- Track application status: Applied, Interview, Selected, and Rejected.
- Update or delete application records.
- View total applications and interview counts.

### 2. DSA Tracker
- Add coding problems from platforms such as LeetCode.
- Organize problems by topic and difficulty.
- Track progress: Pending and Solved.
- View the number of solved problems.

### 3. Learning Tracker
- Add subjects and learning topics.
- Track progress: Not Started, In Progress, and Completed.
- Update or delete topics.
- View completed learning topics.

### 4. Dashboard
- View preparation progress through dynamic counts.
- Monitor applications, interviews, solved problems, and completed topics.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Python, FastAPI |
| Database | SQLite |
| API Communication | REST APIs |
| Development Tools | VS Code, Swagger UI |

## Project Structure

```text
placement-tracker/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── main.py
│   └── placement.db
│
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- Python 3.11+
- npm

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd placement-tracker
```

### 2. Start the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

**Windows PowerShell**
```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install fastapi uvicorn
```

Start the server:

```bash
uvicorn main:app --reload
```

Backend: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 3. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Database

SQLite is used to store application records, DSA problems, and learning topics. Data persists across page refreshes.

## Future Enhancements

- User authentication and individual student accounts.
- Placement preparation analytics and visual progress charts.
- Search and filter functionality.
- Interview experience and interview-question tracking.
- Study reminders and preparation goals.

## Author

Harshitha R.  
Information Science and Engineering
