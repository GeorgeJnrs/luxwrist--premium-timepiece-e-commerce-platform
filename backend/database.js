import Database from 'better-sqlite3';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

class LuxWristDB {
    constructor(dbPath = './database.db') {
        this.dbPath = dbPath;
        this.db = null;
    }

    initialize() {
        try {
            this.db = new Database(this.dbPath);
            this.db.pragma('journal_mode = WAL');
            this.db.pragma('foreign_keys = ON');

            this.createTables();
            this.seedData();

            console.log('✅ Database initialized successfully');
        } catch (error) {
            console.error('❌ Database initialization error:', error);
            throw error;
        }
    }

    createTables() {
        this.db.exec(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                price REAL NOT NULL,
                description TEXT,
                specifications TEXT,
                badge TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS contact_submissions (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                status TEXT DEFAULT 'new',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS newsletter_subscribers (
                id TEXT PRIMARY KEY,
                email TEXT UNIQUE NOT NULL,
                subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                status TEXT DEFAULT 'active'
            );

            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY,
                customer_name TEXT NOT NULL,
                customer_email TEXT NOT NULL,
                total_amount REAL NOT NULL,
                status TEXT DEFAULT 'pending',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS order_items (
                id TEXT PRIMARY KEY,
                order_id TEXT NOT NULL,
                product_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL,
                price REAL NOT NULL,
                FOREIGN KEY (order_id) REFERENCES orders(id),
                FOREIGN KEY (product_id) REFERENCES products(id)
            );
        `);

        console.log('✅ Tables created successfully');
    }

    seedData() {
        try {
            const count = this.db.prepare('SELECT COUNT(*) as count FROM products').get();

            if (count.count === 0) {
                const productsData = [
                    {
                        name: 'Chronos Elite',
                        price: 8500,
                        description: 'Premium Swiss chronograph with sapphire crystal and leather strap',
                        specifications: JSON.stringify([
                            'Swiss Quartz Movement',
                            '42mm Stainless Steel Case',
                            'Sapphire Crystal',
                            'Water Resistant: 100m',
                            'Leather Strap'
                        ]),
                        badge: 'New'
                    },
                    {
                        name: 'Luxe Meridian',
                        price: 12500,
                        description: 'Mechanical watch with stunning dial design and premium construction',
                        specifications: JSON.stringify([
                            'Automatic Mechanical Movement',
                            '40mm Gold Case',
                            'Anti-reflective Sapphire',
                            'Water Resistant: 300m',
                            'Metal Bracelet'
                        ]),
                        badge: 'Limited'
                    },
                    {
                        name: 'Titan Ascent',
                        price: 6800,
                        description: 'Sports watch built for adventure with titanium construction',
                        specifications: JSON.stringify([
                            'Quartz Movement',
                            '45mm Titanium Case',
                            'Scratch Resistant Glass',
                            'Water Resistant: 500m',
                            'Rubber Band'
                        ]),
                        badge: 'Popular'
                    },
                    {
                        name: 'Elegance Noir',
                        price: 9200,
                        description: 'Classic black-on-black design with timeless appeal',
                        specifications: JSON.stringify([
                            'Automatic Movement',
                            '38mm Black Steel Case',
                            'Mineral Crystal',
                            'Water Resistant: 50m',
                            'Leather Strap'
                        ]),
                        badge: null
                    },
                    {
                        name: 'Horizon Gold',
                        price: 15000,
                        description: 'Luxury gold timepiece with diamond indices and exceptional craftsmanship',
                        specifications: JSON.stringify([
                            'Manual Wind Movement',
                            '36mm 18K Gold Case',
                            'Sapphire Crystal',
                            'Water Resistant: 30m',
                            'Gold Bracelet with Diamond Indices'
                        ]),
                        badge: 'Exclusive'
                    }
                ];

                const insertStmt = this.db.prepare(
                    `INSERT INTO products (name, price, description, specifications, badge) 
                     VALUES (?, ?, ?, ?, ?)`
                );

                const insertMany = this.db.transaction((products) => {
                    for (const product of products) {
                        insertStmt.run(
                            product.name,
                            product.price,
                            product.description,
                            product.specifications,
                            product.badge
                        );
                    }
                });

                insertMany(productsData);
                console.log('✅ Database seeded with product data');
            }
        } catch (error) {
            console.error('⚠️ Seeding error:', error);
        }
    }

    // Product methods
    getAllProducts(limit = 100, offset = 0) {
        const products = this.db.prepare(
            'SELECT * FROM products LIMIT ? OFFSET ?'
        ).all(limit, offset);
        return products;
    }

    getProductById(id) {
        return this.db.prepare('SELECT * FROM products WHERE id = ?').get(id);
    }

    // Contact methods
    createContactSubmission(name, email, subject, message) {
        const id = uuidv4();
        const stmt = this.db.prepare(
            `INSERT INTO contact_submissions (id, name, email, subject, message) 
             VALUES (?, ?, ?, ?, ?)`
        );
        stmt.run(id, name, email, subject, message);
        return { id };
    }

    getContactSubmissions() {
        return this.db.prepare(
            'SELECT * FROM contact_submissions ORDER BY created_at DESC'
        ).all();
    }

    // Newsletter methods
    subscribeToNewsletter(email) {
        const id = uuidv4();
        try {
            const stmt = this.db.prepare(
                `INSERT INTO newsletter_subscribers (id, email) VALUES (?, ?)`
            );
            stmt.run(id, email);
            return { id };
        } catch (error) {
            if (error.message.includes('UNIQUE constraint failed')) {
                throw new Error('Email already subscribed');
            }
            throw error;
        }
    }

    getNewsletterSubscribers() {
        return this.db.prepare(
            'SELECT * FROM newsletter_subscribers WHERE status = "active"'
        ).all();
    }

    // Order methods
    createOrder(customerName, customerEmail, items, totalAmount) {
        const orderId = uuidv4();

        const createOrderTx = this.db.transaction(() => {
            // Create order
            const orderStmt = this.db.prepare(
                `INSERT INTO orders (id, customer_name, customer_email, total_amount) 
                 VALUES (?, ?, ?, ?)`
            );
            orderStmt.run(orderId, customerName, customerEmail, totalAmount);

            // Create order items
            const itemStmt = this.db.prepare(
                `INSERT INTO order_items (id, order_id, product_id, quantity, price) 
                 VALUES (?, ?, ?, ?, ?)`
            );

            for (const item of items) {
                const itemId = uuidv4();
                itemStmt.run(itemId, orderId, item.productId, item.quantity, item.price);
            }
        });

        createOrderTx();
        return orderId;
    }

    getOrderById(orderId) {
        return this.db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    }

    getOrders() {
        return this.db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
    }

    close() {
        if (this.db) {
            this.db.close();
        }
    }
}

export default LuxWristDB;