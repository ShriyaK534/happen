export default function BrandMark({ size = 26, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3.5C19.6 8.2 21.8 10.2 26.8 9.2C24.2 13.5 24.4 16.5 28.8 19.6C23.8 20.5 21.6 22.8 22.2 27.8C18.8 24.2 16 24.2 12.6 27.8C13.2 22.8 11 20.5 6 19.6C10.4 16.5 10.6 13.5 8 9.2C13 10.2 15.2 8.2 18 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="17.5" r="2.1" fill="currentColor" />
    </svg>
  );
}
