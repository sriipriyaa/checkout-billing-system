export default function Header() {
  return (
    <header className="header">
      <div className="header__content">
        <div>
          <p className="eyebrow">Case Study Assignment</p>
          <h1>Checkout Billing System</h1>
          <p className="header__subtitle">
            Build your cart, apply offers, add tax, and view the final bill.
          </p>
        </div>
        <div className="header__badge" aria-label="Status: Ready">
          Ready
        </div>
      </div>
    </header>
  );
}
