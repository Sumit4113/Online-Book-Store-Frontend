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



        </div >

        {/* Middle Section - Social Media */}
        <div className="socialSection" >
          <h4 className="socialTitle">Follow Us</h4>
          <div className="socialLinks">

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
            &copy; {currentYear} OnlineBookStore React.js Based UI With Java Spring Boot Backend. 
          </p>
        </div>
      </div >
    </footer >
  )
}