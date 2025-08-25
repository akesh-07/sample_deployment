import React, { useState, useRef } from "react";

function withLogger(WrappedComponent) {
  return function EnhancedComponent(props) {
    const logAction = (message) => {
      console.log(`[LOG]: ${message}`);
    };
    return <WrappedComponent {...props} logAction={logAction} />;
  };
}

function NotesApp({ logAction }) {
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const noteInputRef = useRef();

  const handleAddNote = () => {
    const newNote = noteInputRef.current.value.trim();
    if (!newNote) return;

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      const oldNote = updatedNotes[editIndex];
      updatedNotes[editIndex] = newNote;
      setNotes(updatedNotes);
      logAction(`Note Edited: "${oldNote}" -> "${newNote}"`);
    } else {
      setNotes([...notes, newNote]);
      logAction(`Note Added: "${newNote}"`);
    }

    noteInputRef.current.value = "";
    noteInputRef.current.focus();
    setEditIndex(null);
  };

  const handleEditNote = (index) => {
    noteInputRef.current.value = notes[index];
    setEditIndex(index);
    logAction(`Editing Note: "${notes[index]}"`);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Note Taking App</h2>
      <input type="text" ref={noteInputRef} placeholder="Enter note..." />
      <button onClick={handleAddNote}>
        {editIndex !== null ? "Update Note" : "Add Note"}
      </button>
      <ul>
        {notes.map((note, idx) => (
          <li key={idx}>
            {note} <button onClick={() => handleEditNote(idx)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default withLogger(NotesApp);
/*





*/