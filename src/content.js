// All site content lives here. Edit this file to update the website.
// Source: IIChE-ChEMATHON 2027 brochure deck.

export const site = {
  name: 'IIChE-ChEMATHON 2027',
  edition: 'Third edition of the IIChE Hackathon',
  headline: ['React. Build.', 'Ship it.'],
  theme:
    'Engineers powering Atmanirbhar and Viksit Bharat through clean energy, biofuels, AI & IoT and circular economy',
  venueShort: 'NIT Jalandhar, Punjab',
  venue: 'Dr. B. R. Ambedkar NIT Jalandhar, Punjab',
  prizePool: 'Up to Rs. 2,00,000',
  submissionUrl: 'https://forms.gle/x3UgEgCJUuW7Y86r6',
};

// Look and feel of the animated periodic-table background.
export const pulse = {
  accent: '#FF8A3D', // brand accent (logo tile, highlights)
  seconds: 18, // one full pulse cycle per tile; larger = slower
  tileColors: 'periodic', // 'periodic' (element category colours) or 'accent'
};

// `sym` / `cat` give each link the element badge shown in the mobile menu
// (same badges as the section headings).
export const nav = [
  { label: 'About', href: '#about', sym: 'Ab', cat: 'n' },
  { label: 'Guidelines', href: '#guidelines', sym: 'Gl', cat: 'e' },
  { label: 'Problem Statements', href: '/problems', sym: 'Ps', cat: 't' },
  { label: 'Prizes', href: '#prizes', sym: 'Pz', cat: 'h' },
  { label: 'Dates', href: '#dates', sym: 'Dt', cat: 'g' },
  { label: 'Registration Fee', href: '#fees', sym: 'Rg', cat: 'a' },
  { label: 'Sponsors', href: '/sponsors', sym: 'Sp', cat: 'm' },
  { label: 'Committee', href: '#committee', sym: 'Oc', cat: 'l' },
  { label: 'Contact', href: '#contact', sym: 'Ct', cat: 'p' },
  { label: 'Location', href: '/location', sym: 'Lc', cat: 'a' },
];

export const organizers = {
  organizedBy: ['IIChE Doaba Regional Center, NIT Jalandhar', 'IIChE MIT Muzaffarpur Students Chapter'],
  inAssociationWith: ['IIChE Training Institute', 'Indian Chemical Society (ICS)'],
  logos: [
    { src: '/logos/iiche.png', alt: 'Indian Institute of Chemical Engineers' },
    { src: '/logos/nitj.png', alt: 'Dr. B. R. Ambedkar National Institute of Technology Jalandhar' },
    { src: '/logos/mit.png', alt: 'Muzaffarpur Institute of Technology' },
    { src: '/logos/ics.png', alt: 'Indian Chemical Society' },
    { src: '/logos/bis.png', alt: 'Bhumistha Infra Services' },
  ],
};

// `from` / `to` name keys in `dates` below: the date shown on each step runs
// from the start of `from` to the end of `to`, so it follows the admin panel.
export const steps = [
  {
    from: 'ideaOpen', to: 'ideaClose',
    title: 'Submit your idea',
    text: 'Pick a problem statement and submit your idea as a PDF in the prescribed template through the Google Form. Idea submission is free.',
  },
  {
    from: 'screening', to: 'prelim',
    title: 'Screening',
    text: 'Ideas are screened online and the preliminary results are published on this website. Shortlisted teams are informed by email.',
  },
  {
    from: 'comms', to: 'announce',
    title: 'Register for the finale',
    text: 'Shortlisted teams register for the Grand Finale through the Google Form and pay the participation fee; then the final list is announced.',
  },
  {
    from: 'finale', to: 'finale',
    title: 'Grand Finale',
    text: 'Build and present your hardware prototype at NIT Jalandhar. Winners are announced at the close of the finale.',
    highlight: true,
  },
];

// `cat` picks the periodic-table category colour for the theme tile.
export const themes = [
  {
    sym: 'Sh', cat: 'n', title: 'Solar & Green Hydrogen',
    sdg: 'SDG 7 Affordable & Clean Energy · SDG 13 Climate Action',
    missions: 'PM Surya Ghar · National Green Hydrogen Mission',
    problems: [
      'Design a low-cost self-cleaning or cooling system to recover PV output lost to dust.',
      'Engineer a compact green hydrogen electrolyser or storage unit sized for a campus.',
      'Develop a solar thermal or PVT unit supplying process heat to a small chemical plant.',
    ],
  },
  {
    sym: 'Bf', cat: 'e', title: 'Biofuels & Blending',
    sdg: 'SDG 7 Clean Energy · SDG 12 Responsible Production',
    missions: 'E20 to E27 Roadmap · SATAT · 2G Ethanol',
    problems: [
      'Develop a village-scale process converting paddy straw or corn cob into 2G ethanol.',
      'Build a low-cost field kit that verifies ethanol blend and flags adulteration.',
      'Model a blending and storage scheme holding E27 quality stable across Indian climates.',
    ],
  },
  {
    sym: 'Ce', cat: 'g', title: 'Circular Economy',
    sdg: 'SDG 11 Sustainable Cities · SDG 12 Responsible Consumption',
    missions: 'Swachh Bharat · EPR Rules · Plastic Waste Rules',
    problems: [
      'Devise a chemical recycling route turning mixed plastic waste into fuel or feedstock.',
      'Design a decentralised unit converting urban wet waste into biogas or bio-fertiliser.',
      'Create a segregation system for household waste that raises recyclate purity.',
    ],
  },
  {
    sym: 'Mb', cat: 't', title: 'Minerals & Batteries',
    sdg: 'SDG 9 Industry & Innovation · SDG 12 Responsible Production',
    missions: 'Critical Mineral Mission · Battery Waste Rules',
    problems: [
      'Propose a hydrometallurgical route to recover lithium or cobalt from spent EV batteries.',
      'Devise a low-energy route to extract critical minerals from Indian ore or brine.',
      'Design a second-life or safe-disposal scheme for retired lithium-ion battery packs.',
    ],
  },
  {
    sym: 'Cc', cat: 'p', title: 'Carbon Capture (CCS)',
    sdg: 'SDG 13 Climate Action · SDG 9 Industry & Innovation',
    missions: 'NITI Aayog CCUS Roadmap · Net Zero 2070',
    problems: [
      'Develop a low-energy solvent or sorbent for post-combustion CO₂ capture from flue gas.',
      'Design a capture-to-sequestration scheme for an Indian basalt or depleted field.',
      'Build a route turning a cement or fertiliser plant’s CO₂ into a saleable product.',
    ],
  },
  {
    sym: 'Ai', cat: 'l', title: 'AI & IoT Applications',
    sdg: 'SDG 9 Industry & Innovation · SDG 12 Responsible Production',
    missions: 'IndiaAI Mission · Digital India · Industry 4.0',
    problems: [
      'Build a machine-learning soft sensor for a quality variable no online analyser measures.',
      'Deploy a low-cost IoT network for real-time leak, corrosion or emission monitoring.',
      'Create a digital twin or predictive-maintenance model that cuts energy use or downtime.',
    ],
  },
  {
    sym: 'Ew', cat: 'm', title: 'E-Waste & Water',
    sdg: 'SDG 6 Clean Water & Sanitation · SDG 12 Responsible Consumption',
    missions: 'E-Waste Rules 2022 · Jal Jeevan · Namami Gange',
    problems: [
      'Design an urban-mining route recovering gold or copper from discarded circuit boards.',
      'Build a low-cost arsenic, fluoride or iron removal unit for rural groundwater.',
      'Model a zero-liquid-discharge or effluent-reuse scheme for a textile or tannery unit.',
    ],
  },
  {
    sym: 'Ha', cat: 'h', title: 'Healthcare & Agritech',
    sdg: 'SDG 3 Good Health & Well-being · SDG 2 Zero Hunger',
    missions: 'Ayushman Bharat · Bulk Drug Parks · Nano Urea',
    problems: [
      'Design a continuous-flow route for an essential API to cut cost and import reliance.',
      'Develop a controlled-release or nano fertiliser that raises nutrient use efficiency.',
      'Build a low-cost cold chain for vaccines and perishable produce in rural districts.',
    ],
  },
];

export const prizes = [
  { place: '1st place', amount: 'Rs. 1,00,000', highlight: true },
  { place: '2nd place', amount: 'Rs. 50,000' },
  { place: '3rd place', amount: 'Rs. 30,000' },
];

export const prizeNotes = {
  special: 'Plus surprise special prizes for selected teams. Details will be revealed during the Grand Finale.',
  rules: 'Prize money is subject to institute and organizing committee rules.',
};

// Participation guidelines (from the ChEMATHON 2026 website, adapted to 2027).
// `{finale}` is replaced with the Grand Finale dates from the admin panel.
export const guidelines = [
  'Teams are invited for online submission with 3–4 student members, preferably including at least one female participant. Each team may have one mentor, making the total team size 4–5 members.',
  'Teams submit their idea in the prescribed template in PDF format through the Google Form on or before the last date. The preliminary round is judged on the idea submitted.',
  'Results of the preliminary round are published on this website and shortlisted teams are informed by email. Selected teams register for the 36-hour Grand Finale through the Google Form; a team’s participation is confirmed only after the participation fee is paid.',
  'The Grand Finale takes place at Dr. B. R. Ambedkar NIT Jalandhar from {finale}. Three teams are selected as winners and awarded prizes of up to Rs. 1 lakh, Rs. 50,000 and Rs. 30,000.',
];


// Important dates. These are the fallback: when the AMS admin panel has event
// dates for the conference, an entry whose title matches `match` replaces the
// date here (see src/api/eventDates.js). `start` / `end` are YYYY-MM-DD.
// `matchOrder`: lower is matched first, so the more specific patterns win.
export const dates = [
  { key: 'ideaOpen', start: '2026-12-10', label: 'Launch of Problem Statement and Idea Submission',
    match: /(launch|open|start)|problem statement/i, matchOrder: 6 },
  { key: 'ideaClose', start: '2026-12-31', label: 'Closing of Idea Submission',
    match: /(idea|submission).*(deadline|clos|last|end)|(deadline|clos|last date).*(idea|submission)/i, matchOrder: 1 },
  { key: 'screening', start: '2027-01-10', label: 'Screening of Ideas',
    match: /screening/i, matchOrder: 2 },
  { key: 'prelim', start: '2027-01-10', label: 'Prelim Result Publication',
    match: /prelim/i, matchOrder: 3 },
  { key: 'comms', start: '2027-01-15', label: 'Communication of Result with Finalist Teams',
    match: /communicat/i, matchOrder: 4 },
  { key: 'registration', start: '2027-01-20', label: 'Registration of Grand Finale Teams',
    match: /registration/i, matchOrder: 5 },
  { key: 'announce', start: '2027-01-28', label: 'Announcement of Grand Finale Teams',
    match: /announce\w* of|teams? announce|finalists?/i, matchOrder: 7 },
  // The admin panel holds the finale's last day (winner announcement, 20 Feb);
  // the site shows the full three days ending on it.
  { key: 'finale', start: '2027-02-18', end: '2027-02-20', label: 'Grand Finale and Winner Announcement',
    match: /grand finale|winner/i, matchOrder: 8, highlight: true, endsOnAdminDate: true },
];

export const fees = {
  rows: [
    { who: 'Student (UG / PG)', member: 'Rs. 1000', nonMember: 'Rs. 1500' },
    { who: 'Research Scholar', member: 'Rs. 1500', nonMember: 'Rs. 2000' },
  ],
  note: 'Fees apply per candidate. Idea submission is free; the fee applies only to the Grand Finale.',
  qr: '/pay-qr.png',
  info: [
    'No spot registration.',
    'The registration fee covers accommodation and food only.',
    'Organizers do not reimburse travel or hardware expenses.',
  ],
};

// Sponsorship (same amounts as ChEMATHON 2026, confirmed for 2027), shown as
// cards on /sponsors. `sym` / `cat` style each card's element tile.
export const sponsorship = {
  intro: 'Partner with IIChE-ChEMATHON 2027 and put your brand in front of chemical engineering students, researchers and faculty from across India.',
  groups: [
    {
      title: 'Sponsorship packages',
      tiers: [
        { category: 'Title Sponsor', amount: 'Rs. 3,50,000', sym: 'Ts', cat: 'h', highlight: true },
        { category: 'Platinum', amount: 'Rs. 2,30,000', sym: 'Pt', cat: 't' },
        { category: 'Gold', amount: 'Rs. 1,10,000', sym: 'Au', cat: 't' },
        { category: 'Silver', amount: 'Rs. 80,000', sym: 'Ag', cat: 't' },
      ],
    },
    {
      title: 'Hospitality & kits',
      tiers: [
        { category: 'Lunch', amount: 'Rs. 1,00,000', per: 'per day', sym: 'Lu', cat: 'g' },
        { category: 'Dinner', amount: 'Rs. 1,25,000', per: 'per day', sym: 'Dn', cat: 'g' },
        { category: 'High Tea', amount: 'Rs. 50,000', per: 'per day', sym: 'Ht', cat: 'g' },
        { category: 'Registration Kit', amount: 'Rs. 75,000', sym: 'Rk', cat: 'e' },
      ],
    },
  ],
  // Contact for sponsorship enquiries (bottom of /sponsors).
  contact: {
    note: 'To sponsor IIChE-ChEMATHON 2027 or to discuss a custom package, contact the organizing team.',
    phones: ['+91-9572544094', '+91-9830752111'],
    email: 'chemathon2027@gmail.com',
  },
};

const P = (name, title) => ({ name, title });
export const committee = [
  { role: 'Chief Patron', people: [P('Prof. (Dr.) J. S. Yadav', 'Chairperson, Board of Governors, NIT Jalandhar')] },
  {
    role: 'Patrons',
    people: [
      P('Prof. Binod Kumar Kanaujia', 'Director, NIT Jalandhar'),
      P('Prof. M. K. Jha', 'Principal, MIT Muzaffarpur'),
      P('Prof. C. Karthikeyan', 'President, IIChE, Kolkata'),
      P('Prof. G. D. Yadav, Padmashree', 'Emeritus Professor, Ex-VC, ICT Mumbai'),
    ],
  },
  { role: 'Co-Patron', people: [P('Prof. Anish Kumar Sachdeva', 'Registrar, NIT Jalandhar')] },
  {
    role: 'Chairpersons',
    people: [P('Dr. Ajay Bansal', 'Professor, NIT Jalandhar'), P('Dr. Shailendra Bajpai', 'Professor, NIT Jalandhar')],
  },
  {
    role: 'Convenors',
    people: [
      P('Dr. Jatinder Kumar Ratan', 'Professor & Head, Department of Chemical Engineering, NIT Jalandhar'),
      P('Dr. Renu Gupta', 'Professor, NIT Jalandhar'),
      P('Dr. Poonam Gera', 'Professor, NIT Jalandhar'),
      P('Dr. Avijit Ghosh', 'Director, IIChE Training Institute, Kolkata'),
    ],
  },
  {
    role: 'Organizing Secretaries',
    people: [
      P('Dr. Neetu Divya', 'Assistant Professor, NIT Jalandhar'),
      P('Dr. Anurag Kumar Tiwari', 'Assistant Professor, NIT Jalandhar'),
      P('Dr. Shadab Rabbani', 'Assistant Professor, MIT Muzaffarpur'),
      P('Prof. Ashish Kumar', 'Assistant Professor, MIT Muzaffarpur'),
      P('Prof. Sanjay Kumar Choudhary', 'Assistant Professor, MIT Muzaffarpur'),
      P('Prof. Devanshu Srivastava', 'Assistant Professor (G), MIT Muzaffarpur'),
    ],
  },
];

// `{finale}` in an answer is replaced with the Grand Finale dates from the admin panel.
export const faq = [
  {
    q: 'Who is eligible, and how many members can a team have?',
    a: 'Teams have 3–4 student members (UG, PG or research scholars), preferably including at least one female participant, plus up to one mentor: 4–5 members in all.',
  },
  {
    q: 'Who can be a mentor?',
    a: 'Mentors must be faculty members or industry professionals with relevant experience.',
  },
  {
    q: 'Is there a fee to submit an idea?',
    a: 'No. Idea submission is free. The registration fee applies only to teams selected for the Grand Finale.',
  },
  {
    q: 'Is the fee per team or per person?',
    a: 'Per candidate. Students (UG / PG) pay Rs. 1000 as IIChE members or Rs. 1500 otherwise; research scholars pay Rs. 1500 or Rs. 2000. The fee covers accommodation and food.',
  },
  {
    q: 'Is the preliminary round online?',
    a: 'Yes. The preliminary round is held online and judged on the idea PDF your team submits through the Google Form.',
  },
  {
    q: 'What happens if my idea is shortlisted?',
    a: 'You are informed by email and register for the Grand Finale. At the finale you build your prototype and present your solution and demo to the judges in 5–10 minutes.',
  },
  {
    q: 'Can I register on the spot?',
    a: 'No. There is no on-spot registration; all participants must register online before the deadline.',
  },
  {
    q: 'Can I change my team members after registration?',
    a: 'No. Once team registration closes, team members cannot be changed.',
  },
  {
    q: 'Are travel or hardware costs reimbursed?',
    a: 'No. The organizers do not reimburse travel or hardware expenses.',
  },
  {
    q: 'When and where is the Grand Finale?',
    a: '{finale} at Dr. B. R. Ambedkar NIT Jalandhar, Punjab.',
  },
];

// AMS common template pages (admin panel → Common Template), by id.
// location: the "How to reach" page shown at /location.
export const templatePages = {
  location: '6b1aaf58d01ae41e4b2426ac',
};

export const contact = {
  phones: ['+91-9572544094', '+91-9830752111'],
  email: 'chemathon2027@gmail.com',
  website: 'https://chemathon2027.nitj.ac.in',
};
