import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../style/BookReader.css";
import api from "../auth/Api";

const BookReader = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {

    const loadBook = async () => {


      try {

        // First get book details
        const bookRes = await api.get(`/books/${id}`);

        console.log("BOOK RESPONSE =", bookRes.data);

        const bookData = bookRes.data;

        console.log(book);

        // If book is FREE, allow reading
        if (bookData.mode?.toUpperCase() === "FREE") {

          setBook(bookData);
          setLoading(false);
          return;
        }

        // If PAID, check purchase
        const purchaseRes = await api.get(
          `/payment/purchase/check/${id}`
        );

        if (purchaseRes.data === true) {

          setBook(bookData);

        } else {

          alert("Please purchase this book first");
          navigate(`/payment/${id}`);
          return;

        }

      } catch (error) {

        console.log(error);
        navigate("/");

      } finally {

        setLoading(false);

      }


    };

    loadBook();

  }, [id, navigate]);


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

            <a href={book.bookPdf} target="_blank" rel="noreferrer">
              🔗 Open
            </a>

            <a href={book.bookPdf} download>
              ⬇ Download
            </a>
          </div>
        </div>

        {/* 🔹 PDF Viewer */}
        <iframe
          src={`https://docs.google.com/gview?url=${book.bookPdf}&embedded=true`}
          className="pdf-frame"
          title="reader"
        ></iframe>
      </div>
    </div>
  );
};

export default BookReader;