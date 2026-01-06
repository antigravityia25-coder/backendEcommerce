const { Order, OrderItem, Product, User } = require('../models');
const { sequelize } = require('../models');
const cartService = require('./cartService');

class OrderService {
    // Crear orden desde el carrito
    async createFromCart(userId, shippingAddress) {
        const transaction = await sequelize.transaction();

        try {
            // Obtener carrito
            const cart = await cartService.getCart(userId, transaction);

            if (!cart.items || cart.items.length === 0) {
                throw new Error('El carrito está vacío');
            }

            let total = 0;
            const orderItems = [];

            // Verificar stock y preparar items de la orden
            for (const item of cart.items) {
                const product = await Product.findByPk(item.productId, { transaction });

                if (!product) {
                    throw new Error(`Producto ${item.productId} no encontrado`);
                }

                if (product.stock < item.quantity) {
                    throw new Error(`Stock insuficiente para ${product.name}`);
                }

                // Reducir stock
                product.stock -= item.quantity;
                await product.save({ transaction });

                const itemTotal = parseFloat(product.price) * item.quantity;
                total += itemTotal;

                orderItems.push({
                    productId: product.id,
                    quantity: item.quantity,
                    price: product.price
                });
            }

            // Crear orden
            const order = await Order.create({
                userId,
                total: total.toFixed(2),
                status: 'pendiente',
                shippingAddress
            }, { transaction });

            // Crear items de la orden
            for (const item of orderItems) {
                await OrderItem.create({
                    orderId: order.id,
                    ...item
                }, { transaction });
            }

            // Vaciar carrito
            await cartService.clearCart(userId, transaction);

            await transaction.commit();

            // Retornar orden completa
            return await this.getById(order.id, userId);
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    // Obtener órdenes del usuario
    async getUserOrders(userId, filters = {}) {
        const { page = 1, limit = 10, status } = filters;
        const offset = (page - 1) * limit;
        const where = { userId };

        if (status) {
            where.status = status;
        }

        const { count, rows } = await Order.findAndCountAll({
            where,
            include: [{
                model: OrderItem,
                as: 'items',
                include: [{ model: Product }]
            }],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        return {
            orders: rows,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        };
    }

    // Obtener todas las órdenes (admin)
    async getAllOrders(filters = {}) {
        const { page = 1, limit = 10, status } = filters;
        const offset = (page - 1) * limit;
        const where = {};

        if (status) {
            where.status = status;
        }

        const { count, rows } = await Order.findAndCountAll({
            where,
            include: [
                {
                    model: OrderItem,
                    as: 'items',
                    include: [{ model: Product }]
                },
                {
                    model: User,
                    attributes: ['id', 'email', 'firstName', 'lastName']
                }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        return {
            orders: rows,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        };
    }

    // Obtener orden por ID
    async getById(id, userId = null) {
        const where = { id };
        if (userId) {
            where.userId = userId;
        }

        const order = await Order.findOne({
            where,
            include: [{
                model: OrderItem,
                as: 'items',
                include: [{ model: Product }]
            }]
        });

        if (!order) {
            throw new Error('Orden no encontrada');
        }

        return order;
    }

    // Actualizar estado de orden (admin)
    async updateStatus(id, status) {
        const validStatuses = ['pendiente', 'pagada', 'enviada', 'entregada', 'cancelada'];

        if (!validStatuses.includes(status)) {
            throw new Error('Estado inválido');
        }

        const order = await Order.findByPk(id);

        if (!order) {
            throw new Error('Orden no encontrada');
        }

        order.status = status;
        await order.save();

        return await this.getById(id);
    }
}

module.exports = new OrderService();
