import nodemailer from 'nodemailer';

// Configuración del transporter de correos
export const createEmailTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: process.env.EMAIL_PORT == 465, // true para puerto 465, false para otros puertos
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Función para enviar correo de confirmación de cita
export const enviarCorreoConfirmacion = async (datos) => {
  const { nombre, email, fecha, hora, meetLink = '' } = datos;
  
  // ENVÍO DE CORREOS DESACTIVADO TEMPORALMENTE
  // Para reactivar: descomentar el código de abajo y comentar el return siguiente
  
  console.log('[MODO DESARROLLO] Simulating email send to:', email);
  console.log('[MODO DESARROLLO] Email data:', {
    to: email,
    nombre,
    fecha,
    hora,
    meetLink: meetLink || 'No Meet link provided'
  });
  
  // Simular un envío exitoso
  return { 
    success: true, 
    messageId: `dev-${Date.now()}`,
    mode: 'development-simulation'
  };
  
  /* 
  // CÓDIGO ORIGINAL PARA REACTIVAR CORREOS:
  const transporter = createEmailTransporter();
  
  // Formatear fecha para mostrar en el correo
  const fechaFormateada = new Date(fecha).toLocaleDateString('es-CL', { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit' 
  });
  
  // Mensaje simple y directo
  const mensajeTexto = `¡Hola, ${nombre}!

Tu hora ha sido reservada exitosamente.

Fecha: ${fechaFormateada}
Hora: ${hora}

Te esperamos. Si tienes dudas o deseas reagendar tu hora, responde este correo o escríbenos al WhatsApp +56 9 7322 2089.

${meetLink ? `Enlace para la videollamada: ${meetLink}\n\n` : ''}Medify Agenda`;

  const mailOptions = {
    from: `"Medify Agenda" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Cita confirmada - ${fechaFormateada} a las ${hora}`,
    text: mensajeTexto,
  };

  try {
    const result = await transporter.sendMail(mailOptions);
    console.log('Correo de confirmación enviado exitosamente:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Error enviando correo de confirmación:', error);
    return { success: false, error: error.message };
  }
  */
};