import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ExploreEvents from "../pages/ExploreEvents";
import EventDetails from "../pages/EventDetails";
import PlanEvent from "../pages/PlanEvent";
import Booking from "../pages/Booking";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import MyBookings from "../pages/MyBookings";
import MyTickets from "../pages/MyTickets";
import SavedEvents from "../pages/SavedEvents";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<ExploreEvents />} />
      <Route path="/events/:eventId" element={<EventDetails />} />
      <Route path="/plan-event" element={<PlanEvent />} />
      <Route path="/book/:eventId" element={<Booking />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/my-tickets" element={<MyTickets />} />
      <Route path="/saved-events" element={<SavedEvents />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
