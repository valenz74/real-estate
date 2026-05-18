require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const User = require('./models/User');
const Property = require('./models/Property');
const connectDB = require('./config/db');

const seed = async () => {
  await connectDB();

  const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!adminExists) {
    await User.create({
      email: process.env.ADMIN_EMAIL || 'admin@inmobiliaria.com',
      password: process.env.ADMIN_PASSWORD || 'Admin123!',
      nombre: 'Administrador'
    });
    console.log('Administrador creado');
  } else {
    console.log('El administrador ya existe');
  }

  const propCount = await Property.countDocuments();
  if (propCount === 0) {
    const sampleProperties = [
      {
        titulo: 'Casa moderna en el centro',
        descripcion: 'Hermosa casa de 3 habitaciones con acabados de lujo, cocina integral, jardin amplio y cochera para 2 autos. Ubicada en la mejor zona de la ciudad.',
        precio: 2500000,
        ubicacion: 'Av. Principal 123, Centro',
        tipo: 'casa',
        habitaciones: 3,
        banos: 2,
        area: 180,
        destacado: true,
        imagenes: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'],
        lat: 19.4326,
        lng: -99.1332
      },
      {
        titulo: 'Departamento de lujo',
        descripcion: 'Departamento en el piso 15 con vista panoramica, 2 recamaras, alberca, gimnasio y seguridad 24 hrs. Amenidades de primer nivel.',
        precio: 1800000,
        ubicacion: 'Colonia Del Valle, Ciudad',
        tipo: 'departamento',
        habitaciones: 2,
        banos: 2,
        area: 95,
        destacado: true,
        imagenes: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
        lat: 19.4126,
        lng: -99.1724
      },
      {
        titulo: 'Terreno residencial',
        descripcion: 'Terreno plano de 500 m2, ideal para construir casa habitacional. Con todos los servicios, cerca de escuelas y centros comerciales.',
        precio: 850000,
        ubicacion: 'Fraccionamiento Los Pinos, Periferia',
        tipo: 'terreno',
        area: 500,
        destacado: true,
        imagenes: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
        lat: 19.4567,
        lng: -99.2134
      },
      {
        titulo: 'Local comercial',
        descripcion: 'Local en esquina con gran afluencia peatonal y vehicular. Ideal para restaurante, tienda o consultorio. 50 m2 con entrepiso.',
        precio: 1200000,
        ubicacion: 'Zona Centro, Calle Juarez 45',
        tipo: 'local',
        habitaciones: 1,
        banos: 1,
        area: 50,
        destacado: false,
        imagenes: ['https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800']
      },
      {
        titulo: 'Casa de campo',
        descripcion: 'Casa de descanso con alberca, asador y amplio jardin. 4 habitaciones, chimenea y terraza con vista al bosque.',
        precio: 3200000,
        ubicacion: 'Carretera a Valle Verde Km 15',
        tipo: 'casa',
        habitaciones: 4,
        banos: 3,
        area: 300,
        destacado: false,
        imagenes: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800']
      },
      {
        titulo: 'Oficina ejecutiva',
        descripcion: 'Oficina amueblada en torre empresarial. Incluye recepcion, sala de juntas, 3 cubiculos y kitchenette. Estacionamiento incluido.',
        precio: 950000,
        ubicacion: 'Torre Empresarial, Av. Reforma 250',
        tipo: 'oficina',
        habitaciones: 1,
        banos: 1,
        area: 65,
        destacado: false,
        imagenes: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800']
      },
      {
        titulo: 'Departamento estudiantil',
        descripcion: 'Departamento amueblado cerca de la universidad. 1 recamara, bano completo, cocina equipada y sala-comedor. Ideal para estudiante.',
        precio: 450000,
        ubicacion: 'Colonia Universitaria, Calle 10',
        tipo: 'departamento',
        habitaciones: 1,
        banos: 1,
        area: 45,
        destacado: false,
        imagenes: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800']
      },
      {
        titulo: 'Casa en condominio',
        descripcion: 'Casa dentro de condominio con vigilancia, areas verdes, juegos infantiles y palapa. 3 recamaras, sala, comedor, cocina y jardin propio.',
        precio: 2100000,
        ubicacion: 'Residencial Santa Fe',
        tipo: 'casa',
        habitaciones: 3,
        banos: 2,
        area: 160,
        destacado: false,
        imagenes: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800']
      },
      {
        titulo: 'Terrano agricola',
        descripcion: 'Terreno de 2 hectareas con pozo de agua, ideal para cultivo o huertos. Acceso por carretera pavimentada.',
        precio: 650000,
        ubicacion: 'Ejido San Miguel, Municipio',
        tipo: 'terreno',
        area: 20000,
        destacado: false,
        imagenes: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800']
      }
    ];

    await Property.insertMany(sampleProperties);
    console.log('Propiedades de ejemplo insertadas');
  } else {
    console.log('Ya existen propiedades en la BD');
  }

  console.log('Seed completado');
  process.exit(0);
};

seed();
