import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import the_trip from "../../images/the_trip.png";
import MyBiz from "../../images/MyBiz.jpg";
import mytrip2 from "../../images/mytrip2.jpg";
import user1 from "../../images/user1.jpg";
import "./Header.css";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const closeDropdown = () => {
    setShowDropdown(false);
  };

  const handleLogout = () => {
    logout();
    closeDropdown();
    navigate("/");
  };

  return (
    <div className="header-div">
      <div className="header-main" id="Header">
        <div className="trippy_icon">
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            <img
              className="header-img-2"
              src={the_trip}
              alt="List Your Property"
              width="30"
              height="30"
            />
          </Link>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            <div className="header-Trippy">Trippy</div>
          </Link>
        </div>
        <div className="header-mybiz" style={{ marginRight: "-70px" }}>
          <Link to="https://mybiz.makemytrip.com/">
            <img
              className="header-img-2"
              src={MyBiz}
              alt="mybiz"
              width="30"
              height="30"
              style={{ paddingRight: "5px" }}
            />
          </Link>
          <div>
            <div className="header-mybiz-1">
              <Link
                to="https://mybiz.makemytrip.com/"
                style={{ color: "white", textDecoration: "none" }}
              >
                {" "}
                Introducing myBiz
              </Link>
            </div>
            <div className="header-mybiz-2">Business Travel Solution</div>
          </div>
        </div>
        <div className="header-mytrips" style={{ marginLeft: "50px" }}>
          <Link to="/login">
            <img
              src={mytrip2}
              alt="mybiz"
              width="30"
              height="30"
              style={{ paddingRight: "5px" }}
            />
          </Link>
          <div>
            <div className="header-mytrips-1">
              <Link
                to="/Login"
                style={{ color: "white", textDecoration: "none" }}
              >
                MyTrips
              </Link>
            </div>
            <div className="header-mytrips-2">Manage your bookings</div>
          </div>
        </div>
        <div className="header-login">
          {isAuthenticated ? (
            <div
              className="header-Login"
              onMouseEnter={toggleDropdown}
              onMouseLeave={closeDropdown}
            >
              <span style={{ color: "white", cursor: "pointer" }}>
                <img
                  src={user1}
                  width="30"
                  height="30"
                  style={{ paddingRight: "5px" }}
                  alt="user"
                />
                {user?.userName || "Profile"}
              </span>
              {showDropdown && (
                <div className="dropdown-content">
                  <Link to="/dashboard" className="dropdown-item">
                    Dashboard
                  </Link>
                  {isAdmin() && (
                    <Link to="/admin" className="dropdown-item">
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="dropdown-item logout-btn">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-header-login" title="Login">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                  <polyline points="10 17 15 12 10 7"/>
                  <line x1="15" y1="12" x2="3" y2="12"/>
                </svg>
                <span>Login</span>
              </Link>
              <Link to="/signup" className="btn-header-signup" title="Sign Up">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <line x1="19" y1="8" x2="19" y2="14"/>
                  <line x1="22" y1="11" x2="16" y2="11"/>
                </svg>
                <span>Sign Up</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
