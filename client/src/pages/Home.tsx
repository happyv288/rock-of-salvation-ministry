import { useEffect, useState } from "react";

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

import PageTransition from "../components/PageTransition";
import FadeIn from "../components/FadeIn";
import ScaleIn from "../components/ScaleIn";
import SlideLeft from "../components/SlideLeft";
import SlideRight from "../components/SlideRight";
import StaggerContainer from "../components/StaggerContainer";
import { motion } from "framer-motion";

import { getPastor, type Pastor } from "../services/pastor.service";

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
    <PageTransition>
      {/* Hero */}
      <ScaleIn>
        <Hero />
      </ScaleIn>
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        {/* Next Service */}
        <FadeIn delay={0.1}>
          <NextService />
        </FadeIn>

        {/* Pastor Welcome */}
        <SlideRight>{pastor && <PastorWelcome pastor={pastor} />}</SlideRight>

        {/* Live Service */}
        <FadeIn delay={0.2}>
          <LiveService />
        </FadeIn>

        {/* About */}
        <SlideLeft>
          <AboutPreview />
        </SlideLeft>

        {/* Statistics */}
        <ScaleIn>
          <Statistics />
        </ScaleIn>

        {/* Programs */}
        <StaggerContainer>
          <Programs />
        </StaggerContainer>

        {/* Features */}
        <SlideLeft>
          <Features />
        </SlideLeft>

        {/* Ministries */}
        <SlideRight>
          <Ministries />
        </SlideRight>

        {/* Events */}
        <FadeIn delay={0.3}>
          <Events />
        </FadeIn>

        {/* Sermons */}
        <ScaleIn>
          <Sermons />
        </ScaleIn>
  <ScaleIn>
        <Testimonies />
         </ScaleIn>

        {/* Gallery */}
        <SlideLeft>
          <Gallery />
        </SlideLeft>
      </motion.div>
    </PageTransition>
  );
};

export default Home;
