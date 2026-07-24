const express = require('express');
const {connect} = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');

// Conectar a la base de datos
connect();

const PORT = 3000;
const server = express();

// Middleware para parsear JSON
server.use(express.json());

// Usar rutas de películas
server.use('/', movieRoutes);

// Manejo de rutas no encontradas
server.use((req, res) => {
	res.status(404).json({error: 'Ruta no encontrada'});
});

// Manejador de errores global
server.use((err, req, res, next) => {
	console.error('Error no controlado:', err);
	res.status(500).json({error: 'Error interno del servidor', message: err.message});
});

server.listen(PORT, () => {
  console.log(`Server running in localhost:${PORT}`);
});