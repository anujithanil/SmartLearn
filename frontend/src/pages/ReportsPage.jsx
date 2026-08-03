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
            <div className="min-h-screen flex justify-center items-center text-xl">
                Loading...
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-slate-50">

            <div className="border-b border-blue-100 bg-white py-10 shadow-sm">

                <div className="max-w-6xl mx-auto px-6">

                    <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
                        Class Report
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Student Performance & Attendance
                    </p>

                </div>

            </div>

            <div className="max-w-6xl mx-auto px-6 py-10 space-y-6">

                {students.length === 0 ? (

                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">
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