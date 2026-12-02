import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Sun,
  Train,
  Gauge,
  Droplets,
  ShieldAlert,
  Building2,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Scale,
  ClipboardCheck,
  Landmark,
} from 'lucide-react';

type GuideTab = 'overview' | 'invest' | 'risks' | 'faqs';

const PROJECT_AREAS = [
  {
    icon: Sun,
    area: 'Renewable energy',
    examples: 'Solar, wind, small hydro and other eligible renewable-energy projects.',
  },
  {
    icon: Train,
    area: 'Clean transportation',
    examples: 'Electric public transport, low-emission mobility and related infrastructure.',
  },
  {
    icon: Gauge,
    area: 'Energy efficiency',
    examples: 'Projects that reduce energy use in buildings, industry and infrastructure.',
  },
  {
    icon: Droplets,
    area: 'Sustainable water and wastewater',
    examples: 'Water efficiency, treatment, recycling and conservation projects.',
  },
  {
    icon: ShieldAlert,
    area: 'Pollution prevention and control',
    examples: 'Waste reduction, recycling, remediation and cleaner production.',
  },
  {
    icon: Building2,
    area: 'Green buildings and land use',
    examples: 'Eligible buildings, sustainable agriculture, forestry and biodiversity projects.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Issuance',
    desc: 'The issuer prepares the bond terms, identifies eligible projects and makes the offer available to investors.',
  },
  {
    step: '02',
    title: 'Investment',
    desc: 'Investors apply for or purchase the bond through the relevant issue or market channel.',
  },
  {
    step: '03',
    title: 'Allocation',
    desc: 'The issuer allocates the proceeds to eligible green projects, as described in its framework and disclosures.',
  },
  {
    step: '04',
    title: 'Reporting',
    desc: 'The issuer may provide updates on allocation of funds and, where applicable, the environmental impact achieved.',
  },
  {
    step: '05',
    title: 'Interest and repayment',
    desc: 'Payments and repayment follow the bond’s contractual terms.',
  },
];

const INDIA_CHANNELS = [
  {
    title: 'Primary issue',
    desc: 'Apply when a new bond is offered to the public or eligible investors. Read the offer document and follow the application process stated by the issuer or arranger.',
  },
  {
    title: 'Stock exchange / secondary market',
    desc: 'Where a bond is listed and trading is available, it may be bought or sold through a registered broker using the required demat and trading arrangements.',
  },
  {
    title: 'Government securities route',
    desc: 'Sovereign Green Bonds issued by the Government of India may be available through the applicable government securities distribution channels. Retail investors can check RBI Retail Direct and the issue-specific instructions.',
  },
  {
    title: 'Funds',
    desc: 'Some mutual funds or other investment products may invest in green bonds or broader sustainable debt securities. This is an indirect investment; review the scheme documents, portfolio and risks.',
  },
];

const BENEFITS = [
  {
    title: 'Interest or other contractual returns',
    desc: 'A bond may provide periodic interest or another payment structure, as specified in its terms.',
  },
  {
    title: 'Defined maturity',
    desc: 'Many bonds specify a maturity date and repayment terms, which can help investors plan cash flows.',
  },
  {
    title: 'Portfolio diversification',
    desc: 'Green bonds can add another type of debt security to a diversified investment portfolio.',
  },
  {
    title: 'Environmental contribution',
    desc: 'Investment proceeds are intended to support eligible projects with environmental objectives.',
  },
  {
    title: 'Transparency and reporting',
    desc: 'Many green bond frameworks include allocation and impact reporting, helping investors understand how proceeds are used.',
  },
];

const RISKS = [
  {
    title: 'Credit risk',
    desc: 'The issuer may fail to pay interest or repay principal on time.',
  },
  {
    title: 'Interest-rate risk',
    desc: 'A bond’s market value may fall when market interest rates rise.',
  },
  {
    title: 'Liquidity risk',
    desc: 'A listed bond may not have enough buyers or sellers; selling before maturity may be difficult or may involve a loss.',
  },
  {
    title: 'Inflation risk',
    desc: 'Inflation can reduce the purchasing power of future interest and principal payments.',
  },
  {
    title: 'Project and greenwashing risk',
    desc: 'A project may not deliver the expected environmental outcome. Review the issuer’s green bond framework, eligible-use criteria, external review (if any), and reporting.',
  },
  {
    title: 'Concentration risk',
    desc: 'Investing too much in one issuer, sector or maturity can increase portfolio risk.',
  },
];

const CHECKLIST = [
  'Read the offer document, information memorandum or scheme documents carefully.',
  'Check the issuer’s credit rating, financial position and repayment capacity. A rating is an opinion, not a guarantee.',
  'Understand the coupon / interest rate, payment frequency, maturity date and redemption terms.',
  'Check whether the bond is secured or unsecured and understand the ranking of your claim.',
  'Review the green bond framework, eligible project categories and how proceeds will be tracked.',
  'Look for allocation reports, impact reports and any independent external review.',
  'Check fees, taxation, minimum investment, lock-in (if any), liquidity and settlement arrangements.',
  'Invest only an amount consistent with your financial goals, time horizon and risk tolerance.',
];

const MOVE_FORWARD_STEPS = [
  {
    step: 'Step 1',
    title: 'Define your objective',
    desc: 'Decide whether you seek income, capital preservation, diversification or environmental exposure.',
  },
  {
    step: 'Step 2',
    title: 'Set your time horizon',
    desc: 'Match the bond’s maturity and liquidity to when you may need the money.',
  },
  {
    step: 'Step 3',
    title: 'Compare issuers and terms',
    desc: 'Evaluate credit quality, yield, interest payments, maturity, security and tradability.',
  },
  {
    step: 'Step 4',
    title: 'Verify the green credentials',
    desc: 'Read the framework and disclosures; check how proceeds are allocated and how impact is reported.',
  },
  {
    step: 'Step 5',
    title: 'Use an authorised channel',
    desc: 'Apply through the channel specified for the issue or trade through a registered intermediary where permitted.',
  },
  {
    step: 'Step 6',
    title: 'Monitor your investment',
    desc: 'Track issuer announcements, interest payments, credit developments and green allocation / impact reports.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Purpose of proceeds',
    green: 'Earmarked for eligible green projects under the bond framework.',
    conventional: 'Generally used for the issuer’s stated general or specific financing needs.',
  },
  {
    feature: 'Financial structure',
    green: 'May pay interest and repay principal under its terms.',
    conventional: 'May pay interest and repay principal under its terms.',
  },
  {
    feature: 'Key investor checks',
    green: 'Issuer credit risk plus green framework, allocation and impact disclosures.',
    conventional: 'Issuer credit risk, use of proceeds where relevant, and bond terms.',
  },
];

const BOND_FAQS = [
  {
    q: 'Are Green Bonds safe?',
    a: 'No investment is completely risk-free. The level of risk depends on the issuer, bond structure, credit quality, interest-rate movements and liquidity.',
  },
  {
    q: 'Do Green Bonds guarantee fixed returns?',
    a: 'Only where the bond terms specify a fixed coupon or payment. Returns are subject to the issuer meeting its obligations; market prices can fluctuate.',
  },
  {
    q: 'Can I sell a Green Bond before maturity?',
    a: 'Possibly, if it is tradable and there is a willing buyer. The sale price may be higher or lower than the purchase price.',
  },
  {
    q: 'Are Green Bonds only for large investors?',
    a: 'Not necessarily. Some issues are open to retail investors, while others may be restricted to institutional or other eligible investors.',
  },
  {
    q: 'Do Green Bonds provide tax benefits?',
    a: 'Not automatically. Tax treatment depends on the specific instrument and prevailing tax law. Check the issue documents and consult a qualified tax adviser.',
  },
];

const GreenBondsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GuideTab>('overview');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleChecklist = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="green-bonds" className="bg-white py-20 md:py-28 border-b border-[#E8EAE3]">
      <div className="max-w-[1248px] mx-auto px-6">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="text-xs font-mono font-semibold text-[#4B6D00] uppercase tracking-widest flex items-center gap-2">
              <Leaf size={13} className="text-[#4B6D00]" />
              GREEN BONDS · FINANCE WITH PURPOSE · GENERAL INVESTOR GUIDE
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1A1C19] mt-2 leading-tight">
              A Practical Guide to Understanding, Investing &amp; Evaluating Green Bonds
            </h2>
            <p className="font-body text-sm sm:text-base text-[#3F4942] mt-3 leading-relaxed">
              Green bonds help channel capital towards projects designed to deliver environmental benefits, while offering investors a debt-investment opportunity.
            </p>
          </div>

          <Link
            to="/investors"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-brand-forest hover:bg-brand-forestLight text-white font-heading font-semibold text-xs uppercase tracking-wider transition-colors shadow-card w-fit flex-shrink-0"
          >
            Investor Relations <ArrowRight size={14} />
          </Link>
        </div>

        {/* What Is a Green Bond Highlight Band */}
        <div className="rounded-3xl bg-[#F9FAF4] border border-[#E8EAE3] p-6 sm:p-8 md:p-10 mb-10 shadow-card">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="text-[11px] font-mono font-bold text-[#4B6D00] uppercase tracking-widest">
                WHAT IS A GREEN BOND?
              </span>
              <p className="font-body text-sm sm:text-base text-[#1A1C19] leading-relaxed">
                A green bond is a type of debt instrument issued by a government, company, bank or other eligible organisation to raise money for projects that are intended to provide environmental benefits. The money raised is committed to eligible green projects, such as renewable energy, clean transportation, energy efficiency, sustainable water management and pollution prevention.
              </p>
              <p className="font-body text-xs sm:text-sm text-[#3F4942] leading-relaxed">
                <strong>In simple terms:</strong> an investor lends money to the bond issuer. The issuer agrees to pay interest, if applicable, and repay the principal according to the bond’s terms. The funds raised are earmarked for eligible green purposes.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#17231D] text-white p-6 border border-[#2B4234] flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-brand-lime uppercase tracking-wider">
                <AlertTriangle size={14} />
                KEY PRINCIPLE
              </div>
              <p className="font-body text-xs sm:text-sm text-[#C8D9CF] leading-relaxed">
                Green bonds are still bonds: their financial terms and risks depend on the issuer, structure and offering documents. The word &ldquo;green&rdquo; does not by itself mean that an investment is risk-free, government-guaranteed or more profitable.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Guide Navigation Tabs */}
        <div className="flex gap-2 mb-8 pb-3 border-b border-[#E8EAE3] overflow-x-auto no-scrollbar md:flex-wrap">
          {[
            { id: 'overview', label: '1, 2 & 4 · Sectors, Process & Benefits' },
            { id: 'invest', label: '3, 6 & 7 · Investing in India, Checklist & Steps' },
            { id: 'risks', label: '5 & 8 · Risks & Bond Comparison' },
            { id: 'faqs', label: '9 · Investor FAQs & Takeaway' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as GuideTab)}
              className={`px-4 py-2.5 rounded-xl text-xs font-heading font-semibold transition-all border whitespace-nowrap flex-shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#17231D] text-brand-lime border-[#17231D] shadow-card'
                  : 'bg-[#F9FAF4] text-[#3F4942] border-[#E8EAE3] hover:border-brand-forest'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Overview — 1. Use of Proceeds, 2. How It Works, 4. Benefits */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-10">
            {/* 1. Where Proceeds Can Be Used */}
            <div>
              <h3 className="font-heading font-bold text-xl text-[#1A1C19] mb-4">
                1. Where can Green Bond proceeds be used?
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {PROJECT_AREAS.map(({ icon: Icon, area, examples }) => (
                  <div
                    key={area}
                    className="p-6 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3] flex flex-col gap-3 hover:border-brand-forest transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-forest/10 text-brand-forest flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <h4 className="font-heading font-bold text-base text-[#1A1C19]">{area}</h4>
                    <p className="font-body text-xs sm:text-sm text-[#3F4942] leading-relaxed">{examples}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. How Do Green Bonds Work */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#F9FAF4] border border-[#E8EAE3]">
              <div className="max-w-3xl mb-6">
                <h3 className="font-heading font-bold text-xl text-[#1A1C19]">
                  2. How do Green Bonds work?
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#3F4942] mt-1.5 leading-relaxed">
                  The issuer raises funds from investors and commits to use the proceeds for specified eligible green projects. Depending on the bond, investors may receive periodic interest payments or a return structured in another way. At maturity, the issuer repays principal in accordance with the terms.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-5 rounded-2xl bg-white border border-[#E8EAE3] flex flex-col gap-2"
                  >
                    <span className="text-xs font-mono font-bold text-brand-forest">STEP {item.step}</span>
                    <h4 className="font-heading font-bold text-sm text-[#1A1C19]">{item.title}</h4>
                    <p className="font-body text-xs text-[#3F4942] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Potential Benefits */}
            <div>
              <h3 className="font-heading font-bold text-xl text-[#1A1C19] mb-4">
                4. Potential benefits of Green Bonds
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {BENEFITS.map((b) => (
                  <div
                    key={b.title}
                    className="p-5 rounded-2xl bg-[#17231D] text-white border border-[#2B4234] flex flex-col gap-2"
                  >
                    <CheckCircle size={16} className="text-brand-lime" />
                    <h4 className="font-heading font-bold text-sm text-white leading-snug">{b.title}</h4>
                    <p className="font-body text-xs text-[#A3B3AA] leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Investing in India (3), Checklist (6), Action Plan (7) */}
        {activeTab === 'invest' && (
          <div className="flex flex-col gap-10">
            {/* 3. How Can An Investor Invest in Green Bonds */}
            <div>
              <div className="max-w-3xl mb-5">
                <h3 className="font-heading font-bold text-xl text-[#1A1C19]">
                  3. How can an investor invest in Green Bonds?
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#3F4942] mt-1.5 leading-relaxed">
                  The routes available depend on the specific bond, investor eligibility, issue size and applicable regulations. In India, investors may encounter the following channels:
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {INDIA_CHANNELS.map((ch) => (
                  <div
                    key={ch.title}
                    className="p-6 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3] flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <Landmark size={16} className="text-brand-forest flex-shrink-0" />
                      <h4 className="font-heading font-bold text-base text-[#1A1C19]">{ch.title}</h4>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-[#3F4942] leading-relaxed">{ch.desc}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs font-mono text-[#4B6D00] bg-[#F3F4EE] px-4 py-3 rounded-xl border border-[#E8EAE3]">
                Before investing, confirm that the particular bond is open for subscription or available for trading. Do not assume every green bond is available to every investor or through every platform.
              </p>
            </div>

            {/* 6. Practical Checklist */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#F9FAF4] border border-[#E8EAE3]">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardCheck size={18} className="text-brand-forest" />
                <h3 className="font-heading font-bold text-xl text-[#1A1C19]">
                  6. A practical checklist before investing
                </h3>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {CHECKLIST.map((item, idx) => {
                  const checked = !!checkedItems[idx];
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleChecklist(idx)}
                      className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                        checked
                          ? 'bg-[#E8F5E9] border-brand-forest text-[#17231D]'
                          : 'bg-white border-[#E8EAE3] text-[#3F4942] hover:border-brand-forest/50'
                      }`}
                    >
                      <CheckCircle
                        size={16}
                        className={`flex-shrink-0 mt-0.5 ${checked ? 'text-brand-forest' : 'text-[#9BA39B]'}`}
                      />
                      <span className="font-body text-xs sm:text-sm leading-relaxed">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 7. How to Move Forward */}
            <div>
              <div className="max-w-3xl mb-5">
                <h3 className="font-heading font-bold text-xl text-[#1A1C19]">
                  7. How to move forward
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#3F4942] mt-1.5">
                  A sensible approach is to start with learning and due diligence rather than choosing a bond solely because it carries a green label.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOVE_FORWARD_STEPS.map((s) => (
                  <div key={s.step} className="p-5 rounded-2xl bg-white border border-[#E8EAE3] shadow-card flex flex-col gap-1.5">
                    <span className="text-[11px] font-mono font-bold text-[#4B6D00] uppercase">{s.step}</span>
                    <h4 className="font-heading font-bold text-sm text-[#1A1C19]">{s.title}</h4>
                    <p className="font-body text-xs text-[#3F4942] leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Risks (5) & Green vs Conventional Bonds (8) */}
        {activeTab === 'risks' && (
          <div className="flex flex-col gap-10">
            {/* 5. Risks */}
            <div>
              <div className="max-w-3xl mb-5">
                <h3 className="font-heading font-bold text-xl text-[#1A1C19]">
                  5. Risks and important considerations
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#3F4942] mt-1.5">
                  Green bonds carry risks similar to other bonds. Investors should understand these before committing money:
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {RISKS.map((r) => (
                  <div
                    key={r.title}
                    className="p-6 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3] flex flex-col gap-2"
                  >
                    <h4 className="font-heading font-bold text-base text-[#1A1C19]">{r.title}</h4>
                    <p className="font-body text-xs sm:text-sm text-[#3F4942] leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-5 rounded-2xl bg-[#17231D] text-white border border-[#2B4234] flex items-start gap-3">
                <AlertTriangle size={18} className="text-brand-lime flex-shrink-0 mt-0.5" />
                <p className="font-body text-xs sm:text-sm text-[#C8D9CF] leading-relaxed">
                  <strong className="text-brand-lime">Important:</strong> Green bonds are not automatically risk-free, tax-free, government-backed or eligible for any special tax benefit. These features, if any, must be confirmed from the specific issue documents and applicable law.
                </p>
              </div>
            </div>

            {/* 8. Green Bonds vs Conventional Bonds */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Scale size={18} className="text-brand-forest" />
                <h3 className="font-heading font-bold text-xl text-[#1A1C19]">
                  8. Green Bonds vs. conventional bonds
                </h3>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-[#E8EAE3]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#17231D] text-white font-heading text-xs uppercase tracking-wider">
                      <th className="p-4 border-b border-[#2B4234]">Feature</th>
                      <th className="p-4 border-b border-[#2B4234] text-brand-lime">Green bond</th>
                      <th className="p-4 border-b border-[#2B4234]">Conventional bond</th>
                    </tr>
                  </thead>
                  <tbody className="font-body text-xs sm:text-sm">
                    {COMPARISON_ROWS.map((row, i) => (
                      <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-[#F9FAF4]'}>
                        <td className="p-4 font-heading font-bold text-[#1A1C19] border-b border-[#E8EAE3]">
                          {row.feature}
                        </td>
                        <td className="p-4 text-[#1A1C19] border-b border-[#E8EAE3] bg-brand-forest/[0.03]">
                          {row.green}
                        </td>
                        <td className="p-4 text-[#3F4942] border-b border-[#E8EAE3]">
                          {row.conventional}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs font-body text-[#3F4942]">
                The main distinction is the intended use and tracking of proceeds. A green bond is not necessarily financially safer or higher-yielding than a conventional bond from the same issuer.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: FAQs (9) & Final Thought */}
        {activeTab === 'faqs' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <h3 className="font-heading font-bold text-xl text-[#1A1C19] mb-2">
                9. Frequently asked questions
              </h3>
              {BOND_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl border border-[#E8EAE3] bg-[#F9FAF4] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full p-5 flex items-center justify-between gap-4 text-left font-heading font-bold text-sm sm:text-base text-[#1A1C19] hover:bg-white/60 transition-colors"
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <ChevronUp size={18} className="text-brand-forest flex-shrink-0" />
                      ) : (
                        <ChevronDown size={18} className="text-[#6E776F] flex-shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 font-body text-xs sm:text-sm text-[#3F4942] leading-relaxed border-t border-[#E8EAE3]/70 pt-3 bg-white">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#17231D] text-white p-8 border border-[#2B4234] flex flex-col gap-4">
              <span className="text-xs font-mono font-bold text-brand-lime uppercase tracking-widest">
                A FINAL THOUGHT
              </span>
              <h4 className="font-heading font-extrabold text-2xl text-white leading-snug">
                Balancing financial suitability &amp; credible environmental reporting.
              </h4>
              <p className="font-body text-sm text-[#C8D9CF] leading-relaxed">
                Green bonds connect the debt capital market with environmental objectives. For investors, they can offer a way to participate in financing projects intended to support a more sustainable economy.
              </p>
              <p className="font-body text-xs text-[#A3B3AA] leading-relaxed">
                The right investment decision should balance financial suitability, issuer quality, clear disclosures and credible environmental reporting.
              </p>
              <div className="pt-3 border-t border-white/10">
                <Link
                  to="/investors"
                  className="inline-flex items-center gap-2 text-xs font-heading font-bold text-brand-lime hover:underline"
                >
                  Explore Jai Kisaan Solar Investor Relations →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Always-Visible Disclaimer Footer */}
        <div className="mt-10 p-5 rounded-2xl bg-[#F9FAF4] border border-[#E8EAE3] text-[11px] sm:text-xs font-body text-[#4E564F] leading-relaxed">
          <strong className="text-[#1A1C19] font-heading">Disclaimer:</strong> This guide is for general educational and informational purposes only. It is not investment, legal, tax or financial advice, and it is not an offer or solicitation to buy or sell any security. Availability, eligibility, regulations and tax treatment may change. Before investing, read the latest issue documents and consult a SEBI-registered investment adviser or other appropriately qualified professional.
        </div>
      </div>
    </section>
  );
};

export default GreenBondsSection;
