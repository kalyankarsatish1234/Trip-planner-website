import "./App.css";
import Header from "./component/Header/Header";
import Footer from "./component/Footer/Footer";
import HomePage from "./component/TrippyHomePage1/HomePage";
import Flight_Details from "./component/FlightDisplayPage2/Flight_Details";
import { Route, Routes } from "react-router-dom";
import { FlightProvider } from "./context/FlightContext";
import { AuthProvider } from "./context/AuthContext";
import BookingDetails from "./component/BookingDetailsPage4/BookingDetails";
import FlightSummaryNew from "./component/NewFlightSummary/FlightSummaryNew";
import Login from "./component/Auth/Login";
import Signup from "./component/Auth/Signup";
import Dashboard from "./component/Auth/Dashboard";
import ForgotPassword from "./component/Auth/ForgotPassword";
import ResetPassword from "./component/Auth/ResetPassword ";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <FlightProvider>
        <div className="App">
          <Header />
          <Routes>
            <Route path="*" element={<HomePage />} />
            <Route path="/flights/search" element={<Flight_Details />} />
            <Route
              path="/flights/bookingDetails"
              element={
                <ProtectedRoute>
                  <BookingDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/summary/:id"
              element={
                <ProtectedRoute>
                  <FlightSummaryNew />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Footer />
        </div>
      </FlightProvider>
    </AuthProvider>
  );
}

export default App;
