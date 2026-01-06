const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Post = sequelize.define('Post', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        imageUrl: {
            type: DataTypes.STRING,
            allowNull: true
        },
        published: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        authorId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'posts',
        timestamps: true
    });

    return Post;
};
