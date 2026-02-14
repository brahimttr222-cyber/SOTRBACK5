/**
 * CHRONOS – Enhanced Store (cart, nav, animations, and particle effects)
 */

(function () {
    'use strict';

    const CART_KEY = 'chronos_cart';

    // ----- Cart state -----
    let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');

    const cartToggle = document.getElementById('cartToggle');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const cartCheckout = document.getElementById('cartCheckout');
    const navToggle = document.getElementById('navToggle');
    const nav = document.querySelector('.nav');

    function getCartQuantity() {
        return cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    }

    function getCartTotal() {
        return cart.reduce((sum, item) => sum + (item.price * (item.qty || 1)), 0);
    }

    function saveCart() {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartUI();
    }

    function updateCartUI() {
        const qty = getCartQuantity();
        cartCount.textContent = qty;
        cartCount.style.visibility = qty ? 'visible' : 'hidden';
        cartTotal.textContent = '$' + getCartTotal().toFixed(2);

        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add items from the store.</p>';
            return;
        }

        cartItems.innerHTML = cart.map(function (item, index) {
            const sub = (item.price * (item.qty || 1)).toFixed(2);
            return (
                '<div class="cart-item" data-index="' + index + '">' +
                '  <div class="cart-item-image">' + (item.image || '⌚') + '</div>' +
                '  <div class="cart-item-info">' +
                '    <div class="cart-item-name">' + escapeHtml(item.name) + '</div>' +
                '    <div class="cart-item-price">$' + sub + '</div>' +
                '    <div class="cart-item-qty">' +
                '      <button type="button" data-cart-minus aria-label="Decrease">−</button>' +
                '      <span>' + (item.qty || 1) + '</span>' +
                '      <button type="button" data-cart-plus aria-label="Increase">+</button>' +
                '    </div>' +
                '  </div>' +
                '  <button type="button" class="cart-item-remove" data-cart-remove aria-label="Remove">Remove</button>' +
                '</div>'
            );
        }).join('');

        // Bind cart item buttons
        cartItems.querySelectorAll('[data-cart-minus]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const row = btn.closest('.cart-item');
                const index = parseInt(row.getAttribute('data-index'), 10);
                if (cart[index].qty > 1) {
                    cart[index].qty--;
                    saveCart();
                } else {
                    cart.splice(index, 1);
                    saveCart();
                }
            });
        });
        cartItems.querySelectorAll('[data-cart-plus]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const row = btn.closest('.cart-item');
                const index = parseInt(row.getAttribute('data-index'), 10);
                cart[index].qty = (cart[index].qty || 1) + 1;
                saveCart();
            });
        });
        cartItems.querySelectorAll('[data-cart-remove]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const row = btn.closest('.cart-item');
                const index = parseInt(row.getAttribute('data-index'), 10);
                cart.splice(index, 1);
                saveCart();
            });
        });
    }

    function escapeHtml(s) {
        const div = document.createElement('div');
        div.textContent = s;
        return div.innerHTML;
    }

    function openCart() {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Add to cart from product cards
    document.querySelectorAll('[data-add]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const card = btn.closest('.product-card');
            if (!card) return;
            const id = card.getAttribute('data-id');
            const name = card.getAttribute('data-name');
            const price = parseFloat(card.getAttribute('data-price'));
            const image = card.getAttribute('data-image') || '⌚';

            const existing = cart.find(function (item) { return item.id === id; });
            if (existing) {
                existing.qty = (existing.qty || 1) + 1;
            } else {
                cart.push({ id: id, name: name, price: price, qty: 1, image: image });
            }
            saveCart();
            
            // Visual feedback
            btn.innerHTML = '<span>Added!</span> <i class="fas fa-check"></i>';
            setTimeout(function() {
                btn.innerHTML = '<span>Add to Cart</span> <i class="fas fa-shopping-bag"></i>';
            }, 1500);
            
            openCart();
        });
    });

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (cartCheckout) {
        cartCheckout.addEventListener('click', function () {
            if (cart.length === 0) return;
            closeCart();
            alert('Checkout: In a full implementation, this would redirect to a payment page. Cart total: $' + getCartTotal().toFixed(2));
        });
    }

    // Mobile nav
    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            nav.classList.toggle('open');
        });
        document.querySelectorAll('.nav a').forEach(function (a) {
            a.addEventListener('click', function () {
                nav.classList.remove('open');
            });
        });
    }

    // Initial cart UI
    updateCartUI();

    // ----- Particle animation -----
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random starting position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            // Random animation delay and duration
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            
            // Random opacity
            particle.style.opacity = Math.random() * 0.5 + 0.3;
            
            particlesContainer.appendChild(particle);
        }
    }

    // ----- Scroll animations -----
    function initScrollAnimations() {
        const animateElements = document.querySelectorAll('[data-animate]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(el => {
            observer.observe(el);
        });
    }

    // ----- Smooth scroll for anchor links -----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ----- Header scroll effect -----
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 8px 32px rgba(0,0,0,0.5)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        }
        
        lastScroll = currentScroll;
    });

    // ----- Product card hover effects -----
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', x + 'px');
            card.style.setProperty('--mouse-y', y + 'px');
        });
    });

    // ----- Initialize everything -----
    window.addEventListener('DOMContentLoaded', () => {
        createParticles();
        initScrollAnimations();
        
        // Stagger animation for quick link cards
        const quickLinks = document.querySelectorAll('.quick-link-card');
        quickLinks.forEach((link, index) => {
            link.style.animationDelay = (index * 0.1) + 's';
            link.style.animation = 'fadeInUp 0.6s ease-out forwards';
        });
    });

    // ----- Add touch support for mobile devices -----
    let touchStartX = 0;
    let touchEndX = 0;

    if (cartDrawer) {
        cartDrawer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);

        cartDrawer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, false);
    }

    function handleSwipe() {
        if (touchEndX - touchStartX > 100) {
            // Swipe right to close cart
            closeCart();
        }
    }

    // ----- Preload effect -----
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

})();
