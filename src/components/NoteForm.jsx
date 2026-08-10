import React, { useState } from "react";
import axios from "axios";

function NoteForm({ onNoteAdded }) {
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  const addNote = async () => {
    if (content.trim() === "") {
      alert("Enter a note");
      return;
    }

    setSaving(true);

    try {
      const response = await axios.post(
        "http://localhost:5001/notes",
        {
          content: content
        }
      );

      console.log("Server response:", response.data);

      alert("Note added successfully!");

      setContent("");

      if (onNoteAdded) {
        onNoteAdded();
      }
    } catch (error) {
      console.error("Save error:", error);

      if (error.response) {
        console.error("Backend error:", error.response.data);
      } else {
        console.error("Network error:", error.message);
      }

      alert("Could not save the note.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start writing your note..."
        maxLength={1000}
      />

      <button
        onClick={addNote}
        disabled={saving}
      >
        {saving ? "⏳ Saving..." : "✈ Submit Note"}
      </button>
    </div>
  );
}

export default NoteForm;
