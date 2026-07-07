import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ScrollReveal from '../../components/ui/ScrollReveal';

const strategicObjectives = [
  {
    code: 'SO 1',
    label: 'Ecosystems',
    description:
      'Improve the condition of affected ecosystems, combat desertification/land degradation, promote sustainable land management, and contribute to Land Degradation Neutrality (LDN)',
    color: 'bg-primary',
    indicators: [
      'SO 1-1 – Trends in land cover (or land use/land cover)',
      'SO 1-2 – Trends in land productivity or land functioning',
      'SO 1-3 – Trends in above- and below-ground carbon stocks',
      'SO 1-4 – Proportion of degraded land over total land area (SDG Indicator 15.3.1)',
    ],
  },
  {
    code: 'SO 2',
    label: 'People',
    description:
      'Improve the living conditions of affected populations',
    color: 'bg-accent',
    indicators: [
      'SO 2-1 – Trends in the proportion of the population living below the relative poverty line or experiencing income inequality in affected areas',
      'SO 2-2 – Trends in access to safe drinking water in affected areas',
      'SO 2-3 – Trends in the proportion of the population exposed to land degradation, disaggregated by sex',
    ],
  },
  {
    code: 'SO 3',
    label: 'Drought',
    description:
      'Mitigate, adapt to, and manage the effects of drought to enhance resilience',
    color: 'bg-earth',
    indicators: [
      'SO 3-1 – Trends in the proportion of land affected by drought relative to the total land area',
      'SO 3-2 – Trends in the proportion of the population exposed to drought',
      'SO 3-3 – Trends in the degree of vulnerability to drought',
    ],
  },
  {
    code: 'SO 4',
    label: 'Global Environmental Benefits',
    description:
      'Generate global environmental benefits through the implementation of the Convention',
    color: 'bg-primary-dark',
    indicators: [
      'SO 4-1 – Trends in above- and below-ground carbon stocks',
      'SO 4-2 – Trends in the abundance and distribution of selected species',
      'SO 4-3 – Trends in the coverage of protected areas within Key Biodiversity Areas (KBAs)',
    ],
  },
  {
    code: 'SO 5',
    label: 'Resources & Partnerships',
    description:
      'Mobilize substantial and additional financial and non-financial resources to support the implementation of the Convention by building effective partnerships at the global and national levels',
    color: 'bg-brown',
    indicators: [
      'SO 5-1 – Bilateral and multilateral public resources',
      'SO 5-2 – Domestic public resources',
      'SO 5-3 – International and domestic private resources',
      'SO 5-4 – Technology transfer',
      'SO 5-5 – Future support for activities related to the implementation of the Convention',
    ],
  },
];

export default function LdnDashboard() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero banner */}
      <section className="bg-gradient-to-br from-primary to-secondary py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-white font-heading font-semibold text-sm tracking-wide">
                LDN Dashboard
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Benin LDN Dashboard
            </h1>
            <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto">
              Land Degradation and SDG Indicator 15.3.1
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-primary font-heading font-semibold text-xs tracking-widest uppercase">
                    Overview
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug mb-2">
                  LDN Dashboard in Benin
                </h2>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Analyze SDG Indicator 15.3.1, explore trends, and assess progress
                  towards achieving Land Degradation Neutrality (LDN) in Benin.
                </p>
              </div>

              {/* Body */}
              <div className="px-6 sm:px-10 py-6 space-y-5">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  The Dashboard provides interactive data visualization tools for
                  monitoring land degradation across Benin. It enables users to
                  explore, analyze, and interpret key indicators related to Land
                  Degradation Neutrality (LDN) and SDG Indicator 15.3.1.
                </p>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  It also offers access to thematic resources aligned with the five
                  Strategic Objectives (SOs) of the United Nations Convention to
                  Combat Desertification (UNCCD), providing a structured and relevant
                  framework for understanding land degradation dynamics and
                  supporting policy development.
                </p>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Through dynamic charts, comparison tools, and interactive
                  visualizations, the Dashboard supports evidence-based analysis and
                  facilitates informed decision-making at the local, regional, and
                  national levels.
                </p>
              </div>

              {/* Image placeholder */}
              <div className="px-6 sm:px-10 pb-8">
                <ImagePlaceholder />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Strategic Objectives */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug mb-4">
                Key Indicators Related to the Five UNCCD Strategic Objectives (SOs)
              </h2>
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-8 h-[2px] bg-accent/40" />
                <div className="w-12 h-[3px] bg-accent rounded-full" />
                <div className="w-8 h-[2px] bg-accent/40" />
              </div>
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                The Dashboard integrates a set of key indicators organized according
                to the UNCCD&apos;s Strategic Objectives (SOs). These indicators are
                used to monitor land degradation and support Land Degradation
                Neutrality (LDN) reporting:
              </p>
            </div>
          </ScrollReveal>

          {/* SO cards */}
          <div className="space-y-5">
            {strategicObjectives.map((so, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden">
                  {/* SO header bar */}
                  <div className={`${so.color} px-6 py-3 flex items-center gap-3`}>
                    <span className="bg-white/20 text-white px-2.5 py-0.5 rounded-md font-heading font-bold text-xs tracking-wider">
                      {so.code}
                    </span>
                    <span className="text-white font-heading font-semibold text-sm">
                      {so.label}
                    </span>
                  </div>

                  <div className="px-6 sm:px-8 py-5">
                    {/* Description */}
                    <p className="text-brown-light text-sm leading-relaxed mb-4">
                      {so.description}
                    </p>

                    {/* Indicators */}
                    <ul className="space-y-2.5">
                      {so.indicators.map((ind, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-primary" />
                          <p className="text-brown-light text-sm leading-relaxed">
                            {ind}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Closing paragraph */}
          <ScrollReveal>
            <p className="text-brown-light text-sm sm:text-base leading-relaxed text-center max-w-4xl mx-auto mt-12">
              These Strategic Objectives directly contribute to Sustainable
              Development Goal (SDG) Target 15.3, with a particular emphasis on
              achieving Land Degradation Neutrality (LDN), strengthening drought
              resilience, and mobilizing financial and technical resources to support
              sustainable land management and ecosystem restoration.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Back to Dashboard */}
      <section className="bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-primary font-heading font-semibold text-sm hover:gap-3 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}

function ImagePlaceholder() {
  return (
    <div className="w-full h-48 sm:h-56 rounded-xl bg-ivory-dark border-2 border-dashed border-border flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-border/40 flex items-center justify-center">
          <svg className="w-5 h-5 text-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
          </svg>
        </div>
        <span className="text-gray text-xs font-body">Image placeholder</span>
      </div>
    </div>
  );
}