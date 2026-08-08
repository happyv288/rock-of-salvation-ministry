import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Ministries from "../pages/Minitries";
import Programs from "../pages/Programs";

// Pages
import Sermons from "../components/Sermons";
import SermonDetails from "../pages/SermonDetail";
import Events from "../components/Events";
import EventDetails from "../pages/EventDetails";
import Live from "../pages/Live";
import Give from "../pages/Give";

import Gallery from "../pages/Gallery";
import Prayer from "../pages/Prayer";
import Contact from "../pages/Contact";
import AdminRoutes from "../admin/pages/AdminRoutes";
import OurPastor from "../pages/OurPastor";
import NotFound from "../pages/NotFound";
import PaystackPage from "../components/PaystackPage";
import FlutterwavePage from "../components/FlutterwavePage";
import BankTransferPage from "../components/BankTransferPage";
import UssdPage from "../components/UssdPage";
import MinistryDetails from "../pages/MinistryDetails";
import GiveCategory from "../pages/GiveCategory";
import GivingSuccess from "../pages/GivngSuccess";
import Testimonies from "../pages/Testimonies";
import ShareTestimony from "../pages/ShareTestimony";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/live" element={<Live />} />

        <Route path="about" element={<About />} />
        <Route path="ministries" element={<Ministries />} />

        <Route path="ministries/:slug" element={<MinistryDetails />} />
        <Route path="/give" element={<Give />} />

        <Route path="/give/paystack" element={<PaystackPage />} />

        <Route path="/give/flutterwave" element={<FlutterwavePage />} />

        <Route path="/give/bank-transfer" element={<BankTransferPage />} />
        <Route path="/give/:category" element={<GiveCategory />} />
        <Route path="/giving-success" element={<GivingSuccess />} />

        <Route path="/give/ussd" element={<UssdPage />} />
        <Route path="programs" element={<Programs />} />

        <Route path="sermons" element={<Sermons />} />
        <Route path="/sermons/:id" element={<SermonDetails />} />

        <Route path="/testimonies" element={<Testimonies />} />

        <Route path="/share-testimony" element={<ShareTestimony />} />

        <Route path="events" element={<Events />} />
        <Route path="events/:id" element={<EventDetails />} />

        <Route path="gallery" element={<Gallery />} />
        <Route path="prayer" element={<Prayer />} />
        <Route path="contact" element={<Contact />} />
        <Route path="/pastor" element={<OurPastor />} />
      </Route>

      <Route path="/admin/*" element={<AdminRoutes />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
