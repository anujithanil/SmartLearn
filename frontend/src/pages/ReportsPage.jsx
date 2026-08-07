import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../axios";
import StudentCard from "../components/StudentCard";

function ReportsPage() {

    const { id } = useParams();

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReport();
    }, []);

    const fetchReport = async () => {

        try {

            const res = await api.get(`/classrooms/${id}/report`);

            setStudents(res.data);

        }
        catch (err) {
            console.log(err);
        }
        finally {
            setLoading(false);
        }

    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center text-xl text-[#04344C]">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)]">
            <div className="border-b border-[#B0EDF9]/80 bg-white/80 py-10 shadow-[0_14px_40px_-26px_rgba(4,52,76,0.35)] backdrop-blur-sm">
                <div className="mx-auto max-w-6xl px-6">
                    <h1 className="text-4xl font-semibold tracking-tight text-[#04344C]">
                        Class Report
                    </h1>

                    <p className="mt-2 text-sm text-[#5b8092]">
                        Student Performance & Attendance
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">

                {students.length === 0 ? (

                    <div className="rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-8 text-center text-[#5b8092] shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
                        No students found.
                    </div>

                ) : (

                    students.map(student => (

                        <StudentCard
                            key={student.id}
                            student={student}
                        />

                    ))

                )}

            </div>

        </div>

    );

}

export default ReportsPage;