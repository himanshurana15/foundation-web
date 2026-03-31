import React, { useState } from "react";
import { ToastContainer , toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Calendar,
  Users,
  FileText,
  Menu,
  X,
  LogOut,       
  ExternalLink,
} from "lucide-react";
import EventPage from "../Admin/Events/EventPage";
import { useNavigate } from "react-router-dom";
import TeamsPage from "../Admin/TeamManagement/TeamManagement";



const BlogsPage = () => (
  <div className="text-center p-10 bg-white rounded-lg shadow-md">
    <h2 className="text-2xl font-bold">Blogs Management</h2>
    <p className="mt-4 text-gray-600">
      Yahan par aap blogs ko add, edit, aur delete karne ka UI banayenge.
    </p>
  </div>
);

function AdminDashboard() {
  const [activePage, setActivePage] = useState("events");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const renderContent = () => {
    switch (activePage) {
      case "events":
        return <EventPage />;
      case "teams":
        return <TeamsPage />;
      case "blogs":
        return <BlogsPage />;
      default:
        return <EventPage />;
    }
  };

  const handleNavClick = (page) => {
    setActivePage(page);
    if (isSidebarOpen) {
      setIsSidebarOpen(false);
    }
  };

  const handleLogout = () => {
    console.log("Performing logout...");
        localStorage.removeItem("userId");
        alert("Logged out successfully!");
        navigate("/login");
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
      />
      <div className="relative min-h-screen md:flex">

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-30 w-64 bg-gray-800 text-white flex flex-col transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out`}
        >
          <div className="p-4 text-2xl font-bold border-b border-gray-700 flex justify-between items-center">
            <span>Foundation Admin</span>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <button
              onClick={() => handleNavClick("events")}
              className={`w-full flex items-center px-4 py-2 rounded-md transition-colors text-left ${activePage === "events"
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
            >
              <Calendar className="w-5 h-5 mr-3" /> Events
            </button>
            <button
              onClick={() => handleNavClick("teams")}
              className={`w-full flex items-center px-4 py-2 rounded-md transition-colors text-left ${activePage === "teams"
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
            >
              <Users className="w-5 h-5 mr-3" /> Teams
            </button>
            <button
              onClick={() => handleNavClick("blogs")}
              className={`w-full flex items-center px-4 py-2 rounded-md transition-colors text-left ${activePage === "blogs"
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
            >
              <FileText className="w-5 h-5 mr-3" /> Blogs
            </button>
          </nav>
          <div className="p-4 border-t border-gray-700 space-y-2">
            <span
              onClick={() => navigate("/")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center px-4 py-2 rounded-md text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
            >
              <ExternalLink className="w-5 h-5 mr-3" /> Go to Website
            </span>
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-2 rounded-md text-gray-300 hover:bg-gray-700 hover:text-white transition-colors text-left"
            >
              <LogOut className="w-5 h-5 mr-3" /> Logout
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col">
          <header className="md:hidden bg-white shadow-md p-4 flex justify-between items-center">
            <button onClick={() => setIsSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-blue-900">Admin Panel</h1>
          </header>
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;

