Stripe Navbar Clone – React + Vite + Custom CSS

A pixel-perfect recreation of the Stripe.com mega-menu navbar built using React, Vite, JavaScript, Custom CSS, and lucide-react icons.

This project reproduces the desktop & mobile behaviour of Stripe’s highly polished, production-grade navigation UI — including the mega-menu under Solutions, mobile slide-in menu, hover interactions, animations, and responsive layout.

🚀 Live Demo

🔗 Deployed on Vercel
👉 (add your deployed link here)

📂 Tech Stack

React (JavaScript)

Vite

Custom CSS (no UI libraries)

lucide-react (for icons)

SVG Assets

🎯 Features
✅ Desktop Navbar

Gradient Stripe-style navbar

Logo on left, menu items center, CTA buttons on right

Hover on Solutions → opens Mega Menu

Smooth fade/slide animation

Arrow rotation on hover

Fully clickable mega-menu (never closes when inside)

✅ Mega Menu (Solutions)

Stripe-accurate layout

4 structured sections:

By Stage

By Use Case

By Industry

Ecosystem

Icons + Labels inside a 2-column grid

Clean spacing, dividers, shadow

Matches Stripe’s behaviour

✅ Mobile Navigation

Slide-in drawer menu

Hamburger icon

Tap on “Solutions” → sub-menu screen

Back button in sub-menu

Sticky footer with Sign in + Contact Sales

Fully responsive

✅ Polish

Smooth animations

Perfect alignment

Keyboard accessible (Enter, Space, Escape)

No libraries for navbar UI (fully custom)

SVG Logo included

No 404 errors on refresh (Vercel rewrite)
```
📁 Folder Structure
src/
│
├── assets/
│   └── logo.svg
│
├── components/
│   └── Navbar/
│       ├── Navbar.jsx
│       ├── MegaMenu.jsx
│       ├── MobileMenu.jsx
│       └── IconMapper.jsx
│
├── data/
│   └── navbarData.js
│
├── styles/
│   ├── navbar.css
│   ├── megamenu.css
│   └── mobile.css
│
├── App.jsx
└── main.jsx
```

⚙ Setup Instructions
⿡ Clone the repository
git clone <your-repo-link>
cd stripe-navbar

⿢ Install dependencies
npm install

⿣ Run dev server
npm run dev