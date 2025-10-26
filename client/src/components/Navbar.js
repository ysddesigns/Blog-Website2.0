import { TfiWrite } from "react-icons/tfi";
import { RiShieldUserLine } from "react-icons/ri";
import { ImMenu } from "react-icons/im";
import { GiSplitCross } from "react-icons/gi";
import { BsSearch, BsPencilSquare } from "react-icons/bs";

import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import Cookies from "js-cookie";

import { useState, useEffect } from "react";
import axios from "axios";
import { clearCookie } from "../helpers";
import { useMediaQuery } from "react-responsive";
import { searchresult } from "../helpers/index";
import { toast } from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";
import UserMenu from "./UserMenu";
import HamburgerMenu from "./HamburgerMenu";
import "./navbar.css";
import { FaChevronLeft } from "react-icons/fa";

function Navbar({ postpage }) {
  const view1 = useMediaQuery({ query: "(max-width: 564px)" });
  const view2 = useMediaQuery({ query: "(max-width: 420px)" });
  const view3 = useMediaQuery({ query: "(max-width: 825px)" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchsel, setsearchsel] = useState(true);
  const [sres, searchf] = useState([]);
  const [ssw, cssw] = useState(false);
  const [scontent, cscontent] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [isHamburgerOpen, setHamburgerOpen] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);

  const navigateToHome = () => {
    navigate("/");
  };
  const onsearchc = async () => {
    try {
      if (scontent === "") {
        return;
      }
      const data = await searchresult(scontent);
      if (data.msg == []) {
        return;
      }
      searchf(data.msg);
    } catch (error) {
      // console.log("error in search result");
    }
  };
  const { user } = useSelector((state) => ({ ...state }));
  const handleLoad = () => {
    console.log("handleLoad called, current user:", user);
    if (user === null || user === undefined) {
      console.log("User is null/undefined, checking session...");
      fetch(`${process.env.REACT_APP_BACKEND_URL}/login/success`, {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      })
        .then((response) => {
          console.log("Response status:", response.status);
          if (response.status === 201) return response.json();
          throw new Error("Authentication Failed!");
        })
        .then((resObject) => {
          console.log("Response object:", resObject);
          if (resObject.user) {
            console.log("User found, dispatching login:", resObject.user);
            dispatch({ type: "LOGIN", payload: resObject.user });
            Cookies.set("user", JSON.stringify(resObject.user), {
              expires: 15,
            });
          } else {
            console.log("No user in response");
          }
        })
        .catch((err) => {
          console.log("Error in handleLoad:", err);
        });
    } else {
      // console.log("User already exists:", user);
    }
  };

  useEffect(() => {
    handleLoad();
  }, []);

  const logoutFunction = async (e) => {
    e.preventDefault();
    setLoggingOut(true);
    try {
      await axios.get(`${process.env.REACT_APP_BACKEND_URL}/logout`, {
        withCredentials: true,
      });
      Cookies.remove("user");
      Cookies.remove("sessionId");
      clearCookie("sessionId");
      localStorage.clear();
      dispatch({ type: "LOGOUT" });
      toast.success("You have been logged out.");
      setTimeout(() => {
        setLoggingOut(false);
        navigate("/auth");
      }, 1000); // 1 second delay for smoothness
    } catch (error) {
      setLoggingOut(false);
      toast.error("Logout failed. Please try again.");
    }
  };
  const select_action = async () => {
    setsearchsel((prev) => !prev);
  };

  return (
    <header className="main-navbar">
      <div className="navbar-left">
        <div className="img">
          <img src="/OIG.svg" alt="HOME" />
        </div>
        <span style={{ textDecoration: "underline" }}>Zauren India</span>
      </div>
      <div className="navbar-right">
        <button
          className="navbar-search-icon"
          aria-label="Search"
          onClick={() => navigate("/search")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <BsSearch size={22} />
        </button>
        {user ? (
          <UserMenu />
        ) : (
          <div className="for-mid-screen">
            <div className="links" style={{ gap: "20px" }}>
              <Link
                className="add-button"
                to="/auth"
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <BsPencilSquare
                  className="BsPencilSquare"
                  style={{ marginBottom: "-2px" }}
                />
                <span>Add</span>
              </Link>
              <Link to="/auth" className="logout" style={{ marginTop: "-2px" }}>
                SignUp | LogIn
              </Link>
            </div>
          </div>
        )}

        {view2 && (
          <div className={!searchsel ? "sidebar" : "sidebar2"}>
            {/* <ul>
            <li>
              <RiShieldUserLine size={15} />
              {user ? (
                <Link to="/profile">Profile</Link>
              ) : (
                <Link to="/auth">LogIn | SignUp</Link>
              )}
            </li>
            <li>
              <TfiWrite size={15} /> <Link to="/write">Write</Link>
            </li>
            {user ? (
              <li className="hamburger_logout">
                <Link to="/" onClick={logoutFunction}>
                  LogOut
                </Link>
              </li>
            ) : (
              ""
            )}
          </ul> */}
          </div>
        )}
        {/* Hamburger icon for mobile */}
        {view3 && (
          <button
            className="hamburger-btn"
            aria-label={isHamburgerOpen ? "Close menu" : "Open menu"}
            onClick={() => setHamburgerOpen((prev) => !prev)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              marginLeft: "auto",
            }}
          >
            {isHamburgerOpen ? (
              <GiSplitCross size={28} />
            ) : (
              <ImMenu size={28} />
            )}
          </button>
        )}
        {/* HamburgerMenu Drawer */}
        <HamburgerMenu
          open={isHamburgerOpen}
          onClose={() => setHamburgerOpen(false)}
          user={user}
          logoutFunction={logoutFunction}
        />
      </div>
    </header>
  );
}

export default Navbar;
