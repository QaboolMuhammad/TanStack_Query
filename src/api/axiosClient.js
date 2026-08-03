import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong while contacting the server.";

    return Promise.reject(new Error(message));
  },
);

export default axiosClient;