import React, { useEffect, useState } from "react";
import "../style/Navbar.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import api from "../auth/Api";
import { isLoggedIn, logout } from "../auth/AuthApi";

function Navbar() {

	const navigate = useNavigate();

	const [keyword, setKeyword] = useState("");


	const handleSearch = () => {

		if (keyword.trim()) {

			navigate(
				`/search/${keyword}`
			);

		}
	};

	const username = localStorage.getItem("username");

	const handleLogout = () => {
		logout();
	};

	const [count, setCount] = useState(0);

	const location = useLocation();

	useEffect(() => {

		if (isLoggedIn()) {

			api.get("/watchlist", {
				headers: {
					Authorization:
						`Bearer ${localStorage.getItem("accessToken")}`
				}
			})
				.then(res => setCount(res.data.length))
				.catch(err => console.log(err));
		}

	}, [location]);

	return (

		<section id="navbar">
			<div className="navContainer">
				<Link to="/" className="bigLogo">
					<svg
						width="28"
						height="28"
						viewBox="0 0 28 28"
						fill="none"

					>
						<rect x="2" y="2" width="12" height="24" fill="#9fd3c7" stroke="#142d4c" strokeWidth="1.5" />
						<rect x="14" y="2" width="12" height="24" fill="#385170" stroke="#142d4c" strokeWidth="1.5" />
						<line x1="8" y1="8" x2="8" y2="20" stroke="#142d4c" strokeWidth="1" />
						<line x1="20" y1="8" x2="20" y2="20" stroke="#ffffff" strokeWidth="1" />
					</svg>


					<span className="logoText">OnlineBookReader</span>

				</Link>

				<div className="navLinks">
					<Link to="/">Home</Link>
					<Link to="/about">About</Link>
					<Link to="/genres">Genre</Link>


				</div>

				<div className="searchContainer">
					<div className="searchBox">
						<svg
							className="searchIcon"
							viewBox="0 0 18 18"
							fill="none"
						>
							<circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" />
							<path d="M12 12L16 16" stroke="currentColor" />
						</svg>

						
						<input className="searchInput" type="text" placeholder="Search bar" value={keyword}onChange={(e) =>
								setKeyword(e.target.value)
							}
						/>

						<button className="searchBtn" onClick={handleSearch}>
							Search
						</button>
					</div>
				</div>

				{/* heart Icons */}
				<div className="iconGroup">
					{/* Watchlist Icon */}
					<button className="iconBtn" title="Watchlist" onClick={() => navigate("/watchlist")}>
						<svg
							width="22"
							height="22"
							viewBox="0 0 24 24"
							fill="none"
						>
							<path
								d="M12 21s-6.716-4.684-9.193-8.193C.33 9.91 2.223 6 6.5 6c2.042 0 3.5 1.5 3.5 1.5S11.458 6 13.5 6C17.777 6 19.67 9.91 21.193 12.807 18.716 16.316 12 21 12 21z"
								stroke="#385170"
								strokeWidth="1.5"
								fill="none"
							/>
						</svg>

						<span className="cartBadge">{count}</span>
					</button>

					{/* Profile Icon */}
					<div className="profileWrapper">

						{/* ✅ Conditional UI */}
						{!isLoggedIn() ? (

							// 🔴 NOT LOGGED IN → SVG
							<button className="iconBtn" onClick={() => navigate("/login")}>
								<svg width="22" height="22" viewBox="0 0 22 22" fill="none">
									<circle cx="11" cy="7" r="5" stroke="#385170" strokeWidth="1.5" />
									<path
										d="M2 19.5C2 15.91 5.58 13 11 13C16.42 13 20 15.91 20 19.5"
										stroke="#385170"
										strokeWidth="1.5"
										strokeLinecap="round"
									/>
								</svg>
							</button>

						) : (

							// 🟢 LOGGED IN → USERNAME ICON
							<div className="profileIcon">
								{username?.charAt(0).toUpperCase()}
							</div>

						)}

						{/* ✅ Dropdown (only when logged in) */}
						{isLoggedIn() && (
							<div className="profileDropdown">
								<p onClick={() => navigate("/profile")}>Profile</p>
								<p onClick={handleLogout}>PaidBooks</p>
								<p onClick={handleLogout}>Logout</p>
							</div>
						)}

					</div>
				</div>
			</div>
		</section >
	);
}

export default Navbar;
