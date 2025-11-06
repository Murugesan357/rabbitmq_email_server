import amqplib from 'amqplib';
import { getChannel } from '../config/rabbitmq.js';
import { EMAIL_EXCHANGE, EMAIL_ROUTING_KEY } from '../config/constants.js';

export const publishEmail = (emailData) => {
  const CHANNEL = getChannel();

  const EXCHANGE = EMAIL_EXCHANGE
  const ROUTING_KEY = EMAIL_ROUTING_KEY

  CHANNEL.publish(EXCHANGE, ROUTING_KEY, Buffer.from(JSON.stringify(emailData)), {persistent: true}, (err, ok)=>{
    if (err) console.error('Message not confirmed:', err);
    else console.log('Message confirmed by broker');
  });
  console.log('📨 Email message published:', emailData);
};
