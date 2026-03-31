import React, { useState, useEffect } from "react";
import axios from "axios";
import { PlusCircle, Edit, Trash2, Search } from "lucide-react";
import EventForm from "./EventForm";
import { toast, ToastContainer } from "react-toastify";

const EventPage = () => {
  const [events, setEvents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const API_URL = "http://localhost:8081/api/events/all";

  const fetchEvents = async () => {
    try {
      const res = await axios.get(API_URL);
      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const openModal = (event = null) => {
    setCurrentEvent(event);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentEvent(null);
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.eventTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || event.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // const handleStatusToggle = async (member) => {
  //   const confirmationMessage = member.status === 'Active'
  //     ? 'Are you sure you want to inactivate this member?'
  //     : 'Are you sure you want to activate this member?';
  //   if (window.confirm(confirmationMessage)) {
  //     try {
  //       await axios.post(`${API_URL}/${member.memberId}/toggle-status`);
  //       toast.success("Member status updated successfully!");
  //       fetchEvents();
  //     } catch (error) {
  //       toast.error("Failed to update status.");
  //     }
  //   }
  // };

  return (
    <>
      <ToastContainer />
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h2 className="text-2xl font-bold">Events Management</h2>
          <button
            onClick={() => openModal()}
            className="flex items-center w-full sm:w-auto justify-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <PlusCircle className="w-5 h-5 mr-2" /> Add Event
          </button>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none "
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="p-4">Title</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Image</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.length > 0 ? (
                  filteredEvents.map((event) => (
                    <tr key={event.eventId} className="border-b">
                      <td className="p-4 align-top">{event.eventTitle}</td>
                      <td className="p-4 align-top max-w-xs truncate">
                        <span
                          className="cursor-pointer text-blue-600 hover:underline"
                          onClick={() => setSelectedEvent(event)}
                        >
                          {event.eventMessage}
                        </span>
                      </td>
                      <td className="p-4 align-top">{new Date(event.eventDate).toLocaleDateString()}</td>
                      <td className="p-4 align-top">{event.eventLocation}</td>
                      <td className="p-4 align-top">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${event.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {event.status}
                        </span>
                      </td>
                      <td className="p-4 align-top">
                        {event.image ? (
                          <img
                            src={`http://localhost:8081/api/events/image/${event.image}`}
                            alt={event.eventTitle}
                            className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded"
                          />
                        ) : (
                          <span className="text-gray-400 text-xs sm:text-sm">
                            No Image
                          </span>
                        )}
                      </td>
                      <td className="p-4 align-top">
                        <div className="flex space-x-2">
                          <button onClick={() => openModal(event)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"><Edit className="w-5 h-5" /></button>
                          <button className="p-2 text-red-600 hover:bg-red-100 rounded-full"><Trash2 className="w-5 h-5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-gray-500">
                      No events found. Please add a new event.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="md:hidden">
            {events.map(event => (
              <div key={event.eventId} className="border-b p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{event.eventTitle}</h3>
                    <p className="text-sm text-gray-500">{event.eventLocation}</p>
                  </div>
                  <div className="flex space-x-2 flex-shrink-0 ml-4">
                    <button onClick={() => openModal(event)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"><Edit className="w-5 h-5" /></button>
                    <button className="p-2 text-red-600 hover:bg-red-100 rounded-full"><Trash2 className="w-5 h-5" /></button>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mt-2">{event.eventMessage}</p>
                <div className="flex items-center justify-between mt-4">
                  <div>
                    {event.image ? (
                      <img
                        src={`http://localhost:8081/api/events/image/${event.image}`}
                        alt={event.eventTitle}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded"
                      />
                    ) : (
                      <span className="text-gray-400 text-xs sm:text-sm">
                        No Image
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{new Date(event.eventDate).toLocaleDateString()}</p>
                    <span className={`mt-1 inline-block px-2 py-1 text-xs font-semibold rounded-full ${event.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {event.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {selectedEvent && (
          <div className="fixed inset-0 bg-cyan-900/20 backdrop-blur-md flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl p-6 relative flex gap-6">

              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
              >
                &times;
              </button>

              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3 text-gray-800">{selectedEvent.eventTitle}</h2>
                <p className="text-gray-700 whitespace-pre-wrap border p-4 leading-relaxed max-h-64 overflow-y-auto pr-2">
                  {selectedEvent.eventMessage}
                </p>
                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <p><span className="font-semibold">📍 Location:</span> {selectedEvent.eventLocation}</p>
                  <p><span className="font-semibold">📅 Date:</span> {new Date(selectedEvent.eventDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="w-1/3 p-5 flex flex-col items-center">
                {selectedEvent.image ? (
                  <img
                    src={`http://localhost:8081/api/events/image/${selectedEvent.image}`}
                    alt="Event"
                    className="rounded-xl shadow-md w-full object-cover max-h-72"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">No Image</span>
                )}
              </div>
            </div>
          </div>
        )}
        {isModalOpen && (
          <EventForm
            ToastContainer={ToastContainer}
            fetchEvents={fetchEvents}
            event={currentEvent}
            onClose={closeModal}
          />
        )}
      </div>
    </>
  );
};

export default EventPage;
