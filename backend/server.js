const express = require("express");
const cors = require("cors");
const session = require("express-session");
const Keycloak = require("keycloak-connect");

const app = express();

// allow requests from Vite dev server
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

const memoryStore = new session.MemoryStore();

app.use(session({
  secret: "some secret key",
  resave: false,
  saveUninitialized: true,
  store: memoryStore
}));

const kcConfig = require("./keycloak-config");
const keycloak = new Keycloak({ store: memoryStore }, kcConfig);

app.use(keycloak.middleware());

// public endpoint
app.get("/", (req, res) => {
  res.send("Express backend running");
});

// secured endpoint - user must present valid token
app.get("/api/secure", keycloak.protect(), (req, res) => {
  // keycloak attaches token and other data to req.kauth
  const kcTokenContent = req.kauth && req.kauth.grant && req.kauth.grant.access_token
    ? req.kauth.grant.access_token.content
    : null;

  res.json({
    message: "This is secure data from backend",
    tokenContent: kcTokenContent
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
