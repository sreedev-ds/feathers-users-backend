import 'dotenv/config';
import cors from 'cors';
import express from '@feathersjs/express';
import feathers from '@feathersjs/feathers';
import { log } from './utils/logger.js';
import db from './db.js';
import { users } from './services/users/users.service.js';

export const app = express(feathers());




// Basic config
app.set('knexClient', db);
app.set('port', process.env.PORT || 3030);

// Middlewares
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));
// app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable REST transport
app.configure(express.rest());

// Health endpoint
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Services
users(app);

// 404 & error handlers
app.use(express.notFound());
app.use(express.errorHandler({
  html: false
}));

app.on('listening', () => {
  log(`Feathers server listening on http://localhost:${app.get('port')}`);
});
