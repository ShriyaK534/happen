import FeatureNotice from "../components/common/FeatureNotice";

export default function MyBookings() {
  return (
    <FeatureNotice
      label="Account"
      title="My Bookings"
      tone="var(--pastel-sky)"
      intro="Booking history and reservation details will live here. Until then, every event on HAPPEN can be explored and estimated in full."
      worksNow={[
        "Explore all categories — Weddings, Birthdays, Corporate and more",
        "Open any event for venue, schedule, food and entertainment details",
        "Run the interactive cost estimator with instant totals"
      ]}
      comingSoon={[
        "Reservation history with booking status",
        "Cancellation and rebooking flows",
        "Email reminders before each event"
      ]}
      actions={[
        { to: "/events", label: "Explore Events", primary: true },
        { to: "/plan-event", label: "Plan an Event" }
      ]}
    />
  );
}
