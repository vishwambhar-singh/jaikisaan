import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, MapPin, Zap, Building2, Search, X, Phone, CheckCircle,
  Star, Award, Shield, Compass, Radio, Droplets, Sun, Layers
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import { asset } from '../lib/assets';

// ─── Helper: Format Commissioning Date & Calculate Total Lifetime Savings ──────
const REFERENCE_TODAY = new Date();

function formatCommissionDate(iso: string): string {
  if (iso.toLowerCase() === 'ongoing') return 'Ongoing';
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function calculateTotalSavings(monthlyRateLakhs: number, commissionedISO: string): string {
  if (commissionedISO.toLowerCase() === 'ongoing') {
    return 'Under Execution';
  }
  const start = new Date(commissionedISO);
  const diffDays = Math.max(30, (REFERENCE_TODAY.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const months = diffDays / 30.4375;
  const totalLakhs = monthlyRateLakhs * months;
  if (totalLakhs >= 100) {
    return `₹${(totalLakhs / 100).toFixed(2)} Cr`;
  }
  if (totalLakhs >= 1) {
    return `₹${totalLakhs.toFixed(1)} Lakh`;
  }
  const rupees = Math.round((totalLakhs * 100000) / 100) * 100;
  return `₹${rupees.toLocaleString('en-IN')}`;
}

// ─── Commissioned Projects & Flagship Portfolio ───────────────────────────────
const ALL_PROJECTS = [
  {
    title: 'Raghunathpura PM-KUSUM Solar Plant',
    capacity: '2000 kWp',
    facilityType: 'PM-KUSUM Feeder Project',
    client: 'PM-KUSUM Agricultural Cluster',
    city: 'Rajasthan',
    monthlyRateLakhs: 21.0,
    image: '/assets/images/86f4a949d08f6296a12f8e095d8f906c5f5481b1.jpg',
    slug: 'raghunathpura-pm-kusum',
    segment: 'PM-KUSUM',
    cuf: '16.8%',
    commissioningDate: 'Ongoing',
  },
  {
    title: 'Naredi Group (3 Industrial Projects)',
    capacity: '1260 kWp',
    facilityType: 'Industrial',
    client: 'Naredi Group',
    city: 'Rajasthan',
    monthlyRateLakhs: 13.2,
    image: '/assets/images/4bb4436fda7c0f69c46e53acc7f3be717b2b1624.jpg',
    slug: 'naredi-group',
    segment: 'Industrial',
    cuf: '16.5%',
    commissioningDate: '2026-04-04',
  },
  {
    title: 'EMGEE Industries Solar Plant',
    capacity: '500 kWp',
    facilityType: 'Industrial',
    client: 'EMGEE Industries',
    city: 'Rajasthan',
    monthlyRateLakhs: 5.2,
    image: '/assets/images/3536b27373790bd7e3ddb998a06a4773cb36f160.jpg',
    slug: 'emgee-industries',
    segment: 'Industrial',
    cuf: '16.4%',
    commissioningDate: '2025-08-06',
  },
  {
    title: 'Shakambari Minerals Solar EPC',
    capacity: '425 kWp',
    facilityType: 'Industrial',
    client: 'Shakambari Minerals',
    city: 'Rajasthan',
    monthlyRateLakhs: 4.4,
    image: '/assets/images/d8f6e6db860f855061af7ffb3ea2b93e772c633c.jpg',
    slug: 'shakambari-minerals',
    segment: 'Industrial',
    cuf: '15.9%',
    commissioningDate: '2026-05-23',
  },
  {
    title: 'Marudhar Minerals Solar Array',
    capacity: '425 kWp',
    facilityType: 'Industrial',
    client: 'Marudhar Minerals',
    city: 'Rajasthan',
    monthlyRateLakhs: 4.4,
    image: '/assets/images/473edd850635f5188ef73d455ef3fc48ae0f9c5d.jpg',
    slug: 'marudhar-minerals',
    segment: 'Industrial',
    cuf: '16.1%',
    commissioningDate: '2026-05-25',
  },
  {
    title: 'Bhartiya Institute of Engineering & Technology',
    capacity: '238 kWp',
    facilityType: 'Institutional / Education',
    client: 'Bhartiya Institute of Engineering & Technology',
    city: 'Sikar, Rajasthan',
    monthlyRateLakhs: 2.4,
    image: '/assets/images/bhartiya-college-sikar.jpg',
    slug: 'bhartiya-engineering-college-sikar',
    segment: 'Institutional',
    cuf: '15.6%',
    commissioningDate: '2026-06-21',
  },
  {
    title: 'Mr. Vikas Data Large Rooftop Solar',
    capacity: '220 kWp',
    facilityType: 'Commercial & Cold Chain',
    client: 'Mr. Vikas Data',
    city: 'Jaipur, Rajasthan',
    monthlyRateLakhs: 1.83,
    image: '/assets/images/aa80d82cedafbd1508c328b9e5f2754a3eb14919.jpg',
    slug: 'vikas-cold-storage',
    segment: 'Commercial',
    cuf: '16.7%',
    commissioningDate: '2024-05-19',
  },
  {
    title: 'Bhartiya Public School, Sikar',
    capacity: '166 kWp',
    facilityType: 'Institutional / Education',
    client: 'Bhartiya Public School',
    city: 'Sikar, Rajasthan',
    monthlyRateLakhs: 1.75,
    image: '/assets/images/bhartiya-school-sikar.jpg',
    slug: 'bhartiya-public-school-sikar',
    segment: 'Institutional',
    cuf: '15.8%',
    commissioningDate: '2026-06-15',
  },
  {
    title: 'Bhartiya Public School, Laxmangarh',
    capacity: '162 kWp',
    facilityType: 'Institutional / Education',
    client: 'Bhartiya Public School',
    city: 'Laxmangarh, Rajasthan',
    monthlyRateLakhs: 1.7,
    image: '/assets/images/bhartiya-school-laxmangarh.jpg',
    slug: 'bhartiya-public-school-laxmangarh',
    segment: 'Institutional',
    cuf: '15.5%',
    commissioningDate: '2026-07-09',
  },
  {
    title: 'UDB Harmony Residential Society',
    capacity: '100 kWp',
    facilityType: 'Residential Group Housing',
    client: 'UDB Harmony Society',
    city: 'Jaipur, Rajasthan',
    monthlyRateLakhs: 0.94,
    image: '/assets/images/5db45a4e1ad928206d57e0afc7e7917f3d641b92.jpg',
    slug: 'udb-harmony',
    segment: 'Residential',
    cuf: '16.9%',
    commissioningDate: '2025-07-19',
  },
  {
    title: 'Shri Om Alloys Industrial Rooftop',
    capacity: '96 kWp',
    facilityType: 'Industrial',
    client: 'Shri Om Alloys',
    city: 'Rajasthan',
    monthlyRateLakhs: 1.06,
    image: '/assets/images/0019f8090728c6f432e84cd7cf886ecf866928b6.jpg',
    slug: 'shri-om-alloys',
    segment: 'Industrial',
    cuf: '15.7%',
    commissioningDate: '2026-08-15',
  },
  {
    title: 'Deepak Enterprises Business Rooftop',
    capacity: '40 kWp',
    facilityType: 'Commercial',
    client: 'Deepak Enterprises',
    city: 'Rajasthan',
    monthlyRateLakhs: 0.55,
    image: '/assets/images/709f7acc5449a720085baaeae6b5d101de5ffa01.jpg',
    slug: 'deepak-enterprises',
    segment: 'Commercial',
    cuf: '16.0%',
    commissioningDate: '2025-05-24',
  },
  {
    title: 'Mr. Sharad Purohit Solar Installation',
    capacity: '20 kWp',
    facilityType: 'Commercial',
    client: 'Hotel The Grand Manmuralidhar',
    city: 'Rajasthan',
    monthlyRateLakhs: 0.28,
    image: '/assets/images/hotel-manmuralidhar.jpg',
    slug: 'sharad-purohit-hotel',
    segment: 'Commercial',
    cuf: '15.4%',
    commissioningDate: '2025-05-01',
  },
  {
    title: 'Mr. Kapil Agarwal Residential Rooftop',
    capacity: '12 kWp',
    facilityType: 'Residential Rooftop',
    client: 'Mr. Kapil Agarwal',
    city: 'Jaipur, Rajasthan',
    monthlyRateLakhs: 0.185,
    image: '/assets/images/93afca6b07cac7330b2afb02d1260e46dcc0c19d.jpg',
    slug: 'kapil-agrawal-rooftop',
    segment: 'Residential',
    cuf: '16.3%',
    commissioningDate: '2024-08-13',
  },
  {
    title: 'Mr. Rajesh Chopra Rooftop Solar',
    capacity: '10 kWp',
    facilityType: 'Residential Rooftop',
    client: 'Mr. Rajesh Chopra',
    city: 'Rajasthan',
    monthlyRateLakhs: 0.14,
    image: '/assets/images/041b0b41d4ba4d7cdb31074d9ef7d96101bca018.jpg',
    slug: 'rajesh-chopra-solar',
    segment: 'Residential',
    cuf: '15.3%',
    commissioningDate: '2025-01-20',
  },
  {
    title: 'Mr. M. K. Goyal Rooftop Solar',
    capacity: '8 kWp',
    facilityType: 'Residential Rooftop',
    client: 'Mr. M. K. Goyal',
    city: 'Rajasthan',
    monthlyRateLakhs: 0.115,
    image: '/assets/images/mk-goyal-home.jpg',
    slug: 'mk-goyal-solar',
    segment: 'Residential',
    cuf: '15.9%',
    commissioningDate: '2024-06-29',
  },
];

const ALL_SEGMENT_TABS = [
  'All Projects',
  'Industrial',
  'Commercial',
  'Institutional',
  'Residential',
  'PM-KUSUM',
];

const VISIBLE_SEGMENTS = ALL_SEGMENT_TABS.filter(
  (seg) => seg === 'All Projects' || ALL_PROJECTS.some((p) => p.segment === seg)
);

const PORTFOLIO_SEGMENTS = [
  { label: 'Industrial & Manufacturing', mw: '12+ MWp', desc: 'Largest segment, serving factories & manufacturing units' },
  { label: 'Commercial', mw: '5+ MWp', desc: 'Office complexes, retail, and commercial facilities' },
  { label: 'Residential', mw: '4+ MWp', desc: 'Individual household rooftop systems' },
  { label: 'Institutional / Education', mw: '1.2 MWp', desc: 'Schools, colleges & educational institutions' },
  { label: 'Residential Community', mw: '200 kWp', desc: 'Group housing societies & community projects' },
];

const GIS_REGIONS = [
  {
    state: 'All 7 Regions',
    stat1Val: '500MW+',
    stat1Label: 'Across 3 Continents',
    stat2Val: '5000+',
    stat2Label: 'Residential Projects on Digital Platform',
    stat3Val: '1500+',
    stat3Label: 'Projects Booked',
    stat4Val: '1400+',
    stat4Label: 'Projects Completed',
    booked: 'RJ, UP, MP, PB, Telangana, Karnataka & Delhi NCR · 12 Operational Hubs',
  },
  {
    state: 'Rajasthan & Punjab',
    stat1Val: '16+ MWp',
    stat1Label: 'Regional Commissioned',
    stat2Val: '2.2+ MWp',
    stat2Label: 'Under Execution',
    stat3Val: '620+',
    stat3Label: 'Site Installations',
    stat4Val: 'Est. 2022',
    stat4Label: 'Jaipur HQ · SunScope Group',
    booked: 'Jaipur HQ · Begun · Nawalgarh · Udaipurwati · Amritsar Hub',
  },
  {
    state: 'UP, MP & Delhi NCR',
    stat1Val: '3.5+ MWp',
    stat1Label: 'Regional Commissioned',
    stat2Val: '0.8+ MWp',
    stat2Label: 'Under Execution',
    stat3Val: '140+',
    stat3Label: 'Site Installations',
    stat4Val: '5 Hubs',
    stat4Label: 'Regional Operational Centres',
    booked: 'Lucknow HQ · Agra · Kanpur · Indore · Surajmal Vihar Delhi Office',
  },
  {
    state: 'Telangana & Karnataka',
    stat1Val: '1.5+ MWp',
    stat1Label: 'South Corridor Capacity',
    stat2Val: '0.4+ MWp',
    stat2Label: 'Under Execution',
    stat3Val: '60+',
    stat3Label: 'C&I Deployments',
    stat4Val: '2 Hubs',
    stat4Label: 'Hyderabad & Bengaluru',
    booked: 'Hyderabad (Somajiguda) & Bengaluru (HSR Layout / Peenya) Tech Hubs',
  },
];

const Projects: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGIS, setActiveGIS] = useState('All 7 Regions');
  const { activeCity, cityData } = useCity();

  const filtered = ALL_PROJECTS.filter((p) => {
    const matchesSegment = activeSegment === 'All Projects' || p.segment === activeSegment;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.capacity.toLowerCase().includes(q) ||
      p.facilityType.toLowerCase().includes(q) ||
      p.segment.toLowerCase().includes(q);
    return matchesSegment && matchesSearch;
  });

  const selectedGIS = GIS_REGIONS.find((g) => g.state === activeGIS) || GIS_REGIONS[0];

  return (
    <>
      {/* ─── 1. Inner Hero: Light Spatial Editorial matching Figma Frame 4 ────── */}
      <section className="bg-[#F9FAF4] min-h-screen flex items-center pt-28 pb-16 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-semibold text-[#4B6D00] uppercase tracking-widest bg-brand-forest/10 px-3 py-1 rounded-full">
                  1400+ COMPLETED · 1500+ BOOKED · 500MW+ ACROSS 3 CONTINENTS
                </span>
              </div>

              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#1A1C19] leading-[1.1] tracking-tight">
                Engineering India&apos;s Clean<br />
                Energy Infrastructure:<br />
                <span className="text-brand-forest">Our Project Portfolio</span>
              </h1>

              <p className="font-body text-base md:text-lg text-[#3F4942] leading-relaxed max-w-xl text-justify">
                Delivering standardised, digital-first solar assets across Rajasthan, Uttar Pradesh, Madhya Pradesh, Punjab, Telangana, Karnataka, and Delhi NCR — spanning Industrial, Commercial, Institutional, Residential, and PM-KUSUM installations.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-brand-forest hover:bg-brand-forestLight text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors shadow-card"
                >
                  Book Feasibility Survey <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white hover:bg-[#F3F4EE] text-[#1A1C19] font-heading font-semibold text-xs uppercase tracking-wider transition-colors border border-[#E8EAE3]"
                >
                  Explore Verified Projects
                </button>
              </div>
            </div>

            {/* Right Column (5 cols): Thumbnail preview card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-elevated border border-[#E8EAE3] h-80 sm:h-96 relative">
                <img
                  src={asset('/assets/images/86f4a949d08f6296a12f8e095d8f906c5f5481b1.jpg')}
                  alt="Utility solar farm"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] font-mono uppercase bg-brand-forest text-brand-lime px-2.5 py-1 rounded-full font-bold">
                    Flagship Commissioned Asset
                  </span>
                  <div className="font-heading font-extrabold text-xl mt-2">
                    2 MWp Raghunathpura PM-KUSUM
                  </div>
                  <div className="text-xs font-mono text-gray-200 mt-1">
                    500MW+ Across 3 Continents · 5000+ Residential Digital Platform
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Interactive Regional GIS & Installation Footprint Summary ────── */}
      <section className="bg-white py-12 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1A1C19]">
                Interactive Regional GIS Footprint Telemetry
              </span>
            </div>

            {/* GIS State Selector Tabs */}
            <div className="flex items-center gap-2 bg-[#F9FAF4] p-1.5 rounded-2xl border border-[#E8EAE3]">
              {GIS_REGIONS.map((g) => (
                <button
                  key={g.state}
                  onClick={() => setActiveGIS(g.state)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${activeGIS === g.state
                      ? 'bg-brand-forest text-white shadow-card'
                      : 'text-[#3F4942] hover:text-[#1A1C19]'
                    }`}
                >
                  {g.state}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="p-5 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
              <div className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-forest">{selectedGIS.stat1Val}</div>
              <div className="font-body text-xs text-[#3F4942] mt-1.5 font-medium">{selectedGIS.stat1Label}</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
              <div className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-forest">{selectedGIS.stat2Val}</div>
              <div className="font-body text-xs text-[#3F4942] mt-1.5 font-medium">{selectedGIS.stat2Label}</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-forest">{selectedGIS.stat3Val}</div>
              <div className="font-body text-xs text-[#3F4942] mt-1.5 font-medium">{selectedGIS.stat3Label}</div>
            </div>
            <div className="p-5 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
              <div className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-forest">{selectedGIS.stat4Val}</div>
              <div className="font-body text-xs text-[#3F4942] mt-1.5 font-medium">{selectedGIS.stat4Label}</div>
            </div>
          </div>

          <div className="mt-4 p-3.5 rounded-xl bg-[#F9FAF4] border border-[#E8EAE3] text-center text-xs font-mono text-[#4B6D00]">
            Regional Presence: <strong>{selectedGIS.booked}</strong>
          </div>

          {/* Portfolio by Segment Breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
            {PORTFOLIO_SEGMENTS.map((seg) => (
              <div key={seg.label} className="p-4 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3]">
                <div className="font-heading font-extrabold text-xl text-brand-forest">{seg.mw}</div>
                <div className="font-heading font-bold text-xs text-[#1A1C19] mt-1">{seg.label}</div>
                <p className="font-body text-[11px] text-[#3F4942] mt-0.5 leading-snug text-justify">{seg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. Case Study Deep-Dive Spotlight Briefing: UDB Harmony ──────────── */}
      <section className="bg-[#F9FAF4] py-16 md:py-24 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="rounded-[32px] bg-white border border-[#E8EAE3] p-8 md:p-12 lg:p-14 shadow-card">
            {/* Header row: Eyebrow + Title/Subhead + Button */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#E8F5E9] text-[#005733] uppercase tracking-wider">
                    RESIDENTIAL SOCIETY SUCCESS STORY
                  </span>
                  <span className="text-xs font-mono font-medium text-[#6E776F] uppercase tracking-wider">
                    · 100 kWp SYSTEM CAPACITY
                  </span>
                </div>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#17231D] leading-tight tracking-tight">
                  UDB Harmony – Residential Group Housing Society:
                  <span className="block text-[#005733] mt-1">62% Cost Recovered in Less Than One Year</span>
                </h2>
                <p className="font-body text-sm md:text-base text-[#4E564F] mt-3.5 max-w-2xl leading-relaxed text-justify">
                  &ldquo;Demonstrating how residential communities can unlock long-term savings and sustainability through professionally managed solar infrastructure.&rdquo; (₹27.43 Lakhs recovered against ₹44 Lakhs project cost).
                </p>
              </div>
            </div>

            {/* 4 Big Metrics in a row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 py-6 sm:py-8 border-t border-b border-[#E8EAE3]">
              <div>
                <div className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#005733] tracking-tight">
                  132,853
                </div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#17231D] mt-1.5 sm:mt-2">
                  Units Generated
                </div>
                <div className="font-body text-[11px] sm:text-xs text-[#6E776F] mt-0.5">
                  ₹9.37 Lakhs Electricity Value
                </div>
              </div>

              <div>
                <div className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#17231D] tracking-tight">
                  110.6%
                </div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#17231D] mt-1.5 sm:mt-2">
                  Performance Ratio
                </div>
                <div className="font-body text-[11px] sm:text-xs text-[#6E776F] mt-0.5">
                  Verified digital output monitoring
                </div>
              </div>

              <div>
                <div className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#4A7228] tracking-tight">
                  ₹18 Lakhs
                </div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#17231D] mt-1.5 sm:mt-2">
                  Subsidy Realized
                </div>
                <div className="font-body text-[11px] sm:text-xs text-[#6E776F] mt-0.5">
                  End-to-end subsidy procurement support
                </div>
              </div>

              <div>
                <div className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#005733] tracking-tight">
                  62%
                </div>
                <div className="font-heading font-bold text-xs sm:text-sm text-[#17231D] mt-1.5 sm:mt-2">
                  Recovered &lt; 1 Year
                </div>
                <div className="font-body text-[11px] sm:text-xs text-[#6E776F] mt-0.5">
                  ₹27.43L recovered of ₹44L CAPEX
                </div>
              </div>
            </div>

            {/* 3 Columns below metrics: Project Details & Scope of Services */}
            <div className="grid md:grid-cols-3 gap-8 pt-8">
              <div className="flex flex-col gap-2.5">
                <div className="text-xs font-mono font-bold tracking-wider text-[#005733] uppercase">
                  PROJECT DETAILS
                </div>
                <p className="font-body text-xs sm:text-sm text-[#4E564F] leading-relaxed text-justify">
                  <strong>Segment:</strong> Residential Group Housing Society<br />
                  <strong>System Capacity:</strong> 100 kWp<br />
                  <strong>Capital Economics:</strong> ₹27.43 Lakhs recovered (₹18L subsidy + ₹9.37L power value) in under 12 months.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="text-xs font-mono font-bold tracking-wider text-[#005733] uppercase">
                  EPC &amp; REGULATORY SCOPE
                </div>
                <ul className="font-body text-xs sm:text-sm text-[#4E564F] space-y-1.5">
                  <li>• EPC Design &amp; Installation</li>
                  <li>• Net Metering Facilitation</li>
                  <li>• Subsidy Procurement Support</li>
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="text-xs font-mono font-bold tracking-wider text-[#005733] uppercase">
                  LIFECYCLE O&amp;M SCOPE
                </div>
                <ul className="font-body text-xs sm:text-sm text-[#4E564F] space-y-1.5">
                  <li>• Digital Performance Monitoring</li>
                  <li>• Comprehensive O&amp;M Services</li>
                  <li>• Scheduled Power Cleaning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. Search, Filter Tabs & Verified Landmark Projects Grid ────────── */}
      <section id="portfolio" className="bg-[#F9FAF4] py-20 md:py-28 border-b border-[#E8EAE3] scroll-mt-24">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest">
                EPC PORTFOLIO
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1A1C19] mt-2">
                Verified EPC Landmark Projects
              </h2>
            </div>
            <div className="text-xs font-mono text-[#3F4942] bg-white px-3.5 py-1.5 rounded-xl border border-[#E8EAE3] w-fit">
              Showing {filtered.length} of {ALL_PROJECTS.length} audited installations
            </div>
          </div>

          {/* Search Bar & Filter Tabs below Spotlight Briefing */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#E8EAE3]">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-sm">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E776F]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project, client, city, capacity..."
                aria-label="Search projects"
                className="w-full h-10 pl-10 pr-9 rounded-xl border border-[#E8EAE3] bg-white text-xs font-body text-[#1A1C19] placeholder:text-[#9BA39B] focus:outline-none focus:border-brand-forest transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E776F] hover:text-[#1A1C19]"
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Clean Category Tabs (no numbers, empty categories hidden) */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0 md:flex-wrap">
              {VISIBLE_SEGMENTS.map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setActiveSegment(seg)}
                  className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-all border whitespace-nowrap flex-shrink-0 ${activeSegment === seg
                      ? 'bg-brand-forest text-white border-brand-forest shadow-card'
                      : 'bg-white text-[#3F4942] border-[#E8EAE3] hover:border-brand-forest'
                    }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Projects Grid */}
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#E8EAE3] p-12 text-center shadow-card flex flex-col items-center gap-4">
              <p className="font-heading font-bold text-lg text-[#1A1C19]">
                No installations matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveSegment('All Projects');
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-forest text-white text-xs font-heading font-semibold hover:bg-brand-forestLight transition-colors"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((project) => (
                <div
                  key={project.title}
                  className="flex flex-col rounded-3xl overflow-hidden bg-white border border-[#E8EAE3] shadow-card hover:shadow-elevated transition-shadow group"
                >
                  <div className="h-56 relative overflow-hidden">
                    <img
                      src={asset(project.image)}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-[#17231D]/90 text-brand-lime text-xs font-mono font-bold px-3 py-1 rounded-full">
                      {project.capacity}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#1A1C19] leading-snug">
                        {project.title}
                      </h3>
                      <div className="flex flex-col gap-1 text-xs text-[#3F4942] font-body mt-2">
                        <div className="flex items-center gap-1.5">
                          <Building2 size={13} className="text-[#4B6D00] flex-shrink-0" />
                          <span>{project.facilityType} · {project.client}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#4B6D00] flex-shrink-0" />
                          <span>{project.city}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E8EAE3]">
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-[10px] text-[#7C8F83] block font-mono">CUF</span>
                          <span className="font-mono text-emerald-600 font-bold">{project.cuf}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#7C8F83] block font-mono">Commissioned</span>
                          <span className="font-mono text-[#1A1C19] font-bold">{formatCommissionDate(project.commissioningDate)}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#7C8F83] block font-mono">Total Savings</span>
                          <span className="font-heading font-bold text-brand-forest">
                            {calculateTotalSavings(project.monthlyRateLakhs, project.commissioningDate)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── 5. Institutional Audit & Testimonial Feed (Node 117:4945) ─────────── */}
      <section className="bg-[#F9FAF4] py-16 md:py-24 border-b border-[#E8EAE3]">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[11px] font-mono font-semibold text-[#6E776F] uppercase tracking-widest block mb-2">
                CLIENT VERIFICATION PORTAL
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#17231D] tracking-tight">
                Institutional Audit &amp; Testimonial Feed
              </h2>
            </div>
            <p className="font-body text-xs md:text-sm text-[#4E564F] max-w-md leading-relaxed text-justify">
              JaiKisaan Solar enforces strict data governance. Client project quotes and testimonials undergo formal regional KYC and NDA verification prior to public release.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Testimonial 1 */}
            <div className="rounded-3xl border border-[#E8EAE3] bg-white p-7 md:p-8 flex flex-col justify-between min-h-[240px] shadow-card hover:shadow-elevated transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#005733] text-base tracking-widest">
                    ★★★★★
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#4B6D00] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full">
                    VERIFIED · 220 kWp
                  </span>
                </div>
                <p className="font-body text-xs sm:text-sm text-[#4E564F] leading-relaxed text-justify">
                  &ldquo;JaiKisaan Solar engineered a 220 kWp bifacial array directly over our cold storage facility. Our monthly electricity bill dropped dramatically with zero disruption to ammonia compressors and seamless JVVNL net metering.&rdquo;
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#F0F2EB]">
                <div className="font-heading font-bold text-sm text-[#17231D]">Mr. Vikas Data</div>
                <div className="text-xs font-body text-[#4E564F]">Managing Director, Vikas Cold Storage · Jaipur</div>
                <div className="mt-2 flex items-center gap-2 text-[11px] font-mono font-medium text-[#005733] uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#005733]"></span>
                  <span>COMMERCIAL COLD CHAIN · JAIPUR</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="rounded-3xl border border-[#E8EAE3] bg-white p-7 md:p-8 flex flex-col justify-between min-h-[240px] shadow-card hover:shadow-elevated transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#005733] text-base tracking-widest">
                    ★★★★★
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#4B6D00] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full">
                    VERIFIED · 100 kWp
                  </span>
                </div>
                <p className="font-body text-xs sm:text-sm text-[#4E564F] leading-relaxed text-justify">
                  &ldquo;With 132,853 units generated (₹9.37 Lakhs electricity value) and ₹18 Lakhs in realized subsidies, our residential community recovered 62% of total project cost in less than one year at 110.6% Performance Ratio.&rdquo;
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#F0F2EB]">
                <div className="font-heading font-bold text-sm text-[#17231D]">UDB Harmony Managing Committee</div>
                <div className="text-xs font-body text-[#4E564F]">Residential Group Housing Society · Jaipur</div>
                <div className="mt-2 flex items-center gap-2 text-[11px] font-mono font-medium text-[#005733] uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#005733]"></span>
                  <span>RESIDENTIAL SOCIETY · 110.6% PR</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="rounded-3xl border border-[#E8EAE3] bg-white p-7 md:p-8 flex flex-col justify-between min-h-[240px] shadow-card hover:shadow-elevated transition-shadow">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#005733] text-base tracking-widest">
                    ★★★★★
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#4B6D00] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full">
                    VERIFIED · 500 kWp
                  </span>
                </div>
                <p className="font-body text-xs sm:text-sm text-[#4E564F] leading-relaxed text-justify">
                  &ldquo;From structural roof audits and DISCOM HT synchronization to string-level SCADA monitoring, JaiKisaan Solar executed our industrial plant cleanly without halting factory manufacturing operations.&rdquo;
                </p>
              </div>
              <div className="pt-4 mt-6 border-t border-[#F0F2EB]">
                <div className="font-heading font-bold text-sm text-[#17231D]">EMGEE Industries Operations Team</div>
                <div className="text-xs font-body text-[#4E564F]">Industrial Manufacturing Plant · Rajasthan</div>
                <div className="mt-2 flex items-center gap-2 text-[11px] font-mono font-medium text-[#005733] uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#005733]"></span>
                  <span>INDUSTRIAL EPC · RAJASTHAN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. City-Aware Contact & Feasibility Consultation Band (117:5023) ─── */}
      <section className="bg-[#17231D] py-20 md:py-28 relative overflow-hidden">
        <div className="max-w-[1248px] mx-auto px-6">
          <div className="rounded-3xl bg-[#1E2D26] border border-[#2B4234] p-8 md:p-14 relative shadow-elevated">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 flex flex-col gap-4">
                <span className="text-xs font-mono font-bold text-brand-lime uppercase tracking-widest">
                  COMMERCIAL &amp; RESIDENTIAL FEASIBILITY · {activeCity.toUpperCase()} HUB
                </span>
                <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white leading-tight">
                  Have a Commercial, Industrial, or PM Surya Ghar Residential Project in Mind?
                </h2>
                <p className="font-body text-sm md:text-base text-[#A3B3AA] max-w-xl leading-relaxed text-justify">
                  Our regional engineering desk in <strong className="text-white">{activeCity}</strong> ({cityData.office}) provides on-site shadow analysis, {cityData.discom} net-metering approvals, and custom DPR generation.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono text-[#A3B3AA]">
                  <span className="text-brand-lime font-bold">📍 {cityData.office}</span>
                  <span>📞 +91 72399 92778</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-brand-lime hover:bg-brand-limeHover text-[#17231D] font-heading font-bold text-xs uppercase tracking-wider transition-colors shadow-glow-lime text-center"
                >
                  Schedule Site Assessment
                </Link>
                <a
                  href="tel:+917239992778"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-brand-forest hover:bg-brand-forestLight text-white font-heading font-semibold text-xs uppercase tracking-wider transition-colors border border-brand-forest text-center"
                >
                  Call {activeCity} Engineering Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
