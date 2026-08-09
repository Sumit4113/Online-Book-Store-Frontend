import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import Hero from "../components/Hero";
import BookCard from "../components/BookCard";

import Genres from "../pages/Genres";
import BookDetail from "../pages/BookDetail";
import Payment from "../pages/Payment";
import Login from "../pages/Login";
import Register from "../pages/Register";
import About from "../pages/About";
import AddBook from "../pages/AddBook";
import BookReader from "../pages/BookReader";
import Watchlist from "../pages/Watchlist";
import Profile from "../pages/Profile";
import PrimiumSubs from "../pages/PrimiumSubs";
import NewArrivals from "../pages/NewArrivals";
import SearchBooks from "../pages/SearchBooks";
import GenreBooks from "../pages/GenreBooks";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";


const UserLayout = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<><Hero /><BookCard /></>} />

        <Route path="/genres" element={<Genres />} />
        <Route path="/addbook" element={<AddBook />} />
        <Route path="/read-book/:id" element={<BookReader />} />
        <Route path="/bookDetail/:id" element={<BookDetail />} />
        <Route path="/payment/:id" element={<Payment />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />}/>
        <Route path="/reset-password" element={<ResetPassword />}/>
        <Route path="/about" element={<About />} />
        <Route path="/primiumsubs" element={<PrimiumSubs />} />
        <Route path="/newArrivals" element={<NewArrivals />} />
        <Route path="/search/:keyword" element={<SearchBooks />} />
        <Route path="/genre/:genre" element={<GenreBooks />} />
      </Routes>

      <Footer />
    </>
  );
};

export default UserLayout;