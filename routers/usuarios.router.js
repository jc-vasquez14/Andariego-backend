const express = require ("express");
const { obtenerUsuarios, obtenerUsuariosId, obtenerUsuario, agregarUsuario, logearse, eliminarUsuario, actualizarContrasenia } = require('../controllers/usuarios.controller');

const router = express.Router();

//Logearse
//http://localhost:3000/usuarios/login
router.post('/login', logearse);

//Obtener todos los usuarios
//http://localhost:3000/usuarios/
router.get('/', obtenerUsuarios);

//Obtener id de todos los usuarios
//http://localhost:3000/usuarios/id
router.get('/id', obtenerUsuariosId);

//Obtener un usuario
//http://localhost:3000/usuarios/:id
router.get('/:id', obtenerUsuario);

//Agregar un usuario
//http://localhost:3000/usuarios/agregarUsuario
router.post('/agregarUsuario', agregarUsuario);

//Eliminar un usuario
//http://localhost:3000/usuarios/eliminarUsuario/:id
router.delete('/eliminarUsuario/:id', eliminarUsuario);

//Actualizar contraseña
//http://localhost:3000/usuarios/actualizarContrasenia/:id
router.post('/actualizarContrasenia/:id', actualizarContrasenia);

module.exports = router;