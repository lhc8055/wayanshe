import core from '../src/index.js';

export const onRequest = (ctx) => core.fetch(ctx.request, ctx.env);
