import { useLocation, useNavigate } from "react-router-dom";

function QuizResult() {

    const { state } = useLocation();

    const navigate = useNavigate();

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-50">

            <div className="w-125 rounded-[28px] border border-slate-200 bg-white p-10 shadow-[0_20px_55px_-28px_rgba(15,23,42,0.35)]">

                <h1 className="text-center text-3xl font-semibold tracking-tight text-slate-900">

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

                    className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.45)] transition hover:bg-blue-700"

                >

                    Back to Dashboard

                </button>

            </div>

        </div>

    );

}

export default QuizResult;