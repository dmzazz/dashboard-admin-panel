import sha256 from "crypto-js/sha256";
import Cookies from "js-cookie";

export function hashPassword(password: string) {
  return sha256(password).toString();
}

export function setAuthToken(token: string) {
  Cookies.set("token", token, { expires: 1000 / 1440 });
}

export function getAuthToken() {
  return Cookies.get("token");
}

export function clearAuthToken() {
  Cookies.remove("token");
}
