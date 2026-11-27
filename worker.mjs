import app from './server.js';

export default {
  fetch: (request, env, executionCtx) => app.fetch(request, env, executionCtx)
};
