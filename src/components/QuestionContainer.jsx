import React from "react";
import QuestionTimer from "./QuestionTimer";
import Answer from "./Answer";

const QuestionContainer = ({
  handleSkipAnswer,
  currentQuestionIndex,
  quizQuestions,
  userAnswer,
  answerState,
  selectedAnswer,
}) => {
  return (
    <div className="p-5 bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-3xl p-8 max-w-xl w-full">
        <QuestionTimer timeOut={10000} omTimeOut={handleSkipAnswer} />
        {/* Progress */}
        <p className="text-sm text-gray-500 mb-2">
          Question {currentQuestionIndex + 1} of {quizQuestions.length}
        </p>

        {/* Question */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {quizQuestions[currentQuestionIndex].question}
        </h2>

        <Answer
          key={currentQuestionIndex}
          answer={quizQuestions[currentQuestionIndex].options}
          selectedAnswer={userAnswer[userAnswer.length - 1]}
          answerState={answerState}
          onSubmit={selectedAnswer}
        />
      </div>
    </div>
  );
};

export default QuestionContainer;
