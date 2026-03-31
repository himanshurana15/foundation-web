import React from "react";
import { useNavigate } from "react-router-dom";
import heroBackgroundImage from "../../assets/main.png";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section
      className="relative h-[60vh] md:h-[80vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBackgroundImage})` }}
    >
      <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Continuing a Legacy of Compassion
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mb-8">
          Inspired by the life of Dr. Rajeshwari Bala Tyagi, we are dedicated to
          uplifting communities through education, healthcare, and empowerment.
        </p>
        <span
          onClick={() => navigate("/donate")}
          className="btn-gradient mt-40 bg-gray-200 text-blue-800 cursor-pointer font-bold text-lg px-8 py-4 rounded-full shadow-xl transform hover:scale-105 transition duration-300"
        >
          Make a Difference
        </span>
      </div>
    </section>
  );
};

export default HeroSection;
