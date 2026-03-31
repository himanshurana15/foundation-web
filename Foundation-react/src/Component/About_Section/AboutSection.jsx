import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Target,
  FileText,
  BookOpen,
  Shield,
  Users,
  ArrowRight,
} from "lucide-react";

const NGOWebsite = () => {
  // const [currentSection, setCurrentSection] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const boardMembers = [
    {
      name: "Sumita Ghose",
      position: "Chairperson",
      description:
        "Ms. Sumita holds master's degrees in Economics and Conflict Resolution and has received multiple honors, including the prestigious Nari Shakti Puraskar in 2016. She is the founder and managing director of Rangsutra, a social enterprise promoting socio-economic development in rural India by connecting communities with markets. Before establishing Rangsutra in 2006, she spent over a decade working in rural Rajasthan with the URMUL Trust, driving social and economic initiatives. She serves on the boards of several organizations, including URMUL Trust, Udyogini, and PLD, and is a certified yoga practitioner and teacher.",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3.png",
    },
    {
      name: "Smita Mohanty",
      position: "Member",
      description:
        "Ms. Smita is a leader with 30 years of expertise in Human Resource Development, and sustainable development. She is the Promoter and Whole-Time Director of Cognisphere Solutions Limited and a Director at Amazon Infratrade Pvt. Limited. A champion of social impact, she is a founder member of the Institute for Group Facilitation (IGF) and serves on the board of Udyogini. With 25 years at PRADAN, she has contributed to organizational development, gender equality, and leadership initiatives. Her expertise includes strategic planning, impact assessments, and facilitating gender awareness programs.",
      image: "/src/assets/girl3.jpg",
    },
  ];

  const testimonials = [
    {
      name: "MUDITA SRIVASTAVA",
      position: "Former Assistant Manager – Communication",
      quote:
        "I have been fortunate enough to be a part of RBT Foundation (Delhi . HO) as Assistant Manager in the Media & PR team. The good part about this place is that it gives you the space to work and experiment. the best part is yet to come.",
      image: "/src/assets/Gemini_Generated_Image_lik3xklik3xklik3 (2).png",
    },
    {
      name: "KAVITA TIWARI",
      position: "Former Manager – Alliances & institutional Relations",
      quote:
        "My experience with RBT Foundation has been extremely enriching. RBT's open environment offers numerous learning opportunities. An approachable management, and versatile colleagues make RBT a great place to work.",
      image: "/src/assets/girl.jpg",
    },
    {
      name: "ANINDITA MAJUMDER",
      position: "Former Manager – Communication",
      quote:
        "These days we spend more time at work than we do at home. And we all look for a workplace that we could make our second home. A place that is friendly, encouraging, appreciating, et al. Well I found my second home at RBT.",
      image: "/src/assets/girl1.jpg",
    },
    {
      name: "MANJU MENON",
      position: "Former AGM – Programmes",
      quote:
        "My association with RBT Foundation has been an enriching and satisfying experience. The jobs and roles that I held gave me the platform to identify and explore my potential, and use it effectively. I also got exposure to new areas of work.",
      image: "/src/assets/girl2.jpg",
    },
  ];

  const focusAreas = [
    {
      title: "Shiksha (Education)",
      icon: <BookOpen className="w-16 h-16 text-blue-600" />,
      description:
        "Empowering communities through quality education and skill development programs. We believe education is the foundation for breaking the cycle of poverty and creating sustainable change.",
      color: "bg-blue-50 border-blue-200",
    },
    {
      title: "Suraksha (Protection)",
      icon: <Shield className="w-16 h-16 text-green-600" />,
      description:
        "Ensuring safety and security for vulnerable populations, particularly women and children. Our protection programs focus on creating safe environments and awareness about rights.",
      color: "bg-green-50 border-green-200",
    },
    {
      title: "Shashaktikaran (Empowerment)",
      icon: <Users className="w-16 h-16 text-purple-600" />,
      description:
        "Strengthening communities through economic empowerment, leadership development, and capacity building initiatives that foster self-reliance and sustainable growth.",
      color: "bg-purple-50 border-purple-200",
    },
  ];


  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(testimonialInterval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="relative">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Our Board
          </h1>

          <div className="space-y-16">
            {boardMembers.map((member, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center gap-8 lg:gap-16`}
              >
                <div className="w-full lg:w-1/3">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                </div>

                <div className="w-full lg:w-2/3 space-y-6">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                      {member.name}
                    </h2>
                    <p className="text-xl text-amber-600 font-semibold">
                      {member.position}
                    </p>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-12 px-4 text-white">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
            RBT FOREVER
          </h1>

          <div className="relative">
            <div className="flex items-center justify-center">
              <button
                onClick={prevTestimonial}
                className="absolute left-0 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>

              <div className="w-full max-w-4xl mx-12">
                <div className="bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-3xl p-8 md:p-12 backdrop-blur-sm border border-white/10">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
                      <img
                        src={testimonials[currentTestimonial].image}
                        alt={testimonials[currentTestimonial].name}
                        className="w-full h-full object-cover rounded-2xl shadow-lg"
                      />
                    </div>

                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl md:text-3xl font-bold mb-2">
                        {testimonials[currentTestimonial].name}
                      </h3>
                      <p className="text-teal-300 text-lg mb-6 font-semibold">
                        {testimonials[currentTestimonial].position}
                      </p>
                      <p className="text-gray-200 leading-relaxed text-lg">
                        {testimonials[currentTestimonial].quote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={nextTestimonial}
                className="absolute right-0 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial ? "bg-teal-400" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 h-full">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center mb-8">
                <Target className="w-12 h-12 text-emerald-600 mr-4" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  Vision
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                Envisioning a transformed India, a nation and society free from
                poverty and ignorance, where every citizen enjoys their
                fundamental rights without inequality. This vision encompasses
                access to quality education, nutritious food, healthcare, and
                adequate shelter for all individuals. It is a collective effort
                to build a better India that empowers women and fosters self-
                dependence. Together, we strive to create an inclusive society
                that guarantees basic well-being, education, empowerment, and
                equality to every citizen. Nitya Foundation envisions creating
                positive and lasting impacts by fostering education, healthcare,
                and sustainable development, uplifting communities, and
                empowering individuals to thrive in a compassionate and
                inclusive world.
              </p>
            </div>

            <div className="bg-gray-800 text-white rounded-3xl p-8 md:p-12 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="flex items-center mb-8">
                <FileText className="w-12 h-12 text-teal-400 mr-4" />
                <h2 className="text-3xl md:text-4xl font-bold">Mission</h2>
              </div>
              <p className="text-gray-200 leading-relaxed text-lg">
                To build a more compassionate and thriving society by ensuring
                access to basic necessities for every underprivileged
                individual. We strive to serve as a collaborative partner,
                working alongside schools, NGOs, corporates, and government
                agencies to implement impactful programs throughout India.
                Through our collective efforts, we aim to uplift and empower
                marginalized communities, providing them with essential
                resources and opportunities. By fostering collaboration and
                leveraging partnerships, we are dedicated to creating a
                beautiful and equitable society where every individual can lead
                a dignified life.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
            Our Focus Areas
          </h1>

          <div className="grid md:grid-cols-3 gap-8">
            {focusAreas.map((area, index) => (
              <div
                key={index}
                className={`${area.color} rounded-3xl p-8 border-2 shadow-xl transform hover:scale-105 hover:shadow-2xl transition-all duration-300`}
              >
                <div className="text-center mb-6">{area.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  {area.title}
                </h3>
                <p className="text-gray-700 leading-relaxed text-center mb-6">
                  {area.description}
                </p>
                <div className="flex justify-center">
                  <button className="flex items-center text-gray-600 hover:text-gray-800 font-semibold transition-colors duration-200">
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Together We Transform Lives
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
                Through our integrated approach focusing on Shiksha, Suraksha,
                and Shashaktikaran, we create comprehensive solutions that
                address the root causes of social challenges. Join us in
                building a stronger, more equitable society for all.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NGOWebsite;
