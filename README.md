# 🏨 Aurelia Stays — Online Hotel Booking System

A responsive, front-end hotel booking website built with **pure HTML5, CSS3, and vanilla JavaScript** — no frameworks, no build tools, no backend. Designed as a final internship/academic project to demonstrate real-world front-end development skills.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📖 Overview

Aurelia Stays recreates the core experience of a modern hotel booking platform — searching, browsing, filtering, and reserving a room — entirely on the client side. Hotel data is rendered dynamically from a JavaScript array, form input is validated in real time, and bookings/favorites persist across sessions using `localStorage`.

## ✨ Features

### Core Sections
- **Home** — animated hero banner with typing effect, live clock, and animated statistics
- **Hotels** — 6 hotel cards with images, ratings, amenities, pricing, and filters
- **Search System** — search by destination, check-in/check-out dates, and guest count
- **Why Choose Us** — animated feature cards revealed on scroll
- **Gallery** — masonry-style image grid with hover zoom
- **Testimonials** — auto-rotating customer review slider
- **FAQ** — accordion-style expandable questions
- **Booking Form** — fully validated multi-field reservation form with live price summary
- **Contact** — address, phone, email, embedded map, and newsletter signup
- **Footer** — quick links, social icons, and site info

### Premium UI/UX Features
| | | |
|---|---|---|
| ✅ Glassmorphism UI | ✅ Gradient backgrounds | ✅ Floating navbar |
| ✅ Scroll-triggered animations | ✅ Animated statistic counters | ✅ Typing text effect |
| ✅ Live hotel search & filtering | ✅ Price range slider | ✅ Booking summary calculator |
| ✅ Success modal + confetti | ✅ Ripple button effect | ✅ Hover card effects |
| ✅ Image zoom on hover | ✅ Scroll-to-top button | ✅ Sticky navigation |
| ✅ Fully mobile responsive | ✅ Hamburger menu | ✅ Dark mode toggle |
| ✅ Loading screen | ✅ Cursor glow effect | ✅ Offer countdown timer |
| ✅ Live date & time display | ✅ Smooth scrolling | ✅ FAQ accordion |
| ✅ Favorites (saved hotels) | ✅ Booking history via LocalStorage | ✅ Toast notifications |

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, Flexbox, Grid, keyframe animations, glassmorphism
- **JavaScript (Vanilla)** — DOM rendering, form validation, state management, `localStorage`
- **Fonts** — [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) & [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts)

> No React. No Bootstrap. No frameworks.

## 📁 Project Structure

```
HotelBookingSystem/
│
├── index.html          # Main HTML structure
├── style.css            # All styling (theme, layout, animations, responsive rules)
├── script.js             # All interactivity (data, rendering, validation, storage)
│
├── images/               # (optional local image assets)
│
└── README.md
```

## 🚀 Getting Started

No installation or build step required.

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/HotelBookingSystem.git
   cd HotelBookingSystem
   ```
2. **Open it**
   - Double-click `index.html`, or
   - Serve it locally for the best experience:
     ```bash
     npx serve .
     # or
     python3 -m http.server 8000
     ```
3. Visit `http://localhost:8000` (if using a local server) in your browser.

## 🎨 Color Theme

| Role | Color |
|---|---|
| Navy (primary) | `#0B1D33` |
| Deep Navy | `#071120` |
| Gold (accent) | `#C9A24B` |
| Gold Light | `#E8CF8A` |
| Teal | `#10404B` |
| Cream (light bg) | `#F7F3EA` |

## ⚠️ Known Limitations

- Hotel data is hard-coded — there is no real backend, database, or payment gateway
- Bookings are stored only in the current browser's `localStorage` (not synced across devices)
- No user authentication or admin panel

## 🔮 Future Scope

- Connect a real backend (Node.js/Express) with a database (MongoDB/Firebase)
- Integrate a payment gateway (Razorpay/Stripe)
- Add user accounts, authentication, and an admin dashboard for hotel owners
- Real-time room availability and inventory sync
- Email/SMS booking confirmations (Twilio/SendGrid)
- Replace static map/reviews with live Google Maps & review APIs

## 📄 License

This project is open source and available for educational/portfolio use.

## 🙋 Author

Built as an internship/academic capstone project demonstrating HTML, CSS, and JavaScript proficiency.

---

⭐ If you found this project useful, consider giving it a star on GitHub!
