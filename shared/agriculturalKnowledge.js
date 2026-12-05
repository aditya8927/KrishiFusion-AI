/**
 * Curated agricultural knowledge dataset grounded in practices documented by
 * ICAR, Krishi Vigyan Kendras (KVKs), Bihar Agricultural University (BAU Sabour),
 * and FAO integrated farming guidelines.
 * Used both for the Farming Techniques Library UI (offline-capable) and
 * for grounding Gemini AI recommendations.
 */
export const TECHNIQUE_CATEGORIES = [
  'Integrated farming',
  'Intercropping',
  'Aquaculture integration',
  'Beekeeping integration',
  'Agroforestry',
  'Crop rotation',
  'Sequential cropping',
  'Mixed cropping',
];

export const AGRICULTURAL_KNOWLEDGE = [
  {
    id: 'rice-fish-integrated',
    name: 'Rice + Fish Integrated Farming',
    shortName: 'Rice + Fish',
    category: 'Aquaculture integration',
    originRegions: ['China (Qingtian Rice-Fish System, FAO GIAHS)', 'India (Assam, West Bengal, North Bihar lowlands)', 'Bangladesh'],
    practiceStatus: 'Established in high-water lowlands; requires proper field bunds and refuge trench',
    seasons: ['Kharif'],
    landTypes: ['lowland'],
    waterRequirements: ['high'],
    soilTypes: ['clay', 'clay loam', 'alluvial', 'loam'],
    minBudgetINR: 15000,
    shortDescription:
      'Growing paddy alongside compatible fish species such as Rohu, Catla, or Common Carp by digging a small refuge trench or pond along one side of the field.',
    description:
      'In integrated rice-fish farming, a 10–15% perimeter or corner refuge trench (about 1–1.5 m deep) is excavated inside a bunded lowland paddy plot. During monsoon/Kharif, fish swim into the flooded rice field, eat weeds and insect pests, and add natural manure, while rice provides shade and organic matter.',
    suitableConditions: [
      'Lowland fields with clay or clay-loam soil capable of holding standing water for 4–5 months',
      'Reliable high water availability or monsoon rainfall with controlled drainage',
      'Strong, raised earthen bunds (at least 0.5–1 m above peak water level) to prevent fish escape',
      'Zero or minimal synthetic pesticide spraying compatible with fish safety',
    ],
    benefits: [
      'Generates dual harvest (paddy grain plus table fish) from the same plot',
      'Fish help control paddy weeds and stem/leaf pests naturally',
      'Fish droppings improve soil nutrient cycling and reduce fertilizer need',
      'Better nutritional security and diversified cash flow for smallholders',
    ],
    limitations: [
      'Unsuitable for upland, sandy, or drought-prone plots that cannot hold standing water',
      'Severe flash flooding can wash fish over bunds if overflow screens are absent',
      'Chemical pesticides toxic to fish cannot be used in the paddy',
      'Requires initial earthwork cost for trench excavation and bund strengthening',
    ],
    implementationOverview: [
      'Raise and compact field bunds before monsoon; install bamboo/mesh screens at water inlets and outlets.',
      'Excavate a fish refuge trench (10–15% of field area, 1–1.5 m deep) along the lower edge or perimeter.',
      'Transplant water-tolerant, tall/medium-duration paddy varieties with slightly wider row spacing.',
      'Release fingerlings (e.g., Rohu, Catla, Mrigal, or Common Carp) 15–20 days after paddy transplanting once roots establish.',
      'Provide supplementary low-cost feed (rice bran + mustard oil cake) and monitor water depth and dissolved oxygen.',
    ],
    biharRelevance:
      'Suitable for waterlogged chaurs, mauns, and lowland paddy belts of North Bihar (Darbhanga, Madhubani, Saharsa, Supaul, Katihar, Purnia, East/West Champaran) where water stagnates naturally during Kharif, provided flood-screened bunds are built.',
    references: [
      {
        id: 'FAO-GIAHS-RICE-FISH',
        title: 'FAO — Rice-Fish Culture & Qingtian Integrated Rice-Fish Systems',
        url: 'https://www.fao.org/giahs/giahsaroundtheworld/designated-sites/asia-and-the-pacific/qingtian-rice-fish-culture-system/en/',
      },
      {
        id: 'ICAR-CIFA-RICE-FISH',
        title: 'ICAR-Central Institute of Freshwater Aquaculture (CIFA) — Rice-Fish Integration',
        url: 'https://cifa.nic.in/',
      },
    ],
    visualizationType: 'rice-fish',
  },
  {
    id: 'rice-duck-integrated',
    name: 'Rice + Duck Integrated Farming',
    shortName: 'Rice + Duck',
    category: 'Integrated farming',
    originRegions: ['Japan (Aigamo Rice-Duck Method)', 'China', 'Bangladesh', 'Eastern India'],
    practiceStatus: 'Established traditional & modern ecological practice; needs predator protection',
    seasons: ['Kharif'],
    landTypes: ['lowland', 'flat'],
    waterRequirements: ['high', 'medium'],
    soilTypes: ['clay', 'clay loam', 'alluvial', 'loam'],
    minBudgetINR: 8000,
    shortDescription:
      'Releasing small flocks of foraging ducks into transplanted paddy fields so they eat weeds and insects while producing eggs or meat.',
    description:
      'Adapted from Japan’s Aigamo system and practiced in Bangladesh and Eastern India, ducklings are introduced into paddy fields 15–20 days after transplanting. Ducks paddle through muddy water, uprooting young weeds, aerating the root zone, eating snails and pests, and depositing nutrient-rich droppings.',
    suitableConditions: [
      'Bunded paddy field with shallow standing water (5–15 cm) during vegetative growth',
      'Simple bamboo/net fencing around the plot and a night shelter for predators',
      'Pesticide-free paddy cultivation during the period ducks forage in the field',
      'Access to local Khaki Campbell or Indian Runner ducklings and local egg/meat demand',
    ],
    benefits: [
      'Reduces hand-weeding labour and herbicide expense',
      'Adds regular egg income alongside seasonal paddy harvest',
      'Ducks stir muddy water, improving oxygen supply to rice roots',
      'Lower earthwork cost than rice-fish farming',
    ],
    limitations: [
      'Requires daily herding, night shelter, and protection against stray dogs, jackals, and birds of prey',
      'Ducks must be removed once paddy reaches flowering/grain-filling stage so they do not eat rice panicles',
      'Not suitable if neighbouring plots spray heavy pesticides that drift into field water',
    ],
    implementationOverview: [
      'Build a low-cost bamboo and thatch duck shelter on the field bund and put 1 m mesh perimeter fencing.',
      'Transplant rice at 25 × 20 cm spacing so ducks can swim easily between rows.',
      'Introduce 15–20 day old ducklings (approx. 100–120 per acre, scaled to smaller plots) 2–3 weeks after transplanting.',
      'Remove ducks from the paddy at panicle initiation/flowering and move them to nearby ponds or bund pens.',
    ],
    biharRelevance:
      'Promising low-capital option for smallholder lowlands in Kosi, Seemanchal, and Mithila regions (Kishanganj, Araria, Purnia, Madhubani, Begusarai) where ponds and wet fields exist near homesteads.',
    references: [
      {
        id: 'FAO-RICE-DUCK',
        title: 'FAO — Integrated Rice-Duck Farming Systems',
        url: 'https://www.fao.org/agriculture/crops/thematic-sitemap/theme/spi/scpi-home/managing-ecosystems/integrated-pest-management/en/',
      },
      {
        id: 'ICAR-BAU-SABOUR',
        title: 'Bihar Agricultural University (BAU), Sabour — Integrated Farming Research',
        url: 'https://bausabour.ac.in/',
      },
    ],
    visualizationType: 'rice-duck',
  },
  {
    id: 'maize-beans-intercropping',
    name: 'Maize + Beans / Cowpea Intercropping',
    shortName: 'Maize + Beans',
    category: 'Intercropping',
    originRegions: ['India (Bihar, UP, MP)', 'Mesoamerica (Milpa tradition)', 'East Africa'],
    practiceStatus: 'Widely proven and recommended by ICAR & KVKs across Bihar',
    seasons: ['Kharif', 'Rabi', 'Zaid'],
    landTypes: ['upland', 'flat', 'sloped'],
    waterRequirements: ['low', 'medium'],
    soilTypes: ['sandy loam', 'loam', 'alluvial', 'red loam'],
    minBudgetINR: 6000,
    shortDescription:
      'Growing short-duration legumes such as cowpea (lobia), French bean, or urad/moong between wider rows of maize to harvest two crops with less water.',
    description:
      'Maize grows tall with deep roots and wide row spacing (60–75 cm), leaving sunlight and soil space open during the first 45–50 days. Planting dwarf/bushy legumes like cowpea, green gram (moong), or rajma/French bean between maize rows suppresses weeds, fixes atmospheric nitrogen, and provides an early pulse or green pod harvest.',
    suitableConditions: [
      'Well-drained upland or medium-upland soils without prolonged waterlogging',
      'Low to moderate irrigation availability (critical at maize tasseling/silking)',
      'Balanced row spacing (e.g., 1:1 or 2:2 paired maize-legume rows)',
    ],
    benefits: [
      'Legume nitrogen fixation improves soil fertility for both crops and the next season',
      'Faster cash flow from green bean/cowpea pods (45–60 days) before maize harvest',
      'Ground cover reduces soil moisture evaporation and weed growth',
      'Low investment cost and works well on small fragmented plots',
    ],
    limitations: [
      'Waterlogged lowlands will rot legume and maize roots',
      'Aggressive climbing beans can lodge maize stalks if non-bushy varieties are chosen poorly',
      'Requires care during inter-row weeding',
    ],
    implementationOverview: [
      'Prepare well-drained raised beds or ridges if light monsoon waterlogging is possible.',
      'Sow maize at 60–75 cm row spacing and plant 1–2 rows of bush cowpea, moong, or French bean in between.',
      'Apply basal phosphorus and reduced nitrogen as legumes contribute biological nitrogen.',
      'Harvest green pods/pulses early (45–65 days), leaving crop residue as mulch for maize.',
    ],
    biharRelevance:
      'Highly suitable for Bihar’s major maize belt (Begusarai, Khagaria, Samastipur, Purnia, Katihar, Vaishali, Saran, Bhagalpur) across Rabi and Kharif uplands.',
    references: [
      {
        id: 'ICAR-IIMR-MAIZE',
        title: 'ICAR-Indian Institute of Maize Research — Maize Intercropping Systems',
        url: 'https://iimr.icar.gov.in/',
      },
      {
        id: 'BAU-SABOUR-KVK',
        title: 'Bihar Agricultural University & KVK Advisory',
        url: 'https://bausabour.ac.in/',
      },
    ],
    visualizationType: 'maize-beans',
  },
  {
    id: 'mustard-beekeeping',
    name: 'Mustard + Beekeeping (Apiculture) Integration',
    shortName: 'Mustard + Beekeeping',
    category: 'Beekeeping integration',
    originRegions: ['India (Muzaffarpur & Vaishali Bihar, Punjab, Haryana, Rajasthan)'],
    practiceStatus: 'Established, profitable KVK-supported model in Bihar',
    seasons: ['Rabi'],
    landTypes: ['upland', 'flat'],
    waterRequirements: ['low', 'medium'],
    soilTypes: ['loam', 'sandy loam', 'alluvial', 'clay loam'],
    minBudgetINR: 10000,
    shortDescription:
      'Placing honeybee colonies near or along Rabi mustard fields to boost mustard pollination while harvesting high-value mustard honey.',
    description:
      'Mustard blooms heavily in winter (December–February) with abundant nectar and pollen. Placing 4–6 Apis mellifera or Apis cerana bee boxes per acre along safe field edges enables cross-pollination—which can improve mustard seed set and oil content—while producing pure mustard honey and beeswax with almost no extra land required.',
    suitableConditions: [
      'Flowering Rabi mustard crop (or mustard + nearby litchi/sunflower/clover forage)',
      'Shaded, dry corner on the field bund away from cattle and stagnant water',
      'Strict avoidance of broad-spectrum insecticides during flowering; spray only safe botanicals at dusk if essential',
      'Basic beekeeping training from a local KVK or bee-keeper group',
    ],
    benefits: [
      'Zero extra farmland required — hives occupy tiny bund space',
      'Cross-pollination improves mustard pod filling and seed yield',
      'Honey harvest provides high-value, non-perishable income',
      'Works well even in low-water Rabi fields',
    ],
    limitations: [
      'If neighboring farmers spray toxic insecticides during bloom, bee colonies can suffer heavy loss',
      'Mustard bloom lasts only 35–45 days; bees need migration or supplementary sugar feeding in lean months',
      'Requires handling confidence and protective veil/smoker',
    ],
    implementationOverview: [
      'Acquire 2–5 starter bee boxes (Apis mellifera or native Apis cerana) from a certified KVK/apiary.',
      'Place hives on brick/wooden stands facing east/southeast in a dry, shaded edge of the mustard plot.',
      'Maintain a shallow clean water dish with pebbles near hives for bee hydration.',
      'Harvest capped honey frames with a hand extractor without harming brood frames.',
    ],
    biharRelevance:
      'Bihar (especially Muzaffarpur, Vaishali, Samastipur, Saran, East Champaran) is one of India’s premier honey belts; integrating beekeeping with Rabi mustard and spring litchi orchards fits existing farmer networks.',
    references: [
      {
        id: 'NBB-INDIA',
        title: 'National Bee Board (NBB), Ministry of Agriculture & Farmers Welfare',
        url: 'https://nbb.gov.in/',
      },
      {
        id: 'ICAR-AICRP-BEES',
        title: 'ICAR — Beekeeping & Pollination Services',
        url: 'https://icar.org.in/',
      },
    ],
    visualizationType: 'mustard-beekeeping',
  },
  {
    id: 'sugarcane-potato-intercropping',
    name: 'Autumn Sugarcane + Potato / Onion Intercropping',
    shortName: 'Sugarcane + Potato',
    category: 'Intercropping',
    originRegions: ['India (North Bihar, Uttar Pradesh)', 'ICAR-IISR Lucknow recommendations'],
    practiceStatus: 'Proven ICAR-IISR commercial practice for autumn-planted sugarcane',
    seasons: ['Rabi', 'Zaid'],
    landTypes: ['flat', 'upland'],
    waterRequirements: ['medium', 'high'],
    soilTypes: ['loam', 'clay loam', 'alluvial', 'sandy loam'],
    minBudgetINR: 22000,
    shortDescription:
      'Growing short-duration potato, onion, or mustard between wide ridges of autumn-planted sugarcane to generate early income during sugarcane’s slow initial growth.',
    description:
      'Sugarcane takes 10–12 months to harvest and grows slowly during winter months. When planted in October–November at 90–120 cm row spacing, the open inter-row space can grow one full crop of potato (90 days) or onion/garlic. Potato earthing-up and fertilizer also benefit the emerging sugarcane.',
    suitableConditions: [
      'Fertile, well-drained alluvial or loamy soil with assured irrigation',
      'Higher working capital for quality seed tubers and ridge preparation',
      'Access to cold storage or winter vegetable mandis for potato/onion sale',
    ],
    benefits: [
      'Generates quick cash in 3 months while sugarcane continues for the rest of the year',
      'Potato fertilization and weed control support better sugarcane tillering',
      'Higher total annual income per acre than sole sugarcane',
    ],
    limitations: [
      'Requires higher upfront capital and labour for ridges, planting, and potato digging',
      'Poor drainage causes tuber rot',
      'Not suitable for low-budget or drought-stressed farms',
    ],
    implementationOverview: [
      'Plant autumn sugarcane in trenches/furrows spaced 90–120 cm apart in October–November.',
      'Plant 1–2 rows of early-maturing potato (e.g., Kufri Pukhraj / Kufri Khyati) on the raised ridges between sugarcane.',
      'Give light, frequent irrigations avoiding furrow flooding.',
      'Harvest potatoes in January–February and earth up sugarcane rows immediately afterward.',
    ],
    biharRelevance:
      'Ideal for sugarcane belts of West Champaran, East Champaran, Gopalganj, Siwan, Saran, and Samastipur where sugar mills operate alongside winter potato demand.',
    references: [
      {
        id: 'ICAR-IISR-SUGARCANE',
        title: 'ICAR-Indian Institute of Sugarcane Research (IISR) — Sugarcane Intercropping',
        url: 'https://iisr.icar.gov.in/',
      },
    ],
    visualizationType: 'sugarcane-potato',
  },
  {
    id: 'mango-vegetables-agroforestry',
    name: 'Mango Orchard + Shade-Tolerant Vegetables / Turmeric',
    shortName: 'Mango + Vegetables',
    category: 'Agroforestry',
    originRegions: ['India (Bihar, UP, Maharashtra)', 'ICAR-CISH Agroforestry models'],
    practiceStatus: 'Established multi-tier horticulture model',
    seasons: ['Kharif', 'Rabi', 'Zaid'],
    landTypes: ['upland', 'flat'],
    waterRequirements: ['medium', 'low'],
    soilTypes: ['loam', 'sandy loam', 'alluvial'],
    minBudgetINR: 12000,
    shortDescription:
      'Cultivating vegetables, pulses, ginger, or turmeric in the sunlit alleys between mango trees so orchards yield regular seasonal income.',
    description:
      'Mango trees are typically spaced 8–10 meters apart, leaving 60–75% of the land open in young orchards and filtered shade in mature orchards. Young orchards can grow okra, cowpea, cabbage, pea, or mustard; mature shaded orchards excel with turmeric, ginger, or elephant foot yam (ol).',
    suitableConditions: [
      'Existing young or mature mango/litchi orchard on well-drained upland or flat land',
      'Moderate irrigation access for vegetable/spice intercrops',
      'Careful shallow tillage outside tree root drip zones (leave 1.5 m clear basin around trunks)',
    ],
    benefits: [
      'Turns unproductive early orchard years (1–5 years) into steady seasonal income',
      'Turmeric and ginger thrive in partial orchard shade where sun-loving crops fail',
      'Orchard irrigation and weeding maintain healthier fruit trees',
    ],
    limitations: [
      'Heavy tractor ploughing too close to tree trunks damages feeder roots',
      'Do not plant tall crops like sugarcane inside young orchards as they shade saplings',
      'Orchard pesticide sprays must match vegetable pre-harvest safety intervals',
    ],
    implementationOverview: [
      'Keep a 1.5–2 m weed-free, unploughed basin around each mango trunk.',
      'In young orchards (<5 yrs), plant vegetables (okra, pea, radish, tomato) or pulses in central alleys.',
      'In mature shaded orchards (>6 yrs), plant turmeric, ginger, or elephant foot yam on raised beds.',
      'Apply organic compost/FYM separately to tree basins and intercrop beds.',
    ],
    biharRelevance:
      'Widely relevant to mango and litchi orchard districts like Bhagalpur (Zardalu mango), Darbhanga, Muzaffarpur, Vaishali, East Champaran, and Banka.',
    references: [
      {
        id: 'ICAR-CISH-MANGO',
        title: 'ICAR-Central Institute for Subtropical Horticulture — Orchard Intercropping',
        url: 'https://cish.icar.gov.in/',
      },
    ],
    visualizationType: 'mango-vegetables',
  },
  {
    id: 'wheat-chickpea-intercropping',
    name: 'Wheat + Chickpea (Chana) / Mustard Mixed & Strip Cropping',
    shortName: 'Wheat + Chickpea',
    category: 'Mixed cropping',
    originRegions: ['India (Bihar, MP, UP, Rajasthan)', 'ICAR-IIPR Kanpur'],
    practiceStatus: 'Traditional drought-resilient Rabi practice validated by ICAR',
    seasons: ['Rabi'],
    landTypes: ['upland', 'flat'],
    waterRequirements: ['low', 'medium'],
    soilTypes: ['clay loam', 'loam', 'sandy loam', 'alluvial', 'unknown'],
    minBudgetINR: 5500,
    shortDescription:
      'Growing drought-hardy chickpea (chana) or mustard in strips alongside wheat to stabilize winter yields under limited irrigation.',
    description:
      'In dry or semi-irrigated Rabi regions of South Bihar, relying solely on wheat carries risk if winter rains fail or tube-well water is limited. Strip-cropping wheat and chickpea (e.g., 4 rows wheat : 2 rows chickpea, or 6:2) taps different root depths, saves irrigation water, fixes nitrogen, and protects farm income.',
    suitableConditions: [
      'Rabi season on medium-to-upland or Tal/Diara soils with 1–2 irrigations or residual moisture',
      'Well-drained soil (chickpea suffers if over-irrigated)',
      'Low investment budget seeking low-risk staple grain + pulse output',
    ],
    benefits: [
      'Low water requirement compared to pure high-input wheat',
      'Chickpea adds protein-rich pulse and improves soil nitrogen',
      'If one crop faces weather stress or price dip, the second buffers income',
      'Very affordable seed and low external input requirement',
    ],
    limitations: [
      'Heavy flood irrigation meant for wheat can cause wilt/rot in chickpea if not grown on separate strips',
      'Mechanical combine harvesting is harder when crops mature on different dates; strip rows help manual harvest',
    ],
    implementationOverview: [
      'Sow in distinct strips (4 rows wheat alternating with 2 rows chickpea) rather than random broadcasting for easy management.',
      'Use wilt-resistant chickpea seed treated with Rhizobium + Trichoderma (if available from KVK).',
      'Give wheat strips light irrigation at crown root initiation (21 days) while avoiding excess water on chickpea strips.',
    ],
    biharRelevance:
      'Well suited for South Bihar drought-prone and limited-irrigation districts (Gaya, Aurangabad, Nawada, Jamui, Banka, Kaimur, Rohtas, Jehanabad, Arwal) and Mokama Tal areas.',
    references: [
      {
        id: 'ICAR-IIPR-PULSES',
        title: 'ICAR-Indian Institute of Pulses Research — Pulse Intercropping',
        url: 'https://iipr.icar.gov.in/',
      },
    ],
    visualizationType: 'wheat-chickpea',
  },
  {
    id: 'vegetable-intercropping-systems',
    name: 'Multi-Tier Vegetable Intercropping (Okra/Maize + Spinach/Coriander/Radish)',
    shortName: 'Vegetable Intercropping',
    category: 'Sequential cropping',
    originRegions: ['India (Bihar peri-urban belts, West Bengal, Odisha)'],
    practiceStatus: 'Proven high-turnover smallholder system near towns and haats',
    seasons: ['Kharif', 'Rabi', 'Zaid'],
    landTypes: ['upland', 'flat'],
    waterRequirements: ['medium'],
    soilTypes: ['loam', 'sandy loam', 'alluvial'],
    minBudgetINR: 8000,
    shortDescription:
      'Pairing fast-maturing leafy greens or root vegetables (spinach, coriander, radish) between slower-growing main vegetables (okra, brinjal, cauliflower).',
    description:
      'Small farmers near local haats and towns can maximize every square meter by growing 25–40 day short-cycle greens (coriander, palak, radish) on ridge sides or between wider rows of brinjal, okra, cauliflower, or chilli. Early greens pay for weeding and fertilizer before the main crop fruits.',
    suitableConditions: [
      'Well-drained loamy soil with assured light irrigation',
      'Regular family or local labour for frequent picking and marketing',
      'Access to local village market (haat) or town mandi within transport reach',
    ],
    benefits: [
      'Cash income starts within 30–40 days from leafy/root intercrops',
      'Better weed suppression and efficient use of drip/furrow irrigation',
      'Spreads market price risk across 2–3 vegetables',
    ],
    limitations: [
      'Perishable vegetables require timely harvest and nearby market access',
      'Higher labour need during picking',
      'Unsuitable for waterlogged lowlands or distant farms without transport',
    ],
    implementationOverview: [
      'Prepare raised beds or ridges (60–75 cm apart) for main crop (cauliflower/brinjal/okra).',
      'Sow fast-growing coriander, spinach, or radish on bed edges or inter-rows at the same time.',
      'Harvest leafy greens in 30–45 days, leaving clean space and fertilizer for main crop fruiting.',
    ],
    biharRelevance:
      'Strong fit for peri-urban and Ganga-belt vegetable corridors (Patna, Nalanda, Vaishali, Hajipur, Samastipur, Muzaffarpur, Bhagalpur, Gaya).',
    references: [
      {
        id: 'ICAR-IIVR-VEG',
        title: 'ICAR-Indian Institute of Vegetable Research (IIVR) — Vegetable Cropping Systems',
        url: 'https://iivr.icar.gov.in/',
      },
    ],
    visualizationType: 'vegetable-intercropping',
  },
  {
    id: 'makhana-fish-water-chestnut',
    name: 'Makhana + Fish / Water Chestnut Sequential Pond Farming',
    shortName: 'Makhana + Fish',
    category: 'Crop rotation',
    originRegions: ['India (Mithilanchal & Kosi belt of Bihar — ICAR-RCER Research Centre for Makhana, Darbhanga)'],
    practiceStatus: 'Established ICAR-validated Bihar specialty model in shallow wetlands',
    seasons: ['Kharif', 'Rabi'],
    landTypes: ['lowland'],
    waterRequirements: ['high'],
    soilTypes: ['clay', 'clay loam', 'alluvial'],
    minBudgetINR: 20000,
    shortDescription:
      'Integrating Makhana (fox nut) cultivation in shallow bunded fields (1–1.5 ft water) with compatible fish or post-harvest Rabi crops.',
    description:
      'Developed by ICAR Research Centre for Makhana (Darbhanga), the field-based Makhana system grows Makhana in just 30–45 cm of standing water from February–August, allowing farmers either to integrate hardy fish in a small refuge or drain the plot in September for Rabi wheat/berseem/vegetables.',
    suitableConditions: [
      'Water-retentive clay/alluvial lowland with dependable water for 6–7 months',
      'Access to Makhana seed/seedlings and processing/harvest labour',
      'Suitable bunding to maintain 30–45 cm water depth',
    ],
    benefits: [
      'High-value GI-tagged Mithila Makhana crop suited to waterlogged land where other crops fail',
      'Enables a second Rabi crop after drainage or fish harvest from a corner refuge',
    ],
    limitations: [
      'Skilled labour needed for bottom-mud Makhana seed collection and popping',
      'Requires 30–45 cm steady water depth; unsuitable for dry uplands',
    ],
    implementationOverview: [
      'Prepare bunded shallow field (30–45 cm water) and transplant Makhana seedlings (Swarna Vaidehi) in Feb–March.',
      'Maintain water level and add small fish refuge if water depth permits.',
      'Harvest Makhana seeds in August–September; optionally drain field for Rabi wheat/lentil.',
    ],
    biharRelevance:
      'Native specialty of North Bihar (Darbhanga, Madhubani, Saharsa, Supaul, Purnia, Katihar, Araria, Kishanganj, Sitamarhi).',
    references: [
      {
        id: 'ICAR-RCER-MAKHANA',
        title: 'ICAR-Research Complex for Eastern Region (RCER) — Makhana Research Centre, Darbhanga',
        url: 'https://icarrcer.icar.gov.in/',
      },
    ],
    visualizationType: 'rice-fish',
  },
  {
    id: 'sole-millet-pulses-dryland',
    name: 'Low-Water Millet (Ragi/Jowar) + Red Gram / Chickpea Dryland Plan',
    shortName: 'Millets + Pulses',
    category: 'Crop rotation',
    originRegions: ['India (South Bihar plateaus, Jharkhand border, rainfed regions)'],
    practiceStatus: 'Established low-cost climate-resilient practice',
    seasons: ['Kharif', 'Rabi'],
    landTypes: ['upland', 'sloped'],
    waterRequirements: ['low'],
    soilTypes: ['sandy loam', 'red loam', 'loam', 'unknown'],
    minBudgetINR: 4000,
    shortDescription:
      'A low-budget, drought-tolerant plan pairing hardy millets (finger millet/sorghum) or pearl millet with pigeonpea (arhar) on dry uplands.',
    description:
      'When water availability is low, soil is light or sloped, and budget is tight, high-water crops like paddy or fish farming fail. Hardy millets combined with deep-rooted arhar (pigeonpea) survive dry spells, hold sloped soil against erosion, require very little cash input, and provide food and market grain.',
    suitableConditions: [
      'Dry upland or gently sloped field with rainfed or minimal irrigation',
      'Low investment budget seeking minimal risk of total crop failure',
    ],
    benefits: [
      'Very low seed and irrigation cost',
      'Deep-rooted arhar survives dry spells after millets are harvested',
      'Prevents soil erosion on sloped uplands',
    ],
    limitations: [
      'Arhar stays in the field 6–8 months, limiting quick winter sowing on the exact same strip',
      'Lower peak yield per acre than irrigated vegetables, though far safer in drought',
    ],
    implementationOverview: [
      'Sow 2–4 rows of short-duration millet/maize alternating with 1 row of pigeonpea (arhar) at onset of monsoon.',
      'Harvest millet in 90–100 days while arhar continues growing on residual soil moisture.',
      'Harvest arhar pods in winter/early spring.',
    ],
    biharRelevance:
      'Best suited for dry upland and undulating pockets in Gaya, Jamui, Banka, Nawada, Kaimur, and Rohtas.',
    references: [
      {
        id: 'ICAR-IIMR-MILLETS',
        title: 'ICAR-Indian Institute of Millets Research — Dryland Millet-Pulse Systems',
        url: 'https://www.millets.res.in/',
      },
    ],
    visualizationType: 'maize-beans',
  },
];

export function getRelevantKnowledge(farmerInput = {}) {
  const season = String(farmerInput.season || '').toLowerCase();
  const water = String(farmerInput.waterAvailability || '').toLowerCase();
  const landType = String(farmerInput.landType || '').toLowerCase();
  const currentCrop = String(farmerInput.currentCrop || '').toLowerCase();
  const goals = Array.isArray(farmerInput.objectives)
    ? farmerInput.objectives.map((g) => String(g).toLowerCase())
    : [];

  return AGRICULTURAL_KNOWLEDGE.map((item) => {
    let score = 0;
    if (season && item.seasons.some((s) => s.toLowerCase() === season)) score += 3;
    if (water && item.waterRequirements.some((w) => w.toLowerCase() === water)) score += 3;
    if (landType && item.landTypes.some((l) => l.toLowerCase() === landType)) score += 2;
    if (currentCrop && (item.name.toLowerCase().includes(currentCrop) || item.description.toLowerCase().includes(currentCrop))) {
      score += 4;
    }
    if (goals.some((g) => g.includes('fish')) && item.category === 'Aquaculture integration') score += 3;
    if (goals.some((g) => g.includes('bee')) && item.category === 'Beekeeping integration') score += 3;
    if (goals.some((g) => g.includes('water')) && item.waterRequirements.includes('low')) score += 2;
    if (goals.some((g) => g.includes('investment')) && item.minBudgetINR <= 8000) score += 2;
    return { item, score };
  })
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
