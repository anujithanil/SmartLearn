import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../axios";
import QuestionCard from "../components/QuestionCard";

function StudentQuiz() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [quiz, setQuiz] = useState(null);

    const [answers, setAnswers] = useState({});

    useEffect(() => {

        fetchQuiz();

    }, []);

    const fetchQuiz = async () => {

        try {

            const res = await api.get(`/quizzes/${id}`);

            setQuiz(res.data);

        }

        catch(err){

            console.log(err);

        }

    };

    const handleAnswerChange = (
        questionId,
        option
    ) => {

        setAnswers(prev => ({

            ...prev,

            [questionId]: option

        }));

    };

    const handleSubmit = async () => {

        try{

            const payload={

                quiz_id:quiz.quiz_id,

                answers:Object.entries(answers).map(

                    ([question_id,selected_option])=>({

                        question_id:Number(question_id),

                        selected_option

                    })

                )

            };

            const res=await api.post(

                "/quizzes/submit",

                payload

            );

            navigate(

                "/quiz-result",

                {

                    state:res.data

                }

            );

        }

        catch(err){

            console.log(err);

        }

    };

    if(!quiz){

        return <div>Loading...</div>;

    }

    return(

        <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(176,237,249,0.35),_transparent_45%),linear-gradient(135deg,_#f8fdff_0%,_#eef9fc_100%)]">
            <div className="mx-auto max-w-5xl py-10">
                <h1 className="mb-8 text-3xl font-semibold tracking-tight text-[#04344C]">

                    {quiz.lecture_title}

                </h1>

                <div className="space-y-6">

                    {

                        quiz.questions.map(

                            (question,index)=>(

                                <QuestionCard

                                    key={question.id}

                                    question={question}

                                    index={index}

                                    selectedAnswer={

                                        answers[question.id]

                                    }

                                    onAnswerChange={

                                        handleAnswerChange

                                    }

                                />

                            )

                        )

                    }

                </div>

                <div className="mt-10">

                    <button

                        onClick={handleSubmit}

                        className="rounded-xl bg-[#04344C] px-6 py-3 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(4,52,76,0.45)] transition hover:bg-[#0a5876]"

                    >

                        Submit Quiz

                    </button>

                </div>

            </div>

        </div>

    );

}

export default StudentQuiz;