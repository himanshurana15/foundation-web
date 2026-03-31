import React from "react";
import ArVrSection from "../ArVrSection";
import DonateSection from "../Donate_Section/DonateSection";
import ContactSection from "../Contact_Section/ContactSection";
// import GetInvolvedSection from "../GetInvolved_Section/GetInvolvedSection";
import TestimonialsSection from "../Testimonials_Section/TestimonialsSection";
import EventsSection from "../Events_Section/EventsSection";
// import GallerySection from "../Gallery_Section/GallerySection";
import MissionSection from "../Mission_Section/MissionSection";
import AboutSection from "../About_Section/AboutSection";
import TeamSection from "../Team_Section/MemberSection";
import ImpactSection from "../Impact_Section/ImpactSection";
import HeroSection from "../Hero_Section/HeroSection";


const Dashboard = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <ImpactSection />
      <TeamSection />
      {/* <GallerySection /> */}
      <EventsSection />
      <TestimonialsSection />
      {/* <GetInvolvedSection /> */}
    </>
  );
};

export default Dashboard;
