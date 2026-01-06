const cartService = require('../services/cartService');

class CartController {
    // GET /api/cart
    async getCart(req, res, next) {
        try {
            const cart = await cartService.getCart(req.user.id);
            res.json(cart);
        } catch (error) {
            next(error);
        }
    }

    // POST /api/cart/items
    async addItem(req, res, next) {
        try {
            const { productId, quantity } = req.body;
            const cart = await cartService.addItem(req.user.id, productId, quantity);
            res.json(cart);
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/cart/items/:id
    async updateItem(req, res, next) {
        try {
            const { quantity } = req.body;
            const cart = await cartService.updateItemQuantity(
                req.user.id,
                req.params.id,
                quantity
            );
            res.json(cart);
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/cart/items/:id
    async removeItem(req, res, next) {
        try {
            const cart = await cartService.removeItem(req.user.id, req.params.id);
            res.json(cart);
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/cart
    async clearCart(req, res, next) {
        try {
            const cart = await cartService.clearCart(req.user.id);
            res.json(cart);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CartController();
