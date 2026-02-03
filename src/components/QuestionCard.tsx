import { useMemo } from "react";
import { answerQuestion } from "../Hooks/ReduxToolkit/slice/quizSlice";
import { useAppdispatch, useAppseletor } from "../Hooks/utils/redux";

const QuestionCard = () => {
  const dispatch = useAppdispatch();
  const { questions, currentIndex, selectedAnswer } = useAppseletor(
    (state) => state.quiz,
  );

  const question = questions[currentIndex];

  const options = useMemo(() => {
    return [question.correctAnswer, ...question.incorrectAnswers].sort(
      () => Math.random() - 0.5,
    );
  }, [question.id]);

  return (
    <div
      className="
      max-w-2xl mx-auto p-7 rounded-2xl
      bg-slate-900/80 backdrop-blur-lg
      border border-slate-700
      shadow-xl
    "
    >
      <h2 className="text-xl font-semibold mb-8 text-center text-slate-100 leading-relaxed">
        {question.question.text}
      </h2>

      <div className="space-y-4">
        {options.map((opt, index) => (
          <button
            key={opt}
            onClick={() => dispatch(answerQuestion(opt))}
            disabled={!!selectedAnswer}
            style={{ animationDelay: `${index * 120}ms` }}
            className={`
            w-full text-left px-5 py-4 rounded-xl border
            transition-all duration-200 ease-in-out
            animate-fadeInUp
            ${
              selectedAnswer === opt
                ? "bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30"
                : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:border-slate-500"
            }
            disabled:cursor-not-allowed
          `}
          >
            <span className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-indigo-400"></span>
              {opt}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
