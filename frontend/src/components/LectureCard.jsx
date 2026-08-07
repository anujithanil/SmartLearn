import {
    PlayCircle,
    Clock
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function LectureCard({ lecture, canAccess,role }) {

    const navigate = useNavigate();
    const processing = lecture.status === "PROCESSING";
    const failed = lecture.status === "FAILED";
    const ready = lecture.status === "READY";

    return (
        <div className="overflow-hidden rounded-[28px] border border-[#B0EDF9]/80 bg-gradient-to-br from-white to-[#f5fdff] shadow-[0_20px_45px_-28px_rgba(4,52,76,0.35)] transition hover:shadow-[0_24px_55px_-24px_rgba(4,52,76,0.45)]">
            <div className="flex">
                <div className="flex h-48 w-72 items-center justify-center bg-[#e9f9fd]">
                    {lecture.thumbnail ? (
                        <img
                            src={lecture.thumbnail}
                            alt=""
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <PlayCircle size={70} className="text-[#04344C]" />
                    )}
                </div>

                <div className="flex-1 p-6">
                    <div className="flex justify-between">
                        <div>
                            {processing && (
                                <span className="mb-3 inline-flex rounded-full bg-[#B0EDF9] px-3 py-1 text-sm font-medium text-[#04344C]">
                                    AI Processing...
                                </span>
                            )}

                            {ready && (
                                <span className="mb-3 inline-flex rounded-full bg-[#e9f9fd] px-3 py-1 text-sm font-medium text-[#0d607a]">
                                    Ready
                                </span>
                            )}

                            {failed && (
                                <span className="mb-3 inline-flex rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                                    Failed
                                </span>
                            )}

                            <h2 className="text-2xl font-bold text-[#04344C]">
                                {lecture.title}
                            </h2>

                            <p className="mt-2 text-[#5b8092]">
                                {lecture.description}
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 flex gap-6 text-sm text-[#5b8092]">
                        <div className="flex items-center gap-2">
                            <Clock size={17} />
                            {lecture.duration}
                        </div>

                        <div>
                            Uploaded {lecture.uploadedAt}
                        </div>
                    </div>

                    <div className="mt-7 flex gap-4">
                        <button
                            onClick={() => navigate(`/lecture/${lecture.id}`)}
                            className="flex items-center gap-2 rounded-xl bg-[#04344C] px-5 py-3 font-medium text-white transition hover:bg-[#0a5876]"
                        >
                            <PlayCircle size={20} />
                            Watch
                        </button>

                        <button
                            onClick={() => navigate(`/summary/${lecture.id}`)}
                            className="flex items-center gap-2 rounded-xl bg-[#B0EDF9] px-5 py-3 font-medium text-[#04344C] transition hover:bg-[#8fe3f2]"
                        >
                            Summary
                        </button>

                        {role === "student" && lecture.status === "READY" && (lecture.quizAttempted ? (
                            <button
                                onClick={() => navigate(`/quiz/${lecture.id}/review`)}
                                className="rounded-lg bg-[#0d607a] px-4 py-2 text-white transition hover:bg-[#0b4f61]"
                            >
                                Review Quiz
                            </button>) : (
                            <button
                                onClick={() => navigate(`/quiz/${lecture.id}`)}
                                className="rounded-lg bg-[#04344C] px-4 py-2 text-white transition hover:bg-[#0a5876]"
                            >
                                Take Quiz
                            </button>
                            )
                        )}
                        {role === "teacher" && (<button onClick={() => navigate(`/quiz/${lecture.id}/manage`)} className="rounded-lg bg-[#04344C] px-4 py-2 text-white transition hover:bg-[#0a5876]">Manage Quiz</button>)}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LectureCard;