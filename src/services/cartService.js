const { Cart, CartItem, Product } = require('../models');

class CartService {
    // Obtener o crear carrito del usuario
    async getOrCreateCart(userId, transaction = null) {
        let cart = await Cart.findOne({
            where: { userId },
            include: [{
                model: CartItem,
                as: 'items',
                include: [{ model: Product }]
            }],
            transaction
        });

        if (!cart) {
            cart = await Cart.create({ userId }, { transaction });
            cart.items = [];
        }

        return cart;
    }

    // Obtener carrito del usuario
    async getCart(userId, transaction = null) {
        const cart = await this.getOrCreateCart(userId, transaction);

        // Calcular total
        const total = cart.items.reduce((sum, item) => {
            return sum + (parseFloat(item.Product.price) * item.quantity);
        }, 0);

        return {
            ...cart.toJSON(),
            total: total.toFixed(2)
        };
    }

    // Agregar producto al carrito
    async addItem(userId, productId, quantity = 1) {
        const cart = await this.getOrCreateCart(userId);

        // Verificar que el producto existe y tiene stock
        const product = await Product.findByPk(productId);
        if (!product) {
            throw new Error('Producto no encontrado');
        }

        if (product.stock < quantity) {
            throw new Error('Stock insuficiente');
        }

        // Verificar si el producto ya está en el carrito
        let cartItem = await CartItem.findOne({
            where: { cartId: cart.id, productId }
        });

        if (cartItem) {
            // Actualizar cantidad
            const newQuantity = cartItem.quantity + quantity;
            if (product.stock < newQuantity) {
                throw new Error('Stock insuficiente');
            }
            cartItem.quantity = newQuantity;
            await cartItem.save();
        } else {
            // Crear nuevo item
            cartItem = await CartItem.create({
                cartId: cart.id,
                productId,
                quantity
            });
        }

        return await this.getCart(userId);
    }

    // Actualizar cantidad de un item
    async updateItemQuantity(userId, itemId, quantity) {
        const cart = await this.getOrCreateCart(userId);

        const cartItem = await CartItem.findOne({
            where: { id: itemId, cartId: cart.id },
            include: [{ model: Product }]
        });

        if (!cartItem) {
            throw new Error('Item no encontrado en el carrito');
        }

        if (quantity <= 0) {
            await cartItem.destroy();
        } else {
            // Verificar stock
            if (cartItem.Product.stock < quantity) {
                throw new Error('Stock insuficiente');
            }
            cartItem.quantity = quantity;
            await cartItem.save();
        }

        return await this.getCart(userId);
    }

    // Eliminar item del carrito
    async removeItem(userId, itemId) {
        const cart = await this.getOrCreateCart(userId);

        const cartItem = await CartItem.findOne({
            where: { id: itemId, cartId: cart.id }
        });

        if (!cartItem) {
            throw new Error('Item no encontrado en el carrito');
        }

        await cartItem.destroy();
        return await this.getCart(userId);
    }

    // Vaciar carrito
    async clearCart(userId, transaction = null) {
        const cart = await this.getOrCreateCart(userId, transaction);
        await CartItem.destroy({ 
            where: { cartId: cart.id },
            transaction
        });
        return await this.getCart(userId, transaction);
    }
}

module.exports = new CartService();
