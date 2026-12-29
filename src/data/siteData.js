export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_STATS = [
  { value: '1,500 ft', label: 'Max Drilling Depth' },
  { value: '4,800+', label: 'Borewells Completed' },
  { value: '98.4%', label: 'Water Strike Accuracy' },
]

export const SERVICES = [
  {
    id: 'drilling',
    title: 'Borewell Drilling',
    subtitle: 'DTH & Rotary Rig Operations',
    depth: 'Up to 1,500 ft',
    diameter: '4.5" to 12" Casing',
    description:
      'High-torque hydraulic Down-The-Hole (DTH) and mud-rotary drilling engineered for hard granite, basalt, and alluvial strata with zero borehole deviation.',
    highlights: ['Heavy-duty MS & uPVC casing', 'High-pressure air compressor flushing', 'Residential, farm & industrial rigs'],
  },
  {
    id: 'surveys',
    title: 'Water Surveys',
    subtitle: '3D Resistivity & Aquifer Mapping',
    depth: 'Subsurface Scan 2,000 ft',
    diameter: 'PIN-Point Fracture Zones',
    description:
      'Scientific Vertical Electrical Sounding (VES) and electromagnetic geophysical scanning to locate deep fracture aquifers before a single inch is drilled.',
    highlights: ['Hydrogeological site report', 'Yield & depth estimation', 'Eliminates dry-bore risk'],
  },
  {
    id: 'pumps',
    title: 'Pump Installation',
    subtitle: 'Submersible & Solar Pumping',
    depth: '0.5 HP to 75 HP Systems',
    diameter: 'ISI Grade Stainless Steel',
    description:
      'Precision sizing, lowering, and electrical commissioning of high-head multi-stage submersible pumps, HDPE column pipes, and automated dry-run control panels.',
    highlights: ['Custom head-flow matching', 'Heavy-duty GI / UPVC column pipes', 'VFD & smart starter panels'],
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    subtitle: 'Camera Inspection & Flushing',
    depth: '24/7 Breakdown Support',
    diameter: 'Desilting & Re-boring',
    description:
      'End-to-end borewell rehabilitation including HD underwater borehole camera inspection, high-pressure air-surge desilting, and stuck-pump retrieval.',
    highlights: ['HD borehole video diagnostics', 'Air-jetting & chemical cleaning', 'Annual maintenance contracts'],
  },
]

export const WHY_CHOOSE_US = [
  {
    id: 'experience',
    metric: '25+',
    unit: 'Years',
    title: 'Proven Field Experience',
    description:
      'Over two decades mapping and drilling complex Deccan trap, granite, and coastal aquifers across 4,800+ residential, agricultural, and industrial sites.',
    points: ['ISO 9001:2015 certified safety workflows', '100% transparent per-foot billing', 'Government & industrial compliance'],
  },
  {
    id: 'machinery',
    metric: '18',
    unit: 'Modern Rigs',
    title: 'Modern Hydraulic Machinery',
    description:
      'Fleet of computerized Atlas Copco & Sandvik high-CFM twin-compressor DTH rigs capable of drilling 600 ft in a single shift with minimal site footprint.',
    points: ['1,200 CFM / 350 PSI twin compressors', 'Laser-aligned verticality control', 'Low-noise urban compact rigs'],
  },
  {
    id: 'team',
    metric: '45+',
    unit: 'Specialists',
    title: 'Certified Expert Team',
    description:
      'In-house hydrogeologists, master drillers, and pump electrical engineers working as one unified crew from geological survey to first water flow.',
    points: ['M.Sc. Hydrogeologists on every survey', 'Experienced rig operators & welders', 'Dedicated post-install support desk'],
  },
]

export const PROJECTS = [
  {
    id: 'agri-estate',
    title: '680 ft Agricultural Aquifer',
    category: 'Agriculture',
    location: 'Nashik Belt, MH',
    depth: '680 ft',
    yield: '14,500 LPH',
    rig: 'High-CFM DTH Rig',
    summary:
      'Executed 3D resistivity mapping followed by 6.5-inch basalt borewell drilling, striking twin high-yield fracture zones for 40-acre drip irrigation.',
  },
  {
    id: 'industrial-plant',
    title: 'Industrial Process Manifold',
    category: 'Industrial',
    location: 'Sanand GIDC, GJ',
    depth: '1,120 ft',
    yield: '28,000 LPH',
    rig: 'Twin-Compressor Rotary',
    summary:
      'Turnkey deep industrial borewell with 10-inch MS slotted casing, 25 HP SS submersible pump array, VFD automation, and inline flow telemetry.',
  },
  {
    id: 'residential-towers',
    title: 'Skyline Township Supply',
    category: 'Residential',
    location: 'Wakad, Pune',
    depth: '840 ft',
    yield: '18,200 LPH',
    rig: 'Compact Urban DTH',
    summary:
      'Zero-vibration urban drilling inside an active 14-tower gated community with sanitary surface grouting and dual automated changeover pumps.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Hydrogeological Survey',
    duration: 'Day 1',
    description:
      'Our geologists run multi-electrode resistivity scans on your plot to pinpoint exact fracture depth, rock strata thickness, and optimal drilling coordinates.',
  },
  {
    step: '02',
    title: 'Rig Mobilization & Drilling',
    duration: 'Day 2',
    description:
      'Heavy hydraulic DTH or rotary rig deploys on-site. Precision drilling progresses through topsoil and hard bedrock with real-time cuttings logging.',
  },
  {
    step: '03',
    title: 'Casing & Air Flushing',
    duration: 'Day 2–3',
    description:
      'ISI-grade MS or ribbed uPVC casing seals loose upper strata, followed by high-pressure compressed air flushing to clear silt and measure true yield.',
  },
  {
    step: '04',
    title: 'Pump Setup & Commissioning',
    duration: 'Day 3–4',
    description:
      'Matched submersible pump, HDPE column piping, dry-run protection panel, and pressure gauge are installed and load-tested for clean continuous output.',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Deshmukh',
    role: 'Managing Director, Sahyadri Agro Farms',
    project: '820 ft Farm Borewell + Solar Pump',
    rating: 5,
    quote:
      'Two earlier local drillers gave us dry holes. Amidhara Borewell ran their 3D water survey first, pinpointed a fracture at 640 ft, and delivered 15,000 LPH in 9 hours flat.',
  },
  {
    id: 2,
    name: 'Vikram Patel',
    role: 'Plant Head, Apex Precision Forgings',
    project: '1,100 ft Industrial Twin-Bore System',
    rating: 5,
    quote:
      'Their crew operated like clockwork inside our industrial plant. Transparent per-foot depth log, solid MS casing welds, and a stainless pump manifold that has run 24/7 for two years.',
  },
  {
    id: 3,
    name: 'Ananya Kulkarni',
    role: 'Secretary, Crestview Residency',
    project: '740 ft Urban Society Borewell & Rehab',
    rating: 5,
    quote:
      'Even in a tight apartment driveway, their compact rig finished cleanly without disturbing residents. Their borehole camera inspection also revived our 10-year-old second bore.',
  },
  {
    id: 4,
    name: 'Harpreet Singh Gill',
    role: 'Project Engineer, Horizon Infra',
    project: 'Multi-Site Commercial Water Supply',
    rating: 5,
    quote:
      'From resistivity reports to yield certificates, every number matched reality. Easily the most disciplined and technically equipped borewell contractor we have worked with.',
  },
]

export const COMPANY_INFO = {
  name: 'Amidhara Borewell',
  tagline: 'Drilling & Hydro Engineering',
  phone: '+91 98250 44710',
  altPhone: '+91 20 2684 9920',
  email: 'quotes@amidharaborewell.in',
  address: 'Plot 42, Industrial Estate Phase-II, Chakan MIDC, Pune 410501, India',
  hours: 'Mon – Sun: 6:00 AM – 9:00 PM (24/7 Emergency Rig Dispatch)',
  gst: '27AABCT8921K1Z5',
  iso: 'ISO 9001:2015 Certified',
}
