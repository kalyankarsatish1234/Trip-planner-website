import React, { useState, useEffect } from "react";
import "./Flight_Page2.css";
import Show_Flights from "./Show_Flights";
import Flight_Filter from "./Flight_Filter";
import { useFlightContext } from "../../context/FlightContext";
import { flightService } from "../../services";

export default function Flight_Page2() {
  const [newFlight, setNewFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const {
    flightFromCity,
    flightToCity,
    flightDepartureDate,
    numberOfTravellers,
  } = useFlightContext();

  useEffect(() => {
    const searchFlights = async () => {
      setLoading(true);
      setError(null);
      try {
        const flights = await flightService.searchFlights(
          flightToCity,
          flightFromCity,
          flightDepartureDate,
          numberOfTravellers
        );
        setNewFlights(flights);
      } catch (err) {
        console.error("Error fetching flights:", err);
        setError("Failed to search flights. Please try again.");
        setNewFlights([]);
      } finally {
        setLoading(false);
      }
    };

    if (flightFromCity && flightToCity && flightDepartureDate) {
      searchFlights();
    }
  }, [flightFromCity, flightToCity, flightDepartureDate, numberOfTravellers]);

  const [filterByAirline, setFilterByAirline] = useState([]);
  const [filterByStops, setFilterByStops] = useState([]);
  const [filterByDepartureTime, setFilterByDepartureTime] = useState([]);
  const [filterByArrivalTime, setFilterByArrivalTime] = useState([]);
  const [filterByPrice, setFilterByPrice] = useState([]);
  const [flightClearFilter, setflightClearFilter] = useState([0]);

  const getClearFilterArrayFunction = (flights) => {
    setflightClearFilter([...flights]);
  };

  const getFilterByAirlineFunction = (filterVal) => {
    setFilterByAirline([...filterVal]);
  };
  const getFilterByStopsFunction = (filterVal) => {
    setFilterByStops([...filterVal]);
  };
  const getFilterByDepartureTimeFunction = (filterVal) => {
    setFilterByDepartureTime([...filterVal]);
  };
  const getFilterByArrivalTimeFunction = (filterVal) => {
    setFilterByArrivalTime([...filterVal]);
  };
  const getFilterByPriceFunction = (filterVal) => {
    setFilterByPrice([...filterVal]);
  };

  return (
    <div className="flight_page2_container">
      <div className="flight_filter_container">
        <h3>Filter</h3>
        <Flight_Filter
          getClearFilterArrayFunction={getClearFilterArrayFunction}
          getFilterByAirlineFunction={getFilterByAirlineFunction}
          getFilterByStopsFunction={getFilterByStopsFunction}
          getFilterByDepartureTimeFunction={getFilterByDepartureTimeFunction}
          getFilterByArrivalTimeFunction={getFilterByArrivalTimeFunction}
          getFilterByPriceFunction={getFilterByPriceFunction}
        />
      </div>
      <div className="flight_details_display_container">
        <h3>Available Flights</h3>
        {loading && (
          <div className="d-flex justify-content-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
        {error && <div className="alert alert-danger">{error}</div>}
        {!loading && !error && (
          <Show_Flights
            flightsArray={newFlight}
            flightClearFilter={flightClearFilter}
            filterByAirline={filterByAirline}
            filterByStops={filterByStops}
            filterByDepartureTime={filterByDepartureTime}
            filterByArrivalTime={filterByArrivalTime}
            filterByPrice={filterByPrice}
          />
        )}
      </div>
    </div>
  );
}
