const express = require('express');
const { body } = require('express-validator');
const contentController = require('../controllers/contentController');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/roleCheck');

const router = express.Router();

// === Content ===

/**
 * @swagger
 * /api/content:
 *   get:
 *     summary: Obtener todo el contenido del sitio
 *     tags: [Content]
 *     responses:
 *       200:
 *         description: Objeto clave-valor con el contenido del sitio
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               additionalProperties:
 *                 type: string
 */
router.get('/content', contentController.getAllContent);

// Update Content (Admin only)
/**
 * @swagger
 * /api/content:
 *   put:
 *     summary: Actualizar contenido del sitio (Admin)
 *     tags: [Content]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties:
 *               type: string
 *     responses:
 *       200:
 *         description: Contenido actualizado
 *       403:
 *         description: Requiere rol de administrador
 */
router.put('/content',
    auth,
    checkRole('admin'),
    contentController.updateContent
);

// === Comments ===

/**
 * @swagger
 * /api/comments:
 *   get:
 *     summary: Obtener comentarios aprobados
 *     tags: [Comments]
 *     responses:
 *       200:
 *         description: Lista de comentarios recientes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   authorName:
 *                     type: string
 *                   content:
 *                     type: string
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 */
router.get('/comments', contentController.getComments);

// Create Comment (Optional auth)
/**
 * @swagger
 * /api/comments:
 *   post:
 *     summary: Crear un nuevo comentario
 *     description: Permite crear un comentario anónimo o autenticado.
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *               authorName:
 *                 type: string
 *     responses:
 *       201:
 *         description: Comentario creado
 */
router.post('/comments',
    (req, res, next) => {
        // Intento de autenticación permisiva
        const authHeader = req.header('Authorization');
        if (authHeader) {
            auth(req, res, next);
        } else {
            next();
        }
    },
    body('content').notEmpty().withMessage('El comentario no puede estar vacío'),
    contentController.createComment
);

module.exports = router;
