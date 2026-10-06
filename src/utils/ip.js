import API from "./api";

const IP_CACHE_KEY = "ip_api_cache";
const IP_API_URL = "https://get.geojs.io/v1/ip/geo.json";

const EMPTY_IP_DATA = {
  "accuracy": "",
  "area_code": "",
  "asn": "",
  "city": "",
  "continent_code": "",
  "country": "",
  "country_code": "",
  "country_code3": "",
  "ip": "",
  "latitude": "",
  "longitude": "",
  "organization": "",
  "organization_name": "",
  "timezone": ""
};

export const getIPInfo = async () => {
  // 1. Check cache
  const cached = localStorage.getItem(IP_CACHE_KEY);

  if (cached) {
    try {
      const data = JSON.parse(cached);

      if (data && typeof data === "object") {
        return {
          ...EMPTY_IP_DATA,
          ...data
        };
      }
    } catch (error) {
      console.warn("Invalid IP cache:", error);
      localStorage.removeItem(IP_CACHE_KEY);
    }
  }
  const ipAPI = new API(IP_API_URL);
  // 2. API chính
  try {
    const data = await ipAPI.get("/");
    if (data && typeof data === "object") {
      const result = {
        ...EMPTY_IP_DATA,
        ...data
      };
      localStorage.setItem(
        IP_CACHE_KEY,
        JSON.stringify(result)
      );
      return result;
    }
  } catch (error) {
    console.warn("Primary IP API failed:", error);
  }
  return EMPTY_IP_DATA;
};

export const clearIPCache = () => {
  localStorage.removeItem(IP_CACHE_KEY);
};

export const getCachedCountryCode = () => {
  try {
    const cached = localStorage.getItem(IP_CACHE_KEY);
    if (!cached) return "";
    const data = JSON.parse(cached);
    return data?.country_code || "";
  } catch (error) {
    console.warn("Invalid IP cache:", error);
    return "";
  }
};