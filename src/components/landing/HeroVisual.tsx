const LEFT = [
  ["Tickets handled", "6,200"],
  ["Marked resolved", "4,400 (71%)"],
  ["Implied cost/close", "$1.05"],
];

const RIGHT = [
  ["Repeat contacts", "912"],
  ["Post-close refunds", "167"],
  ["Human rework", "$1,630"],
  ["Genuinely complete", "3,488"],
];

export function HeroVisual() {
  return (
    <svg
      viewBox="0 0 520 620"
      width="100%"
      role="img"
      aria-label="A printed one-page reconciliation report with two columns of figures, a bold green $1.79 total circled at the bottom, and a red $4,620 invoice figure struck through mid-page."
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="30"
        y="18"
        width="460"
        height="584"
        rx="6"
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth="1"
      />

      {/* masthead */}
      <text
        x="58"
        y="62"
        fontFamily="var(--font-heading)"
        fontSize="17"
        fontWeight="600"
        fill="var(--text)"
      >
        Ledgerline
      </text>
      <text
        x="462"
        y="62"
        textAnchor="end"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fill="var(--muted)"
      >
        30-DAY RECONCILIATION
      </text>
      <path d="M58 80H462" stroke="var(--text)" strokeWidth="1" />

      {/* column headers */}
      <text
        x="58"
        y="110"
        fontFamily="var(--font-body)"
        fontSize="10"
        letterSpacing="1"
        fill="var(--muted)"
      >
        VENDOR DASHBOARD
      </text>
      <text
        x="282"
        y="110"
        fontFamily="var(--font-body)"
        fontSize="10"
        letterSpacing="1"
        fill="var(--muted)"
      >
        RECONCILIATION
      </text>

      {/* left column */}
      {LEFT.map(([label, value], i) => {
        const y = 146 + i * 44;
        return (
          <g key={label}>
            <text
              x="58"
              y={y}
              fontFamily="var(--font-body)"
              fontSize="12"
              fill="var(--muted)"
            >
              {label}
            </text>
            <text
              x="258"
              y={y}
              textAnchor="end"
              fontFamily="var(--font-mono)"
              fontSize="13"
              fill="var(--text)"
            >
              {value}
            </text>
            <path
              d={`M58 ${y + 18}H258`}
              stroke="var(--border)"
              strokeWidth="1"
            />
          </g>
        );
      })}

      {/* struck-through invoice figure */}
      <text
        x="58"
        y="278"
        fontFamily="var(--font-body)"
        fontSize="12"
        fill="var(--muted)"
      >
        AI software invoice
      </text>
      <text
        x="258"
        y="278"
        textAnchor="end"
        fontFamily="var(--font-mono)"
        fontSize="13"
        fill="var(--danger)"
      >
        $4,620
      </text>
      <path d="M196 274H258" stroke="var(--danger)" strokeWidth="1.4" />
      <path d="M58 296H258" stroke="var(--border)" strokeWidth="1" />

      {/* right column */}
      {RIGHT.map(([label, value], i) => {
        const y = 146 + i * 44;
        const isRed = i === 0 || i === 1;
        return (
          <g key={label}>
            <text
              x="282"
              y={y}
              fontFamily="var(--font-body)"
              fontSize="12"
              fill="var(--muted)"
            >
              {label}
            </text>
            <text
              x="462"
              y={y}
              textAnchor="end"
              fontFamily="var(--font-mono)"
              fontSize="13"
              fill={isRed ? "var(--danger)" : "var(--text)"}
            >
              {value}
            </text>
            <path
              d={`M282 ${y + 18}H462`}
              stroke="var(--border)"
              strokeWidth="1"
            />
          </g>
        );
      })}

      {/* ledger total */}
      <path d="M282 336H462" stroke="var(--border)" strokeWidth="1" />
      <text
        x="282"
        y="378"
        fontFamily="var(--font-body)"
        fontSize="12"
        fill="var(--muted)"
      >
        True cost per completed issue
      </text>
      <text
        x="282"
        y="426"
        fontFamily="var(--font-mono)"
        fontSize="30"
        fill="var(--accent)"
      >
        $1.79
      </text>
      <ellipse
        cx="336"
        cy="414"
        rx="66"
        ry="28"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
        transform="rotate(-4 336 414)"
      />

      {/* footer */}
      <path d="M58 470H462" stroke="var(--accent)" strokeWidth="1.5" />
      <text
        x="58"
        y="498"
        fontFamily="var(--font-body)"
        fontSize="11"
        fill="var(--muted)"
      >
        Reconciled from helpdesk tickets, Shopify refunds, and the AI invoice.
      </text>
      <text
        x="58"
        y="520"
        fontFamily="var(--font-body)"
        fontSize="11"
        fill="var(--danger)"
      >
        $9,840 in post-close refund exposure · $1,630 in uncounted labor
      </text>
    </svg>
  );
}
