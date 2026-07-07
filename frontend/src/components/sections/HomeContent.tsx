import ScrollReveal from '../ui/ScrollReveal';

/* ────────────────────────────────────────────────
   DATA
   ──────────────────────────────────────────────── */

const mainDrivers = [
  {
    title: 'Deforestation',
    text: 'Forests are cleared for agriculture, fuelwood, charcoal production, and infrastructure development.',
  },
  {
    title: 'Agricultural expansion',
    text: 'Population growth has increased demand for farmland, leading to the cultivation of marginal lands and shorter fallow periods.',
  },
  {
    title: 'Unsustainable farming practices',
    text: 'Continuous cropping, inadequate soil conservation, excessive tillage, and residue removal contribute to soil fertility loss.',
  },
  {
    title: 'Overgrazing',
    text: 'High livestock pressure degrades vegetation cover, particularly in northern Benin.',
  },
  {
    title: 'Soil erosion',
    text: 'Water erosion is widespread on cultivated slopes, while wind erosion affects drier northern regions.',
  },
  {
    title: 'Climate change',
    text: 'Rising temperatures, irregular rainfall, and more frequent droughts and floods accelerate land degradation and reduce ecosystem resilience.',
  },
];

const majorForms = [
  {
    title: 'Soil erosion (water and wind)',
    text: 'Loss of fertile topsoil due to rainfall runoff and, in northern areas, wind erosion. Water erosion is the most widespread form of degradation.',
  },
  {
    title: 'Declining soil fertility',
    text: 'Continuous cultivation, nutrient mining, limited fertilizer use, and shortened fallow periods reduce soil organic matter and crop productivity.',
  },
  {
    title: 'Deforestation',
    text: 'Forests are cleared for agriculture, fuelwood, charcoal production, logging, and urban expansion, resulting in habitat loss and reduced ecosystem services.',
  },
  {
    title: 'Vegetation degradation',
    text: 'Degradation of savannas and woodlands through overgrazing, bushfires, and excessive fuelwood harvesting.',
  },
  {
    title: 'Desertification',
    text: 'Progressive degradation of drylands driven by climate variability and unsustainable land use. Although Benin is not a desert country, its northern regions are vulnerable.',
  },
  {
    title: 'Soil compaction and crusting',
    text: 'Intensive cultivation and livestock trampling reduce soil infiltration and root growth.',
  },
  {
    title: 'Salinization (localized)',
    text: 'Salt accumulation in coastal soils due to seawater intrusion and poor drainage.',
  },
  {
    title: 'Wetland degradation',
    text: 'Drainage, pollution, agricultural encroachment, and urban development reduce the ecological functions of wetlands.',
  },
];

/* ────────────────────────────────────────────────
   REUSABLE IMAGE PLACEHOLDER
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
   SECTION 1 — UNCCD ENGAGEMENT
   ──────────────────────────────────────────────── */

function UnccdEngagement() {
  return (
    <section className="py-20 md:py-28 bg-ivory">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 sm:px-10 pt-8 pb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-accent-dark font-heading font-semibold text-xs tracking-widest uppercase">
                  UNCCD
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                Benin&apos;s engagement with the UNCCD
              </h2>
            </div>

            {/* Body text */}
            <div className="px-6 sm:px-10 py-6 space-y-5">
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                Benin is a Party to the United Nations Convention to Combat
                Desertification (UNCCD) and has made combating land degradation,
                desertification, and drought an important part of its environmental
                and sustainable development agenda. The country has made land
                restoration a national priority by aligning its policies with the
                UNCCD and SDG Target 15.3 (Land Degradation Neutrality).
              </p>

              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                Benin has also played an important leadership role within the
                Convention. Mr. Luc Gnacadja, a former Minister of the Environment
                of Benin, served as Executive Secretary of the UNCCD from 2007 to
                2013, leading international efforts to advance sustainable land
                management and combat desertification.
              </p>

              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                Overall, Benin&apos;s participation in the UNCCD focuses on restoring
                degraded land, improving agricultural resilience, protecting
                ecosystems, and supporting sustainable livelihoods while
                contributing to global efforts to address desertification and drought.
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
  );
}

/* ────────────────────────────────────────────────
   SECTION 2 — LAND DEGRADATION
   ──────────────────────────────────────────────── */

function LandDegradation() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 sm:px-10 pt-8 pb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-earth/10 border border-earth/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-earth" />
                <span className="text-earth font-heading font-semibold text-xs tracking-widest uppercase">
                  Land Degradation
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                Land degradation in Benin
              </h2>
            </div>

            {/* Intro paragraph */}
            <div className="px-6 sm:px-10 py-6">
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                Land degradation is a major environmental and socio-economic
                challenge in Benin, affecting agricultural productivity,
                biodiversity, water resources, and rural livelihoods. Estimates
                indicate that around one-third of the country&apos;s land is degraded,
                with some assessments reporting that approximately 37% of the
                national territory is affected by degradation. The most vulnerable
                areas are the northern and central regions, where climate
                variability and unsustainable land use intensify degradation.
              </p>
            </div>

            {/* Main drivers */}
            <div className="px-6 sm:px-10 pb-8">
              <h3 className="font-heading font-bold text-lg text-brown mb-1">
                Main drivers
              </h3>
              <p className="text-brown-light text-sm mb-5">
                The principal causes of land degradation in Benin include:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mainDrivers.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-white rounded-lg p-4 border border-border/50"
                  >
                    <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-earth/10 flex items-center justify-center text-earth font-heading font-bold text-xs">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-brown font-heading font-semibold text-sm">
                        {item.title}
                      </p>
                      <p className="text-brown-light text-xs leading-relaxed mt-1">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Major forms */}
            <div className="px-6 sm:px-10 pb-8">
              <h3 className="font-heading font-bold text-lg text-brown mb-5">
                Major forms of land degradation in Benin
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {majorForms.map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-lg p-4 border border-border/50"
                  >
                    <p className="text-brown font-heading font-semibold text-sm mb-1">
                      {item.title}
                    </p>
                    <p className="text-brown-light text-xs leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image placeholder */}
            <div className="px-6 sm:px-10 pb-8">
              <ImagePlaceholder />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   SECTION 3 — ROLE OF THE LDN PLATFORM
   ──────────────────────────────────────────────── */

const ldnContributions = [
  'Improving the accuracy of land degradation monitoring at both national and regional levels.',
  'Supporting sustainable land-use planning and agricultural management.',
  'Facilitating the measurement and reporting of progress towards Land Degradation Neutrality (LDN) through Sustainable Development Goal (SDG) Indicator 15.3.1.',
  'Strengthening evidence-based decision-making for environmental policies and land restoration strategies.',
];

function LdnPlatformRole() {
  return (
    <section className="py-20 md:py-28 bg-ivory">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 sm:px-10 pt-8 pb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-primary font-heading font-semibold text-xs tracking-widest uppercase">
                  LDN Platform
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                The role of the LDN platform in Benin
              </h2>
            </div>

            {/* Body text */}
            <div className="px-6 sm:px-10 py-6 space-y-5">
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                The Benin LDN Platform serves as a centralized system for
                monitoring land degradation, integrating environmental, geospatial,
                and hydrological data into a single access point.
              </p>

              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                Through automated processes, the platform provides access to data
                and information resources aligned with the strategic objectives and
                reporting indicators of the United Nations Convention to Combat
                Desertification (UNCCD). In doing so, it contributes to:
              </p>

              {/* Contribution bullets */}
              <ul className="space-y-3">
                {ldnContributions.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="shrink-0 mt-1.5 w-2 h-2 rounded-full bg-primary" />
                    <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                By transforming data into actionable information, the platform
                enables Benin stakeholders involved in combating desertification and
                promoting sustainable land management to better understand land
                degradation dynamics and implement effective measures towards
                achieving Land Degradation Neutrality (LDN).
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
  );
}

/* ────────────────────────────────────────────────
   SECTION 4 — THE UMBRELLA PROJECT IN BENIN
   ──────────────────────────────────────────────── */

const actors = [
  'Ministry of Living Environment and Transport, in charge of Sustainable Development (MCVT);',
  'Ministry of Agriculture, Livestock and Fisheries (MAEP);',
  'Ministry of Development and Coordination of Government Action, through its departments responsible for spatial planning and territorial development;',
  'Directorate General of Water, Forests and Hunting (DGEFC);',
  'Beninese Environment Agency (ABE);',
  'National Water Institute (INE);',
  'National Institute of Agricultural Research of Benin (INRAB);',
  'National Geographic Institute of Benin (IGN Benin);',
  'Territorial Agricultural Development Agencies (ATDAs);',
  'University of Abomey-Calavi (UAC) and other higher education and research institutions;',
  'Decentralized local authorities, producer organizations, civil society organizations (CSOs), and technical and financial partners involved in sustainable land management, ecosystem restoration, and environmental monitoring.',
];

function UmbrellaProject() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-6 sm:px-10 pt-8 pb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                <span className="text-secondary font-heading font-semibold text-xs tracking-widest uppercase">
                  Project
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                The Umbrella project in Benin
              </h2>
            </div>

            {/* Overall Objective */}
            <div className="px-6 sm:px-10 py-6 border-b border-border/40">
              <h3 className="font-heading font-bold text-lg text-brown mb-3">
                Overall Objective
              </h3>
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                The Umbrella Project aims to strengthen the institutional and
                professional capacities of participating countries to improve
                monitoring and reporting under the United Nations Convention to
                Combat Desertification (UNCCD). The project seeks to support
                African countries in achieving and sustaining global environmental
                protection goals.
              </p>
            </div>

            {/* Objectives and Key Actions */}
            <div className="px-6 sm:px-10 py-6 border-b border-border/40">
              <h3 className="font-heading font-bold text-lg text-brown mb-3">
                Objectives and Key Actions of the Umbrella Project in Benin
              </h3>
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                Led by the Ministry of Living Environment and Transport, in charge
                of Sustainable Development, with technical support from the Sahara
                and Sahel Observatory (OSS), the Umbrella Project aims to support
                Benin in fulfilling its commitments under the United Nations
                Convention to Combat Desertification (UNCCD).
              </p>
              <p className="text-brown-light text-sm sm:text-base leading-relaxed mt-4">
                This support is provided through the establishment of a permanent
                Land Degradation Neutrality (LDN) monitoring and reporting
                mechanism, as well as the implementation of actions aimed at
                maintaining and enhancing the quality and quantity of land resources
                to achieve LDN.
              </p>
            </div>

            {/* Actors and beneficiaries */}
            <div className="px-6 sm:px-10 py-6 border-b border-border/40">
              <h3 className="font-heading font-bold text-lg text-brown mb-3">
                Actors and beneficiaries
              </h3>
              <p className="text-brown-light text-sm sm:text-base leading-relaxed mb-3">
                The main actors and beneficiaries of the Umbrella project are
                primarily members of the National Committee to Combat
                Desertification (CNLCD), which is Benin&apos;s primary
                inter-ministerial body mandated to implement and coordinate the UN
                Convention to Combat Desertification (UNCCD). This Committee is led
                by the Ministry of Living Environment and Transport, in charge of
                Sustainable Development.
              </p>
              <p className="text-brown-light text-sm sm:text-base leading-relaxed mb-5">
                The Committee comprises a spectrum of relevant stakeholders from
                other ministries, authorities, and agencies involved in the key
                sectors of sustainable land management, notably environment,
                agriculture, land management, land use planning, and development
                control.
              </p>

              {/* Actor list */}
              <div className="bg-white rounded-xl border border-border/50 p-5">
                <p className="text-brown font-heading font-semibold text-sm mb-4">
                  A non-exhaustive list is provided below:
                </p>
                <ul className="space-y-2.5">
                  {actors.map((actor, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-[10px]">
                        {i + 1}
                      </span>
                      <p className="text-brown-light text-sm leading-relaxed">
                        {actor}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Closing paragraph */}
            <div className="px-6 sm:px-10 py-6">
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                By providing access to reliable geospatial data, harmonized
                indicators, and decision-support tools, the platform serves as a
                national reference system for monitoring Land Degradation Neutrality
                (LDN), planning and prioritizing land restoration interventions,
                supporting UNCCD reporting obligations, and strengthening
                coordination and information sharing among the various national
                stakeholders engaged in sustainable land management and ecosystem
                restoration in Benin.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   EXPORTED COMPOSITE — add new sections here
   ──────────────────────────────────────────────── */

export default function HomeContent() {
  return (
    <>
      <UnccdEngagement />
      <LandDegradation />
      <LdnPlatformRole />
      <UmbrellaProject />
    </>
  );
}