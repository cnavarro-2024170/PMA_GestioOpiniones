import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import publicationRoutes from './src/publications/publication.routes.js';

const app = express();
const PORT = process.env.PORT || 3021;

/* 🔹 MIDDLEWARES IMPORTANTES (ESTO ES LO QUE TE FALTABA) */
app.use(express.json()); // ⬅️ PERMITE BODY JSON
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

/* 🔹 CONEXIÓN A MONGODB */
mongoose.connect('mongodb://127.0.0.1:27017/gestor_opiniones')
    .then(() => console.log(' Base de datos conectada'))
    .catch(err => console.error(' Error MongoDB:', err));

/* 🔹 RUTAS */
app.use('/gestor_opiniones/v1/publications', publicationRoutes);

/* 🔹 RUTA DE PRUEBA */
app.get('/', (req, res) => {
    res.json({
        message: 'API Gestor de Opiniones funcionando '
    });
});

/* 🔹 LEVANTAR SERVIDOR */
app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
});