import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../axios";

function LecturePlayer() {

    const { id } = useParams();

    const videoRef = useRef(null);

    const [lecture, setLecture] = useState(null);


    useEffect(() => {
        fetchLecture();
    }, [id]);

    useEffect(() => {

    if (lecture) {

        markAttendance();

    }

    }, [lecture]);

    const markAttendance = async () => {

        try {

            await api.post(`/lectures/attendance/${id}`);

        }

        catch (err) {

            console.log(err);

        }

    };

    const fetchLecture = async () => {
        try {

            const res = await api.get(`/lectures/${id}`);

            setLecture(res.data);

        } catch (err) {
            console.log(err);
        }
    };

    // Resume playback
    useEffect(() => {

        if (
            lecture &&
            videoRef.current &&
            lecture.watched_seconds > 0
        ) {

            videoRef.current.currentTime =
                lecture.watched_seconds;

            lastSavedTime.current =
                lecture.watched_seconds;

        }

    }, [lecture]);

    

    

    if (!lecture) {

        return (
            <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)] text-[#04344C]">
                Loading...
            </div>
        );

    }

    return (

        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)]">
            <div className="mx-auto max-w-6xl px-6 py-10">
                <h1 className="mb-6 text-3xl font-semibold tracking-tight text-[#04344C]">
                    {lecture.title}
                </h1>

                <video
                    ref={videoRef}
                    src={lecture.video_url}
                    controls
                    className="w-full rounded-[24px] border border-[#B0EDF9]/80 bg-white p-1 shadow-[0_18px_45px_-22px_rgba(4,52,76,0.35)]"
                />
            </div>
        </div>

    );

}

export default LecturePlayer;