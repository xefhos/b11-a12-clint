import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://b11-a12-server-1.onrender.com", // or your backend URL
  // You can add headers, interceptors etc here if needed
});

export default axiosInstance;
