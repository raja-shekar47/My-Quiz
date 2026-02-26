import React from "react";
import quizPic from "../assets/quizImage.png";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-10 px-4 shadow-lg">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-4">
        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold tracking-wide">
          Welcome to the Quiz Contest
        </h1>

        {/* Image */}
        <img
          src={quizPic}
          alt="Quiz Banner"
          className="w-40 md:w-56 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300"
        />

        {/* Subtitle */}
        <p className="text-sm md:text-lg opacity-90">
          Test your knowledge and challenge your mind 🧠
        </p>
      </div>
    </header>
  );
};

export default Header;
