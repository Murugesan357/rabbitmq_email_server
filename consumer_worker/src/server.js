import dotenv from 'dotenv';
dotenv.config();

import { connectRabbitMQ } from './config/rabbitmq.js';
import { startEmailConsumer } from './services/email.consumer.js';

const startServer = async () => {
  await connectRabbitMQ();
  await startEmailConsumer();
};

startServer();
