require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const TARGET_EMAIL = process.env.TARGET_EMAIL;

app.post('/collect', async (req, res) => {
  const payload = req.body || {};

  const subject = Nuevo envío — ${payload.timestamp || new Date().toISOString()};
  const htmlBody = `
    <h2>Nuevo envío desde la página</h2>
    <p><strong>Nombre:</strong> ${payload.form?.name || '-'}</p>
    <p><strong>Email (formulario):</strong> ${payload.form?.email || '-'}</p>
    <p><strong>Mensaje:</strong><br>${(payload.form?.message || '-').replace(/\n/g, '<br>')}</p>
    <hr>
    <pre>${JSON.stringify(payload, null, 2)}</pre>
  `;

  try {
    await transporter.sendMail({
      from: "Formulario Web" <${process.env.SMTP_USER}>,
      to: TARGET_EMAIL,
      subject,
      html: htmlBody
    });
    console.log('Correo enviado a', TARGET_EMAIL);
    res.send('ok');
  } catch (err) {
    console.error('Error enviando correo:', err);
    res.status(500).send('Error enviando correo: ' + err.message);
  }
);

app.listen(port, () => {
  console.log(Servidor corriendo en http://localhost:${port});
);