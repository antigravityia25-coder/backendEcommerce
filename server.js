require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');
const { testConnection, syncDatabase } = require('./src/models');
const errorHandler = require('./src/middleware/errorHandler');

// Validar que JWT_SECRET esté configurado
if (!process.env.JWT_SECRET) {
  console.error('ERROR: JWT_SECRET no está definido en las variables de entorno');
  console.error('Asegúrate de tener un archivo .env con JWT_SECRET configurado');
  process.exit(1);
}

// Importar rutas
const authRoutes = require('./src/routes/authRoutes');
const productRoutes = require('./src/routes/productRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const cartRoutes = require('./src/routes/cartRoutes');
const orderRoutes = require('./src/routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /:
 *   get:
 *     summary: Health check
 *     responses:
 *       200:
 *         description: API funcionando correctamente
 */
app.get('/', (req, res) => {
    res.json({
        message: 'E-commerce API',
        version: '1.0.0',
        documentation: `/api-docs`,
        endpoints: {
            auth: '/api/auth',
            products: '/api/products',
            categories: '/api/categories',
            cart: '/api/cart',
            orders: '/api/orders'
        }
    });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
const postRoutes = require('./src/routes/postRoutes');
app.use('/api/posts', postRoutes);
const contentRoutes = require('./src/routes/contentRoutes');
app.use('/api', contentRoutes);

// Manejador de errores (debe ir al final)
app.use(errorHandler);

// Inicializar servidor
const startServer = async () => {
    try {
        // Test de conexión a la base de datos
        await testConnection();

        // Sincronizar modelos con la base de datos
        await syncDatabase();

        // Iniciar servidor
        app.listen(PORT, () => {
            console.log('═══════════════════════════════════════');
            console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
            console.log(`📚 Documentación Swagger: http://localhost:${PORT}/api-docs`);
            console.log(`🗄️  Base de datos: ${process.env.NODE_ENV || 'development'}`);
            console.log('═══════════════════════════════════════');
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;
