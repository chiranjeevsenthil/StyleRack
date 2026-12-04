# StyleRack — Modern Online Clothing Showcase

StyleRack is a responsive, modern fashion e-commerce showcase built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, **Google Fonts**, and **Local Storage**. Designed for a clean luxury-minimalist aesthetic in obsidian black, pure ivory, warm beige, and subtle bronze accents, it works immediately by opening `index.html` in any modern web browser without a backend server.

---

## Problem Statement

Design and build an online clothing display page named **StyleRack** that fulfills the following core requirements:

1. Display clothing collections using semantic HTML `<figure>` and `<figcaption>` elements.
2. Add items to a shopping cart using JavaScript arrays, objects, and DOM manipulation.
3. Calculate and display the total cost in real time as items, quantities, or coupons change.
4. Provide polished CSS hover effects, responsive layouts, and modern styling.
5. Prepare the complete project for GitHub submission using Git.

---

## Features Implemented

### Core & Mandatory Features
- **Semantic Product Cards (`<figure>` & `<figcaption>`):** 27 curated clothing products across Men, Women, and Kids collections, each featuring product imagery, fallback image protection, discount badges, ratings, original & discounted pricing, size pills, wishlist toggle, Quick View trigger, and Add to Cart action.
- **Interactive Shopping Cart (Arrays + Objects + DOM + Local Storage):**
  - Slide-out shopping bag drawer with thumbnail, selected size badge, unit price, and line total.
  - Same product + same size increments quantity; same product + different size adds a separate line item.
  - Quantity `+` / `-` controls with strict invalid-quantity guards (`1` to `99`), individual remove buttons, and Clear Bag option.
  - Real-time Subtotal, Coupon Discount, Shipping estimate, and Final Total updates.
  - Friendly empty-cart view and live cart count badge in the navigation bar.
  - Persists cart contents across page refreshes via `localStorage`.

### Collections, Search & Filtering
- **Dedicated Collection Sections:**
  - **Men:** Casual Shirts, T-Shirts, Jeans, Jackets, Formal Wear
  - **Women:** Dresses, Tops, Jeans, Kurtis, Ethnic Wear
  - **Kids:** T-Shirts, Dresses, Casual Wear, Party Wear
- **Dynamic Search & Multi-Category Filtering:**
  - Instant search by product name, category, clothing type, or description (plus expandable header search bar).
  - Filter pills for `All`, `Men`, `Women`, `Kids`, `Casual`, `Formal`, `Traditional`, and `Sportswear`.
  - Sorting by Featured, Price (Low–High / High–Low), Top Rated, and Biggest Savings.

### E-Commerce Enhancements
- **Size Selection (`S`, `M`, `L`, `XL`, `XXL`):** Required before adding items to the cart, with visual feedback if omitted and interactive **Size Guide** modal for Men, Women, and Kids.
- **Discount & Coupon System:** Special Offers section with copyable & one-click promo codes:
  - `STYLE10` — **10% OFF**
  - `WELCOME15` — **15% OFF**
  - Clear validation feedback for valid and invalid codes.
- **Wishlist Drawer:** Save favorite garments, choose sizes, remove items, or move items directly to the cart (persisted in `localStorage`).
- **Product Quick View Modal:** Large preview image, full garment description, ratings, size selection, wishlist toggle, and Add to Cart.
- **Recently Viewed Products:** Automatically tracks recently inspected products via Quick View in `localStorage`.
- **Dark & Light Mode:** Persistent theme toggle with smooth variable transitions.
- **Validated Contact Form:** Client-side validation for Name, Email, and Message with inline errors and clear demo confirmation feedback.
- **UX Polish:** Smooth scrolling, toast notifications, back-to-top button, mobile slide-out navigation drawer, and initial reveal animation.

---

## Technologies Used

- **HTML5** (Semantic layout, `<figure>`, `<figcaption>`, ARIA attributes)
- **CSS3** (Custom properties, CSS Grid, Flexbox, Dark/Light theming, transitions & animations)
- **Vanilla JavaScript (ES6+)** (State management with arrays/objects, DOM manipulation, `localStorage`)
- **Google Fonts** (`Cormorant Garamond` & `Plus Jakarta Sans`)

---

## Project Folder Structure

```text
StyleRack/
│
├── index.html                  # Main application markup
│
├── css/
│   └── style.css               # Responsive styles, Dark/Light theme, animations
│
├── js/
│   └── script.js               # Catalog data, cart, wishlist, coupons, modals & validation
│
├── assets/
│   ├── images/
│   │   ├── hero-banner.jpg
│   │   ├── about-atelier.jpg
│   │   ├── fallback-garment.svg
│   │   └── products/           # 27 local product images
│   └── icons/
│       └── favicon.svg
│
├── README.md
└── .gitignore
```

---

## How to Run Locally

1. Download or clone this repository.
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari) — no server or build step required.

---

## Screenshots

> Add screenshots of the Homepage Hero, Collections Grid, Quick View Modal, Shopping Bag Drawer, and Dark Mode after capturing your local preview.

---

## Future Enhancements

- User authentication and saved order history synced with a cloud backend.
- Multi-currency switcher and live inventory stock indicators.
- Payment gateway integration for live checkout processing.
- Outfit lookbook builder ("Shop the Complete Look").
