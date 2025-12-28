import axios from "axios";

export const api = axios.create({
  baseURL: 'https://authflow-backend-production.up.railway.app',
  withCredentials: true,
});