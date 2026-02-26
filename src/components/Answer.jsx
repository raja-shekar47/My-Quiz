import React, { useRef } from "react";

const Answer = ({ answer, selectedAnswer, answerState, onSubmit }) => {
  console.log("answer", answer);
  const shuffledAnswersRef = useRef();

  if (!shuffledAnswersRef.current) {
    shuffledAnswersRef.current = [...answer];
    shuffledAnswersRef.current.sort(() => Math.random() - 0.5);
  }

  return (
    <div>
      {/* Options */}
      <div className="space-y-3">
        {shuffledAnswersRef.current.map((option, index) => {
          const isSelected = selectedAnswer === option;
          let clsName = "";

          if (answerState === "answered" && isSelected) {
            clsName = "bg-yellow-400 text-gray-900 border-yellow-500";
          } else if (answerState === "correct" && isSelected) {
            clsName = "bg-green-500 text-white border-green-600";
          } else if (answerState === "incorrect" && isSelected) {
            clsName = "bg-red-500 text-white border-red-600";
          }

          return (
            <button
              key={index}
              onClick={() => onSubmit(option)}
              className={`
            w-full text-left px-5 py-3 rounded-xl bg-blue-500
            font-medium transition-all duration-200
            shadow-md border
            active:scale-95
            ${clsName}
          `}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Answer;
