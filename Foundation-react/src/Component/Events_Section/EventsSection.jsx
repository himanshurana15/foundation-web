import React, { useEffect, useState } from "react";

const EventsSection = () => {
  const imagespath = [
    {
      src: "https://placehold.co/600x400/BFDBFE/1E3A8A?text=Health+Camp",
      alt: "Community health camp",
    },
    {
      src: "https://placehold.co/600x400/A5B4FC/1E3A8A?text=Scholarship+Program",
      alt: "Scholarship award ceremony",
    },
    {
      src: "https://placehold.co/600x400/93C5FD/1E3A8A?text=Skill+Development",
      alt: "Skill development workshop",
    },
    {
      src: "https://placehold.co/600x400/60A5FA/1E3A8A?text=Food+Donation+Drive",
      alt: "Food donation drive",
    },
  ];

 const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8081/api/events/all")
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching events:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-lg text-gray-600">Loading events...</div>
    );
  }


  return (
    <>
      <section id="events" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 text-center mb-6">
            Upcoming Events
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-12"></div>
          <div className="max-w-4xl mx-auto space-y-8">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg flex items-center space-x-6 hover:shadow-xl transition-shadow duration-300"
              >
                {event.image && (
                  <img
                    src={`http://localhost:8081/api/events/image/${event.image}`}
                    alt={event.title}
                    className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
                  />
                )}

                <div>
                  <h3 className="text-xl font-semibold text-blue-800 mb-2">
                    {event.eventTitle}
                  </h3>
                  <p className="text-gray-600">{event.eventMessage}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    📍 {event.eventLocation} | 📅 {new Date(event.eventDate).toDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="gallery" className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
            Our Work in Action
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-12"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {imagespath.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default EventsSection;
