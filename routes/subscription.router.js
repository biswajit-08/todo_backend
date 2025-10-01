import { Router } from "express";

const subscriptionRouter = Router();

// Define subscription-related routes here
subscriptionRouter.get('/', (req, res) => res.send('Subscription All plans'));
subscriptionRouter.get('/user/:id', (req, res) => res.send('Subscription By Id.'));
subscriptionRouter.put('/subscribe', (req, res) => res.send('Subscribe to a plan'));
subscriptionRouter.put('/subscribe', (req, res) => res.send('Cancele to a plan'));
subscriptionRouter.delete('/unsubscribe', (req, res) => res.send('Delete from a plan'));
subscriptionRouter.get('/status', (req, res) => res.send('Get subscription status'));

export default subscriptionRouter;