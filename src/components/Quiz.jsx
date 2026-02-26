import React, { useState, useCallback } from "react";
import quizQuestions from "../data/Questions";
import QuestionTimer from "./QuestionTimer";
import Answer from "./Answer";
import QuestionContainer from "./QuestionContainer";

const Quiz = () => {
  const [userAnswer, setUserAnswer] = useState([]);
  const [answerState, setAnswerState] = useState("");
  const currentQuestionIndex =
    answerState === "" ? userAnswer.length : userAnswer.length - 1;

  // const currentQuestionIndex = userAnswer.length;

  const selectedAnswer = useCallback(
    (answer) => {
      setAnswerState("answered");

      setUserAnswer((prev) => [...prev, answer]);

      setTimeout(() => {
        if (answer === quizQuestions[currentQuestionIndex].options[0]) {
          setAnswerState("correct");
        } else {
          setAnswerState("incorrect");
        }
      }, 1000);

      setTimeout(() => {
        setAnswerState("");
      }, 2000);
    },
    [currentQuestionIndex],
  );

  const handleSkipAnswer = useCallback(() => {
    selectedAnswer(null);
  }, [selectedAnswer]);

  if (currentQuestionIndex >= quizQuestions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center">
          <h2 className="text-3xl font-bold text-indigo-600 mb-4">
            Quiz Completed 🎉
          </h2>
          <p className="text-gray-600">
            You answered all {quizQuestions.length} questions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <QuestionContainer
      key={currentQuestionIndex}
      handleSkipAnswer={handleSkipAnswer}
      currentQuestionIndex={currentQuestionIndex}
      quizQuestions={quizQuestions}
      userAnswer={userAnswer}
      answerState={answerState}
      selectedAnswer={selectedAnswer}
    />
  );
};

export default Quiz;
