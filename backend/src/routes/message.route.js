import express from 'express';
import {
  getAllContacts,
  getMessagesByUserId,
  sendMessage,
  getChatPartners,
} from '../controller/message.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';
import { arcjetProtection } from '../middleware/arcjet.middleware.js';
const route = express.Router();
// the middlewares execute in order - so requests get rate-limited first, then authenticated.
// this is actually more efficient since unauthenticated requests get blocked by rate limiting before hitting the auth middleware.
route.use(arcjetProtection, protectRoute);

route.get('/contacts', getAllContacts);
route.get('/chats', getChatPartners);
route.get('/:id', getMessagesByUserId);
route.post('/send/:id', sendMessage);

export default route;
