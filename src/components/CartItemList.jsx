import { formatCurrency } from "../services/billing.js";

export default function CartItemList({ items, onRemoveItem }) {
  if (items.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>Your cart is empty.</p>
        <span>Add at least one item to generate a bill.</span>
      </div>
    );
  }

  return (
    <div className="cart-list">
      <div className="cart-list__header" aria-hidden="true">
        <span>Item</span>
        <span>Qty</span>
        <span>Line total</span>
        <span />
      </div>

      <ul className="cart-list__items">
        {items.map((item) => (
          <li key={item.id} className="cart-row">
            <div className="cart-row__name">
              <strong>{item.name}</strong>
              <span>{formatCurrency(item.price)} each</span>
            </div>
            <div className="cart-row__qty">{item.quantity}</div>
            <div className="cart-row__total">
              {formatCurrency(item.price * item.quantity)}
            </div>
            <button
              type="button"
              className="button button--icon"
              onClick={() => onRemoveItem(item.id)}
              aria-label={`Remove ${item.name} from cart`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
