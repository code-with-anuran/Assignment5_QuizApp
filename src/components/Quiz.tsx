import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppdispatch, useAppseletor } from "../Hooks/utils/redux";
import { nextQuestion, resetQuiz } from "../Hooks/ReduxToolkit/slice/quizSlice";
import QuestionCard from "./QuestionCard";
import Result from "./Result";
import { TiStopwatch } from "react-icons/ti";

const QUESTION_TIME = 10;

const Quiz = () => {
  const dispatch = useAppdispatch();
  const navigate = useNavigate();

  const { status, selectedAnswer, currentIndex } = useAppseletor(
    (state) => state.quiz,
  );

  const [timeLeft, setTimeLeft] = useState<number>(QUESTION_TIME);

  useEffect(() => {
    setTimeLeft(QUESTION_TIME);
  }, [currentIndex]);

  useEffect(() => {
    if (status !== "idle") return;

    if (timeLeft === 0) {
      dispatch(nextQuestion());
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, status, dispatch]);

  const handleExit = () => {
    dispatch(resetQuiz());
    navigate("/");
  };

  if (status === "completed") {
    return <Result />;
  }

  return (
    <div
      className="
      relative rounded-2xl p-7 space-y-6
      bg-gradient-to-br from-[#0b0f1a] via-[#0f172a] to-[#020617]
      border border-slate-800
      shadow-2xl shadow-black/60
    "
    >
      <button
        onClick={handleExit}
        className="
        absolute top-4 right-4
        flex items-center gap-2
        px-3 py-1.5 rounded-lg
        text-sm font-medium
        text-red-400
        bg-red-500/10
        border border-red-500/30
        hover:bg-red-500 hover:text-white
        transition-all duration-200
      "
      >
        Exit
      </button>

      <div className="flex justify-center items-center">
        <div
          className={`
          flex items-center gap-2
          px-4 py-1.5 rounded-full
          text-sm font-semibold
          border backdrop-blur-md
          ${
            timeLeft <= 3
              ? "bg-red-500/20 text-red-400 border-red-500/40 animate-pulse"
              : "bg-indigo-500/15 text-indigo-300 border-indigo-500/30"
          }
        `}
        >
          <TiStopwatch className="text-lg" />
          {timeLeft}s
        </div>
      </div>

      <QuestionCard />

      {selectedAnswer && (
        <button
          onClick={() => dispatch(nextQuestion())}
          className="
          w-full py-3 rounded-xl font-semibold
          bg-indigo-600 hover:bg-indigo-700
          text-white
          shadow-lg shadow-indigo-600/30
          transition-all duration-200
        "
        >
          Next Question
        </button>
      )}
    </div>
  );
};

export default Quiz;
