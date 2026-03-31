import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    messages: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:8081/api/contact/create",
      formData
    );

    console.log("Response:", response.data);

    setShowSuccess(true);

    setFormData({
      fullName: "",
      email: "",
      subject: "",
      messages: "",
    });

    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);

  } catch (error) {
    console.error("Error sending contact message:", error);
    toast("Failed to send message. Please try again later.");
  }
};

  return (
    <>
    <ToastContainer/>
    <div className="min-h-screen bg-gray-50 py-8 lg:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Get in Touch With Us
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-15 lg:gap-16 mb-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-purple-600 ml-7 mb-6 uppercase tracking-wide">
                Write a Message
              </h2>
              <p className="text-gray-600 text-lg ml-7 leading-relaxed">
                Our foundation is built upon three guiding pillars —{" "}
                <strong>Shiksha</strong> (Education),
                <strong> Suraksha</strong> (Safety), and{" "}
                <strong>Shashaktikaran</strong> (Empowerment). Through{" "}
                <strong>Shiksha</strong>, we strive to nurture young minds by
                providing access to quality learning, skill development, and
                knowledge that can open the doors of opportunity for
                underprivileged children and youth. With{" "}
                <strong>Suraksha</strong>, we work towards creating a safe,
                healthy, and supportive environment where every individual —
                especially women, children, and the elderly — can live with
                dignity and without fear.
              </p>
            </div>
            <div className="flex space-x-4 ml-7">
              <a
                href="#"
                className="w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-8 h-8" />
              </a>
              <a
                href="#"
                className="w-16 h-16 bg-sky-500 hover:bg-sky-600 text-white rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-8 h-8" />
              </a>
              <a
                href="#"
                className="w-16 h-16 bg-gray-900 hover:bg-gray-800 text-white rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-8 h-8" />
              </a>
              <a
                href="#"
                className="w-16 h-16 bg-blue-700 hover:bg-blue-800 text-white rounded-lg flex items-center justify-center transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-8 h-8" />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit}  className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    placeholder="Your Name *"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Your Email *"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                  />
                </div>
              </div>

              <div>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                  placeholder="Your Subject"
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200"
                />
              </div>

              <div>
                <textarea
                  value={formData.messages}
                  required
                  onChange={(e) => handleInputChange("messages", e.target.value)}
                  placeholder="Your message"
                  rows="6"
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors duration-200 resize-none"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="bg-orange-400 hover:bg-orange-500 text-white font-bold py-4 px-12 rounded-lg text-lg uppercase tracking-wide transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                >
                  Send
                </button>
              </div>

              {showSuccess && (
                <div className="mt-6">
                  <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg">
                    <p className="font-medium">
                      Your message was sent successfully. Thanks.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-12">
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
            <div className="flex justify-center mb-4">
              <MapPin className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              Address
            </h3>
            <p className="text-gray-600 leading-relaxed">
              A 171 Defence Enclave, <br />
              Kankarkhera, Meerut Cant <br />
              India - 250001
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
            <div className="flex justify-center mb-4">
              <Phone className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              Phone Number
            </h3>
            <p className="text-gray-600 leading-relaxed">+91-7300942165</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center">
            <div className="flex justify-center mb-4">
              <Mail className="w-10 h-10 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Email</h3>
            <p className="text-gray-600 leading-relaxed">
              info@drb-foundation.org
            </p>
          </div>
        </div>

        <div className="mt-16">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2693.8191465128725!2d77.66797707418608!3d29.02317466623652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c65f189099621%3A0xd58857a28ee38963!2sa%2C%20Pocket%20C%2C%20C-171%2C%20Defence%20Enclave%2C%20Kankarkhera%2C%20Meerut%2C%20Uttar%20Pradesh%20250001!5e1!3m2!1sen!2sin!4v1758109179580!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Dr. RBT Foundation Location"
            className="rounded-2xl shadow-lg"
          ></iframe>
        </div>
      </div>
    </div>
    </>
  );
};

export default ContactUsPage;
