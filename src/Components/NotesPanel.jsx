import { useState, useEffect } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./NotesPanel.css"; 

export default function NotesPanel({ courseId, moduleId, videoTimestamp }) {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const userId = storedUser?._id;

  useEffect(() => {
    if (userId) {
      fetchNotes();
    }
  }, [userId]);

  async function fetchNotes() {
    try {
      const res = await fetch(`http://localhost:3000/api/notes?userId=${userId}`);
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  }

  async function saveNote() {
    try {
      await fetch("http://localhost:3000/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          courseId,
          moduleId,
          title,
          content,
          timestamp: videoTimestamp || null,
          tags: [],
          pinned: false
        })
      });
      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.error("Error saving note:", err);
    }
  }

  async function deleteNote(noteId) {
    try {
      await fetch(`http://localhost:3000/api/notes/${noteId}`, {
        method: "DELETE"
      });
      fetchNotes();
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  }

  async function pinNote(noteId, currentPinStatus) {
    try {
      await fetch(`http://localhost:3000/api/notes/${noteId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pinned: !currentPinStatus })
      });
      fetchNotes();
    } catch (err) {
      console.error("Error pinning note:", err);
    }
  }

  return (
    <div className="notes-panel">
      <h2>My Notes</h2>

      <input
        className="note-input"
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <ReactQuill
        theme="snow"
        value={content}
        onChange={setContent}
        className="quill"
      />

      <button onClick={saveNote} className="save-button">
        Save Note
      </button>

      <div className="notes-list">
        {notes.sort((a, b) => b.pinned - a.pinned).map((note) => (
          <div key={note._id} className="note-card">
            <div className="note-card-header">
              <h3 className="note-card-title">{note.title}</h3>
              <div className="note-card-actions">
                <button onClick={() => pinNote(note._id, note.pinned)}>
                  {note.pinned ? "Unpin" : "Pin"}
                </button>
                <button
                  onClick={() => deleteNote(note._id)}
                  style={{ color: "red", marginLeft: "10px" }}
                >
                  Delete
                </button>
              </div>
            </div>
            <div
              className="note-content"
              dangerouslySetInnerHTML={{ __html: note.content }}
            />
            {note.timestamp && (
              <p className="note-timestamp">Timestamp: {note.timestamp}s</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
