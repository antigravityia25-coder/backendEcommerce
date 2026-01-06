const orderService = require('../services/orderService');

class OrderController {
    // GET /api/orders
    async getUserOrders(req, res, next) {
        try {
            const result = await orderService.getUserOrders(req.user.id, req.query);
            res.json(result);
        } catch (error) {
            next(error);
        }
    }

    // GET /api/orders/all (admin)
    async getAllOrders(req, res, next) {
        try {
            const result = await orderService.getAllOrders(req.query);
            res.json(result);
        } catch (error) {
            next(error);
        }
    }

    // GET /api/orders/:id
    async getById(req, res, next) {
        try {
            const userId = req.user.role === 'admin' ? null : req.user.id;
            const order = await orderService.getById(req.params.id, userId);
            res.json(order);
        } catch (error) {
            error.status = 404;
            next(error);
        }
    }

    // POST /api/orders
    async create(req, res, next) {
        try {
            const { shippingAddress } = req.body;
            const order = await orderService.createFromCart(req.user.id, shippingAddress);
            res.status(201).json(order);
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/orders/:id/status (admin)
    async updateStatus(req, res, next) {
        try {
            const { status } = req.body;
            const order = await orderService.updateStatus(req.params.id, status);
            res.json(order);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new OrderController();
