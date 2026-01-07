# E-commerce Full Stack

Sistema completo de e-commerce con backend Node.js/Express/Sequelize y frontend Angular con Material Design.

## 🚀 Características

### Backend
- **API RESTful** con Node.js y Express
- **ORM Sequelize** con soporte para PostgreSQL (producción) y SQLite (desarrollo)
- **Autenticación JWT** con roles (admin/cliente)
- **CRUD completo** para productos, categorías, carrito y órdenes
- **Documentación Swagger** en `/api-docs`
- **Validación de datos** con express-validator
- **Manejo centralizado de errores**
- **Migraciones y seeders** con datos de prueba

### Frontend
- **Angular 18+** con TypeScript
- **Angular Material** para UI components
- **Lazy loading** de módulos
- **Guards de autenticación** y autorización
- **Interceptores HTTP** para JWT y manejo de errores
- **Servicios reactivos** con RxJS
- **Responsive design**

## 📋 Requisitos

- Node.js 18+
- npm 9+
- Angular CLI 18+ (instalado globalmente)
- PostgreSQL (opcional, solo para producción)

## 🛠️ Instalación

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd ecommerce
```

### 2. Configurar Backend

```bash
cd backend

# Instalar dependencias
npm install

# El archivo .env ya está configurado para desarrollo con SQLite
# Si necesitas cambiar configuraciones, edita el archivo .env

# Ejecutar migraciones y seeders (crea base de datos y datos de prueba)
npm run seed
```

### 3. Configurar Frontend

```bash
cd ../frontend

# Instalar dependencias
npm install
```

## 🚀 Ejecución

### Iniciar Backend

```bash
cd backend
npm run dev
```

El servidor estará disponible en:
- **API**: http://localhost:3000
- **Swagger Docs**: http://localhost:3000/api-docs

### Iniciar Frontend

```bash
cd frontend
ng serve
```

La aplicación estará disponible en: **http://localhost:4200**

## 👤 Credenciales de Prueba

### Usuario Administrador
- **Email**: admin@ecommerce.com
- **Password**: admin123
- **Permisos**: Gestión completa de productos, categorías y órdenes

### Usuario Cliente
- **Email**: cliente@example.com
- **Password**: cliente123
- **Permisos**: Compras, carrito, órdenes

## 📚 Estructura del Proyecto

### Backend

```
backend/
├── src/
│   ├── config/          # Configuraciones (DB, Swagger)
│   ├── models/          # Modelos de Sequelize
│   ├── controllers/     # Controladores de rutas
│   ├── services/        # Lógica de negocio
│   ├── middleware/      # Middleware (auth, validación, errores)
│   ├── routes/          # Definición de rutas
│   └── scripts/         # Scripts de utilidad (seed, migrate)
├── .env                 # Variables de entorno
├── package.json
└── server.js            # Punto de entrada
```

### Frontend

```
frontend/
├── src/
│   ├── app/
│   │   ├── core/              # Servicios, guards, interceptores
│   │   │   ├── guards/        # Auth y admin guards
│   │   │   ├── interceptors/  # JWT y error interceptors
│   │   │   ├── models/        # Interfaces TypeScript
│   │   │   └── services/      # Servicios HTTP
│   │   ├── shared/            # Componentes compartidos
│   │   ├── features/          # Módulos de características
│   │   │   ├── home/
│   │   │   ├── products/
│   │   │   ├── auth/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── orders/
│   │   │   └── admin/
│   │   ├── app.config.ts      # Configuración de la app
│   │   └── app.routes.ts      # Configuración de rutas
│   └── environments/          # Variables de entorno
├── angular.json
└── package.json
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/me` - Obtener usuario actual

### Productos
- `GET /api/products` - Listar productos (con filtros)
- `GET /api/products/:id` - Obtener producto
- `POST /api/products` - Crear producto (admin)
- `PUT /api/products/:id` - Actualizar producto (admin)
- `DELETE /api/products/:id` - Eliminar producto (admin)

### Categorías
- `GET /api/categories` - Listar categorías
- `GET /api/categories/:id` - Obtener categoría
- `POST /api/categories` - Crear categoría (admin)
- `PUT /api/categories/:id` - Actualizar categoría (admin)
- `DELETE /api/categories/:id` - Eliminar categoría (admin)

### Carrito
- `GET /api/cart` - Obtener carrito
- `POST /api/cart/items` - Agregar producto
- `PUT /api/cart/items/:id` - Actualizar cantidad
- `DELETE /api/cart/items/:id` - Eliminar item
- `DELETE /api/cart` - Vaciar carrito

### Órdenes
- `GET /api/orders` - Listar órdenes del usuario
- `GET /api/orders/all` - Listar todas las órdenes (admin)
- `GET /api/orders/:id` - Obtener orden
- `POST /api/orders` - Crear orden
- `PUT /api/orders/:id/status` - Actualizar estado (admin)

## 🗄️ Modelos de Base de Datos

### User
- id, email, password, firstName, lastName, role

### Product
- id, name, description, price, stock, imageUrl, categoryId

### Category
- id, name, description

### Cart
- id, userId

### CartItem
- id, cartId, productId, quantity

### Order
- id, userId, total, status, shippingAddress

### OrderItem
- id, orderId, productId, quantity, price

## 🔧 Scripts Disponibles

### Backend
```bash
npm run dev        # Iniciar en modo desarrollo con nodemon
npm start          # Iniciar en modo producción
npm run seed       # Ejecutar seeders (reinicia DB y carga datos de prueba)
npm run migrate    # Ejecutar migraciones
npm run db:reset   # Reiniciar base de datos
```

### Frontend
```bash
ng serve           # Iniciar servidor de desarrollo
ng build           # Build de producción
ng test            # Ejecutar tests
```

## 🔐 Configuración de Producción

### PostgreSQL

1. Crear base de datos PostgreSQL
2. Actualizar variables en `.env`:

```env
NODE_ENV=production
DB_HOST=tu-host
DB_PORT=5432
DB_NAME=nombre_db
DB_USER=usuario
DB_PASSWORD=contraseña
JWT_SECRET=cambiar-por-secreto-seguro
```

3. Ejecutar migraciones:
```bash
npm run migrate
npm run seed
```

## 📖 Documentación API

La documentación completa de la API está disponible en Swagger:
- **Desarrollo**: http://localhost:3000/api-docs

## 🎨 Funcionalidades del Frontend

### Páginas Públicas
- **Inicio**: Productos destacados
- **Catálogo**: Lista de productos con filtros
- **Detalle**: Información completa del producto
- **Login/Registro**: Autenticación de usuarios

### Páginas de Usuario
- **Carrito**: Gestión del carrito de compras
- **Checkout**: Proceso de pago
- **Mis Órdenes**: Historial de compras

### Panel de Administración
- **Dashboard**: Resumen de ventas
- **Productos**: CRUD de productos
- **Categorías**: Gestión de categorías
- **Órdenes**: Gestión de órdenes y estados

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia ISC.

## 👨‍💻 Soporte

Para preguntas o problemas, por favor abre un issue en el repositorio.

---

**¡Feliz codificación! 🚀**
