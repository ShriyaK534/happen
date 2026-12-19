import FeatureNotice from "../components/common/FeatureNotice";

export default function Login() {
  return (
    <FeatureNotice
      label="Happen Account"
      title="Login"
      tone="var(--pastel-lavender)"
      intro="Authentication is coming soon. You can explore events, bookmark favorites, and use Plan an Event without signing in."
      worksNow={[
        "Explore every event category without an account",
        "Bookmark favourites — stored in this browser",
        "Interactive cost estimator with PDF download"
      ]}
      comingSoon={[
        "Email and social sign-in",
        "Cross-device sync of bookmarks and estimates",
        "Order history tied to your account"
      ]}
      actions={[
        { to: "/", label: "Back to Home", primary: true },
        { to: "/signup", label: "Sign Up" }
      ]}
    />
  );
}
