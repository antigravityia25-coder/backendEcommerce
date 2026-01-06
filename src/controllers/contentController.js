const { SiteContent, Comment, User, sequelize } = require('../models');

class ContentController {
    // === Site Content ===
    
    // GET /api/content
    async getAllContent(req, res, next) {
        try {
            const content = await SiteContent.findAll();
            // Convertir a objeto { key: value }
            const contentMap = {};
            content.forEach(item => {
                contentMap[item.key] = item.value;
            });
            res.json(contentMap);
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/content (Admin)
    async updateContent(req, res, next) {
        try {
            const updates = req.body; // { key: value, key2: value2 }
            const keys = Object.keys(updates);
            
            // Usar transacción para actualizar todo o nada
            await sequelize.transaction(async (t) => {
                for (const key of keys) {
                    const value = updates[key];
                    // Upsert: actualizar si existe, crear si no
                    const existing = await SiteContent.findOne({ where: { key }, transaction: t });
                    if (existing) {
                        existing.value = value;
                        await existing.save({ transaction: t });
                    } else {
                        await SiteContent.create({ key, value }, { transaction: t });
                    }
                }
            });

            res.json({ message: 'Contenido actualizado correctamente' });
        } catch (error) {
            next(error);
        }
    }

    // === Comments ===

    // GET /api/comments
    async getComments(req, res, next) {
        try {
            const comments = await Comment.findAll({
                where: { approved: true },
                include: [{
                    model: User,
                    attributes: ['firstName', 'lastName']
                }],
                order: [['createdAt', 'DESC']],
                limit: 20
            });
            res.json(comments);
        } catch (error) {
            next(error);
        }
    }

    // POST /api/comments
    async createComment(req, res, next) {
        try {
            const { authorName, content } = req.body;
            let userId = null;
            let finalAuthorName = authorName;

            if (req.user) {
                userId = req.user.id;
                finalAuthorName = `${req.user.firstName} ${req.user.lastName}`;
            }

            const comment = await Comment.create({
                authorName: finalAuthorName || 'Anónimo',
                content,
                userId,
                approved: true // Por defecto aprobados para simplificar
            });

            res.status(201).json(comment);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ContentController();
