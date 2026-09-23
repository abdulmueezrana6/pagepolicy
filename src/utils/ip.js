import API from "./api";
const IP_CACHE_KEY = "ip_api_cache";
const IP_API_URL = "https://ipapi.co/json/";

export const getIPInfo = async () => {
  const cached = localStorage.getItem(IP_CACHE_KEY);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (error) {
      localStorage.removeItem(IP_CACHE_KEY);
    }
  }
  const ipAPI = new API(IP_API_URL);
  const data = await ipAPI.get("/");
  localStorage.setItem(IP_CACHE_KEY, JSON.stringify(data));
  return data;
};

export const clearIPCache = () => {
  localStorage.removeItem(IP_CACHE_KEY);
};