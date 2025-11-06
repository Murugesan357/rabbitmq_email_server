import amqplib from 'amqplib';
import { RABBITMQ_URL, EMAIL_EXCHANGE, EMAIL_QUEUE, EMAIL_ROUTING_KEY, DLQ_NAME,DLX_NAME } from './constants.js';

let channel;
export const connectRabbitMQ = async () => {
  let retries = 10;
  let delay = 3000;
  while (retries) {
    try {
      const connection = await amqplib.connect(RABBITMQ_URL);
      channel = await connection.createConfirmChannel();

      await channel.assertExchange(EMAIL_EXCHANGE, 'direct', { durable: true });
      console.log('✅ Exchange asserted successfully');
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

export const getChannel = ()=>{
  if(!channel) throw new Error('Channel not available!, Restart the server');
  return channel;
}
