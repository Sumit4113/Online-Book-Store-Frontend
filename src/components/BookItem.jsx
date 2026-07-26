import { Link } from "react-router-dom";

export default function BookItem({ item, small = false }) {
    return (
        <Link
            to={`/bookDetail/${item.id}`}
            className="bookLink"
        >
            <div className={`bookCard ${small ? "smallCard" : ""}`}>
                <div className="bookImage">
                    <img src={item.bookImage} alt={item.title} />
                    <span className="genreTag">{item.genre}</span>
                </div>

                <div className="bookInfo">
                    <h3 className="bookTitle">{item.title}</h3>

                    <p className="bookAuthor">
                        {item.author}
                    </p>

                    <div className="rating">
                        <span className="stars">★★★★★</span>
                        <span className="ratingValue">Rating</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}