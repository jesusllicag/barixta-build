// Template used only inside Docker. docker-entrypoint.sh runs `envsubst` on this file to
// produce assets/env.js on every container start, so API_URL can change without rebuilding
// the image. Do not edit env.js directly — it gets overwritten.
window.__env = {
  apiUrl: '${API_URL}'
};
