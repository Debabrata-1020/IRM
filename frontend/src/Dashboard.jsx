import React, { useEffect, useState } from "react";
import keycloak from "./keycloak";
import { useNavigate } from "react-router-dom";
import { fetchSecure } from "./api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [secureResp, setSecureResp] = useState("");

  useEffect(() => {
    // check if user is already logged in
    keycloak.init({ onLoad: "check-sso", checkLoginIframe: false }).then(authenticated => {
      if (authenticated) {
        setUser(keycloak.tokenParsed);
        navigate("/home"); // auto-navigate to Home if already logged in
      }
    });
  }, [navigate]);

  const handleGetStarted = () => {
    // trigger Keycloak login
    keycloak.login();
  };

  const callBackend = async () => {
    try {
      const data = await fetchSecure();
      setSecureResp(JSON.stringify(data));
    } catch (err) {
      setSecureResp("Error: " + (err.message || err));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 80 }}>
      <h1>Dashboard</h1>

      {user ? (
        <>
          <p>Welcome, <strong>{user.preferred_username || user.email || user.sub}</strong></p>
          <button onClick={() => keycloak.logout()}>Logout</button>
          <div style={{ marginTop: 20 }}>
            <button onClick={callBackend}>Call Secure Backend</button>
            <div style={{ marginTop: 10 }}>{secureResp}</div>
          </div>
        </>
      ) : (
        <>
          <p>You are not logged in.</p>
          <button onClick={handleGetStarted} style={{ padding: "12px 20px", fontSize: 16 }}>
            Get Started
          </button>
        </>
      )}
    </div>
  );
}
