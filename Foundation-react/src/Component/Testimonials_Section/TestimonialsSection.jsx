import React from "react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote:
        "The scholarship from the foundation changed my life. I am the first in my family to attend college, all thanks to their support.",
      name: "Priya S.",
      context: "Scholarship Recipient",
    },
    {
      quote:
        "My mother received timely medical care at the health camp. We are so grateful for this foundation's work in our village.",
      name: "Ramesh K.",
      context: "Health Camp Attendee",
    },
  ];
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
          Voices of Impact
        </h2>
        <div className="w-24 h-1 bg-blue-500 mx-auto mb-12"></div>
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-lg text-left relative"
            >
              <div className="absolute top-0 left-0 -mt-4 -ml-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-4xl font-serif">
                “
              </div>
              <p className="text-gray-600 italic leading-relaxed mt-8 mb-6">
                "{testimonial.quote}"
              </p>
              <div className="text-right">
                <p className="font-bold text-blue-800">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
