import React, { useEffect, useState } from "react";
import "../style/Genres.css";
import BookItem from "../components/BookItem";
import api from "../auth/Api";
import { Link } from "react-router-dom";

export default function Genres() {
  console.log("Its checking page all working or not Genres");
  const [genresData, setGenresData] = useState([]);

  useEffect(() => {
    api
      .get("/books/getAllBooks")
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

  const scrollToGenre = (genre) => {
    const section = document.getElementById(
      genre.replace(/\s+/g, "-").toLowerCase()
    );

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="genresPage">
      <h1 className="genrePageTitle">Explore Books by Genre</h1>

      {/* Genre Buttons */}

      <div className="genreNav">
        {genresData.map((item) => (
          <button
            key={item.genre}
            className="genreButton"
            onClick={() => scrollToGenre(item.genre)}
          >
            {item.genre}
          </button>
        ))}
      </div>

      {/* Sections */}

      {genresData.map((item) => (
        <section
          key={item.genre}
          id={item.genre.replace(/\s+/g, "-").toLowerCase()}
          className="genreSection"
        >
          <h2 className="genreTitle">{item.genre}</h2>

          <div className="genreBooksGrid">
            {item.books.map((book) => (
              <BookItem
                key={book.id}
                item={book}
              />
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}