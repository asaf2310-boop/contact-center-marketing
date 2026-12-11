import React, { useEffect, useRef } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import MarketingHome from "@/pages/MarketingHome";
import LandingLeads from "@/pages/LandingLeads";
import MyCountLanding from "@/pages/MyCountLanding";
import PcLinkLanding from "@/pages/PcLinkLanding";
import InfinesLanding from "@/pages/InfinesLanding";
import IcsLanding from "@/pages/IcsLanding";
import TzcompLanding from "@/pages/TzcompLanding";
import Pricing from "@/pages/Pricing";
import AiConsulting from "@/pages/AiConsulting";
import About from "@/pages/About";
import AppointmentManagement from "@/pages/AppointmentManagement";
import TherapistClinicAppointments from "@/pages/TherapistClinicAppointments";
import SalonAppointments from "@/pages/SalonAppointments";
import AppointmentComparison from "@/pages/AppointmentComparison";
import AppointmentCostCalculator from "@/pages/AppointmentCostCalculator";
import RestaurantReservations from "@/pages/RestaurantReservations";
import InventoryManagement from "@/pages/InventoryManagement";
import OptiStock from "@/pages/OptiStock";
import Guides from "@/pages/Guides";
import GuideArticle from "@/pages/GuideArticle";
import GoogleAiVisibility from "@/pages/GoogleAiVisibility";
import SystemsHub from "@/pages/SystemsHub";
import ServicesHub from "@/pages/ServicesHub";
import CaseStudies from "@/pages/CaseStudies";
import CaseStudy from "@/pages/CaseStudy";
import SmCompPartner from "@/pages/SmCompPartner";
import NotFoundPage from "@/pages/NotFound";
import AppointmentBookingDemo from "@/pages/demo/AppointmentBookingDemo";
import AppointmentAdminDemo from "@/pages/demo/AppointmentAdminDemo";
import Seo from "@/components/Seo";
import { trackPageView } from "@/lib/fbpixel";
import { initAnalytics, installLeadLinkTracking, trackAnalyticsPageView } from "@/lib/analytics";

function RouteChangeTracker() {
  const location = useLocation();
  const isInitialLoad = useRef(true);

  useEffect(() => {
    initAnalytics();
    trackAnalyticsPageView();

    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    trackPageView();
  }, [location.pathname, location.search]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <Seo />
      <RouteChangeTracker />
      <Routes>
        <Route path="/" element={<MarketingHome />} />
        <Route path="/lp" element={<LandingLeads />} />
        <Route path="/mycount" element={<MyCountLanding />} />
        <Route path="/pclink" element={<PcLinkLanding />} />
        <Route path="/infines" element={<InfinesLanding />} />
        <Route path="/ics" element={<IcsLanding />} />
        <Route path="/tzcomp" element={<TzcompLanding />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/allincenter-pelecard" element={<Navigate to="/pricing" replace />} />
        <Route path="/pelecard" element={<Navigate to="/pricing" replace />} />
        <Route path="/ai" element={<AiConsulting />} />
        <Route path="/about" element={<About />} />
        <Route path="/appointment-management" element={<AppointmentManagement />} />
        <Route path="/appointment-system-therapists-clinics" element={<TherapistClinicAppointments />} />
        <Route path="/appointment-system-hair-beauty-salons" element={<SalonAppointments />} />
        <Route path="/independent-appointment-system-vs-platform" element={<AppointmentComparison />} />
        <Route path="/tools/appointment-cost-calculator" element={<AppointmentCostCalculator />} />
        <Route path="/demo/appointments/booking" element={<AppointmentBookingDemo />} />
        <Route path="/demo/appointments/admin" element={<AppointmentAdminDemo />} />
        <Route path="/restaurant-reservations" element={<RestaurantReservations />} />
        <Route path="/inventory-management" element={<InventoryManagement />} />
        <Route path="/optistock" element={<OptiStock />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<GuideArticle />} />
        <Route path="/google-ai-visibility" element={<GoogleAiVisibility />} />
        <Route path="/systems" element={<SystemsHub />} />
        <Route path="/services" element={<ServicesHub />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/:slug" element={<CaseStudy />} />
        <Route path="/partners/sm-comp" element={<SmCompPartner />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  useEffect(() => installLeadLinkTracking(), []);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
