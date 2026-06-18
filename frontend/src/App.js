import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await axios.get(`${API}/notes`);
    setNotes(res.data);
  };

  const saveNote = async () => {
    if (!title.trim() && !body.trim()) return;
    if (editId) {
      await axios.put(`${API}/notes/${editId}`, { title, body });
      setEditId(null);
    } else {
      await axios.post(`${API}/notes`, { title, body });
    }
    setTitle("");
    setBody("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`${API}/notes/${id}`);
    fetchNotes();
  };

  const editNote = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setBody(note.body);
  };

  const handleSearch = async (e) => {
    const val = e.target.value;
    setSearch(val);
    if (val.trim() === "") {
      fetchNotes();
    } else {
      const res = await axios.get(`${API}/notes/search?q=${val}`);
      setNotes(res.data);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📝 Notes App</h1>

      <input
        style={styles.searchBar}
        type="text"
        placeholder="🔍 Search notes..."
        value={search}
        onChange={handleSearch}
      />

      <div style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          style={styles.textarea}
          placeholder="Write your note..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={4}
        />
        <button style={styles.saveBtn} onClick={saveNote}>
          {editId ? "✏️ Update Note" : "➕ Add Note"}
        </button>
      </div>

      <div style={styles.notesGrid}>
        {notes.length === 0 && (
          <p style={styles.empty}>No notes found. Create one above!</p>
        )}
        {notes.map((note) => (
          <div key={note.id} style={styles.card}>
            <h3 style={styles.cardTitle}>{note.title}</h3>
            <p style={styles.cardBody}>{note.body}</p>
            <div style={styles.cardActions}>
              <button style={styles.editBtn} onClick={() => editNote(note)}>
                ✏️ Edit
              </button>
              <button style={styles.deleteBtn} onClick={() => deleteNote(note.id)}>
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "30px 20px",
    fontFamily: "Segoe UI, sans-serif",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },
  heading: {
    textAlign: "center",
    color: "#333",
    marginBottom: "20px",
  },
  searchBar: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "16px",
    marginBottom: "20px",
    boxSizing: "border-box",
  },
  form: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "30px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "15px",
    resize: "vertical",
    boxSizing: "border-box",
    marginBottom: "10px",
  },
  saveBtn: {
    backgroundColor: "#4CAF50",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    fontSize: "15px",
    cursor: "pointer",
    width: "100%",
  },
  notesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "15px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  cardTitle: {
    margin: "0 0 8px 0",
    color: "#333",
    fontSize: "16px",
  },
  cardBody: {
    color: "#666",
    fontSize: "14px",
    marginBottom: "12px",
  },
  cardActions: {
    display: "flex",
    gap: "8px",
  },
  editBtn: {
    backgroundColor: "#2196F3",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "13px",
  },
  deleteBtn: {
    backgroundColor: "#f44336",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "13px",
  },
  empty: {
    color: "#999",
    textAlign: "center",
    gridColumn: "1/-1",
  },
};

export default App;