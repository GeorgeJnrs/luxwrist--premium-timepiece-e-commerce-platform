import express from 'express';

export default function newsletterRoutes(db) {
    const router = express.Router();

    // Subscribe to newsletter
    router.post('/subscribe', (req, res) => {
        try {
            const { email } = req.body;

            // Validation
            if (!email) {
                return res.status(400).json({
                    success: false,
                    error: 'Email is required'
                });
            }

            if (!isValidEmail(email)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid email address'
                });
            }

            // Subscribe
            try {
                db.subscribeToNewsletter(email);
                res.status(201).json({
                    success: true,
                    message: 'Successfully subscribed to newsletter!'
                });
            } catch (error) {
                if (error.message.includes('already subscribed')) {
                    return res.status(400).json({
                        success: false,
                        error: 'Email is already subscribed'
                    });
                }
                throw error;
            }
        } catch (error) {
            console.error('Error subscribing to newsletter:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to subscribe to newsletter'
            });
        }
    });

    // Get newsletter subscribers (admin endpoint)
    router.get('/subscribers', (req, res) => {
        try {
            const subscribers = db.getNewsletterSubscribers();
            res.json({
                success: true,
                data: subscribers,
                count: subscribers.length
            });
        } catch (error) {
            console.error('Error fetching subscribers:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch subscribers'
            });
        }
    });

    return router;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}