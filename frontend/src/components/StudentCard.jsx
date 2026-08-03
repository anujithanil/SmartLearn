import { useState } from "react";

function StudentCard({ student }) {

    const [expanded, setExpanded] = useState(null);

    return (

        <div className="bg-white rounded-xl shadow-md p-6">

            <div className="flex justify-between items-center">

                <div>

                    <h2 className="text-2xl font-bold">
                        {student.name}
                    </h2>

                    <p className="text-gray-600">
                        {student.email}
                    </p>

                </div>

                <div className="flex gap-3">

                    <button
                        onClick={() =>
                            setExpanded(expanded === "quiz" ? null : "quiz")
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                    >
                        Quiz Results
                    </button>

                    <button
                        onClick={() =>
                            setExpanded(expanded === "attendance" ? null : "attendance")
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
                    >
                        Attendance
                    </button>

                </div>

            </div>

            {/* Quiz Results */}

            {expanded === "quiz" && (

                <div className="mt-6 border-t pt-5">

                    <h3 className="text-xl font-semibold mb-4">
                        Quiz Results
                    </h3>

                    {student.quizzes.length === 0 ? (

                        <p className="text-gray-500">
                            No quizzes attempted.
                        </p>

                    ) : (

                        <div className="space-y-3">

                            {student.quizzes.map((quiz, index) => (

                                <div
                                    key={index}
                                    className="flex justify-between bg-slate-100 p-3 rounded-lg"
                                >

                                    <span>
                                        {quiz.title}
                                    </span>

                                    <span className="font-semibold">
                                        {quiz.score}/{quiz.total}
                                    </span>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            )}

            {/* Attendance */}

            {expanded === "attendance" && (

                <div className="mt-6 border-t pt-5">

                    <h3 className="text-xl font-semibold mb-4">
                        Attendance
                    </h3>

                    {student.attendance.length === 0 ? (

                        <p className="text-gray-500">
                            No lectures watched.
                        </p>

                    ) : (

                        <div className="space-y-3">

                            {student.attendance.map((lecture, index) => (

                                <div
                                    key={index}
                                    className="flex justify-between bg-slate-100 p-3 rounded-lg"
                                >

                                    <span>
                                        {lecture.title}
                                    </span>

                                    <span className="text-green-600 font-semibold">
                                        ✓ Watched
                                    </span>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            )}

        </div>

    );

}

export default StudentCard;