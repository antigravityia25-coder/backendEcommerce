const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'E-commerce API',
            version: '1.0.0',
            description: 'API REST para sistema de e-commerce con autenticación JWT',
            contact: {
                name: 'API Support',
                email: 'support@ecommerce.com'
            }
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3000}`,
                description: 'Servidor de desarrollo'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Ingrese el token JWT obtenido del login'
                }
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        email: { type: 'string', format: 'email' },
                        firstName: { type: 'string' },
                        lastName: { type: 'string' },
                        role: { type: 'string', enum: ['cliente', 'admin'] },
                        createdAt: { type: 'string', format: 'date-time' }
                    }
                },
                Product: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        name: { type: 'string' },
                        description: { type: 'string' },
                        price: { type: 'number', format: 'float' },
                        stock: { type: 'integer' },
                        imageUrl: { type: 'string' },
                        categoryId: { type: 'integer' }
                    }
                },
                Category: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        name: { type: 'string' },
                        description: { type: 'string' }
                    }
                },
                Cart: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        userId: { type: 'integer' },
                        items: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/CartItem' }
                        }
                    }
                },
                CartItem: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        productId: { type: 'integer' },
                        quantity: { type: 'integer' },
                        product: { $ref: '#/components/schemas/Product' }
                    }
                },
                Order: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        userId: { type: 'integer' },
                        total: { type: 'number', format: 'float' },
                        status: { type: 'string', enum: ['pendiente', 'pagada', 'enviada', 'entregada', 'cancelada'] },
                        shippingAddress: { type: 'string' },
                        items: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/OrderItem' }
                        }
                    }
                },
                OrderItem: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        productId: { type: 'integer' },
                        quantity: { type: 'integer' },
                        price: { type: 'number', format: 'float' }
                    }
                },
                Error: {
                    type: 'object',
                    properties: {
                        error: { type: 'string' },
                        message: { type: 'string' }
                    }
                }
            }
        },
        security: [{
            bearerAuth: []
        }]
    },
    apis: ['./src/routes/*.js', './server.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
