const express = require("express");
const {
  obtenerAnfitriones,
  ctaPagoAnfitrion,
  infoAnfitriones,
  infoAnfitrion,
  nuevoAnfitrion,
  eliminarAnfitrion,
} = require("../controllers/anfitriones.controller");

const router = express.Router();

//Obtener todos los anfitriones
//http://localhost:3000/anfitriones/
router.get("/", obtenerAnfitriones);

//Obtener cta de pago
//http://localhost:3000/anfitriones/ctaPago/:id
router.post("/ctaPago/:id", ctaPagoAnfitrion);

//Obtener datos anfitriones
//http://localhost:3000/anfitriones/infoAnfitriones
router.get("/infoAnfitriones", infoAnfitriones);

//Obtener datos de un anfitrion
//http://localhost:3000/anfitriones/infoAnfitrion/:id
router.post("/infoAnfitrion/:id", infoAnfitrion);

//Insertar anfitrion
//http://localhost:3000/anfitriones/nuevoAnfitrion/:id
router.post("/nuevoAnfitrion/:id", nuevoAnfitrion);

//Eliminar anfitrion
//http://localhost:3000/anfitriones/eliminarAnfitrion/:id
router.delete("/eliminarAnfitrion/:id", eliminarAnfitrion);

module.exports = router;
