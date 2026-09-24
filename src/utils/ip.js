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
  // 1. Lấy cache
  const cached = localStorage.getItem(IP_CACHE_KEY);

  if (cached) {
    try {
      const data = JSON.parse(cached);

      // Cache hợp lệ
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

  // 2. Gọi API
  try {
    const ipAPI = new API(IP_API_URL);
    const data = await ipAPI.get("/");

    // API trả về null / undefined / dữ liệu không hợp lệ
    if (!data || typeof data !== "object") {
      return { ...EMPTY_IP_DATA };
    }

    // 3. Chuẩn hóa data
    const result = {
      ...EMPTY_IP_DATA,
      ...data
    };

    // 4. Chỉ cache khi API thực sự trả về data
    localStorage.setItem(
      IP_CACHE_KEY,
      JSON.stringify(result)
    );

    return result;
  } catch (error) {
    console.warn("Failed to get IP information:", error);

    // 5. Request lỗi -> trả JSON rỗng
    return { ...EMPTY_IP_DATA };
  }
};

export const clearIPCache = () => {
  localStorage.removeItem(IP_CACHE_KEY);
};