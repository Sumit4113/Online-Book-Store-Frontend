import React from "react";
import "../style/Footer.css";

export default function Fotter() {

  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footerContainer">
        {/* Top Section */}
        <div className="grid">
          {/* About */}
          <div className="column">
            <h3 className="columnTitle">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="12" height="24" fill="#9fd3c7" stroke="#ffffff" strokeWidth="1" />
                <rect x="14" y="2" width="12" height="24" fill="#385170" stroke="#ffffff" strokeWidth="1" />
              </svg>
              BookStore
            </h3>
            <p className="columnText">
              Your one-stop destination for discovering and purchasing books across all genres and categories.
            </p>
          </div>

          {/* Quick Links */}
          <div className="column">
            <h4 className="columnSubtitle">Quick Links</h4>
            <ul className="list">
              <li><a href="#about" className="link">About Us</a></li>
              <li><a href="#contact" className="link">Contact</a></li>
              <li><a href="#privacy" className="link">Privacy Policy</a></li>
              <li><a href="#terms" className="link">Terms of Service</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="column">
            <h4 className="columnSubtitle">Categories</h4>
            <ul className="list">
              <li><a href="#fiction" className="link">Fiction</a></li>
              <li><a href="#science" className="link">Science</a></li>
              <li><a href="#history" className="link">History</a></li>
              <li><a href="#mystery" className="link">Mystery</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="column">
            <h4 className="columnSubtitle">Contact Us</h4>
            <div className="contactInfo">
              <div className="contactItem">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contactItem">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>support@bookstore.com</span>
              </div>
              <div className="contactItem">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>123 Book Lane, Reading City, RC 12345</span>
              </div>
            </div>
          </div>
        </div >

        {/* Middle Section - Social Media */}
        <div  className="socialSection" >
          <h4 className="socialTitle">Follow Us</h4>
          <div className="socialLinks">
            <a href="#facebook" className="socialLink" title="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a6 6 0 0 0-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a2 2 0 0 1 2-2h1z" />
              </svg>
            </a>
            <a href="#twitter" className="socialLink" title="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2s9 5 20 5a9.5 9.5 0 0 0-9-5.5c4.75 2.25 7-7 7-7z" />
              </svg>
            </a>
            <a href="#instagram" className="socialLink" title="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="#142d4c" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="#142d4c" />
              </svg>
            </a>
            <a href="#linkedin" className="socialLink" title="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottomSection" >
          <p>
            &copy; {currentYear} OnlineBookStore. New React.js Based UI
          </p>
        </div>
      </div >
    </footer >
  )
}