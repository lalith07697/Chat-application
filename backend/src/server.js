import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import authRoute from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import { connectDB } from './lib/db.js';
import { app, server } from './lib/socket.js';
dotenv.config();

// const app = express();
const PORT = process.env.PORT || 3000;
// These two are middleware when the user sents the obj from frontend
app.use(express.json({ limit: '10mb' }));
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(cookieParser()); // for sending and receiving cookies

app.use('/api/auth', authRoute);
app.use('/api/message', messageRoutes);

// These lines for production level
const __dirname = path.resolve();

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Server running on port http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
  });
