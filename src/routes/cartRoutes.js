const express = require('express');
const { body } = require('express-validator');
const cartController = require('../controllers/cartController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validator');

const router = express.Router();

/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: Obtener carrito del usuario
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Carrito del usuario
 */
router.get('/', auth, cartController.getCart);

/**
 * @swagger
 * /api/cart/items:
 *   post:
 *     summary: Agregar producto al carrito
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *                 default: 1
 *     responses:
 *       200:
 *         description: Producto agregado al carrito
 */
router.post('/items',
    auth,
    body('productId').isInt().withMessage('El ID del producto es requerido'),
    body('quantity').optional().isInt({ min: 1 }).withMessage('La cantidad debe ser mayor a 0'),
    validate,
    cartController.addItem
);

/**
 * @swagger
 * /api/cart/items/{id}:
 *   put:
 *     summary: Actualizar cantidad de un item
 *     tags: [Cart]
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
 *             required:
 *               - quantity
 *             properties:
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Cantidad actualizada
 */
router.put('/items/:id',
    auth,
    body('quantity').isInt({ min: 0 }).withMessage('La cantidad debe ser mayor o igual a 0'),
    validate,
    cartController.updateItem
);

/**
 * @swagger
 * /api/cart/items/{id}:
 *   delete:
 *     summary: Eliminar item del carrito
 *     tags: [Cart]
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
 *         description: Item eliminado
 */
router.delete('/items/:id', auth, cartController.removeItem);

/**
 * @swagger
 * /api/cart:
 *   delete:
 *     summary: Vaciar carrito
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Carrito vaciado
 */
router.delete('/', auth, cartController.clearCart);

module.exports = router;
