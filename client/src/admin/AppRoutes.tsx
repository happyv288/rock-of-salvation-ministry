import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

// Public pages
import Home from "../pages/Home";
import About from "../pages/About";
import Ministries from "../pages/Minitries";
import Programs from "../pages/Programs";
import Sermons from "../components/Sermons";
import SermonDetails from "../pages/SermonDetail";
import Events from "../components/Events";
import EventDetails from "../pages/EventDetails";
import Live from "../pages/Live";
import Give from "../pages/Give";
import Gallery from "../pages/Gallery";
import Prayer from "../pages/Prayer";
import Contact from "../pages/Contact";
import OurPastor from "../pages/OurPastor";
import NotFound from "../pages/NotFound";
import MinistryDetails from "../pages/MinistryDetails";
import Testimonies from "../pages/Testimonies";
import ShareTestimony from "../pages/ShareTestimony";
import Branches from "../pages/Branches";

// Giving pages
import PaystackPage from "../components/PaystackPage";
import FlutterwavePage from "../components/FlutterwavePage";
import BankTransferPage from "../components/BankTransferPage";
import UssdPage from "../components/UssdPage";
import GiveCategory from "../pages/GiveCategory";
import GivingSuccess from "../pages/GivngSuccess";

// Admin
import AdminRoutes from "../admin/pages/AdminRoutes";

// Utilities
import ScrollToTop from "../components/ScrollToTop";

const AppRoutes = () => {
  return (
    <>
      {/* Automatically scroll to the top whenever the route changes */}
      <ScrollToTop />

      <Routes>
        {/* =========================
            PUBLIC WEBSITE
        ========================== */}
        <Route element={<MainLayout />}>
          {/* Home */}
          <Route index element={<Home />} />

          {/* About */}
          <Route path="about" element={<About />} />
          <Route path="pastor" element={<OurPastor />} />

          {/* Ministries */}
          <Route path="ministries" element={<Ministries />} />
          <Route path="ministries/:slug" element={<MinistryDetails />} />

          {/* Programs */}
          <Route path="programs" element={<Programs />} />

          {/* Branches */}
          <Route path="branches" element={<Branches />} />

          {/* Live */}
          <Route path="live" element={<Live />} />

          {/* Sermons */}
          <Route path="sermons" element={<Sermons />} />
          <Route path="sermons/:id" element={<SermonDetails />} />

          {/* Events */}
          <Route path="events" element={<Events />} />
          <Route path="events/:id" element={<EventDetails />} />

          {/* Gallery */}
          <Route path="gallery" element={<Gallery />} />

          {/* Prayer */}
          <Route path="prayer" element={<Prayer />} />

          {/* Contact */}
          <Route path="contact" element={<Contact />} />

          {/* Testimonies */}
          <Route path="testimonies" element={<Testimonies />} />
          <Route path="share-testimony" element={<ShareTestimony />} />

          {/* =========================
              GIVING
          ========================== */}

          <Route path="give" element={<Give />} />

          <Route path="give/paystack" element={<PaystackPage />} />

          <Route path="give/flutterwave" element={<FlutterwavePage />} />

          <Route path="give/bank-transfer" element={<BankTransferPage />} />

          <Route path="give/ussd" element={<UssdPage />} />

          <Route path="give/:category" element={<GiveCategory />} />

          <Route path="giving-success" element={<GivingSuccess />} />
        </Route>

        {/* =========================
            ADMIN
        ========================== */}
        <Route path="/admin/*" element={<AdminRoutes />} />

        {/* =========================
            404
        ========================== */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
