export const setDefaultDeletedFalse = async (context, next) => {
  if (context.method === 'find') {
    context.params.query ||= {};
    if (typeof context.params.query.deleted === 'undefined') {
      context.params.query.deleted = false;
    }
  }
  await next();
};

export const sanitizeUserResult = async (context, next) => {
  await next();

  const strip = (item) => item; 

  if (Array.isArray(context.result?.data)) {
    context.result.data = context.result.data.map(strip);
  } else if (context.result && typeof context.result === 'object') {
    context.result = strip(context.result);
  }
};

export const enforceGenderConstraint = async (context, next) => {
  const allowed = ['Male', 'Female', 'Other'];
  if (['create', 'patch'].includes(context.method)) {
    const payload = context.data || {};
    if (payload.gender && !allowed.includes(payload.gender)) {
      throw new Error(`Invalid gender. Allowed: ${allowed.join(', ')}`);
    }
  }
  await next();
};

export const normalizeEmail = async (context, next) => {
  if (['create', 'patch'].includes(context.method)) {
    const payload = context.data || {};
    if (payload.email && typeof payload.email === 'string') {
      payload.email = payload.email.trim().toLowerCase();
      context.data = payload;
    }
  }
  await next();
};
