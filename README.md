# Inmobiliaria Horizonte - Aplicación Web de Bienes Raíces

Aplicación web completa para gestión y visualización de propiedades inmobiliarias.

## Tecnologías

- **Backend:** Node.js + Express + MongoDB (Mongoose)
- **Frontend:** HTML5, CSS3 (Flexbox/Grid), JavaScript Vanilla
- **Autenticación:** JWT (JSON Web Tokens)
- **Mapas:** Leaflet + OpenStreetMap
- **Imágenes:** Almacenamiento local

## Requisitos previos

- Node.js v18 o superior
- MongoDB (local o remoto, ej. MongoDB Atlas)
- npm (incluido con Node.js)

## Instalación

1. Clonar o copiar el proyecto:

```bash
cd real-estate
```

2. Instalar dependencias del backend:

```bash
cd backend
npm install
```

3. Configurar variables de entorno:

```bash
# Desde la raíz del proyecto, copiar el archivo de ejemplo
cp .env.example .env
```

Editar el archivo `.env` con tus valores:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/realestate
JWT_SECRET=tu_secreto_seguro_aqui
ADMIN_EMAIL=admin@inmobiliaria.com
ADMIN_PASSWORD=Admin123!
```

4. Poblar la base de datos con datos de ejemplo:

```bash
cd backend
npm run seed
```

Esto creará:
- Un usuario administrador (admin@inmobiliaria.com / Admin123!)
- 9 propiedades de ejemplo

## Ejecución

### Modo desarrollo (con recarga automática):

```bash
cd backend
npm run dev
```

### Modo producción:

```bash
cd backend
npm start
```

El servidor se iniciará en `http://localhost:5000`.

## Estructura del proyecto

```
real-estate/
├── .env                    # Variables de entorno
├── .env.example            # Ejemplo de variables de entorno
├── backend/
│   ├── package.json
│   ├── server.js           # Punto de entrada del servidor
│   ├── seed.js             # Script para poblar la BD
│   ├── config/
│   │   └── db.js           # Conexión a MongoDB
│   ├── models/
│   │   ├── User.js         # Modelo de usuario (admin)
│   │   ├── Property.js     # Modelo de propiedad
│   │   └── Message.js      # Modelo de mensajes de contacto
│   ├── routes/
│   │   ├── auth.js         # Rutas de autenticación
│   │   ├── properties.js   # CRUD de propiedades
│   │   └── contact.js      # Mensajes de contacto
│   ├── middleware/
│   │   ├── auth.js         # Middleware de autenticación JWT
│   │   └── upload.js       # Middleware de carga de imágenes
│   └── uploads/            # Carpeta para imágenes subidas
├── public/
│   ├── index.html          # Página de inicio
│   ├── about.html          # Quiénes somos / contacto
│   ├── faq.html            # Preguntas frecuentes
│   ├── projects.html       # Listado de propiedades
│   ├── property-detail.html # Detalle de propiedad
│   ├── admin/
│   │   ├── login.html      # Login de administrador
│   │   ├── dashboard.html  # Dashboard
│   │   ├── properties.html # Listado admin de propiedades
│   │   └── property-form.html # Formulario crear/editar
│   ├── css/
│   │   └── styles.css      # Estilos globales
│   └── js/
│       ├── api.js          # Cliente API y utilerías
│       ├── main.js         # Funcionalidad general
│       ├── admin.js        # Funcionalidad del panel admin
│       ├── home.js         # Página de inicio
│       ├── projects.js     # Listado de propiedades
│       └── property-detail.js # Detalle de propiedad
└── README.md
```

## API Endpoints

### Autenticación
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/login` | Iniciar sesión (email + password) |
| GET | `/api/auth/verify` | Verificar token JWT |

### Propiedades (público)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/properties` | Listar propiedades (con filtros y paginación) |
| GET | `/api/properties/destacados` | Propiedades destacadas |
| GET | `/api/properties/:id` | Detalle de una propiedad |

### Propiedades (admin - requiere token)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/properties` | Crear propiedad |
| PUT | `/api/properties/:id` | Actualizar propiedad |
| DELETE | `/api/properties/:id` | Eliminar propiedad |

### Contacto
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/contact` | Enviar mensaje (público) |
| GET | `/api/contact` | Listar mensajes (admin) |
| PUT | `/api/contact/:id/leer` | Marcar como leído (admin) |
| DELETE | `/api/contact/:id` | Eliminar mensaje (admin) |

### Parámetros de filtrado (GET /api/properties)

- `tipo`: casa, departamento, terreno, local, oficina
- `precioMin`: precio mínimo
- `precioMax`: precio máximo
- `busqueda`: búsqueda por texto en título, ubicación o descripción
- `page`: número de página (default: 1)
- `limit`: resultados por página (default: 9)

## Panel de Administración

Acceder a `http://localhost:5000/admin/login.html`

Credenciales por defecto:
- **Email:** admin@inmobiliaria.com
- **Contraseña:** Admin123!

## Funcionalidades

### Páginas públicas
- **Inicio:** Banner hero, propiedades destacadas, sección de características
- **Quiénes somos:** Información de la empresa, misión, visión, valores, formulario de contacto
- **Preguntas frecuentes:** Acordeón con 10 preguntas y respuestas
- **Proyectos:** Grid de propiedades con filtros (tipo, precio), barra de búsqueda y paginación
- **Detalle de propiedad:** Galería de imágenes, especificaciones, mapa interactivo (Leaflet)

### Panel de administración
- **Login:** Autenticación segura con JWT
- **Dashboard:** Resumen con conteo de propiedades y mensajes
- **Gestión de propiedades:** CRUD completo con subida de imágenes
- **Protección de rutas:** Redirección al login si no hay sesión

## Notas

- Las imágenes se almacenan localmente en `backend/uploads/` y se sirven estáticamente.
- Para usar Leaflet no se requiere API key (OpenStreetMap es gratuito).
- El seed crea propiedades con imágenes de Unsplash (placeholder). En producción, reemplázalas con imágenes reales.
