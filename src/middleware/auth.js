const jwt = require('jsonwebtoken');
const { User } = require('../models');

const auth = async (req, res, next) => {
    try {
        // Obtener token del header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                error: 'No autorizado',
                message: 'Token no proporcionado'
            });
        }

        const token = authHeader.substring(7); // Remover 'Bearer '

        // Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Buscar usuario
        const user = await User.findByPk(decoded.id);

        if (!user) {
            return res.status(401).json({
                error: 'No autorizado',
                message: 'Usuario no encontrado'
            });
        }

        // Agregar usuario a la request
        req.user = user;
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                error: 'No autorizado',
                message: 'Token inválido'
            });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                error: 'No autorizado',
                message: 'Token expirado'
            });
        }
        res.status(500).json({
            error: 'Error del servidor',
            message: error.message
        });
    }
};

module.exports = auth;
