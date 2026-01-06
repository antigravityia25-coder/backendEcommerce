const productService = require('../services/productService');

class ProductController {
    // GET /api/products
    async getAll(req, res, next) {
        try {
            const result = await productService.getAll(req.query);
            res.json(result);
        } catch (error) {
            next(error);
        }
    }

    // GET /api/products/:id
    async getById(req, res, next) {
        try {
            const product = await productService.getById(req.params.id);
            res.json(product);
        } catch (error) {
            error.status = 404;
            next(error);
        }
    }

    // POST /api/products
    async create(req, res, next) {
        try {
            const product = await productService.create(req.body);
            res.status(201).json(product);
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/products/:id
    async update(req, res, next) {
        try {
            const product = await productService.update(req.params.id, req.body);
            res.json(product);
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/products/:id
    async delete(req, res, next) {
        try {
            const result = await productService.delete(req.params.id);
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ProductController();
