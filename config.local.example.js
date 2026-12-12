// Copy this file to config.local.js in the app's data folder and fill it in.
//   The app: %APPDATA%\Y70 Dashboard\config.local.js
//   node server.js on its own: next to server.js
// config.local.js is never committed, so your own IDs stay out of the repo.
Object.assign(window.SPOTIFY_CONFIG, {
  CLIENT_ID: "your Spotify Client ID",
});
// Optional: a fixed weather spot instead of browser geolocation.
// Object.assign(window.SPOTIFY_CONFIG.WEATHER, { LAT: 0, LON: 0, LABEL: "Home" });
