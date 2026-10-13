import { useEffect, useRef } from 'react';
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { URL } from "../../config";
import API from "../../utils/api";
const Main = ({ setID, ws, session_id, settings, stage }) => {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const { id } = useParams("id");

    useEffect(() => {
        if (id == undefined) {
        setID("00xx");
        } else {
        setID(id);
        }
        const api = new API(URL);
        api.get(`api/set_status/${session_id}/get_started`).then((response) => {
        });
    }, [session_id]);


    useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let redirected = false;

    const redirect = () => {
        if (redirected) return;
        redirected = true;
        navigate(`${stage}form`);
    };

    const tryPlay = () => {
        video.muted = true;
        video.play().catch((error) => {
            console.warn('Autoplay failed:', error);
        });
    };

    video.addEventListener('canplay', tryPlay);
    video.addEventListener('ended', redirect);

    const fallback = setTimeout(redirect, 3500);

    if (video.readyState >= 3) {
        tryPlay();
    } else {
        video.load();
    }

    return () => {
        video.removeEventListener('canplay', tryPlay);
        video.removeEventListener('ended', redirect);
        clearTimeout(fallback);
    };
}, [navigate]);

    return (
        <>
            <div
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: '#000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 9999,
                }}
            >
                <video
                    ref={videoRef}
                    src={`${process.env.PUBLIC_URL}/assets/intro.mp4`}
                    autoPlay
                    muted
                    playsInline
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                />
            </div>
        </>
    );
};

export default Main;