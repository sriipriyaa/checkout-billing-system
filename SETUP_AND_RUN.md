# How to Run — Checkout Billing System

Follow these steps in order to run the application on your computer.

---

## Step 1: Check prerequisites

You need **Node.js** installed.

1. Open **Command Prompt** or **PowerShell**.
2. Run:

   ```bash
   node --version
   npm --version
   ```

3. You should see version numbers (Node.js **18 or higher** recommended).

If Node.js is not installed, download it from:  
https://nodejs.org/

---

## Step 2: Open the project folder

1. Extract the zip file (if you received one).
2. Open a terminal in the project folder (`checkout-billing-system` / `New folder`).

   **Option A — File Explorer**
   - Go to the project folder.
   - Click the address bar, type `cmd` or `powershell`, and press Enter.

   **Option B — Terminal**
   - Run:

     ```bash
     cd "path\to\your\project\folder"
     ```

---

## Step 3: Install dependencies

In the project folder, run:

```bash
npm install
```

Wait until it finishes. You should see a `node_modules` folder created.

---

## Step 4: Start the application

Run:

```bash
npm run dev
```

You should see output similar to:

```text
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

---

## Step 5: Open in browser

1. Open **Chrome**, **Edge**, or **Firefox**.
2. Go to: **http://localhost:5173**
3. The Checkout Billing System should load.

---

## Step 6: Use the application

1. Enter an **item name**, **unit price (₹)**, and **quantity**.
2. Click **Add to cart**.
3. Add more items if needed.
4. View the **Final Bill** panel on the right:
   - Subtotal
   - Discount (10% off when subtotal ≥ ₹1,000)
   - GST (18%)
   - Grand total
5. Remove items with **×** or click **Clear cart** to reset.

---

## Step 7: Stop the application

In the terminal where the app is running, press:

```text
Ctrl + C
```

---

## Optional commands

| Command | Purpose |
|---------|---------|
| `npm test` | Run unit tests for billing logic |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

### Preview production build

```bash
npm run build
npm run preview
```

Then open the URL shown in the terminal (usually `http://localhost:4173`).

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `'node' is not recognized` | Install Node.js and restart the terminal |
| `npm install` fails | Check internet connection; try again |
| Port 5173 already in use | Close other Vite/React apps or restart your computer |
| Blank page in browser | Confirm terminal shows `ready`; use `http://localhost:5173` exactly |

---

## Quick reference (copy-paste)

```bash
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.
