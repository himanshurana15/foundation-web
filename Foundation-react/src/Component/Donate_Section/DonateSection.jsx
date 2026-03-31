import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  Shield,
  Users,
  Plus,
  Minus,
  BookOpen,
  Heart,
  Laptop,
  Award,
  Music,
  Cpu,
  Monitor,
  UserCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import banner5 from "../../assets/banner5.jpg";
import girl from "../../assets/girl.jpg";
import shiksha from "../../assets/shiksha.jpg";
import banner1 from "../../assets/banner1.jpg";
import banner2 from "../../assets/banner2.jpg";

const DonationPage = () => {
  const [donationType, setDonationType] = useState("one-time");
  const [selectedAmount, setSelectedAmount] = useState(2500);
  const [customAmount, setCustomAmount] = useState("");
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    pan: "",
    address: "",
  });

  const carouselImages = [
    {
      url: shiksha,
      alt: "Students studying together in masks",
    },
    {
      url: banner2,
      alt: "Children in classroom",
    },
    {
      url: banner5,
      alt: "Students studying together in masks",
    },
    {
      url: girl,
      alt: "Children in classroom",
    },
    {
      url: banner1,
      alt: "Students studying together in masks",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 10000); 

    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const donationAmounts = {
    "one-time": [500, 1000, 2500, 5000],
    monthly: [500, 1000, 2500, 5000],
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value) => {
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const getCurrentAmount = () => {
    return customAmount || selectedAmount || 0;
  };

  const impactAreas = [
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "Primary and Secondary education for children",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Regular health check-ups & nutrition support",
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Training and capacity building of teachers",
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "Vocational Education & Skill Training",
    },
    {
      icon: <Music className="w-12 h-12" />,
      title:
        "Music, sports, life-skills education to promote socio-emotional well being",
    },
    {
      icon: <Cpu className="w-12 h-12" />,
      title:
        "Infrastructure development, STEM learning programmes with government schools",
    },
    {
      icon: <Monitor className="w-12 h-12" />,
      title: "Digital literacy and learning access to rural & tribal children",
    },
    {
      icon: <UserCheck className="w-12 h-12" />,
      title:
        "Merit-based scholarships for girl children focused on holistic development",
    },
  ];

  const faqData = [
    {
      question:
        "How does your online donation make a difference for children through the Mission Education programme?",
      answer:
        "An online donation to Mission Education opens the doors of learning for children who might otherwise miss out on school. Your support helps provide quality education, study materials, and a safe learning environment, empowering them to build a brighter and secure future.",
    },
    {
      question:
        "Will you receive updates about the children supported through your online donation?",
      answer:
        "Yes, we provide regular updates about the impact of your donation. You'll receive progress reports, success stories, and information about how your contribution is making a difference in children's lives through our Mission Education programme.",
    },
    {
      question:
        "Can you claim tax benefits on your online donation to the Mission Education programme?",
      answer:
        "Yes, all donations are eligible for 50% tax exemption under Section 80G of the Income Tax Act. You will receive a donation receipt that can be used for tax benefit claims.",
    },
    {
      question:
        "How does RBT Foundation ensure your online donation is used properly?",
      answer:
        "We maintain complete transparency in fund utilization with regular audits, impact assessments, and detailed reporting. Our governance structure ensures that donations are used effectively for the intended purposes with minimal administrative costs.",
    },
    {
      question:
        "Is there any set amount required to make an online donation to support Mission Education?",
      answer:
        "No, there is no minimum amount required. You can donate any amount that you're comfortable with. Every contribution, big or small, makes a meaningful difference in a child's education journey.",
    },
  ];

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative w-full h-96 lg:h-[500px] overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className="min-w-full h-full relative bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${image.url})` }}
            >
            </div>
          ))}
        </div>

        <button
          onClick={goToPrevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2  bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          onClick={goToNextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ArrowRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                currentSlide === index ? "bg-white" : "bg-white bg-opacity-50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4">
                Aapka Yogdaan, Ek Behtar Kal
              </h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                Dr. RBT Foundation ek behtar samaaj banane ke liye samarpit hai,
                jahan har vyakti ko shiksha, suraksha, aur aage badhne ka avsar
                mile. Aapka chota sa sahyog bhi kisi ki zindagi mein bada badlav
                la sakta hai.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-900 mb-2">
                    Shiksha (शिक्षा) - Education
                  </h3>
                  <p className="text-gray-700">
                    Hum har bacche tak quality education pahunchane ka kaam
                    karte hain. Aapke sahyog se hum unhe zaroori kitabein,
                    scholarships, aur ek ujjwal bhavishya de paate hain.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-green-900 mb-2">
                    Suraksha (सुरक्षा) - Security & Health
                  </h3>
                  <p className="text-gray-700">
                    Har vyakti ko surakshit aur swasth jeevan jeene ka adhikar
                    hai. Hum health camps aur zaroori medical sevaon ke zariye
                    kamzor vargon tak suraksha pahunchate hain.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-purple-900 mb-2">
                    Shashaktikaran (सशक्तिकरण) - Empowerment
                  </h3>
                  <p className="text-gray-700">
                    Hum skill development programs ke madhyam se logon,
                    visheshkar mahilaon ko aatmanirbhar banate hain, taaki woh
                    samman ke saath apna jeevan yaapan kar sakein.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
              <p className="text-gray-800 font-medium">
                Aaiye, humare is mission se judiye aur ek sakaratmak badlav ka
                hissa baniye.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 lg:p-8 h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Support Our Mission
            </h2>

            <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
              <button
                onClick={() => setDonationType("one-time")}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
                  donationType === "one-time"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                One-Time
              </button>
              <button
                onClick={() => setDonationType("monthly")}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
                  donationType === "monthly"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                Monthly
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {donationAmounts[donationType].map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleAmountSelect(amount)}
                  className={`py-3 px-4 rounded-lg border-2 font-semibold transition-colors duration-200 ${
                    selectedAmount === amount
                      ? "border-blue-600 bg-blue-50 text-blue-600"
                      : "border-gray-200 text-gray-700 hover:border-gray-300"
                  }`}
                >
                  ₹{amount.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <input
                type="number"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                placeholder="Enter custom amount"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleInputChange("fullName", e.target.value)
                  }
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="PAN Number (for 80G receipt) *"
                  value={formData.pan}
                  onChange={(e) => handleInputChange("pan", e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <textarea
                placeholder="Full Address (for 80G receipt) *"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-200 mb-4">
              Donate ₹{getCurrentAmount().toLocaleString("en-IN")}
            </button>

            <p className="text-sm text-gray-600 text-center">
              All donations are eligible for 50% tax exemption under Section
              80G.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <div className="bg-blue-600 text-white py-8 px-6 text-center rounded-t-2xl">
            <h2 className="text-3xl lg:text-4xl font-bold uppercase tracking-wide">
              What Will Your Donation Support?
            </h2>
          </div>

          <div className="bg-white py-12 px-6 rounded-b-2xl shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {impactAreas.map((area, index) => (
                <div key={index} className="text-center group">
                  <div className="w-20 h-20 mx-auto mb-4 text-gray-700 group-hover:text-green-600 transition-colors duration-300">
                    {area.icon}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                    {area.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 mb-8 uppercase tracking-wide">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="text-lg font-medium text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    {expandedFaq === index ? (
                      <Minus className="w-4 h-4 text-white" />
                    ) : (
                      <Plus className="w-4 h-4 text-white" />
                    )}
                  </div>
                </button>

                {expandedFaq === index && (
                  <div className="px-6 pb-6 pt-2">
                    <div className="h-px bg-gray-200 mb-4"></div>
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;
