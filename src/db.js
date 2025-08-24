import knex from 'knex';
import knexConfig from '../knexfile.js';
import { log } from './utils/logger.js';

const db = knex(knexConfig);

db.raw('select 1+1 as result')
  .then(() => log('Database connected'))
  .catch((e) => {
    console.error('Failed to connect to database:', e);
    process.exit(1);
  });

export default db;
