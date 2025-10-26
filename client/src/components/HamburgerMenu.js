import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { GiSplitCross } from "react-icons/gi";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/profile", label: "Profile", auth: true },
  { to: "/settings", label: "Settings", auth: true },
  { to: "/write", label: "Write", auth: true },
  { to: "/auth", label: "Sign Up | Log In", auth: false },
];

function HamburgerMenu({ open, onClose, user, logoutFunction }) {
  const drawerRef = useRef(null);

  // Focus trap and ESC to close
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      // Trap focus inside drawer
      if (e.key === "Tab" && drawerRef.current) {
        const focusableEls = drawerRef.current.querySelectorAll(
          'a, button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusableEls[0];
        const last = focusableEls[focusableEls.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    // Focus first link
    setTimeout(() => {
      if (drawerRef.current) {
        const first = drawerRef.current.querySelector(
          'a, button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (first) first.focus();
      }
    }, 100);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Click outside to close
  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="hamburger-backdrop"
        style={{
          display: open ? "block" : "none",
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.35)",
          zIndex: 1000,
          transition: "opacity 0.3s",
          opacity: open ? 1 : 0,
        }}
        aria-hidden={!open}
      />
      {/* Drawer */}
      <aside
        ref={drawerRef}
        className="hamburger-drawer"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: open
            ? window.innerWidth < 600
              ? "80vw"
              : window.innerWidth < 1200
              ? "50vw"
              : "30vw"
            : "0vw",
          maxWidth: window.innerWidth < 1200 ? 400 : 500,
          background: "#fff",
          boxShadow: "-2px 0 16px rgba(0,0,0,0.12)",
          zIndex: 1100,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition:
            "transform 0.3s cubic-bezier(.4,0,.2,1), width 0.3s cubic-bezier(.4,0,.2,1)",
          display: open ? "flex" : "none",
          flexDirection: "column",
        }}
        aria-modal="true"
        role="dialog"
        tabIndex={-1}
      >
        {/* Removed close button, handled by Navbar */}
        <nav
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 24,
            padding: "32px 24px",
          }}
        >
          {navLinks.map((link) => {
            if (link.auth === true && !user) return null;
            if (link.auth === false && user) return null;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                style={{
                  fontSize: 20,
                  color: "#222",
                  textDecoration: "none",
                  fontWeight: 500,
                  padding: "8px 0",
                  borderBottom: "1px solid #f0f0f0",
                }}
                tabIndex={open ? 0 : -1}
              >
                {link.label}
              </Link>
            );
          })}
          {user && (
            <button
              onClick={(e) => {
                onClose();
                logoutFunction(e);
              }}
              style={{
                fontSize: 20,
                color: "#d32f2f",
                background: "none",
                border: "none",
                textAlign: "left",
                padding: "8px 0",
                fontWeight: 500,
                cursor: "pointer",
                borderBottom: "1px solid #f0f0f0",
              }}
              tabIndex={open ? 0 : -1}
            >
              Log Out
            </button>
          )}
        </nav>
      </aside>
    </>
  );
}

export default HamburgerMenu;
