import React, { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "../style/BookReader.css";
import api from "../auth/Api";

pdfjs.GlobalWorkerOptions.workerSrc =
  `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const BookReader = () => {
  console.log("Its checking page all working or not bookReader");
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.2);
  const pdfContainerRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(800);

  // Reading Time
  const [readingTime, setReadingTime] = useState(0);

  // Bookmarks
  const [bookmarks, setBookmarks] = useState([]);

  // Fullscreen
  const [isFullscreen, setIsFullscreen] = useState(false);

  const readerRef = useRef(null);

  // Guards against the save-effect clobbering localStorage before we've
  // had a chance to read the saved page back for this book.
  const hasRestoredProgress = useRef(false);


  const formatTime = seconds => {

    const h = Math.floor(seconds / 3600);

    const m = Math.floor(
      (seconds % 3600) / 60
    );

    const s = seconds % 60;

    if (h > 0) {

      return `${h}h ${m}m`;

    }

    return `${m}m ${s}s`;

  };

  // ---------- Load book ----------
  useEffect(() => {
    let cancelled = false;

    const loadBook = async () => {
      setLoading(true);
      hasRestoredProgress.current = false;

      try {
        const bookRes = await api.get(`/books/${id}`);
        const bookData = bookRes.data;

        if (bookData.mode?.toUpperCase() === "FREE") {
          if (!cancelled) setBook(bookData);
          return;
        }

        const purchaseRes = await api.get(`/payment/purchase/check/${id}`);

        if (purchaseRes.data) {
          if (!cancelled) setBook(bookData);
        } else {
          alert("Please purchase this book first.");
          navigate(`/payment/${id}`);
        }
      } catch (err) {
        console.log(err);
        navigate("/");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadBook();

    return () => {
      cancelled = true;
    };
  }, [id, navigate]);

  // ---------- Reset per-book state whenever the book changes ----------
  useEffect(() => {
    if (!book) return;

    setReadingTime(0);
    setNumPages(0);

    const savedPage = localStorage.getItem(`progress-${book.id}`);
    setPageNumber(savedPage ? Number(savedPage) : 1);

    const savedBookmarks = localStorage.getItem(`bookmarks-${book.id}`);
    setBookmarks(savedBookmarks ? JSON.parse(savedBookmarks) : []);

    // Mark restoration complete only after this render commits, so the
    // save-effect below won't immediately overwrite what we just read.
    hasRestoredProgress.current = true;
  }, [book]);

  // ---------- Persist page progress (only after restore has happened) ----------
  useEffect(() => {
    if (!book || !hasRestoredProgress.current) return;
    localStorage.setItem(`progress-${book.id}`, pageNumber);
  }, [pageNumber, book]);

  // ---------- Clamp restored/current page once we know numPages ----------
  useEffect(() => {
    if (!numPages) return;
    setPageNumber(prev => Math.min(Math.max(prev, 1), numPages));
  }, [numPages]);

  // ---------- Responsive PDF width ----------
  useEffect(() => {
    if (!pdfContainerRef.current) return;

    const observer = new ResizeObserver(entries => {
      const width = entries[0].contentRect.width;

      setPageWidth(
        Math.max(300, Math.min(width - 40, 900))
      );
    });

    observer.observe(pdfContainerRef.current);

    return () => observer.disconnect();
  }, []);

  const readingProgress = numPages ? (pageNumber / numPages) * 100 : 0;

  // ---------- Reading timer ----------
  useEffect(() => {
    if (!book) return;
    const timer = setInterval(() => {
      setReadingTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [book]);

  const [pdfFile, setPdfFile] = useState(null);

  useEffect(() => {

    const loadPdf = async () => {

      try {

        const response = await api.get(`/books/pdf/${id}`, {
          responseType: "blob"
        });

        const pdfBlob = new Blob([response.data], {
          type: "application/pdf"
        });

        const pdfUrl = URL.createObjectURL(pdfBlob);

        setPdfFile(pdfUrl);

      } catch (err) {

        console.error(err);

      }

    };

    loadPdf();

  }, [id]);

  // ---------- Fullscreen ----------
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await readerRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const handleFullscreen = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => document.removeEventListener("fullscreenchange", handleFullscreen);
  }, []);

  const onDocumentLoadSuccess = ({ numPages: total }) => {
    setNumPages(total);
  };

  const nextPage = useCallback(() => {
    setPageNumber(prev => Math.min(prev + 1, numPages || prev + 1));
  }, [numPages]);

  const prevPage = useCallback(() => {
    setPageNumber(prev => Math.max(prev - 1, 1));
  }, []);

  const zoomIn = () => setScale(prev => Math.min(prev + 0.2, 3));
  const zoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.6));

  // ---------- Bookmarks ----------
  const toggleBookmark = () => {
    if (!book) return;

    setBookmarks(prev => {
      const exists = prev.includes(pageNumber);
      const updated = exists
        ? prev.filter(p => p !== pageNumber)
        : [...prev, pageNumber].sort((a, b) => a - b);

      localStorage.setItem(`bookmarks-${book.id}`, JSON.stringify(updated));
      return updated;
    });
  };

  const isCurrentPageBookmarked = bookmarks.includes(pageNumber);

  // ---------- Keyboard navigation ----------
  useEffect(() => {
    const handleKeyDown = e => {
      if (e.key === "ArrowRight") nextPage();
      if (e.key === "ArrowLeft") prevPage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextPage, prevPage]);

  if (loading) return <h2 className="center">Loading Book...</h2>;
  if (!book) return <h2 className="center">Book not found</h2>;

  return (
    <div ref={readerRef} className={`reader-wrapper ${darkMode ? "dark" : ""}`}>
      {/* Sidebar */}
      <aside className="reader-sidebar">
        <img src={book.bookImage} alt={book.title} />
        <h2>{book.title}</h2>
        <p><b>Author:</b> {book.author}</p>
        <p><b>Genre:</b> {book.genre}</p>
        <p className="desc">{book.description}</p>

        {bookmarks.length > 0 && (
          <div className="bookmarks-list">
            <h3>Bookmarks</h3>
            <ul>
              {bookmarks.map(p => (
                <li key={p}>
                  <button onClick={() => setPageNumber(p)}>
                    Page {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* Main */}
      <main className="reader-main">
        {/* Header */}
        <div className="reader-header">
          <div className="controls">
            <button onClick={toggleFullscreen}>
              {isFullscreen ? "🡼 Exit" : "⛶ Full"}
            </button>

            <button onClick={() => navigate(-1)}>⬅ Back</button>

            <button onClick={prevPage} disabled={pageNumber === 1}>
              ⬅ Prev
            </button>

            <span className="pageCounter">
              {pageNumber} / {numPages || "?"}
            </span>

            <button onClick={nextPage} disabled={pageNumber === numPages}>
              Next ➡
            </button>

            <button onClick={zoomOut}>➖</button>
            <button onClick={zoomIn}>➕</button>

            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "☀" : "🌙"}
            </button>

            <button onClick={toggleBookmark}>
              {isCurrentPageBookmarked ? "★" : "☆"}
            </button>

            <a href={book.bookPdf} target="_blank" rel="noreferrer">🔗</a>
            <a
              href={book.bookPdf}
              download={`${book.title}.pdf`}
            >
              ⬇
            </a>

            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: `${readingProgress}%` }}
              />
            </div>

            {/*<div className="progress-info">
            <span>{pageNumber}/{numPages || "?"}</span>
            <span>{Math.round(readingProgress)}%</span>
          </div>*/}

            <div className="reading-time">
              ⏱ {formatTime(readingTime)}
            </div>
          </div>
        </div>

        {/* PDF */}
        <div className="pdf-container" ref={pdfContainerRef}>
          <div className="pdf-wrapper">
            <Document

              file={pdfFile}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<h2>Loading PDF...</h2>}
              error={<h2>Unable to load PDF.</h2>}
            >
              <Page
                pageNumber={pageNumber}
                width={pageWidth}
                scale={scale}
              />
            </Document>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookReader;