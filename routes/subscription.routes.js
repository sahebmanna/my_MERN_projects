import { Router } from 'express';
import authorize from '../middleware/auth.middleware.js';
import { createSubscription, getUserSubscriptions } from '../controller/subscription.controller.js';

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => { res.send({ title: 'get all subscriptions' }) });

subscriptionRouter.get('/:id', (req, res) => { res.send({ title: 'get subscriptions details' }) });

subscriptionRouter.post('/', authorize, createSubscription);

subscriptionRouter.put('/:id', (req, res) => { res.send({ title: 'UPDATE subscriptions' }) });

subscriptionRouter.delete('/:id', (req, res) => { res.send({ title: 'DELETE subscriptions' }) });

subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);

subscriptionRouter.get('/:id/cancel', (req, res) => { res.send({ title: 'CANCELE subscriptions' }) });

subscriptionRouter.get('/upcoming-renewals', (req, res) => { res.send({ title: 'GET upcoming renewals' }) });

export default subscriptionRouter;