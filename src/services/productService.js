const { Product, Category } = require('../models');
const { Op } = require('sequelize');

class ProductService {
    // Listar productos con filtros y paginación
    async getAll(filters = {}) {
        const {
            page = 1,
            limit = 10,
            categoryId,
            search,
            minPrice,
            maxPrice,
            sortBy = 'createdAt',
            order = 'DESC'
        } = filters;

        const offset = (page - 1) * limit;
        const where = {};

        // Filtro por categoría
        if (categoryId) {
            where.categoryId = categoryId;
        }

        // Filtro por búsqueda
        if (search) {
            where[Op.or] = [
                { name: { [Op.like]: `%${search}%` } },
                { description: { [Op.like]: `%${search}%` } }
            ];
        }

        // Filtro por rango de precio
        if (minPrice || maxPrice) {
            where.price = {};
            if (minPrice) where.price[Op.gte] = minPrice;
            if (maxPrice) where.price[Op.lte] = maxPrice;
        }

        const { count, rows } = await Product.findAndCountAll({
            where,
            include: [{ model: Category, attributes: ['id', 'name'] }],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [[sortBy, order]]
        });

        return {
            products: rows,
            pagination: {
                total: count,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(count / limit)
            }
        };
    }

    // Obtener producto por ID
    async getById(id) {
        const product = await Product.findByPk(id, {
            include: [{ model: Category, attributes: ['id', 'name'] }]
        });

        if (!product) {
            throw new Error('Producto no encontrado');
        }

        return product;
    }

    // Crear producto
    async create(productData) {
        const product = await Product.create(productData);
        return await this.getById(product.id);
    }

    // Actualizar producto
    async update(id, productData) {
        const product = await Product.findByPk(id);

        if (!product) {
            throw new Error('Producto no encontrado');
        }

        await product.update(productData);
        return await this.getById(id);
    }

    // Eliminar producto
    async delete(id) {
        const product = await Product.findByPk(id);

        if (!product) {
            throw new Error('Producto no encontrado');
        }

        await product.destroy();
        return { message: 'Producto eliminado exitosamente' };
    }

    // Actualizar stock
    async updateStock(id, quantity) {
        const product = await Product.findByPk(id);

        if (!product) {
            throw new Error('Producto no encontrado');
        }

        if (product.stock + quantity < 0) {
            throw new Error('Stock insuficiente');
        }

        product.stock += quantity;
        await product.save();

        return product;
    }
}

module.exports = new ProductService();
