import React from "react";
import { useInView } from "react-intersection-observer";

const useScrollAnimation = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const animationClasses = inView
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-10";
  return [ref, animationClasses];
};

const TeamSection = () => {
  const [ref, animationClasses] = useScrollAnimation();
  const teamMembers = [
    {
      name: "Er. Rishi Tyagi",
      title: "Chairperson",
      img: "https://placehold.co/400x400/BFDBFE/1E3A8A?text=A.V.",
    },
    {
      name: "Mr. Rohan Gupta",
      title: "Secretary",
      img: "https://placehold.co/400x400/A5B4FC/1E3A8A?text=R.G.",
    },
    {
      name: "Ms. Sunita Singh",
      title: "Treasurer",
      img: "https://placehold.co/400x400/93C5FD/1E3A8A?text=S.S.",
    },
  ];
  return (
    <section id="team" className="py-20 bg-white">
      <div
        ref={ref}
        className={`container mx-auto px-6 text-center transition-all duration-700 ${animationClasses}`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
          Meet Our Team
        </h2>
        <div className="w-24 h-1 bg-blue-500 mx-auto mb-12"></div>
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.name} className="text-center">
              <img
                src={member.img}
                alt={member.name}
                className="w-40 h-40 rounded-full mx-auto mb-4 shadow-lg object-cover"
              />
              <h3 className="text-xl font-semibold text-blue-800">
                {member.name}
              </h3>
              <p className="text-gray-500">{member.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;


