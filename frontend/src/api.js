import keycloak from "./keycloak";

export async function fetchSecure() {
  if (keycloak.token) {
    await keycloak.updateToken(30).catch(() => {});

    const res = await fetch("http://localhost:5000/api/secure", {
      headers: {
        Authorization: "Bearer " + keycloak.token
      },
      credentials: "include"
    });

    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  } else {
    throw new Error("No token; login first");
  }
}
