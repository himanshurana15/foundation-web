import React, { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M4 6h16M4 12h16m-7 6h7"
    />
  </svg>
);

const ArrowUpIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 15l7-7 7 7"
    />
  </svg>
);

const Layout = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { href: "/about", title: "About Us" },
    { href: "/work", title: "Our work" },
    { href: "/team", title: "Team" },
    { href: "/ar-vr", title: "AR/VR Experiences" },
    // { href: "/gallery", title: "Gallery" },
    { href: "/events", title: "Events" },
    { href: "/involved", title: "Get Involved" },
    { href: "/contact", title: "Contact" },
  ];

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div
      className="bg-gray-50 text-gray-800"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="  mx-auto px-6 py-4 flex justify-between items-center">
          <span
            onClick={() => navigate("/")}
            className="text-2xl  font-bold text-blue-900"
          >
            Dr. RBT Foundation
          </span>
          <button
            onClick={toggleMobileMenu}
            className="md:hidden text-blue-900 focus:outline-none"
          >
            <MenuIcon />
          </button>
          <div className="hidden md:flex items-center space-x-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-gray-600 hover:text-blue-600 transition duration-300"
              >
                {link.title}
              </Link>
            ))}
            <span
              onClick={() => navigate("/donate")}
              className="btn-gradient text-blue-500 font-semibold px-5 py-2 rounded-full shadow-lg transform hover:scale-105 transition duration-300"
            >
              Donate Now
            </span>
          </div>
        </nav>
        {isMobileMenuOpen && (
          <div className="md:hidden px-6 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={handleMobileLinkClick}
                className="block py-2 text-gray-600 hover:text-blue-600"
              >
                {link.title}
              </Link>
            ))}
            <span
              onClick={() => navigate("/donate")}
              className="btn-gradient text-blue-500 font-semibold px-5 py-2 rounded-full shadow-lg transform hover:scale-105 transition duration-300"
            >
              Donate Now
            </span>
          </div>
        )}
      </header>{" "}
      <main>
        <Outlet /> 
      </main>
      <footer className="bg-blue-900 text-white py-10">
        <div className="container mx-auto px-6 text-center">
          <p>
            &copy; 2025 Dr. Rajeshwari Bala Tyagi Foundation. All Rights
            Reserved.
          </p>
          <p>A 171 Defence Enclave, Kankarkhera, Meerut Cant, India - 250001</p>
          <p className="text-blue-300 text-sm mt-2">
            Email: info@drb-foundation.org | Contact: + 91-7300942165
          </p>
          <div className="mt-6 border-t border-blue-800 pt-4">
            <Link
              to="/login"
              className="text-sm text-blue-300 hover:text-white hover:underline transition-colors duration-300"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </footer>
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 z-50 ${isVisible ? "opacity-100" : "opacity-0"
          }`}
      >
        <ArrowUpIcon />
      </button>
    </div>
  );
};

export default Layout;
