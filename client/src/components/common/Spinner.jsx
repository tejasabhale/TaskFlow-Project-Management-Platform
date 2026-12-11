/**
 * Crisp, GPU-composited SVG ring spinner.
 * Inherits `currentColor` so it works cleanly inside buttons, badges, and inline notices.
 */
function Spinner({ size = 16, strokeWidth = 2.25, className = "", label }) {
  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`tf-spinner shrink-0 ${className}`}
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth={strokeWidth}
      />
      <path
        d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );

  if (!label) {
    return svg;
  }

  return (
    <span
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-2"
    >
      {svg}
      <span className="sr-only">{label}</span>
    </span>
  );
}

export default Spinner;
