const postService = require('../services/postService');

class PostController {
    // GET /api/posts
    async getAllPosts(req, res, next) {
        try {
            // Verificar si el usuario es admin para mostrar borradores
            const isAdmin = req.user && req.user.role === 'admin';
            const { limit, offset } = req.query;
            
            const posts = await postService.getAllPosts({ 
                isAdmin, 
                limit: parseInt(limit) || 20, 
                offset: parseInt(offset) || 0 
            });
            res.json(posts);
        } catch (error) {
            next(error);
        }
    }

    // GET /api/posts/:id
    async getPostById(req, res, next) {
        try {
            const post = await postService.getPostById(req.params.id);
            res.json(post);
        } catch (error) {
            next(error);
        }
    }

    // POST /api/posts (Admin only)
    async createPost(req, res, next) {
        try {
            const postData = {
                ...req.body,
                authorId: req.user.id
            };
            const post = await postService.createPost(postData);
            res.status(201).json(post);
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/posts/:id (Admin only)
    async updatePost(req, res, next) {
        try {
            const post = await postService.updatePost(req.params.id, req.body);
            res.json(post);
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/posts/:id (Admin only)
    async deletePost(req, res, next) {
        try {
            const result = await postService.deletePost(req.params.id);
            res.json(result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new PostController();
