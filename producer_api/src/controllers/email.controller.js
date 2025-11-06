// src/controllers/email.controller.js
import { publishEmail } from '../services/email.publisher.js';

export const sendEmailRequest = async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    if (!to || !subject || !body) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Send message to RabbitMQ
    await publishEmail({ to, subject, body });

    return res.status(200).json({ message: 'Email queued successfully' });
  } catch (error) {
    console.error('Error publishing email:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
