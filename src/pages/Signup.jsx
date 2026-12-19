import FeatureNotice from "../components/common/FeatureNotice";

export default function Signup() {
  return (
    <FeatureNotice
      label="Happen Account"
      title="Create Account"
      tone="var(--pastel-blush)"
      intro="Account registration is coming soon for this frontend demo — every feature below already works without one."
      worksNow={[
        "Browse the full event catalogue across six categories",
        "Save events to a local bookmark list",
        "Estimate event budgets and download the PDF"
      ]}
      comingSoon={[
        "One-tap registration with email",
        "Synced bookmarks across devices",
        "Early access to new event showcases"
      ]}
      actions={[
        { to: "/", label: "Back to Home", primary: true },
        { to: "/login", label: "Login" }
      ]}
    />
  );
}
