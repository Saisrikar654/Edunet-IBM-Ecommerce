🛍️ Product Showcase – Simple Online Product Gallery
📌 Problem Statement

Small businesses often struggle with building an online presence because existing e-commerce solutions require complex backends and technical knowledge.

This project solves that by providing a lightweight, easy-to-use product showcase where businesses can:

Display products attractively.

Allow customers to filter and explore items.

View product details in a clean modal.

Add products to a simple shopping cart and proceed to checkout.

No backend is required — the whole system works with HTML, CSS, and JavaScript, making it perfect for small businesses who just need a simple online catalog.

🚀 Features

✅ Responsive product gallery with modern UI
✅ Modal view for product details (title, description, price, image)
✅ Add-to-cart functionality with item quantity updates
✅ Cart page with subtotal, shipping, and grand total
✅ Checkout form with basic payment simulation
✅ LocalStorage support (cart persists across pages)
✅ Fully frontend (no server setup needed)

📂 Project Structure
📦 Product-Showcase
├── index.html        # Home page with product grid & modal
├── cart.html         # Shopping cart page
├── checkout.html     # Checkout form
├── products.js       # Product data (categories, price, description, images)
├── script.js         # Renders product grid & handles modal/cart actions
├── cart.js           # Cart logic (update, remove, totals, checkout summary)
├── style.css         # Styling (dark theme, responsive grid, modals)

🖥️ Demo Flow

Home Page (index.html) – Displays all products in a responsive grid.

Click "View" → Opens modal with product details.

Click "Add to Cart" → Item added to cart (saved in LocalStorage).

Cart Page (cart.html) – Shows items with quantity controls and price calculation.

Update quantity or remove items.

Shipping is automatically applied.

Proceed to Checkout.

Checkout Page (checkout.html) – Simple form for user details & payment.

On successful “Pay Now” → Clears cart and redirects back to home.

📸 Screenshots

<img width="1586" height="802" alt="image" src="https://github.com/user-attachments/assets/90b14e47-d7ad-4b38-b807-2066b8ae5cb6" />


⚙️ How to Run Locally

Clone this repository:

git clone https://github.com/your-username/product-showcase.git


Navigate into the project folder:

cd product-showcase


Open index.html in your browser. That’s it! 🎉

🌐 Deployment

Since it’s fully frontend, you can deploy it easily on:

GitHub Pages

Netlify

Vercel

Just push the repository and publish — no backend needed.

🔮 Future Improvements

Add product filtering by category & tags

Implement search functionality

Integrate real payment gateway (Stripe/PayPal)

Add admin dashboard for managing products

👨‍💻 Author

Built with ❤️ for small businesses needing a simple online showcase solution.

