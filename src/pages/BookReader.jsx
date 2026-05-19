import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../style/BookReader.css";

const BookReader = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/books/${id}`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 className="center">Loading Book...</h2>;
  if (!book) return <h2 className="center">Book not found ❌</h2>;

  return (
    <div className={`reader-wrapper ${darkMode ? "dark" : ""}`}>

      {/* 🔹 Sidebar */}
      <div className="reader-sidebar">
        <img src={book.bookImage} alt="cover" />
        <h3>{book.title}</h3>
        <p><b>Author:</b> {book.author}</p>
        <p><b>Genre:</b> {book.genre}</p>
        <p className="desc">{book.description}</p>
      </div>

      {/* 🔹 Main Reader */}
      <div className="reader-main">

        {/* 🔹 Header */}
        <div className="reader-header">
          <button onClick={() => navigate(-1)}>⬅ Back</button>

          <div className="controls">
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "☀ Light" : "🌙 Dark"}
            </button>

            <a href={book.pdf} target="_blank" rel="noreferrer">
              🔗 Open
            </a>

            <a href={book.pdf} download>
              ⬇ Download
            </a>
          </div>
        </div>

        {/* 🔹 PDF Viewer */}
        <iframe
          src={`https://docs.google.com/gview?url=${book.pdf}&embedded=true`}
          className="pdf-frame"
          title="reader"
        ></iframe>
      </div>
    </div>
  );
};

export default BookReader;