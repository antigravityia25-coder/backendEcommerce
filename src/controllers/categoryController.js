const categoryService = require('../services/categoryService');

class CategoryController {
    // GET /api/categories
    async getAll(req, res, next) {
        try {
            const categories = await categoryService.getAll();
            res.json(categories);
        } catch (error) {
            next(error);
        }
    }

    // GET /api/categories/:id
    async getById(req, res, next) {
        try {
            const category = await categoryService.getById(req.params.id);
            res.json(category);
        } catch (error) {
            error.status = 404;
            next(error);
        }
    }

    // POST /api/categories
    async create(req, res, next) {
        try {
            const category = await categoryService.create(req.body);
            res.status(201).json(category);
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/categories/:id
    async update(req, res, next) {
        try {
            const category = await categoryService.update(req.params.id, req.body);
            res.json(category);
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/categories/:id
    async delete(req, res, next) {
        try {
            const result = await categoryService.delete(req.params.id);
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CategoryController();
