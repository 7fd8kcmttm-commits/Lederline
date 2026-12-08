import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="wordmark" href="#top">
          <Logo />
          Ledgerline
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="#how-it-works">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-primary" href="#capture-hero">
          Get my free reconciliation
        </a>
      </div>
    </header>
  );
}
