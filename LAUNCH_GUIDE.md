# LuxWrist - Launch Guide

## Project Overview

LuxWrist is a full-stack luxury watches e-commerce website featuring a premium dark/gold theme with responsive design. The project includes a frontend built with HTML, CSS, and JavaScript, and a backend API built with Node.js, Express, and SQLite.

---

## System Requirements

- **Node.js**: v16+ 
- **npm**: v7+
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest versions)
- **Port Availability**: 3000 (backend), 5173 (frontend dev server)

---

## Quick Start (Development)

### 1. Clone/Extract Project

```bash
cd /workspace
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 3. Start the Backend Server

```bash
cd backend
npm start
```

**Expected Output:**
```
✨ LuxWrist Backend running on http://0.0.0.0:3000
📍 Health check: http://localhost:3000/api/health
```

The backend will:
- Initialize SQLite database at `backend/database.db`
- Create required tables
- Seed 5 luxury watch products
- Listen on port 3000

### 4. Serve the Frontend

**Option A: Using Python (Built-in)**
```bash
# In a new terminal, from /workspace
python -m http.server 5173
```

**Option B: Using Node.js http-server**
```bash
# In a new terminal, from /workspace
npm install -g http-server
http-server -p 5173
```

**Option C: Using Docker** (if available)
```bash
docker run -p 5173:8080 -v $(pwd):/usr/share/nginx/html nginx
```

### 5. Access the Website

Open your browser and navigate to:
```
http://localhost:5173
```

---

## Project Structure

```
/workspace/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Complete CSS styling
├── js/
│   └── app.js             # Frontend JavaScript
├── backend/
│   ├── package.json       # Backend dependencies
│   ├── .env.example       # Environment template
│   ├── server.js          # Express server
│   ├── database.js        # SQLite database
│   └── routes/
│       ├── products.js    # Product endpoints
│       ├── contact.js     # Contact form endpoints
│       └── newsletter.js  # Newsletter endpoints
└── assets/
    ├── images/           # Image placeholders
    ├── icons/            # Icon assets
    └── videos/           # Background video
```

---

## Features & Sitemap

### ✅ All Required Sections Implemented

- **HOME** - Landing page with animated hero section
- **PRODUCTS** - Grid display of 5 luxury watches with "View Details" and "Add to Cart"
- **COLLECTION** - 3 collection categories (Classic, Sport, Luxury) with hover overlays
- **ABOUT** - Brand story with features
- **CONTACT** - Contact form with validation + company info
- **SHOPPING CART** - Full cart management with localStorage persistence
- **NEWSLETTER** - Email subscription with validation
- **WHATSAPP BUTTON** - Floating contact button
- **RESPONSIVE DESIGN** - Mobile-first, tested at 320px, 768px, 992px+ breakpoints

---

## Backend API Reference

### Products Endpoints

**GET /api/products**
- Retrieves all products
- Query params: `limit`, `offset`
- Response: Array of products with specifications

**GET /api/products/:id**
- Get single product details
- Response: Product object with full specifications

### Contact Endpoints

**POST /api/contact**
- Submit contact form
- Body: `{ name, email, subject, message }`
- Validates all fields
- Stores in `contact_submissions` table

**GET /api/contact**
- Get all contact submissions (admin)
- Response: Array of contact forms

### Newsletter Endpoints

**POST /api/newsletter/subscribe**
- Subscribe email to newsletter
- Body: `{ email }`
- Prevents duplicate subscriptions
- Stores in `newsletter_subscribers` table

**GET /api/newsletter/subscribers**
- Get all newsletter subscribers (admin)
- Response: Array of subscribers

### Health Check

**GET /api/health**
- Status: `{ status: 'OK', message: 'LuxWrist Backend is running' }`

---

## Database Schema

### products
- `id` (INTEGER, PK, AUTO)
- `name` (TEXT)
- `price` (REAL)
- `description` (TEXT)
- `specifications` (TEXT, JSON)
- `badge` (TEXT)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

### contact_submissions
- `id` (TEXT, PK, UUID)
- `name` (TEXT)
- `email` (TEXT)
- `subject` (TEXT)
- `message` (TEXT)
- `status` (TEXT, DEFAULT: 'new')
- `created_at` (DATETIME)

### newsletter_subscribers
- `id` (TEXT, PK, UUID)
- `email` (TEXT, UNIQUE)
- `subscribed_at` (DATETIME)
- `status` (TEXT, DEFAULT: 'active')

### orders
- `id` (TEXT, PK, UUID)
- `customer_name` (TEXT)
- `customer_email` (TEXT)
- `total_amount` (REAL)
- `status` (TEXT, DEFAULT: 'pending')
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

### order_items
- `id` (TEXT, PK, UUID)
- `order_id` (TEXT, FK)
- `product_id` (INTEGER, FK)
- `quantity` (INTEGER)
- `price` (REAL)

---

## Frontend Features

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent storage using localStorage
- Cart count badge in header
- Modal view with subtotal and total

### Contact Form
- Real-time field validation
- Error message display
- Success/error feedback
- Sends to backend API

### Newsletter
- Double opt-in validation
- Email uniqueness checking
- Subscribe from footer or modal
- Prevents duplicate entries

### Responsive Design
- Mobile-first approach
- Hamburger navigation on tablets/mobile
- Flexible grid layouts
- Optimized touch targets
- Tested breakpoints:
  - 576px (small mobile)
  - 768px (tablets)
  - 992px (desktops)

### Dark/Gold Theme
- Primary: `#0a0a0a` (very dark)
- Secondary: `#151515` (dark)
- Accent: `#d4af37` (gold)
- Smooth hover animations
- Elegant transitions

---

## Configuration

### Environment Variables (Backend)

Create `.env` file in `/workspace/backend/`:

```env
PORT=3000
NODE_ENV=development
DATABASE_PATH=./database.db
FRONTEND_URL=http://localhost:5173
```

### API URL Configuration (Frontend)

The frontend automatically connects to `http://localhost:3000`. To change:

1. Edit `js/app.js` function `getApiUrl()`
2. Or set `localStorage.setItem('apiUrl', 'https://your-api-url')`

---

## Production Deployment

### Using Docker

**Dockerfile for Backend:**
```dockerfile
FROM node:18
WORKDIR /app
COPY backend/package.json .
RUN npm install
COPY backend . 
ENV PORT=3000
EXPOSE 3000
CMD ["npm", "start"]
```

**Dockerfile for Frontend:**
```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html/
EXPOSE 80
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
  
  frontend:
    build: .
    ports:
      - "80:80"
    depends_on:
      - backend
```

### Deployment Steps

1. **Build Docker images:**
   ```bash
   docker-compose build
   ```

2. **Start services:**
   ```bash
   docker-compose up -d
   ```

3. **Access at:**
   - Frontend: `http://localhost`
   - Backend API: `http://localhost:3000`

### Environment Variables for Production

Update `backend/.env`:
```env
PORT=3000
NODE_ENV=production
DATABASE_PATH=/data/database.db
FRONTEND_URL=https://your-domain.com
```

---

## Testing & Verification

### Manual Testing Checklist

- [ ] Navigate through all sections (smooth scrolling)
- [ ] Add/remove products from cart
- [ ] Cart persists after page reload
- [ ] Contact form validates correctly
- [ ] Newsletter signup prevents duplicates
- [ ] All hover animations work smoothly
- [ ] Mobile menu toggle works
- [ ] WhatsApp button opens link
- [ ] Footer links navigate correctly
- [ ] No console errors

### API Testing

```bash
# Health check
curl http://localhost:3000/api/health

# Get products
curl http://localhost:3000/api/products

# Submit contact
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","subject":"Test","message":"Test message here"}'

# Subscribe newsletter
curl -X POST http://localhost:3000/api/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"subscriber@example.com"}'
```

---

## Troubleshooting

### Backend Won't Start

**Error: "Port 3000 already in use"**
```bash
# Find process using port
lsof -i :3000
# Kill process
kill -9 <PID>
```

**Error: "sqlite3 module not found"**
```bash
cd backend
npm install
```

### Frontend Not Loading

**Error: "Cannot GET /"**
- Ensure http-server is running on correct port
- Check terminal output for server status
- Verify path: `http://localhost:5173/index.html`

**Error: "API not reachable"**
- Check backend is running: `curl http://localhost:3000/api/health`
- Verify CORS configuration in `server.js`
- Check frontend console for CORS errors

### Cart Not Persisting

- Check browser localStorage is enabled
- Open DevTools → Application → Local Storage
- Verify data is being saved

---

## Performance Tips

### Frontend Optimization
- Enable compression in web server
- Minify CSS and JavaScript
- Use lazy loading for images
- Cache static assets

### Backend Optimization
- Use database indexing
- Implement pagination for large datasets
- Add query caching
- Use connection pooling

### Database
```sql
-- Add indexes for faster queries
CREATE INDEX idx_product_name ON products(name);
CREATE INDEX idx_email ON newsletter_subscribers(email);
CREATE INDEX idx_order_date ON orders(created_at);
```

---

## Support & Documentation

### File Reference

| File | Purpose |
|------|---------|
| `index.html` | Main HTML structure (all sections) |
| `css/styles.css` | Complete responsive styling |
| `js/app.js` | Cart, forms, animations |
| `backend/server.js` | Express server setup |
| `backend/database.js` | SQLite management |
| `backend/routes/*` | API endpoints |

### Key Functions

**Frontend (`js/app.js`):**
- `addToCart(productId, quantity)` - Add item to cart
- `removeFromCart(productId)` - Remove from cart
- `handleContactFormSubmit(e)` - Process contact form
- `openProductModal(productId)` - Show product details

**Backend (`database.js`):**
- `getAllProducts(limit, offset)` - Fetch products
- `createContactSubmission(...)` - Save contact form
- `subscribeToNewsletter(email)` - Subscribe email
- `createOrder(...)` - Create order record

---

## Next Steps & Enhancements

### Phase 2 (Future Improvements)
- [ ] User authentication & accounts
- [ ] Payment processing (Stripe/PayPal)
- [ ] Order management system
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Product reviews & ratings
- [ ] Wishlist functionality
- [ ] Advanced search & filtering

### Phase 3 (Scaling)
- [ ] Redis caching
- [ ] CDN integration
- [ ] Load balancing
- [ ] Microservices architecture
- [ ] Analytics dashboard

---

## License

All code is production-ready and provided as-is for the LuxWrist project.

---

**Last Updated:** March 8, 2026
**Status:** ✅ Production Ready