
const nodemailer = require('nodemailer');

// Configuración del servicio de correo
const transporter = nodemailer.createTransport({
    service: 'gmail',

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Exportamos el transportador
module.exports = transporter;
