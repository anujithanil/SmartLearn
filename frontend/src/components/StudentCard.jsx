import { useState } from "react";

function StudentCard({ student }) {

    const [expanded, setExpanded] = useState(null);

    return (
        <div className="rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)] backdrop-blur-sm">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-[#04344C]">
                        {student.name}
                    </h2>

                    <p className="text-[#5b8092]">
                        {student.email}
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => setExpanded(expanded === "quiz" ? null : "quiz")}
                        className="rounded-lg bg-[#04344C] px-4 py-2 text-white transition hover:bg-[#0a5876]"
                    >
                        Quiz Results
                    </button>

                    <button
                        onClick={() => setExpanded(expanded === "attendance" ? null : "attendance")}
                        className="rounded-lg bg-[#B0EDF9] px-4 py-2 text-[#04344C] transition hover:bg-[#8fe3f2]"
                    >
                        Attendance
                    </button>
                </div>
            </div>

            {expanded === "quiz" && (
                <div className="mt-6 border-t border-[#eafcff] pt-5">
                    <h3 className="mb-4 text-xl font-semibold text-[#04344C]">
                        Quiz Results
                    </h3>

                    {student.quizzes.length === 0 ? (
                        <p className="text-[#5b8092]">No quizzes attempted.</p>
                    ) : (
                        <div className="space-y-3">
                            {student.quizzes.map((quiz, index) => (
                                <div key={index} className="flex justify-between rounded-lg bg-[#f7fcfe] p-3 text-[#04344C]">
                                    <span>{quiz.title}</span>
                                    <span className="font-semibold">{quiz.score}/{quiz.total}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {expanded === "attendance" && (
                <div className="mt-6 border-t border-[#eafcff] pt-5">
                    <h3 className="mb-4 text-xl font-semibold text-[#04344C]">
                        Attendance
                    </h3>

                    {student.attendance.length === 0 ? (
                        <p className="text-[#5b8092]">No lectures watched.</p>
                    ) : (
                        <div className="space-y-3">
                            {student.attendance.map((lecture, index) => (
                                <div key={index} className="flex justify-between rounded-lg bg-[#f7fcfe] p-3 text-[#04344C]">
                                    <span>{lecture.title}</span>
                                    <span className="font-semibold text-[#0d607a]">✓ Watched</span>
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