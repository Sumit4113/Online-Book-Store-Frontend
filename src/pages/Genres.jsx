import React, { useEffect, useState } from "react";
import "../style/Genres.css";
import api from "../auth/Api";

export default function Genres() {
  const [genresData, setGenresData] = useState([]);

useEffect(() => {
  api.get(`/books/getAllBooks`)
    .then((res) => {

      const grouped = res.data.reduce((acc, book) => {
        const genre = book.genre || "Other";

        if (!acc[genre]) {
          acc[genre] = [];
        }

        acc[genre].push(book);
        return acc;
      }, {});

      const formatted = Object.keys(grouped).map((genre) => ({
        genre,
        books: grouped[genre],
      }));

      setGenresData(formatted);
    })
    .catch((err) => console.error(err));
}, []);

  return (
    <section className="genresPage">
      <h1 className="genrePageTitle">All Genres</h1>

      {/* 🔹 Genre List (same as before) */}
      <ul className="allList">
        {genresData.map((item, index) => (
          <li className="allGenre" key={index}>
            {item.genre}
          </li>
        ))}
      </ul>

      {/* 🔹 Genre Sections (same structure) */}
      {genresData.map((item, index) => (
        <div className="genreSection" key={index}>
          <h2 className="genreTitle">{item.genre}</h2>

          <div className="genreBooksRow">
            {item.books.map((book, i) => (
              <div className="genreBookCard" key={i}>
                <img
                  src={book.bookImage}
                  alt={book.title}
                  className="genreBookImage"
                />
                <p className="genreBookName">{book.title}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}