import API from "./api";

const IP_CACHE_KEY = "ip_api_cache";
const IP_API_URL = "https://ipapi.co/json";

const EMPTY_IP_DATA = {
  ip: "",
  network: "",
  version: "",
  city: "",
  region: "",
  region_code: "",
  country: "",
  country_name: "",
  country_code: "",
  country_code_iso3: "",
  country_capital: "",
  country_tld: "",
  continent_code: "",
  in_eu: false,
  postal: "",
  latitude: "",
  longitude: "",
  timezone: "",
  utc_offset: "",
  country_calling_code: "",
  currency: "",
  currency_name: "",
  languages: "",
  country_area: "",
  country_population: "",
  asn: "",
  org: ""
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

  // 3. API thứ 2
  try {
    const data = await ipAPI.get("api/ip-data");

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
    console.warn("Fallback IP API failed:", error);
  }
  // 4. Cả 2 API đều lỗi
  return EMPTY_IP_DATA;
};

export const clearIPCache = () => {
  localStorage.removeItem(IP_CACHE_KEY);
};