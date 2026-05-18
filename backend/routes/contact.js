const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

router.post('/', async (req, res) => {
  try {
    const { nombre, email, telefono, mensaje } = req.body;

    if (!nombre || !email || !mensaje) {
      return res.status(400).json({ msg: 'Nombre, email y mensaje son obligatorios' });
    }

    const newMessage = new Message({ nombre, email, telefono, mensaje });
    await newMessage.save();

    res.status(201).json({ msg: 'Mensaje enviado correctamente' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.get('/', require('../middleware/auth'), async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.put('/:id/leer', require('../middleware/auth'), async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(req.params.id, { leido: true }, { new: true });
    if (!msg) return res.status(404).json({ msg: 'Mensaje no encontrado' });
    res.json(msg);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

router.delete('/:id', require('../middleware/auth'), async (req, res) => {
  try {
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) return res.status(404).json({ msg: 'Mensaje no encontrado' });
    res.json({ msg: 'Mensaje eliminado' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Error del servidor' });
  }
});

module.exports = router;
