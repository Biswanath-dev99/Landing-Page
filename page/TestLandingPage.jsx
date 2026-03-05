import React from "react";
import HeroSection from "../components/LandingPageHeroSection.jsx";
import StatsSection from "../components/StatsSection.jsx";
import BootcampsSection from "../components/BootcampsSection.jsx";
import ProfessionalCourses from "../components/ProfessionalCourses.jsx";
import ValuePropsSection from "../components/ValuePropsSection.jsx";
import SkillAssessmentBanner from "../components/Skillassessmentbanner.jsx";
import FreeCourses from "../components/Freecourses.jsx";
import MeetInstructors from "../components/Meetinstructors.jsx";
import ComparisonTable from "../components/Comparisontable.jsx";
import FAQ from "../components/Faq.jsx";
import JoinCommunity from "../components/Joincommunity.jsx";
import FooterMain from "../components/FooterMain.jsx";

const TestLandingPage = () => {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <BootcampsSection />
      <ProfessionalCourses />
      <ValuePropsSection />
      <SkillAssessmentBanner />
      <FreeCourses />
      <MeetInstructors />
      <ComparisonTable />
      <FAQ />
      <JoinCommunity />
      <FooterMain />
    </>
  );
};

export default TestLandingPage;
