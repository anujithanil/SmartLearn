function QuestionCard({question,index,selectedAnswer,onAnswerChange}) {

    const options = [{ key: "A", value: question.option_a },{ key: "B", value: question.option_b },{ key: "C", value: question.option_c },{ key: "D", value: question.option_d }];

    return (
        <div className="rounded-[24px] border border-[#B0EDF9]/80 bg-white/90 p-6 shadow-[0_16px_40px_-24px_rgba(4,52,76,0.35)]">
            <h2 className="mb-5 text-lg font-semibold text-[#04344C]">
                {index + 1}. {question.question}
            </h2>

            <div className="space-y-3">
                {options.map(option => (
                    <label
                        key={option.key}
                        className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#eafcff] p-3 transition hover:bg-[#f7fcfe]"
                    >
                        <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={option.key}
                            checked={selectedAnswer === option.key}
                            onChange={() => onAnswerChange(question.id, option.key)}
                            className="accent-[#04344C]"
                        />

                        <span className="text-[#04344C]">
                            {option.key}. {option.value}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    );
}

export default QuestionCard;