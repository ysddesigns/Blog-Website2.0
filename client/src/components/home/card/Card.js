import React from "react";
import "./card.css";
import { Parallax } from "react-parallax";
import { useMediaQuery } from "react-responsive";
import { useNavigate } from "react-router-dom";

function Card({ setmpost, setflag, flag, mpost }) {
  const view1 = useMediaQuery({ query: "(max-width: 564px)" });
  const navigate = useNavigate();
  const arr = [
    "Movie Reviews",
    "Trailers",
    "Actor Updates",
    "Fan Art / Memes",
    "Hausa Subtitled Films",
  ];

  return (
    <div className="intro_section">
      <Parallax
        className="parallax-img"
        bgClassName="bgimg"
        bgImage="/best1.svg"
        bgImageAlt="Blog Image"
        blur={12}
        strength={500}
      >
        {/* Independent category tabs */}
        <div className="category-tabs-container">
          <div className="category-tabs">
            <button
              className={`category-tab${
                mpost === "Zauren Labarai" ? " active" : ""
              }`}
              onClick={() => {
                setmpost("Zauren Labarai");
                setflag(true);
                navigate(`/topic/Zauren Labarai`);
              }}
            >
              Zauren Labarai
            </button>
            {/* <button
              className={`category-tab${mpost === "all" ? " active" : ""}`}
              onClick={() => {
                setmpost("all");
                setflag(false);
                navigate("/");
              }}
            >
              All
            </button> */}
            <button
              className={`category-tab${
                mpost === "Zauren Jama'a" ? " active" : ""
              }`}
              onClick={() => {
                setmpost("Zauren Jama'a");
                setflag(true);
                navigate(`/topic/Zauren Jama'a`);
              }}
            >
              Zauren Jama'a
            </button>
          </div>
        </div>

        <h3 className="card-text">
          {view1
            ? "A Hausa-language online community focused on Bollywood and other Indian entertainment. The group shares news, clips, actor spotlights, and film updates—translated or discussed in Hausa for African fans of Indian cinema.."
            : "A Hausa-language online community focused on Bollywood and other Indian entertainment. The group shares news, clips, actor spotlights, and film updates—translated or discussed in Hausa for African fans of Indian cinema."}
        </h3>
      </Parallax>
    </div>
  );
}

export default Card;
