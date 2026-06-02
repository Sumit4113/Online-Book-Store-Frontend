import React, { useState } from "react";
import "../style/AddBook.css";
import api from "../auth/Api";

const AddBook = () => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    publisher: "",
    genre: "",
    description: "",
    price: "",
    newDate: "",
    mode: ""
  });

  const [image, setImage] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // ✅ Validation
    if (!image || !pdf) {
      alert("Please upload both image and PDF");
      return;
    }

    const formData = new FormData();

    formData.append("image", image);
    formData.append("pdf", pdf);

    Object.keys(book).forEach((key) => {
      formData.append(key, book[key]);
    });

    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    try {
      const response = await api.post("/adminBook/addnew", formData, {

      });

      console.log(response.data);

     

      alert("Book added successfully!");

      // ✅ Reset form after submit
      setBook({
        title: "",
        author: "",
        publisher: "",
        genre: "",
        description: "",
        price: "",
        newDate: "",
        mode: ""
      });
      setImage(null);
      setPdf(null);

    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add book");
    } finally {
      setLoading(false); // 👈 stop loading
    }
  };

  return (
    <div className="add-book-container">
      <h2>Add New Book</h2>

      <form onSubmit={handleSubmit} className="book-forms">
        <fieldset disabled={loading}>
          <input type="text" name="title" placeholder="Title" value={book.title} onChange={handleChange} required />
          <input type="text" name="author" placeholder="Author" value={book.author} onChange={handleChange} required />
          <input type="text" name="publisher" placeholder="Publisher" value={book.publisher} onChange={handleChange} />

          {/* 📷 IMAGE UPLOAD */}
          <div className="file-group image-box">
            <label>📷 Upload Book Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
            {image && (
              <>
                <p className="file-name">{image.name}</p>
                <img
                  src={URL.createObjectURL(image)}
                  alt="preview"
                  className="preview-img"
                />
              </>
            )}
          </div>

          {/* 📄 PDF UPLOAD */}
          <div className="file-group pdf-box">
            <label>📄 Upload Book PDF</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setPdf(e.target.files[0])}
            />
            {pdf && <p className="file-name">{pdf.name}</p>}
          </div>

          <input type="date" name="newDate" value={book.newDate} onChange={handleChange} />
          <input type="text" name="genre" placeholder="Genre" value={book.genre} onChange={handleChange} />

          <textarea
            name="description"
            placeholder="Description"
            value={book.description}
            onChange={handleChange}
          ></textarea>

          <select
            name="mode"
            value={book.mode}
            onChange={handleChange}
          >
            <option value="">Select Mode</option>
            <option value="FREE">FREE</option>
            <option value="PAID">PAID</option>
          </select>


          <input type="text" name="price" placeholder="Price" value={book.price} onChange={handleChange} />

          <button type="submit" disabled={loading}>
            {loading ? "Uploading..." : "Add Book"}
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default AddBook;