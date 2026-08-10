import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5001";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const noteInputRef = useRef(null);
  const notesSectionRef = useRef(null);

  // Load notes from MySQL when application starts
  useEffect(() => {
    fetchNotes();
  }, []);

  // GET NOTES FROM MYSQL
  async function fetchNotes() {
    try {
      setLoading(true);

      const response = await axios.get(`${API_URL}/notes`);

      setNotes(response.data);
    } catch (error) {
      console.error("Error loading notes:", error);
      alert("Could not connect to the Notes database.");
    } finally {
      setLoading(false);
    }
  }

  // ADD OR UPDATE NOTE
  async function addNote() {
    if (note.trim() === "") {
      alert("Enter a note");
      return;
    }

    try {
      setLoading(true);

      // UPDATE
      if (editId !== null) {
        await axios.put(`${API_URL}/notes/${editId}`, {
          content: note.trim(),
        });

        alert("Note updated successfully!");

        setEditId(null);
      }

      // ADD
      else {
        await axios.post(`${API_URL}/notes`, {
          content: note.trim(),
        });

        alert("Note added successfully!");
      }

      setNote("");

      // Reload notes from MySQL
      await fetchNotes();

      setShow(true);
    } catch (error) {
      console.error("Error saving note:", error);
      alert("Could not save the note.");
    } finally {
      setLoading(false);
    }
  }

  // DELETE NOTE
  async function deleteNote(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setLoading(true);

      await axios.delete(`${API_URL}/notes/${id}`);

      alert("Note deleted successfully!");

      await fetchNotes();
    } catch (error) {
      console.error("Error deleting note:", error);
      alert("Could not delete the note.");
    } finally {
      setLoading(false);
    }
  }

  // UPDATE BUTTON
  function updateNote(noteItem) {
    setNote(noteItem.content);
    setEditId(noteItem.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setTimeout(() => {
      noteInputRef.current?.focus();
    }, 300);
  }

  // HOME
  function goHome() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // MY NOTES
  function goToNotes() {
    setShow(true);

    setTimeout(() => {
      notesSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  // NEW NOTE
  function createNewNote() {
    setEditId(null);
    setNote("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setTimeout(() => {
      noteInputRef.current?.focus();
    }, 300);
  }

  // DARK MODE
  function toggleDarkMode() {
    setDarkMode((previousMode) => !previousMode);
  }

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>

      {/* Decorative Background */}
      <div className="blob blob-one"></div>
      <div className="blob blob-two"></div>

      {/* SIDEBAR */}
      <aside className="sidebar">

        {/* HOME */}
        <div
          className="side-icon active"
          title="Home"
          onClick={goHome}
        >
          ⌂
        </div>

        {/* MY NOTES */}
        <div
          className="side-icon"
          title="My Notes"
          onClick={goToNotes}
        >
          ▣
        </div>

        {/* NEW NOTE */}
        <div
          className="side-icon"
          title="New Note"
          onClick={createNewNote}
        >
          ✎
        </div>

        <div className="side-line"></div>

        {/* DARK MODE */}
        <div
          className="side-icon"
          title={darkMode ? "Light Mode" : "Dark Mode"}
          onClick={toggleDarkMode}
        >
          {darkMode ? "☀" : "☾"}
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* HEADER */}
        <header className="header">

          <div className="app-logo">
            📝
          </div>

          <h1>Notes App</h1>

          <p>
            Write it down. Remember it always.
          </p>

          <div className="heart-line">
            <span></span>
            💗
            <span></span>
          </div>

        </header>

        {/* NOTE EDITOR */}
        <section className="note-container">

          <div className="note-heading">

            <div>

              <h2>
                ✎ &nbsp;
                {editId !== null
                  ? "Update Your Note"
                  : "Your Note"}
              </h2>

              <p>
                {editId !== null
                  ? "Make changes to your note..."
                  : "Write your thoughts here..."}
              </p>

            </div>

            <span className="counter">
              {note.length} / 1000
            </span>

          </div>

          <textarea
            ref={noteInputRef}
            maxLength="1000"
            placeholder="Start writing your note..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          {/* BUTTONS */}
          <div className="button-container">

            <button
              className="submit-btn"
              onClick={addNote}
              disabled={loading}
            >
              {loading
                ? "⏳ Saving..."
                : editId !== null
                ? "✎ Update Note"
                : "✈ Submit Note"}
            </button>

            <button
              className="show-btn"
              onClick={() => {
                if (!show) {
                  fetchNotes();
                }

                setShow((previous) => !previous);
              }}
            >
              👁 &nbsp;
              {show ? "Hide Notes" : "Show Notes"}
            </button>

          </div>

        </section>

        {/* NOTES SECTION */}
        {show && (
          <section
            className="notes-section"
            ref={notesSectionRef}
          >

            {/* NOTES HEADER */}
            <div className="notes-title">

              <h2>
                📚 Your Notes
              </h2>

              <span>
                {notes.length}{" "}
                {notes.length === 1 ? "note" : "notes"}
              </span>

            </div>

            {/* LOADING */}
            {loading && notes.length === 0 ? (

              <div className="empty-notes">

                <div className="empty-icon">
                  ⏳
                </div>

                <h3>
                  Loading Notes...
                </h3>

                <p>
                  Connecting to your database.
                </p>

              </div>

            ) : notes.length === 0 ? (

              /* NO NOTES */
              <div className="empty-notes">

                <div className="empty-icon">
                  📝
                </div>

                <h3>
                  No Notes Available
                </h3>

                <p>
                  Write your first note above!
                </p>

              </div>

            ) : (

              /* NOTE CARDS */
              <div className="notes-grid">

                {notes.map((item, index) => (

                  <div
                    className="card"
                    key={item.id}
                  >

                    <div className="card-top">

                      <span>
                        Note #{index + 1}
                      </span>

                      <span>
                        ✨
                      </span>

                    </div>

                    <p>
                      {item.content}
                    </p>

                    <div className="card-buttons">

                      <button
                        className="update-btn"
                        onClick={() => updateNote(item)}
                      >
                        ✎ Update
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteNote(item.id)}
                      >
                        🗑 Delete
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>
        )}

        {/* FOOTER */}
        <footer>
          ✨ Every note you write, is a thought you won't forget. ✨
        </footer>

      </main>

    </div>
  );
}

export default App;