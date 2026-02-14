# CHRONOS - Premium Accessory Store

A modern, elegant e-commerce website for premium watches, sunglasses, and accessories. Features a sleek dark theme with gold accents, animated backgrounds, and a fully functional shopping cart.

![CHRONOS Store](https://img.shields.io/badge/Version-1.0-gold) ![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

### Core Functionality
- **Shopping Cart System** - Add/remove items, adjust quantities, persistent storage
- **Product Categories** - Watches, Sunglasses, Accessories, Discounts, Seasonal items
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Scroll-triggered animations, hover effects, transitions
- **Interactive UI** - Dynamic cart drawer, mobile navigation, product cards

### Visual Design
- **Animated Background** - Floating gradient orbs and particle effects
- **Modern Typography** - Bebas Neue, Outfit, and Playfair Display fonts
- **Premium Color Scheme** - Dark theme with gold accents (#d4af37)
- **Glassmorphism** - Backdrop blur effects and translucent elements
- **Micro-interactions** - Button animations, shine effects, glow pulses

### User Experience
- **Free Shipping** - Highlighted across the site
- **Customer Reviews** - 4.9/5 rating with testimonials
- **Store Details** - Location, hours, and contact information
- **Social Integration** - WhatsApp, Instagram, and email links
- **Quick Links** - Easy navigation to product categories

## 📁 Project Structure

```
chronos-store/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Complete stylesheet
├── js/
│   └── main.js         # JavaScript functionality
└── README.md           # Documentation (this file)
```

## 🚀 Quick Start

### 1. Setup
No build process required! Simply serve the files with any web server.

**Option A: Using Python**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option B: Using Node.js**
```bash
npm install -g http-server
http-server -p 8000
```

**Option C: Using VS Code**
Install the "Live Server" extension and click "Go Live"

### 2. Access
Open your browser and navigate to:
```
http://localhost:8000
```

## 🎨 Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --bg-dark: #0a0c10;        /* Background color */
    --bg-card: #13151c;        /* Card background */
    --accent: #d4af37;         /* Gold accent */
    --text: #eceff4;           /* Text color */
    --text-muted: #8891a6;     /* Muted text */
}
```

### Fonts
The project uses Google Fonts. To change fonts, modify the import in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

### Products
Products are defined in the HTML. To add/edit products, modify the product cards:
```html
<article class="product-card" 
         data-id="w1" 
         data-name="Product Name" 
         data-price="299" 
         data-image="⌚">
    <div class="product-image">⌚</div>
    <h3>Product Name</h3>
    <p class="product-desc">Description</p>
    <p class="product-price">$299.00</p>
    <button class="btn btn-add" data-add>Add to Cart</button>
</article>
```

## 🛠️ Technical Details

### Dependencies
- **Font Awesome 6.5.1** - Icons
- **Google Fonts** - Typography
- **localStorage API** - Cart persistence

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Optimizations
- CSS animations use `transform` and `opacity` for GPU acceleration
- Intersection Observer API for scroll animations
- Efficient event delegation for cart operations
- LocalStorage for client-side data persistence

## 📱 Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 900px) {
    /* Mobile nav, adjusted layouts */
}

/* Mobile */
@media (max-width: 600px) {
    /* Single column, simplified UI */
}
```

## 🎯 Key Components

### Shopping Cart
- **Location**: Slide-out drawer from right
- **Features**: Add/remove items, quantity adjustment, total calculation
- **Storage**: Persists in localStorage as `chronos_cart`
- **Checkout**: Alert placeholder (integrate payment gateway)

### Navigation
- **Desktop**: Horizontal menu bar
- **Mobile**: Hamburger menu with slide-down panel
- **Smooth Scroll**: Animated scrolling to sections

### Animations
- **Scroll Triggers**: Elements fade in on viewport entry
- **Hover Effects**: Product cards, buttons, links
- **Background**: Floating gradient orbs, particle system
- **Loading**: Smooth fade-in on page load

## 🔧 Configuration

### Contact Information
Update contact links in `index.html`:
```html
<!-- Email -->
<a href="mailto:your-email@example.com">

<!-- WhatsApp (replace with your number) -->
<a href="https://wa.me/1234567890">

<!-- Instagram -->
<a href="https://instagram.com/your_handle">
```

### Store Details
Edit the store information section:
```html
<div class="store-card">
    <h3>Location</h3>
    <p>Your Address<br>City, State ZIP</p>
</div>
```

## 📦 Adding New Sections

To add a new product category:

1. Add navigation link:
```html
<a href="#your-section" class="nav-link"><span>Your Section</span></a>
```

2. Create section:
```html
<section class="products-section" id="your-section">
    <div class="container">
        <h2 class="section-title">
            <i class="fas fa-icon"></i> Section Title
        </h2>
        <div class="products-grid" data-category="your-category">
            <!-- Product cards here -->
        </div>
    </div>
</section>
```

## 🎨 Color Schemes

### Current (Gold & Dark)
```
Background: #0a0c10
Accent: #d4af37 (Gold)
Text: #eceff4
```

### Alternative Schemes

**Blue & Dark**
```css
--accent: #3498db;
--accent-glow: rgba(52, 152, 219, 0.3);
```

**Purple & Dark**
```css
--accent: #9b59b6;
--accent-glow: rgba(155, 89, 182, 0.3);
```

**Green & Dark**
```css
--accent: #2ecc71;
--accent-glow: rgba(46, 204, 113, 0.3);
```

## 🐛 Troubleshooting

### Cart not saving
- Check browser localStorage support
- Verify console for JavaScript errors
- Clear localStorage: `localStorage.removeItem('chronos_cart')`

### Fonts not loading
- Check internet connection (Google Fonts CDN)
- Verify font URLs in `<head>`
- Check browser console for 404 errors

### Animations not working
- Ensure JavaScript is enabled
- Check browser console for errors
- Verify Intersection Observer API support

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Areas for enhancement:
- Payment gateway integration
- Product search functionality
- User authentication
- Backend/database integration
- Product filtering and sorting
- Wishlist feature
- Product reviews system

## 📞 Support

For questions or issues:
- Email: manager@chronos-store.com
- WhatsApp: Contact via website
- Instagram: @chronos_store

## 🔮 Future Enhancements

- [ ] Backend integration (Node.js/Express or similar)
- [ ] Database for products (MongoDB, PostgreSQL)
- [ ] User accounts and authentication
- [ ] Order history and tracking
- [ ] Product search and filters
- [ ] Wishlist functionality
- [ ] Multiple images per product
- [ ] Product variants (sizes, colors)
- [ ] Real payment processing (Stripe, PayPal)
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Inventory management

## 🙏 Credits

- **Icons**: Font Awesome
- **Fonts**: Google Fonts
- **Design**: Modern glassmorphism and premium aesthetics
- **Animations**: Custom CSS and JavaScript

---

**Built with ❤️ for modern e-commerce experiences**
