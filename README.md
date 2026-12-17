# Family Grocery List

A simple, mobile-friendly grocery list web app for families. Add items with a
quantity and category, note who added them, and check them off as you shop.

## Features

- Add items with quantity, category, and your name
- Categories: vegetables, fruit, meat & fish, dairy & eggs, rice & dry goods,
  drinks, household, and more
- Check off items as they are bought, with a live "still to buy" summary
- Filter by all / still needed / bought, and clear bought items in one tap
- Quantity controls (+ / −) on every item
- The list is saved in the browser (`localStorage`), so it is still there
  when you come back

## Tech

Plain HTML, CSS, and JavaScript — no frameworks, no build step.

- `index.html` — page structure
- `styles.css` — styling
- `app.js` — list logic and browser storage

## Run it

Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
```
