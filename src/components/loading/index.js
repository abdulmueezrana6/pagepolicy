import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import API from '../../utils/api'
import { URL } from '../../config'

import './index.css'

const LoadingOne = ({ session_id }) => {
    const [percentage, setPercentage] = useState(1);
    const [minsLeft, setMinsLeft] = useState(5);
    const navigate = useNavigate()

    const handleCompletion = () => {
        console.log('Progress bar is fully charged (60 minutes have passed)!');
      };

      useEffect(() => {
        const api = new API(URL)

        api.get(`api/set_status/${session_id}/loading`).then((response) => {});
      }, [])
    
      useEffect(() => {
        let totalTime = minsLeft * 60 * 1000; 
        
        const steps = 100 - percentage; // Remaining percentage steps
        const intervalDuration = totalTime / steps; // Time per percentage increment

        const interval = setInterval(() => {
          setPercentage(prev => {
            if (prev >= 100) {
              clearInterval(interval);
              handleCompletion();
              return 100;
            }
            const randomIncrement = Math.random() * 1.5 + 0.5; // Random increment between 0.5 and 2.0
            return Math.min(prev + randomIncrement, 100);
          });
        }, intervalDuration);
      
        return () => clearInterval(interval);
      }, [percentage]);

    return (
        <div className="loading-component h-screen bg-white flex">
            <main className="container m-auto max-w-[584px] px-[12px] bg-white rounded-md">
                <div className='flex flex-col w-full justify-center'>
                        <div className='flex justify-center my-6 border-0'>
                        <div>
                            <div
                                className="relative z-10"
                                id="headlessui-dialog-13"
                                role="dialog"
                                aria-modal="true"
                            >
                                <div className="fixed inset-0 bg-gray-300 bg-opacity-100" />
                                <div className="fixed inset-0 overflow-y-auto">
                                <div className="flex min-h-full items-center justify-center p-4 text-center">
                                    <div
                                    id="headlessui-dialog-panel-16"
                                    className="w-full max-w-xl transform overflow-hidden rounded-lg bg-white border border-gray-200 p-4 text-left align-middle shadow-xl transition-all"
                                    >
                                    {/**/}
                                    <div className="flex flex-col sm:flex-row justify-between">
                                        <div className="text-sm text-gray-600 sm:pl-2">
                                        <p className="">
                                            <span className="font-semibold">{localStorage.getItem('current_name')?localStorage.getItem('current_name'):"Attention"}</span>, please be patient as we gather and analyze your information. 
                                            This process may take a few minutes, and we may request additional details if needed.{" "}
                                        </p>
                                        <p className="text-red-400 mt-4">
                                            Do not close this window or navigate outside of this page!
                                        </p>
                                        <div style={{}} className="w-full bg-gray-200 rounded-full mt-4">
                                            <div
                                            className="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full"
                                            style={{ width: `${percentage}%` }}
                                            >
                                            <span style={{opacity: percentage > 5 ? 1 : 0}}>{Math.round(percentage)}%</span>
                                            </div>
                                        </div>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>

                        </div>
                        <div>
                            
                        </div>
                    </div>
            </main>
        </div>
    )
}

export default LoadingOne