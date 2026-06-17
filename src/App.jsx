import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import CartItemForm from "./components/CartItemForm.jsx";
import CartItemList from "./components/CartItemList.jsx";
import BillSummary from "./components/BillSummary.jsx";
import { calculateBill, createCartItem } from "./services/billing.js";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [formKey, setFormKey] = useState(0);

  const bill = useMemo(() => calculateBill(items), [items]);

  function handleAddItem(values) {
    setItems((current) => [...current, createCartItem(values)]);
    setFormKey((key) => key + 1);
  }

  function handleRemoveItem(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function handleClearCart() {
    setItems([]);
    setFormKey((key) => key + 1);
  }

  return (
    <div className="app">
      <Header />
      <main className="layout">
        <section className="panel panel--cart" aria-labelledby="cart-heading">
          <div className="panel__header">
            <h2 id="cart-heading">Shopping Cart</h2>
            <p>Add items with name, unit price, and quantity.</p>
          </div>

          <CartItemForm key={formKey} onAddItem={handleAddItem} />
          <CartItemList items={items} onRemoveItem={handleRemoveItem} />

          {items.length > 0 && (
            <button
              type="button"
              className="button button--ghost"
              onClick={handleClearCart}
            >
              Clear cart
            </button>
          )}
        </section>

        <section className="panel panel--bill" aria-labelledby="bill-heading">
          <BillSummary bill={bill} itemCount={items.length} />
        </section>
      </main>
    </div>
  );
}

export default App;
