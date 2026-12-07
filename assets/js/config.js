// assets/js/config.js

const CONFIG = {
  // Ganti URL di bawah ini dengan URL publik backend Anda yang sudah di-deploy (wajib https://)
  API_BASE_URL: "https://api-yuka-store.up.railway.app/api",

  // Daftar endpoint API backend (sesuaikan dengan route di backend Anda)
  ENDPOINTS: {
    PRODUCTS: "/products",
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
  },

  // Helper untuk mengambil header standar + token autentikasi (jika user sudah login)
  getHeaders() {
    const token = localStorage.getItem("yuka_token");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  },
};