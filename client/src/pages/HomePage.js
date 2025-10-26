import React from "react";
import Breaker from "../components/home/breaker/Breaker";
import Posts from "../components/home/post/Posts";
import Navbar from "../components/Navbar";
import Card from "../components/home/card/Card";
import Cookies from "js-cookie";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useState } from "react";
import Footer from "../components/footer/Footer";
import "./homepage.css";
function HomePage({ user, category }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const [mpost, setmpost] = useState(category);
  const [flag, setflag] = useState(false);
  const searchTerm = searchParams.get("search");
  const handleLoad = async () => {
    if (user === null || user === undefined) {
      await fetch(`${process.env.REACT_APP_BACKEND_URL}/login/success`, {
        method: "POST",
        credentials: "include",
        withCredentials: true,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      })
        .then((data) => {
          if (data.status === 201) return data.json();
          throw new Error("Authentication Failed!");
        })
        .then((data) => {
          if (data.user) {
            dispatch({ type: "LOGIN", payload: data.user });
            Cookies.set("user", JSON.stringify(data.user), { expires: 15 });
            navigate("/");
          }
        })
        .catch((err) => {
          // console.log(err);
        });
    }
  };
  React.useEffect(() => {
    handleLoad();
  }, []);
  return (
    <div className="HomePage homepage-content">
      <Navbar user={user} />
      <Card setmpost={setmpost} setflag={setflag} flag={flag} mpost={mpost} />
      {searchTerm && (
        <div
          style={{
            textAlign: "center",
            padding: "20px",
            backgroundColor: "#f5f5f5",
            margin: "20px 0",
            borderRadius: "8px",
          }}
        >
          <h3>Search Results for: #{searchTerm}</h3>
          <p>Showing posts tagged with "{searchTerm}"</p>
        </div>
      )}
      <Breaker text="Featured Post" />
      <Posts
        category={mpost === "Zauren Jma'a" ? "all" : mpost}
        searchTerm={searchTerm}
      />
      <Footer />
    </div>
  );
}

export default HomePage;
