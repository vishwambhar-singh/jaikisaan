import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { CityProvider } from './context/CityContext';
import ScrollToTop from './components/ScrollToTop';
import SeoMeta from './components/SeoMeta';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Solutions from './pages/Solutions';
import Projects from './pages/Projects';
import CaseStudy from './pages/CaseStudy';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Founder from './pages/Founder';
import Partners from './pages/Partners';
import Investors from './pages/Investors';
import Careers from './pages/Careers';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

const App: React.FC = () => {
  return (
    <CityProvider>
      <ScrollToTop />
      <SeoMeta />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/solar-subsidy/*" element={<Home />} />
          <Route path="/solar-calculator/*" element={<Home />} />
          <Route path="/calculator" element={<Home />} />
          <Route path="/feasibility" element={<Home />} />
          <Route path="/about/*" element={<About />} />
          <Route path="/solutions/*" element={<Solutions />} />
          <Route path="/services" element={<Solutions />} />
          <Route path="/services/residential-solar/*" element={<Solutions />} />
          <Route path="/services/commercial-industrial-solar/*" element={<Solutions />} />
          <Route path="/services/solar-water-pump/*" element={<Solutions />} />
          <Route path="/faq/*" element={<Solutions />} />
          <Route path="/faqs/*" element={<Solutions />} />
          <Route path="/projects/*" element={<Projects />} />
          <Route path="/locations" element={<Contact />} />
          <Route path="/locations/*" element={<Contact />} />
          <Route path="/contact/*" element={<Contact />} />
          <Route path="/blog/*" element={<Blog />} />
          <Route path="/founder/*" element={<Founder />} />
          <Route path="/partners/*" element={<Partners />} />
          <Route path="/investors/*" element={<Investors />} />
          <Route path="/careers/*" element={<Careers />} />
          <Route path="/privacy-policy/*" element={<Privacy />} />
          <Route path="/privacy/*" element={<Privacy />} />
          <Route path="/terms-and-conditions/*" element={<Terms />} />
          <Route path="/terms/*" element={<Terms />} />

          {/* Legacy & Alternative URL Aliases */}
          <Route path="/city-selector" element={<Navigate to="/careers" replace />} />
          <Route path="/city-architecture" element={<Navigate to="/careers" replace />} />
          <Route path="/city-spec" element={<Navigate to="/careers" replace />} />
          <Route path="/career" element={<Navigate to="/careers" replace />} />
          <Route path="/founders" element={<Navigate to="/founder" replace />} />
          <Route path="/founders-message" element={<Navigate to="/founder" replace />} />
          <Route path="/impact" element={<Navigate to="/projects" replace />} />
          <Route path="/rooftop" element={<Navigate to="/services/residential-solar" replace />} />
          <Route path="/utility" element={<Navigate to="/services/commercial-industrial-solar" replace />} />
          <Route path="/transmission" element={<Navigate to="/services" replace />} />
          <Route path="/ev-charging" element={<Navigate to="/services" replace />} />
          <Route path="/street-lights" element={<Navigate to="/services" replace />} />
          <Route path="/case-study" element={<Navigate to="/projects" replace />} />
          <Route path="/portfolio" element={<Navigate to="/projects" replace />} />

          {/* Catch-all: gracefully redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </CityProvider>
  );
};

export default App;
