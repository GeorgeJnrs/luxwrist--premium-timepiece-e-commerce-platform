// ==================== Product Data ====================
const productsData = [
    {
        id: 1,
        name: "Chronos Elite",
        price: 8500,
        description: "Premium Swiss chronograph with sapphire crystal and leather strap",
        shortDescription: "Swiss precision chronograph",
        badge: "New",
        specifications: [
            "Swiss Quartz Movement",
            "42mm Stainless Steel Case",
            "Sapphire Crystal",
            "Water Resistant: 100m",
            "Leather Strap"
        ]
    },
    {
        id: 2,
        name: "Luxe Meridian",
        price: 12500,
        description: "Mechanical watch with stunning dial design and premium construction",
        shortDescription: "Mechanical masterpiece",
        badge: "Limited",
        specifications: [
            "Automatic Mechanical Movement",
            "40mm Gold Case",
            "Anti-reflective Sapphire",
            "Water Resistant: 300m",
            "Metal Bracelet"
        ]
    },
    {
        id: 3,
        name: "Titan Ascent",
        price: 6800,
        description: "Sports watch built for adventure with titanium construction",
        shortDescription: "Adventure-ready titanium sport",
        badge: "Popular",
        specifications: [
            "Quartz Movement",
            "45mm Titanium Case",
            "Scratch Resistant Glass",
            "Water Resistant: 500m",
            "Rubber Band"
        ]
    },
    {
        id: 4,
        name: "Elegance Noir",
        price: 9200,
        description: "Classic black-on-black design with timeless appeal",
        shortDescription: "Timeless elegance",
        specifications: [
            "Automatic Movement",
            "38mm Black Steel Case",
            "Mineral Crystal",
            "Water Resistant: 50m",
            "Leather Strap"
        ]
    },
    {
        id: 5,
        name: "Horizon Gold",
        price: 15000,
        description: "Luxury gold timepiece with diamond indices and exceptional craftsmanship",
        shortDescription: "Pure luxury with diamonds",
        badge: "Exclusive",
        specifications: [
            "Manual Wind Movement",
            "36mm 18K Gold Case",
            "Sapphire Crystal",
            "Water Resistant: 30m",
            "Gold Bracelet with Diamond Indices"
        ]
    }
];

// ==================== Global State ====================
let cart = [];
let currentProduct = null;

// ==================== Initialize App ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    loadCartFromLocalStorage();
    renderProducts();
    setupEventListeners();
    updateCartCount();
}

// ==================== Event Listeners ====================
function setupEventListeners() {
    // Navigation
    const hamburger = document.getElementById('hamburger');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navbar.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navbar.classList.remove('active');
            updateActiveLink();
        });
    });

    // Cart & Modals
    document.getElementById('cartBtn').addEventListener('click', openCartModal);
    document.getElementById('closeCartBtn').addEventListener('click', closeCartModal);
    document.getElementById('closeProductBtn').addEventListener('click', closeProductModal);
    document.getElementById('closeNewsletterBtn').addEventListener('click', closeNewsletterModal);

    // Product Modal Controls
    document.getElementById('decreaseQty').addEventListener('click', decreaseQuantity);
    document.getElementById('increaseQty').addEventListener('click', increaseQuantity);
    document.getElementById('addToCartModal').addEventListener('click', addToCartFromModal);

    // Forms
    document.getElementById('contactForm').addEventListener('submit', handleContactFormSubmit);
    document.getElementById('footerNewsletter').addEventListener('submit', handleNewsletterSubmit);
    document.getElementById('newsletterForm').addEventListener('submit', handleNewsletterSubmit);

    // Window Events
    window.addEventListener('scroll', updateActiveLink);
    window.addEventListener('click', (e) => {
        if (e.target.id === 'cartModal') closeCartModal();
        if (e.target.id === 'productModal') closeProductModal();
        if (e.target.id === 'newsletterModal') closeNewsletterModal();
    });
}

// ==================== Products Section ====================
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsData.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
        <div class="product-image">
            <i class="fas fa-watch"></i>
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        </div>
        <div class="product-body">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.shortDescription}</p>
            <div class="product-price">$${product.price.toLocaleString()}</div>
            <div class="product-actions">
                <button class="btn-details" onclick="openProductModal(${product.id})">View Details</button>
                <button class="btn-cart" onclick="addToCartQuick(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;

    return card;
}

// ==================== Product Modal ====================
function openProductModal(productId) {
    currentProduct = productsData.find(p => p.id === productId);
    if (!currentProduct) return;

    document.getElementById('modalProductName').textContent = currentProduct.name;
    document.getElementById('modalProductPrice').textContent = `$${currentProduct.price.toLocaleString()}`;
    document.getElementById('modalProductDescription').textContent = currentProduct.description;

    const specsList = document.getElementById('modalProductSpecs');
    specsList.innerHTML = '';
    currentProduct.specifications.forEach(spec => {
        const li = document.createElement('li');
        li.textContent = spec;
        specsList.appendChild(li);
    });

    document.getElementById('quantity').value = 1;
    document.getElementById('productModal').classList.add('active');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
    currentProduct = null;
}

function increaseQuantity() {
    const input = document.getElementById('quantity');
    input.value = parseInt(input.value) + 1;
}

function decreaseQuantity() {
    const input = document.getElementById('quantity');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addToCartFromModal() {
    if (!currentProduct) return;

    const quantity = parseInt(document.getElementById('quantity').value);
    addToCart(currentProduct.id, quantity);
    closeProductModal();

    // Show success message
    showNotification('Added to cart!');
}

// ==================== Shopping Cart ====================
function addToCartQuick(productId) {
    addToCart(productId, 1);
    showNotification('Added to cart!');
}

function addToCart(productId, quantity = 1) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }

    saveCartToLocalStorage();
    updateCartCount();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToLocalStorage();
    updateCartCount();
    renderCartItems();
}

function updateCartItemQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCartToLocalStorage();
            updateCartCount();
            renderCartItems();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function openCartModal() {
    document.getElementById('cartModal').classList.add('active');
    renderCartItems();
}

function closeCartModal() {
    document.getElementById('cartModal').classList.remove('active');
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        subtotalElement.textContent = '$0.00';
        totalElement.textContent = '$0.00';
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-qty">
                    <button type="button" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    subtotalElement.textContent = `$${subtotal.toLocaleString()}`;
    totalElement.textContent = `$${subtotal.toLocaleString()}`;
}

// ==================== LocalStorage ====================
function saveCartToLocalStorage() {
    localStorage.setItem('luxwrist_cart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('luxwrist_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// ==================== Forms ====================
function handleContactFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formFeedback = document.getElementById('formFeedback');

    // Reset previous errors
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
        input.classList.remove('error');
        input.parentElement.querySelector('.error-message').classList.remove('show');
    });

    // Validate form
    const isValid = validateContactForm(form);

    if (!isValid) {
        return;
    }

    // Prepare form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Send to backend (or simulate)
    submitContactForm(data, formFeedback, form);
}

function validateContactForm(form) {
    let isValid = true;

    const nameInput = form.querySelector('#contactName');
    if (nameInput.value.trim().length < 2) {
        showFieldError(nameInput, 'Name must be at least 2 characters');
        isValid = false;
    }

    const emailInput = form.querySelector('#contactEmail');
    if (!isValidEmail(emailInput.value)) {
        showFieldError(emailInput, 'Please enter a valid email');
        isValid = false;
    }

    const subjectInput = form.querySelector('#contactSubject');
    if (subjectInput.value.trim().length < 3) {
        showFieldError(subjectInput, 'Subject must be at least 3 characters');
        isValid = false;
    }

    const messageInput = form.querySelector('#contactMessage');
    if (messageInput.value.trim().length < 10) {
        showFieldError(messageInput, 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
}

function showFieldError(input, message) {
    input.classList.add('error');
    const errorElement = input.parentElement.querySelector('.error-message');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function submitContactForm(data, feedbackElement, form) {
    // Send to backend
    fetch(`${getApiUrl()}/api/contact`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (response.ok) {
            feedbackElement.textContent = 'Thank you! We\'ll get back to you soon.';
            feedbackElement.classList.remove('error');
            feedbackElement.classList.add('success');
            form.reset();

            setTimeout(() => {
                feedbackElement.classList.remove('success');
            }, 5000);
        } else {
            throw new Error('Failed to submit form');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        feedbackElement.textContent = 'Error sending message. Please try again.';
        feedbackElement.classList.remove('success');
        feedbackElement.classList.add('error');

        setTimeout(() => {
            feedbackElement.classList.remove('error');
        }, 5000);
    });
}

function handleNewsletterSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email', 'error');
        return;
    }

    // Send to backend
    fetch(`${getApiUrl()}/api/newsletter/subscribe`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
    })
    .then(response => {
        if (response.ok) {
            showNotification('Successfully subscribed!');
            form.reset();
        } else {
            throw new Error('Failed to subscribe');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Error subscribing. Please try again.', 'error');
    });
}

// ==================== Navigation ====================
function updateActiveLink() {
    const scrollPosition = window.scrollY;
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`a[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

function smoothScroll(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== Utilities ====================
function showNotification(message, type = 'success') {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getApiUrl() {
    const apiUrl = import.meta?.env?.VITE_API_URL || localStorage.getItem('apiUrl') || 'http://localhost:3000';
    return apiUrl;
}

// ==================== Notification Animations ====================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);