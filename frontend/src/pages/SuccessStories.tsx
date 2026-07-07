import ScrollReveal from '../components/ui/ScrollReveal';
import {
  TreePine,
  Sprout,
  ShieldCheck,
  Droplets,
  Bird,
  Sun,
  Users,
  HandCoins,
  FileCheck,
  Target,
  Globe,
  Megaphone,
  Heart,
  Lightbulb,
  BarChart3,
  CheckCircle,
} from 'lucide-react';

/* ────────────────────────────────────────────────
   DATA — Key Actions
   ──────────────────────────────────────────────── */

const actions = [
  {
    icon: TreePine,
    title: 'Restoration of degraded landscapes',
    points: [
      'Restore 1.25 million hectares of degraded land through reforestation, assisted natural regeneration, agroforestry, and forest landscape restoration.',
      'Rehabilitate degraded agricultural lands, forests, savannas, watersheds, and wetlands to improve ecosystem functions and productivity.',
    ],
  },
  {
    icon: Sprout,
    title: 'Promotion of Sustainable Land Management (SLM)',
    points: [
      'Scale up conservation agriculture, integrated soil fertility management, crop diversification, and agroecological practices.',
      'Promote sustainable grazing systems, erosion control measures, and integrated watershed management to reduce further land degradation.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Sustainable forest management',
    points: [
      'Strengthen the protection and sustainable management of classified forests and community forests.',
      'Reduce deforestation and promote reforestation, afforestation, and natural forest regeneration to increase forest cover and conserve biodiversity.',
    ],
  },
  {
    icon: Droplets,
    title: 'Soil and water conservation',
    points: [
      'Implement soil and water conservation measures, including contour bunds, stone lines, terracing, check dams, and riparian buffer restoration.',
      'Improve water harvesting and watershed rehabilitation to enhance water availability and reduce erosion.',
    ],
  },
  {
    icon: Bird,
    title: 'Protection of wetlands and biodiversity',
    points: [
      'Restore and conserve wetlands, mangroves, riparian ecosystems, and other ecologically sensitive areas.',
      'Promote ecosystem-based approaches that enhance biodiversity while supporting sustainable livelihoods.',
    ],
  },
  {
    icon: Sun,
    title: 'Climate-smart agriculture and resilience',
    points: [
      'Integrate climate-smart agricultural practices to increase productivity while improving resilience to droughts, floods, and climate variability.',
      'Encourage diversified farming systems and sustainable water management to strengthen food security.',
    ],
  },
  {
    icon: Users,
    title: 'Strengthening governance and institutional coordination',
    points: [
      'Improve coordination among ministries, research institutions, local authorities, and development partners involved in land management.',
      'Integrate LDN objectives into national development plans, agricultural policies, climate strategies, and biodiversity conservation programmes.',
    ],
  },
  {
    icon: HandCoins,
    title: 'Community participation and capacity building',
    points: [
      'Empower local communities, women, youth, producer organizations, and civil society organizations to actively participate in land restoration and sustainable land management.',
      'Strengthen technical capacities through training, knowledge sharing, and extension services.',
    ],
  },
  {
    icon: Globe,
    title: 'Mobilization of sustainable financing',
    points: [
      'Increase investments in land restoration through national funding mechanisms and international partnerships, including the GEF, UNCCD Global Mechanism, AFR100, FAO, UNDP, OSS, and other technical and financial partners.',
    ],
  },
];

/* ────────────────────────────────────────────────
   DATA — Achievements
   ──────────────────────────────────────────────── */

const achievements = [
  {
    icon: FileCheck,
    title: 'Strengthened national capacities for UNCCD reporting',
    points: [
      'Enhanced the technical capacities of the UNCCD National Focal Point and national experts on the use of the PRAIS 4 reporting platform.',
      'Improved national capacities for collecting, validating, analyzing, and reporting data required for the 2026 UNCCD reporting cycle.',
      'Promoted harmonized methodologies for monitoring SDG Indicator 15.3.1.',
    ],
  },
  {
    icon: Target,
    title: 'Updated Land Degradation Neutrality (LDN) targets',
    points: [
      'Supported the revision and validation of Benin\'s national LDN targets under the LDN Target Setting Programme (LDN TSP 2.0).',
      'Established updated national priorities for restoring degraded land, protecting wetlands, reducing forest and savanna conversion, and promoting sustainable land management.',
    ],
  },
  {
    icon: Megaphone,
    title: 'Enhanced institutional coordination',
    points: [
      'Improved collaboration among ministries, technical agencies, research institutions, universities, and development partners involved in land management.',
      'Strengthened the role of the National Committee to Combat Desertification (CNLCD) as the national coordination platform for LDN implementation.',
    ],
  },
  {
    icon: Globe,
    title: 'Development of the national LDN information platform',
    points: [
      'Established a centralized platform for sharing geospatial data, environmental indicators, maps, and statistics related to land degradation.',
      'Improved access to reliable and harmonized information for decision-makers, researchers, and technical institutions.',
    ],
  },
  {
    icon: Users,
    title: 'Promotion of participatory planning',
    points: [
      'Facilitated national consultations involving government institutions, local authorities, civil society organizations, producer organizations, research institutions, women, and youth.',
      'Strengthened stakeholder ownership of national LDN priorities and restoration actions.',
    ],
  },
  {
    icon: Heart,
    title: 'Integration of gender and social inclusion',
    points: [
      'Supported the integration of gender considerations into the LDN target-setting process and restoration planning.',
      'Promoted the participation of women, youth, and local communities in sustainable land management initiatives.',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Preparation of transformative restoration investments',
    points: [
      'Supported the preparation and validation of concept notes for transformative projects designed to mobilize investments for large-scale ecosystem restoration and sustainable land management.',
      'Contributed to identifying priority restoration landscapes and financing opportunities for LDN implementation.',
    ],
  },
];

/* ────────────────────────────────────────────────
   IMAGE PLACEHOLDER
   ──────────────────────────────────────────────── */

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

/* ────────────────────────────────────────────────
   PAGE
   ──────────────────────────────────────────────── */

export default function SuccessStories() {
  return (
    <div className="pt-24 pb-16">
      {/* ── Section 1 — Key Actions ── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-primary font-heading font-semibold text-xs tracking-widest uppercase">
                    Actions
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug mb-4">
                  Key actions and measures for achieving Land Degradation Neutrality (LDN)
                </h2>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  To achieve Land Degradation Neutrality (LDN), Benin has adopted a
                  range of strategies and interventions aimed at avoiding, reducing,
                  and reversing land degradation while restoring ecosystem functions
                  and maintaining productive land resources.
                </p>
              </div>

              {/* Second intro paragraph */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  These efforts have centered on a range of strategic initiatives aimed
                  at promoting sustainable land management, conserving biodiversity,
                  strengthening climate resilience, and advancing the country&apos;s
                  progress towards LDN. Below are the key priority actions aligned with
                  the UNCCD&apos;s Sustainable Development Goal (SDG) 15.3, the National
                  Action Programme to Combat Desertification (NAP), and the country&apos;s
                  updated LDN Target Setting Programme.
                </p>
              </div>

              {/* Action items */}
              <div className="px-6 sm:px-10 pb-8 space-y-6">
                {actions.map((action, i) => {
                  const Icon = action.icon;
                  return (
                    <div key={i}>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <p className="text-brown font-heading font-semibold text-sm">
                          {action.title}
                        </p>
                      </div>
                      <ul className="ml-[52px] space-y-1.5">
                        {action.points.map((point, j) => (
                          <li key={j} className="flex items-start gap-2">
                            <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-primary/50" />
                            <p className="text-brown-light text-sm leading-relaxed">
                              {point}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Image placeholder */}
              <div className="px-6 sm:px-10 pb-8">
                <ImagePlaceholder />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 2 — Achievements and Success Stories ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug mb-4">
                Achievements and Success Stories
              </h2>
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-8 h-[2px] bg-accent/40" />
                <div className="w-12 h-[3px] bg-accent rounded-full" />
                <div className="w-8 h-[2px] bg-accent/40" />
              </div>
            </div>
          </ScrollReveal>

          {/* Intro card */}
          <ScrollReveal>
            <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden mb-8">
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-accent-dark font-heading font-semibold text-xs tracking-widest uppercase">
                    Umbrella Project
                  </span>
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-brown leading-snug mb-4">
                  Results and Impacts of the Umbrella Project in Benin
                </h3>
              </div>

              <div className="px-6 sm:px-10 py-6 space-y-5">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  The implementation of the Umbrella Project in Benin has
                  significantly strengthened the country&apos;s technical, institutional,
                  and operational capacities to monitor land degradation and report
                  progress under the United Nations Convention to Combat
                  Desertification (UNCCD). Through close collaboration between the
                  Government of Benin, the Sahara and Sahel Observatory (OSS), the
                  UNCCD Global Mechanism, and national stakeholders, the project has
                  contributed to consolidating the national framework for achieving
                  Land Degradation Neutrality.
                </p>
                <p className="text-brown font-heading font-semibold text-sm">
                  The project&apos;s key achievements and impacts include:
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Achievement cards */}
          <div className="space-y-4">
            {achievements.map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={i} delay={i * 60}>
                  <div className="bg-ivory rounded-xl border border-border/50 p-5 sm:p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-brown font-heading font-semibold text-sm">
                        {item.title}
                      </p>
                    </div>
                    <ul className="ml-[52px] space-y-1.5">
                      {item.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <CheckCircle className="shrink-0 w-4 h-4 text-primary mt-0.5" />
                          <p className="text-brown-light text-sm leading-relaxed">
                            {point}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Closing paragraph */}
          <ScrollReveal>
            <div className="mt-12 bg-ivory rounded-2xl border border-border/50 p-6 sm:p-8">
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                The Umbrella Project has laid a solid foundation for implementing
                Benin&apos;s Land Degradation Neutrality Strategy by improving
                environmental monitoring systems, strengthening institutional
                coordination, enhancing technical capacities, and supporting
                evidence-based decision-making. It has also reinforced Benin&apos;s
                ability to meet its international reporting obligations under the
                UNCCD, while accelerating progress toward SDG Target 15.3 and
                promoting resilient landscapes, sustainable agriculture, and improved
                livelihoods for rural communities.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}