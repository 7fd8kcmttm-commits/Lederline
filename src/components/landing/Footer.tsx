import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="wordmark" style={{ fontSize: 18 }}>
          <Logo size={22} />
          Ledgerline
        </span>
        <span className="small muted">© 2026 Ledgerline. Founding users, first.</span>
      </div>
    </footer>
  );
}
