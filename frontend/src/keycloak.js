import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8081",   // Keycloak base URL
  realm: "myrealm",
  clientId: "react-app",
});

export default keycloak;
