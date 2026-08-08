import LiveHero from "../components/LiveHero";
import LiveStream from "../components/LiveStream";
import ServiceSchedule from "../components/ServiceSchedule";
import RecentLiveSermons from "./RecentLiveSermons";
import LiveSchedule from "../components/LiveSchedule.";
import PrayerCTA from "../components/PrayerCTA";
import PageTransition from "../components/PageTransition";

const Live = () => {
  return (
    <PageTransition>
      <LiveHero />
      <LiveStream />
      <ServiceSchedule />
      <LiveSchedule />
      <RecentLiveSermons />
      <PrayerCTA />
    </PageTransition>
  );
};

export default Live;
