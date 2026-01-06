const checkRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                error: 'No autorizado',
                message: 'Usuario no autenticado'
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                error: 'Prohibido',
                message: 'No tienes permisos para realizar esta acción'
            });
        }

        next();
    };
};

module.exports = checkRole;
