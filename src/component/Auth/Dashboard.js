import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { userService, bookingService } from "../../services";
import Sidebar from "./Sidebar";
import "./Dashboard.css";

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [userDetails, setUserDetails] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    userName: "",
    phoneNo: "",
    gender: "",
    address: "",
  });

  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const userID = user?.userID;
        if (!userID) return;

        const userData = await userService.getUserById(userID);
        setUserDetails(userData);
        setEditForm({
          userName: userData?.userName || "",
          phoneNo: userData?.phoneNo || "",
          gender: userData?.gender || "",
          address: userData?.address || "",
        });

        const bookingsData = await bookingService.getUserBookings(userID);
        setBookings(bookingsData || []);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, user, navigate]);

  const handleTicketClick = (ticket) => {
    setSelectedTicket(ticket === selectedTicket ? null : ticket);
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!user?.userID) return;

    try {
      await userService.updateUser(user.userID, editForm);
      setUserDetails({ ...userDetails, ...editForm });
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating user:", err);
      alert("Failed to update profile");
    }
  };

  const handleInputChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleCancelEdit = () => {
    setEditForm({
      userName: userDetails?.userName || "",
      phoneNo: userDetails?.phoneNo || "",
      gender: userDetails?.gender || "",
      address: userDetails?.address || "",
    });
    setIsEditing(false);
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case "profile":
        return { title: "My Profile", subtitle: "Manage your personal information" };
      case "bookings":
        return { title: "My Bookings", subtitle: "View and manage your flight bookings" };
      case "trips":
        return { title: "My Trips", subtitle: "Your upcoming and past trips" };
      case "wallet":
        return { title: "Wallet", subtitle: "Manage your payments and transactions" };
      case "rewards":
        return { title: "Rewards", subtitle: "View your earned rewards and points" };
      case "settings":
        return { title: "Settings", subtitle: "Configure your account preferences" };
      default:
        return { title: "Dashboard", subtitle: "Welcome back" };
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  const pageInfo = getPageTitle();

  return (
    <div className="dashboard-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userDetails={userDetails}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobileOpen(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="12" y2="12"/>
                <line x1="4" x2="20" y1="6" y2="6"/>
                <line x1="4" x2="20" y1="18" y2="18"/>
              </svg>
            </button>
            <div className="page-title">
              <h1>{pageInfo.title}</h1>
              <p>{pageInfo.subtitle}</p>
            </div>
          </div>
          <div className="header-right">
            <button className="notification-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
              </svg>
              <span className="notification-badge"></span>
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          {error && <div className="alert alert-danger">{error}</div>}

          {/* Stats Cards */}
          {activeTab === "profile" && (
            <div className="stats-grid">
              <div className="stat-card blue">
                <div className="stat-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                  </svg>
                </div>
                <div className="stat-value">{bookings.length}</div>
                <div className="stat-label">Total Bookings</div>
              </div>
              <div className="stat-card purple">
                <div className="stat-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className="stat-value">{bookings.reduce((acc, b) => acc + (b.tickets?.length || 0), 0)}</div>
                <div className="stat-label">Trips Taken</div>
              </div>
              <div className="stat-card orange">
                <div className="stat-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="6"/>
                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
                  </svg>
                </div>
                <div className="stat-value">250</div>
                <div className="stat-label">Reward Points</div>
              </div>
              <div className="stat-card green">
                <div className="stat-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
                    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
                  </svg>
                </div>
                <div className="stat-value">0.00</div>
                <div className="stat-label">Wallet Balance</div>
              </div>
            </div>
          )}

          {/* Profile Section */}
          {activeTab === "profile" && userDetails && (
            <div className="profile-section">
              <div className="section-header">
                <h2>
                  <span className="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="5"/>
                      <path d="M20 21a8 8 0 1 0-16 0"/>
                    </svg>
                  </span>
                  Personal Information
                </h2>
                {!isEditing && (
                  <button className="edit-btn" onClick={() => setIsEditing(true)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                      <path d="m15 5 4 4"/>
                    </svg>
                    Edit Profile
                  </button>
                )}
              </div>
              <div className="section-body">
                {isEditing ? (
                  <form onSubmit={handleUpdateUser}>
                    <div className="profile-grid">
                      <div className="profile-field">
                        <label>User ID</label>
                        <input type="text" value={userDetails.userID || ""} disabled />
                      </div>
                      <div className="profile-field">
                        <label>Email Address</label>
                        <input type="email" value={userDetails.email || ""} disabled />
                      </div>
                      <div className="profile-field">
                        <label>Full Name</label>
                        <input
                          type="text"
                          name="userName"
                          value={editForm.userName}
                          onChange={handleInputChange}
                          placeholder="Enter your name"
                        />
                      </div>
                      <div className="profile-field">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          name="phoneNo"
                          value={editForm.phoneNo}
                          onChange={handleInputChange}
                          placeholder="Enter phone number"
                        />
                      </div>
                      <div className="profile-field">
                        <label>Gender</label>
                        <select
                          name="gender"
                          value={editForm.gender}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="profile-field">
                        <label>Date of Birth</label>
                        <input type="text" value={userDetails.dateOfBirth || "Not set"} disabled />
                      </div>
                      <div className="profile-field" style={{ gridColumn: "1 / -1" }}>
                        <label>Address</label>
                        <input
                          type="text"
                          name="address"
                          value={editForm.address}
                          onChange={handleInputChange}
                          placeholder="Enter your address"
                        />
                      </div>
                    </div>
                    <div className="profile-actions">
                      <button type="submit" className="save-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                          <polyline points="17 21 17 13 7 13 7 21"/>
                          <polyline points="7 3 7 8 15 8"/>
                        </svg>
                        Save Changes
                      </button>
                      <button type="button" className="cancel-btn" onClick={handleCancelEdit}>
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="profile-grid">
                    <div className="profile-field">
                      <label>User ID</label>
                      <div className="value">{userDetails.userID || "N/A"}</div>
                    </div>
                    <div className="profile-field">
                      <label>Email Address</label>
                      <div className="value">{userDetails.email || "N/A"}</div>
                    </div>
                    <div className="profile-field">
                      <label>Full Name</label>
                      <div className="value">{userDetails.userName || "Not set"}</div>
                    </div>
                    <div className="profile-field">
                      <label>Phone Number</label>
                      <div className="value">{userDetails.phoneNo || "Not set"}</div>
                    </div>
                    <div className="profile-field">
                      <label>Gender</label>
                      <div className="value">{userDetails.gender || "Not set"}</div>
                    </div>
                    <div className="profile-field">
                      <label>Date of Birth</label>
                      <div className="value">{userDetails.dateOfBirth || "Not set"}</div>
                    </div>
                    <div className="profile-field" style={{ gridColumn: "1 / -1" }}>
                      <label>Address</label>
                      <div className="value">{userDetails.address || "Not set"}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Bookings Section */}
          {activeTab === "bookings" && (
            <div className="bookings-section">
              <div className="section-header">
                <h2>
                  <span className="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
                      <path d="m9 9.5 2 2 4-4"/>
                    </svg>
                  </span>
                  All Bookings
                </h2>
              </div>
              <div className="bookings-list">
                {bookings.length === 0 ? (
                  <div className="no-bookings">
                    <div className="no-bookings-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
                      </svg>
                    </div>
                    <h3>No Bookings Yet</h3>
                    <p>You haven't made any flight bookings. Start exploring destinations!</p>
                    <button className="search-flights-btn" onClick={() => navigate("/")}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.3-4.3"/>
                      </svg>
                      Search Flights
                    </button>
                  </div>
                ) : (
                  bookings.map((booking) => (
                    <div key={booking.bookingID} className="booking-card">
                      <div className="booking-header">
                        <div className="booking-id">
                          <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                            </svg>
                          </div>
                          <div className="booking-id-info">
                            <h4>Booking #{booking.bookingID}</h4>
                            <p>Booked on {booking.bookingDate}</p>
                          </div>
                        </div>
                        <span className="booking-status confirmed">Confirmed</span>
                      </div>
                      <div className="booking-details">
                        <div className="booking-detail">
                          <label>Booking Date</label>
                          <span>{booking.bookingDate}</span>
                        </div>
                        <div className="booking-detail">
                          <label>Passengers</label>
                          <span>{booking.tickets?.length || 0} Traveller(s)</span>
                        </div>
                        <div className="booking-detail">
                          <label>Total Amount</label>
                          <span className="price">Rs.{booking.finalprice}</span>
                        </div>
                      </div>
                      {booking.tickets && booking.tickets.length > 0 && (
                        <div className="tickets-section">
                          <div className="tickets-header">
                            <h5>Tickets ({booking.tickets.length})</h5>
                          </div>
                          {booking.tickets.map((ticket) => (
                            <div key={ticket.ticketID} className="ticket-item">
                              <div
                                className="ticket-summary"
                                onClick={() => handleTicketClick(ticket)}
                              >
                                <div className="ticket-info">
                                  <span className="seat">Seat {ticket.seatNo}</span>
                                  <span className="type">{ticket.type}</span>
                                  <span>Rs.{ticket.price}</span>
                                </div>
                                <button
                                  className={`view-details-btn ${selectedTicket === ticket ? "expanded" : ""}`}
                                >
                                  {selectedTicket === ticket ? "Hide" : "View"} Details
                                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m6 9 6 6 6-6"/>
                                  </svg>
                                </button>
                              </div>
                              {selectedTicket === ticket && (
                                <div className="ticket-details">
                                  <div className="flight-details">
                                    <div className="flight-detail">
                                      <label>Passenger Name</label>
                                      <span>{ticket.traveller?.name || "N/A"}</span>
                                    </div>
                                    <div className="flight-detail">
                                      <label>Airlines</label>
                                      <span>{ticket.flight?.airlines || "N/A"}</span>
                                    </div>
                                    <div className="flight-detail">
                                      <label>From</label>
                                      <span>{ticket.flight?.fromDestination || "N/A"}</span>
                                    </div>
                                    <div className="flight-detail">
                                      <label>To</label>
                                      <span>{ticket.flight?.toArrival || "N/A"}</span>
                                    </div>
                                    <div className="flight-detail">
                                      <label>Departure</label>
                                      <span>{ticket.flight?.departureTime || "N/A"}</span>
                                    </div>
                                    <div className="flight-detail">
                                      <label>Arrival</label>
                                      <span>{ticket.flight?.arrivalTime || "N/A"}</span>
                                    </div>
                                    <div className="flight-detail">
                                      <label>Date</label>
                                      <span>{ticket.flight?.departure || "N/A"}</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Other Sections - Coming Soon */}
          {(activeTab === "trips" || activeTab === "wallet" || activeTab === "rewards" || activeTab === "settings") && (
            <div className="coming-soon-section">
              <div className="coming-soon-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3>Coming Soon</h3>
              <p>We're working on this feature. Stay tuned for updates!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
