import 'dotenv/config';

const {
  DATABASE_URL,
  PG_HOST,
  PG_PORT,
  PG_DATABASE,
  PG_USER,
  PG_PASSWORD
} = process.env;

const connection = DATABASE_URL || {
  host: PG_HOST || '127.0.0.1',
  port: PG_PORT ? Number(PG_PORT) : 5432,
  database: PG_DATABASE || 'feathers_users_db',
  user: PG_USER || 'postgres',
  password: PG_PASSWORD || 'password'
};

export default {
  client: 'pg',
  connection,
  pool: { min: 2, max: 10 },
  migrations: {
    tableName: 'knex_migrations',
    directory: './migrations'
  },
  seeds: {
    directory: './seeds'
  }
};
