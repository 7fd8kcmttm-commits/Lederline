export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ledgerline"
    >
      <path
        d="M4.5 3H19.5V8.4a2.6 2.6 0 0 0 0 5.2V21H4.5V13.6a2.6 2.6 0 0 0 0-5.2V3Z"
        stroke="var(--text)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 8.2H16.5M7.5 11.4H14.5M7.5 14.6H12.5"
        stroke="var(--text)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M8 16.6L11.2 19.8L17.2 13.2"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
