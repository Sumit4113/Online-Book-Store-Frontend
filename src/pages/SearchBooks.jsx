import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../auth/Api";
import BookItem from "../components/BookItem";
import "../style/Search.css";

export default function SearchBooks() {

    const { keyword } = useParams();

   
    const [books, setBooks] = useState([]);

    useEffect(() => {

        api.get(
            `/books/search?keyword=${keyword}`
        )
            .then((res) => {
                setBooks(res.data);
            })
            .catch(console.error);

    }, [keyword]);

    return (

        <section className="search-page">

            <div className="search-header">

                <h1>
                    Search Results
                </h1>

                <p>
                    Showing results for
                    <span> "{keyword}" </span>
                </p>

            </div>

            {books.length === 0 ? (

                <div className="empty-result">
                    <h2>No books found 📚</h2>
                    <p>
                        Try searching with another keyword.
                    </p>
                </div>

            ) : (

                <div className="books-grid">

                    {books.map(book => (
                        <BookItem key={book.id} item={book} />
                    ))}

                </div>

            )}

        </section>
    );
}