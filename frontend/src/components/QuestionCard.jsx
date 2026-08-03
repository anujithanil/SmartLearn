function QuestionCard({question,index,selectedAnswer,onAnswerChange}) {

    const options = [{ key: "A", value: question.option_a },{ key: "B", value: question.option_b },{ key: "C", value: question.option_c },{ key: "D", value: question.option_d }];

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="font-semibold text-lg mb-5">

                {index + 1}. {question.question}

            </h2>

            <div className="space-y-3">

                {options.map(option => (

                    <label
                        key={option.key}
                        className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50"
                    >

                        <input

                            type="radio"

                            name={`question-${question.id}`}

                            value={option.key}

                            checked={selectedAnswer === option.key}

                            onChange={() =>
                                onAnswerChange(
                                    question.id,
                                    option.key
                                )
                            }

                        />

                        <span>

                            {option.key}. {option.value}

                        </span>

                    </label>

                ))}

            </div>

        </div>

    );

}

export default QuestionCard;