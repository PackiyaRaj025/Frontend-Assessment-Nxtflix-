import { SIGN_IN_API_URL } from "../constants";

export const signIn = async (email, password) => {
  const response = await fetch(SIGN_IN_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.message || responseData.error || "Login failed");
  }

  // The token can arrive under a few different possible keys.
  // We check each one so the app keeps working even if the shape changes slightly.
  const token =
    responseData.jwt_token ||
    responseData.token ||
    responseData.jwtToken ||
    (responseData.data && responseData.data.token);

  if (!token) {
    throw new Error("Login failed: token not found in response");
  }

  return token;
};
