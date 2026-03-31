import { useState, useEffect, useCallback } from "react";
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
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [yearLevel, setYearLevel] = useState("1st Year");
  const [students, setStudents] = useState([]);

  const notesCollection = collection(db, "notes");
  const studentsCollection = collection(db, "students");

  const fetchNotes = useCallback(async () => {
    const data = await getDocs(notesCollection);
    setNotes(data.docs.map((d) => ({ ...d.data(), id: d.id })));
  }, [notesCollection]);

  const fetchStudents = useCallback(async () => {
    const data = await getDocs(studentsCollection);
    setStudents(data.docs.map((d) => ({ ...d.data(), id: d.id })));
  }, [studentsCollection]);

  useEffect(() => {
    fetchNotes();
    fetchStudents();
  }, [fetchNotes, fetchStudents]);

  const addNote = async () => {
    if (note.trim() === "") return;
    await addDoc(notesCollection, { text: note, createdAt: new Date() });
    setNote("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
    fetchNotes();
  };

  const saveStudent = async () => {
    if (name.trim() === "" || course.trim() === "") return;
    await addDoc(studentsCollection, { name, course, yearLevel, createdAt: new Date() });
    setName("");
    setCourse("");
    setYearLevel("1st Year");
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await deleteDoc(doc(db, "students", id));
    fetchStudents();
  };

  return (
    <div className="container">
      <h1>My Notes</h1>
      <p className="subtitle">Andrei Abelardo</p>

      <div className="split-wrapper">
        <div className="panel">
          <p className="panel-title">Notes</p>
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

        <div className="divider"></div>

        <div className="panel">
          <p className="panel-title">Student Records</p>
          <div className="form-field">
            <label>Name</label>
            <input
              type="text"
              placeholder="Juan Dela Cruz"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label>Course</label>
            <input
              type="text"
              placeholder="BSCS"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label>Year Level</label>
            <select value={yearLevel} onChange={(e) => setYearLevel(e.target.value)}>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>
          </div>
          <button className="save-btn" onClick={saveStudent}>Save Record</button>
          <div className="notes">
            {students.length === 0 && (
              <p className="empty-state">No records yet — add one above ☕</p>
            )}
            {students.map((s) => (
              <div className="note" key={s.id}>
                <div className="record-info">
                  <p>{s.name}</p>
                  <span>{s.course} · {s.yearLevel}</span>
                </div>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;