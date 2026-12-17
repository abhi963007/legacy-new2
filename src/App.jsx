import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavTone } from "./hooks/useNavTone";
import HomePage from "./pages/HomePage";
import ResidencesPage from "./pages/ResidencesPage";
import ResidenceDetailPage from "./pages/ResidenceDetailPage";
import ContactPage from "./pages/ContactPage";

/** Scrolls to the top on page changes and to #anchor targets (e.g. /#amenities) on the home page. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const go = () => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      const t = setTimeout(go, 400);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useNavTone();
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/residences" element={<ResidencesPage />} />
        <Route path="/residences/:id" element={<ResidenceDetailPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
        <Route path="/apartments" element={<Navigate to="/residences" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
