import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { initDB } from './config/db.js';
import transactionsRoutes from './routes/transactionsRoutes.js';
import rateLimiter from './middleware/rateLimiter.js';

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

app.use('/api/transactions', transactionsRoutes);
 
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
});
