import express from 'express';

export default function contactRoutes(db) {
    const router = express.Router();

    // Submit contact form
    router.post('/', (req, res) => {
        try {
            const { name, email, subject, message } = req.body;

            // Validation
            if (!name || !email || !subject || !message) {
                return res.status(400).json({
                    success: false,
                    error: 'All fields are required'
                });
            }

            if (name.trim().length < 2) {
                return res.status(400).json({
                    success: false,
                    error: 'Name must be at least 2 characters'
                });
            }

            if (!isValidEmail(email)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid email address'
                });
            }

            if (subject.trim().length < 3) {
                return res.status(400).json({
                    success: false,
                    error: 'Subject must be at least 3 characters'
                });
            }

            if (message.trim().length < 10) {
                return res.status(400).json({
                    success: false,
                    error: 'Message must be at least 10 characters'
                });
            }

            // Save to database
            db.createContactSubmission(name, email, subject, message);

            res.status(201).json({
                success: true,
                message: 'Contact submission received. We will get back to you soon.'
            });
        } catch (error) {
            console.error('Error submitting contact form:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to submit contact form'
            });
        }
    });

    // Get all contact submissions (admin endpoint)
    router.get('/', (req, res) => {
        try {
            const submissions = db.getContactSubmissions();
            res.json({
                success: true,
                data: submissions
            });
        } catch (error) {
            console.error('Error fetching contact submissions:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch contact submissions'
            });
        }
    });

    return router;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}