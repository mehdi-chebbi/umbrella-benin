import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ScrollReveal from '../../components/ui/ScrollReveal';

const soSections = [
  {
    code: 'SO 1',
    title: 'To improve the condition of affected ecosystems, combat desertification/land degradation, promote sustainable land management, and contribute to land degradation neutrality.',
    color: 'bg-primary',
    hasSubIndicators: true,
    subIndicators: [
      'SO 1-1 - Trends in land cover',
      'SO 1-2 - Trends in land productivity or functioning of the land',
      'SO 1-3 - Trends in carbon stocks above and below ground',
      'SO 1-4 - Proportion of land that is degraded over total land area (Sustainable Development Goal indicator 15.3.1)',
    ],
  },
  {
    code: 'SO 2',
    title: 'To improve the living conditions of affected populations',
    color: 'bg-accent',
    hasSubIndicators: false,
    subIndicators: [],
  },
  {
    code: 'SO 3',
    title: 'To mitigate, adapt to, and manage the effects of drought to enhance the resilience of vulnerable populations and ecosystems.',
    color: 'bg-earth',
    hasSubIndicators: false,
    subIndicators: [],
  },
  {
    code: 'SO 4',
    title: 'To generate global environmental benefits through effective implementation of the UNCCD.',
    color: 'bg-primary-dark',
    hasSubIndicators: false,
    subIndicators: [],
  },
  {
    code: 'SO 5',
    title: 'To mobilize substantial and additional financial and non-financial resources to support the implementation of the Convention by building effective partnerships at global and national levels.',
    color: 'bg-brown',
    hasSubIndicators: false,
    subIndicators: [],
  },
];

export default function PraisDashboard() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero banner */}
      <section className="bg-gradient-to-br from-accent-dark to-secondary py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span className="text-white font-heading font-semibold text-sm tracking-wide">
                PRAIS
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              PRAIS Dashboard for Benin
            </h1>
            <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto">
              UNCCD Reporting and Strategic Objective Indicators
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              <div className="px-6 sm:px-10 pt-8 pb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-accent-dark font-heading font-semibold text-xs tracking-widest uppercase">
                    PRAIS4
                  </span>
                </div>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  The Umbrella Project supports Parties in strengthening their
                  national institutions and technical capacities to ensure the
                  effective and timely preparation and submission of national reports
                  to the United Nations Convention to Combat Desertification (UNCCD).
                  To this end, the project provides technical support to UNCCD
                  national focal points by equipping them with the tools necessary
                  for data collection and the submission of national reports through
                  the Performance Review and Assessment of Implementation System
                  (PRAIS) reporting platform.
                </p>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed mt-5">
                  Presented below are some key highlights related to Strategic
                  Objectives (SO) 1 to 5, submitted by Benin to the United Nations
                  Convention to Combat Desertification (UNCCD) through the PRAIS4
                  platform.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SO Sections */}
      <section className="py-8 md:py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {soSections.map((so, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden">
                {/* SO header bar */}
                <div className={`${so.color} px-6 py-3 flex items-center gap-3`}>
                  <span className="bg-white/20 text-white px-2.5 py-0.5 rounded-md font-heading font-bold text-xs tracking-wider">
                    {so.code}
                  </span>
                </div>

                <div className="px-6 sm:px-8 py-6">
                  <p className="text-brown font-heading font-semibold text-sm sm:text-base leading-relaxed mb-6">
                    {so.title}
                  </p>

                  {/* SO 1 has sub-indicators */}
                  {so.hasSubIndicators ? (
                    <div className="space-y-6">
                      {so.subIndicators.map((sub, j) => (
                        <div key={j}>
                          <p className="text-brown font-heading font-semibold text-sm mb-3">
                            {sub}
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Stat placeholder */}
                            <div className="bg-white rounded-xl border border-border/50 p-6 flex flex-col items-center justify-center min-h-[180px]">
                              <div className="w-10 h-10 rounded-full bg-border/30 flex items-center justify-center mb-3">
                                <svg className="w-5 h-5 text-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                                </svg>
                              </div>
                              <span className="text-gray text-xs font-body">Ajouter stat</span>
                            </div>
                            {/* Graph placeholder */}
                            <div className="bg-white rounded-xl border border-border/50 p-6 flex flex-col items-center justify-center min-h-[180px]">
                              <div className="w-10 h-10 rounded-full bg-border/30 flex items-center justify-center mb-3">
                                <svg className="w-5 h-5 text-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                                </svg>
                              </div>
                              <span className="text-gray text-xs font-body">Ajouter graphique</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* SO 2-5: single stat + graph placeholder */
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl border border-border/50 p-6 flex flex-col items-center justify-center min-h-[180px]">
                        <div className="w-10 h-10 rounded-full bg-border/30 flex items-center justify-center mb-3">
                          <svg className="w-5 h-5 text-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                          </svg>
                        </div>
                        <span className="text-gray text-xs font-body">Ajouter stat</span>
                      </div>
                      <div className="bg-white rounded-xl border border-border/50 p-6 flex flex-col items-center justify-center min-h-[180px]">
                        <div className="w-10 h-10 rounded-full bg-border/30 flex items-center justify-center mb-3">
                          <svg className="w-5 h-5 text-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                          </svg>
                        </div>
                        <span className="text-gray text-xs font-body">Ajouter graphique</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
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