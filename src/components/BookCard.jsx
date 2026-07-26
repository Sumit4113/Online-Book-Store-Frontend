import React, { useEffect, useState } from "react";
import "../style/BookCard.css";
import BookItem from "./BookItem";
import Loader from "./Loader";
import { useNavigate } from "react-router-dom";
import api from "../auth/Api";

export default function BookCard() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {

        const getData = async () => {

            try {

                const response = await api.get("/books/getAllBooks");

                setData(response.data);

            } catch (err) {

                console.error(err);

                setError("Unable to load books. Please try again.");

            } finally {

                setLoading(false);

            }

        };

        getData();

    }, []);

    // Show Loader
    if (loading) {
        return <Loader />;
    }

    // Show Error
    if (error) {
        return (
            <div
                style={{
                    textAlign: "center",
                    padding: "80px 20px",
                    color: "#d32f2f",
                    fontSize: "18px",
                    fontWeight: "600",
                }}
            >
                {error}
            </div>
        );
    }

    // Group books by genre
    const booksByGenre = data.reduce((acc, book) => {

        if (!acc[book.genre]) {
            acc[book.genre] = [];
        }

        acc[book.genre].push(book);

        return acc;

    }, {});

    // Sort each genre by latest date
    Object.keys(booksByGenre).forEach((genre) => {

        booksByGenre[genre].sort(
            (a, b) => new Date(b.newDate) - new Date(a.newDate)
        );

    });

    return (
        <section className="section">

            <div className="header">
                <h2 className="title">Featured Books</h2>

                <p className="subtitle">
                    Explore our carefully curated collection of the best books across all genres.
                </p>
            </div>

            {Object.keys(booksByGenre).map((genre) => (

                <div key={genre}>

                    <div className="genreHeader">

                        <h2 className="genreTitle">
                            {genre}
                        </h2>

                        <div className="showMoreContainer">

                            <button
                                className="show-more-btn"
                                onClick={() => navigate(`/genre/${genre}`)}
                            >
                                Show More →
                            </button>

                        </div>

                    </div>

                    <div className="bookContainer">

                        <div className="bookGrid">

                            {booksByGenre[genre]
                                .slice(0, 5)
                                .map((item) => (

                                    <BookItem
                                        key={item.id}
                                        item={item}
                                    />

                                ))}

                        </div>

                    </div>

                </div>

            ))}

        </section>
    );
}