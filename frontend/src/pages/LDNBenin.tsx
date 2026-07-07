import ScrollReveal from '../components/ui/ScrollReveal';

const frameworks = [
  {
    tag: 'TSP / PDC-LDN 2.0',
    period: '2018-2030',
    title: 'Land Degradation Neutrality (LDN) Targets and Target Setting Programme',
    text: 'Defines Benin\'s voluntary LDN targets, including the restoration of 1.25 million ha of degraded land, protection of wetlands, and reduction of forest and savanna conversion.',
  },
  {
    tag: 'NAP',
    period: null,
    title: 'National Action Programme to Combat Desertification',
    text: 'Updated periodically, the NAP is a national framework for implementing the UNCCD through sustainable land management, restoration, and drought mitigation.',
  },
  {
    tag: 'PSDSA',
    period: '2017-2025',
    title: 'Strategic Plan for Agricultural Sector Development',
    text: 'Integrates Sustainable Land Management (SLM), climate-smart agriculture, soil fertility restoration, and ecosystem conservation into agricultural development.',
  },
  {
    tag: 'PNIA',
    period: null,
    title: 'National Agricultural Investment Plan',
    text: 'Supports investments in sustainable agriculture, land restoration, watershed management, and climate resilience.',
  },
  {
    tag: 'Forest Policy',
    period: null,
    title: 'National Forest Policy / Forest Code',
    text: 'Promotes sustainable forest management, reforestation, participatory forest management, and conservation of protected forests.',
  },
  {
    tag: 'NBSAP',
    period: null,
    title: 'National Biodiversity Strategy and Action Plan',
    text: 'Supports ecosystem restoration, biodiversity conservation, and restoration of degraded landscapes, contributing directly to LDN.',
  },
  {
    tag: 'NDC',
    period: null,
    title: 'National Climate Change Policy and Nationally Determined Contribution',
    text: 'Promotes ecosystem-based adaptation, sustainable land management, afforestation, and climate-resilient agriculture that reinforce LDN objectives.',
  },
  {
    tag: 'AFR100',
    period: '2016-2030',
    title: 'African Forest Landscape Restoration Initiative',
    text: 'Benin committed to restoring 500,000 ha of degraded landscapes through reforestation, agroforestry, mangrove restoration, and sustainable forest management.',
  },
  {
    tag: 'GGWI',
    period: null,
    title: 'Great Green Wall Initiative',
    text: 'Supports restoration and sustainable land management in northern Benin, particularly in drought-prone areas.',
  },
  {
    tag: 'GEO-LDN',
    period: '2023-2030',
    title: 'GEO-LDN Flagship Initiative',
    text: 'Strengthens geospatial monitoring of LDN through Earth observation, Google Earth Engine applications, stakeholder capacity building, and national LDN monitoring systems.',
  },
  {
    tag: 'PIRVaTEFoD',
    period: '2022-2028',
    title: 'GEF/UNDP PIRVaTEFoD Project',
    text: 'Supports implementation of Benin\'s LDN targets through climate-resilient, sustainable land and forest management in priority landscapes.',
  },
];

const ldnTargets = [
  {
    target: 'Restore degraded land',
    objective: 'Restore 1.25 million hectares (approximately 50% of the land degraded during the 2000-2010 reference period) through sustainable land management and ecosystem restoration.',
  },
  {
    target: 'Reduce the conversion of forests and savannas',
    objective: 'Decrease the conversion of forests and natural savannas into agricultural and urban land from 21% to 5%, thereby protecting natural ecosystems and biodiversity.',
  },
  {
    target: 'Increase forest cover',
    objective: 'Expand national forest cover by approximately 5% (about 155,000 ha) through reforestation, afforestation, and improved forest management.',
  },
  {
    target: 'Improve land productivity',
    objective: 'Restore productivity on degraded agricultural land and improve soil health through sustainable land management practices.',
  },
  {
    target: 'Reduce productivity decline in forests',
    objective: 'Reduce by 50% (around 350,000 ha) the forest areas experiencing declining land productivity.',
  },
  {
    target: 'Protect wetlands',
    objective: 'Halt the conversion of wetlands to other land uses and conserve their ecological functions and ecosystem services.',
  },
];

const ldnMeasures = [
  {
    measure: 'Restoration of degraded lands',
    purpose: 'Restore degraded agricultural, forest, and rangeland ecosystems through reforestation, assisted natural regeneration, agroforestry, and landscape restoration. The national target is to restore 1.25 million hectares by 2030.',
  },
  {
    measure: 'Sustainable Land Management (SLM)',
    purpose: 'Promote conservation agriculture, integrated soil fertility management, erosion control, sustainable grazing, and watershed management to improve soil productivity while preventing further degradation.',
  },
  {
    measure: 'Sustainable Forest Management (SFM)',
    purpose: 'Strengthen the management of classified forests and community forests, reduce illegal logging, encourage participatory forest management, and expand reforestation programmes.',
  },
  {
    measure: 'Protection of wetlands and sensitive ecosystems',
    purpose: 'Conserve wetlands, mangroves, riparian zones, and biodiversity-rich ecosystems, and prevent their conversion to agriculture or urban development.',
  },
  {
    measure: 'Climate-smart agriculture and agroforestry',
    purpose: 'Improve agricultural productivity and resilience through diversified cropping systems, tree-based farming, soil moisture conservation, and sustainable water management.',
  },
  {
    measure: 'Land-use planning and ecosystem conservation',
    purpose: 'Integrate LDN objectives into territorial planning to balance agricultural development, forest conservation, and infrastructure expansion while minimizing land degradation.',
  },
  {
    measure: 'Geospatial monitoring and Earth observation',
    purpose: 'Develop national monitoring systems using satellite imagery, GIS, Google Earth Engine, and UNCCD SDG 15.3.1 indicators (land cover, land productivity, and soil organic carbon) to track restoration progress.',
  },
  {
    measure: 'Institutional strengthening and capacity building',
    purpose: 'Strengthen the technical capacities of government institutions, local authorities, research organizations, and extension services to implement and monitor LDN actions effectively.',
  },
  {
    measure: 'Community participation and inclusive governance',
    purpose: 'Engage local communities, women, youth, farmers, and civil society in planning, implementing, and monitoring restoration activities to ensure long-term sustainability and equitable benefits.',
  },
  {
    measure: 'Sustainable financing for restoration',
    purpose: 'Mobilize domestic and international financing through the National Environment and Climate Fund, National Forest Development Fund, GEF, Green Climate Fund, AFR100, and other restoration initiatives.',
  },
];

const hotspotCauses = [
  'Expansion of rain-fed agriculture',
  'Deforestation for fuelwood and charcoal production',
  'Unsustainable logging',
  'Population growth and increasing land demand',
  'Overgrazing',
  'Bushfires',
  'Climate change (droughts and intense rainfall)',
  'Poor land-use planning',
  'Unsustainable farming practices, etc.',
];

const regions = [
  {
    name: 'Northern Benin (Highest Priority)',
    intro: 'The northern departments of Alibori, Atacora, Borgou, and Donga represent the country\'s most extensive land degradation hotspot. They are characterized by:',
    issues: [
      'Increasing drought frequency',
      'Vegetation degradation',
      'Wind and water erosion',
      'Overgrazing',
      'Declining agricultural productivity',
      'Woodland and savanna degradation',
    ],
    note: 'These regions are considered priorities for Land Degradation Neutrality (LDN) and the Great Green Wall Initiative (GGWI).',
  },
  {
    name: 'Central Benin',
    intro: 'The departments of Collines and Zou experience:',
    issues: [
      'Severe soil erosion',
      'Continuous cultivation',
      'Nutrient depletion',
      'Agricultural expansion',
      'Loss of soil organic matter',
    ],
    note: 'These landscapes are priorities for sustainable agricultural intensification and watershed restoration.',
  },
  {
    name: 'Southern Benin',
    intro: 'The coastal departments (Atlantic, Littoral, Mono, Couffo, Ouémé) face different forms of degradation:',
    issues: [
      'Coastal erosion',
      'Wetland degradation',
      'Mangrove loss',
      'Salinization',
      'Urban sprawl',
      'Floodplain degradation',
    ],
    note: 'These areas require integrated coastal management and wetland conservation.',
  },
];

const priorityHotspots = [
  {
    hotspot: 'Atacora Department',
    issues: 'Water erosion, deforestation, declining soil fertility, overgrazing, and bushfires',
    interventions: 'Watershed restoration, agroforestry, soil and water conservation, assisted natural regeneration',
  },
  {
    hotspot: 'Alibori Department',
    issues: 'Desertification, vegetation degradation, overgrazing, wind erosion, drought',
    interventions: 'Sustainable rangeland management, restoration of degraded savannas, and climate-smart agriculture',
  },
  {
    hotspot: 'Borgou Department',
    issues: 'Agricultural expansion, forest degradation, soil fertility decline, and woodland conversion',
    interventions: 'Sustainable agriculture, reforestation, and integrated soil fertility management',
  },
  {
    hotspot: 'Donga Department',
    issues: 'Water erosion, forest loss, shifting cultivation, and declining land productivity',
    interventions: 'Forest landscape restoration, erosion control, and agroforestry',
  },
  {
    hotspot: 'Collines Department',
    issues: 'Intensive agriculture, severe soil erosion, and nutrient depletion',
    interventions: 'Conservation agriculture, terracing, and watershed management',
  },
  {
    hotspot: 'Zou Department',
    issues: 'High population pressure, continuous cultivation, and declining soil fertility',
    interventions: 'Integrated soil fertility management, agroforestry, and sustainable land management',
  },
  {
    hotspot: 'Ouémé Valley',
    issues: 'Floodplain degradation, wetland conversion, riverbank erosion, sedimentation',
    interventions: 'Wetland restoration, riparian buffer protection, and integrated watershed management',
  },
  {
    hotspot: 'Mono and Couffo',
    issues: 'Coastal erosion, salinization, mangrove degradation, and agricultural encroachment',
    interventions: 'Mangrove restoration, coastal ecosystem protection, and sustainable land-use planning',
  },
  {
    hotspot: 'Atlantic and Littoral',
    issues: 'Urban expansion, coastal erosion, wetland degradation, and sand mining',
    interventions: 'Integrated coastal zone management, urban planning, and ecosystem restoration',
  },
];

const achievements = [
  {
    title: 'Establishment of national Land Degradation Neutrality (LDN) targets',
    text: 'Benin has successfully established and updated its voluntary Land Degradation Neutrality (LDN) targets under the UNCCD Target Setting Programme (LDN TSP 2.0). These targets provide a national roadmap for restoring degraded land, preventing further degradation, and improving ecosystem resilience by 2030.',
  },
  {
    title: 'Commitment to large-scale land restoration',
    text: 'One of Benin\'s most ambitious commitments is the restoration of 1.25 million hectares of degraded land by 2030, focusing on:',
    subItems: [
      'Degraded agricultural lands',
      'Forests and savannas',
      'Wetlands',
      'Riparian ecosystems',
    ],
  },
  {
    title: 'Expansion of Sustainable Land Management (SLM)',
    text: 'Benin has promoted Sustainable Land Management practices across numerous agricultural landscapes, including:',
    subItems: [
      'Conservation agriculture',
      'Agroforestry',
      'Integrated soil fertility management',
      'Erosion control techniques',
      'Watershed management',
      'Assisted natural regeneration',
    ],
  },
  {
    title: 'Forest and landscape restoration',
    text: 'Important progress has been made in:',
    subItems: [
      'Reforestation of degraded lands',
      'Restoration of classified forests',
      'Community forest management',
      'Protection of biodiversity-rich ecosystems',
      'Restoration of degraded savannas',
    ],
  },
  {
    title: 'Strengthened monitoring through geospatial technologies',
    text: 'Benin has significantly improved its capacity to monitor land degradation through:',
    subItems: [
      'Satellite remote sensing',
      'Geographic information systems (GIS)',
      'Google Earth Engine',
      'National geospatial databases',
      'SDG Indicator 15.3.1 monitoring',
    ],
  },
  {
    title: 'Improved institutional coordination',
    text: 'Implementation of the National Action Programme to Combat Desertification has strengthened collaboration among:',
    subItems: [
      'The Ministry of Living Environment and Sustainable Development',
      'Agricultural and forestry institutions',
      'Research organizations',
      'Local governments',
      'Civil society organizations',
      'Technical and financial partners',
    ],
  },
  {
    title: 'Community participation',
    text: 'Benin has increasingly adopted community-based natural resource management, encouraging the participation of:',
    subItems: [
      'Local communities',
      'Women',
      'Youth',
      'Producer organizations',
      'Municipalities',
    ],
  },
  {
    title: 'Integration of land restoration into climate and biodiversity policies',
    text: 'Land restoration has become an important component of:',
    subItems: [
      'Benin\'s Nationally Determined Contribution (NDC)',
      'National Biodiversity Strategy and Action Plan (NBSAP)',
      'National Action Programme to Combat Desertification (NAP)',
      'National agricultural development strategies',
    ],
  },
  {
    title: 'Mobilization of international support',
    text: 'Benin has successfully mobilized technical and financial support from several international partners, including:',
    subItems: [
      'Global Environment Facility (GEF)',
      'United Nations Development Programme (UNDP)',
      'UNCCD Global Mechanism',
      'Sahara and Sahel Observatory (OSS)',
      'AFR100',
      'FAO',
      'World Bank',
      'Green Climate Fund (through related programmes)',
    ],
  },
  {
    title: 'Enhanced resilience of rural landscapes',
    text: 'The implementation of restoration and sustainable land management measures has contributed to:',
    subItems: [
      'Improved soil fertility',
      'Reduced land degradation',
      'Increased vegetation cover',
      'Improved watershed protection',
      'Enhanced food security',
      'Greater resilience to drought and climate variability',
    ],
  },
];

const highlights = [
  {
    title: 'Land Degradation Neutrality (LDN) commitment',
    points: [
      'Established and updated national LDN targets under the UNCCD Target Setting Programme (LDN TSP 2.0).',
      'Committed to achieving Land Degradation Neutrality by 2030, in line with SDG Target 15.3.',
    ],
  },
  {
    title: 'Large-scale land restoration',
    points: [
      'Target to restore 1.25 million hectares of degraded land by 2030.',
      'Restoration efforts focus on agricultural lands, forests, savannas, wetlands, and degraded watersheds.',
    ],
  },
  {
    title: 'Forest and landscape restoration',
    points: [
      'Active participant in the African Forest Landscape Restoration Initiative (AFR100) with a commitment to restore 500,000 hectares of degraded landscapes.',
      'Expansion of reforestation, assisted natural regeneration, and community forestry initiatives.',
    ],
  },
  {
    title: 'Promotion of Sustainable Land Management (SLM)',
    points: [
      'Scaling up conservation agriculture, agroforestry, integrated soil fertility management, erosion control, and sustainable grazing practices.',
      'Improved soil productivity and resilience of farming systems.',
    ],
  },
  {
    title: 'Strengthened land degradation monitoring',
    points: [
      'Increased use of Earth observation, GIS, and Google Earth Engine to monitor land cover, land productivity, and soil organic carbon.',
      'National monitoring aligned with UNCCD SDG Indicator 15.3.1.',
    ],
  },
  {
    title: 'Protection of biodiversity and wetlands',
    points: [
      'Restoration of mangroves, riparian ecosystems, and wetlands.',
      'Improved management of protected areas and forest ecosystems to maintain ecosystem services.',
    ],
  },
  {
    title: 'Community participation',
    points: [
      'Greater involvement of local communities, farmers, women, youth, and municipalities in restoration and sustainable land management initiatives.',
      'Promotion of community-based natural resource management and local stewardship.',
    ],
  },
  {
    title: 'Policy integration',
    points: [
      'Land restoration integrated into national strategies on agriculture, climate change, biodiversity, and sustainable development.',
      'Strengthened coordination among institutions responsible for land, forests, agriculture, and the environment.',
    ],
  },
  {
    title: 'International partnerships',
    points: [
      'Technical and financial support mobilized through the UNCCD, GEF, UNDP, OSS, AFR100, FAO, and other development partners.',
      'Implementation of collaborative projects to strengthen restoration and monitoring capacities.',
    ],
  },
];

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

export default function LDNBenin() {
  return (
    <div className="pt-24 pb-16">
      {/* ── Section 1 — What is LDN ── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-primary font-heading font-semibold text-xs tracking-widest uppercase">
                    LDN
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  What is Land Degradation Neutrality (LDN)?
                </h2>
              </div>

              {/* Body */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Land Degradation Neutrality (LDN) is a global objective
                  established under the framework of the UNCCD. It aims to
                  maintain or enhance the quantity and quality of land resources
                  necessary to support ecosystem functions and services, while
                  ensuring the well-being of present and future generations.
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

      {/* ── Section 2 — Key Frameworks ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug mb-4">
                Key frameworks supporting Land Degradation Neutrality (LDN) in Benin
              </h2>
              {/* Gold decorative line */}
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-8 h-[2px] bg-accent/40" />
                <div className="w-12 h-[3px] bg-accent rounded-full" />
                <div className="w-8 h-[2px] bg-accent/40" />
              </div>
              <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                The key national, regional, and international frameworks that
                support Land Degradation Neutrality (LDN) in Benin are:
              </p>
            </div>
          </ScrollReveal>

          {/* Framework cards */}
          <div className="space-y-4">
            {frameworks.map((fw, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <div className="bg-ivory rounded-xl border border-border/50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Left: tag + period */}
                  <div className="shrink-0 sm:w-36">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-primary/10 text-primary font-heading font-semibold text-xs tracking-wide">
                      {fw.tag}
                    </span>
                    {fw.period && (
                      <p className="text-brown-light text-xs mt-1.5 font-body">{fw.period}</p>
                    )}
                  </div>
                  {/* Right: title + text */}
                  <div className="flex-1 min-w-0">
                    <p className="text-brown font-heading font-semibold text-sm mb-1">
                      {fw.title}
                    </p>
                    <p className="text-brown-light text-sm leading-relaxed">
                      {fw.text}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Closing paragraph */}
          <ScrollReveal>
            <p className="text-brown-light text-sm sm:text-base leading-relaxed text-center max-w-4xl mx-auto mt-12">
              These frameworks collectively support Benin&apos;s efforts to achieve Land
              Degradation Neutrality by 2030 while strengthening biodiversity
              conservation, climate resilience, and sustainable land management.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 3 — Overview of LDN Targets ── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-accent-dark font-heading font-semibold text-xs tracking-widest uppercase">
                    Targets
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  Overview of LDN targets in Benin
                </h2>
              </div>

              {/* Intro text */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Benin participated in the UNCCD Land Degradation Neutrality (LDN)
                  Target Setting Programme (LDN TSP 2.0) and completed a national LDN
                  target-setting process in 2025. The Government of Benin led the work
                  with support from the UNCCD Global Mechanism and the Sahara and Sahel
                  Observatory (OSS).
                </p>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed mt-4">
                  What Benin is aiming to achieve in its LDN process can be summarized
                  in the following points:
                </p>
              </div>

              {/* Targets table */}
              <div className="px-6 sm:px-10 pb-8">
                <div className="rounded-xl border border-border/50 overflow-hidden">
                  {/* Table header */}
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.8fr] bg-primary/5">
                    <div className="px-5 py-3 border-b border-border/40 sm:border-r">
                      <p className="text-brown font-heading font-semibold text-xs uppercase tracking-wider">
                        LDN Target
                      </p>
                    </div>
                    <div className="px-5 py-3 border-b border-border/40">
                      <p className="text-brown font-heading font-semibold text-xs uppercase tracking-wider">
                        Objective by 2030
                      </p>
                    </div>
                  </div>
                  {/* Table rows */}
                  {ldnTargets.map((row, i) => (
                    <div
                      key={i}
                      className={`grid grid-cols-1 sm:grid-cols-[1fr_1.8fr] ${
                        i < ldnTargets.length - 1 ? 'border-b border-border/30' : ''
                      }`}
                    >
                      <div className="px-5 py-4 sm:border-r sm:bg-ivory-dark/40">
                        <p className="text-brown font-heading font-semibold text-sm">
                          {row.target}
                        </p>
                      </div>
                      <div className="px-5 py-4">
                        <p className="text-brown-light text-sm leading-relaxed">
                          {row.objective}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 4 — Key LDN Measures ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-earth/10 border border-earth/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-earth" />
                  <span className="text-earth font-heading font-semibold text-xs tracking-widest uppercase">
                    Measures
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  Key LDN measures in Benin
                </h2>
              </div>

              {/* Intro text */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  To achieve its Land Degradation Neutrality (LDN) targets, Benin has
                  adopted a comprehensive package of measures that combine land
                  restoration, sustainable natural resource management, climate
                  resilience, ecosystem conservation, and institutional strengthening.
                  These measures are aligned with the objectives of the UNCCD, SDG 15.3,
                  the National Action Programme to Combat Desertification (NAP), and the
                  country&apos;s updated LDN Target Setting Programme (LDN TSP 2.0):
                </p>
              </div>

              {/* Measures table */}
              <div className="px-6 sm:px-10 pb-8">
                <div className="rounded-xl border border-border/50 overflow-hidden">
                  {/* Table header */}
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.8fr] bg-earth/5">
                    <div className="px-5 py-3 border-b border-border/40 sm:border-r">
                      <p className="text-brown font-heading font-semibold text-xs uppercase tracking-wider">
                        Key measure
                      </p>
                    </div>
                    <div className="px-5 py-3 border-b border-border/40">
                      <p className="text-brown font-heading font-semibold text-xs uppercase tracking-wider">
                        Purpose and contribution to LDN
                      </p>
                    </div>
                  </div>
                  {/* Table rows */}
                  {ldnMeasures.map((row, i) => (
                    <div
                      key={i}
                      className={`grid grid-cols-1 sm:grid-cols-[1fr_1.8fr] ${
                        i < ldnMeasures.length - 1 ? 'border-b border-border/30' : ''
                      }`}
                    >
                      <div className="px-5 py-4 sm:border-r bg-white/60">
                        <p className="text-brown font-heading font-semibold text-sm">
                          {row.measure}
                        </p>
                      </div>
                      <div className="px-5 py-4 bg-white/60">
                        <p className="text-brown-light text-sm leading-relaxed">
                          {row.purpose}
                        </p>
                      </div>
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

      {/* ── Section 5 — Land Degradation Hotspots ── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 border border-destructive/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
                  <span className="text-destructive font-heading font-semibold text-xs tracking-widest uppercase">
                    Hotspots
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  Benin Land Degradation Hotspots
                </h2>
              </div>

              {/* Intro */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Land degradation in Benin is unevenly distributed, with several
                  regions experiencing higher levels of degradation due to the
                  combined effects of:
                </p>
                <ul className="mt-4 space-y-2">
                  {hotspotCauses.map((cause, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive/60" />
                      <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                        {cause}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="text-brown-light text-sm sm:text-base leading-relaxed mt-5">
                  These hotspot and priority areas (table below) have been
                  identified through national assessments conducted under the UNCCD
                  LDN Target Setting Programme, supported by Earth observation and
                  national land-use analyses.
                </p>
              </div>

              {/* Three region cards */}
              <div className="px-6 sm:px-10 pb-8 space-y-4">
                {regions.map((region) => (
                  <div
                    key={region.name}
                    className="rounded-xl border border-border/50 overflow-hidden"
                  >
                    {/* Region header */}
                    <div className="px-5 py-3 bg-primary/5 border-b border-border/40">
                      <p className="text-brown font-heading font-bold text-sm">
                        {region.name}
                      </p>
                    </div>
                    {/* Region body */}
                    <div className="px-5 py-4">
                      {region.intro && (
                        <p className="text-brown-light text-sm leading-relaxed mb-3">
                          {region.intro}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {region.issues.map((issue, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
                            <p className="text-brown-light text-sm leading-relaxed">
                              {issue}
                            </p>
                          </li>
                        ))}
                      </ul>
                      {region.note && (
                        <p className="text-primary text-xs font-heading font-semibold mt-3">
                          {region.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 6 — Priority Hotspots for LDN Interventions ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-accent-dark font-heading font-semibold text-xs tracking-widest uppercase">
                    Interventions
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  Priority Hotspots for LDN Interventions in Benin
                </h2>
              </div>

              {/* Table */}
              <div className="px-6 sm:px-10 py-8">
                <div className="rounded-xl border border-border/50 overflow-hidden">
                  {/* Table header */}
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.4fr_1.6fr] bg-accent/5">
                    <div className="px-5 py-3 border-b border-border/40 sm:border-r">
                      <p className="text-brown font-heading font-semibold text-xs uppercase tracking-wider">
                        Hotspot
                      </p>
                    </div>
                    <div className="px-5 py-3 border-b border-border/40 sm:border-r">
                      <p className="text-brown font-heading font-semibold text-xs uppercase tracking-wider">
                        Main degradation issues
                      </p>
                    </div>
                    <div className="px-5 py-3 border-b border-border/40">
                      <p className="text-brown font-heading font-semibold text-xs uppercase tracking-wider">
                        Priority interventions
                      </p>
                    </div>
                  </div>
                  {/* Table rows */}
                  {priorityHotspots.map((row, i) => (
                    <div
                      key={i}
                      className={`grid grid-cols-1 sm:grid-cols-[1fr_1.4fr_1.6fr] ${
                        i < priorityHotspots.length - 1
                          ? 'border-b border-border/30'
                          : ''
                      }`}
                    >
                      <div className="px-5 py-4 sm:border-r bg-white/60">
                        <p className="text-brown font-heading font-semibold text-sm">
                          {row.hotspot}
                        </p>
                      </div>
                      <div className="px-5 py-4 sm:border-r bg-white/60">
                        <p className="text-brown-light text-sm leading-relaxed">
                          {row.issues}
                        </p>
                      </div>
                      <div className="px-5 py-4 bg-white/60">
                        <p className="text-brown-light text-sm leading-relaxed">
                          {row.interventions}
                        </p>
                      </div>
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

      {/* ── Section 7 — Achievements and Accomplishments ── */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-primary font-heading font-semibold text-xs tracking-widest uppercase">
                    Achievements
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  Achievements and accomplishments in the fight against land degradation
                </h2>
              </div>

              {/* Intro */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Over the past two decades, Benin has made significant progress in
                  addressing land degradation through a combination of policy reforms,
                  ecosystem restoration, sustainable land management, and strengthened
                  environmental governance. These achievements are the result of
                  coordinated efforts by the Government of Benin, local communities,
                  development partners, and international initiatives under the United
                  Nations Convention to Combat Desertification (UNCCD).
                </p>
              </div>

              {/* Achievement items */}
              <div className="px-6 sm:px-10 pb-8 space-y-6">
                {achievements.map((item, i) => (
                  <div key={i}>
                    <div className="flex items-start gap-3 mb-2">
                      <span className="shrink-0 mt-1.5 w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-xs">
                        {i + 1}
                      </span>
                      <p className="text-brown font-heading font-semibold text-sm leading-snug pt-0.5">
                        {item.title}
                      </p>
                    </div>
                    <div className="ml-10">
                      <p className="text-brown-light text-sm leading-relaxed mb-2">
                        {item.text}
                      </p>
                      {item.subItems && (
                        <ul className="space-y-1.5 ml-1">
                          {item.subItems.map((sub, j) => (
                            <li key={j} className="flex items-start gap-2">
                              <span className="shrink-0 mt-2 w-1 h-1 rounded-full bg-primary/50" />
                              <p className="text-brown-light text-sm leading-relaxed">
                                {sub}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 8 — Highlights on the Fight Against Land Degradation ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-ivory rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 sm:px-10 pt-8 pb-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-accent-dark font-heading font-semibold text-xs tracking-widest uppercase">
                    Highlights
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brown leading-snug">
                  Highlights on the fight against land degradation in Benin
                </h2>
              </div>

              {/* Intro */}
              <div className="px-6 sm:px-10 py-6">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Benin has made significant progress in combating land degradation
                  through an integrated approach that combines sustainable land
                  management, ecosystem restoration, climate adaptation, and
                  strengthened environmental governance. Guided by the United Nations
                  Convention to Combat Desertification (UNCCD) and the Land
                  Degradation Neutrality (LDN) framework, the country is implementing
                  ambitious actions to restore degraded landscapes while improving
                  rural livelihoods and ecosystem resilience.
                </p>
              </div>

              {/* Key highlights label */}
              <div className="px-6 sm:px-10 pb-4">
                <h3 className="font-heading font-bold text-lg text-brown">
                  Key highlights
                </h3>
              </div>

              {/* Highlight cards */}
              <div className="px-6 sm:px-10 pb-8 space-y-3">
                {highlights.map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-border/50 p-5"
                  >
                    <p className="text-brown font-heading font-semibold text-sm mb-2">
                      {item.title}
                    </p>
                    <ul className="space-y-1.5">
                      {item.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="shrink-0 mt-2 w-1.5 h-1.5 rounded-full bg-accent" />
                          <p className="text-brown-light text-sm leading-relaxed">
                            {point}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}