export function Logo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Protective medical shield base */}
      <path
        d="M20 3L6 8.6V18.8C6 27.9 11.98 35.85 20 38C28.02 35.85 34 27.9 34 18.8V8.6L20 3Z"
        fill="#0B2545"
      />
      {/* Inner light-blue clinical shield border */}
      <path
        d="M20 6.2L9.2 10.55V18.8C9.2 26.25 13.84 32.72 20 34.65C26.16 32.72 30.8 26.25 30.8 18.8V10.55L20 6.2Z"
        fill="#EFF6FF"
      />
      {/* Precision medical cross in dark blue */}
      <rect x="17.8" y="12.5" width="4.4" height="13.5" rx="1.2" fill="#0B2545" />
      <rect x="13.25" y="17.05" width="13.5" height="4.4" rx="1.2" fill="#0B2545" />
      {/* Food-safety awareness leaf arc in medical azure */}
      <path
        d="M20 29.8C24.2 29.8 27.6 26.5 28 22.3C24.6 22.6 21.8 24.8 20.6 27.8C20.3 28.4 20.1 29.1 20 29.8Z"
        fill="#2563EB"
      />
    </svg>
  );
}
