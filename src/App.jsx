import React from "react"
import Navbar from "./components/Navbar";
import "./style/App.css";
import Hero from "./components/Hero";
import BookCard from "./components/BookCard";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import Genres from "./pages/Genres";
import { Book } from "lucide-react";
import BookDetail from "./pages/BookDetail";
import ScrollTop from "./components/ScrollTop";
import Payment from "./pages/Payment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./auth/ProtectedRoute";
import About from "./pages/About";
import AddBook from "./pages/AddBook";
import BookReader from "./pages/BookReader";
import Watchlist from "./pages/Watchlist";

function App() {


    return (
        <>
            <ScrollTop />
            <Navbar />

            <Routes>

                <Route path="/" element={<><Hero /><BookCard /> </>} />

                <Route path="/genres" element={<Genres />} />
                <Route path="/addbook" element={<AddBook />}></Route>
                <Route path="/read-book/:id" element={<BookReader />}></Route>
                <Route path="/bookDetail/:id" element={<BookDetail />} />
                <Route path="/payment/:id" element={<Payment />} />
                <Route
                    path="/watchlist"
                    element={
                       
                            <Watchlist />
                        
                    }
                />
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/about" element={<About />} />
            </Routes>

            <Footer />
        </>
    )




}

export default App
