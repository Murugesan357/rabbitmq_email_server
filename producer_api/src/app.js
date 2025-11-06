import express from 'express'
import router from './routes/email.route.js';

const app = express();

app.use(express.json());

app.use((req, res, next)=>{
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
    next();
})
app.use('/api', router);

export default app;