import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookItem from "../components/BookItem";
import api from "../auth/Api";
import "../style/GenreBooks.css";

export default function GenreBooks() {
  console.log("Its checking page all working or not genrebook");
  const { genre } = useParams();

  const [books, setBooks] = useState([]);

  useEffect(() => {

    api.get(`/books/genre/${genre}`)
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));

  }, [genre]);

  return (
    <div className="genre-page">

      <h1>{genre.toUpperCase()} Books</h1>

      <div className="genre-grid">

        {books.map(book => (
          <BookItem key={book.id} item={book} />
        ))}

      </div>

    </div>
  );
}