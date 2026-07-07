import { ArrowRight } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';

const dashboards = [
  {
    title: 'Benin LDN Dashboard',
    description:
      'Monitor Land Degradation Neutrality indicators, track progress towards SDG 15.3, and explore national-level data on land cover, land productivity, and soil organic carbon.',
    tag: 'LDN',
    tagColor: 'bg-primary/10 border-primary/20 text-primary',
    dotColor: 'bg-primary',
    href: '/dashboard/ldn',
    gradient: 'from-primary/5 to-primary/10',
    borderColor: 'border-primary/20',
    arrowColor: 'text-primary',
  },
  {
    title: 'PRAIS Dashboard for Benin',
    description:
      'Access the UNCCD PRAIS reporting dashboard to explore Benin\'s reporting data, national action programmes, and strategic framework indicators.',
    tag: 'PRAIS',
    tagColor: 'bg-accent/10 border-accent/20 text-accent-dark',
    dotColor: 'bg-accent',
    href: '/dashboard/prais',
    gradient: 'from-accent/5 to-accent/10',
    borderColor: 'border-accent/20',
    arrowColor: 'text-accent-dark',
  },
];

export default function Dashboard() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero banner */}
      <section className="bg-gradient-to-br from-primary to-secondary py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-white font-heading font-semibold text-sm tracking-wide">
                Dashboards
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Data at a Glance
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Dashboard cards */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dashboards.map((d, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <a
                  href={d.href}
                  className={`group block bg-white rounded-2xl border ${d.borderColor} shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden`}
                >
                  {/* Top accent bar */}
                  <div className={`h-1.5 bg-gradient-to-r ${d.gradient}`} />

                  <div className="p-6 sm:p-8">
                    {/* Tag */}
                    <div className="mb-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${d.tagColor} text-xs font-heading font-semibold tracking-widest uppercase`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${d.dotColor}`} />
                        {d.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-brown mb-3 group-hover:text-primary transition-colors">
                      {d.title}
                    </h2>

                    {/* Description */}
                    <p className="text-brown-light text-sm leading-relaxed mb-6">
                      {d.description}
                    </p>

                    {/* CTA */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-heading font-semibold text-sm ${d.arrowColor}`}
                      >
                        Open Dashboard
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 ${d.arrowColor} group-hover:translate-x-1 transition-transform`}
                      />
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}