import axios from "axios";
import { ChevronLeft } from "lucide-react";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const VolunteerPage = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    state: "",
    country: "",
    ageGroup: "",
    occupation: "",
    imageFile: null,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      imageFile: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && formData[key] !== "") {
          data.append(key, formData[key]);
        }
      });

      const response = await axios.post(
        "http://localhost:8081/api/volunteers/register", 
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast("Volunteer Registered Successfully!");
      console.log(response.data);
      handleClear();
    } catch (error) {
      console.error("Error registering volunteer:", error);
      toast("Error: " + error.response?.data?.message || error.message);
    }
  };

  const handleClear = () => {
    setFormData({
      fullName: "",
      email: "",
      phoneNumber: "",
      address: "",
      state: "",
      country: "",
      ageGroup: "",
      occupation: "",
      imageFile: null,
    });
    document.getElementById("file-upload").value = "";
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
      />
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => setCurrentPage("main")}
            className="mb-6 flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back to Main
          </button>

          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Volunteer
            </h1>
            <p className="text-gray-600">VOLUNTEER OF NITYA FOUNDATION</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                  src="/src/assets/main.png"
                  alt="Volunteer Meeting"
                  className="w-full h-48 object-cover"
                />
                <div className="bg-blue-800 text-white p-4">
                  <h3 className="font-bold text-lg">
                    Volunteer Of Nitya Foundation :
                  </h3>
                </div>
                <div className="p-4 text-sm text-gray-700 leading-relaxed">
                  <p className="mb-4">
                    Nitya Foundation is leading NGO in India, offers numerous
                    opportunities for NGO internships, volunteer opportunities
                    with an objective to help the needy helping for community
                    across India. By volunteering with Nitya Foundation, you can
                    not only learn & live the Indian culture, traditions,
                    including gaining awareness of government schemes, research,
                    and development and providing value social training. Through
                    the involvement in various aspects of society and
                    functioning individual, who display this nature to come
                    forward and help the society and everyone especially who in
                    need.
                  </p>
                  <p>
                    We look forward to connecting with you further and earnestly
                    connect them directly for Further information.
                  </p>
                </div>
              </div>

              <div className="bg-blue-800 text-white p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-4">
                  Eligibility criteria to Volunteer for Nitya Foundation :
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>• Agree to 18 years and above of age</li>
                  <li>• Fluent in English & Hindi written and spoken</li>
                  <li>• Passion Interested in social work</li>
                  <li>
                    • Nitya Foundation has brought opportunities in higher
                    education application and learning.
                  </li>
                  <li>
                    • Nitya Foundation has built up to experience in higher
                    education policies.
                  </li>
                  <li>• Continuous activities applicable for programs.</li>
                  <li>
                    • Aspiring to contribute by financial and application for
                    May-June
                  </li>
                  <li>
                    • We look forward to working towards and good health and
                    program with be taken application for.
                  </li>
                </ul>
              </div>

              <div className="bg-blue-800 text-white p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-4">Note:</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    • Completing our training Orientation we are eligible for
                    application certificate of our Internship "You Get TIP".
                  </li>
                  <li>
                    • All Expenditures by Volunteer are to be made to fund of
                    "NITYA FOUNDATION" and our infrastructure facility is
                    available in the Agra region.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <h1 className="text-[24px] flex justify-center font-bold mb-14">
                  Volunteer Form
                </h1>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Volunteer Name *"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  required
                />

                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="phoneNumber *"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  required
                />

                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />

                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />

                <select
                  name="ageGroup"
                  value={formData.ageGroup}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                >
                  <option value="">Select your age group</option>
                  <option value="18-25">18-25</option>
                  <option value="26-35">26-35</option>
                  <option value="36-50">36-50</option>
                  <option value="50+">50+</option>
                </select>

                <input
                  type="text"
                  name="occupation"
                  placeholder="Occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />

                <div className="border-2 border-dashed border-gray-300 rounded p-8 text-center">
                  <p className="text-gray-500 mb-2">Upload Your Image</p>
                  <input
                    type="file"
                    name="imageFile"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="bg-blue-800 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-500"
                  >
                    Choose File
                  </label>
                  {formData.imageFile && (
                    <p className="mt-2 text-sm text-gray-600">
                      {formData.imageFile.name}
                    </p>
                  )}
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="bg-blue-800 text-white px-8 py-3 rounded font-semibold hover:bg-blue-500 transition-colors"
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="bg-gray-400 text-white px-8 py-3 rounded font-semibold hover:bg-gray-500 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VolunteerPage;
