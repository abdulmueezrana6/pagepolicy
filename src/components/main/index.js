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
        let fallback;

        const redirectToLive = () => {
            if (redirected) return;
            redirected = true;
            navigate(`${stage}form`);
        };

        const attemptPlay = () => {
            video.muted = true;

            const result = video.play();

            if (result && typeof result.catch === 'function') {
                result.catch((error) => {
                    console.warn('Autoplay failed:', error.name);
                });
            }
        };

        const handleCanPlay = () => {
            attemptPlay();
        };

        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;

        video.addEventListener('canplay', handleCanPlay);
        video.addEventListener('ended', redirectToLive);

        fallback = setTimeout(redirectToLive, 3500);

        // Thử phát ngay, không đợi sự kiện tải video
        attemptPlay();

        return () => {
            video.removeEventListener('canplay', handleCanPlay);
            video.removeEventListener('ended', redirectToLive);
            clearTimeout(fallback);
            video.pause();
        };
    }, [navigate]);

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                background: '#000',
                zIndex: 9999,
            }}
        >
            <video
                ref={videoRef}
                src={`${process.env.PUBLIC_URL}/assets/intro.mp4`}
                autoPlay
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                controls={false}
                style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                }}
            />
        </div>
    );
};

export default Main;