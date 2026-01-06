const { Sequelize } = require('sequelize');
const dbConfig = require('../config/database');

// Crear instancia de Sequelize
const sequelize = new Sequelize(dbConfig);

// Importar modelos
const User = require('./User')(sequelize);
const Category = require('./Category')(sequelize);
const Product = require('./Product')(sequelize);
const Cart = require('./Cart')(sequelize);
const CartItem = require('./CartItem')(sequelize);
const Order = require('./Order')(sequelize);
const OrderItem = require('./OrderItem')(sequelize);

// Definir relaciones
// User - Cart (1:1)
User.hasOne(Cart, { foreignKey: 'userId', onDelete: 'CASCADE' });
Cart.belongsTo(User, { foreignKey: 'userId' });

// Cart - CartItem (1:N)
Cart.hasMany(CartItem, { foreignKey: 'cartId', as: 'items', onDelete: 'CASCADE' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId' });

// Product - CartItem (1:N)
Product.hasMany(CartItem, { foreignKey: 'productId' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });

// Category - Product (1:N)
Category.hasMany(Product, { foreignKey: 'categoryId', onDelete: 'SET NULL' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });

// User - Order (1:N)
User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

// Order - OrderItem (1:N)
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

// Product - OrderItem (1:N)
Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });

// User - Post (1:N)
const Post = require('./Post')(sequelize);
User.hasMany(Post, { foreignKey: 'authorId', onDelete: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'authorId' });

// Site Content
const SiteContent = require('./SiteContent')(sequelize);

// Comments
const Comment = require('./Comment')(sequelize);
User.hasMany(Comment, { foreignKey: 'userId', onDelete: 'SET NULL' });
Comment.belongsTo(User, { foreignKey: 'userId' });

// Test de conexión
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('✓ Conexión a la base de datos exitosa');
    } catch (error) {
        console.error('✗ Error al conectar con la base de datos:', error);
    }
};

// Sincronizar modelos
const syncDatabase = async (force = false) => {
    try {
        await sequelize.sync({ force });
        console.log(`✓ Base de datos sincronizada ${force ? '(force: true)' : ''}`);
    } catch (error) {
        console.error('✗ Error al sincronizar la base de datos:', error);
    }
};

module.exports = {
    sequelize,
    User,
    Category,
    Product,
    Cart,
    CartItem,
    Order,
    OrderItem,
    Post,
    SiteContent,
    Comment,
    testConnection,
    syncDatabase
};
