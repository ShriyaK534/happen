import FeatureNotice from "../components/common/FeatureNotice";

export default function Profile() {
  return (
    <FeatureNotice
      label="Account"
      title="Profile"
      tone="var(--pastel-lime)"
      intro="Profile editing and notification preferences are on the way. Your browser already remembers what matters — bookmarks and saved estimates stay on this device."
      worksNow={[
        "Bookmarks stored locally — no account or tracking",
        "Category preferences explored through dynamic filters",
        "Downloadable event estimates that reflect your choices"
      ]}
      comingSoon={[
        "Display name, email and avatar editing",
        "City and category preferences",
        "Notification settings for saved events"
      ]}
      actions={[
        { to: "/saved-events", label: "Saved Events", primary: true },
        { to: "/events", label: "Explore Events" }
      ]}
    />
  );
}
