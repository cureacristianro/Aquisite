# Aquisite — E-Commerce Platform

A modern, full-stack e-commerce platform built with **React** (client) and **Express + MongoDB** (server). Based on the Aquisite business process model described in the project documentation — simplified from an auction system to a clean **direct-buy** marketplace.

---

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React 18, React Router, Axios, react-cookie |
| Backend  | Node.js, Express                  |
| Database | MongoDB (MongoDB Atlas)           |
| Auth     | JWT + bcrypt                      |
| Fonts    | Syne (headings) + DM Sans (body)  |

---

## Features

- 🔐 **Auth** — Sign up / log in with email & password (JWT, cookies)
- 🛍️ **Marketplace** — Browse all products with search + category filters
- 📦 **Product listings** — Add, edit, delete your own products with stock management
- 💳 **Direct buy** — Buy any in-stock product instantly (quantity selector, stock decrements)
- 📋 **Order history** — Track all your purchases in My Orders
- 👤 **Profile** — Update name, address, phone, bio, avatar
- 🌑 **Dark theme** — Luxury dark UI with gold accents

---

## Project Structure

```
aquisite/
├── server/
│   ├── index.js          # Express API (auth, products, orders)
│   └── package.json
└── client/
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── index.css      # Global design system (CSS variables, components)
        ├── index.js
        ├── components/
        │   ├── AuthModal.js
        │   ├── Nav.js
        │   └── ProductCard.js
        └── pages/
            ├── Home.js            # Landing page
            ├── Dashboard.js       # Shop / marketplace
            ├── ProductDetails.js  # Product page + buy
            ├── AddProduct.js      # List a new product
            ├── EditProduct.js     # Edit your listing
            ├── MyProducts.js      # Your listings
            ├── MyOrders.js        # Purchase history
            ├── Profile.js         # Profile setup
            └── CheckoutSuccess.js
```

---

## Setup

### 1. MongoDB

Create a free cluster at [MongoDB Atlas](https://cloud.mongodb.com). In `server/index.js`, replace the `uri` variable with your connection string.  
The app uses a database named **`aquisite`** with collections: `users` and `orders`.

### 2. Server

```bash
cd server
npm install
node index.js        # or: npx nodemon index.js
# → runs on http://localhost:8000
```

### 3. Client

```bash
cd client
npm install
npm start
# → runs on http://localhost:3000
```

---

## API Endpoints

| Method | Path            | Description                    |
|--------|-----------------|--------------------------------|
| POST   | /signup         | Register new user              |
| POST   | /login          | Log in                         |
| POST   | /logout         | Log out                        |
| GET    | /user           | Get user by ID                 |
| PUT    | /user           | Update user profile            |
| GET    | /products       | Get all products               |
| GET    | /product        | Get single product by ID       |
| POST   | /product        | Add a new product              |
| PUT    | /product        | Update a product               |
| DELETE | /product        | Delete a product               |
| GET    | /my-products    | Get current user's products    |
| POST   | /buy            | Purchase a product             |
| GET    | /my-orders      | Get current user's orders      |
| GET    | /top-sellers    | Top 3 sellers by listing count |

---

## Design System

The UI uses a custom CSS design system defined in `index.css` via CSS variables:

```css
--bg: #0b0f1a          /* deep navy background */
--accent: #e8c76d      /* gold accent */
--surface: #131829     /* card/surface color */
--text: #f0f2f8        /* primary text */
--text-muted: #7a8299  /* secondary text */
```

Font pairing: **Syne** (display/headings) + **DM Sans** (body). Both loaded from Google Fonts.
