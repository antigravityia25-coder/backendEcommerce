const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
const { User, Category, Product, syncDatabase } = require('../models');

const seedData = async () => {
    try {
        console.log('Inicializando base de datos...');
        await syncDatabase(true); // Force: true para recrear tablas

        console.log('Insertando datos de prueba...');

        // Usuarios
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@ecommerce.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
        
        const admin = await User.create({
            email: adminEmail,
            password: adminPassword,
            firstName: 'Admin',
            lastName: 'Sistema',
            role: 'admin'
        });
        console.log('✓ Usuario admin creado');

        const cliente = await User.create({
            email: 'cliente@example.com',
            password: 'cliente123',
            firstName: 'Juan',
            lastName: 'Pérez',
            role: 'cliente'
        });
        console.log('✓ Usuario cliente creado');

        // Categorías
        const electronica = await Category.create({
            name: 'Electrónica',
            description: 'Dispositivos electrónicos y tecnología'
        });

        const ropa = await Category.create({
            name: 'Ropa',
            description: 'Ropa y accesorios'
        });

        const hogar = await Category.create({
            name: 'Hogar',
            description: 'Artículos para el hogar'
        });

        const libros = await Category.create({
            name: 'Libros',
            description: 'Libros y literatura'
        });
        console.log('✓ Categorías creadas');

        // Productos de Electrónica
        await Product.bulkCreate([
            {
                name: 'Laptop HP Pavilion',
                description: 'Laptop HP Pavilion 15.6", Intel Core i5, 8GB RAM, 256GB SSD',
                price: 699.99,
                stock: 15,
                imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
                categoryId: electronica.id
            },
            {
                name: 'iPhone 13',
                description: 'Apple iPhone 13 128GB, Pantalla 6.1"',
                price: 799.99,
                stock: 25,
                imageUrl: 'https://images.unsplash.com/photo-1592286927505-86db1c0e4197?w=500',
                categoryId: electronica.id
            },
            {
                name: 'Auriculares Sony WH-1000XM4',
                description: 'Auriculares inalámbricos con cancelación de ruido',
                price: 349.99,
                stock: 30,
                imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcf?w=500',
                categoryId: electronica.id
            },
            {
                name: 'Smart TV Samsung 55"',
                description: 'Smart TV Samsung 55" 4K UHD',
                price: 549.99,
                stock: 10,
                imageUrl: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500',
                categoryId: electronica.id
            },
            {
                name: 'Tablet iPad Air',
                description: 'Apple iPad Air 10.9", 64GB',
                price: 599.99,
                stock: 20,
                imageUrl: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=500',
                categoryId: electronica.id
            }
        ]);
        console.log('✓ Productos de Electrónica creados');

        // Productos de Ropa
        await Product.bulkCreate([
            {
                name: 'Camiseta Nike',
                description: 'Camiseta deportiva Nike Dri-FIT',
                price: 29.99,
                stock: 50,
                imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
                categoryId: ropa.id
            },
            {
                name: 'Jeans Levi\'s 501',
                description: 'Jeans clásicos Levi\'s 501 Original',
                price: 79.99,
                stock: 40,
                imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
                categoryId: ropa.id
            },
            {
                name: 'Zapatillas Adidas',
                description: 'Zapatillas deportivas Adidas Ultraboost',
                price: 129.99,
                stock: 35,
                imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
                categoryId: ropa.id
            },
            {
                name: 'Chaqueta North Face',
                description: 'Chaqueta impermeable North Face',
                price: 189.99,
                stock: 20,
                imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
                categoryId: ropa.id
            }
        ]);
        console.log('✓ Productos de Ropa creados');

        // Productos de Hogar
        await Product.bulkCreate([
            {
                name: 'Cafetera Nespresso',
                description: 'Cafetera Nespresso Essenza Mini',
                price: 149.99,
                stock: 25,
                imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
                categoryId: hogar.id
            },
            {
                name: 'Aspiradora Roomba',
                description: 'Robot aspiradora iRobot Roomba 692',
                price: 299.99,
                stock: 15,
                imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500',
                categoryId: hogar.id
            },
            {
                name: 'Lámpara de Escritorio',
                description: 'Lámpara LED regulable para escritorio',
                price: 39.99,
                stock: 45,
                imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
                categoryId: hogar.id
            }
        ]);
        console.log('✓ Productos de Hogar creados');

        // Productos de Libros
        await Product.bulkCreate([
            {
                name: 'El Principito',
                description: 'Libro clásico de Antoine de Saint-Exupéry',
                price: 12.99,
                stock: 60,
                imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
                categoryId: libros.id
            },
            {
                name: 'Cien Años de Soledad',
                description: 'Obra maestra de Gabriel García Márquez',
                price: 15.99,
                stock: 50,
                imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
                categoryId: libros.id
            },
            {
                name: '1984',
                description: 'Novela distópica de George Orwell',
                price: 14.99,
                stock: 55,
                imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
                categoryId: libros.id
            }
        ]);
        console.log('✓ Productos de Libros creados');

        console.log('\n═══════════════════════════════════════');
        console.log('✓ Datos de prueba insertados exitosamente');
        console.log('\nCredenciales de acceso:');
        console.log('─────────────────────────────────────');
        console.log('Admin:');
        console.log(`  Email: ${adminEmail}`);
        console.log('  Password: [PROTECTED] (Check .env or default)');
        console.log('\nCliente:');
        console.log('  Email: cliente@example.com');
        console.log('  Password: cliente123');
        console.log('═══════════════════════════════════════\n');

        process.exit(0);
    } catch (error) {
        console.error('✗ Error al insertar datos:', error);
        process.exit(1);
    }
};

seedData();
