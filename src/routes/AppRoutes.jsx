import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ExploreEvents from "../pages/ExploreEvents";
import CategoryPage from "../pages/CategoryPage";
import EventDetails from "../pages/EventDetails";
import PlanEvent from "../pages/PlanEvent";
import Booking from "../pages/Booking";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Dashboard from "../pages/Dashboard";
import MyBookings from "../pages/MyBookings";
import MyTickets from "../pages/MyTickets";
import SavedEvents from "../pages/SavedEvents";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";
import AuthPage from "../pages/AuthPage";
import AdminDashboard from "../pages/AdminDashboard";
import AdminRequests from "../pages/AdminRequests";
import AdminRequestDetail from "../pages/AdminRequestDetail";
import AdminCalendar from "../pages/AdminCalendar";
import AdminCustomers from "../pages/AdminCustomers";
import AdminCustomerProfile from "../pages/AdminCustomerProfile";
import AdminReports from "../pages/AdminReports";
import AdminNotifications from "../pages/AdminNotifications";
import Notifications from "../pages/Notifications";
import InspirationBoard from "../pages/InspirationBoard";
import MoodboardDetails from "../pages/MoodboardDetails";
import AdminMoodboards from "../pages/AdminMoodboards";
import AdminMoodboardDetail from "../pages/AdminMoodboardDetail";
import DecorationBoard from "../pages/DecorationBoard";
import DecorationDetails from "../pages/DecorationDetails";
import DecorationBooking from "../pages/DecorationBooking";
import AdminDecorationBookings from "../pages/AdminDecorationBookings";
import ProtectedAdminRoute from "../components/common/ProtectedAdminRoute";
import RequireAuth from "../components/common/RequireAuth";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<ExploreEvents />} />
      <Route
        path="/events/:eventId"
        element={
          <RequireAuth>
            <EventDetails />
          </RequireAuth>
        }
      />
      <Route path="/category/:slug" element={<CategoryPage />} />

      {/* ── Decoration Board (decoration only, not event packages) ── */}
      <Route path="/decoration-board" element={<DecorationBoard />} />
      <Route path="/decoration-board/:decorationId" element={<DecorationDetails />} />
      <Route
        path="/decoration-board/:decorationId/book"
        element={
          <RequireAuth>
            <DecorationBooking />
          </RequireAuth>
        }
      />

      <Route
        path="/plan-event"
        element={
          <RequireAuth>
            <PlanEvent />
          </RequireAuth>
        }
      />
      <Route
        path="/book/:eventId"
        element={
          <RequireAuth>
            <Booking />
          </RequireAuth>
        }
      />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage initialMode="signup" />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/my-tickets" element={<MyTickets />} />
      <Route path="/saved-events" element={<SavedEvents />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/inspiration-board" element={<InspirationBoard />} />
      <Route
        path="/inspiration-board/board/:boardId"
        element={
          <RequireAuth>
            <MoodboardDetails />
          </RequireAuth>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/requests"
        element={
          <ProtectedAdminRoute>
            <AdminRequests />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/requests/:planId"
        element={
          <ProtectedAdminRoute>
            <AdminRequestDetail />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/calendar"
        element={
          <ProtectedAdminRoute>
            <AdminCalendar />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/customers"
        element={
          <ProtectedAdminRoute>
            <AdminCustomers />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/customers/:uid"
        element={
          <ProtectedAdminRoute>
            <AdminCustomerProfile />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedAdminRoute>
            <AdminReports />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/notifications"
        element={
          <ProtectedAdminRoute>
            <AdminNotifications />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/decoration-bookings"
        element={
          <ProtectedAdminRoute>
            <AdminDecorationBookings />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/moodboards"
        element={
          <ProtectedAdminRoute>
            <AdminMoodboards />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/moodboards/:ownerUid/:boardId"
        element={
          <ProtectedAdminRoute>
            <AdminMoodboardDetail />
          </ProtectedAdminRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
