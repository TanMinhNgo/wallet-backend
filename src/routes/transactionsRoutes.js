import express from 'express';
import transactionsController from '../controllers/transctionsController.js';

const router = express.Router();

router.get('/:userId', transactionsController.getAllTransactions);

router.post('/', transactionsController.createTransaction);

router.delete('/:id', transactionsController.deleteTransaction);

router.get('/summary/:userId', transactionsController.getTransactionSummary);

export default router;