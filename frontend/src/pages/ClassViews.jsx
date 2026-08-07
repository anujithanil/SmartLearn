import { useEffect, useState, useCallback } from "react";
import { useParams,useNavigate } from "react-router-dom";
import LectureCard from "../components/LectureCard";
import UploadLectureModal from "../components/UploadLectureModal";
import api from "../axios";

function ClassView() {

    const { id } = useParams();
    const navigate = useNavigate();

    
    const [classroom, setClassroom] = useState(null);
    const [lectures, setLectures] = useState([]);
    const [role, setRole] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [isPolling, setIsPolling] = useState(false);

    const fetchClass = useCallback(async () => {
        try {

            const res = await api.get(`/classrooms/${id}`);

            setClassroom(res.data.classroom);
            setLectures(res.data.lectures);
            setRole(res.data.role);

            const hasProcessing = res.data.lectures.some(
                lecture => lecture.status === "PROCESSING"
            );

            setIsPolling(hasProcessing);

        } catch (err) {
            console.log(err);
        }
    }, [id]);

    useEffect(() => {
    fetchClass();
    }, [fetchClass]);
    
    useEffect(() => {

        if (!isPolling) return;

        const interval = setInterval(() => {
            fetchClass();
        }, 5000);

        return () => clearInterval(interval);

    }, [isPolling, fetchClass]);

    return (

        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)]">
            <div className="border-b border-[#B0EDF9]/80 bg-white/80 py-10 shadow-[0_14px_40px_-26px_rgba(4,52,76,0.35)] backdrop-blur-sm">
                <div className="mx-auto max-w-7xl px-6">
                    <h1 className="text-4xl font-semibold tracking-tight text-[#04344C]">
                        {classroom?.name}
                    </h1>

                    <p className="mt-2 text-sm text-[#5b8092]">
                        By {classroom?.teacher_name}
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-semibold text-[#04344C]">
                        Lectures
                    </h2>
                    {role === "teacher" && (
                        <div className="flex gap-4">
                            <button onClick={() => navigate(`/classrooms/${id}/report`)} className="rounded-lg bg-[#0d607a] px-5 py-2 font-medium text-white transition hover:bg-[#0b4f61]">
                                Report
                            </button>
                            <button
                                onClick={() => setShowModal(true)}
                                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#04344C] text-white shadow-[0_10px_24px_-12px_rgba(4,52,76,0.45)] transition hover:bg-[#0a5876]"
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>

                <div className="grid gap-7">

                    {lectures.map((lecture) => (

                        <LectureCard
                            key={lecture.id}
                            lecture={lecture}
                            canAccess={role === "teacher" || lecture.attendanceMarked}
                            role={role}
                        />

                    ))}

                </div>

            </div>

            <UploadLectureModal isOpen={showModal} onClose={() => setShowModal(false)} courseId={id} onUploadSuccess={fetchClass}/>

        </div>

    );

}

export default ClassView;