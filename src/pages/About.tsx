import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../lib/assets';
import {
  ArrowRight, Award, Shield, TrendingUp, Users, Sun, CheckCircle, Zap, Leaf,
  Atom, Gauge, Wrench, Factory, Cpu, Phone, Mail, MapPin, MessageCircle, Star,
  ChevronLeft, ChevronRight
} from 'lucide-react';

// ─── 1. Delivery Methodology (5-Stage Sequential Execution) ───────────────────
const EVOLUTION_PHASES = [
  {
    phase: 'Stage 01',
    year: 'Survey',
    title: 'Site Survey',
    desc: 'Assess site conditions, structural integrity, roof orientation, shading analysis, and electrical demand profiles.',
    isDark: false,
  },
  {
    phase: 'Stage 02',
    year: 'Design',
    title: 'System Design',
    desc: 'Define technical specifications, system architecture, inverter topology, and complete Bill of Materials (BOM).',
    isDark: false,
  },
  {
    phase: 'Stage 03',
    year: 'Procure',
    title: 'Engineering & Procurement',
    desc: 'Finalize engineering layouts, complete DISCOM/subsidy documentation, and execute centralised Tier-1 procurement.',
    isDark: false,
  },
  {
    phase: 'Stage 04',
    year: 'Install',
    title: 'Installation',
    desc: 'Standardised on-site deployment under a strict quality assurance framework ensuring faster installation cycles.',
    isDark: false,
  },
  {
    phase: 'Stage 05',
    year: 'Sync',
    title: 'Commissioning & O&M',
    desc: 'Test and validate systems with clear handoffs, activate digital performance monitoring, and ensure long-term support.',
    isDark: true,
  },
];

// ─── 2. Green Hydrogen Cards ──────────────────────────────────────────────────
const HYDROGEN_CARDS = [
  {
    icon: Atom,
    title: 'Decentralized PEM Electrolysis',
    desc: 'On-site green hydrogen generation coupled with dedicated solar PV microgrids to eliminate industrial pipeline distribution costs.',
  },
  {
    icon: Leaf,
    title: 'Biomass Hybrid Synthesis',
    desc: 'Co-locating biomass agricultural waste gasification with surplus afternoon solar generation for continuous 24/7 clean power.',
  },
  {
    icon: Factory,
    title: 'Zero-Emission Cold-Chain Power',
    desc: 'Hydrogen fuel-cell emergency backup replacing diesel generators across temperature-critical perishable warehousing.',
  },
  {
    icon: Gauge,
    title: 'High-Pressure Solid Storage',
    desc: 'Safe, low-pressure metal hydride storage architectures designed specifically for harsh ambient agricultural and arid desert climates.',
  },
  {
    icon: TrendingUp,
    title: 'Clean Ammonia & Fertilizer Inputs',
    desc: 'Enabling rural farmer cooperatives to produce localized green ammonia inputs, reducing dependency on imported chemical fertilisers.',
  },
];

// ─── 3. Why Choose Jai Kisaan (6 Verified Pillars) ────────────────────────────
const WHY_CHOOSE_JKS = [
  {
    icon: Award,
    title: 'Proven Execution (1500+ Booked)',
    desc: '1400+ projects completed, 1500+ projects booked, 5000+ residential projects on our digital platform, and 500MW+ across 3 continents spanning Rajasthan, Uttar Pradesh, Madhya Pradesh, Punjab, Telangana, Karnataka, and Delhi NCR.',
  },
  {
    icon: Cpu,
    title: 'Technology Enabled Operations',
    desc: 'End-to-end digital workflows, real-time monitoring systems, performance analytics, and centralised project tracking across all sites.',
  },
  {
    icon: CheckCircle,
    title: 'Quality & Reliability',
    desc: 'Standardised engineering practices, a structured quality assurance framework, centralised procurement, and faster installation cycles.',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Delivery Across Segments',
    desc: 'Proven deployment spanning Industrial (12+ MWp), Commercial (5+ MWp), Residential (4+ MWp), Institutional (1.2 MWp), and Group Housing.',
  },
  {
    icon: Gauge,
    title: 'Strong Market Position',
    desc: 'Operating at the intersection of government solar schemes (~30% capital subsidy, 10M+ households targeted) and India’s $40B+ rooftop opportunity.',
  },
  {
    icon: Wrench,
    title: 'Backed by SunScope Group',
    desc: 'Leveraging SunScope Group expertise, digital platforms, Solar Ambassador & franchise distribution networks, and turnkey EPC & O&M.',
  },
];

// ─── 4. Executive & Regional Leadership (Real Verified Leaders) ───────────────
const LEADERSHIP = [
  {
    name: 'Sanjeev Kumar',
    role: 'Group CEO · SunScope Group & Jai Kisaan Solar (HQ: Jaipur)',
    bio: 'Leads SunScope Group of Companies (Jai Kisaan Solar, eSunScope, CityScene Global). Guides technology-enabled solar EPC growth, group synergy, and national clean energy vision.',
    image: '/assets/images/sanjeev-kumar-portrait.jpg',
  },
  {
    name: 'Arpit Choudhary',
    role: 'State Head – Uttar Pradesh · HQ: Lucknow',
    bio: '5+ years in commercial solar development. Led successful expansion into UP’s residential and industrial sector, delivering significant energy savings for manufacturing clients with innovative financing.',
    image: '/assets/images/dafba3748d9108091a86ef6d6581a34c57f6b195.jpg',
  },
  {
    name: 'Somendra Bhadoria',
    role: 'State Head – Madhya Pradesh · HQ: Bhopal',
    bio: '9+ years in residential solar development. Championed the adoption of solar technology in semi-urban communities, improving livelihoods for middle-class residents across distributed generation.',
    image: '/assets/images/728d8a26212d3c1480e93c883325c4666067c0dc.jpg',
  },
];

// ─── 4.5 Team Moments & People Behind the Journey ────────────────────────────
const TEAM_MOMENTS = [
  {
    image: '/assets/images/team_slide_1.webp',
    title: 'Outdoor Field Engineering Team',
    subtitle: 'Turnkey solar array commissioning & site survey operations',
    caption: 'Our field engineers executing high-precision solar module alignments across North India.',
  },
  {
    image: '/assets/images/team_slide_2.webp',
    title: 'Corporate Headquarters & Operations',
    subtitle: 'System designers, electrical engineers & project coordinators',
    caption: 'Cross-functional teams collaborating on DPR feasibility studies and CAD layouts in Jaipur.',
  },
  {
    image: '/assets/images/team_slide_3.webp',
    title: 'Leadership & Strategic Operations',
    subtitle: 'Unified direction across SunScope Group divisions',
    caption: 'Strategic alignment sessions driving innovation, safety standards, and project velocity.',
  },
  {
    image: '/assets/images/team_slide_4.webp',
    title: 'Team Celebration & Milestone Achievement',
    subtitle: 'Honoring dedication, shared progress & clean energy milestones',
    caption: 'Celebrating our people whose passion and integrity power our clean energy journey.',
  },
];

// ─── 5. Certifications (8 Tiles matching Image 9) ─────────────────────────────
const CERTIFICATIONS = [
  { name: 'PM Surya Ghar', code: 'National Rooftop Solar Portal empanelment for direct consumer DBT' },
  { name: 'MNRE Approved', code: 'Ministry of New & Renewable Energy benchmark compliance' },
  { name: 'UPNEDA Certified', code: 'Uttar Pradesh State Nodal Agency empanelment for subsidy release' },
  { name: 'Rajasthan DISCOMs', code: 'JVVNL, AVVNL & JDVVNL grid synchronization compliance' },
  { name: 'ISO 9001:2015', code: 'Quality Management System certified engineering & EPC operations' },
  { name: 'ISO 14001:2015', code: 'Environmental Management and zero-hazard field deployment' },
  { name: 'CEA Compliant', code: 'Central Electricity Authority grid safety & anti-islanding protocol' },
  { name: 'National Solar Mission', code: 'Aligned with India’s 500 GW clean energy national mission' },
];

// ─── Master About Us Page Component (Matching Node 117:3408) ──────────────────
const About: React.FC = () => {
  const [teamSlide, setTeamSlide] = useState(0);
  const [isTeamPaused, setIsTeamPaused] = useState(false);

  useEffect(() => {
    if (isTeamPaused) return;
    const timer = setInterval(() => {
      setTeamSlide((prev) => (prev + 1) % TEAM_MOMENTS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isTeamPaused]);

  return (
    <>
      {/* ─── 1. Hero Section (Matching Figma light spatial editorial hero) ────── */}
      <section className="bg-[#F9FAF4] min-h-screen flex items-center pt-28 pb-16 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-semibold text-[#4B6D00] uppercase tracking-widest bg-brand-forest/10 px-3 py-1 rounded-full">
                  CORPORATE HERITAGE &amp; LINEAGE
                </span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#1A1C19] leading-[1.1] tracking-tight break-words">
                Our Journey: From<br />
                Residential Solar to<br />
                <span className="text-brand-forest">Green Hydrogen Future</span>
              </h1>

              <p className="font-body text-base md:text-lg text-[#3F4942] leading-relaxed max-w-xl text-justify">
                Founded with a resolute commitment to energy sovereignty, JaiKisaan Solar engineers institutional-grade clean energy infrastructure across North, Central, and South India&apos;s agricultural, commercial cold storage, and heavy industrial backbone.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-brand-forest hover:bg-brand-forestLight text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors shadow-card w-full sm:w-auto"
                >
                  Connect with Engineers <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('heritage')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white hover:bg-[#F3F4EE] text-[#1A1C19] font-heading font-semibold text-xs uppercase tracking-wider transition-colors border border-[#E8EAE3] w-full sm:w-auto"
                >
                  Explore 5-Phase Roadmap
                </button>
              </div>
            </div>

            {/* Right Column (5 cols): Visual Feature Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-elevated border border-[#E8EAE3] h-80 sm:h-96 relative">
                <img
                  src={asset('/assets/images/eb57feb6758b7ceae7f59bfdbdb688bdafb6b005.jpg')}
                  alt="JaiKisaan Solar field installation sunset"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] font-mono uppercase bg-brand-forest text-brand-lime px-2.5 py-1 rounded-full font-bold">
                    SunScope Group · Est. 2022 · Jaipur
                  </span>
                  <div className="font-heading font-extrabold text-xl mt-2">
                    1400+ Completed · 500MW+ Across 3 Continents
                  </div>
                  <div className="text-xs font-mono text-gray-200 mt-1">
                    Serving RJ, UP, MP, Punjab, Telangana, Karnataka &amp; Delhi NCR
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Engineering Renewable Sovereignty + 4 Stats ───────────────────── */}
      <section id="heritage" className="bg-white py-20 md:py-24 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
                EPC EXCELLENCE
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1A1C19] leading-tight">
                Utility-Scale Solar EPC Installation
              </h2>
              <p className="font-body text-base text-[#3F4942] leading-relaxed text-justify">
                Jai Kisaan Solar delivers end-to-end Utility-Scale Solar EPC Installation services, specializing in ground-mounted solar power plants, large-scale solar project development, and renewable energy infrastructure. From engineering and procurement to construction, installation, and commissioning, we provide reliable solar EPC solutions for commercial, industrial, institutional, and utility-scale projects. With a strong presence across Rajasthan, Uttar Pradesh, Madhya Pradesh, Punjab, Telangana, Karnataka, and Delhi NCR, we focus on efficient project execution, quality engineering, and long-term energy generation.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                {[
                  'Market Opportunity: $40B+ India rooftop opportunity · 600+ GW national potential · 10M+ households targeted',
                  'Digital-First Operations: End-to-end workflows, real-time monitoring, analytics & centralised tracking',
                  'Execution Excellence: Standardised engineering, QA framework, centralised procurement & fast installation',
                  'Scalable Distribution: Online acquisition, Solar Ambassador network & franchise-led pan-India expansion',
                  'Proven Portfolio: 12+ MWp Industrial, 5+ MWp Commercial, 4+ MWp Residential, 1.2 MWp Institutional',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-brand-forest flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-[#3F4942] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Verified Corporate Execution Stats */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="p-4 sm:p-6 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
                <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-forest">500MW+</div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#1A1C19] mt-2">Across 3 Continents</div>
                <p className="font-body text-[11px] sm:text-xs text-[#3F4942] mt-1">SunScope Group global solar portfolio</p>
              </div>
              <div className="p-4 sm:p-6 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
                <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-forest">5000+</div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#1A1C19] mt-2">Residential Projects</div>
                <p className="font-body text-[11px] sm:text-xs text-[#3F4942] mt-1">Managed on digital platform</p>
              </div>
              <div className="p-4 sm:p-6 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
                <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-forest">1500+</div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#1A1C19] mt-2">Projects Booked</div>
                <p className="font-body text-[11px] sm:text-xs text-[#3F4942] mt-1">RJ, UP, MP, PB, TS, KA &amp; Delhi NCR</p>
              </div>
              <div className="p-4 sm:p-6 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
                <div className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-forest">1400+</div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#1A1C19] mt-2">Projects Completed</div>
                <p className="font-body text-[11px] sm:text-xs text-[#3F4942] mt-1">12 Operational Hubs · Est. 2022</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. The 5-Phase Evolution (5-Column Progressive Horizontal Flow) ─── */}
      <section className="bg-[#F9FAF4] py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
              DELIVERY METHODOLOGY
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1A1C19] mt-2">
              5-Stage Sequential Execution Framework
            </h2>
            <p className="font-body text-base text-[#3F4942] mt-3">
              Sequential execution ensures each stage is completed with clear handoffs, quality checks, and accountability from site assessment through long-term support.
            </p>
          </div>

          {/* 5-Column Grid matching Figma exactly: Phase 05 is dark sanctuary */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {EVOLUTION_PHASES.map((phase) => (
              <div
                key={phase.year}
                className={`p-5 sm:p-6 rounded-2xl sm:rounded-3xl flex flex-col justify-between transition-all duration-300 ${phase.isDark
                    ? 'bg-[#17231D] text-white border border-[#2B4234] shadow-elevated'
                    : 'bg-white text-[#1A1C19] border border-[#E8EAE3] shadow-card hover:shadow-elevated'
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider ${phase.isDark ? 'text-brand-lime' : 'text-brand-forest'}`}>
                      {phase.phase}
                    </span>
                    <span className={`font-heading font-extrabold text-2xl ${phase.isDark ? 'text-white' : 'text-[#1A1C19]'}`}>
                      {phase.year}
                    </span>
                  </div>
                  <h3 className={`font-heading font-bold text-base leading-snug ${phase.isDark ? 'text-white' : 'text-[#1A1C19]'}`}>
                    {phase.title}
                  </h3>
                  <p className={`font-body text-xs mt-3 leading-relaxed text-justify ${phase.isDark ? 'text-[#A3B3AA]' : 'text-[#3F4942]'}`}>
                    {phase.desc}
                  </p>
                </div>
                {phase.isDark && (
                  <div className="mt-4 pt-3 border-t border-white/10 text-[10px] font-mono text-brand-lime font-bold uppercase">
                    ● Active Production Grid
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. Guiding Principles Powering Every Installation ────────────────── */}
      <section className="bg-white py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
              INSTITUTIONAL VALUES
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1A1C19] mt-2">
              Guiding Principles Powering Every Installation
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {/* Mission Card (Light) */}
            <div className="p-8 md:p-10 rounded-3xl bg-[#F9FAF4] border border-[#E8EAE3] flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-forest/10 flex items-center justify-center mb-6">
                  <Sun size={24} className="text-brand-forest" />
                </div>
                <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-wider">OUR MISSION</span>
                <h3 className="font-heading font-extrabold text-2xl text-[#1A1C19] mt-2">
                  Accessible, Reliable &amp; Sustainable Clean Energy
                </h3>
                <p className="font-body text-base text-[#3F4942] leading-relaxed mt-4 text-justify">
                  Our mission is to empower individuals and communities by providing accessible, reliable, and sustainable green energy solutions right at their doorstep — reducing carbon footprints and fostering energy sovereignty.
                </p>
              </div>
            </div>

            {/* Vision Card (Dark Green Box matching Figma screenshot) */}
            <div className="p-8 md:p-10 rounded-3xl bg-[#17231D] border border-[#2B4234] text-white flex flex-col justify-between shadow-elevated">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center mb-6">
                  <Zap size={24} className="text-brand-lime" />
                </div>
                <span className="text-xs font-mono font-semibold text-brand-lime uppercase tracking-wider">OUR VISION</span>
                <h3 className="font-heading font-extrabold text-2xl text-white mt-2">
                  Vertically Integrated EPC Excellence
                </h3>
                <p className="font-body text-base text-[#A3B3AA] leading-relaxed mt-4 text-justify">
                  To establish ourselves as a vertically integrated EPC company renowned for delivering exceptional quality and excellence across all facets of our operations — from rooftop solar to utility plants and green hydrogen.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Foundation Pillars */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Tier-1 BOS Hardware', sub: 'Waaree / Adani Bifacial' },
              { label: 'Bankable Financial Engineering', sub: 'Sec 32 40% Tax Alpha' },
              { label: '48-Hour Rapid Regional O&M', sub: '12 Mobile Field Hubs' },
              { label: 'Sovereign Grid Security', sub: 'CEA Anti-Islanding Standards' },
            ].map((p) => (
              <div key={p.label} className="p-4 rounded-xl bg-[#F3F4EE] border border-[#E8EAE3] text-center">
                <div className="font-heading font-bold text-sm text-[#1A1C19]">{p.label}</div>
                <div className="text-xs font-mono text-[#4B6D00] mt-0.5">{p.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. Pioneering the Green Hydrogen Value Chain ─────────────────────── */}
      <section className="bg-[#F9FAF4] py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
              DECENTRALIZED R&amp;D INITIATIVE
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1A1C19] mt-2">
              Pioneering the Green Hydrogen Value Chain
            </h2>
            <p className="font-body text-base text-[#3F4942] mt-3">
              Integrating high-yield photovoltaics with next-generation modular electrolyzers to decarbonize heavy agrarian and industrial transport fleets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HYDROGEN_CARDS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-8 rounded-3xl bg-white border border-[#E8EAE3] shadow-card hover:shadow-elevated transition-shadow flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-forest/10 flex items-center justify-center">
                  <Icon size={22} className="text-brand-forest" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1A1C19]">{title}</h3>
                <p className="font-body text-sm text-[#3F4942] leading-relaxed text-justify">{desc}</p>
              </div>
            ))}
            {/* 6th Card: Research Facility Preview */}
            <div className="p-8 rounded-3xl bg-[#17231D] border border-[#2B4234] text-white flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-brand-lime font-bold uppercase">18 Ha Pilot Plant</span>
                <h3 className="font-heading font-bold text-lg text-white mt-2">Agri-PV &amp; Hydrogen Facility</h3>
                <p className="font-body text-xs text-[#A3B3AA] mt-2 leading-relaxed text-justify">
                  1,200 kg/day H₂ production with 35,000 bifacial panels co-located with climate-controlled greenhouses in Western Rajasthan.
                </p>
              </div>
              <div className="text-xs font-mono text-brand-lime font-bold pt-4 border-t border-white/10">
                Commissioning 2026 →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. Why Choose JaiKisaan Solar ────────────────────────────────────── */}
      <section className="bg-white py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
              TECHNICAL STANDARDS
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1A1C19] mt-2">
              Why Choose JaiKisaan Solar
            </h2>
            <p className="font-body text-base text-[#3F4942] mt-3">
              Engineering rigor, institutional compliance, and lifetime performance accountability across every installation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_JKS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-8 rounded-3xl bg-[#F9FAF4] border border-[#E8EAE3] shadow-card hover:shadow-elevated transition-shadow flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-forest/10 flex items-center justify-center">
                  <Icon size={22} className="text-brand-forest" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1A1C19]">{title}</h3>
                <p className="font-body text-sm text-[#3F4942] leading-relaxed text-justify">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. Founder & CEO Perspective ─────────────────────────────────────── */}
      <section className="bg-[#F9FAF4] py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="rounded-3xl bg-white border border-[#E8EAE3] p-8 md:p-14 shadow-card">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-elevated aspect-[2/3] w-full max-w-[440px] mx-auto bg-neutral-100">
                <img
                  src={asset('/assets/images/sanjeev-kumar-portrait.jpg')}
                  alt="Sanjeev Kumar — Founder & CEO"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="font-heading font-extrabold text-xl">Sanjeev Kumar</div>
                  <div className="text-xs font-mono text-brand-lime">Founder &amp; Chief Executive Officer</div>
                  <div className="text-[11px] text-gray-300 mt-0.5">JaiKisaan Solar Pvt. Ltd. (SunScope Group)</div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5">
                <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
                  FOUNDER &amp; CEO&apos;S PERSPECTIVE
                </span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1A1C19] leading-tight">
                  &ldquo;We believe in the power of innovation, sustainability, and collaboration to create a brighter future.&rdquo;
                </h2>
                <div className="flex flex-col gap-3.5 text-sm md:text-base font-body text-[#3F4942] leading-relaxed text-justify">
                  <p>
                    At SunScope Group of Companies, our journey has been driven by a simple yet powerful vision—to bring clean energy, advanced technology, and financial empowerment to businesses and communities worldwide.
                  </p>
                  <p>
                    Delivering quality with the highest professional standards is at the core of everything we do. We are committed to excellence in every aspect of our operations—from design and execution to service delivery and stakeholder engagement.
                  </p>
                  <p>
                    Success is not just about financial growth; it is about creating a positive impact on people and the planet. Through our non-profit &ldquo;Nation First,&rdquo; we provide solar power to rural areas, smart solutions for farmers, and healthcare support through telemedicine to make a meaningful difference in the regions we serve.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E8EAE3]">
                  <div className="font-heading font-bold text-[#1A1C19] italic">— Sanjeev Kumar</div>
                  <div className="font-body text-xs text-[#3F4942] mt-0.5">Group CEO, SunScope Group of Companies</div>
                </div>

                {/* Video embed */}
                <div className="rounded-2xl overflow-hidden bg-black shadow-elevated mt-2">
                  <div className="relative aspect-video">
                    <iframe
                      src="https://www.youtube.com/embed/Ij_OQRmgdpE?rel=0"
                      title="Sanjeev Kumar - Leadership Message"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>

                {/* CTA links */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href="https://youtu.be/Ij_OQRmgdpE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-heading font-semibold text-brand-forest hover:underline"
                  >
                    ▶ Watch Video Message
                  </a>
                  <Link
                    to="/founder"
                    className="text-xs font-heading font-semibold text-brand-forest hover:underline"
                  >
                    Read Full Founder's Message →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 8. Executive Leadership Team ─────────────────────────────────────── */}
      <section className="bg-white py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
              EXECUTIVE &amp; REGIONAL LEADERSHIP
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1A1C19] mt-2">
              Leadership &amp; State Heads Across Key Markets
            </h2>
            <p className="font-body text-base text-[#3F4942] mt-3">
              Our experienced state heads and regional teams lead operations across Jaipur, Lucknow, Bhopal, Hyderabad, Bengaluru, and Delhi NCR, ensuring localized expertise and strong execution.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader) => (
              <div
                key={leader.name}
                className="flex flex-col rounded-3xl overflow-hidden bg-[#F9FAF4] border border-[#E8EAE3] shadow-card hover:shadow-elevated transition-shadow group"
              >
                <div className="h-60 overflow-hidden relative">
                  <img
                    src={asset(leader.image)}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <h3 className="font-heading font-bold text-base text-[#1A1C19]">{leader.name}</h3>
                  <div className="text-xs font-mono font-semibold text-brand-forest uppercase tracking-wider">{leader.role}</div>
                  <p className="font-body text-xs text-[#3F4942] leading-relaxed mt-1 flex-1 text-justify">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8.5 People Behind the Journey · Team Moments ───────────────────── */}
      <section className="bg-[#F9FAF4] py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Team Photo Slider */}
            <div
              className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-elevated border border-[#E8EAE3] bg-neutral-900 aspect-[4/3] group"
              onMouseEnter={() => setIsTeamPaused(true)}
              onMouseLeave={() => setIsTeamPaused(false)}
            >
              {TEAM_MOMENTS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === teamSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                >
                  <img
                    src={asset(item.image)}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-[10px] font-mono uppercase bg-brand-forest text-brand-lime px-2.5 py-1 rounded-full font-bold">
                      TEAM MOMENTS · 0{idx + 1} / 0{TEAM_MOMENTS.length}
                    </span>
                    <h4 className="font-heading font-extrabold text-xl sm:text-2xl mt-2 text-white">
                      {item.title}
                    </h4>
                    <p className="font-body text-xs sm:text-sm text-gray-200 mt-1 max-w-lg">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}

              {/* Slider Controls */}
              <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTeamSlide((prev) => (prev - 1 + TEAM_MOMENTS.length) % TEAM_MOMENTS.length)}
                  className="w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors border border-white/20 backdrop-blur-sm"
                  aria-label="Previous team slide"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="flex gap-1.5 px-2 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                  {TEAM_MOMENTS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setTeamSlide(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${i === teamSlide ? 'w-6 bg-brand-lime' : 'w-2 bg-white/40 hover:bg-white/70'
                        }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setTeamSlide((prev) => (prev + 1) % TEAM_MOMENTS.length)}
                  className="w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors border border-white/20 backdrop-blur-sm"
                  aria-label="Next team slide"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Right: Team Culture Copy */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
                PEOPLE BEHIND THE JOURNEY
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#1A1C19] leading-tight">
                Our People Are the Driving Force Behind Our Success
              </h2>
              <div className="flex flex-col gap-3.5 text-sm font-body text-[#3F4942] leading-relaxed text-justify">
                <p>
                  At Jai Kisaan Solar, we recognize that our team members are the backbone of everything we achieve. We are deeply committed to fostering a culture of continuous growth, mutual respect, and leadership development.
                </p>
                <p>
                  Every team member goes through a structured career progression plan to ensure we build their bright future while delivering reliable clean power to businesses and communities across Bharat.
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                {[
                  'Certified field technicians trained in high-voltage solar electrical safety',
                  'In-house DISCOM regulatory liaisons ensuring swift net metering turnaround',
                  'Dedicated SCADA & monitoring engineers stationed across regional hubs',
                  'Transparent career growth pathways fostering homegrown leadership',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-brand-forest flex-shrink-0 mt-0.5" />
                    <span className="font-body text-xs sm:text-sm text-[#3F4942] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-brand-forest hover:bg-brand-forestLight text-white font-heading font-semibold text-xs uppercase tracking-wider transition-colors shadow-card"
                >
                  Explore Careers with Us <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Team Member Photo Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12">
            {TEAM_MOMENTS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setTeamSlide(idx)}
                className={`text-left rounded-2xl overflow-hidden bg-white border transition-all shadow-card hover:shadow-elevated group ${
                  teamSlide === idx ? 'border-brand-forest ring-2 ring-brand-forest/20' : 'border-[#E8EAE3]'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={asset(item.image)}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5">
                  <div className="font-heading font-bold text-xs sm:text-sm text-[#1A1C19] leading-snug">
                    {item.title}
                  </div>
                  <div className="font-body text-[11px] text-[#4E564F] mt-0.5 line-clamp-1">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. Empanelled & Certified Authorities (8 Cards matching Image 9) ─── */}
      <section className="bg-[#F9FAF4] py-20 md:py-28 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
              SOVEREIGN COMPLIANCE
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1A1C19] mt-2">
              Empanelled &amp; Certified by India&apos;s Premier Energy Authorities
            </h2>
            <p className="font-body text-base text-[#3F4942] mt-3">
              Full institutional compliance with central and state energy mandates, guaranteeing uncompromised grid security.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="flex flex-col gap-2 p-6 rounded-3xl bg-white border border-[#E8EAE3] text-center items-center justify-center shadow-card hover:shadow-elevated transition-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-forest/10 flex items-center justify-center mb-1">
                  <Award size={22} className="text-brand-forest" />
                </div>
                <div className="font-heading font-bold text-base text-[#1A1C19]">{cert.name}</div>
                <div className="font-body text-xs text-[#3F4942] leading-relaxed">{cert.code}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 10. CTA Band (Matching Figma Frame 2 bottom exact design) ────────── */}
      <section className="bg-[#17231D] py-16 md:py-28 relative overflow-hidden">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="rounded-3xl bg-[#1E2D26] border border-[#2B4234] p-6 sm:p-8 md:p-14 relative overflow-hidden shadow-elevated">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-lime/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <span className="text-xs font-mono font-semibold text-brand-lime uppercase tracking-widest">
                  IMMEDIATE FEASIBILITY CONSULTATION
                </span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-white leading-tight">
                  Ready to Transform Your Energy Infrastructure?
                </h2>
                <p className="font-body text-sm md:text-base text-[#A3B3AA] leading-relaxed max-w-2xl text-justify">
                  Speak directly with our senior solar engineers. Get custom aerial yield simulations, net-metering ROI audits, and full subsidy assistance within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-3 text-xs font-mono text-[#A3B3AA]">
                  <a href="tel:+917239992778" className="text-brand-lime hover:underline font-semibold">
                    📞 +91 72399 92778
                  </a>
                  <span>✉️ info@jaikisaansolar.com</span>
                  <span>📍 S.P. Tower, Jaipur HQ</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
                <a
                  href="https://wa.me/917239992778"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-brand-lime hover:bg-brand-limeHover text-[#17231D] font-heading font-bold text-xs uppercase tracking-wider transition-colors shadow-glow-lime w-full"
                >
                  <MessageCircle size={15} />
                  WhatsApp Quick Assessment
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-brand-forest hover:bg-brand-forestLight text-white font-heading font-semibold text-xs uppercase tracking-wider transition-colors border border-brand-forest w-full"
                >
                  Get a Free Solar Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
