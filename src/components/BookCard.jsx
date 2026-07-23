import React, { useEffect, useState } from "react"
import "../style/BookCard.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../auth/Api";

export default function BookCard() {

    const [data, setData] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        const getData = async () => {
            const response = await api.get("/books/getAllBooks");
            console.log("RAW RESPONSE:", response.data);
            console.log("IS ARRAY:", Array.isArray(response.data));
            setData(response.data);
        };
        getData();
    }, []);


    const booksByGenre = data.reduce((acc, book) => {
        if (!acc[book.genre]) {
            acc[book.genre] = [];
        }
        acc[book.genre].push(book);
        return acc;
    }, {});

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
                    Explore our carefully curated collection of the best books across all genres
                </p>
            </div>
            {Object.keys(booksByGenre).map((genre) => (

                <div key={genre}>
                    <div className="genreHeader">
                        <h2 className="genreTitle">{genre}</h2>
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
                            {booksByGenre[genre].slice(0, 5).map((item) => (
                                <div className="bookCard" key={item.id}>
                                    <div className="bookImage">
                                        <img src={item.bookImage} alt={item.title} />
                                        <span className="genreTag">{item.genre}</span>

                                    </div>
                                    <div className="bookInfo">
                                        <h3 className="bookTitle">{item.title}</h3>
                                        <p className="bookAuthor">{item.author}</p>
                                        <div className="rating">
                                            <span className="stars">★★★★★</span>
                                            <span className="ratingValue">rating</span>
                                            <span className="reviewCount">(245 reviews)</span>
                                        </div>
                                        <div className="belowFooter">
                                            <span className="price">{item.price}</span>
                                            <Link to={`/bookDetail/${item.id}`}>

                                                <button className="cartBtn">
                                                    <svg
                                                        width="18"
                                                        height="18"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <path d="M2 4h7a3 3 0 0 1 3 3v13H5a3 3 0 0 0-3 3z" />
                                                        <path d="M22 4h-7a3 3 0 0 0-3 3v13h7a3 3 0 0 1 3 3z" />
                                                    </svg>

                                                    {item.mode}
                                                </button>
                                            </Link>
                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            ))}



        </section >
    )

}