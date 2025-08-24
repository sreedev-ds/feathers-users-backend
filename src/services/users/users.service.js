import { KnexService } from '@feathersjs/knex';
import { usersHooks } from './users.hooks.js';

export class UsersService extends KnexService {}

export const getOptions = (app) => {
  return {
    paginate: {
      default: Number(process.env.PAGINATE_DEFAULT || 10),
      max: Number(process.env.PAGINATE_MAX || 50)
    },
    Model: app.get('knexClient'),
    name: 'users',
    id: 'id'
  };
};

export const users = (app) => {
  app.use('users', new UsersService(getOptions(app)), {
    methods: ['find', 'get', 'create', 'patch'] // we do not expose 'remove' (soft-delete via patch)
  });

  const service = app.service('users');
  service.hooks(usersHooks);
};
