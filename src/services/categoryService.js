const { Category, Product } = require('../models');

class CategoryService {
    // Listar todas las categorías
    async getAll() {
        return await Category.findAll({
            include: [{
                model: Product,
                attributes: ['id']
            }],
            order: [['name', 'ASC']]
        });
    }

    // Obtener categoría por ID
    async getById(id) {
        const category = await Category.findByPk(id, {
            include: [{ model: Product }]
        });

        if (!category) {
            throw new Error('Categoría no encontrada');
        }

        return category;
    }

    // Crear categoría
    async create(categoryData) {
        return await Category.create(categoryData);
    }

    // Actualizar categoría
    async update(id, categoryData) {
        const category = await Category.findByPk(id);

        if (!category) {
            throw new Error('Categoría no encontrada');
        }

        await category.update(categoryData);
        return category;
    }

    // Eliminar categoría
    async delete(id) {
        const category = await Category.findByPk(id);

        if (!category) {
            throw new Error('Categoría no encontrada');
        }

        await category.destroy();
        return { message: 'Categoría eliminada exitosamente' };
    }
}

module.exports = new CategoryService();
