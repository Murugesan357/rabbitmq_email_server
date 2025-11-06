import dotenv from 'dotenv';
dotenv.config();

export const RABBITMQ_URL = process.env.RABBITMQ_URL;

//Main queue
export const EMAIL_EXCHANGE = process.env.EMAIL_EXCHANGE;
export const EMAIL_QUEUE = process.env.EMAIL_QUEUE;
export const EMAIL_ROUTING_KEY = process.env.EMAIL_ROUTING_KEY;

//Dead lettter queue and exchange

export const DLX_EXCHANGE = process.env.DLX_EXCHANGE;

// Dead Letter Exchange & Queue Names
export const DLX_NAME = `${EMAIL_EXCHANGE}_dlx`;  // e.g. "email_exchange_dlx"
export const DLQ_NAME = `${EMAIL_QUEUE}_dlq`;
