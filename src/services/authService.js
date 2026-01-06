const jwt = require('jsonwebtoken');
const { User, Cart } = require('../models');

class AuthService {
    // Generar JWT token
    generateToken(user) {
        return jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );
    }

    // Registrar nuevo usuario
    async register(userData) {
        const { email, password, firstName, lastName, phoneNumber } = userData;

        // Verificar si el usuario ya existe
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            throw new Error('El email ya está registrado');
        }

        // Crear usuario
        const user = await User.create({
            email,
            password,
            firstName,
            lastName,
            phoneNumber,
            role: 'cliente'
        });

        // Crear carrito para el usuario
        await Cart.create({ userId: user.id });

        // Generar token
        const token = this.generateToken(user);

        return {
            user: user.toJSON(),
            token
        };
    }

    // Login
    async login(email, password) {
        // Buscar usuario
        const user = await User.findOne({ where: { email } });
        if (!user) {
            throw new Error('Credenciales inválidas');
        }

        if (!user.isActive) {
            throw new Error('Usuario desactivado');
        }

        // Verificar password
        const isValidPassword = await user.comparePassword(password);
        if (!isValidPassword) {
            throw new Error('Credenciales inválidas');
        }

        // Generar token
        const token = this.generateToken(user);

        return {
            user: user.toJSON(),
            token
        };
    }

    // ... (omitted existing methods) ...

    // Crear administrador
    async createAdmin(userData) {
        const { email, password, firstName, lastName, phoneNumber } = userData;
        
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            throw new Error('El email ya está registrado');
        }

        const user = await User.create({
            email,
            password,
            firstName,
            lastName,
            phoneNumber,
            role: 'admin',
            isActive: true
        });

        return user.toJSON();
    }

    // Actualizar estado de usuario
    async updateUserStatus(userId, isActive) {
        const user = await User.findByPk(userId);
        if (!user) {
            throw new Error('Usuario no encontrado');
        }
        user.isActive = isActive;
        await user.save();
        return user.toJSON();
    }
    // Obtener usuario actual
    async getCurrentUser(userId) {
        const user = await User.findByPk(userId);
        if (!user) {
            throw new Error('Usuario no encontrado');
        }
        return user.toJSON();
    }

    // Obtener todos los usuarios (Admin)
    async getAllUsers() {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        });
        
        // Asegurar que isActive tenga valor para usuarios existentes (migración en tiempo de ejecución)
        return users.map(user => {
            const userData = user.toJSON();
            if (userData.isActive === undefined || userData.isActive === null) {
                userData.isActive = true;
            }
            return userData;
        });
    }
}

module.exports = new AuthService();
