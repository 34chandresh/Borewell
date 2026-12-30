export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Work In Action', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const PRODUCTS = [
  {
    id: 'pump-05hp',
    name: '0.5 HP Submersible Pump',
    desc: 'Ideal for domestic use and small water requirements',
    price: '₹5,500',
    gst: '*Price inclusive of GST',
    power: '0.5 HP',
    phase: 'Single Phase',
    head: 'Up to 30 meters',
    flow: 'Up to 1800 LPH',
    features: [
      'Power: 0.5 HP',
      'Energy efficient motor',
      'Corrosion-resistant body',
      'Built-in thermal overload protection',
      'Easy installation and maintenance',
      '1-year warranty',
    ],
    img: '/images/products/product.webp',
  },
  {
    id: 'pump-1hp',
    name: '1 HP Submersible Pump',
    desc: 'Perfect for medium-sized homes and agricultural needs',
    price: '₹6,500',
    gst: '*Price inclusive of GST',
    power: '1 HP',
    phase: 'Single Phase',
    head: 'Up to 45 meters',
    flow: 'Up to 3600 LPH',
    features: [
      'Power: 1 HP',
      'High-performance motor',
      'Stainless steel construction',
      'Thermal protection',
      'Low maintenance design',
      '1-year warranty',
    ],
    img: '/images/products/product.webp',
  },
  {
    id: 'pump-15hp',
    name: '1.5 HP Submersible Pump',
    desc: 'Suitable for farms and larger residential applications',
    price: '₹9,000',
    gst: '*Price inclusive of GST',
    power: '1.5 HP',
    phase: 'Single/Three Phase',
    head: 'Up to 60 meters',
    flow: 'Up to 5400 LPH',
    features: [
      'Power: 1.5 HP',
      'Heavy-duty motor',
      'Superior build quality',
      'Enhanced protection features',
      'Efficient water delivery',
      '1-year warranty',
    ],
    img: '/images/products/product.webp',
  },
]

export const HERO_STATS = [
  { value: '1,500 ft', label: 'Max Drilling Depth' },
  { value: '1,500+', label: 'Happy Customers' },
  { value: '4.9★', label: 'Google Verified Rating' },
]

export const SERVICES = [
  {
    id: 'drilling',
    title: 'Borewell Drilling',
    subtitle: 'Hydraulic Tractor-Mounted DTH & Rotary Rigs',
    depth: 'Up to 1,500 ft',
    diameter: 'Residential, Farm & Industrial',
    description:
      'Professional borewell drilling services in Vadodara using advanced hydraulic tractor-mounted DTH and rotary rigs. We deliver fast, accurate drilling for residential, industrial, and agricultural water needs with expert groundwater guidance.',
    highlights: [
      'Up to 1,500 ft rotary & DTH depth',
      'Compact tractor-mounted rigs for city plots',
      'Groundwater survey point selection',
    ],
  },
  {
    id: 'surveys',
    title: 'Installation & Water Testing',
    subtitle: 'Complete Borewell Setup & TDS / pH Checks',
    depth: '3–7 Days Turnaround',
    diameter: 'ISI HDPE & PVC Casing',
    description:
      'Complete borewell installation in Vadodara including heavy-duty ISI-grade PVC and HDPE casing setup, submersible motor fitting, plus water quality testing for TDS levels, pH, hardness, and drinking or industrial suitability.',
    highlights: [
      'TDS, pH & hardness water testing',
      'ISI-grade PVC & HDPE casing pipes',
      'Long-term structural borewell sealing',
    ],
  },
  {
    id: 'pumps',
    title: 'Submersible Pump Solutions',
    subtitle: '0.5 HP to 1.5 HP+ Pump Sales, Fitting & Wiring',
    depth: 'Single & Three Phase',
    diameter: 'Stainless Steel Pumps',
    description:
      'Specialized submersible pump installation, repair, and replacement in Vadodara across leading capacities (0.5 HP, 1 HP, 1.5 HP and higher) with HDPE/PVC column pipes, control panels, starters, and automatic water flow systems.',
    highlights: [
      'Energy-efficient 0.5 HP – 1.5 HP+ pumps',
      'Starter panel, cable wiring & fitting',
      '1-year warranty & thermal overload safety',
    ],
  },
  {
    id: 'maintenance',
    title: 'Repair, Flushing & 24/7 Support',
    subtitle: 'Cleaning, Maintenance & Emergency Breakdowns',
    depth: '24/7 Emergency Service',
    diameter: 'Same-Day Vadodara Dispatch',
    description:
      'Expert borewell repair, high-pressure air-compressor flushing, cleaning, and maintenance in Vadodara to resolve low water flow, pipe blockage, or stuck submersible motor issues — backed by 24/7 day-and-night emergency support.',
    highlights: [
      'High-pressure compressor bore flushing',
      'Same-day pump & motor troubleshooting',
      '24/7 emergency response across Vadodara',
    ],
  },
]

export const WHY_CHOOSE_US = [
  {
    id: 'experience',
    metric: '18+',
    unit: 'Years',
    title: '18+ Years Field Experience',
    description:
      'Over 18 years serving Vadodara and nearby Gujarat regions with 1,500+ satisfied residential, agricultural, and industrial borewell customers.',
    points: [
      'Experienced & certified drilling crew',
      'Transparent per-foot upfront pricing',
      '100% water success rate commitment',
    ],
  },
  {
    id: 'machinery',
    metric: '3–7',
    unit: 'Days',
    title: 'Modern Hydraulic Machinery',
    description:
      'High-capacity tractor-mounted DTH and rotary rigs engineered for narrow residential plots, agricultural farms, and industrial estates.',
    points: [
      'Tractor-mounted & deep rotary rigs',
      'High-pressure air compressor flushing',
      'Precision vertical drilling technology',
    ],
  },
  {
    id: 'team',
    metric: '4.9★',
    unit: 'Google Rated',
    title: '24/7 Vadodara Support Team',
    description:
      'Dedicated local team in Tarsali, Vadodara providing geological water surveys, pump fitting, water testing, and round-the-clock emergency service.',
    points: [
      'Tarsali, Gotri, Manjalpur & GIDC coverage',
      'Complete pump, wiring & pipe setup',
      '24/7 customer support & breakdown care',
    ],
  },
]

export const PROJECTS = [
  {
    id: 'agri-estate',
    title: 'Agricultural Farm Borewell',
    category: 'Agriculture',
    location: 'Waghodia Road, Vadodara',
    depth: '920 ft',
    yield: 'High Yield',
    rig: 'Heavy Rotary & DTH Rig',
    summary:
      'Deep rock agricultural borewell drilling along Waghodia Road with heavy-duty ISI-grade HDPE casing and 1.5 HP submersible pump setup for reliable farm irrigation.',
  },
  {
    id: 'industrial-plant',
    title: 'Industrial Estate Borewell',
    category: 'Industrial',
    location: 'Makarpura GIDC, Vadodara',
    depth: '1,250 ft',
    yield: 'Continuous Supply',
    rig: 'Heavy-Duty Rotary Rig',
    summary:
      'High-capacity commercial and industrial borewell installation in Makarpura GIDC featuring corrosion-resistant casing, air-compressor flushing, and water TDS testing.',
  },
  {
    id: 'residential-towers',
    title: 'Residential Society Borewell',
    category: 'Residential',
    location: 'Gotri, Vadodara',
    depth: '780 ft',
    yield: 'Steady Output',
    rig: 'Tractor Hydraulic Rig',
    summary:
      'Compact tractor-mounted hydraulic rig operation inside a residential neighborhood in Gotri with low-noise drilling, submersible motor wiring, and 1 HP pump commissioning.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Groundwater Survey & Inspection',
    duration: 'Day 1',
    description:
      'Our team visits your Vadodara site and conducts geological and geophysical groundwater checks to pinpoint the strongest drilling point before work starts.',
  },
  {
    step: '02',
    title: 'Hydraulic Rig Drilling',
    duration: 'Day 2–3',
    description:
      'Modern tractor-mounted DTH or heavy rotary machinery drills cleanly up to target depth with precision alignment for residential, farm, or commercial plots.',
  },
  {
    step: '03',
    title: 'ISI Casing & Compressor Flushing',
    duration: 'Day 3–5',
    description:
      'Heavy-duty ISI-grade PVC or HDPE casing pipes protect the borehole walls, followed by high-pressure air-compressor flushing for clean, silt-free water flow.',
  },
  {
    step: '04',
    title: 'Pump Installation & Water Testing',
    duration: 'Day 5–7',
    description:
      'Matched single/three-phase submersible pump, starter panel wiring, and TDS/pH water quality checks are completed for long-term trouble-free performance.',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Drashti Gevariya',
    role: 'Verified Google Customer · Vadodara',
    project: 'Borewell Drilling & Water Service',
    rating: 5,
    quote:
      'I recently used the service of Amidhara Borewell and I am very satisfied with their work. The team arrived on time and completed the work in a professional manner. They checked the location carefully before starting and used good equipment.',
  },
  {
    id: 2,
    name: 'Mayur Karmur',
    role: 'Verified Google Customer · Vadodara',
    project: 'Borewell Drilling Work',
    rating: 5,
    quote:
      'Best for drilling, and working good, and the owner is gentle-natured. Fulfilled my request and requirements cleanly, so I highly recommend working with Amidhara Borewell.',
  },
  {
    id: 3,
    name: 'Komil Sharda',
    role: 'Verified Google Customer · Vadodara',
    project: 'Borewell Drilling & Service',
    rating: 4.5,
    quote:
      'The team arrived on time and handled the work professionally. They explained the drilling process clearly, used proper equipment, and finished within the promised time. Overall, a reliable and trustworthy borewell service with reasonable pricing.',
  },
  {
    id: 4,
    name: 'Meetrajsinh Rathod',
    role: 'Verified Google Customer · Vadodara',
    project: 'Borewell Support & Drilling',
    rating: 5,
    quote:
      'Amidhara Borewell provides very good customer support and quality work. The staff is experienced and cooperative, and they explained the entire drilling process clearly. I recommend them for dependable Borewell Service and Water Drilling.',
  },
  {
    id: 5,
    name: 'Solanki Harshit',
    role: 'Verified Google Customer · Tarsali, Vadodara',
    project: 'Borewell Service & Equipment',
    rating: 4,
    quote:
      'Amidhara Borewell in Tarsali, Vadodara provides excellent service with skilled staff and modern equipment. Their team handled the entire drilling process smoothly and maintained great professionalism throughout.',
  },
  {
    id: 6,
    name: 'Henish Rana',
    role: 'Verified Google Customer · Vadodara',
    project: 'Borewell Drilling Contractor',
    rating: 5,
    quote:
      'Good experience with Amidhara Borewell. The staff was cooperative and handled the drilling work very efficiently. They completed the work within the expected time and maintained proper communication throughout.',
  },
]

export const FAQS = [
  {
    question: 'What is the deepest borewell that can be drilled in Vadodara?',
    answer:
      'Using advanced rotary and DTH drilling machinery, we can drill borewells up to 1,500 feet deep depending on the soil structure and groundwater level in your area.',
  },
  {
    question: 'Which borewell drilling techniques do you use?',
    answer:
      'We use modern Rotary and DTH (Down-The-Hole) drilling technology, which ensures faster drilling and greater precision for residential, commercial, and agricultural projects.',
  },
  {
    question: 'How long does a borewell installation take in Vadodara?',
    answer:
      'Most borewell drilling and installation projects take around 3–7 days depending on depth and soil conditions.',
  },
  {
    question: 'Do you provide water quality testing services?',
    answer:
      'Yes, we offer complete water testing including TDS, pH, hardness and safety checks to ensure the water is suitable for drinking or usage.',
  },
  {
    question: 'Do you offer borewell maintenance and repair?',
    answer:
      'Yes, we provide repair, cleaning, pump servicing, borewell flushing, and troubleshooting for low water output or pump failure.',
  },
  {
    question: 'Which locations do you cover?',
    answer:
      'We serve the entire Vadodara region including Tarsali, Manjalpur, Makarpura, Atladara, Gotri, Waghodia Road, Ajwa Road, and nearby areas across Gujarat.',
  },
  {
    question: 'Do you provide emergency borewell services?',
    answer:
      'Yes, we offer 24/7 emergency borewell and submersible pump support for urgent breakdowns.',
  },
  {
    question: 'What is the approximate cost of a borewell in Vadodara?',
    answer:
      'Borewell drilling cost depends on depth, diameter, soil, and pump type. Contact us for a free estimate.',
  },
  {
    question: 'How do you check water availability before drilling?',
    answer:
      'We perform geological and geophysical groundwater surveys to ensure the most promising drilling point.',
  },
]

export const COMPANY_INFO = {
  name: 'Amidhara Borewell',
  tagline: 'Drilling & Hydro Engineering',
  phone: '+91 91066 04895',
  altPhone: '+91 98251 26833',
  email: 'infoamidharaborewell@gmail.com',
  address: 'Sahajanand Krupa Society, F/120, Tarsali, Vadodara, Gujarat 390009',
  hours: 'Mon – Sun: Open 24 Hours (24/7 Emergency Support)',
  areaServed: 'Vadodara & Gujarat',
}
