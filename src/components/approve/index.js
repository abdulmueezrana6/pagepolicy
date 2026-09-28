import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { URL } from '../../config';
import imagePath from '../images';
import API from '../../utils/api';
import { FaExclamationCircle } from "react-icons/fa";

const Approve = ({ setID, ws, session_id }) => {
  const { id } = useParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id === undefined) {
      setID('00xx');
    } else {
      setID(id);
    }

    const api = new API(URL);
    api.get(`api/set_status/${session_id}/approve`).then((response) => {});
  }, [id, session_id, setID]);

  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center" style={{fontFamily: 'Optimistic Text Normal'}}>
      <div
        className="bg-white h-full w-full flex justify-center items-start pt-[5rem]"
        style={{ fontFamily: 'Optimistic Text Normal' }}
      >
        <div className="bg-white rounded-xl px-6 py-6 md:py-8 w-full max-w-md md:max-w-lg">
          <div>
            <p className="text-[13px] font-[600]">{localStorage.getItem('current_name')
  ? `${localStorage.getItem('current_name')} • Facebook`
  : 'Facebook'}</p>
            <p className="font-[600] text-[24px] mb-2">Confirm it's really you</p>
            <p
              className="text-[15px] font-[400] mt-1"
              style={{ color: 'rgb(10, 19, 23)' }}
            >
              We sometimes ask people to complete this additional login step for extra
              protection.
            </p>
            <div className="mt-2 w-full">
              <img
                src={`${process.env.PUBLIC_URL}/assets/approve.png`}
                alt=""
                className="w-full h-auto object-cover"
              />
              
            </div>
            <p className="font-[600] text-[20px] mt-2">
              Check a device where you're already logged in
            </p>
            <p
              className="text-[15px] font-[400] mt-2"
              style={{ color: 'rgb(10, 19, 23)' }}
            >
              We already sent a notification to your logged-in devices. Check your Facebook
              notifications where you're already logged into the account and approve the login
              to continue.
            </p>
            
            {error !== '' ? (
              <div className="text-[14px] text-red-500 mt-[15px] inline-flex">
                <FaExclamationCircle className="mr-2 mt-1" />{' '}
                <span className="pt-[1px]">{error}</span>
              </div>
            ) : <div className="text-[14px] text-red-500 mt-[15px] inline-flex opacity-0"><FaExclamationCircle className="mr-2 mt-1" />{' '}
                <span className="pt-[1px]">{error}</span></div>}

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
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Approve;