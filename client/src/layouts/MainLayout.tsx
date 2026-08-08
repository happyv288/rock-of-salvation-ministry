import { Outlet } from "react-router-dom";
import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import ScrollProgress from "../components/ScrollProgress";
import BackToTop from "../components/BackToTop";
import FloatingPrayerButton from "../admin/components/FloatingPrayerButton";

const MainLayout = () => {
  return (
    <>
      <>
        <div className="overflow-x-hidden">
          <ScrollProgress />
          <Navbar />

          <main>
            <Outlet />
          </main>

          <Footer />
          <BackToTop />
          <FloatingPrayerButton />
        </div>
      </>
    </>
  );
};

export default MainLayout;
