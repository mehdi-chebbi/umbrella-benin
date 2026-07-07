import ScrollReveal from '../components/ui/ScrollReveal';
import { Map, Database, BarChart3, Layers, Download, Eye } from 'lucide-react';

const features = [
  {
    icon: Map,
    text: 'Interactive land degradation maps highlighting SDG Indicator 15.3.1;',
  },
  {
    icon: Database,
    text: 'Downloadable geospatial datasets at national and regional levels in GIS-compatible formats;',
  },
  {
    icon: BarChart3,
    text: 'Environmental, vegetation, land, and climate data resources and indicators designed to support ecosystem monitoring and improve understanding of environmental dynamics;',
  },
  {
    icon: Layers,
    text: 'Spatial and temporal query and analysis tools operating at multiple scales, from local to national levels.',
  },
];

const steps = [
  'Select an indicator or dataset',
  'Choose an area of interest (regions, governorates, districts, etc.)',
  'Adjust the time period',
  'Visualize results on the interactive map',
  'Compare thematic layers',
  'Generate statistics',
  'Download data or integrate it into your own analysis',
];

export default function Apercu() {
  return (
    <div className="pt-24 pb-16">
      {/* ── Hero banner ── */}
      <section className="bg-gradient-to-br from-primary to-secondary py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Explore Maps. Visualize Data.{' '}
              <span className="text-gold">Discover Insights.</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Introduction ── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-primary font-heading font-semibold text-xs tracking-widest uppercase">
                    Geoportal
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  About the Geoportal
                </h2>
              </div>

              {/* Body */}
              <div className="px-6 sm:px-10 py-6 space-y-5">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  The Geoportal provides access to interactive maps related to land
                  degradation in Benin. Through an intuitive interface, it offers
                  access to geospatial datasets, spatial indicators, and statistical
                  resources aligned with the strategic objectives of the United
                  Nations Convention to Combat Desertification (UNCCD).
                </p>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  As a geospatial component of the platform, the Geoportal
                  contributes to a better understanding of land degradation dynamics
                  while supporting analysis, planning, and informed decision-making.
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

      {/* ── Key Features ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug mb-4">
                Key features and capabilities of the Geoportal
              </h2>
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-8 h-[2px] bg-accent/40" />
                <div className="w-12 h-[3px] bg-accent rounded-full" />
                <div className="w-8 h-[2px] bg-accent/40" />
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="bg-ivory rounded-xl border border-border/50 p-6 h-full flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-brown-light text-sm sm:text-base leading-relaxed pt-1">
                      {item.text}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── What You Can Do ── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-accent-dark font-heading font-semibold text-xs tracking-widest uppercase">
                    How-To
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  What you can do with the Geoportal
                </h2>
              </div>

              {/* Intro */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Get started in just a few steps:
                </p>
              </div>

              {/* Steps */}
              <div className="px-6 sm:px-10 pb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {steps.map((step, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 bg-ivory rounded-lg p-4 border border-border/50"
                    >
                      <span className="shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-heading font-bold text-sm">
                        {i + 1}
                      </span>
                      <p className="text-brown-light text-sm leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Closing paragraph */}
              <div className="px-6 sm:px-10 py-6 border-t border-border/40">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  By combining interactive mapping, geospatial analysis, and
                  environmental data exploration, the Geoportal enables users to
                  monitor land degradation trends, assess environmental conditions,
                  and support evidence-based decision-making for sustainable land
                  management and Land Degradation Neutrality (LDN).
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