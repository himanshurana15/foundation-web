import React from "react";
import Dashboard from "./Component/Desktop/Dashboard";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ContactSection from "./Component/Contact_Section/ContactSection";
import DonateSection from "./Component/Donate_Section/DonateSection";
import Layout from "./Component/Desktop/Layout";
import AboutSection from "./Component/About_Section/AboutSection";
import GetInvolvedSection from "./Component/GetInvolved_Section/GetInvolvedSection";
import MissionSection from "./Component/Mission_Section/MissionSection";
import TeamSection from "./Component/Team_Section/MemberSection";
import ArVrSection from "./Component/ArVrSection";
// import GallerySection from "./Component/Gallery_Section/GallerySection";
import EventsSection from "./Component/Events_Section/EventsSection";
import ScrollToTop from "./ScrollToTop";
import LoginPage from "./Component/Auth/Login";
import AdminDashboard from "./Component/Desktop/AdminDashboard";
import ProtectedRoute from "./ProtectedRoute";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Layout keeps Header + Footer always */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/work" element={<MissionSection />} />
          <Route path="/team" element={<TeamSection />} />
          <Route path="/ar-vr" element={<ArVrSection />} />
          {/* <Route path="/gallery" element={<GallerySection />} /> */}
          <Route path="/events" element={<EventsSection />} />
          <Route path="/involved" element={<GetInvolvedSection />} />
          <Route path="/contact" element={<ContactSection />} />
          <Route path="/donate" element={<DonateSection />} />
        </Route>
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        {/* Donate is outside layout → no header/footer */}
      </Routes>
    </Router>
  );
};

export default App;
