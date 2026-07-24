const mongoose = require("mongoose");

const urlDb = "mongodb://localhost:27017/movie";

// método para hacer conexión a la base de datos.
const connect = async () => {
  try {
    await mongoose.connect(urlDb);
    console.log(`Conectado con la base de datos exitosamente`);
  } catch (error) {
    console.error("Error al conectar con la base de datos:", error.message);
    // si salta excepción, controlamos y cerramos el proceso de conexión.
    process.exit(1);
  }
};

module.exports = {
  connect,
};