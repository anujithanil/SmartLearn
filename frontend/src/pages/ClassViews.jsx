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

        <div className="min-h-screen bg-slate-50">

            {/* Header */}

            <div className="border-b border-blue-100 bg-white py-10 shadow-sm">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
                        {classroom?.name}
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        By {classroom?.teacher_name}
                    </p>

                </div>

            </div>

            {/* Lecture List */}

            <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="flex justify-between items-center mb-6">
                <h2 className="mb-8 text-2xl font-semibold text-slate-900">
                    Lectures
                </h2>
                {role==="teacher" && (
                    <div className="flex gap-4">

                 <button onClick={() => navigate(`/classrooms/${id}/report`)} className="rounded-lg bg-slate-800 px-5 py-2 font-medium text-white transition hover:bg-slate-900">
                    Report
                </button>     
                <button
                    onClick={()=>setShowModal(true)}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.45)] transition hover:bg-blue-700"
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