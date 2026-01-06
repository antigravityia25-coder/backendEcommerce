const { Post, User } = require('../models');

class PostService {
    // Listar posts (público: solo publicados / admin: todos)
    async getAllPosts(options = {}) {
        const { isAdmin = false, limit = 10, offset = 0 } = options;
        
        const where = {};
        if (!isAdmin) {
            where.published = true;
        }

        const posts = await Post.findAll({
            where,
            include: [{
                model: User,
                attributes: ['id', 'firstName', 'lastName']
            }],
            order: [['createdAt', 'DESC']],
            limit,
            offset
        });

        return posts;
    }

    // Obtener post por ID
    async getPostById(id) {
        const post = await Post.findByPk(id, {
            include: [{
                model: User,
                attributes: ['id', 'firstName', 'lastName']
            }]
        });

        if (!post) {
            throw new Error('Post no encontrado');
        }

        return post;
    }

    // Crear post
    async createPost(data) {
        return await Post.create(data);
    }

    // Actualizar post
    async updatePost(id, data) {
        const post = await this.getPostById(id);
        return await post.update(data);
    }

    // Eliminar post
    async deletePost(id) {
        const post = await this.getPostById(id);
        await post.destroy();
        return { message: 'Post eliminado correctamente' };
    }
}

module.exports = new PostService();
