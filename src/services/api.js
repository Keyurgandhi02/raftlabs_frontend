import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

{
  /* Menu APIs */
}
export const fetchMenu = () => API.get("/menu");

{
  /* Orders APIs */
}
export const createOrder = (data) => API.post("/orders", data);
export const fetchOrder = (id) => API.get(`/orders/${id}`);
export const fetchAllOrders = () => API.get("/orders");
