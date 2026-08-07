import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../axios";

function ReviewQuiz() {

    const { id } = useParams();

    const [review, setReview] = useState(null);

    useEffect(() => {

        fetchReview();

    }, []);

    const fetchReview = async () => {
        const res = await api.get(`/quizzes/${id}/review`);
        setReview(res.data);
    };

    if (!review)
        return <div>Loading...</div>;

    return (

        <div className="mx-auto max-w-5xl bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)] px-4 py-10">
            <div className="mb-8 rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
                <h1 className="text-3xl font-semibold tracking-tight text-[#04344C]">

                    Quiz Review

                </h1>

                <p className="mt-3">

                    Score:
                    <strong>

                        {" "}
                        {review.score}/{review.total}

                    </strong>

                </p>

                <p>

                    Percentage:
                    <strong>

                        {" "}
                        {review.percentage}%

                    </strong>

                </p>

            </div>

            <div className="space-y-8">

                {review.questions.map((q, index) => (

                    <div
                        key={q.id}
                        className="rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]"
                    >

                        <h2 className="font-semibold text-lg">

                            {index + 1}. {q.question}

                        </h2>

                        <div className="mt-4 space-y-2">

                            <p>A. {q.option_a}</p>
                            <p>B. {q.option_b}</p>
                            <p>C. {q.option_c}</p>
                            <p>D. {q.option_d}</p>

                        </div>

                        <div className="mt-6">

                            <p>

                                Your Answer:

                                <strong>

                                    {" "}
                                    {q.student_answer ?? "-"}

                                </strong>

                            </p>

                            <p>

                                Correct Answer:

                                <strong>

                                    {" "}
                                    {q.correct_answer}

                                </strong>

                            </p>

                            <p className="mt-2">

                                {q.is_correct
                                    ? "✅ Correct"
                                    : "❌ Incorrect"}

                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default ReviewQuiz;