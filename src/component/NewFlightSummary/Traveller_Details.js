import React, { useState } from "react";
import "./Traveller_Details.css";
import { useFlightContext } from "../../context/FlightContext";
import { useAuth } from "../../context/AuthContext";
import { bookingService } from "../../services";

const Traveller_Details = () => {
  const {
    numberOfTravellers,
    setTravellerDetails,
    setBookingDetails,
    setBookingGenerated,
    selectedFlight
  } = useFlightContext();
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);


  const [formData, setFormData] = useState(
    Array.from({ length: numberOfTravellers }, () => ({
      firstName: "",
      lastName: "",
      gender: "",
      age: "",
    }))
  );

  const handleChange = (e, index) => {
    const { name, value } = e.target;
    const newData = [...formData];
    newData[index][name] = value;
    setFormData(newData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    if (!user?.userID) {
      setError("Please login to continue");
      setSubmitting(false);
      return;
    }

    setTravellerDetails(formData);

    const booking = {
      userID: user.userID,
      flightID: parseInt(selectedFlight[0].flightID),
      travellers: formData.map((traveller) => ({
        name: `${traveller.firstName} ${traveller.lastName}`,
        age: parseInt(traveller.age),
        gender: traveller.gender,
      })),
      type: "Economy",
    };

    setBookingDetails(booking);

    try {
      const bookingData = await bookingService.createBooking(booking);
      setBookingGenerated(bookingData);
    } catch (err) {
      console.error("Error creating booking:", err);
      setError(err.message || "Failed to create booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="traveller-details-container">
      <h3 className="form-title">Traveller Details</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} className="form">
        {formData.map((traveller, index) => (
          <div key={index}>
            <h3>Traveller {index + 1}</h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  First Name:
                  <input
                    type="text"
                    name="firstName"
                    value={traveller.firstName}
                    onChange={(e) => handleChange(e, index)}
                    required
                    className="form-input"
                    disabled={submitting}
                  />
                </label>
              </div>
              <div className="form-group">
                <label className="form-label">
                  Last Name:
                  <input
                    type="text"
                    name="lastName"
                    value={traveller.lastName}
                    onChange={(e) => handleChange(e, index)}
                    required
                    className="form-input"
                    disabled={submitting}
                  />
                </label>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  Gender:
                  <select
                    name="gender"
                    value={traveller.gender}
                    onChange={(e) => handleChange(e, index)}
                    required
                    className="form-input"
                    disabled={submitting}
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </label>
              </div>
              <div className="form-group">
                <label className="form-label">
                  Age:
                  <input
                    type="number"
                    name="age"
                    value={traveller.age}
                    onChange={(e) => handleChange(e, index)}
                    required
                    className="form-input"
                    disabled={submitting}
                  />
                </label>
              </div>
            </div>
          </div>
        ))}
        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Traveller Details"}
        </button>
      </form>
    </div>
  );
};

export default Traveller_Details;
