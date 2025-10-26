import React from "react";
import { FaChevronLeft } from "react-icons/fa";
import { BsSearch } from "react-icons/bs";
import "./searchpage.css";

const recent = [
  {
    id: 1,
    avatar: "/OIG.svg",
    title: "ZAUREN INDIA",
    subtitle: "Your group",
  },
  {
    id: 2,
    avatar: "https://placehold.co/44x44",
    title: "BUK Chat Zone",
    subtitle: "9+ new",
  },
  {
    id: 3,
    avatar: "https://placehold.co/44x44",
    title: "YouCinema",
    subtitle: "9+ new",
  },
];

function SearchPage({ onBack }) {
  return (
    <div className="search-page">
      <div className="search-bar-container">
        <button className="search-back-btn" onClick={onBack}>
          <FaChevronLeft />
        </button>
        <span className="search-icon">
          <BsSearch />
        </span>
        <input className="search-input" placeholder="Search..." autoFocus />
      </div>
      <div className="search-section-label">Recent</div>
      <ul className="search-results-list">
        {recent.map((item) => (
          <li className="search-result-item" key={item.id}>
            <img
              src={item.avatar}
              className="search-result-avatar"
              alt="avatar"
            />
            <div>
              <div className="search-result-title">{item.title}</div>
              <div className="search-result-subtitle">{item.subtitle}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchPage;
