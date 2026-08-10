import LiveHero from "../components/LiveHero";
import LiveStream from "../components/LiveStream";
import ServiceSchedule from "../components/ServiceSchedule";
import RecentLiveSermons from "./RecentLiveSermons";
import LiveSchedule from "../components/LiveSchedule.";
import PrayerCTA from "../components/PrayerCTA";
import PageTransition from "../components/PageTransition";
import SEO from "../components/SEO";

const Live = () => {
  return (
    <>
      <SEO
        title="Live Services"
        description="Watch our live services and stay connected with the community at Rock of Salvation Worldwide Ministry."
        url="/live"
      />
      <PageTransition>
        <LiveHero />
        <LiveStream />
        <ServiceSchedule />
        <LiveSchedule />
        <RecentLiveSermons />
        <PrayerCTA />
      </PageTransition>
    </>
  );
};

export default Live;
