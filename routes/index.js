const express = require('express');
const router = express.Router();

// Base de datos 
const usuarios = [
  { usuario: 'admin', contrasena: '1234' }
];

const aparcamientosDB = {};

// Página principal
router.get('/', (req, res) => {
  res.render('index', { usuario: req.session.usuario || null });
});

// Login
router.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body;
  const user = usuarios.find(u => u.usuario === usuario && u.contrasena === contrasena);
  if (user) {
    req.session.usuario = usuario;
    res.json({ ok: true, usuario });
  } else {
    res.json({ ok: false, mensaje: 'Usuario o contraseña incorrectos' });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.json({ ok: true });
});

// API
router.get('/api/aparcamientos', (req, res) => {
  const usuario = req.session.usuario;
  if (!usuario) return res.status(401).json({ ok: false, mensaje: 'No autenticado' });
  res.json({ ok: true, datos: aparcamientosDB[usuario] || [] });
});

router.post('/api/aparcamientos', (req, res) => {
  const usuario = req.session.usuario;
  if (!usuario) return res.status(401).json({ ok: false, mensaje: 'No autenticado' });
  aparcamientosDB[usuario] = req.body.datos || [];
  res.json({ ok: true });
});

module.exports = router;
