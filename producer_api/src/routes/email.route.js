import express from 'express';
import { sendEmailRequest } from '../controllers/email.controller.js';

const router = express.Router();

router.post('/send-email', sendEmailRequest);

export default router;
