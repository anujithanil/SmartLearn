import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

api.interceptors.request.use(
    (config) => {
        const rawToken = localStorage.getItem("token") || localStorage.getItem("access_token");
        const token = rawToken?.startsWith("Bearer ") ? rawToken.slice(7) : rawToken;

        if (token) {
            config.headers = {
                ...config.headers,
                Authorization: `Bearer ${token}`
            };
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
