"use client";

import NavbarPage from "@Pages/Navbar";
import Navbar from "@Layout/Navbar";
import RecruiterFit from "@Components/RecruiterFit";
import About from "./About";
import Skills from "./Skills";
import ServicesPage from "./Services";
import Portfolio from "./Portfoilo";
import ContactUs from "./Contact";
import Footer from "@Layout/Footer";
import EducationSection from "./Education";
import Experience from "./Experience";
import BannerPage from "./Banner";

const MainPage = () => {
  return (
    <>
      <NavbarPage />
      <BannerPage />
      <Navbar />
      <About />
      <EducationSection />
      <Experience />
      <Skills />
      <ServicesPage />
      <Portfolio />
      <ContactUs />
      <Footer />
      <RecruiterFit />
    </>
  );
};

export default MainPage;
