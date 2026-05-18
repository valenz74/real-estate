const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El titulo es obligatorio'],
    trim: true,
    maxlength: [200, 'El titulo no puede exceder 200 caracteres']
  },
  descripcion: {
    type: String,
    required: [true, 'La descripcion es obligatoria'],
    maxlength: [2000, 'La descripcion no puede exceder 2000 caracteres']
  },
  precio: {
    type: Number,
    required: [true, 'El precio es obligatorio'],
    min: [0, 'El precio no puede ser negativo']
  },
  ubicacion: {
    type: String,
    required: [true, 'La ubicacion es obligatoria'],
    trim: true
  },
  tipo: {
    type: String,
    required: [true, 'El tipo de propiedad es obligatorio'],
    enum: ['casa', 'departamento', 'terreno', 'local', 'oficina', 'otro']
  },
  habitaciones: {
    type: Number,
    default: 0,
    min: 0
  },
  banos: {
    type: Number,
    default: 0,
    min: 0
  },
  area: {
    type: Number,
    required: [true, 'El area en m2 es obligatoria'],
    min: [1, 'El area debe ser al menos 1 m2']
  },
  imagenes: [{
    type: String
  }],
  destacado: {
    type: Boolean,
    default: false
  },
  disponible: {
    type: Boolean,
    default: true
  },
  lat: {
    type: Number,
    default: null
  },
  lng: {
    type: Number,
    default: null
  }
}, { timestamps: true });

propertySchema.index({ titulo: 'text', ubicacion: 'text', descripcion: 'text' });

module.exports = mongoose.model('Property', propertySchema);
