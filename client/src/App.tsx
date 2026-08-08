import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import SmoothScroll from "./components/SmoothScroll";

import AppRoutes from "./admin/AppRoutes";
import AdminRoutes from "./admin/pages/AdminRoutes";


function App() {
  return (
    <>
      <SmoothScroll />

      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "12px",
            background: "#ffffff",
            color: "#0f172a",
          },
          success: {
            iconTheme: {
              primary: "#16a34a",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "#dc2626",
              secondary: "#ffffff",
            },
          },
        }}
      />

      <Routes>
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/*" element={<AppRoutes />} />
      </Routes>
    </>
  );
}

export default App;