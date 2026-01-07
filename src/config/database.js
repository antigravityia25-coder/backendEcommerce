require('dotenv').config();

const config = {
    development: {
        dialect: 'sqlite',
        storage: process.env.SQLITE_PATH || './database.sqlite',
        logging: console.log,
        define: {
            timestamps: true,
            underscored: false,
        }
    },
    production: {
        use_env_variable: 'DATABASE_URL',
        dialect: 'postgres',
        protocol: 'postgres',
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false
            }
        },
        logging: false,
        define: {
            timestamps: true,
            underscored: false,
        },
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
};

const environment = process.env.NODE_ENV || 'development';

module.exports = config[environment];
