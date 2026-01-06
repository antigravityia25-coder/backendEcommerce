require('dotenv').config();
const { User, sequelize } = require('../models');

async function migrateUsers() {
    try {
        console.log('Iniciando migración de usuarios...');
        await sequelize.authenticate();
        console.log('Conexión establecida.');

        // Sincronizar el modelo para asegurar que la columna existe
        await User.sync({ alter: true });
        console.log('Tabla de usuarios sincronizada.');

        // Actualizar usuarios existentes que no tienen isActive definido
        const [updatedCount] = await User.update(
            { isActive: true },
            { 
                where: { 
                    isActive: null 
                } 
            }
        );

        console.log(`Migración completada. ${updatedCount} usuarios actualizados.`);
    } catch (error) {
        console.error('Error durante la migración:', error);
    } finally {
        await sequelize.close();
    }
}

migrateUsers();
