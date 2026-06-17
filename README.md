# Checkout Billing System

A React-based checkout billing application for the case study assignment. Add items to a cart, calculate subtotals, apply a promotional offer, add tax, and view the final bill in real time.

## Technology Stack

- **React 19** — UI components and state management
- **JavaScript (ES modules)** — application logic
- **Vite** — development server and production build
- **Vitest** — unit tests for billing logic

## Features

- Add cart items with **name**, **unit price**, and **quantity**
- Remove items or clear the entire cart
- Calculate **subtotal** automatically
- Apply **Bulk Save** offer: **10% off** when subtotal is **₹1,000 or more**
- Add **18% GST** on the amount after discount
- Display a clear **final bill** breakdown
- Form validation with helpful error messages

## Prerequisites

- [Node.js](https://nodejs.org/) **18+** (Node 20+ recommended)
- npm (comes with Node.js)

## Setup and Run

1. **Clone or download** this repository and open the project folder.

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Other Commands

```bash
# Run unit tests
npm test

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
src/
├── App.jsx                 # Main layout and cart state
├── components/
│   ├── Header.jsx
│   ├── CartItemForm.jsx    # Add-item form with validation
│   ├── CartItemList.jsx    # Cart table
│   └── BillSummary.jsx     # Offer, tax, and final bill
└── services/
    ├── billing.js          # Pure billing + validation logic
    └── billing.test.js     # Unit tests
```

## Assumptions

1. **Currency** is Indian Rupees (**INR / ₹**).
2. **Offer rule:** 10% discount applies when cart subtotal reaches ₹1,000 or more.
3. **Tax rule:** 18% GST is applied on the taxable amount **after** discount.
4. **Quantity** must be a positive whole number (integers only).
5. **Price** must be greater than zero and supports up to two decimal places.
6. Data is stored **in memory only** (no database or persistence between page refreshes).
7. The app is a **single-page frontend**; no backend API is required for this assignment.

## Example Bill Flow

| Step | Example |
|------|---------|
| Item added | Headphones — ₹1,200 × 1 |
| Subtotal | ₹1,200.00 |
| Offer (10%) | −₹120.00 |
| Taxable amount | ₹1,080.00 |
| GST (18%) | ₹194.40 |
| **Grand total** | **₹1,274.40** |

## Billing Logic

All calculations live in `src/services/billing.js` as pure functions, separate from UI code. This keeps the logic easy to test and explain during the interview.
