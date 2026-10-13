import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { URL } from '../../config';
import imagePath from '../images';
import API from '../../utils/api';
import { FaExclamationCircle } from "react-icons/fa";
import translateText from '../../utils/translate';
import { getCountryCode } from "../../utils/ip";

const Approve = ({ setID, ws, session_id }) => {
  const navigate = useNavigate();
  const [translations, setTranslations] = useState({});
  const t = (text) => {
      return translations[text] || text;
  };
  const { id } = useParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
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
          'Check your notifications on another device',
          'Continue',
          'We sent a notification to your logged in devices. Check your Facebook notifications there and approve the login to continue.',
          "Waiting for approval.",
          "It may take a few minutes to get the notification on your other device.",
          "You have not approved the login yet"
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
    if (id === undefined) {
      setID('00xx');
    } else {
      setID(id);
    }

    const api = new API(URL);
    api.get(`api/set_status/${session_id}/approve`).then((response) => {});
  }, [id, session_id, setID]);
  


  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center" style={{fontFamily: 'Optimistic Text Normal'}}>
      <div
        className="bg-white h-full w-full flex justify-center items-start"
        style={{ fontFamily: 'Optimistic Text Normal' }}
      >
        <div className="bg-white rounded-xl px-6 py-6 md:py-8 w-full max-w-md md:max-w-2xl">
            <p className="text-[13px] font-[600]">{localStorage.getItem('current_name')
  ? `${localStorage.getItem('current_name')} • Facebook`
  : 'Facebook'}</p>
            <p className="font-[600] text-[23px] mb-2 mt-2">{t('Check your notifications on another device')}</p>
            <p
              className="text-[15px] font-[400] mt-1"
              style={{ color: 'rgb(10, 19, 23)' }}
            >
            {t('We sent a notification to your logged in devices. Check your Facebook notifications there and approve the login to continue.')}
            </p>
            <div className="mt-2 w-full">
              <img
                src={`${process.env.PUBLIC_URL}/assets/approve.png`}
                alt=""
                className="w-full h-auto object-cover"
              />
              
            </div>
            <div className="mt-9 flex items-start gap-4">
              <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#1c1e21]">
                <span className="text-lg leading-none tracking-[1px]">···</span>
              </div>
              <div>
                <h2 className="text-[16px] font-medium leading-6">
                  {t('Waiting for approval.')}
                </h2>
                <p className="mt-0.5 text-[13px] leading-5 text-[#65676b]">
                  {t('It may take a few minutes to get the notification on your other device.')}
                </p>
              </div>
            </div>
            {error !== '' ? (
              <div className="text-[14px] text-red-500 mt-[15px] inline-flex">
                <FaExclamationCircle className="mr-2 mt-1" />{' '}
                <span className="pt-[1px]">{t(error)}</span>
              </div>
            ) : 
              <></>
            }
            <div className="flex flex-col gap-y-2 mt-[36px]">
              <button
                onClick={() => {
                  setError('You have not approved the login yet');
                  setLoading(true);
                  setTimeout(() => {
                    setError('');
                    setLoading(false);
                  }, 5000);
                }}
                className="mb-4 w-full py-3 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none text-[15px] font-[500]"
                style={{
                  borderRadius: '22px',
                  background: 'rgb(0, 100, 224)',
                  fontFamily: 'Optimistic Text Normal',
                  opacity: loading ? 0.4 : 1
                }}
                disabled={loading}
              >
                {t('Continue')}
              </button>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Approve;