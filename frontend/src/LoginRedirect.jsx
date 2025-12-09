import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import keycloak from "./keycloak";

export default function LoginRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    keycloak
      .init({ onLoad: "login-required", checkLoginIframe: false })
      .then(authenticated => {
        if (authenticated) {
          // Navigate to Home page after successful login
          navigate("/home");
        } else {
          console.error("Not authenticated");
        }
      })
      .catch(err => {
        console.error("Keycloak init error:", err);
      });
  }, [navigate]);

  return <h2 style={{ textAlign: "center", marginTop: 80 }}>Redirecting to Keycloak...</h2>;
}
