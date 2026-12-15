import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface MetaEntry {
  title: string;
  description: string;
  canonical: string;
}

const ROUTE_META: Record<string, MetaEntry> = {
  '/': {
    title: 'JaiKisaan Solar | Solar Panel Installation in India',
    description:
      'JaiKisaan Solar designs and installs rooftop solar, commercial plants across India. Get a free site survey and savings estimate today.',
    canonical: 'https://jaikisaansolar.com/',
  },
  '/about': {
    title: 'About JaiKisaan Solar | Precision Solar Engineering',
    description:
      'Meet Jai Kisaan Solar, an India-based solar company delivering precision-engineered rooftop, commercial and agricultural solar plants across India.',
    canonical: 'https://jaikisaansolar.com/about/',
  },
  '/services': {
    title: 'Solar Services | Rooftop, Commercial & Solar Pumps',
    description:
      'Explore Jai Kisaan Solar services: site survey, design, installation, net metering support and maintenance for home, business and farm solar systems.',
    canonical: 'https://jaikisaansolar.com/services/',
  },
  '/solutions': {
    title: 'Solar Services | Rooftop, Commercial & Solar Pumps',
    description:
      'Explore Jai Kisaan Solar services: site survey, design, installation, net metering support and maintenance for home, business and farm solar systems.',
    canonical: 'https://jaikisaansolar.com/services/',
  },
  '/services/residential-solar': {
    title: 'Rooftop Solar for Homes | JaiKisaan Solar',
    description:
      'Cut your home electricity bill with a rooftop solar system. Free site survey, subsidy guidance, net metering support and expert installation.',
    canonical: 'https://jaikisaansolar.com/services/residential-solar/',
  },
  '/services/commercial-industrial-solar': {
    title: 'Commercial & Industrial Solar Plants | JaiKisaan Solar',
    description:
      'Lower operating power costs with engineered rooftop and ground-mounted solar plants for factories, offices, schools, hospitals and warehouses.',
    canonical: 'https://jaikisaansolar.com/services/commercial-industrial-solar/',
  },
  '/services/solar-water-pump': {
    title: 'Solar Water Pumps for Farmers | JaiKisaan Solar',
    description:
      'Irrigate with free sunlight. Jai Kisaan Solar installs solar water pumps for farms with PM-KUSUM subsidy guidance and reliable after-sales service.',
    canonical: 'https://jaikisaansolar.com/services/solar-water-pump/',
  },
  '/projects': {
    title: 'Solar Projects & Case Studies | JaiKisaan Solar',
    description:
      'See completed JaiKisaan Solar installations across homes, farms and businesses, with system size, location and real savings achieved.',
    canonical: 'https://jaikisaansolar.com/projects/',
  },
  '/solar-subsidy': {
    title: 'Solar Subsidy Guide: PM Surya Ghar & PM-KUSUM',
    description:
      'Check eligibility, subsidy amounts and the step-by-step process for PM Surya Ghar and PM-KUSUM, and how JaiKisaan Solar helps you apply.',
    canonical: 'https://jaikisaansolar.com/solar-subsidy/',
  },
  '/solar-calculator': {
    title: 'Solar Savings Calculator | System Size & Cost',
    description:
      "Estimate the solar system size, cost, subsidy and monthly bill savings for your home or business with JaiKisaan Solar's free calculator.",
    canonical: 'https://jaikisaansolar.com/solar-calculator/',
  },
  '/calculator': {
    title: 'Solar Savings Calculator | System Size & Cost',
    description:
      "Estimate the solar system size, cost, subsidy and monthly bill savings for your home or business with JaiKisaan Solar's free calculator.",
    canonical: 'https://jaikisaansolar.com/solar-calculator/',
  },
  '/locations': {
    title: 'Solar Installation Locations | Rajasthan, MP, UP & More',
    description:
      'Jai Kisaan Solar installs rooftop, commercial and agricultural solar in Rajasthan, Madhya Pradesh, Uttar Pradesh, Punjab, Telangana and Delhi.',
    canonical: 'https://jaikisaansolar.com/locations/',
  },
  '/locations/rajasthan': {
    title: 'Solar Panel Installation in Rajasthan | JaiKisaan Solar',
    description:
      "Rajasthan gets some of India's best sunshine. Get rooftop and farm solar with net metering and subsidy support from JaiKisaan Solar. Free survey.",
    canonical: 'https://jaikisaansolar.com/locations/rajasthan/',
  },
  '/locations/rajasthan/jaipur': {
    title: 'Solar Panel Installation in Jaipur | JaiKisaan Solar',
    description:
      'Looking for solar in Jaipur? JaiKisaan Solar installs rooftop systems for homes and businesses with free site survey, net metering and subsidy help.',
    canonical: 'https://jaikisaansolar.com/locations/rajasthan/jaipur/',
  },
  '/locations/madhya-pradesh': {
    title: 'Solar Panel Installation in Madhya Pradesh | JaiKisaan',
    description:
      'Go solar in Madhya Pradesh with Jai Kisaan Solar: rooftop systems & commercial plants, plus net metering and subsidy guidance.',
    canonical: 'https://jaikisaansolar.com/locations/madhya-pradesh/',
  },
  '/locations/uttar-pradesh': {
    title: 'Solar Panel Installation in Uttar Pradesh | JaiKisaan',
    description:
      'Jai Kisaan Solar installs rooftop, commercial and agricultural solar across Uttar Pradesh with net metering paperwork and subsidy support. Free quote.',
    canonical: 'https://jaikisaansolar.com/locations/uttar-pradesh/',
  },
  '/locations/punjab': {
    title: 'Solar Panel Installation in Punjab | JaiKisaan Solar',
    description:
      'Cut power bills in Punjab with rooftop solar and solar pumps from Jai Kisaan Solar. Free site survey, net metering support and subsidy guidance.',
    canonical: 'https://jaikisaansolar.com/locations/punjab/',
  },
  '/locations/telangana': {
    title: 'Solar Panel Installation in Telangana | JaiKisaan Solar',
    description:
      'Switch to solar in Telangana with Jai Kisaan Solar: home rooftop, commercial plants and farm pumps, with net metering and subsidy help.',
    canonical: 'https://jaikisaansolar.com/locations/telangana/',
  },
  '/locations/delhi': {
    title: 'Solar Panel Installation in Delhi NCR | JaiKisaan Solar',
    description:
      'Rooftop solar for Delhi NCR homes, societies and businesses. JaiKisaan Solar handles survey, design, installation and net metering approval.',
    canonical: 'https://jaikisaansolar.com/locations/delhi/',
  },
  '/blog': {
    title: 'Solar Blog | Guides, Costs & Subsidy Updates',
    description:
      'Practical solar guides from Jai Kisaan Solar: system costs, subsidy updates, net metering, maintenance tips and how to choose the right installer.',
    canonical: 'https://jaikisaansolar.com/blog/',
  },
  '/faq': {
    title: 'Solar FAQs | Cost, Subsidy, Net Metering & Upkeep',
    description:
      "Clear answers to common solar questions: cost, subsidy, net metering, maintenance and warranty. Answered by Jai Kisaan Solar's engineers.",
    canonical: 'https://jaikisaansolar.com/faq/',
  },
  '/faqs': {
    title: 'Solar FAQs | Cost, Subsidy, Net Metering & Upkeep',
    description:
      "Clear answers to common solar questions: cost, subsidy, net metering, maintenance and warranty. Answered by Jai Kisaan Solar's engineers.",
    canonical: 'https://jaikisaansolar.com/faq/',
  },
  '/contact': {
    title: 'Contact JaiKisaan Solar | Get a Free Solar Quote',
    description:
      'Talk to Jai Kisaan Solar for a free site survey and solar quote. Call, WhatsApp or send an enquiry, and our team will respond quickly.',
    canonical: 'https://jaikisaansolar.com/contact/',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | JaiKisaan Solar',
    description:
      'How JaiKisaan Solar collects, uses and protects your personal information when you use our website or request a solar quote.',
    canonical: 'https://jaikisaansolar.com/privacy-policy/',
  },
  '/privacy': {
    title: 'Privacy Policy | JaiKisaan Solar',
    description:
      'How JaiKisaan Solar collects, uses and protects your personal information when you use our website or request a solar quote.',
    canonical: 'https://jaikisaansolar.com/privacy-policy/',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | JaiKisaan Solar',
    description:
      'Read the terms and conditions for using the JaiKisaan Solar website and services.',
    canonical: 'https://jaikisaansolar.com/terms-and-conditions/',
  },
  '/terms': {
    title: 'Terms & Conditions | JaiKisaan Solar',
    description:
      'Read the terms and conditions for using the JaiKisaan Solar website and services.',
    canonical: 'https://jaikisaansolar.com/terms-and-conditions/',
  },
  '/founder': {
    title: "Founder's Message | JaiKisaan Solar (SunScope Group)",
    description:
      'Vision and leadership message from Sanjeev Kumar, Founder & CEO of SunScope Group of Companies and JaiKisaan Solar.',
    canonical: 'https://jaikisaansolar.com/founder/',
  },
  '/partners': {
    title: 'Our Partners | JaiKisaan Solar Ecosystem',
    description:
      'Discover SunScope Group partner capabilities across solar EPC engineering, digital customer aggregation, and technology infrastructure.',
    canonical: 'https://jaikisaansolar.com/partners/',
  },
  '/investors': {
    title: 'Investor Relations & Green Finance | JaiKisaan Solar',
    description:
      'Overview of green finance initiatives, investor resources, and distributed renewable infrastructure across India.',
    canonical: 'https://jaikisaansolar.com/investors/',
  },
  '/careers': {
    title: 'Careers & Solar Engineering Roles | JaiKisaan Solar',
    description:
      'Explore engineering, project execution, and solar growth opportunities with JaiKisaan Solar across India.',
    canonical: 'https://jaikisaansolar.com/careers/',
  },
};

function upsertMetaTag(name: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const SeoMeta: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const entry = ROUTE_META[normalized] || ROUTE_META['/'];
    document.title = entry.title;
    upsertMetaTag('description', entry.description);
    upsertCanonical(entry.canonical);

    if (typeof window.gtag === 'function') {
      window.gtag('config', 'G-KZ30P08HR2', {
        page_path: pathname,
        page_title: entry.title,
      });
    }
  }, [pathname]);

  return null;
};

export default SeoMeta;
