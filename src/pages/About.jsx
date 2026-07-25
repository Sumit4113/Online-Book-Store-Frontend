import React from "react";
import "../style/About.css";

export default function About() {
  console.log("Its checking page all working or not about");
  return (
    <section className="aboutPage">
      {/* Hero */}
      <div className="aboutHero">
        <h1>About Our Book Store</h1>
        <p>
          A modern digital library built for book lovers — discover, read,
          and explore stories across all genres.
        </p>
      </div>

      {/* Main Content */}
      <div className="aboutContent">
        <div className="aboutBlock">
          <h2>📚 What We Offer</h2>
          <p>
            Our platform provides a wide collection of books including
            Fantasy, Manga, Manhwa, Thriller, Romance, and more.
            We focus on quality, usability, and a smooth reading experience.
          </p>
        </div>

        <div className="aboutBlock">
          <h2>🚀 Why This App?</h2>
          <p>
            This application is designed to demonstrate real-world
            React concepts such as routing, API integration, dynamic pages,
            and clean UI structure — similar to enterprise-level applications.
          </p>
        </div>

        <div className="aboutBlock">
          <h2>🛠 Tech Stack</h2>
          <ul>
            <li>React (Frontend)</li>
            <li>React Router</li>
            <li>Axios / Fetch API</li>
            <li>Modern CSS (Flexbox & Grid)</li>
          </ul>
        </div>

        <div className="aboutBlock">
          <h2>💡 My Vision</h2>
          <p>
            To build a scalable and user-friendly book platform where users
            can explore content easily, while admins manage books, users,
            and payments efficiently.
          </p>
        </div>
      </div>
    </section>
  );
}
