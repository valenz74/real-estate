# CONTEXTO DEL PROYECTO - Inmobiliaria Horizonte

## Ubicación del proyecto
`/home/valenz74/Documentos/Proyectos/real-estate`

## GitHub
https://github.com/valenz74/real-estate.git

## Estado actual
Proyecto completo, funcional, subido a GitHub. Seed ejecutado correctamente.

## Cómo iniciar la app
```bash
cd /home/valenz74/Documentos/Proyectos/real-estate/backend
npm run dev
# Abrir http://localhost:5000
```

## Admin credenciales
- Email: admin@inmobiliaria.com
- Password: Admin123!
- Ruta: http://localhost:5000/admin/login.html

## Configuración .env actual
- PORT=5000
- MONGODB_URI=mongodb+srv://josevalenzuelamolinaco_db_user:lxruOHXVsvpF9klu@cluster0.5kplofm.mongodb.net/realestate?retryWrites=true&w=majority
- JWT_SECRET=tu_secreto_super_seguro_cambiar_en_produccion
- ADMIN_EMAIL=admin@inmobiliaria.com
- ADMIN_PASSWORD=Admin123!

## BD
MongoDB Atlas (nube) - Cluster0
Usuario BD: josevalenzuelamolinaco_db_user / lxruOHXVsvpF9klu

## Cambios realizados

### api.js (Live Server fix)
Se agregó detección automática: si estás en Live Server (puerto != 5000), usa http://localhost:5000/api. En producción usa la URL relativa.

### Footer y datos de contacto
Actualizados en todos los HTML:
- Dirección: Pasto - Nariño - Colombia
- Teléfono: +57 323 3644603
- Email: josevalenzuelamolina.co@gmail.com
- Horario: Lun-Vie: 9:00 - 18:00 (sin cambios)

## Estructura del proyecto
real-estate/
├── backend/
│   ├── server.js, seed.js, package.json
│   ├── config/db.js
│   ├── models/ (User, Property, Message)
│   ├── routes/ (auth, properties, contact)
│   ├── middleware/ (auth JWT, upload multer)
│   └── uploads/
├── public/
│   ├── index.html (Home)
│   ├── about.html (Quiénes somos + contacto)
│   ├── faq.html (Preguntas frecuentes)
│   ├── projects.html (Listado propiedades)
│   ├── property-detail.html (Detalle + mapa)
│   ├── admin/ (login, dashboard, properties, property-form)
│   ├── css/styles.css
│   └── js/ (api, main, admin, home, projects, property-detail)
├── .env
├── .env.example
└── README.md

## Archivos en .gitignore (NO se suben a GitHub)
- node_modules/
- backend/uploads/
- .env

## Notas para producción
- Cambiar JWT_SECRET por clave segura
- Cambiar admin password
- Las imágenes de Unsplash en seed.js son placeholder
- Usar `npm start` (sin nodemon) en producción
