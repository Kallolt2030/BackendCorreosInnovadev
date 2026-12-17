
// Importar dependencias
require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Importar rutas
const contactoRoutes = require('./routes/contacto.routes');

// Crear aplicación
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Backend de correos funcionando'
    });
});

// Registrar rutas
app.use('/api', contactoRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
