import axiosInstance from "./axiosInstance";

axiosInstance.interceptors.request.use(
  (config) => {
    console.log("API Request:", config.url);

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        "API Error:",
        error.response.status
      );
    } else if (error.code === "ECONNABORTED") {
      console.error("API Request Timeout");
    } else {
      console.error("Network Error");
    }

    return Promise.reject(error);
  }
);