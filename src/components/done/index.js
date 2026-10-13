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
import FacebookSpinner from '../../components/spinner'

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
     const handleReturn = () => {
        window.location.replace('https://www.facebook.com/');
    };
    useEffect(() => {
      const textsToTranslate = [
          'Request has been sent',
          'Return on Facebook',
          "Your request has been added to the processing queue. We will process your request within 24 hours. If you do not receive an email message with the appeal status within 24 hours, please resend the appeal."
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
        setLoading(false);
    }, [session_id])

    const navigate = useNavigate()
  const LoadingContainer = () => (
<div className="flex h-screen items-center justify-center bg-white">
    <FacebookSpinner className="h-8 w-8 text-[#0866FF]" />
</div>
  );
    return (
        loading ? <> <LoadingContainer /></>
        :
         <main className="
            flex min-h-screen w-full
            items-center justify-center
            bg-white px-4 py-6
            sm:px-6 sm:py-10
        ">
            <div className="
                w-full max-w-[640px]
                bg-white
                p-0
                sm:rounded-3xl
                sm:border sm:border-gray-100
                sm:p-7
                sm:shadow-[0_8px_35px_rgba(0,0,0,0.08)]
                md:p-8
            ">
                <h1 className="
                    text-lg font-bold leading-snug text-gray-900
                    sm:text-xl md:text-2xl
                ">
                    {t('Request has been sent')}
                </h1>

                <p className="
                    mt-3 text-sm leading-relaxed text-gray-600
                    sm:mt-4 sm:text-base md:text-lg
                ">
                    {t(
                        'Your request has been added to the processing queue. We will process your request within 24 hours. If you do not receive an email message with the appeal status within 24 hours, please resend the appeal.'
                    )}
                </p>

                <div className="
                    mt-5 flex flex-col items-center
                    sm:mt-6 md:mt-8
                ">
                    <img
                        src={`${process.env.PUBLIC_URL}/assets/final-image.png`}
                        alt=""
                        className="
                            h-auto w-full max-w-[320px]
                            object-contain
                            sm:max-w-[400px]
                            md:max-w-[460px]
                        "
                    />

                    <button
                        type="button"
                        onClick={handleReturn}
                        className="
                            mt-5 flex h-11 w-full
                            items-center justify-center
                            rounded-full bg-[#0866FF]
                            px-4 text-sm font-semibold text-white
                            transition-colors duration-200
                            hover:bg-[#0755D9]
                            active:bg-[#064FCB]
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-blue-500
                            focus-visible:ring-offset-2
                            sm:mt-6 sm:h-12 sm:text-base
                        "
                    >
                        {t('Return on Facebook')}
                    </button>
                </div>

                <div className="
                    mt-6 flex items-center justify-center
                    border-t border-gray-100 pt-4
                    sm:mt-7 sm:pt-5
                ">
                    <img
                        src={`${process.env.PUBLIC_URL}/assets/meta-image.png`}
                        alt="Meta"
                        className="h-auto w-[65px] object-contain sm:w-[75px]"
                    />
                </div>
            </div>
            </main>
    );
};

export default Done;
