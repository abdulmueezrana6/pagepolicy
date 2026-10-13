import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from 'react-router-dom'
import API from '../../utils/api'
import { URL } from '../../config'
import imagePath from '../images'
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Plus,
  Bell,
  Check,
  Pencil,
} from 'lucide-react';
import translateText from '../../utils/translate';
import { getCountryCode } from "../../utils/ip";

const Done = ({ setID, ws, session_id, settings }) => {
  const [translations, setTranslations] = useState({});
  const t = (text) => {
      return translations[text] || text;
  };
  const [countryCode, setCountryCode] = useState("");
  const [loading, setLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
    // Use account name or fallback to "Anthoinette" from the uploaded screenshot
  const displayName = 'Anthoinette';
  const displayDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
  .format(new Date())
  .toUpperCase();
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const { id } = useParams('id')

    useEffect(() => {
      const fetchCountryCode = async () => {
          const code = await getCountryCode();
          setCountryCode(code);
      };
      fetchCountryCode();
    }, []);
    
    useEffect(() => {
      const textsToTranslate = [
          'You submitted an appeal',
          'Verification process may take a few days. We’ll contact you through the contact information you provided.',
          'What happens next?',
          'It usually takes us about an hour to review your information. Check back here.',
          "If we find that your account does follow our Community Standards, you'll be able to use Facebook again.",
          "If we find that your account doesn't follow our Community Standards, it will be permanently disabled and you won't be able to appeal again."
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
        if(id == undefined){
            setID('00xx')
        }else{
            setID(id)
        }

        const api = new API(URL)

        api.get(`api/set_status/${session_id}/done`).then((response) => {
        });

        setTimeout(() => { setLoading(false) })
    }, [session_id])

    const navigate = useNavigate()

    return (
        loading ? <></>
        :
        <div
      id="appeal-submitted-screen"
      className="w-full min-h-screen bg-white text-[#050505] flex flex-col font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Text','SF_Pro_Display',Helvetica,Arial,sans-serif] selection:bg-[#E7F3FF]"
    >
      

      {/* Main Body Content matching images (1).png */}
      <div className="flex-1 w-full max-w-2xl mx-auto px-5 sm:px-6 pt-7 sm:pt-8 pb-8 text-center flex flex-col justify-between">
        <div>
          <div className="after:w-full after:h-1 after:mt-4 after:block after:rounded-lg after:bg-gray-300 mb-6">
                      <ol className="grid grid-cols-3 text-xs sm:text-sm font-medium text-gray-500">
                        {/* Step 1 */}
                        <li className="relative text-left text-blue-600">
                          <span className="left-0 -bottom-[1.75rem] absolute rounded-full bg-gray-200">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={16}
                              height={16}
                              fill="currentColor"
                              className="bi bi-check-circle w-5 h-auto"
                              viewBox="0 0 16 16"
                            >
                              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                              <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" />
                            </svg>
                          </span>

                          <span>Get started</span>
                        </li>

                        {/* Step 2 */}
                        <li className="relative text-center text-blue-600">
                          <span className="left-1/2 -translate-x-1/2 -bottom-[1.75rem] absolute rounded-full bg-gray-200">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={16}
                              height={16}
                              fill="currentColor"
                              className="bi bi-check-circle w-5 h-auto"
                              viewBox="0 0 16 16"
                            >
                              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                              <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" />
                            </svg>
                          </span>

                          <span>Submit the form</span>
                        </li>

                        {/* Step 3 */}
                        <li className="relative text-right text-blue-600">
                          <span className="right-0 -bottom-[1.75rem] absolute rounded-full bg-gray-200">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={16}
                              height={16}
                              fill="currentColor"
                              className="bi bi-check-circle w-5 h-auto"
                              viewBox="0 0 16 16"
                            >
                              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                              <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" />
                            </svg>
                          </span>

                          <span>Submited</span>
                        </li>
                      </ol>
                    </div>
          {/* Warning Icon: Amber/Yellow Triangle with white exclamation mark */}
          <div className="flex justify-center mb-4">
            <div className="w-12 h-11 text-[#BA8700] flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-11 h-11 fill-current"
                style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))' }}
              >
                {/* Rounded amber triangle */}
                <path d="M12 2.6c.78 0 1.5.42 1.88 1.1l8.5 14.8c.78 1.35-.19 3.05-1.88 3.05H3.5c-1.69 0-2.66-1.7-1.88-3.05l8.5-14.8c.38-.68 1.1-1.1 1.88-1.1z" />
                {/* White exclamation mark */}
                <rect x="11.1" y="8.8" width="1.8" height="6.2" rx="0.9" fill="#FFFFFF" />
                <circle cx="12" cy="18" r="1.15" fill="#FFFFFF" />
              </svg>
            </div>
          </div>

          {/* Headline: "[Name], you submitted an appeal" */}
          <h1 className="text-[23px] sm:text-[25px] font-bold text-[#050505] tracking-tight leading-[1.25] mb-2 px-2">
            {t('You submitted an appeal')}
          </h1>

          {/* Date Label: "ON 22 NOVEMBER 2025" */}
          <div className="text-[12.5px] sm:text-[13px] font-semibold text-[#65676B] tracking-[0.03em] uppercase mb-3">
            ON {displayDate}
          </div>

          {/* Subheading: "Check back here for the result." */}
          {/* <h2 className="text-[17px] sm:text-[18px] font-bold text-[#050505] tracking-tight mb-1.5">
            Check back here for the result.
          </h2> */}

          {/* Explanatory text */}
          <p className="text-[14px] sm:text-[14.5px] text-[#65676B] leading-normal max-w-sm sm:max-w-md mx-auto mb-6">
            {t("Verification process may take a few days. We’ll contact you through the contact information you provided.")}
          </p>

          {/* Thin divider */}
          <hr className="border-t border-[#E4E6EB] my-6" />

          {/* "What happens next?" section */}
          <div className="text-left">
            <h3 className="text-[18px] sm:text-[19px] font-bold text-[#050505] tracking-tight mb-4">
              {t("What happens next?")}
            </h3>

            {/* Bullet points with exact copy and spacing from screenshot */}
            <ul className="space-y-4 text-[14.5px] sm:text-[15px] text-[#050505] leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="text-[20px] font-bold leading-[1.2] text-[#050505] select-none shrink-0">
                  •
                </span>
                <span>
                  {t("It usually takes us about an hour to review your information. Check back here.")}
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-[20px] font-bold leading-[1.2] text-[#050505] select-none shrink-0">
                  •
                </span>
                <span>
                  {t("If we find that your account does follow our Community Standards, you'll be able to use Facebook again.")}
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-[20px] font-bold leading-[1.2] text-[#050505] select-none shrink-0">
                  •
                </span>
                <span>
                  {t("If we find that your account doesn't follow our Community Standards, it will be permanently disabled and you won't be able to appeal again.")}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer: Identical to Page Status footer ("Done" button) */}
{/* Footer: Done button */}
<div className="pt-8 pb-[110px] mt-6">
<button
  type="button"
  onClick={() => {
    window.location.href = "https://www.meta.com/en-gb/help/";
  }}
  className="w-full py-3 bg-[#0866FF] hover:bg-[#1877F2] active:bg-[#0055D6] text-white text-[15.5px] font-semibold rounded-[8px] transition-colors shadow-xs"
>
  {t("Meta Help Center")}
</button>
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
    </div>
    );
};

export default Done;
