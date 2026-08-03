import {
    PlayCircle,
    FileText,
    ClipboardList,
    Clock,
    Lock
} from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LectureCard({ lecture, canAccess,role }) {

    const navigate = useNavigate();
    const processing = lecture.status === "PROCESSING";
    const failed = lecture.status === "FAILED";
    const ready = lecture.status === "READY";

    

    return (

        <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition overflow-hidden">

            <div className="flex">

                {/* Thumbnail */}

                <div className="w-72 h-48 bg-gray-200 flex items-center justify-center">

                    {lecture.thumbnail ? (

                        <img
                            src={lecture.thumbnail}
                            alt=""
                            className="w-full h-full object-cover"
                        />

                    ) : (

                        <PlayCircle
                            size={70}
                            className="text-indigo-500"
                        />

                    )}

                </div>

                {/* Content */}

                <div className="flex-1 p-6">

                    <div className="flex justify-between">

                        <div>
                            {processing && (
                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                                    AI Processing...
                                </span>
                            )}

                            {ready && (
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                    Ready
                                </span>
                            )}

                            {failed && (
                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                                    Failed
                                </span>
                            )}

                            <h2 className="text-2xl font-bold">

                                {lecture.title}

                            </h2>

                            <p className="text-gray-500 mt-2">

                                {lecture.description}

                            </p>

                        </div>

                    </div>

                    <div className="flex gap-6 mt-4 text-sm text-gray-500">

                        <div className="flex items-center gap-2">

                            <Clock size={17} />

                            {lecture.duration}

                        </div>

                        <div>

                            Uploaded

                            {" "}

                            {lecture.uploadedAt}

                        </div>

                    </div>

                    {/* Buttons */}

                    <div className="flex gap-4 mt-7">

                        {/* Watch */}

                        <button

                            onClick={() =>
                                navigate(`/lecture/${lecture.id}`)
                            }

                            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"

                        >

                            <PlayCircle size={20} />

                            Watch

                        </button>

                        {/* Summary */}

                        <button

                            

                            onClick={() =>
                                navigate(`/summary/${lecture.id}`)
                            }

                            className={"flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition bg-green-600 hover:bg-green-700 text-white"}
                                    

                        >

                            
                            Summary

                        </button>

                        {/* Quiz */}
                        
                        {role === "student" && lecture.status === "READY" && (lecture.quizAttempted ? (
                            <button
                                onClick={() => navigate(`/quiz/${lecture.id}/review`)}
                                className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                            >
                                Review Quiz
                            </button>) : 
                            (
                            <button
                                onClick={() => navigate(`/quiz/${lecture.id}`)}
                                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                            >
                                Take Quiz
                            </button>
                            )
                        )}
                        {role==="teacher" && (<button onClick={()=> navigate(`/quiz/${lecture.id}/manage`)} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-blue-500">Manage Quiz</button>)}
                    </div>

                    {/* Locked Message */}

                    

                </div>

            </div>

        </div>

    );

}

export default LectureCard;