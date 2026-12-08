export default function WatchEmblem({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="16" cy="16" r="7.5" stroke="#38BDF8" strokeWidth="1.2" />
      <line
        x1="16"
        y1="16"
        x2="16"
        y2="10.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <line
        x1="16"
        y1="16"
        x2="20.5"
        y2="18.2"
        stroke="#38BDF8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}
