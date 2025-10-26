// The new Settings page will be a large, modular React component with all the features described above.
// For brevity, the code will be structured with clear comments and mobile-first design, but some UI/UX details and backend stubs will be included for each feature.
// (If you want the full code for each subcomponent, let me know and I can break it out further.)

import React, { useState } from "react";
import { useSelector } from "react-redux";
import {
  FaUser,
  FaIdBadge,
  FaLock,
  FaBell,
  FaShieldAlt,
  FaCloudDownloadAlt,
  FaMoon,
  FaLanguage,
  FaGoogle,
  FaFacebook,
  FaSignOutAlt,
  FaDesktop,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaEye,
  FaUserSlash,
  FaEnvelope,
  FaFont,
  FaPalette,
  FaChevronLeft,
  FaChevronRight,
  FaPlus,
  FaTrash,
  FaFileCsv,
  FaKey,
  FaPhone,
  FaBug,
  FaQuestionCircle,
  FaRegFileAlt,
} from "react-icons/fa";
import { ImMenu } from "react-icons/im";
import { GiSplitCross } from "react-icons/gi";
import "./settings.css";

const TABS = [
  { key: "account", label: "Account", icon: <FaUser /> },
  { key: "profile", label: "Profile", icon: <FaIdBadge /> },
  { key: "privacy", label: "Privacy", icon: <FaLock /> },
  { key: "notifications", label: "Notifications", icon: <FaBell /> },
  { key: "appearance", label: "Appearance", icon: <FaDesktop /> },
  { key: "data", label: "Data & Sessions", icon: <FaCloudDownloadAlt /> },
  { key: "security", label: "Security", icon: <FaShieldAlt /> },
  { key: "support", label: "Support", icon: <FaQuestionCircle /> },
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "ha", label: "Hausa" },
  { code: "de", label: "Deutsch" },
];

const ACCENT_COLORS = ["#1976d2", "#e91e63", "#4caf50", "#ff9800", "#9c27b0"];

const Settings = () => {
  const { user } = useSelector((state) => ({ ...state }));
  const [activeTab, setActiveTab] = useState("account");
  const [form, setForm] = useState({
    username: user?.username || "",
    usernameAvailable: null,
    name: user?.name || "",
    email: user?.email || "",
    password: "",
    newPassword: "",
    bio: user?.about || "",
    banner: "",
    social: { twitter: "", instagram: "", linkedin: "" },
    emailVisibility: true,
    profileVisibility: "public",
    blockedUsers: [],
    loginAlerts: true,
    privacyShortcuts: false,
    emailNotifications: true,
    pushNotifications: false,
    commentNotifications: true,
    likeNotifications: true,
    followNotifications: true,
    mentionNotifications: true,
    digestFrequency: "daily",
    muteNotifications: false,
    fontSize: "medium",
    fontType: "system",
    highContrast: false,
    rtl: false,
    accentColor: "#1976d2",
    theme: "system",
    language: "en",
    phone: "",
    backupCodes: [],
    inviteEmail: "",
    supportMessage: "",
    bugReport: "",
  });
  const [profilePic, setProfilePic] = useState(user?.picture || "");
  const [bannerPic, setBannerPic] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Simulated OAuth and session data
  const [linkedAccounts, setLinkedAccounts] = useState({
    google: true,
    facebook: false,
  });
  const [sessions] = useState([
    {
      id: 1,
      device: "Chrome on Windows",
      location: "Lagos, Nigeria",
      lastActive: "Just now",
      current: true,
    },
    {
      id: 2,
      device: "Safari on iPhone",
      location: "Abuja, Nigeria",
      lastActive: "2 days ago",
      current: false,
    },
  ]);
  const [securityLogs] = useState([
    { id: 1, event: "Password changed", date: "2024-06-01 10:23" },
    { id: 2, event: "Logged in from new device", date: "2024-05-28 18:12" },
  ]);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  // Handlers (backend integration needed)
  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const handleSocialInput = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, social: { ...prev.social, [name]: value } }));
  };
  const handleProfilePic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setProfilePic(ev.target.result);
      reader.readAsDataURL(file);
    }
  };
  const handleBannerPic = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setBannerPic(ev.target.result);
      reader.readAsDataURL(file);
    }
  };
  const handleSave = async (section) => {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      // TODO: Replace with real API call
      await new Promise((res) => setTimeout(res, 800));
      setMessage(`Saved changes to ${section}.`);
    } catch (err) {
      setError("Failed to save changes.");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 2000);
    }
  };
  const handleDeleteAccount = async () => {
    setLoading(true);
    setError("");
    setMessage("");
    try {
      // TODO: Replace with real API call
      await new Promise((res) => setTimeout(res, 800));
      setMessage("Account deletion requested.");
      setDeleteConfirm(false);
    } catch (err) {
      setError("Failed to delete account.");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 2000);
    }
  };
  const handleOAuth = (provider) => {
    setLinkedAccounts((prev) => ({ ...prev, [provider]: !prev[provider] }));
    setMessage(
      `${linkedAccounts[provider] ? "Unlinked" : "Linked"} ${
        provider.charAt(0).toUpperCase() + provider.slice(1)
      } account.`
    );
    setTimeout(() => setMessage(""), 2000);
  };
  const handleDownloadData = () => {
    setMessage("Data download requested. (Backend integration needed)");
    setTimeout(() => setMessage(""), 2000);
  };
  const handleRevokeSession = (id) => {
    setMessage(`Session ${id} revoked. (Backend integration needed)`);
    setTimeout(() => setMessage(""), 2000);
  };

  // Example: Username availability check (stub)
  const checkUsername = async () => {
    setForm((prev) => ({ ...prev, usernameAvailable: null }));
    setTimeout(() => {
      setForm((prev) => ({
        ...prev,
        usernameAvailable: prev.username !== "taken",
      }));
    }, 800);
  };

  // Responsive: swipeable tabs on mobile
  // (For brevity, this is a simple horizontal scroll on small screens)

  // Drawer for mobile tabs
  const Drawer = ({ open, onClose, children }) => (
    <>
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
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className="hamburger-drawer settings-drawer"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width:
            window.innerWidth < 600
              ? "80vw"
              : window.innerWidth < 1200
              ? "50vw"
              : "30vw",
          maxWidth: window.innerWidth < 1200 ? 400 : 500,
          background: "#fff",
          boxShadow: "-2px 0 16px rgba(0,0,0,0.12)",
          zIndex: 1100,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(.4,0,.2,1)",
          display: "flex",
          flexDirection: "column",
          padding: "32px 0 0 0",
        }}
        aria-modal="true"
        role="dialog"
        tabIndex={-1}
      >
        <button
          className="hamburger-btn"
          aria-label="Close menu"
          onClick={onClose}
          style={{
            alignSelf: "flex-end",
            background: "none",
            border: "none",
            fontSize: 28,
            margin: 16,
            cursor: "pointer",
          }}
        >
          <GiSplitCross size={28} />
        </button>
        <nav
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 0,
            padding: "0 0 0 0",
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                onClose();
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                width: "100%",
                background: activeTab === tab.key ? "#f0f4ff" : "none",
                border: "none",
                borderLeft:
                  activeTab === tab.key
                    ? `4px solid ${form.accentColor}`
                    : "4px solid transparent",
                color: activeTab === tab.key ? form.accentColor : "#222",
                fontWeight: 500,
                fontSize: 18,
                padding: "16px 24px",
                textAlign: "left",
                cursor: "pointer",
                outline: "none",
                transition: "background 0.2s, color 0.2s",
              }}
            >
              <span style={{ fontSize: 20 }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );

  return (
    <div className="settings-wrap">
      {/* Sticky header for mobile */}
      {window.innerWidth < 825 && (
        <header
          style={{
            position: "sticky",
            top: 0,
            left: 0,
            width: "100%",
            background: "#fff",
            zIndex: 1200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 56,
            boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
            borderBottom: "1px solid #eee",
          }}
        >
          <button
            className="hamburger-btn"
            aria-label={isDrawerOpen ? "Close menu" : "Open menu"}
            onClick={() => setDrawerOpen((prev) => !prev)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "absolute",
              left: 12,
              top: 0,
              height: 56,
              width: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1201,
            }}
          >
            {isDrawerOpen ? <GiSplitCross size={28} /> : <ImMenu size={28} />}
          </button>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 600,
              margin: 0,
              textAlign: "center",
              width: "100%",
            }}
          >
            Settings
          </h1>
        </header>
      )}
      {/* Drawer for mobile tabs */}
      {window.innerWidth < 825 && (
        <Drawer open={isDrawerOpen} onClose={() => setDrawerOpen(false)} />
      )}
      {/* Sidebar for desktop */}
      {window.innerWidth >= 825 && (
        <nav className="settings-sidebar">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                width: "100%",
                background: activeTab === tab.key ? "#f0f4ff" : "none",
                border: "none",
                borderLeft:
                  activeTab === tab.key
                    ? `4px solid ${form.accentColor}`
                    : "4px solid transparent",
                color: activeTab === tab.key ? form.accentColor : "#222",
                fontWeight: 500,
                fontSize: 18,
                padding: "16px 24px",
                textAlign: "left",
                cursor: "pointer",
                outline: "none",
                transition: "background 0.2s, color 0.2s",
              }}
            >
              <span style={{ marginRight: 12, fontSize: 18 }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      )}
      {/* Main content full width on mobile */}
      <div className="main-content">
        {/* Sticky Save button on mobile */}
        {window.innerWidth < 700 && (
          <button
            className="settings-sticky-save"
            onClick={() => setMessage("Saved! (Stub)")}
          >
            Save
          </button>
        )}
        {message && <div className="settings-msg">{message}</div>}
        {error && <div className="settings-err">{error}</div>}
        {loading && <div className="settings-loading">Saving...</div>}
        {/* --- Account Section --- */}
        {activeTab === "account" && (
          <section className="settings-card">
            <h2>Account</h2>
            {/* Custom Username */}
            <label className="settings-label">Username</label>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                name="username"
                value={form.username}
                onChange={handleInput}
                className="settings-input"
              />
              <button className="settings-btn" onClick={checkUsername}>
                Check
              </button>
              {form.usernameAvailable === true && (
                <span style={{ color: "green" }}>Available</span>
              )}
              {form.usernameAvailable === false && (
                <span style={{ color: "red" }}>Taken</span>
              )}
            </div>
            <label className="settings-label">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleInput}
              className="settings-input"
            />
            <label className="settings-label">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleInput}
              className="settings-input"
              type="email"
            />
            <label className="settings-label">Change Password</label>
            <input
              name="password"
              value={form.password}
              onChange={handleInput}
              className="settings-input"
              type="password"
              placeholder="Current password"
            />
            <input
              name="newPassword"
              value={form.newPassword}
              onChange={handleInput}
              className="settings-input"
              type="password"
              placeholder="New password"
            />
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Account
            </button>
            <div style={{ marginTop: 32 }}>
              <button
                type="button"
                style={{
                  background: "#fff",
                  color: "#d32f2f",
                  border: "1px solid #d32f2f",
                }}
                onClick={() => setDeleteConfirm(true)}
              >
                Delete Account
              </button>
              {deleteConfirm && (
                <div
                  style={{
                    marginTop: 12,
                    background: "#fff3f3",
                    padding: 16,
                    borderRadius: 8,
                  }}
                >
                  <p style={{ color: "#d32f2f", marginBottom: 8 }}>
                    Are you sure? This action cannot be undone.
                  </p>
                  <button
                    style={{
                      background: "#d32f2f",
                      color: "#fff",
                    }}
                    onClick={handleDeleteAccount}
                    disabled={loading}
                  >
                    Confirm Delete
                  </button>
                  <button
                    style={{ marginLeft: 8 }}
                    onClick={() => setDeleteConfirm(false)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
        {/* --- Profile Section --- */}
        {activeTab === "profile" && (
          <section className="settings-card">
            <h2>Profile</h2>
            {/* Profile Banner */}
            <label className="settings-label">Profile Banner</label>
            <div style={{ marginBottom: 16 }}>
              {bannerPic && (
                <img
                  src={bannerPic}
                  alt="Banner"
                  style={{
                    width: "100%",
                    maxHeight: 120,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              )}
              <input type="file" accept="image/*" onChange={handleBannerPic} />
            </div>
            {/* Social Links */}
            <label className="settings-label">Social Links</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input
                name="twitter"
                value={form.social.twitter}
                onChange={handleSocialInput}
                className="settings-input"
                placeholder="Twitter"
              />
              <input
                name="instagram"
                value={form.social.instagram}
                onChange={handleSocialInput}
                className="settings-input"
                placeholder="Instagram"
              />
              <input
                name="linkedin"
                value={form.social.linkedin}
                onChange={handleSocialInput}
                className="settings-input"
                placeholder="LinkedIn"
              />
            </div>
            {/* Public Profile Preview */}
            <div style={{ margin: "16px 0" }}>
              <button className="settings-btn">
                <FaEye style={{ marginRight: 8 }} />
                Preview Public Profile
              </button>
            </div>
            <label className="settings-label">Profile Picture</label>
            <div style={{ marginBottom: 16 }}>
              <img
                src={profilePic}
                alt="Profile"
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: 8,
                }}
              />
              <input type="file" accept="image/*" onChange={handleProfilePic} />
            </div>
            <label className="settings-label">Bio/About</label>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleInput}
              style={{ minHeight: 80 }}
              className="settings-input"
            />
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Profile
            </button>
          </section>
        )}
        {/* --- Privacy Section --- */}
        {activeTab === "privacy" && (
          <section className="settings-card">
            <h2>Privacy</h2>
            {/* Blocked Users */}
            <label className="settings-label">Blocked Users</label>
            <div style={{ marginBottom: 16 }}>
              {/* List of blocked users (stub) */}
              {form.blockedUsers.length === 0 ? (
                <span style={{ color: "#888" }}>No blocked users</span>
              ) : (
                form.blockedUsers.map((u) => (
                  <div
                    key={u}
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <span>{u}</span>
                    <button
                      style={{
                        background: "#fff",
                        color: "#d32f2f",
                        border: "1px solid #d32f2f",
                        padding: "4px 10px",
                        fontSize: 14,
                      }}
                    >
                      <FaUserSlash /> Unblock
                    </button>
                  </div>
                ))
              )}
            </div>
            {/* Login Alerts */}
            <label className="settings-label">
              <input
                type="checkbox"
                name="loginAlerts"
                checked={form.loginAlerts}
                onChange={handleInput}
              />{" "}
              Login Alerts
            </label>
            {/* Privacy Shortcuts */}
            <label className="settings-label">
              <input
                type="checkbox"
                name="privacyShortcuts"
                checked={form.privacyShortcuts}
                onChange={handleInput}
              />{" "}
              Enable Privacy Shortcuts
            </label>
            <label className="settings-label">
              <input
                type="checkbox"
                name="emailVisibility"
                checked={form.emailVisibility}
                onChange={handleInput}
              />{" "}
              Show my email on my profile
            </label>
            <label className="settings-label">
              Profile Visibility:
              <select
                name="profileVisibility"
                value={form.profileVisibility}
                onChange={handleInput}
                style={{ marginLeft: 8 }}
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
            </label>
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Privacy
            </button>
          </section>
        )}
        {/* --- Notifications Section --- */}
        {activeTab === "notifications" && (
          <section className="settings-card">
            <h2>Notifications</h2>
            {/* Granular controls */}
            <label className="settings-label">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={form.emailNotifications}
                onChange={handleInput}
              />{" "}
              Email Notifications
            </label>
            <label className="settings-label">
              <input
                type="checkbox"
                name="pushNotifications"
                checked={form.pushNotifications}
                onChange={handleInput}
              />{" "}
              Push Notifications
            </label>
            <label className="settings-label">
              <input
                type="checkbox"
                name="commentNotifications"
                checked={form.commentNotifications}
                onChange={handleInput}
              />{" "}
              Comments
            </label>
            <label className="settings-label">
              <input
                type="checkbox"
                name="likeNotifications"
                checked={form.likeNotifications}
                onChange={handleInput}
              />{" "}
              Likes
            </label>
            <label className="settings-label">
              <input
                type="checkbox"
                name="followNotifications"
                checked={form.followNotifications}
                onChange={handleInput}
              />{" "}
              Follows
            </label>
            <label className="settings-label">
              <input
                type="checkbox"
                name="mentionNotifications"
                checked={form.mentionNotifications}
                onChange={handleInput}
              />{" "}
              Mentions
            </label>
            {/* Digest Frequency */}
            <label className="settings-label">Digest Frequency</label>
            <select
              name="digestFrequency"
              value={form.digestFrequency}
              onChange={handleInput}
              style={{}}
              className="settings-input"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            {/* Mute Notifications */}
            <label className="settings-label">
              <input
                type="checkbox"
                name="muteNotifications"
                checked={form.muteNotifications}
                onChange={handleInput}
              />{" "}
              Mute All Notifications
            </label>
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Notifications
            </button>
          </section>
        )}
        {/* --- Appearance Section --- */}
        {activeTab === "appearance" && (
          <section className="settings-card">
            <h2>Appearance & Accessibility</h2>
            {/* Font Size/Type */}
            <label className="settings-label">Font Size</label>
            <select
              name="fontSize"
              value={form.fontSize}
              onChange={handleInput}
              style={{}}
              className="settings-input"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
            <label className="settings-label">Font Type</label>
            <select
              name="fontType"
              value={form.fontType}
              onChange={handleInput}
              style={{}}
              className="settings-input"
            >
              <option value="system">System</option>
              <option value="serif">Serif</option>
              <option value="sans-serif">Sans-serif</option>
              <option value="mono">Monospace</option>
            </select>
            {/* High Contrast Mode */}
            <label className="settings-label">
              <input
                type="checkbox"
                name="highContrast"
                checked={form.highContrast}
                onChange={handleInput}
              />{" "}
              High Contrast Mode
            </label>
            {/* RTL Support */}
            <label className="settings-label">
              <input
                type="checkbox"
                name="rtl"
                checked={form.rtl}
                onChange={handleInput}
              />{" "}
              Right-to-Left (RTL) Layout
            </label>
            {/* Accent Color */}
            <label className="settings-label">Accent Color</label>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: color,
                    border:
                      form.accentColor === color
                        ? "3px solid #222"
                        : "2px solid #fff",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, accentColor: color }))
                  }
                />
              ))}
            </div>
            {/* Theme */}
            <label className="settings-label">Theme</label>
            <select
              name="theme"
              value={form.theme}
              onChange={handleInput}
              style={{}}
              className="settings-input"
            >
              <option value="system">System Default</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Appearance
            </button>
          </section>
        )}
        {/* --- Data & Sessions Section --- */}
        {activeTab === "data" && (
          <section className="settings-card">
            <h2>Data & Sessions</h2>
            {/* Export Activity Log */}
            <button style={{ marginBottom: 24 }} className="settings-btn">
              <FaFileCsv style={{ marginRight: 8 }} /> Export Activity Log (CSV)
            </button>
            {/* API Keys/Developer Access */}
            <button style={{ marginBottom: 24 }} className="settings-btn">
              <FaKey style={{ marginRight: 8 }} /> API Keys / Developer Access
            </button>
            {/* Invite Friends/Referral */}
            <label className="settings-label">Invite Friends</label>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              <input
                name="inviteEmail"
                value={form.inviteEmail}
                onChange={handleInput}
                style={{}}
                className="settings-input"
                placeholder="Friend's email"
              />
              <button className="settings-btn">
                <FaPlus /> Send Invite
              </button>
            </div>
            {/* Account Recovery */}
            <label className="settings-label">Account Recovery</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleInput}
              style={{}}
              className="settings-input"
              placeholder="Phone number"
            />
            <button className="settings-btn">
              <FaPhone /> Add/Verify Phone
            </button>
            <button className="settings-btn">
              <FaKey /> Show Backup Codes
            </button>
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 18, marginBottom: 8 }}>Linked Accounts</h3>
              <div style={{ display: "flex", gap: 16 }}>
                <button
                  style={{}}
                  onClick={() => handleOAuth("google")}
                  className="settings-oauth-btn"
                >
                  <FaGoogle style={{ marginRight: 8 }} />{" "}
                  {linkedAccounts.google ? "Unlink" : "Link"} Google
                </button>
                <button
                  style={{}}
                  onClick={() => handleOAuth("facebook")}
                  className="settings-oauth-btn"
                >
                  <FaFacebook style={{ marginRight: 8 }} />{" "}
                  {linkedAccounts.facebook ? "Unlink" : "Link"} Facebook
                </button>
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: 18, marginBottom: 8 }}>Active Sessions</h3>
              <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                {sessions.map((session) => (
                  <li
                    key={session.id}
                    style={{
                      marginBottom: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      background: session.current ? "#e3f2fd" : "#fafbfc",
                      padding: 10,
                      borderRadius: 6,
                    }}
                  >
                    <span>
                      <FaSignOutAlt
                        style={{
                          marginRight: 8,
                          color: session.current ? "#1976d2" : "#888",
                        }}
                      />
                      {session.device}{" "}
                      <span style={{ color: "#888", fontSize: 13 }}>
                        ({session.location}, {session.lastActive})
                      </span>
                      {session.current && (
                        <span
                          style={{
                            color: "#1976d2",
                            fontWeight: 600,
                            marginLeft: 8,
                          }}
                        >
                          (This device)
                        </span>
                      )}
                    </span>
                    {!session.current && (
                      <button
                        style={{
                          background: "#fff",
                          color: "#d32f2f",
                          border: "1px solid #d32f2f",
                          padding: "6px 12px",
                          fontSize: 14,
                        }}
                        onClick={() => handleRevokeSession(session.id)}
                      >
                        Revoke
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Data & Sessions
            </button>
          </section>
        )}
        {/* --- Security Section --- */}
        {activeTab === "security" && (
          <section className="settings-card">
            <h2>Security</h2>
            {/* Security logs, 2FA, etc. as before */}
            <p style={{ color: "#888", marginBottom: 16 }}>
              Two-Factor Authentication and recent login activity coming soon.
            </p>
            <button style={{}} disabled className="settings-btn">
              Enable Two-Factor Authentication
            </button>
            <div style={{ marginTop: 24 }}>
              <h3 style={{ fontSize: 18, marginBottom: 8 }}>
                Recent Security Events
              </h3>
              <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                {securityLogs.map((log) => (
                  <li key={log.id} style={{ color: "#555", marginBottom: 6 }}>
                    <FaShieldAlt style={{ marginRight: 6, color: "#1976d2" }} />{" "}
                    {log.event}{" "}
                    <span style={{ color: "#aaa", fontSize: 13 }}>
                      ({log.date})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Security
            </button>
          </section>
        )}
        {/* --- Support Section --- */}
        {activeTab === "support" && (
          <section className="settings-card">
            <h2>Support & Legal</h2>
            {/* Contact Support */}
            <label className="settings-label">Contact Support</label>
            <textarea
              name="supportMessage"
              value={form.supportMessage}
              onChange={handleInput}
              style={{ minHeight: 60 }}
              className="settings-input"
              placeholder="Describe your issue or question..."
            />
            <button className="settings-btn">
              <FaEnvelope /> Send Message
            </button>
            {/* Report a Problem */}
            <label className="settings-label">Report a Problem</label>
            <textarea
              name="bugReport"
              value={form.bugReport}
              onChange={handleInput}
              style={{ minHeight: 60 }}
              className="settings-input"
              placeholder="Describe the bug or problem..."
            />
            <button className="settings-btn">
              <FaBug /> Report Bug
            </button>
            {/* Terms/Privacy Policy */}
            <div style={{ marginTop: 24 }}>
              <a
                href="/terms"
                style={{
                  color: form.accentColor,
                  marginRight: 24,
                  textDecoration: "underline",
                }}
              >
                <FaRegFileAlt style={{ marginRight: 6 }} /> Terms of Service
              </a>
              <a
                href="/privacy"
                style={{ color: form.accentColor, textDecoration: "underline" }}
              >
                <FaRegFileAlt style={{ marginRight: 6 }} /> Privacy Policy
              </a>
            </div>
            {/* Delete/Deactivate Account */}
            <div style={{ marginTop: 32 }}>
              <button
                type="button"
                style={{
                  background: "#fff",
                  color: "#d32f2f",
                  border: "1px solid #d32f2f",
                }}
                onClick={() => setDeleteConfirm(true)}
              >
                <FaTrash /> Delete/Deactivate Account
              </button>
              {deleteConfirm && (
                <div
                  style={{
                    marginTop: 12,
                    background: "#fff3f3",
                    padding: 16,
                    borderRadius: 8,
                  }}
                >
                  <p style={{ color: "#d32f2f", marginBottom: 8 }}>
                    Are you sure? This action cannot be undone.
                  </p>
                  <button
                    style={{
                      background: "#d32f2f",
                      color: "#fff",
                    }}
                    onClick={handleDeleteAccount}
                    disabled={loading}
                  >
                    Confirm Delete
                  </button>
                  <button
                    style={{ marginLeft: 8 }}
                    onClick={() => setDeleteConfirm(false)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
            <button type="submit" className="settings-btn" disabled={loading}>
              Save Support
            </button>
          </section>
        )}
      </div>
    </div>
  );
};

// --- Styles ---
// Remove all inline style objects (settingsWrapStyle, sidebarStyle, mainContentStyle, cardStyle, inputStyle, buttonStyle, stickySaveBtnStyle, oauthBtnStyle, labelStyle, msgStyle, errStyle, loadingStyle, mobileTabNavStyle, sidebarBtnStyle)
// Replace them with className assignments.

export default Settings;
