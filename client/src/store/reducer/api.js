import axios from "axios";
export const api = axios.create({
  // baseURL: `http://localhost:7804/api`,
  baseURL: `/api`,
  withCredentials:true
  // baseURL: `https://demo.go-drop.in/api`,
});
// export const host = "http://localhost:7804";
// export const host = "https://demo.go-drop.in";
export const host = "/";
