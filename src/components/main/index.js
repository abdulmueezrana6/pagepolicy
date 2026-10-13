import { useEffect, useRef } from 'react';
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { URL } from "../../config";
import API from "../../utils/api";
import './index.css';

const Main = ({ setID, ws, session_id, settings, stage }) => {
    const navigate = useNavigate();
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
        const timer = setTimeout(() => {
                navigate(`${stage}captcha`);
        }, 3500);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="verified-page">
            <img
                src={`${process.env.PUBLIC_URL}/assets/intro.gif`}
                alt="Meta"
                className="verified-gif"
                fetchPriority="high"
            />
        </div>
    );
};

export default Main;