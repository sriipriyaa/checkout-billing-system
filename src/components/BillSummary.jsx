import { BILLING_CONFIG, formatCurrency } from "../services/billing.js";

export default function BillSummary({ bill, itemCount }) {
  const taxPercent = Math.round(BILLING_CONFIG.taxRate * 100);

  return (
    <div className="bill-summary">
      <div className="panel__header">
        <h2 id="bill-heading">Final Bill</h2>
        <p>
          {itemCount === 0
            ? "Add items to preview totals."
            : `${itemCount} item${itemCount === 1 ? "" : "s"} in cart`}
        </p>
      </div>

      <div className="offer-banner">
        <strong>{BILLING_CONFIG.offer.label}</strong>
        <span>{BILLING_CONFIG.offer.description}</span>
        <span className="offer-banner__status">
          {bill.offerApplied ? "Applied" : "Not yet applied"}
        </span>
      </div>

      <dl className="bill-lines">
        <div className="bill-line">
          <dt>Subtotal</dt>
          <dd>{formatCurrency(bill.subtotal)}</dd>
        </div>

        <div className={`bill-line ${bill.offerApplied ? "bill-line--savings" : ""}`}>
          <dt>
            Discount
            {bill.offerApplied && (
              <span className="bill-line__hint">({bill.offerLabel})</span>
            )}
          </dt>
          <dd>{bill.offerApplied ? `−${formatCurrency(bill.discount)}` : "—"}</dd>
        </div>

        <div className="bill-line">
          <dt>Taxable amount</dt>
          <dd>{formatCurrency(bill.taxableAmount)}</dd>
        </div>

        <div className="bill-line">
          <dt>GST ({taxPercent}%)</dt>
          <dd>{formatCurrency(bill.tax)}</dd>
        </div>
      </dl>

      <div className="bill-total" aria-live="polite">
        <span>Grand total</span>
        <strong>{formatCurrency(bill.grandTotal)}</strong>
      </div>

      {itemCount > 0 && (
        <p className="bill-footnote">
          Tax is calculated on the amount after discounts.
        </p>
      )}
    </div>
  );
}
