import axios from "axios";
import { ChevronLeft, Upload } from "lucide-react";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const CorporatePage = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: "",
    designationName: "",
    organizationName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    country: "India",
    message: "",
    goalInvolve: "",
  });
  const [pdfFile, setPdfFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [previewImage, setPreviewImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePdfChange = (e) => {
    setPdfFile(e.target.files[0]);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);

    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    } else {
      setPreviewImage(null);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      designationName: "",
      organizationName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pinCode: "",
      country: "India",
      message: "",
      goalInvolve: "",
    });
    setPdfFile(null);
    setImageFile(null);
    setPreviewImage(null);

    document.getElementById("corporate-file").value = "";
    document.getElementById("corporate-image").value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const data = new FormData();

    for (const key in formData) {
      data.append(key, formData[key]);
    }

    if (pdfFile) {
      data.append("pdfFile", pdfFile);
    }
    if (imageFile) {
      data.append("imageFile", imageFile);
    }

    try {
      const response = await axios.post(
        "http://localhost:8081/api/corporate/corporate",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setStatus("success");
      toast.success(response.data || "Request submitted successfully!");
      handleReset();
    } catch (error) {
      setStatus("error");
      toast.error("Submission failed. Please try again.");
      console.error("Error submitting form:", error);
    } finally {
      setTimeout(() => setStatus("idle"), 3000);
    }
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
              Corporate
            </h1>
            <p className="text-gray-600">CORPORATE OF NITYA FOUNDATION</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img
                  src="/src/assets/girl.jpg"
                  alt="Corporate Meeting"
                  className="w-full h-48 object-cover"
                />
                <div className="bg-blue-800 text-white p-4">
                  <h3 className="font-bold text-lg">Corporate :</h3>
                </div>
                <div className="p-4 text-sm text-gray-700 leading-relaxed">
                  <p className="mb-4">
                    Nitya Foundation is at best NGO in india that provides
                    support and assistance to individuals for various Corporate
                    Social Responsibility and FMCG Consumer campaigns can help
                    become a part of our passion. who offer Corporate Social
                    Responsibility Campaign which helps to ensure you take the
                    risk and challenges social challenges on the way and is
                    committed to you going and a work on our website or
                    contacting us directly, our corporate campaigns you have to
                    success.
                  </p>
                  <p className="mb-4">
                    Before joining any initiatives, corporate campaigns need to
                    consider asking enquiry "Any company provides Campaign for
                    these which corporate social responsibility campaign, and
                    Corporate campaigns should also be willing to contribute to
                    various aspects Community development organizations which
                    benefit."
                  </p>
                  <p className="mb-4">
                    Collaborating with us can help corporate campaigns fulfill
                    their CSR obligations by making the organization more
                    corporate social responsibility and marketing it for further
                    development, and understanding the organization."
                  </p>
                  <p>
                    All other various corporate partnership programs that assist
                    on the support social CSR projects for social impact with
                    company's brand communications to public initiatives, and
                    that campaigns, which can make change campaigns. Do further
                    and moreover company. Company campaigns services available
                    in diverse background in every corporate campaigns can
                    include a meaningful impact on every initiative benefiting
                    the business to expand more.
                  </p>
                </div>
              </div>

              <div className="bg-blue-800 text-white p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-4">Points to Ponder:</h3>
                <ul className="space-y-2 text-sm">
                  <li>• A corporate sector should be lighten.</li>
                  <li>
                    • A corporate sector should be aware of their sort of legal
                    work.
                  </li>
                  <li>
                    • A corporate sector that relates to the good of our
                    initiative needs to be working responsibilities in the
                    social work.
                  </li>
                  <li>
                    • Nitya Foundation has the right to approve or reject the
                    applications at any time.
                  </li>
                  <li>• The Rules of the Foundation cannot be questioned.</li>
                </ul>
              </div>

              <div className="bg-blue-800 text-white p-4 rounded-lg">
                <h3 className="font-bold text-lg mb-4">Note:</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    • All the Eligible Companies by TAN No that from should
                    Alliance are Eligible.
                  </li>
                  <li>
                    • All the Other Organization Companies should be Corporate
                    Company as per Company Act & Corporation.
                  </li>
                  <li>
                    • All the mandatory Fields are required to be Filled with
                    proper documentation.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Name *"
                    required
                    className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  />
                  <input
                    name="designationName"
                    value={formData.designationName}
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Designation Name *"
                    required
                    className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  />
                </div>

                <input
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Organization Name *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email"
                  placeholder="Email *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  type="tel"
                  placeholder="Phone *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Address *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="City *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />
                <input
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="State *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />
                <input
                  name="pinCode"
                  value={formData.pinCode}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Pin Code *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />

                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                >
                  <option>India</option>
                  <option>USA</option>
                  <option>UK</option>
                </select>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Message *"
                  required
                  rows="4"
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                ></textarea>
                <input
                  name="goalInvolve"
                  value={formData.goalInvolve}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Goal Involve *"
                  required
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload File (PDF)
                    </label>
                    <div className="border-2 border-dashed rounded-lg p-4 text-center">
                      <input
                        name="pdfFile" 
                        type="file"
                        onChange={handlePdfChange}
                        className="hidden"
                        id="corporate-file"
                        accept=".pdf"
                      />
                      <label
                        htmlFor="corporate-file"
                        className="cursor-pointer"
                      >
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        {pdfFile && (
                          <p className="text-sm text-green-600 mt-2">
                            Selected: {pdfFile.name}
                          </p>
                        )}
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Image
                    </label>
                    <div className="border-2 border-dashed rounded-lg p-4 text-center">
                      <input
                        type="file"
                        onChange={handleImageChange}
                        className="hidden"
                        id="corporate-image"
                        accept="image/*"
                      />
                      <label
                        htmlFor="corporate-image"
                        className="cursor-pointer"
                      >
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        {imageFile && (
                          <p className="text-sm text-green-600 mt-2">
                            Selected: {imageFile.name}
                          </p>
                        )}
                        {previewImage && (
                          <img
                            src={previewImage}
                            alt="Preview"
                            className="mt-4 w-32 h-32 object-cover rounded border"
                          />
                        )}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="bg-blue-800 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-bold transition-colors mr-4 disabled:bg-gray-400"
                  >
                    {status === "sending" ? "Submitting..." : "Submit"}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-bold transition-colors"
                  >
                    Reset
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

export default CorporatePage;
