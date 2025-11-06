import amqplib from 'amqplib';
import { RABBITMQ_URL, EMAIL_EXCHANGE, EMAIL_QUEUE, EMAIL_ROUTING_KEY, DLQ_NAME, DLX_NAME } from './constants.js';

export const connectRabbitMQ = async () => {

  // Retry logic in case RabbitMQ is not ready
  let retries = 10;
  let delay = 2000;
  while (retries) {
    try {
      const connection = await amqplib.connect(RABBITMQ_URL);
      const channel = await connection.createChannel();
      // 1️⃣ Dead Letter Exchange (DLX)
      await channel.assertExchange(DLX_NAME, 'direct', { durable: true });

      // 2️⃣ Dead Letter Queue
      await channel.assertQueue(DLQ_NAME, { durable: true });

      // 3️⃣ Bind DLQ to DLX
      await channel.bindQueue(DLQ_NAME, DLX_NAME, 'dlx_routing_key');

      // 4️⃣ Main Exchange
      await channel.assertExchange(EMAIL_EXCHANGE, 'direct', { durable: true });

      // 5️⃣ Main Queue with TTL + DLX reference
      await channel.assertQueue(EMAIL_QUEUE, {
        durable: true,
        deadLetterExchange: DLX_NAME,
        deadLetterRoutingKey: 'dlx_routing_key', // must match the binding key
        messageTtl: 10000, // optional — messages expire after 10s if not consumed
      });

      // 6️⃣ Bind Main Queue to Main Exchange
      await channel.bindQueue(EMAIL_QUEUE, EMAIL_EXCHANGE, EMAIL_ROUTING_KEY);
      channel.prefetch(1)
      console.log('✅ Connected to RabbitMQ');
      return channel;
    } catch (err) {
      console.log(`❌ RabbitMQ not ready, retrying in 5s... (${retries} left)`);
      await new Promise(res => setTimeout(res, delay));
      delay *= 1.5; 
      retries--;
    }
  }
  throw new Error('Unable to connect to RabbitMQ');
};
