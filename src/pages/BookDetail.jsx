import React, { useEffect, useState } from "react";
import "../style/BookDetail.css";
import { useParams } from "react-router-dom";

import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../auth/AuthApi";
import api from "../auth/Api";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
   const [loadingWatchlist, setLoadingWatchlist] = useState(false);

  useEffect(() => {
    if (!id || id === "undefined") {
      console.error("Invalid ID:", id);

      return;
    }

    api.get(`/books/${id}`) // 
      .then(response => {
        setBook(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  if (!book) {
    return <h2 style={{ textAlign: "center" }}>Book not found</h2>;
  }





const handleAddToWatchlist = async (bookId) => {
  if (loadingWatchlist) return; // 🚫 prevent multiple clicks

  if (!isLoggedIn()) {
    localStorage.setItem("redirectAfterLogin", `/bookDetail/${bookId}`);
    localStorage.setItem("pendingAction", "watchlist");
    localStorage.setItem("pendingBookId", bookId);

    navigate("/login");
    return;
  }

  try {
    setLoadingWatchlist(true);

    await api.post(`/watchlist/${bookId}`);

    alert("Added to watchlist ❤️");
  } catch (err) {
    console.error(err);
  } finally {
    setLoadingWatchlist(false);
  }
};

  return (
    <section className="bookDetailsPage">
      <div className="DbookMain">
        <img
          src={book.bookImage || "https://via.placeholder.com/150"}
          alt={book.title}
          className="DbookCover"
        />

        <div className="DBookInfo">
          <h1 className="DbookTitle">{book.title}</h1>
          <p className="DbookAuthor">by {book.author}</p>

          <div className="Drating">
            ⭐⭐⭐⭐☆ <span>({book.rating} / 5)</span>
          </div>

          <p className="Dprice">{book.price}</p>

          <div className="Dactions">
            <button
              className="DprimaryBtn"
              onClick={() => {
                if (book.mode?.toUpperCase() === "FREE") {
                  navigate(`/read-book/${book.id}`);
                } else {
                  // 🔐 check login
                  if (!isLoggedIn()) {
                    localStorage.setItem("redirectAfterLogin", `/payment/${book.id}`);
                    navigate("/login");
                    return;
                  }

                  navigate(`/payment/${book.id}`);
                }
              }}
            >
              {book.mode?.toUpperCase() === "FREE"? "📖 Read Now" : "💳 Buy Now"}
            </button>
            <button className="DprimaryBtn" onClick={() => handleAddToWatchlist(book.id)}>
              Add to Watchlist
            </button>
          </div>
          <div className="Dsection">
            <h2>About this book</h2>
            <p>{book.description}</p>
          </div>
        </div>
      </div>


    </section>
  );
}
