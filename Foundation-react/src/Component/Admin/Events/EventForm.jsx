import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const EventForm = ({ event, onClose, fetchEvents }) => {
  const [formData, setFormData] = useState({
    eventTitle: event?.eventTitle || "",
    eventMessage: event?.eventMessage || "",
    eventDate: event?.eventDate || "",
    eventLocation: event?.eventLocation || "",
    imageFile: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "imageFile") {
      setFormData({ ...formData, imageFile: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("eventTitle", formData.eventTitle);
      data.append("eventMessage", formData.eventMessage);
      data.append("eventDate", formData.eventDate);
      data.append("eventLocation", formData.eventLocation);
      if (formData.imageFile) {
        data.append("imageFile", formData.imageFile);
      }

      if (event) {
        await axios.put(
          `http://localhost:8081/api/events/events/update/${event.eventId}`,
          data,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        toast("Event updated successfully!");

      } else {
        await axios.post("http://localhost:8081/api/events/create", data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        toast("Event created successfully!");
      }

      onClose();
      fetchEvents(); 
    } catch (error) {
      console.error("Error submitting event:", error);
      toast("Failed to save event.");
    }
  };


  return (
    <>
      <div className="fixed inset-0 bg-cyan-900/20 backdrop-blur-md flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-3">
          <form onSubmit={handleSubmit}>
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">
                {event ? "Edit Event" : "Add New Event"}
              </h2>
              <div className="space-y-4">
                <input
                  name="eventTitle"
                  value={formData.eventTitle}
                  onChange={handleChange}
                  placeholder="Event Title"
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  required
                />
                <textarea
                  name="eventMessage"
                  value={formData.eventMessage}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  required
                />
                <input
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  type="date"
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  required
                />
                <input
                  name="eventLocation"
                  value={formData.eventLocation}
                  onChange={handleChange}
                  placeholder="Location"
                  className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                  required
                />
                <div className="border-2 border-dashed border-gray-300 rounded p-4 text-center">
                  <p className="text-gray-500 mb-2">Upload Your Image</p>
                  <input
                    type="file"
                    name="imageFile"
                    onChange={handleChange}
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
              </div>
            </div>
            <div className="flex justify-end space-x-3 p-4 bg-gray-50 rounded-b-2xl">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-full hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EventForm;