import FeatureNotice from "../components/common/FeatureNotice";
import MyDecorationBookings from "../components/decoration/MyDecorationBookings";

export default function Dashboard() {
  return (
    <>
      {/* Live decoration bookings (visible when signed in) */}
      <div className="page-top-offset">
        <MyDecorationBookings />
      </div>

      <FeatureNotice
        label="Account"
        title="Dashboard"
        tone="var(--pastel-butter)"
        intro="Your personal hub for bookings, tickets and saved moments is coming soon — everything listed below already works today, no sign-in required."
        worksNow={[
          "Browse all curated events by category with live search",
          "Bookmark events — saved locally in this browser",
          "Build a full event estimate and download it as a PDF"
        ]}
        comingSoon={[
          "Unified overview of upcoming bookings and tickets",
          "Saved estimates and past event plans",
          "Personalised recommendations across categories"
        ]}
        actions={[
          { to: "/events", label: "Explore Events", primary: true },
          { to: "/saved-events", label: "Saved Events" },
          { to: "/plan-event", label: "Plan an Event" }
        ]}
      />
    </>
  );
}
