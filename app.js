require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routers/auth.router');
const actividadRouter = require('./routers/actividades.router');
const anfitrionRouter = require('./routers/anfitriones.router');
const usuarioRouter = require('./routers/usuarios.router');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/actividades', actividadRouter);
app.use('/anfitriones', anfitrionRouter);
app.use('/usuarios', usuarioRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});