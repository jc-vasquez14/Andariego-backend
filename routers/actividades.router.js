const express = require ("express");
const { obtenerActividades, nuevaActividad } = require('../controllers/actividades.controller');

const router = express.Router();

//Obtener todas las actividades
//http://localhost:3000/actividades/
router.get('/', obtenerActividades);

//Agregar una nueva actividad
//http://localhost:3000/actividades/nuevaActividad/:id
router.post('/nuevaActividad/:id', nuevaActividad);

module.exports = router;