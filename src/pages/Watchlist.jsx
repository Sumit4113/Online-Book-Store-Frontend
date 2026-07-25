import React, { useEffect, useState } from "react";
import api from "../auth/Api";
import "../style/BookCard.css"; // reuse same styles
import { Link } from "react-router-dom";

export default function Watchlist() {
console.log("Its checking page all working or not watchlist");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/watchlist")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);



  return (
    <section className="section">
      <div className="header">
        <h2 className="title">Your Watchlist ❤️</h2>
        <p className="subtitle">
          Books you saved for later reading
        </p>
      </div>

      {books.length === 0 ? (
        <p style={{ textAlign: "center" }}>No books added</p>
      ) : (
        <div className="bookContainer">
          <div className="bookGrid">

            {books.map((book) => (
              <div className="bookCard" key={book.id}>
                
                {/* Image */}
                <div className="bookImage">
                  <img src={book.bookImage} alt={book.title} />
                  <span className="genreTag">{book.genre}</span>
                </div>

                {/* Info */}
                <div className="bookInfo">
                  <h3 className="bookTitle">{book.title}</h3>
                  <p className="bookAuthor">{book.author}</p>

                  <div className="rating">
                    <span className="stars">★★★★★</span>
                    <span className="ratingValue">{book.rating || "4.5"}</span>
                  </div>

                  <div className="belowFooter">
                    <span className="price">{book.price}</span>

                    <Link to={`/bookDetail/${book.id}`}>
                      <button className="cartBtn">
                        {book.mode === "free" ? "Read" : "Buy"}
                      </button>
                    </Link>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>
      )}
    </section>
  );
}