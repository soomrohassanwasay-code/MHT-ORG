import React, { useEffect, Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Ribbon from './components/Ribbon';
import ScrollToTopButton from './components/ScrollToTopButton';
import Home from './pages/Home'; // Home is kept static for LCP optimization

// Lazy loaded components for code splitting
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Projects = lazy(() => import('./pages/Projects'));
const ImpactVideos = lazy(() => import('./pages/ImpactVideos'));
const Donation = lazy(() => import('./pages/Donation'));
const RamadanProjects = lazy(() => import('./pages/RamadanProjects'));
const QurbaniProjects = lazy(() => import('./pages/QurbaniProjects'));
const EmploymentSupport = lazy(() => import('./pages/EmploymentSupport'));
const MarriageSupport = lazy(() => import('./pages/MarriageSupport'));
const MasjidProjects = lazy(() => import('./pages/MasjidProjects'));
const CommunityService = lazy(() => import('./pages/CommunityService'));
const HealthcareSupport = lazy(() => import('./pages/HealthcareSupport'));
const WaterWells = lazy(() => import('./pages/WaterWells'));
const ROPlants = lazy(() => import('./pages/ROPlants'));
const SolarWaterWells = lazy(() => import('./pages/SolarWaterWells'));
const HandPumps = lazy(() => import('./pages/HandPumps'));
const WaterOverview = lazy(() => import('./pages/WaterOverview'));
const RamadanDonation = lazy(() => import('./pages/RamadanDonation'));
const QurbaniDonation = lazy(() => import('./pages/QurbaniDonation'));
const EmploymentDonation = lazy(() => import('./pages/EmploymentDonation'));
const MarriageDonation = lazy(() => import('./pages/MarriageDonation'));
const MasjidDonation = lazy(() => import('./pages/MasjidDonation'));
const CommunityDonation = lazy(() => import('./pages/CommunityDonation'));
const HealthcareDonation = lazy(() => import('./pages/HealthcareDonation'));
const WaterWellDonation = lazy(() => import('./pages/WaterWellDonation'));
const ROPlantDonation = lazy(() => import('./pages/ROPlantDonation'));
const SolarWaterDonation = lazy(() => import('./pages/SolarWaterDonation'));
const HandPumpDonation = lazy(() => import('./pages/HandPumpDonation'));
const RequestAssistance = lazy(() => import('./pages/RequestAssistance'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const HiddenAdminManager = lazy(() => import('./pages/HiddenAdminManager'));
const MotorcycleRestoration = lazy(() => import('./pages/MotorcycleRestoration'));
const MotorcycleDonation = lazy(() => import('./pages/MotorcycleDonation'));

const LoadingFallback = () => (
  <div className="w-full h-32 flex items-center justify-center">
    <div className="w-6 h-6 border-2 border-[#f16e22] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/admin/dashboard');
  const isHiddenAdmin = location.pathname === '/__admin_ids__';

  return (
    <div className="flex flex-col min-h-screen">
      {!isDashboard && !isHiddenAdmin && <Ribbon />}
      {!isDashboard && !isHiddenAdmin && <Header />}
      <main className="flex-grow">
        <Suspense fallback={<LoadingFallback />}>
          {children}
        </Suspense>
      </main>
      {!isDashboard && !isHiddenAdmin && <Footer />}
      {!isDashboard && !isHiddenAdmin && <ScrollToTopButton />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/ramadan" element={<RamadanProjects />} />
          <Route path="/projects/qurbani" element={<QurbaniProjects />} />
          <Route path="/projects/employment" element={<EmploymentSupport />} />
          <Route path="/projects/motorcycle" element={<MotorcycleRestoration />} />
          <Route path="/projects/marriage" element={<MarriageSupport />} />
          <Route path="/projects/masjid" element={<MasjidProjects />} />
          <Route path="/projects/community" element={<CommunityService />} />
          <Route path="/projects/healthcare" element={<HealthcareSupport />} />
          <Route path="/projects/water-overview" element={<WaterOverview />} />
          <Route path="/projects/water-wells" element={<WaterWells />} />
          <Route path="/projects/ro-plants" element={<ROPlants />} />
          <Route path="/projects/solar-wells" element={<SolarWaterWells />} />
          <Route path="/projects/hand-pumps" element={<HandPumps />} />
          <Route path="/impact-gallery" element={<ImpactVideos />} />
          <Route path="/donate" element={<Donation />} />
          <Route path="/donate/ramadan" element={<RamadanDonation />} />
          <Route path="/donate/qurbani" element={<QurbaniDonation />} />
          <Route path="/donate/employment" element={<EmploymentDonation />} />
          <Route path="/donate/motorcycle" element={<MotorcycleDonation />} />
          <Route path="/donate/marriage" element={<MarriageDonation />} />
          <Route path="/donate/masjid" element={<MasjidDonation />} />
          <Route path="/donate/community" element={<CommunityDonation />} />
          <Route path="/donate/healthcare" element={<HealthcareDonation />} />
          <Route path="/donate/water-wells" element={<WaterWellDonation />} />
          <Route path="/donate/ro-plants" element={<ROPlantDonation />} />
          <Route path="/donate/solar-wells" element={<SolarWaterDonation />} />
          <Route path="/donate/hand-pumps" element={<HandPumpDonation />} />
          <Route path="/request-assistance" element={<RequestAssistance />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/__admin_ids__" element={<HiddenAdminManager />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
};

export default App;