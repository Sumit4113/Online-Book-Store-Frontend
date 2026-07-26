import React, { useEffect, useState } from "react";
import "../style/newArrivals.css";
import BookItem from "../components/BookItem";
import api from "../auth/Api";


export default function NewArrivals() {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    

    useEffect(() => {

        api.get("/books/getAllBooks")
            .then((res) => {

                const latestBooks =
                    [...res.data].reverse().slice(0, 12);

                setBooks(latestBooks);

                setLoading(false);
            })
            .catch((err) => {

                console.log(err);

                setLoading(false);
            });

    }, []);

    if (loading) {
        return <h2 className="loading">Loading...</h2>;
    }

    return (

        <section className="newArrival">

            <div className="arrivalHeader">

                <h1>📚 New Arrivals</h1>

                <p>
                    Discover the latest books added to our collection
                </p>

            </div>

            <div className="arrivalGrid">

                {books.map(book => (
                    <BookItem key={book.id} item={book} />
                ))}

            </div>

        </section>
    );
}