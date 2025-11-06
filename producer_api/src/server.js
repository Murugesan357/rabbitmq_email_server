import app from './app.js'
import { connectRabbitMQ } from './config/rabbitmq.js';
const PORT = process.env.PORT || 4000;

app.listen(PORT, async() => {
  console.log(`🚀 Server is running on port ${PORT}`);

  // Connect to RabbitMQ in background
  connectRabbitMQ()
    .then(() => console.log('✅ RabbitMQ connected'))
    .catch(err => console.error('❌ RabbitMQ connection failed:', err.message));
});