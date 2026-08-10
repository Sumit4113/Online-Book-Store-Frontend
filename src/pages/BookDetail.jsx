import React, { useEffect, useState } from "react";
import "../style/BookDetail.css";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import BookItem from "../components/BookItem";
import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../auth/AuthApi";
import api from "../auth/Api";

export default function BookDetails() {
  console.log("Its checking page all working or not book detail");
  const { id } = useParams();
  const navigate = useNavigate();
  const [relatedBooks, setRelatedBooks] = useState([]);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingWatchlist, setLoadingWatchlist] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);


  useEffect(() => {

    const loadBook = async () => {

      if (!id || id === "undefined") {
        console.error("Invalid ID:", id);
        return;
      }

      try {

        // Load book details
        const response = await api.get(`/books/${id}`);
        const bookData = response.data;

        setBook(bookData);

        const allBooksRes = await api.get("/books/getAllBooks");

        const related = allBooksRes.data
          .filter(
            (b) =>
              b.genre === bookData.genre &&
              b.id !== bookData.id
          )
          .slice(0, 4);

        setRelatedBooks(related);

        // If logged in and book is PAID, check purchase
        if (
          isLoggedIn() &&
          bookData.mode?.toUpperCase() === "PAID"
        ) {

          const purchaseRes = await api.get(
            `/payment/purchase/check/${id}`
          );

          setIsPurchased(purchaseRes.data);
        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };

    loadBook();

  }, [id]);

  if (loading) {
  return <Loader message="Loading book details..." />;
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

          <p className="Dprice">${book.price}</p>

          <div className="Dactions">
            <button
              className="DprimaryBtn"
              onClick={() => {

                // FREE book
                if (book.mode?.toUpperCase() === "FREE") {
                  navigate(`/read-book/${book.id}`);
                  return;
                }

                // User not logged in
                if (!isLoggedIn()) {

                  localStorage.setItem(
                    "redirectAfterLogin",
                    `/payment/${book.id}`
                  );

                  navigate("/login");
                  return;
                }

                // Already purchased
                if (isPurchased) {

                  navigate(`/read-book/${book.id}`);

                } else {

                  navigate(`/payment/${book.id}`);

                }

              }}
            >
              {
                book.mode?.toUpperCase() === "FREE" || isPurchased
                  ? "📖 Read Now"
                  : "💳 Buy Now"
              }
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
      {relatedBooks.length > 0 && (
        <section className="relatedBooksSection">

          <h2 className="relatedTitle">
            📚 Related Books
          </h2>

          <div className="bookGrid">
            {relatedBooks.map((item) => (
              <BookItem
                key={item.id}
                item={item}
                small
              />
            ))}
          </div>

        </section>
      )}

    </section>
  );
}
