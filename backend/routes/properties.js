const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const { body, validationResult } = require('express-validator');

const validateProperty = [
  body('titulo').trim().notEmpty().withMessage('El titulo es obligatorio'),
  body('descripcion').trim().notEmpty().withMessage('La descripcion es obligatoria'),
  body('precio').isFloat({ min: 0 }).withMessage('El precio debe ser un numero positivo'),
  body('ubicacion').trim().notEmpty().withMessage('La ubicacion es obligatoria'),
  body('tipo').isIn(['casa', 'departamento', 'terreno', 'local', 'oficina', 'otro']).withMessage('Tipo de propiedad invalido'),
  body('area').isFloat({ min: 1 }).withMessage('El area debe ser al menos 1 m2'),
  body('habitaciones').optional().isInt({ min: 0 }).withMessage('Habitaciones debe ser un numero entero'),
  body('banos').optional().isInt({ min: 0 }).withMessage('Banos debe ser un numero entero'),
  body('destacado').optional().isBoolean(),
  body('disponible').optional().isBoolean(),
  body('lat').optional({ values: 'null' }).isFloat(),
  body('lng').optional({ values: 'null' }).isFloat()
];

router.get('/', async (req, res) => {
  try {
    const { tipo, precioMin, precioMax, busqueda, page = 1, limit = 9 } = req.query;
    const filter = {};

    if (tipo && tipo !== 'todos') filter.tipo = tipo;
    if (precioMin || precioMax) {
      filter.precio = {};
      if (precioMin) filter.precio.$gte = Number(precioMin);
      if (precioMax) filter.precio.$lte = Number(precioMax);
    }
    if (busqueda) {
      filter.$or = [
        { titulo: { $regex: busqueda, $options: 'i' } },
        { ubicacion: { $regex: busqueda, $options: 'i' } },
        { descripcion: { $regex: busqueda, $options: 'i' } }
      ];
    }

    const total = await Property.countDocuments(filter);
    const properties = await Property.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      data: properties,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.get('/destacados', async (req, res) => {
  try {
    const properties = await Property.find({ destacado: true }).limit(6);
    res.json(properties);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ msg: 'Propiedad no encontrada' });
    res.json(property);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'ID invalido' });
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.post('/', auth, upload.array('imagenes', 10), validateProperty, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const imagenes = req.files ? req.files.map(f => '/uploads/' + f.filename) : [];
    const data = {
      ...req.body,
      imagenes,
      precio: Number(req.body.precio),
      area: Number(req.body.area),
      habitaciones: req.body.habitaciones ? Number(req.body.habitaciones) : 0,
      banos: req.body.banos ? Number(req.body.banos) : 0,
      destacado: req.body.destacado === 'true' || req.body.destacado === true,
      disponible: req.body.disponible !== 'false' && req.body.disponible !== false,
      lat: req.body.lat || null,
      lng: req.body.lng || null
    };

    const property = new Property(data);
    await property.save();
    res.status(201).json(property);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.put('/:id', auth, upload.array('imagenes', 10), validateProperty, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    let property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ msg: 'Propiedad no encontrada' });

    const nuevasImagenes = req.files ? req.files.map(f => '/uploads/' + f.filename) : [];
    const imagenesFinales = req.body.imagenesExistentes
      ? (typeof req.body.imagenesExistentes === 'string'
        ? JSON.parse(req.body.imagenesExistentes)
        : req.body.imagenesExistentes)
      : property.imagenes;

    const data = {
      ...req.body,
      imagenes: [...imagenesFinales, ...nuevasImagenes],
      precio: Number(req.body.precio),
      area: Number(req.body.area),
      habitaciones: req.body.habitaciones ? Number(req.body.habitaciones) : 0,
      banos: req.body.banos ? Number(req.body.banos) : 0,
      destacado: req.body.destacado === 'true' || req.body.destacado === true,
      disponible: req.body.disponible !== 'false' && req.body.disponible !== false,
      lat: req.body.lat || null,
      lng: req.body.lng || null
    };

    property = await Property.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(property);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'ID invalido' });
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ msg: 'Propiedad no encontrada' });

    await Property.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Propiedad eliminada correctamente' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'ID invalido' });
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

module.exports = router;
