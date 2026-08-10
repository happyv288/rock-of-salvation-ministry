import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Hero from "../components/Hero";
import NextService from "../components/NextService";
import PastorWelcome from "../components/PastorWelcome";
import LiveService from "../components/LiveService";
import AboutPreview from "../components/AboutPreview";
import Statistics from "../components/Statistics";
import Programs from "./Programs";
import Features from "../components/Features";
import Ministries from "./Minitries";
import Events from "../components/Events";
import Sermons from "../components/Sermons";
import Testimonies from "./Testimonies";
import Gallery from "./Gallery";
import BranchesPreview from "../components/BranchesPreview";

import PageTransition from "../components/PageTransition";
import FadeIn from "../components/FadeIn";
import ScaleIn from "../components/ScaleIn";
import SlideLeft from "../components/SlideLeft";
import SlideRight from "../components/SlideRight";
import StaggerContainer from "../components/StaggerContainer";

import { getPastor, type Pastor } from "../services/pastor.service";
import SEO from "../components/SEO";

const Home = () => {
  const [pastor, setPastor] = useState<Pastor | null>(null);

  useEffect(() => {
    const fetchPastor = async () => {
      try {
        const data = await getPastor();
        setPastor(data);
      } catch (error) {
        console.error("Failed to load pastor:", error);
      }
    };

    fetchPastor();
  }, []);

  return (
    <>
      {/* ================================
          HOME PAGE SEO
      ================================= */}

      <SEO
        title="Home"
        description="Welcome to Rock of Salvation Worldwide Ministry. Join us for worship, prayer, fellowship, and spiritual growth as we spread the Gospel and build lives."
        url="/"
      />

      <PageTransition>
        {/* ================================
            HERO
        ================================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
        >
          <Hero />
        </motion.div>

        {/* ================================
            NEXT SERVICE
        ================================= */}

        <FadeIn>
          <NextService />
        </FadeIn>

        {/* ================================
            PASTOR WELCOME
        ================================= */}

        <SlideRight>{pastor && <PastorWelcome pastor={pastor} />}</SlideRight>

        {/* ================================
            LIVE SERVICE
        ================================= */}

        <FadeIn delay={0.2}>
          <LiveService />
        </FadeIn>

        {/* ================================
            ABOUT
        ================================= */}

        <SlideLeft>
          <AboutPreview />
        </SlideLeft>

        {/* ================================
            STATISTICS
        ================================= */}

        <ScaleIn>
          <Statistics />
        </ScaleIn>

        {/* ================================
            PROGRAMS
        ================================= */}

        <StaggerContainer>
          <Programs />
        </StaggerContainer>

        {/* ================================
            FEATURES
        ================================= */}

        <SlideLeft>
          <Features />
        </SlideLeft>

        {/* ================================
            MINISTRIES
        ================================= */}

        <SlideRight>
          <Ministries />
        </SlideRight>

        {/* ================================
            BRANCHES
        ================================= */}

        <SlideRight>
          <BranchesPreview />
        </SlideRight>

        {/* ================================
            EVENTS
        ================================= */}

        <FadeIn delay={0.3}>
          <Events />
        </FadeIn>

        {/* ================================
            SERMONS
        ================================= */}

        <ScaleIn>
          <Sermons />
        </ScaleIn>

        {/* ================================
            TESTIMONIES
        ================================= */}

        <ScaleIn>
          <Testimonies />
        </ScaleIn>

        {/* ================================
            GALLERY
        ================================= */}

        <SlideLeft>
          <Gallery />
        </SlideLeft>
      </PageTransition>
    </>
  );
};

export default Home;
