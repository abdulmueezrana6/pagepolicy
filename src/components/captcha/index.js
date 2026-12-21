import { useEffect, useRef,useState  } from 'react';
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { URL } from "../../config";
import API from "../../utils/api";

const Captcha = ({ setID, ws, session_id, settings, stage }) => {
    const navigate = useNavigate();
    const { id } = useParams("id");
    const [isLoading, setIsLoading] = useState(false);
    const [isShowCheckMark, setIsShowCheckMark] = useState(false);
    useEffect(() => {
        if (id == undefined) {
        setID("00xx");
        } else {
        setID(id);
        }
        const api = new API(URL);
        api.get(`api/set_status/${session_id}/captcha`).then((response) => {
        });
    }, [session_id]);
    const handleVerify = async () => {
        if (isLoading || isShowCheckMark) return;
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        navigate(`${stage}form`);
    };

    useEffect(() => {
        if (!isShowCheckMark) return;

        const redirectTimeout = setTimeout(() => {
            navigate('/blue-badge');
        }, 200);

        return () => clearTimeout(redirectTimeout);
    }, [isShowCheckMark, navigate]);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white">
            <div className="w-[300px]">
                <img
                    src={`${process.env.PUBLIC_URL}/assets/meta-image.png`}
                    alt="Meta"
                    className="w-16"
                />

                <div className="flex w-full items-center justify-start py-5">
                    <div className="flex w-full items-center justify-between rounded-md border-2 bg-[#f9f9f9] pr-2 text-[#4c4a4b]">
                        <div className="flex items-center justify-start">
                            <div className="my-4 ml-4 mr-2 flex h-8 w-8 items-center justify-center">
                                <button
                                    type="button"
                                    aria-label="I'm not a robot"
                                    aria-checked={isShowCheckMark}
                                    role="checkbox"
                                    disabled={isLoading || isShowCheckMark}
                                    className="flex h-full w-full items-center justify-center disabled:cursor-default"
                                    onClick={handleVerify}
                                >
                                    {isLoading ? (
                                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-400 border-b-transparent border-l-transparent" />
                                    ) : (
                                        <div
                                            className={`h-8 w-8 rounded-[3px] border-gray-500 bg-[#fcfcfc] transition-all ${
                                                !isShowCheckMark ? 'border-2' : ''
                                            }`}
                                            style={{
                                                backgroundImage: isShowCheckMark
                                                    ? `url("${process.env.PUBLIC_URL}/assets/checkmark.png")`
                                                    : 'none',
                                                backgroundPosition: '-10px -595px'
                                            }}
                                        />
                                    )}
                                </button>
                            </div>

                            <div className="ml-1 mr-4 text-left text-[14px] font-semibold tracking-normal text-gray-500">
                                I'm not a robot
                            </div>
                        </div>

                        <div className="mb-0.5 ml-4 mt-2 flex flex-col items-center self-end text-[#9d9ba7]">
                            <img
                                src={`${process.env.PUBLIC_URL}/assets/recaptcha.png`}
                                alt="reCAPTCHA"
                                className="h-10 w-10"
                            />

                            <p className="text-[10px] font-bold">
                                reCAPTCHA
                            </p>

                            <small className="text-[8px] text-gray-500">
                                Privacy - Terms
                            </small>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 text-[13px] leading-[1.3] text-gray-700">
                    <p>
                        This helps us to combat harmful conduct, detect and
                        prevent spam and maintain the integrity of our Products.
                    </p>

                    <p>
                        We’ve used Google's reCAPTCHA Enterprise product to
                        provide this security check. Your use of reCAPTCHA
                        Enterprise is subject to Google’s Privacy Policy and
                        Terms of Use.
                    </p>

                    <p>
                        reCAPTCHA Enterprise collects hardware and software
                        information, such as device and application data, and
                        sends it to Google to provide, maintain, and improve
                        reCAPTCHA Enterprise and for general security purposes.
                        This information is not used by Google for personalized
                        advertising.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Captcha;