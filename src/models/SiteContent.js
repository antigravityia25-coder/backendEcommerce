const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const SiteContent = sequelize.define('SiteContent', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        key: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        value: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {
        tableName: 'site_contents',
        timestamps: true
    });

    return SiteContent;
};
