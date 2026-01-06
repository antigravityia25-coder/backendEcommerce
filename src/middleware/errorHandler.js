const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);

    // Error de validación de Sequelize
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            error: 'Error de validación',
            message: err.errors.map(e => e.message).join(', ')
        });
    }

    // Error de unicidad de Sequelize
    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({
            error: 'Conflicto',
            message: 'El registro ya existe'
        });
    }

    // Error de foreign key
    if (err.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({
            error: 'Error de referencia',
            message: 'Referencia inválida a otro registro'
        });
    }

    // Error genérico
    res.status(err.status || 500).json({
        error: err.name || 'Error del servidor',
        message: err.message || 'Ha ocurrido un error'
    });
};

module.exports = errorHandler;
