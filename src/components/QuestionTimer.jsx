import React, { useEffect, useState } from "react";

const QuestionTimer = ({ timeOut, omTimeOut }) => {
  const [remainingTime, setRemainingTime] = useState(timeOut);

  useEffect(() => {
    const timer = setTimeout(omTimeOut, timeOut);
    return () => clearTimeout(timer);
  }, [omTimeOut, timeOut]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prev) => prev - 100);
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <progress
      className="w-full h-4 rounded-full bg-gray-200"
      max={timeOut}
      value={remainingTime}
    />
  );
};

export default QuestionTimer;
