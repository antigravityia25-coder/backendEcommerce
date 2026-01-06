const express = require('express');
const { body } = require('express-validator');
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/roleCheck');
const validate = require('../middleware/validator');

const router = express.Router();

/**
 * @swagger
 * /api/posts:
 *   get:
 *     summary: Listar posts (Público)
 *     tags: [Posts]
 *     responses:
 *       200:
 *         description: Lista de posts
 */
// Ruta pública para leer, pero opcionalmente autenticada para ver borradores si es admin
// Middleware 'auth' no es estricto aquí, deberíamos manejarlo en el controlador o tener middlewares separado
// Para simplificar: Pública para todos
router.get('/', (req, res, next) => {
    // Hack: Si hay token, lo procesamos para que el controlador sepa si es admin
    // pero si no hay token, no fallamos.
    // Reutilizamos middleware 'auth' pero manejamos el error? 
    // Mejor: Usamos auth opcional o el controlador verifica el token manualmente si existe
    // Por ahora, lo dejamos público simple.
    postController.getAllPosts(req, res, next);
});

/**
 * @swagger
 * /api/posts/{id}:
 *   get:
 *     summary: Obtener post por ID
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalle del post
 *       404:
 *         description: Post no encontrado
 */
router.get('/:id', postController.getPostById);

// Rutas protegidas (Admin)

/**
 * @swagger
 * /api/posts:
 *   post:
 *     summary: Crear nuevo post (Admin)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *     responses:
 *       201:
 *         description: Post creado
 *       403:
 *         description: Requiere rol admin
 */
router.post('/',
    auth,
    checkRole('admin'),
    body('title').notEmpty().withMessage('El título es requerido'),
    body('content').notEmpty().withMessage('El contenido es requerido'),
    validate,
    postController.createPost
);

/**
 * @swagger
 * /api/posts/{id}:
 *   put:
 *     summary: Actualizar post (Admin)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *     responses:
 *       200:
 *         description: Post actualizado
 */
router.put('/:id',
    auth,
    checkRole('admin'),
    postController.updatePost
);

/**
 * @swagger
 * /api/posts/{id}:
 *   delete:
 *     summary: Eliminar post (Admin)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Post eliminado
 */
router.delete('/:id',
    auth,
    checkRole('admin'),
    postController.deletePost
);

module.exports = router;
