// ============================================
// PRODUCT DATA
// ============================================
const products = [
    {
        id: 1,
        name: 'Chronograph Elite',
        price: 8500,
        description: 'A sophisticated timepiece combining precision and elegance',
        image: 'https://images.unsplash.com/photo-1523170335684-f42b3ec2fdf1?w=500&h=500&fit=crop',
        badge: 'New',
        specifications: [
            'Swiss Movement',
            '18K Gold Case',
            'Sapphire Crystal',
            'Water Resistant 100m',
            'Leather Strap'
        ]
    },
    {
        id: 2,
        name: 'Ocean Master Pro',
        price: 9200,
        description: 'Built for adventure with military-grade durability',
        image: 'https://images.unsplash.com/photo-1579123441605-417c6c1e1a00?w=500&h=500&fit=crop',
        badge: 'Limited',
        specifications: [
            'Titanium Case',
            'Automatic Movement',
            'Anti-Reflective Glass',
            'Water Resistant 300m',
            'Rubber Strap'
        ]
    },
    {
        id: 3,
        name: 'Vintage Heritage',
        price: 7800,
        description: 'Classic design inspired by vintage timepieces',
        image: 'https://images.unsplash.com/photo-1509941943102-10c232535736?w=500&h=500&fit=crop',
        badge: 'Classic',
        specifications: [
            'Stainless Steel Case',
            'Quartz Movement',
            'Mineral Glass',
            'Water Resistant 50m',
            'Leather Strap'
        ]
    },
    {
        id: 4,
        name: 'Diamond Luxury',
        price: 15000,
        description: 'Ultimate luxury with diamond-studded bezel',
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&h=500&fit=crop',
        badge: 'Premium',
        specifications: [
            'White Gold Case',
            'Chronograph Function',
            'Diamond Bezel',
            'Water Resistant 100m',
            'Silk Strap'
        ]
    },
    {
        id: 5,
        name: 'Sport Infinity',
        price: 6500,
        description: 'Perfect for active lifestyle and sports',
        image: 'https://images.unsplash.com/photo-1602024206684-b3f9c4e9f9d0?w=500&h=500&fit=crop',
        badge: 'Sale',
        specifications: [
            'Carbon Fiber Case',
            'Automatic Movement',
            'Scratch-Resistant',
            'Water Resistant 200m',
            'Sports Rubber Strap'
        ]
    }
];

// ============================================
// SHOPPING CART MANAGEMENT
// ============================================
class ShoppingCart {
    constructor() {
        this.items = this.loadFromLocalStorage();
    }

    loadFromLocalStorage() {
        const saved = localStorage.getItem('luxwrist_cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveToLocalStorage() {
        localStorage.setItem('luxwrist_cart', JSON.stringify(this.items));
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity
            });
        }
        
        this.saveToLocalStorage();
        this.updateUI();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToLocalStorage();
        this.updateUI();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveToLocalStorage();
                this.updateUI();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    clear() {
        this.items = [];
        this.saveToLocalStorage();
        this.updateUI();
    }

    updateUI() {
        updateCartCount();
        renderCartItems();
        updateCartSummary();
    }
}

const cart = new ShoppingCart();

// ============================================
// DOM ELEMENTS
// ============================================
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartOverlay = document.getElementById('cartOverlay');
const productModal = document.getElementById('productModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const productsGrid = document.getElementById('productsGrid');
const checkoutBtn = document.getElementById('checkoutBtn');

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    updateCartCount();
});

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    // Navigation
    hamburger.addEventListener('click', toggleMobileMenu);
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
            updateActiveNav(link);
        });
    });

    // Cart
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    checkoutBtn.addEventListener('click', handleCheckout);

    // Modal
    closeModal.addEventListener('click', closeProductModal);
    modalOverlay.addEventListener('click', closeProductModal);

    // Forms
    contactForm.addEventListener('submit', handleContactSubmit);
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
            }
        });
    });
}

// ============================================
// NAVIGATION
// ============================================
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
}

function updateActiveNav(clickedLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    clickedLink.classList.add('active');
}

// ============================================
// PRODUCTS
// ============================================
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">${product.badge}</span>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toLocaleString()}</span>
                    <div class="product-actions">
                        <button class="btn-secondary" onclick="openProductModal(${product.id})">View Details</button>
                        <button class="btn-secondary" onclick="addToCartFromProduct(${product.id})">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCartFromProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.addItem(product, 1);
        showNotification(`${product.name} added to cart!`);
    }
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const quantityInput = Math.max(1, 1);
    
    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="modal-product-image">
        <h2 class="modal-product-name">${product.name}</h2>
        <p class="modal-product-price">$${product.price.toLocaleString()}</p>
        <p class="modal-product-description">${product.description}</p>
        
        <div class="modal-product-specs">
            <h3>Specifications</h3>
            <ul class="specs-list">
                ${product.specifications.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-actions">
            <div class="quantity-selector">
                <label for="modal-quantity">Quantity:</label>
                <input type="number" id="modal-quantity" value="1" min="1" max="10">
            </div>
            <button class="modal-add-to-cart" onclick="addToCartFromModal(${product.id})">Add to Cart</button>
        </div>
    `;

    productModal.classList.add('active');
    modalOverlay.classList.add('active');
}

function addToCartFromModal(productId) {
    const product = products.find(p => p.id === productId);
    const quantityInput = document.getElementById('modal-quantity');
    const quantity = parseInt(quantityInput.value) || 1;
    
    if (product) {
        cart.addItem(product, quantity);
        showNotification(`${product.name} added to cart!`);
        closeProductModal();
    }
}

function closeProductModal() {
    productModal.classList.remove('active');
    modalOverlay.classList.remove('active');
}

// ============================================
// SHOPPING CART UI
// ============================================
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

function updateCartCount() {
    const count = cart.getItemCount();
    document.querySelector('.cart-count').textContent = count;
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.items.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty</div>';
        return;
    }

    cartItemsContainer.innerHTML = cart.items.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <div class="qty-display">${item.quantity}</div>
                    <button class="qty-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <span class="remove-item" onclick="cart.removeItem(${item.id})">Remove</span>
            </div>
        </div>
    `).join('');
}

function updateCartSummary() {
    const subtotal = cart.getTotal();
    const total = subtotal;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('total').textContent = `$${total.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
}

function handleCheckout() {
    if (cart.items.length === 0) {
        showNotification('Your cart is empty');
        return;
    }
    
    showNotification('Proceeding to checkout...');
    setTimeout(() => {
        alert(`Order Summary\n\nTotal: $${cart.getTotal().toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}\n\nThank you for your purchase!`);
        cart.clear();
        closeCartSidebar();
    }, 500);
}

// ============================================
// CONTACT FORM
// ============================================
function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = {
        name: form.name.value,
        email: form.email.value,
        subject: form.subject.value,
        message: form.message.value
    };

    if (validateContactForm(formData)) {
        // Simulate API call
        const messageElement = form.querySelector('.form-message');
        messageElement.classList.remove('error');
        messageElement.classList.add('success');
        messageElement.textContent = 'Message sent successfully! We will get back to you soon.';
        
        form.reset();
        clearFormErrors(form);
        
        setTimeout(() => {
            messageElement.classList.remove('success');
        }, 5000);
    }
}

function validateContactForm(data) {
    const form = contactForm;
    clearFormErrors(form);
    let isValid = true;

    if (!data.name.trim()) {
        showFormError('name', 'Name is required');
        isValid = false;
    }

    if (!data.email.trim() || !isValidEmail(data.email)) {
        showFormError('email', 'Valid email is required');
        isValid = false;
    }

    if (!data.subject.trim()) {
        showFormError('subject', 'Subject is required');
        isValid = false;
    }

    if (!data.message.trim()) {
        showFormError('message', 'Message is required');
        isValid = false;
    }

    return isValid;
}

function showFormError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const errorSpan = field.parentElement.querySelector('.error-message');
    field.parentElement.classList.add('error');
    errorSpan.textContent = message;
}

function clearFormErrors(form) {
    form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
        group.querySelector('.error-message').textContent = '';
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ============================================
// NEWSLETTER FORM
// ============================================
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    const messageElement = form.querySelector('.newsletter-message');

    if (!isValidEmail(email)) {
        messageElement.classList.remove('success');
        messageElement.classList.add('error');
        messageElement.textContent = 'Please enter a valid email';
        return;
    }

    // Simulate API call
    messageElement.classList.remove('error');
    messageElement.classList.add('success');
    messageElement.textContent = 'Successfully subscribed!';
    form.querySelector('input[type="email"]').value = '';

    setTimeout(() => {
        messageElement.classList.remove('success');
    }, 5000);
}

// ============================================
// UTILITIES
// ============================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background-color: #d4af37;
        color: #0a0a0a;
        padding: 15px 25px;
        border-radius: 4px;
        font-weight: bold;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// SMOOTH SCROLL OFFSET FOR FIXED HEADER
// ============================================
document.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});