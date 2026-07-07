# Cartly — E-Commerce Product Catalog

A responsive front-end e-commerce product catalog built using **vanilla HTML, CSS, and JavaScript** — no frameworks, no libraries. Includes live search, category filtering, and a fully functional shopping cart with persistent storage.

**Live Demo:** [https://cartly-catalog-433053.netlify.app/] 

---

## Features

- **Product Grid** — Dynamically rendered from a JSON-style data array
- **Live Search** — Instant filtering as the user types
- **Category Filter** — Filter products by Electronics, Fashion, Home & Living, Beauty
- **Shopping Cart** — Add to cart, increase/decrease quantity, remove items
- **Persistent Cart** — Cart state is saved using `localStorage`, so it survives page refreshes
- **Responsive Design** — Works across mobile, tablet, and desktop screens

## Tech Stack

- HTML5
- CSS3 (Flexbox & Grid)
- JavaScript (ES6+) — DOM Manipulation, Event Delegation, LocalStorage API

## How It Works

1. Product data is stored as a JavaScript array of objects (simulating a JSON API response)
2. Search and category filters use array methods (`.filter()`) to dynamically update the visible product grid
3. Adding a product pushes it into a `cart` array; quantity and total price update in real time
4. Cart data is serialized with `JSON.stringify()` and saved to `localStorage` on every change, then restored with `JSON.parse()` on page load

## Running Locally

No build steps or dependencies required.

```bash
git clone https://github.com/your-username/ecommerce-catalog.git
cd ecommerce-catalog
```

Then simply open `index.html` in your browser.

## Project Structure

```
ecommerce-catalog/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Author

Shivam Jha
