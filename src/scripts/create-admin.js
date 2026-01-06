const { User, sequelize } = require('../models');
const bcrypt = require('bcryptjs');

const createAdmin = async () => {
    try {
        const args = process.argv.slice(2);
        
        let email, password, firstName, lastName;

        if (args.length >= 4) {
             [email, password, firstName, lastName] = args;
        } else if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
            email = process.env.ADMIN_EMAIL;
            password = process.env.ADMIN_PASSWORD;
            firstName = process.env.ADMIN_FIRST_NAME || 'Admin';
            lastName = process.env.ADMIN_LAST_NAME || 'User';
        } else {
            console.log('Uso: node src/scripts/create-admin.js <email> <password> <firstName> <lastName>');
            console.log('O configurar variables de entorno: ADMIN_EMAIL, ADMIN_PASSWORD, [ADMIN_FIRST_NAME, ADMIN_LAST_NAME]');
            process.exit(1);
        }

        // Verificar conexión
        await sequelize.authenticate();
        console.log('Conexión a base de datos exitosa.');

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            console.error('El usuario ya existe.');
            process.exit(1);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await User.create({
            email,
            password: hashedPassword,
            firstName,
            lastName,
            role: 'admin',
            isActive: true
        });

        console.log(`\nAdministrador creado exitosamente:`);
        console.log(`ID: ${admin.id}`);
        console.log(`Nombre: ${admin.firstName} ${admin.lastName}`);
        console.log(`Email: ${admin.email}`);
        
    } catch (error) {
        console.error('Error al crear administrador:', error);
    } finally {
        await sequelize.close();
    }
};

createAdmin();
