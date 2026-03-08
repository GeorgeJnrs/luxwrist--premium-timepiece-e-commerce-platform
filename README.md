# LuxWrist - Luxury Watches E-Commerce Website

A premium, fully functional luxury watch e-commerce website built with modern web technologies. The site features a sophisticated dark theme with gold accents, responsive design, and comprehensive backend support.

## 🎯 Project Overview

LuxWrist is a complete full-stack e-commerce solution for luxury watches, featuring:

- **Frontend**: Pure HTML5, CSS3, and vanilla JavaScript with no external frameworks
- **Backend**: Node.js + Express with SQLite database
- **Design**: Dark luxury theme (#0a0a0a background) with gold accents (#d4af37)
- **Features**: Shopping cart, product catalog, contact form, newsletter signup, WhatsApp integration

## 📋 Table of Contents

1. [Features](#features)
2. [Project Structure](#project-structure)
3. [Tech Stack](#tech-stack)
4. [Installation](#installation)
5. [Running the Project](#running-the-project)
6. [API Documentation](#api-documentation)
7. [File Descriptions](#file-descriptions)
8. [Design Specifications](#design-specifications)
9. [Browser Support](#browser-support)
10. [Troubleshooting](#troubleshooting)

## ✨ Features

### Core Features

- **Responsive Design**: Mobile-first approach with breakpoints at 576px, 768px, 992px, and 1200px
- **Product Showcase**: Grid display of luxury watches with detailed product information
- **Shopping Cart**: Add/remove items, update quantities, persistent storage via localStorage
- **Product Modal**: Detailed product view with specifications and quantity selector
- **Contact Form**: Fully validated form with email verification
- **Newsletter Signup**: Email subscription in footer with validation
- **Collection Gallery**: Showcase of watch collections with hover effects
- **About Section**: Brand story with statistics
- **Fixed Header**: Sticky navigation with active link highlighting
- **Hamburger Menu**: Mobile navigation toggle
- **WhatsApp Integration**: Floating WhatsApp button for direct contact
- **Cart Counter**: Real-time item count display
- **Form Validation**: Client-side validation with error messages

### Backend Features

- RESTful API endpoints for all operations
- SQLite database for persistence
- Product management
- Contact form submissions storage
- Newsletter subscriber management
- Order processing
- CORS enabled for cross-origin requests

## 📁 Project Structure

```
/workspace
├── index.html                 # Main HTML file with all sections
├── styles.css                # Complete CSS styling (1000+ lines)
├── script.js                 # Frontend JavaScript functionality
├── .env                      # Frontend environment variables
├── README.md                # This file
├── LAUNCH_INSTRUCTIONS.md   # Detailed setup guide
├── LAB_REPORT.md            # Technical documentation
│
└── /backend
    ├── server.js            # Express.js server
    ├── package.json         # Backend dependencies
    ├── .env                 # Backend environment variables
    └── database.db          # SQLite database (auto-created)
```

## 🛠 Tech Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript ES6+**: Vanilla JS (no frameworks)
- **Font Awesome**: Icons library
- **localStorage**: Client-side data persistence

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **SQLite3**: Lightweight database
- **CORS**: Cross-origin resource sharing
- **body-parser**: JSON parsing

### Database Schema

#### Products Table
```sql
CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    image TEXT,
    badge TEXT,
    specifications TEXT (JSON),
    created_at DATETIME,
    updated_at DATETIME
);
```

#### Contact Submissions Table
```sql
CREATE TABLE contact_submissions (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME
);
```

#### Newsletter Subscribers Table
```sql
CREATE TABLE newsletter_subscribers (
    id INTEGER PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    subscribed_at DATETIME
);
```

#### Orders Table
```sql
CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    total_amount REAL NOT NULL,
    status TEXT,
    created_at DATETIME,
    updated_at DATETIME
);
```

#### Order Items Table
```sql
CREATE TABLE order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);
```

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Step 1: Clone/Download Project

```bash
cd /workspace
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### Step 3: Verify Installation

Check that all files are in place:
```bash
ls -la
# Should show: index.html, styles.css, script.js, backend/, .env, README.md
```

## 🚀 Running the Project

### Option 1: Local Development (Frontend + Backend)

**Terminal 1 - Start Backend Server:**
```bash
cd /workspace/backend
npm start
# Server will run on http://localhost:3000
```

**Terminal 2 - Serve Frontend:**

Method A - Using Python:
```bash
# Python 3
cd /workspace
python -m http.server 8000
# Open http://localhost:8000
```

Method B - Using Node.js:
```bash
cd /workspace
npx http-server
# Open http://localhost:8080
```

Method C - Using any web server:
```bash
# Using Express (optional)
# Install globally: npm install -g serve
serve
```

### Option 2: Frontend Only (No Backend)

If you don't need backend functionality, you can run just the frontend:

```bash
cd /workspace
python -m http.server 8000
# Open http://localhost:8000
```

**Note**: Contact form and newsletter submissions won't persist to database in this mode.

### Option 3: Using Docker

**Create Dockerfile:**
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY backend/package.json backend/
COPY backend/package-lock.json* backend/
RUN cd backend && npm install

COPY . .

EXPOSE 3000 8000

CMD ["npm", "start", "--prefix", "backend"]
```

**Build and Run:**
```bash
docker build -t luxwrist .
docker run -p 3000:3000 -p 8000:8000 luxwrist
```

## 📡 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Products Endpoints

#### GET /api/products
Retrieve all products.

**Response:**
```json
[
    {
        "id": 1,
        "name": "Chronograph Elite",
        "price": 8500,
        "description": "A sophisticated timepiece...",
        "image": "https://...",
        "badge": "New",
        "specifications": ["Swiss Movement", "18K Gold Case", ...]
    }
]
```

#### GET /api/products/:id
Retrieve a single product by ID.

**Response:**
```json
{
    "id": 1,
    "name": "Chronograph Elite",
    "price": 8500,
    ...
}
```

### Contact Endpoints

#### POST /api/contact
Submit a contact form.

**Request Body:**
```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry",
    "message": "I would like to know more about..."
}
```

**Response:**
```json
{
    "id": 1,
    "message": "Contact submission saved successfully"
}
```

### Newsletter Endpoints

#### POST /api/newsletter/subscribe
Subscribe to newsletter.

**Request Body:**
```json
{
    "email": "subscriber@example.com"
}
```

**Response:**
```json
{
    "id": 1,
    "message": "Successfully subscribed to newsletter"
}
```

### Orders Endpoints

#### POST /api/orders
Create a new order.

**Request Body:**
```json
{
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "items": [
        {"id": 1, "quantity": 2, "price": 8500},
        {"id": 3, "quantity": 1, "price": 7800}
    ],
    "total_amount": 24800
}
```

**Response:**
```json
{
    "order_id": 1,
    "message": "Order created successfully"
}
```

#### GET /api/orders
Retrieve all orders.

**Response:**
```json
[
    {
        "id": 1,
        "customer_name": "John Doe",
        "customer_email": "john@example.com",
        "total_amount": 24800,
        "status": "completed",
        "created_at": "2024-03-08T..."
    }
]
```

### Admin Endpoints

#### GET /api/contact-submissions
Retrieve all contact submissions.

#### GET /api/health
Health check endpoint.

**Response:**
```json
{
    "status": "OK",
    "message": "LuxWrist API is running"
}
```

## 📄 File Descriptions

### Frontend Files

#### index.html (580+ lines)
Complete HTML structure including:
- Navigation header with hamburger menu
- Hero section with video background
- Products grid section
- Collection gallery
- About section with statistics
- Contact form section
- Footer with newsletter signup
- Shopping cart sidebar
- Product detail modal
- WhatsApp floating button

#### styles.css (1000+ lines)
Comprehensive styling including:
- CSS custom properties (variables) for theming
- Mobile-first responsive design
- Flexbox and Grid layouts
- Animations and transitions
- Dark/gold color scheme
- Form styling and validation states
- Modal styling
- Cart sidebar styling
- Footer styling
- Scrollbar customization

Key color variables:
```css
--primary-bg: #0a0a0a
--accent-gold: #d4af37
--text-light: #f5f5f5
--secondary-bg: #151515
```

#### script.js (600+ lines)
Frontend JavaScript functionality:
- Shopping cart management class
- Product rendering
- Modal interactions
- Form validation and submission
- Newsletter signup
- Navigation handling
- Event listeners
- LocalStorage persistence
- Notification system

### Backend Files

#### server.js (350+ lines)
Express.js server implementation:
- Database initialization
- Product seeding
- API endpoint implementations
- CORS configuration
- Error handling
- Request validation
- Graceful shutdown

#### package.json
Backend dependencies:
- express: ^4.18.2
- cors: ^2.8.5
- sqlite3: ^5.1.6
- body-parser: ^1.20.2
- dotenv: ^16.0.3

## 🎨 Design Specifications

### Color Scheme
- **Primary Background**: #0a0a0a (Very dark black)
- **Secondary Background**: #151515 (Slightly lighter)
- **Tertiary Background**: #1f1f1f (For nested elements)
- **Accent Color**: #d4af37 (Gold)
- **Light Gold**: #e8d5b7
- **Text Light**: #f5f5f5 (Off-white)
- **Text Muted**: #aaa (Gray)

### Typography
- **Headings**: Cormorant Garamond, Times New Roman (serif)
- **Body**: Segoe UI, Tahoma, Geneva, Verdana (sans-serif)
- **Font Sizes**: Responsive using clamp()

### Spacing System
- xs: 0.5rem
- sm: 1rem
- md: 1.5rem
- lg: 2rem
- xl: 3rem
- xxl: 5rem

### Responsive Breakpoints
- **Mobile**: < 576px
- **Tablet**: 768px
- **Desktop**: 992px
- **Large Desktop**: 1200px

### Visual Effects
- Smooth transitions (0.2s - 0.5s)
- Subtle hover animations
- Image zoom on hover
- Overlay effects
- Text shadows for readability

## ✅ Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android 90+

## 🐛 Troubleshooting

### Issue: Backend server won't start

**Solution:**
```bash
# Check if port 3000 is in use
lsof -i :3000

# Kill existing process
kill -9 <PID>

# Try different port
PORT=3001 npm start
```

### Issue: Frontend can't connect to backend

**Solution:**
1. Ensure backend is running on port 3000
2. Check CORS is enabled
3. Verify API URL in .env: `VITE_API_URL=http://localhost:3000`
4. Check browser console for error messages

### Issue: Database errors

**Solution:**
```bash
# Delete database and restart server
rm backend/database.db
npm start --prefix backend
```

### Issue: Port 8000 already in use

**Solution:**
```bash
# Use different port
python -m http.server 8080

# Or find and kill process
lsof -i :8000
kill -9 <PID>
```

### Issue: Cart data not persisting

**Solution:**
- Check if localStorage is enabled in browser
- Clear browser cache and reload
- Verify JavaScript is enabled

## 📊 Performance Considerations

- CSS Grid and Flexbox for optimal layouts
- CSS variables for efficient theme switching
- Lazy loading for images (native browser support)
- Minified assets recommended for production
- Smooth scrolling behavior for better UX
- Debounced events for form validation

## 🔒 Security Notes

- Input validation on all forms (client and server)
- Email validation using regex
- CORS properly configured
- SQL prepared statements prevent injection
- No sensitive data in localStorage

## 🚀 Production Deployment

### Frontend (Static Hosting)
```bash
# Build for production
npm run build  # if using build tool

# Deploy to hosting (Vercel, Netlify, GitHub Pages)
```

### Backend (Server)
```bash
# Use production PM2 process manager
npm install -g pm2
pm2 start backend/server.js --name "luxwrist"
pm2 save
pm2 startup
```

### Environment Variables for Production
```
PORT=3000
NODE_ENV=production
ALLOWED_ORIGINS=https://luxwrist.com
DB_PATH=/var/lib/luxwrist/database.db
```

## 📝 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [JavaScript Async/Await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For issues, questions, or suggestions, please refer to the detailed LAB_REPORT.md and LAUNCH_INSTRUCTIONS.md files.

---

**LuxWrist** - Where Luxury Meets Technology