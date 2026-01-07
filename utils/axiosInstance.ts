import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://trinklebuddies.onrender.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

if (__DEV__) {

    console.log("DEV MODE RUNNING >>>>>>>")
  axiosInstance.interceptors.request.use(
    req => {
      console.log("➡️ REQUEST", req.method?.toUpperCase(), req.url);
      console.log("📦 DATA", req.data);
      return req;
    },
    error => Promise.reject(error)
  );

  axiosInstance.interceptors.response.use(
    res => {
      console.log("✅ RESPONSE", res.status, res.config.url);
      console.log("📥 DATA", res.data);
      return res;
    },
    err => {
      console.log("❌ ERROR", err.response?.status);
      console.log("📛 MESSAGE", err.response?.data);
      return Promise.reject(err);
    }
  );
}

export default axiosInstance;
