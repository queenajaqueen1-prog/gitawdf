export default {
  async fetch(request, env, ctx) {
    // Log ringkas, jangan log header Authorization, cookie, atau secret
    const url = new URL(request.url);
    console.log("request", {
      method: request.method,
      path: url.pathname,
      country: request.cf?.country,
    });

    return env.ASSETS.fetch(request);
  },
};
