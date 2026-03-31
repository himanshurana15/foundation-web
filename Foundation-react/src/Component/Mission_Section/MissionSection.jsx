import React, { useState, useEffect } from "react";
import {
  Play,
  Heart,
  Users,
  BookOpen,
  Shield,
  Stethoscope,
  GraduationCap,
  Plane,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SDGStoriesSupport = () => {
  const [currentStory, setCurrentStory] = useState(0);
  const [currentSupport, setCurrentSupport] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const itemsToSlide = 1;
  const itemsPerPage = 4;

  const sdgGoals = [
    {
      number: "#3",
      title: "GOOD HEALTH & WELL-BEING",
      icon: <Heart className="w-8 h-8" />,
      color: "bg-purple-400",
      textColor: "text-white",
    },
    {
      number: "#5",
      title: "GENDER EQUALITY",
      icon: <Users className="w-8 h-8" />,
      color: "bg-pink-400",
      textColor: "text-white",
    },
    {
      number: "#4",
      title: "QUALITY EDUCATION",
      icon: <BookOpen className="w-8 h-8" />,
      color: "bg-yellow-400",
      textColor: "text-white",
    },
    {
      number: "#8",
      title: "DECENT WORK & ECONOMIC GROWTH",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-green-400",
      textColor: "text-white",
    },
    {
      number: "#10",
      title: "REDUCED INEQUALITIES",
      icon: <Users className="w-8 h-8" />,
      color: "bg-blue-500",
      textColor: "text-white",
    },
    {
      number: "#17",
      title: "PARTNERSHIPS FOR THE GOALS",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-green-500",
      textColor: "text-white",
    },
  ];

  const stories = [
    {
      title: "Empowering Rural Women",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3 (1).png",
      videoIcon: true,
      description: "Stories of transformation from rural communities",
    },
    {
      title: "Education for All",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3 (2).png",
      videoIcon: true,
      description: "Breaking barriers through quality education",
    },
    {
      title: "Healthcare Access",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3.png",
      videoIcon: true,
      description: "Providing essential healthcare services to remote areas",
    },
    {
      title: "TALVEZ RAM",
      image: "/src/assets/Gemini_Generated_Image_7wzljx7wzljx7wzl.png",
      videoIcon: true,
      description: "A journey of hope and resilience",
    },
  ];

  const supportCauses = [
    {
      title: "TAYYARI KAL KI",
      category: "EDUCATION",
      image: "/src/assets/Gemini_Generated_Image_rjg3sqrjg3sqrjg3.png",
      description:
        "Our campaign 'Tayyari Kal Ki' aims at Training & Up Skilling the youth between the age of 18-30 years for employment, and empowering them with a secure livelihood.",
      color: "bg-red-500",
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      title: "HEALTH CANNOT WAIT",
      category: "HEALTHCARE",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3.png",
      description:
        "Realizing the need for accessible and quality healthcare for all, our campaign aims at providing people from the under-privileged sections.",
      color: "bg-blue-500",
      icon: <Stethoscope className="w-6 h-6" />,
    },
    {
      title: "SHIKSHA NA RUKE",
      category: "EDUCATION",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3 (2).png",
      description:
        "RBT Foundation, through its Shiksha Na Ruke initiative, has been helping children from difficult circumstances get back to school and restart their lives.",
      color: "bg-green-500",
      icon: <BookOpen className="w-6 h-6" />,
    },
    {
      title: "SHE CAN FLY",
      category: "EMPOWERMENT",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3 (1).png",

      description:
        "RBT Foundation's initiative 'She Can Fly' is an effort to create equal opportunity for children with quality education, proper nutrition, good health.",
      color: "bg-purple-500",
      icon: <Plane className="w-6 h-6" />,
    },
    // {
    //   title: "HEALTH CANNOT WAIT",
    //   category: "HEALTHCARE",
    //   image: "/api/placeholder/350/250",
    //   description:
    //     "Realizing the need for accessible and quality healthcare for all, our campaign aims at providing people from the under-privileged sections.",
    //   color: "bg-blue-500",
    //   icon: <Stethoscope className="w-6 h-6" />,
    // },
  ];

  const maxIndex = supportCauses.length - itemsPerPage;

  useEffect(() => {
    const storyInterval = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % stories.length);
    }, 4000);
    return () => clearInterval(storyInterval);
  }, [stories.length]);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        if (prevIndex >= maxIndex) {
          return 0;
        }
        return prevIndex + itemsToSlide;
      });
    }, 3000); 

    return () => clearInterval(slideInterval);
  }, [maxIndex]);
  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const nextSupport = () => {
    setCurrentSupport((prev) => (prev + 1) % supportCauses.length);
  };

  const prevSupport = () => {
    setCurrentSupport(
      (prev) => (prev - 1 + supportCauses.length) % supportCauses.length
    );
  };

  return (
    <div className="bg-white">
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold text-gray-600 tracking-wider mb-2">
              TOWARDS ACHIEVING
            </h2>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              SUSTAINABLE DEVELOPMENT GOALS
            </h1>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {sdgGoals.map((goal, index) => (
              <div
                key={index}
                className={`${goal.color} ${goal.textColor} rounded-xl p-6 text-center transform hover:scale-110 hover:shadow-2xl transition-all duration-300 animate-pulse`}
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationDuration: "2s",
                  clipPath:
                    "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
                }}
              >
                <div className="mb-4 flex justify-center">{goal.icon}</div>
                <div className="text-xs font-bold mb-2">{goal.number}</div>
                <div className="text-xs font-semibold leading-tight">
                  {goal.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            STORIES IN MOTION
          </h1>

          <div className="relative">
            <div className="flex items-center justify-center">
              <button
                onClick={prevStory}
                className="absolute left-0 z-10 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors duration-200 backdrop-blur-sm"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mx-12">
                {stories
                  .slice(currentStory, currentStory + 3)
                  .concat(
                    stories.slice(
                      0,
                      Math.max(0, currentStory + 3 - stories.length)
                    )
                  )
                  .slice(0, 3)
                  .map((story, index) => (
                    <div
                      key={index}
                      className="relative group cursor-pointer transform hover:scale-105 transition-all duration-300"
                    >
                      <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                        <img
                          src={story.image}
                          alt={story.title}
                          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                        {story.videoIcon && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                              <Play className="w-8 h-8 text-white ml-1" />
                            </div>
                          </div>
                        )}

                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-lg mb-2">
                            {story.title}
                          </h3>
                          <p className="text-gray-200 text-sm">
                            {story.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              <button
                onClick={nextStory}
                className="absolute right-0 z-10 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors duration-200 backdrop-blur-sm"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {stories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStory(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentStory ? "bg-white" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            SUPPORT A CAUSE
          </h1>

          <div className="relative flex items-center">
            <button
              onClick={prevSupport}
              disabled={currentIndex === 0}
              className="absolute -left-4 z-10 p-3 rounded-full bg-white shadow-lg hover:shadow-xl text-gray-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="w-full overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${
                    currentIndex * (100 / itemsPerPage)
                  }%)`,
                }}
              >
                {supportCauses.map((cause, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-full md:w-1/2 lg:w-1/4 p-3"
                  >
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
                      <div className="relative overflow-hidden">
                        <img
                          src={cause.image}
                          alt={cause.title}
                          className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div
                          className={`absolute top-4 left-4 ${cause.color} text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2`}
                        >
                          {cause.icon}
                          {cause.category}
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          {cause.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                          {cause.description}
                        </p>
                        <button className="flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200 group mt-auto">
                          KNOW MORE
                          <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={nextSupport}
              disabled={currentIndex >= supportCauses.length - itemsPerPage}
              className="absolute -right-4 z-10 p-3 rounded-full bg-white shadow-lg hover:shadow-xl text-gray-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({
              length:
                Math.ceil(supportCauses.length / itemsToSlide) -
                (itemsPerPage - itemsToSlide),
            }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * itemsToSlide)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SDGStoriesSupport;
