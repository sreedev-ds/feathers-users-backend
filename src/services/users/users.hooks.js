import {
  setDefaultDeletedFalse,
  sanitizeUserResult,
  enforceGenderConstraint,
  normalizeEmail
} from '../../hooks/common.js';

export const usersHooks = {
  around: {
    all: [],
    find: [setDefaultDeletedFalse, sanitizeUserResult],
    get:  [sanitizeUserResult],
    create: [normalizeEmail, enforceGenderConstraint, sanitizeUserResult],
    patch:  [normalizeEmail, enforceGenderConstraint, sanitizeUserResult],
    remove: []
  }
};
