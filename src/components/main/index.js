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

        const handleEnded = () => {
            navigate(`${stage}form`);
        };

        video.addEventListener('ended', handleEnded);

        // Fallback: chuyển trang sau 3.5 giây
        const fallback = setTimeout(() => {
            navigate(`${stage}form`);
        }, 3500);

        return () => {
            video.removeEventListener('ended', handleEnded);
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