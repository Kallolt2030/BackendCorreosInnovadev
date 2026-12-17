
const express = require('express');
const router = express.Router();

const transporter = require('../config/email');

// Ruta para recibir el formulario
router.post('/contacto', async (req, res) => {

    try {

        const { nombre, correo, asunto, mensaje } = req.body;

        // Validar que todos los campos existan
        if (!nombre || !correo || !asunto || !mensaje) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        // Validar formato básico del correo
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValido.test(correo)) {
            return res.status(400).json({
                mensaje: 'El correo electrónico no es válido'
            });
        }

        // Configurar el correo
        const opcionesCorreo = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_TO,
            replyTo: correo,
            subject: `Contacto web: ${asunto}`,

            text: `
                Nuevo mensaje desde el formulario.

                Nombre: ${nombre}
                Correo: ${correo}
                Asunto: ${asunto}

                Mensaje:
                ${mensaje}
            `
        };

        // Enviar el correo
        await transporter.sendMail(opcionesCorreo);

        return res.status(200).json({
            mensaje: 'Correo enviado correctamente'
        });

    } catch (error) {

        console.error('Error al enviar correo:', error);

        return res.status(500).json({
            mensaje: 'Error al enviar el correo'
        });

    }

});

module.exports = router;
