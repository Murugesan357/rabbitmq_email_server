// src/consumers/email.consumer.js
import { connectRabbitMQ } from '../config/rabbitmq.js';
import dotenv from 'dotenv';
import { logMessage } from '../util/logger.js';
import { EMAIL_QUEUE } from '../config/constants.js';
import { sendEmail } from '../util/sendmail.util.js';

dotenv.config();

export const startEmailConsumer = async () => {
  const channel = await connectRabbitMQ();
  const queueName = EMAIL_QUEUE;

  await channel.consume(
    queueName,
    async (msg) => {
      if (msg !== null) {
        const content = JSON.parse(msg.content.toString());
        logMessage(`📩 Received message: ${JSON.stringify(content)}`);

        try {
          console.log(`📤 Sending email to: ${content.to}`)

            await sendEmail(content)


          // Acknowledge message after processing
          channel.ack(msg);
        } catch (err) {
          console.error('❌ Error processing message:', err);
          
          // Option A — requeue to retry
          channel.nack(msg, false, true);

          // Option B — discard or send to dead letter queue
          // channel.nack(msg, false, false);
        }
      }
    },
    { noAck: false }
  );

  console.log(`👂 Listening for messages in queue: ${queueName}`);
};
