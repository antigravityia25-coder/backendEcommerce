const { syncDatabase } = require('../models');

const migrate = async () => {
    try {
        console.log('Ejecutando migraciones...');
        await syncDatabase(false); // No force, solo crear tablas nuevas
        console.log('✓ Migraciones completadas exitosamente');
        process.exit(0);
    } catch (error) {
        console.error('✗ Error al ejecutar migraciones:', error);
        process.exit(1);
    }
};

migrate();
