import FeatureNotice from "../components/common/FeatureNotice";

export default function MyTickets() {
  return (
    <FeatureNotice
      label="Account"
      title="My Tickets"
      tone="var(--pastel-lilac)"
      intro="Your tickets and QR entry codes will appear here after a booking. Right now you can preview every ticket tier an event offers."
      worksNow={[
        "See ticket tiers, prices and benefits on every event page",
        "Save events to revisit their ticket options later",
        "Estimate per-guest costs before you commit"
      ]}
      comingSoon={[
        "QR codes for on-site entry",
        "Transferable tickets for guests",
        "Tier upgrades and add-ons after purchase"
      ]}
      actions={[
        { to: "/events", label: "Explore Events", primary: true },
        { to: "/saved-events", label: "Saved Events" }
      ]}
    />
  );
}
