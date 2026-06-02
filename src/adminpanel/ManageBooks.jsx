import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/ManageBooks.css";

import api from "../auth/Api";

export default function ManageBooks() {

  const [books, setBooks] = useState([]);

  // Fetch Books
  const fetchBooks = async () => {

    try {

      const res = await api.get(
        "/adminBook/books"
      );

      console.log(res.data);

      setBooks(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // Load Books
  useEffect(() => {
 const books = async () => {
      await fetchBooks();
    };

    books();
    

  }, []);

  // Delete Book
  const deleteBook = async (id) => {

    try {

      await api.delete(
        `/adminBook/delete/${id}`
      );

      console.alert("Book Delete Successfully ")
      // Refresh Books
      fetchBooks();

    } catch (error) {

      console.log(error);

    }
  };

  
const navigate = useNavigate();

const addBooks = () => {

   navigate("/admin/addbooks");

};

  return (
    <div className="manage-books-container">

      <div className="manage-header">

        <h2>Manage Books</h2>

        <button className="add-book-btn"  onClick={addBooks}>
          + Add New Book
        </button>

      </div>

      <div className="table-container">

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Book Title</th>
              <th>Author</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {books.map((book,index) => (

              <tr key={book.id}>

                <td>{index + 1}</td>

                <td>{book.title}</td>

                <td>{book.author}</td>

                <td>${book.price}</td>

                <td className="action-buttons">

                  <button className="edit-btn">
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteBook(book.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

