import { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";
import "./App.css";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const notesCollection = collection(db, "notes");

  // CREATE
  const addNote = async () => {
    if (note.trim() === "") return;
    await addDoc(notesCollection, {
      text: note,
      createdAt: new Date()
    });
    setNote("");
    fetchNotes();
  };

  // READ
  const fetchNotes = async () => {
    const data = await getDocs(notesCollection);
    setNotes(
      data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
      }))
    );
  };

  // DELETE
  const deleteNote = async (id) => {
    const noteDoc = doc(db, "notes", id);
    await deleteDoc(noteDoc);
    fetchNotes();
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchNotes();
  }, []);

  return (
    <div className="container">
      <h1>My Notes</h1>
      <p className="subtitle">Andrei Abelardo</p>
      <div className="input-section">
        <input
          type="text"
          placeholder="Write something..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addNote()}
        />
        <button onClick={addNote}>Add Note</button>
      </div>
      <div className="notes">
        {notes.length === 0 && (
          <p className="empty-state">No notes yet — add one above ☕</p>
        )}
        {notes.map((n) => (
          <div className="note" key={n.id}>
            <p>{n.text}</p>
            <button onClick={() => deleteNote(n.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;