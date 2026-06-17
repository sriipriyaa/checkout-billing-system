import { useState } from "react";
import { validateCartItem } from "../services/billing.js";

const EMPTY_FORM = {
  name: "",
  price: "",
  quantity: "1",
};

export default function CartItemForm({ onAddItem }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));

    if (submitAttempted) {
      const validation = validateCartItem({ ...form, [name]: value });
      setErrors(validation.errors);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitAttempted(true);

    const validation = validateCartItem(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    onAddItem(validation.values);
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitAttempted(false);
  }

  return (
    <form className="item-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="field">
          <span>Item name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Mouse"
            autoComplete="off"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <span id="name-error" className="field__error" role="alert">
              {errors.name}
            </span>
          )}
        </label>

        <label className="field">
          <span>Unit price (₹)</span>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
            aria-invalid={Boolean(errors.price)}
            aria-describedby={errors.price ? "price-error" : undefined}
          />
          {errors.price && (
            <span id="price-error" className="field__error" role="alert">
              {errors.price}
            </span>
          )}
        </label>

        <label className="field">
          <span>Quantity</span>
          <input
            type="number"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            min="1"
            step="1"
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={errors.quantity ? "quantity-error" : undefined}
          />
          {errors.quantity && (
            <span id="quantity-error" className="field__error" role="alert">
              {errors.quantity}
            </span>
          )}
        </label>
      </div>

      <button type="submit" className="button button--primary">
        Add to cart
      </button>
    </form>
  );
}
