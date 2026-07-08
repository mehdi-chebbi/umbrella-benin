import {
  MonitorCheck,
  MapPin,
  FileBarChart,
  Scale,
} from 'lucide-react';
import ScrollReveal from '../ui/ScrollReveal';

const platformPurposes = [
  {
    icon: MonitorCheck,
    text: 'Improve the accuracy and efficiency of land degradation monitoring and assessment;',
  },
  {
    icon: MapPin,
    text: 'Support land-use planning and sustainable land management practices;',
  },
  {
    icon: FileBarChart,
    text: 'Facilitate national and international reporting obligations, including those under the UNCCD;',
  },
  {
    icon: Scale,
    text: 'Strengthen decision-making processes aimed at achieving and maintaining LDN in Benin.',
  },
];

export default function AboutPlatformSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro block */}
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-primary font-heading font-semibold text-xs tracking-widest uppercase">
                About the Platform
              </span>
            </div>
            <p className="text-brown-light text-base sm:text-lg leading-relaxed">
              This platform was developed under the Umbrella Project, an initiative
              funded by the Global Environment Facility (GEF) and implemented by the
              United Nations Environment Programme (UNEP). It is dedicated to
              monitoring land degradation and tracking progress towards achieving Land
              Degradation Neutrality (LDN) in Benin.
            </p>
          </div>
        </ScrollReveal>

        {/* Two-column narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* Left — The Umbrella Project */}
          <ScrollReveal direction="left">
            <div className="relative">
              {/* Decorative accent bar */}
              <div className="absolute -left-3 top-0 w-1 h-full bg-gradient-to-b from-primary to-accent rounded-full" />
              <div className="pl-6">
                <h3 className="font-heading font-bold text-xl text-brown mb-4">
                  The Umbrella Project
                </h3>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  The Umbrella Project is a national initiative aimed at
                  strengthening the country's institutional and technical capacities
                  to support informed decision-making and effective implementation of
                  actions towards Land Degradation Neutrality (LDN). The project is
                  implemented by the Ministry of Living Environment and Transport, in
                  charge of Sustainable Development, with technical support from the
                  Sahara and Sahel Observatory (OSS).
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — Benin's Commitment */}
          <ScrollReveal direction="right">
            <div className="relative">
              <div className="absolute -left-3 top-0 w-1 h-full bg-gradient-to-b from-accent to-earth rounded-full" />
              <div className="pl-6">
                <h3 className="font-heading font-bold text-xl text-brown mb-4">
                  Benin's Commitment
                </h3>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Benin ratified the United Nations Convention to Combat
                  Desertification (UNCCD) on 29 August 1996 and has been a Party to
                  the Convention since it entered into force on 26 December 1996.
                  Since then, the Republic of Benin has demonstrated its commitment
                  to addressing land degradation through a range of government-led
                  programmes and projects supported by international partners,
                  including the GEF and UNDP. In line with the 2030 Agenda for
                  Sustainable Development and the UNCCD Strategic Framework
                  2018-2030, Benin has committed to achieving LDN as a key objective
                  for sustainable land management and environmental resilience.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Platform purpose — lead-in */}
        <ScrollReveal>
          <p className="text-brown-light text-base sm:text-lg leading-relaxed text-center max-w-4xl mx-auto mb-12">
            The Umbrella Project supports the establishment of this national
            platform to enhance the monitoring, assessment, and reporting of
            LDN-related indicators and to strengthen national capacities for
            evidence-based decision-making. The platform provides a range of tools
            and resources designed to:
          </p>
        </ScrollReveal>

        {/* Purpose cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {platformPurposes.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="flex items-start gap-4 bg-ivory rounded-xl p-5 border border-border/50 h-full">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-brown-light text-sm leading-relaxed pt-1.5">
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}