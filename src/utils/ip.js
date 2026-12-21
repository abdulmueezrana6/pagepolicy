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

// export const getCountryCode = async () => {
//     try {
//         const data = await getIPInfo();
//         return data?.country_code?.toUpperCase() || "US";
//     } catch (error) {
//         console.error("Failed to get country code:", error);
//         return "US";
//     }
// };


const DEFAULT_COUNTRY = "US";

const getCountryFromNavigator = () => {
    if (typeof navigator === "undefined") {
        return DEFAULT_COUNTRY;
    }

    const languages = [
        ...(Array.isArray(navigator.languages) ? navigator.languages : []),
        navigator.language,
    ];

    for (const language of languages) {
        if (typeof language !== "string") continue;

        const value = language.trim();
        if (!value) continue;

        // Trường hợp chỉ có mã quốc gia: CN, TW, US...
        if (/^[A-Za-z]{2}$/.test(value)) {
            return value.toUpperCase();
        }

        try {
            // Hỗ trợ zh-Hans-CN, zh-Hant-TW, en-US-u-hc-h12...
            const region = new Intl.Locale(value).region?.toUpperCase();

            if (/^[A-Z]{2}$/.test(region || "")) {
                return region;
            }
        } catch {
            // Thử ngôn ngữ tiếp theo
        }
    }

    return DEFAULT_COUNTRY;
};

export const getCountryCode = async () => {
    // Ưu tiên mã quốc gia từ IP
    try {
        const data = await getIPInfo();
        const countryCode = data?.country_code?.trim().toUpperCase();

        if (/^[A-Z]{2}$/.test(countryCode || "")) {
            return countryCode;
        }
    } catch (error) {
        console.error("Failed to get country code:", error);
    }

    // Fallback sang navigator
    return getCountryFromNavigator();
};