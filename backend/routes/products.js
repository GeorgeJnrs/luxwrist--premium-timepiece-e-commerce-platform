import express from 'express';

export default function productRoutes(db) {
    const router = express.Router();

    // Get all products
    router.get('/', (req, res) => {
        try {
            const limit = parseInt(req.query.limit) || 100;
            const offset = parseInt(req.query.offset) || 0;

            const products = db.getAllProducts(limit, offset);

            // Parse specifications JSON
            const parsedProducts = products.map(product => ({
                ...product,
                specifications: product.specifications ? JSON.parse(product.specifications) : []
            }));

            res.json({
                success: true,
                data: parsedProducts,
                pagination: {
                    limit,
                    offset,
                    total: products.length
                }
            });
        } catch (error) {
            console.error('Error fetching products:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch products'
            });
        }
    });

    // Get single product
    router.get('/:id', (req, res) => {
        try {
            const product = db.getProductById(req.params.id);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
            }

            product.specifications = product.specifications ? JSON.parse(product.specifications) : [];

            res.json({
                success: true,
                data: product
            });
        } catch (error) {
            console.error('Error fetching product:', error);
            res.status(500).json({
                success: false,
                error: 'Failed to fetch product'
            });
        }
    });

    return router;
}