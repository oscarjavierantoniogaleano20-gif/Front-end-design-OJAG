const express = require('express');
const app = express();
const PORT = 3000;

// Recibiendo JSON
app.use(express.json());

// Permitir conexión desde el lado del cliente
const cors = require('cors');
app.use(cors());

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ mensaje: "Servidor funcionando correctamente" });
});

// Ruta para recibir datos del formulario
app.post("/api/datos", (req, res) => {
  const { name01, email01, personal_identification01, password01 } = req.body;

  // Validación básica
  if (!name01 || !email01 || !personal_identification01 || !password01) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  // Simulación de guardado en base de datos
  console.log("Nuevo registro: ", name01, email01, personal_identification01, password01);

  res.json({ mensaje: "Datos recibidos correctamente" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});