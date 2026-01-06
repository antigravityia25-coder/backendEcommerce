const { syncDatabase } = require('../models');

const resetDatabase = async () => {
    try {
        console.log('⚠️  ADVERTENCIA: Esta acción eliminará todos los datos.');
        console.log('Reiniciando base de datos...');

        await syncDatabase(true); // Force: true para recrear tablas

        console.log('✓ Base de datos reiniciada exitosamente');
        console.log('Ejecute "npm run seed" para insertar datos de prueba');
        process.exit(0);
    } catch (error) {
        console.error('✗ Error al reiniciar la base de datos:', error);
        process.exit(1);
    }
};

resetDatabase();
