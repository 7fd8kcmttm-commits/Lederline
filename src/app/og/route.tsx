import { ImageResponse } from "next/og";
import { tokens as t } from "@/lib/tokens";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: t.bg,
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 6,
              border: `3px solid ${t.accent}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: t.accent,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            ✓
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: t.text }}>
            Ledgerline
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 62,
            fontWeight: 700,
            lineHeight: 1.12,
            color: t.text,
            maxWidth: 900,
          }}
        >
          Your AI says resolved. Your refund log says otherwise.
        </div>

        <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              border: `1px solid ${t.border}`,
              background: t.surface,
              borderRadius: 6,
              padding: 20,
              fontSize: 20,
              color: t.muted,
            }}
          >
            Vendor dashboard · cost per resolution
            <span style={{ color: t.text, fontWeight: 700 }}>$1.05</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              border: `2px solid ${t.accent}`,
              background: t.surface,
              borderRadius: 6,
              padding: 20,
              fontSize: 20,
              color: t.muted,
            }}
          >
            Reconciled · true cost per completed issue
            <span style={{ color: t.accent, fontWeight: 700, fontSize: 34 }}>
              $1.79
            </span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
