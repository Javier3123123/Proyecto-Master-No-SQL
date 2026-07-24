const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// Ruta para obtener todas las películas
router.get('/movies', async (req, res) => {
	try {
		const movies = await Movie.find();
		return res.status(200).json(movies)
	} catch (err) {
		console.error('Error al obtener películas:', err);
		return res.status(500).json({error: 'Error al obtener películas', message: err.message});
	}
});

// Ruta para btener película por ID
router.get('/movies/id/:id', async (req, res) => {
	const id = req.params.id;
	try {
		const movie = await Movie.findById(id);
		if (movie) {
			return res.status(200).json(movie);
		} else {
			return res.status(404).json({error: 'Película no encontrada'});
		}
	} catch (err) {
		console.error('Error al buscar película por ID:', err);
		return res.status(500).json({error: 'Error al buscar película', message: err.message});
	}
});

// Ruta para obtener película por título
router.get('/movies/title/:title', async (req, res) => {
	const {title} = req.params;

	try {
		const movieByTitle = await Movie.find({ title });
		if (movieByTitle.length > 0) {
			return res.status(200).json(movieByTitle);
		} else {
			return res.status(404).json({error: 'No se encontraron películas con ese título'});
		}
	} catch (err) {
		console.error('Error al buscar película por título:', err);
		return res.status(500).json({error: 'Error al buscar película', message: err.message});
	}
});

// Ruta para obtener película por género
router.get('/movies/genre/:genre', async (req, res) => {
	const {genre} = req.params;

	try {
		const movieByGenre = await Movie.find({ genre });
		if (movieByGenre.length > 0) {
			return res.status(200).json(movieByGenre);
		} else {
			return res.status(404).json({error: 'No se encontraron películas con ese género'});
		}
	} catch (err) {
		console.error('Error al buscar película por género:', err);
		return res.status(500).json({error: 'Error al buscar película', message: err.message});
	}
});

// Ruta para obtener película por año
router.get('/movies/year/:year', async (req, res) => {
	const {year} = req.params;

	try {
		const movieByYear = await Movie.find({ year: {$gt:year} });
		if (movieByYear.length > 0) {
			return res.status(200).json(movieByYear);
		} else {
			return res.status(404).json({error: 'No se encontraron películas posteriores a ese año'});
		}
	} catch (err) {
		console.error('Error al buscar película por año:', err);
		return res.status(500).json({error: 'Error al buscar película', message: err.message});
	}
});

// Ruta para cear una nueva película
router.post('/movies', async (req, res) => {
	try {
		const {title, director, year, genre} = req.body;

		// Validar que todos los campos obligatorios estén presentes
		if (!title || !director || !year || !genre) {
			return res.status(400).json({error: 'Faltan campos obligatorios: title, director, year, genre'});
		}

		const newMovie = new Movie({
			title,
			director,
			year,
			genre
		});

		const savedMovie = await newMovie.save();
		return res.status(201).json({message: 'Película creada exitosamente', movie: savedMovie});
	} catch (err) {
		console.error('Error al crear película:', err);
		if (err.name === 'ValidationError') {
			return res.status(400).json({error: 'Error de validación', message: err.message});
		}
		return res.status(500).json({error: 'Error al crear película', message: err.message});
	}
});

// Ruta para actualizar una película
router.put('/movies/:id', async (req, res) => {
	try {
		const id = req.params.id;
		const {title, director, year, genre} = req.body;

		if (!id) {
			return res.status(400).json({error: 'ID de película no válido'});
		}

		const updateData = {};
		if (title !== undefined) updateData.title = title;
		if (director !== undefined) updateData.director = director;
		if (year !== undefined) updateData.year = year;
		if (genre !== undefined) updateData.genre = genre;

		if (Object.keys(updateData).length === 0) {
			return res.status(400).json({error: 'No hay campos para actualizar'});
		}

		const updatedMovie = await Movie.findByIdAndUpdate(id, updateData, {new: true, runValidators: true});

		if (!updatedMovie) {
			return res.status(404).json({error: 'Película no encontrada'});
		}

		return res.status(200).json({message: 'Película actualizada exitosamente', movie: updatedMovie});
	} catch (err) {
		console.error('Error al actualizar película:', err);
		if (err.name === 'ValidationError') {
			return res.status(400).json({error: 'Error de validación', message: err.message});
		}
		return res.status(500).json({error: 'Error al actualizar película', message: err.message});
	}
});

// Ruta para eliminar una película
router.delete('/movies/:id', async (req, res) => {
	try {
		const id = req.params.id;

		if (!id) {
			return res.status(400).json({error: 'ID de película no válido'});
		}

		const deletedMovie = await Movie.findByIdAndDelete(id);

		if (!deletedMovie) {
			return res.status(404).json({error: 'Película no encontrada'});
		}

		return res.status(200).json({message: 'Película eliminada exitosamente', movie: deletedMovie});
	} catch (err) {
		console.error('Error al eliminar película:', err);
		return res.status(500).json({error: 'Error al eliminar película', message: err.message});
	}
});

module.exports = router;
