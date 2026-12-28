
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
from pathlib import Path

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://placement-preparation-tracker-eight.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database file location
DB_PATH = Path(__file__).resolve().parent / "placement.db"


# Create database table
def create_table():
    conn = sqlite3.connect(DB_PATH)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            company TEXT NOT NULL,
            role TEXT NOT NULL,
            status TEXT NOT NULL
        )
    """)
    conn.execute("""
    CREATE TABLE IF NOT EXISTS dsa_problems (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        problem_name TEXT NOT NULL,
        platform TEXT NOT NULL,
        topic TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Pending'
    )
""")
    conn.execute("""
    CREATE TABLE IF NOT EXISTS learning_topics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject TEXT NOT NULL,
        topic_name TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Not Started'
    )
""")

    conn.commit()
    conn.close()


create_table()


# Define the data we receive
class Application(BaseModel):
    company: str
    role: str
    status: str = "Applied"

class DSAProblem(BaseModel):
    problem_name: str
    platform: str
    topic: str
    difficulty: str
    status: str = "Pending"

class LearningTopic(BaseModel):
    subject: str
    topic_name: str
    status: str = "Not Started"


# Home endpoint
@app.get("/")
def home():
    return {"message": "Placement Tracker Backend is running!"}


# GET: Retrieve all applications
@app.get("/applications")
def get_applications():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    rows = conn.execute(
        "SELECT * FROM applications"
    ).fetchall()

    conn.close()

    return [dict(row) for row in rows]


# POST: Save a new application
@app.post("/applications")
def add_application(application: Application):
    conn = sqlite3.connect(DB_PATH)

    cursor = conn.execute(
        """
        INSERT INTO applications (company, role, status)
        VALUES (?, ?, ?)
        """,
        (application.company, application.role, application.status)
    )

    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    return {
        "message": "Application added successfully!",
        "id": new_id,
        "company": application.company,
        "role": application.role,
        "status": application.status
    }

# PUT: Update an application's status
@app.put("/applications/{application_id}")
def update_application(application_id: int, status: str):

    conn = sqlite3.connect(DB_PATH)

    cursor = conn.execute(
        """
        UPDATE applications
        SET status = ?
        WHERE id = ?
        """,
        (status, application_id)
    )

    conn.commit()
    updated_rows = cursor.rowcount
    conn.close()

    if updated_rows == 0:
        return {"message": "Application not found"}

    return {"message": "Application status updated successfully!"}

# DELETE: Remove an application
@app.delete("/applications/{application_id}")
def delete_application(application_id: int):

    conn = sqlite3.connect(DB_PATH)

    cursor = conn.execute(
        "DELETE FROM applications WHERE id = ?",
        (application_id,)
    )


    conn.commit()
    deleted_rows = cursor.rowcount
    conn.close()

    if deleted_rows == 0:
        return {"message": "Application not found"}

    return {"message": "Application deleted successfully!"}

@app.get("/dsa-problems")
def get_dsa_problems():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    rows = conn.execute(
        "SELECT * FROM dsa_problems"
    ).fetchall()

    conn.close()

    return [dict(row) for row in rows]


@app.post("/dsa-problems")
def add_dsa_problem(problem: DSAProblem):
    conn = sqlite3.connect(DB_PATH)

    cursor = conn.execute(
        """
        INSERT INTO dsa_problems
        (problem_name, platform, topic, difficulty, status)
        VALUES (?, ?, ?, ?, ?)
        """,
        (
            problem.problem_name,
            problem.platform,
            problem.topic,
            problem.difficulty,
            problem.status
        )
    )

    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    return {
        "id": new_id,
        **problem.model_dump()
    }


# PUT: Update a DSA problem's status
@app.put("/dsa-problems/{problem_id}")
def update_dsa_problem(problem_id: int, status: str):
    conn = sqlite3.connect(DB_PATH)

    cursor = conn.execute(
        """
        UPDATE dsa_problems
        SET status = ?
        WHERE id = ?
        """,
        (status, problem_id)
    )

    conn.commit()
    updated_rows = cursor.rowcount
    conn.close()

    if updated_rows == 0:
        return {"message": "Problem not found"}

    return {"message": "Problem status updated successfully!"}


# DELETE: Remove a DSA problem
@app.delete("/dsa-problems/{problem_id}")
def delete_dsa_problem(problem_id: int):
    conn = sqlite3.connect(DB_PATH)

    cursor = conn.execute(
        "DELETE FROM dsa_problems WHERE id = ?",
        (problem_id,)
    )

    conn.commit()
    deleted_rows = cursor.rowcount
    conn.close()

    if deleted_rows == 0:
        return {"message": "Problem not found"}

    return {"message": "Problem deleted successfully!"}

@app.get("/learning-topics")
def get_learning_topics():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    rows = conn.execute("SELECT * FROM learning_topics").fetchall()
    conn.close()
    return [dict(row) for row in rows]


@app.post("/learning-topics")
def add_learning_topic(topic: LearningTopic):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.execute(
        """
        INSERT INTO learning_topics (subject, topic_name, status)
        VALUES (?, ?, ?)
        """,
        (topic.subject, topic.topic_name, topic.status)
    )
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    return {
        "id": new_id,
        **topic.model_dump()
    }


@app.put("/learning-topics/{topic_id}")
def update_learning_topic(topic_id: int, status: str):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.execute(
        "UPDATE learning_topics SET status = ? WHERE id = ?",
        (status, topic_id)
    )
    conn.commit()
    updated_rows = cursor.rowcount
    conn.close()

    if updated_rows == 0:
        return {"message": "Topic not found"}

    return {"message": "Topic updated successfully!"}


@app.delete("/learning-topics/{topic_id}")
def delete_learning_topic(topic_id: int):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.execute(
        "DELETE FROM learning_topics WHERE id = ?",
        (topic_id,)
    )
    conn.commit()
    deleted_rows = cursor.rowcount
    conn.close()

    if deleted_rows == 0:
        return {"message": "Topic not found"}

    return {"message": "Topic deleted successfully!"}