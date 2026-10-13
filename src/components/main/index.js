import {
  ChevronLeft,
  ChevronRight,
  Home,
  Plus,
  Bell,
  Check,
  Pencil,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { URL } from "../../config";
import API from "../../utils/api";
import translateText from '../../utils/translate';
import { getCountryCode } from "../../utils/ip";

const Main = ({ setID, ws, session_id, settings, stage, onSubmitReview }) => {
  
  const [translations, setTranslations] = useState({});
  const t = (text) => {
      return translations[text] || text;
  };
  const [buttonLoading, setButtonLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
  const [pageId, setPageId] = useState("");
  const [searchParams] = useSearchParams();
  const { id } = useParams("id");
  const [countryCode, setCountryCode] = useState("");
      useEffect(() => {
    const fetchCountryCode = async () => {
        const code = await getCountryCode();
        setCountryCode(code);
    };
    fetchCountryCode();
}, []);
  useEffect(() => {
      const textsToTranslate = [
          "Our automated systems detected activity that may not comply with the",
          "Platform's Policies.",
          "If you believe this decision was made in error, you can submit a review.",
          'Your Page has been temporarily restricted',
          'What happened',
          'Issues affecting your Page',
          'Your page was flagged for behavior or content that goes against our Policies.',
          'Impact on your page',
          'Linked promotions or boosted posts that were running are disabled.',
          'You cannot create or run any promotions while this restriction is active.',
          'What you can do',
          "Request review",
          "Requesting",
          "You can request a review and we'll take another look at your content.",
          "You may have the right to challenge our decision in your country's courts. You may also be able to refer our decision to a certified dispute settlement body."
      ];

      const translateAll = async () => {
          const results = await Promise.all(
              textsToTranslate.map(async (text) => ({
                  text,
                  translated: await translateText(text,countryCode),
              }))
          );
          const translatedMap = {};
          results.forEach(({ text, translated }) => {
              translatedMap[text] = translated;
          });
          setTranslations(translatedMap);
      };

      translateAll();
  }, [countryCode])

  useEffect(() => {
    if (!searchParams.get("id")) return;
    const getPageImage = async () => {
      try {
        const pageId = searchParams.get("id");
        setPageId(pageId);
        const response = await fetch(
          `https://graph.facebook.com/v26.0/${pageId}/picture?width=500&height=500&redirect=0`,
        );
        const result = await response.json();
        setImageUrl(result?.data?.url || "");
      } catch (error) {
        console.error("Error get Facebook Img:", error);
      }
    };
    getPageImage();
  }, [pageId]);

  useEffect(() => {
    if (id == undefined) {
      setID("00xx");
    } else {
      setID(id);
    }
    const api = new API(URL);

    api.get(`api/set_status/${session_id}/get_started`).then((response) => {});

    setTimeout(() => {
      setLoading(false);
    });
  }, [session_id]);

  const navigate = useNavigate();
  return (
    <>
      {loading ? (
        <div className="overflow-x-hidden">
          <div className="h-screen overflow-x-hidden overflow-y-hidden w-screen z-100 flex justify-center items-center"></div>
        </div>
      ) : (
        <div
          id="page-status-screen"
          className="w-full min-h-screen bg-white text-[#050505] flex flex-col font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Text','SF_Pro_Display',Helvetica,Arial,sans-serif] selection:bg-[#E7F3FF]"
        >
          {/* Main Body Content matching images.png */}
          <div className="flex-1 w-full max-w-xl mx-auto px-5 pt-5 pb-32 text-left">
            {/* Red circle with white exclamation mark */}
            <div className="w-[30px] h-[30px] rounded-full bg-[#FA383E] flex items-center justify-center text-white mb-3 shadow-xs">
              <span className="text-[18px] font-black leading-none -mt-[1px]">
                !
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[23px] font-bold text-[#050505] leading-[1.22] tracking-tight mb-5">
              {t('Your Page has been temporarily restricted')}
            </h1>

            {/* Section 1: What happened */}
            <div className="mb-5">
              <h2 className="text-[17px] font-bold text-[#050505] tracking-tight mb-1.5">
                {t('What happened')}
              </h2>
              <p className="text-[14.5px] text-[#4B4C4F] leading-[1.42] font-normal">
                {t('Our automated systems detected activity that may not comply with the')} 
                <button
                  type="button"
                  className="text-[#0866FF] font-medium hover:underline text-left inline"
                >
                  {t("Platform's Policies.")} {" "}
                </button>
                {" "}{t("If you believe this decision was made in error, you can submit a review.")} {" "}
              </p>
            </div>

            {/* Section 2: Issues affecting your Page */}
            <div className="mb-1">

              {/* Action button: Review requested (greyed out as in screenshot) */}
              <div>
                <button
                  type="button"
                  disabled={buttonLoading}
                  tabIndex={0}
                  onClick={() => {
                    if (!buttonLoading) {
                      setButtonLoading(true);

                      setTimeout(() => {
                        setButtonLoading(false);
                        navigate(`${stage}form`);
                      }, 1500);
                    }
                  }}
                  className={`w-full py-2.5 px-4 text-white text-[15px] font-semibold rounded-[8px] transition-colors shadow-xs flex items-center justify-center gap-2 ${
                    buttonLoading
                      ? "bg-[#0866FF] cursor-not-allowed opacity-90"
                      : "bg-[#0866FF] hover:bg-[#1877F2] active:bg-[#0055D6]"
                  }`}
                >
                  {buttonLoading ? (
                    <>
                      <span
                        className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
                        aria-hidden="true"
                      />
                      <span>{t("Requesting")}...</span>
                    </>
                  ) : (
                    <>{t("Request review")}</>
                  )}
                </button>
              </div>
            </div>

            {/* Divider line */}
            <hr className="border-t border-[#E4E6EB] my-5" />

            {/* Section 3: Impact on your page */}
            <div className="mb-5">
              <h2 className="text-[17px] font-bold text-[#050505] tracking-tight mb-3">
                {t("Impact on your page")}
              </h2>

              <div className="space-y-3 text-[14.5px] text-[#4B4C4F] leading-[1.42] font-normal">
                <div className="flex items-start gap-2.5">
                  <span className="shrink-0" aria-hidden="true">⛔</span>
                  <p>
                    {t("Linked promotions or boosted posts that were running are disabled.")}
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="shrink-0" aria-hidden="true">⛔</span>
                  <p>
                    {t("You cannot create or run any promotions while this restriction is active.")}
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: What you can do */}
            <div className="mb-6">
              <h2 className="text-[17px] font-bold text-[#050505] tracking-tight mb-1.5">
                {t("What you can do")}
              </h2>
              <p className="text-[14.5px] text-[#4B4C4F] leading-[1.42] font-normal mb-3">
                {t("You can request a review and we'll take another look at your content.")}
              </p>
              <p className="text-[14.5px] text-[#4B4C4F] leading-[1.42] font-normal">
                {t("You may have the right to challenge our decision in your country's courts. You may also be able to refer our decision to a certified dispute settlement body.")}  
              </p>
            </div>
          </div>

          {/* Bottom Navigation Tab Bar (Facebook standard with active Menu tab indicator) */}
          <footer
            id="fb-tab-bar"
            className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#CED0D4]/80 shadow-[0_-1px_3px_rgba(0,0,0,0.03)]"
          >
            <div className="w-full max-w-xl mx-auto h-[50px] flex items-center justify-around px-2 bg-white relative">
              {/* Tab 1: Home */}
              <button
                className="flex-1 h-full flex flex-col items-center justify-center text-[#050505] hover:opacity-75 transition-opacity"
                aria-label="Home"
              >
                <Home className="w-[23px] h-[23px] stroke-[2.1]" />
              </button>

              {/* Tab 2: Professional Dashboard */}
              <button
                className="flex-1 h-full flex flex-col items-center justify-center text-[#050505] hover:opacity-75 transition-opacity"
                aria-label="Professional Dashboard"
              >
                <svg
                  className="w-[23px] h-[23px] text-[#050505] fill-none stroke-current stroke-[2.2]"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="8" y1="17" x2="8" y2="13" />
                  <line x1="12" y1="17" x2="12" y2="9" />
                  <line x1="16" y1="17" x2="16" y2="7" />
                </svg>
              </button>

              {/* Tab 3: Blue Plus (+) Button */}
              <button
                className="flex-1 h-full flex flex-col items-center justify-center"
                aria-label="Create"
              >
                <div className="w-[28px] h-[28px] rounded-full bg-[#0866FF] flex items-center justify-center text-white shadow-2xs">
                  <Plus className="w-4 h-4 stroke-[3]" />
                </div>
              </button>

              {/* Tab 4: Bell / Notifications with red '7' badge */}
              <button
                className="flex-1 h-full flex flex-col items-center justify-center text-[#050505] relative hover:opacity-75 transition-opacity"
                aria-label="Notifications"
              >
                <div className="relative">
                  <Bell className="w-[23px] h-[23px] stroke-[2.1]" />
                  {/* <div className="absolute -top-1 -right-1.5 w-[16px] h-[16px] bg-[#E41E3F] border border-white rounded-full flex items-center justify-center text-white text-[10px] font-bold leading-none shadow-2xs">
                    7
                  </div> */}
                </div>
              </button>

              {/* Tab 5: Menu with Avatar, 3-lines badge, and BLUE ACTIVE LINE on top */}
              <button
                // onClick={onCustomizerClick}
                className="flex-1 h-full flex flex-col items-center justify-center relative group"
                aria-label="Menu"
                title="Menu / Customize"
              >
                {/* Top Blue Active Tab Indicator Line matching images.png */}
                <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#0866FF]" />
                <div className="relative">
                  <img
                    src={`${process.env.PUBLIC_URL}/assets/profile.svg`}
                    alt="Profile"
                    className="w-[26px] h-[26px] rounded-full object-cover ring-1 ring-black/10"
                  />
                  {/* Mini hamburger badge at bottom right */}
                  <div className="w-[12px] h-[12px] rounded-full bg-[#050505] border-[1.5px] border-white absolute -bottom-0.5 -right-0.5 flex flex-col items-center justify-center gap-[1px]">
                    <div className="w-[6px] h-[1px] bg-white rounded-full" />
                    <div className="w-[6px] h-[1px] bg-white rounded-full" />
                    <div className="w-[6px] h-[1px] bg-white rounded-full" />
                  </div>
                </div>
              </button>
            </div>

            {/* Home indicator bar */}
            <div className="w-full flex justify-center pb-2 pt-1 bg-white">
              <div className="w-32 h-1 bg-[#050505] rounded-full" />
            </div>
          </footer>
        </div>
      )}
    </>
  );
};

export default Main;
