A simple and interactive Task Management System built using Python (Flask) and SQLite that allows users to create, view, edit, delete, and manage their daily tasks efficiently.

This system includes user authentication, AJAX-based pagination, and priority management to help users organize their work based on urgency and importance.

🚀 Features
🔐 User Management

Register and Login with authentication

Only authorized users can access their own tasks

Each user can manage personal task lists

📋 Task Management

Create Task: Add title, description, due date, and priority (High/Medium/Low)

View Tasks: View all tasks with AJAX-based pagination (no page reloads)

Task Details: View complete information for a specific task

Edit Task: Update task details anytime

Delete Task: Delete task with confirmation prompt

Status Update: Mark tasks as Pending or Completed

🎨 Priority Management

Move tasks between priority lists (High / Medium / Low)

Color-coded visual representation:

🔴 High Priority

🟡 Medium Priority

🟢 Low Priority

💻 Tech Stack
Component	Technology
Frontend	HTML, CSS, JavaScript, AJAX
Backend	Python (Flask Framework)
Database	SQLite
Server	Flask Development Server
Authentication	Flask session-based login system
⚙️ Installation and Setup

Follow the steps below to run the project locally:

1️⃣ Clone the Repository
git clone https://github.com/<your-username>/task-management-system.git
cd task-management-system

2️⃣ Install Dependencies

Make sure you have Python installed. Then run:

pip install -r requirements.txt

3️⃣ Run the Application
python app.py

4️⃣ Open in Browser

Go to:

http://127.0.0.1:5000

🧑‍💻 Usage Guide

Register: Create a new user account

Login: Log in to your dashboard

Add Task: Enter title, description, due date, and priority

View Tasks: All tasks are listed with pagination and color codes

Edit / Delete: Modify or delete tasks easily

Change Status: Mark tasks as completed or pending

Logout: Securely log out of the system

🧠 Project Structure
task_management_system/
│
├── app.py                    # Main Flask application
├── requirements.txt          # Dependencies list
├── templates/                # HTML templates
│   ├── base.html
│   ├── login.html
│   ├── register.html
│   ├── tasks.html
│   ├── edit_task.html
│
├── static/                   # CSS, JS, Images
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│
└── README.md                 # Project documentation

📹 Video Demonstration

A short 5–10 minute demo video explaining:

How the project was built

Key features (task creation, editing, deletion, pagination, etc.)

Final output demonstration

(Recorded using Loom / Camtasia / Screenpresso)

🌟 Future Enhancements

Add email notifications for task deadlines

Implement drag-and-drop task priority updates

Add team collaboration and task sharing

Integrate RESTful APIs

👨‍💻 Author

Mohd Mudabbir Arafat

📍 Lucknow, Uttar Pradesh, India

🎓 B.Tech in Artificial Intelligence & Machine Learning, NIET

💼 Aspiring Full Stack Developer & ML Enthusiast