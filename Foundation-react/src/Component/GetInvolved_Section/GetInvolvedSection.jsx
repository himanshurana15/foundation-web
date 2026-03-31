import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Upload,
  User,
  Building,
} from "lucide-react";
import VolunteerPage from "./VolunteerPage";
import CorporatePage from "./CorporatePage";

const VolunteerCorporatePage = () => {
  const [currentPage, setCurrentPage] = useState("main"); 
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "ANUSHKA SUREKA",
      text: "Innocent giggles with beaming eyes, is what I noticed when I entered the school campus in Centre Laxmishankar, home to more than 50 beautiful and vulnerable children of Nepal. They are children of Hindu farmers and daily wagers. The food they eat is.",
      image: "/api/placeholder/300/200",
      bgColor: "bg-teal-200",
    },
    {
      name: "JULIE HANSHY",
      text: "I'm Julie a French student in Public Health. I've done a 2 month internship program with RBT Foundation. I learnt so much about public health, medicine, and about the Indian lifestyle. I really enjoyed working with RBT Foundation.",
      image: "/api/placeholder/300/200",
      bgColor: "bg-gray-200",
    },
    {
      name: "ASTHA SINGHAL",
      text: "These children helped me realize that you just need your basics to be happy. I was blessed to fulfill them for their Diwali. I'm proud of each one of them. I am proud of this moment with them. And a little bit proud myself too!",
      image: "/api/placeholder/300/200",
      bgColor: "bg-teal-200",
    },
    {
      name: "BHANUJA",
      text: "These children offered me to celebrate Diwali with them. This made me realize the fact that I'm going to cherish such moments every single. every day. Thank you my dear bunch of little friends.",
      image: "/api/placeholder/300/200",
      bgColor: "bg-teal-200",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  if (currentPage === "volunteer") {
    return <VolunteerPage  setCurrentPage={setCurrentPage}/>;
  }

  if (currentPage === "corporate") {
    return <CorporatePage  setCurrentPage={setCurrentPage}/>;
  }

  return (
    <div className="min-h-screen bg-white">
      <div
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/src/assets/Gemini_Generated_Image_b0i95hb0i95hb0i9.png')",
        }}
      >
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => setCurrentPage("volunteer")}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold transition-colors duration-300 flex items-center gap-2"
          >
            <User className="w-5 h-5" />
            VOLUNTEER REGISTRATION
          </button>
          <button
            onClick={() => setCurrentPage("corporate")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-bold transition-colors duration-300 flex items-center gap-2"
          >
            <Building className="w-5 h-5" />
            CORPORATE REGISTRATION
          </button>
        </div>
      </div>

      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-700 leading-relaxed text-lg">
            RBT Foundation believes that unless members of the civil society are
            involved proactively in the process of development, sustainable
            change will not happen. We encourage and invite individuals, for
            volunteer opportunities and volunteer registration, to be an active
            part of our organization and share the same vision and purpose as us
            – to work for the welfare of children and their families. Volunteers
            are the backbone of every organization – they not only carry the
            organization's ideals within them, but also spread the message far
            and beyond, sensitizing the society towards the cause. Volunteer for
            NGO, volunteer to serve, spread some RBTs!
          </p>
        </div>
      </div>

      <div className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            VOLUNTEER SPEAK
          </h2>

          <div className="relative">
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-white shadow-lg rounded-full hover:shadow-xl transition-shadow duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mx-12">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`${
                    index === currentTestimonial
                      ? "opacity-100 scale-105"
                      : "opacity-70"
                  } transition-all duration-500 transform`}
                >
                  <div
                    className={`${testimonial.bgColor} rounded-2xl p-6 h-full`}
                  >
                    <div className="mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-3 text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {testimonial.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-white shadow-lg rounded-full hover:shadow-xl transition-shadow duration-300"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerCorporatePage;
