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

            <div className="min-h-screen flex items-center justify-center">

                Loading...

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-slate-50">

            <div className="max-w-6xl mx-auto py-10 px-6">

                <h1 className="mb-6 text-3xl font-semibold tracking-tight text-slate-900">

                    {lecture.title}

                </h1>

                <video

                    ref={videoRef}

                    src={lecture.video_url}

                    controls

                    className="w-full rounded-[24px] border border-slate-200 bg-white p-1 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.35)]"

                    

                />

                


            </div>

        </div>

    );

}

export default LecturePlayer;