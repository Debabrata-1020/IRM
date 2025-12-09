import React from "react";
import keycloak from "./keycloak";

export default function Home() {
  if (!keycloak.authenticated) {
    return <p style={{ textAlign: "center", marginTop: 80 }}>You are not logged in.</p>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: 80 }}>
      <h1>Welcome to the Home Page!</h1>
      <p>You are successfully logged in as <strong>{keycloak.tokenParsed?.preferred_username}</strong>.</p>
      <button onClick={() => keycloak.logout()}>Logout</button>
    </div>
  );
}
