export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    console.log("request", { method: request.method, path: url.pathname });
    return env.ASSETS.fetch(request);
  },
};
