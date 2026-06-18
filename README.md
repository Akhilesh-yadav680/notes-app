# 📝 Noteify - Notes App with Search

A full stack notes application built with **Flask (Python)** and **React.js**.  
Live Demo: [https://judgingly-scrounger-gyration.ngrok-free.dev/](https://judgingly-scrounger-gyration.ngrok-free.dev/)

---

## Features

- Create, edit, and delete notes
- Search notes by keyword (case-insensitive, substring match)
- Filter notes by title or body content
- Clean and responsive UI
- REST API backend
- In-memory storage (no external database required)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Axios |
| Backend | Python, Flask, Flask-CORS |
| Storage | In-memory (Python list) |
| Version Control | Git, GitHub |

---

## Project Structure
notes-app/

├── backend/

│   └── app.py          # Flask REST API

├── frontend/

│   ├── src/

│   │   ├── App.js      # Main React component

│   │   ├── App.css     # Styling

│   │   └── logo.png    # App logo

│   └── package.json

└── README.md

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /notes | Get all notes |
| POST | /notes | Create a new note |
| PUT | /notes/:id | Update a note |
| DELETE | /notes/:id | Delete a note |
| GET | /notes/search?q= | Search notes by keyword |

---

## Getting Started

### Prerequisites
- Python 3.x
- Node.js and npm

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install flask flask-cors
python app.py
```

Backend runs on: http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:3001

---

## Live Demo

Access the live demo here:  
🔗 [https://judgingly-scrounger-gyration.ngrok-free.dev/](https://judgingly-scrounger-gyration.ngrok-free.dev/)

---

## Screenshots
![Notes App Screenshot](image.png)

---

## Future Improvements

- Add persistent database (SQLite or MongoDB)
- User authentication and login
- Note categories and tags
- Rich text editor support
- Mobile responsive design

---

## Author

**Muddam Akhilesh Yadav**  
B.Tech Computer Science (Data Science) — Malla Reddy Engineering College, Hyderabad  
GitHub: [github.com/Akhilesh-yadav680](https://github.com/Akhilesh-yadav680)  
LinkedIn: [linkedin.com/in/muddam-akhilesh-yadav-0a71a932b](https://linkedin.com/in/muddam-akhilesh-yadav-0a71a932b)

---

## License

This project was built as part of a technical assessment for NUKG Business Solutions.