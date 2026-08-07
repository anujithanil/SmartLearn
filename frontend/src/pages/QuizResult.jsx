import { useLocation, useNavigate } from "react-router-dom";

function QuizResult() {

    const { state } = useLocation();

    const navigate = useNavigate();

    return (

        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)]">
            <div className="w-125 rounded-[32px] border border-[#B0EDF9]/80 bg-white/90 p-10 shadow-[0_24px_70px_-30px_rgba(4,52,76,0.35)] backdrop-blur-sm">
                <h1 className="text-center text-3xl font-semibold tracking-tight text-[#04344C]">

                    Quiz Completed 

                </h1>

                <div className="mt-8 space-y-4 text-xl">

                    <p>

                        Score :

                        <b>

                            {" "}

                            {state.score}/{state.total}

                        </b>

                    </p>

                    <p>

                        Percentage :

                        <b>

                            {" "}

                            {state.percentage}%

                        </b>

                    </p>

                </div>

                <button

                    onClick={() => navigate("/dashboard")}

                    className="mt-8 w-full rounded-xl bg-[#04344C] py-3 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(4,52,76,0.45)] transition hover:bg-[#0a5876]"

                >

                    Back to Dashboard

                </button>

            </div>

        </div>

    );

}

export default QuizResult;