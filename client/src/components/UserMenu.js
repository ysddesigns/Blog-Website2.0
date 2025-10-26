import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaUserCircle, FaCog, FaSignOutAlt, FaUser } from "react-icons/fa";
import Cookies from "js-cookie";
import { clearCookie } from "../helpers";

const UserMenu = () => {
  const { user } = useSelector((state) => ({ ...state }));
  const [open, setOpen] = useState(false);
  const menuRef = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${process.env.REACT_APP_BACKEND_URL}/logout`, {
        credentials: "include",
      });
      Cookies.remove("user");
      Cookies.remove("sessionId");
      clearCookie("sessionId");
      localStorage.clear();
      dispatch({ type: "LOGOUT" });
      navigate("/auth");
    } catch (error) {
      // Optionally show error toast
    }
  };

  return (
    <div
      ref={menuRef}
      style={{ position: "relative", display: "inline-block" }}
    >
      <button
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          display: "flex",
          alignItems: "center",
        }}
      >
        {user?.picture ? (
          <img
            src={user.picture}
            alt="User avatar"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        ) : (
          <FaUserCircle size={36} color="#888" />
        )}
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "110%",
            background: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            borderRadius: 8,
            minWidth: 160,
            zIndex: 1000,
            padding: "8px 0",
          }}
          role="menu"
        >
          <Link
            to="/profile"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              color: "#222",
              textDecoration: "none",
            }}
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            <FaUser /> Profile
          </Link>
          <Link
            to="/settings"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              color: "#222",
              textDecoration: "none",
            }}
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            <FaCog /> Settings
          </Link>
          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              color: "#d32f2f",
              background: "none",
              border: "none",
              width: "100%",
              textAlign: "left",
              cursor: "pointer",
            }}
            role="menuitem"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
