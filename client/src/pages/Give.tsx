import PageTransition from "../components/PageTransition";
import GiveHero from "../components/GiveHero";
import GivingOptions from "../components/GivingOptions";
import BankDetails from "../components/BankDetails";
import OfferingCategories from "../components/OfferingCategories";
import GivingScripture from "../components/GivingScripture";
import SecureGiving from "../components/SecureGiving";
import GiveFAQ from "../components/GiveFAQ";
import ThankYouCTA from "../components/ThankYouCTA";
import { motion } from "framer-motion";
import SEO from "../components/SEO";

const Give = () => {
  return (
    <>
      <SEO
        title="Give"
        description="Support our ministry through giving. Your contribution helps us spread the Gospel and serve our community."
        url="/give"
      />
      <motion.div
        initial={{ opacity: 0, y: 45 }}
        animate={{ opacity: 1, y: 2 }}
        transition={{ duration: 0.5 }}
      >
        <PageTransition>
          <GiveHero />
          <GivingOptions />
          <BankDetails />
          <OfferingCategories />
          <GivingScripture />
          <SecureGiving />
          <GiveFAQ />
          <ThankYouCTA />
        </PageTransition>
      </motion.div>
    </>
  );
};

export default Give;
