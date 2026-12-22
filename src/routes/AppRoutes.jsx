import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ProtectedAdminRoute from "../components/common/ProtectedAdminRoute";
import RequireAuth from "../components/common/RequireAuth";

// Route-level code splitting: each page is only downloaded when it is opened,
// so the first load stays small and fast. Home stays eager since it is the
// most common landing page.
const ExploreEvents = lazy(() => import("../pages/ExploreEvents"));
const CategoryPage = lazy(() => import("../pages/CategoryPage"));
const EventDetails = lazy(() => import("../pages/EventDetails"));
const PlanEvent = lazy(() => import("../pages/PlanEvent"));
const Booking = lazy(() => import("../pages/Booking"));
const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const MyBookings = lazy(() => import("../pages/MyBookings"));
const MyTickets = lazy(() => import("../pages/MyTickets"));
const SavedEvents = lazy(() => import("../pages/SavedEvents"));
const Profile = lazy(() => import("../pages/Profile"));
const NotFound = lazy(() => import("../pages/NotFound"));
const AuthPage = lazy(() => import("../pages/AuthPage"));
const AdminDashboard = lazy(() => import("../pages/AdminDashboard"));
const AdminRequests = lazy(() => import("../pages/AdminRequests"));
const AdminRequestDetail = lazy(() => import("../pages/AdminRequestDetail"));
const AdminCalendar = lazy(() => import("../pages/AdminCalendar"));
const AdminCustomers = lazy(() => import("../pages/AdminCustomers"));
const AdminCustomerProfile = lazy(() => import("../pages/AdminCustomerProfile"));
const AdminReports = lazy(() => import("../pages/AdminReports"));
const AdminNotifications = lazy(() => import("../pages/AdminNotifications"));
const Notifications = lazy(() => import("../pages/Notifications"));
const InspirationBoard = lazy(() => import("../pages/InspirationBoard"));
const MoodboardDetails = lazy(() => import("../pages/MoodboardDetails"));
const AdminMoodboards = lazy(() => import("../pages/AdminMoodboards"));
const AdminMoodboardDetail = lazy(() => import("../pages/AdminMoodboardDetail"));
const DecorationBoard = lazy(() => import("../pages/DecorationBoard"));
const DecorationDetails = lazy(() => import("../pages/DecorationDetails"));
const DecorationBooking = lazy(() => import("../pages/DecorationBooking"));
const AdminDecorationBookings = lazy(() => import("../pages/AdminDecorationBookings"));

function RouteLoading() {
  return (
    <div className="route-loader" role="status" aria-live="polite">
      <span className="route-loader-ring" aria-hidden="true" />
      <span>Loading…</span>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoading />}>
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
    </Suspense>
  );
}
