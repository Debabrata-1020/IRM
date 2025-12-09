module.exports = {
  "realm": "myrealm",
  "auth-server-url": "http://localhost:8081/",
  "ssl-required": "none",
  "resource": "express-api",
  "verify-token-audience": true,
  "credentials": {
    "secret": "PASTE_YOUR_EXPRESS_CLIENT_SECRET_HERE"
  },
  "confidential-port": 0
};
