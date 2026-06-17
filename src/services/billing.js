export const BILLING_CONFIG = {
  currency: "INR",
  currencySymbol: "₹",
  taxRate: 0.18,
  offer: {
    id: "BULK_SAVE",
    label: "Bulk Save",
    description: "10% off when cart subtotal is ₹1,000 or more",
    minSubtotal: 1000,
    discountPercent: 10,
  },
};

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: BILLING_CONFIG.currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

export function calculateLineTotal(price, quantity) {
  return roundMoney(price * quantity);
}

export function calculateBill(items) {
  const lineItems = items.map((item) => ({
    ...item,
    lineTotal: calculateLineTotal(item.price, item.quantity),
  }));

  const subtotal = roundMoney(
    lineItems.reduce((sum, item) => sum + item.lineTotal, 0)
  );

  const { offer } = BILLING_CONFIG;
  const offerApplied = subtotal >= offer.minSubtotal;
  const discount = offerApplied
    ? roundMoney(subtotal * (offer.discountPercent / 100))
    : 0;

  const taxableAmount = roundMoney(subtotal - discount);
  const tax = roundMoney(taxableAmount * BILLING_CONFIG.taxRate);
  const grandTotal = roundMoney(taxableAmount + tax);

  return {
    lineItems,
    subtotal,
    offerApplied,
    offerLabel: offerApplied ? offer.label : null,
    offerDescription: offer.description,
    discount,
    taxableAmount,
    taxRate: BILLING_CONFIG.taxRate,
    tax,
    grandTotal,
  };
}

export function validateCartItem({ name, price, quantity }) {
  const errors = {};

  const trimmedName = name?.trim() ?? "";
  if (!trimmedName) {
    errors.name = "Item name is required.";
  } else if (trimmedName.length < 2) {
    errors.name = "Item name must be at least 2 characters.";
  } else if (trimmedName.length > 80) {
    errors.name = "Item name cannot exceed 80 characters.";
  }

  const parsedPrice = Number(price);
  if (price === "" || price === null || price === undefined) {
    errors.price = "Price is required.";
  } else if (Number.isNaN(parsedPrice)) {
    errors.price = "Price must be a valid number.";
  } else if (parsedPrice <= 0) {
    errors.price = "Price must be greater than zero.";
  } else if (parsedPrice > 1_000_000) {
    errors.price = "Price cannot exceed ₹10,00,000.";
  }

  const parsedQuantity = Number(quantity);
  if (quantity === "" || quantity === null || quantity === undefined) {
    errors.quantity = "Quantity is required.";
  } else if (!Number.isInteger(parsedQuantity)) {
    errors.quantity = "Quantity must be a whole number.";
  } else if (parsedQuantity < 1) {
    errors.quantity = "Quantity must be at least 1.";
  } else if (parsedQuantity > 999) {
    errors.quantity = "Quantity cannot exceed 999.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    values: {
      name: trimmedName,
      price: roundMoney(parsedPrice),
      quantity: parsedQuantity,
    },
  };
}

export function createCartItem({ name, price, quantity }) {
  return {
    id: crypto.randomUUID(),
    name,
    price,
    quantity,
  };
}
