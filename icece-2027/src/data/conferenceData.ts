/**
 * CENTRALIZED EDITABLE CONFERENCE CONFIGURATION
 * --------------------------------------------------------------------------
 * All verified Pallavan College of Engineering details are pre-filled.
 * Unconfirmed dates, guests, speakers, committee members, fees, and external
 * links are clearly marked as editable placeholders. Update this single file
 * when official details are finalized.
 */

export interface SpeakerProfile {
  id: string;
  name: string;
  designation: string;
  organization: string;
  location: string;
  researchInterest: string;
  bio?: string;
  profileUrl?: string;
  photoUrl?: string; // Provide path/URL once speaker photo is confirmed
  isPlaceholder: boolean;
}

export interface CommitteeRole {
  role: string;
  group: 'leadership' | 'organizing' | 'committees';
  members: Array<{
    name: string;
    designation: string;
    affiliation: string;
    isPlaceholder: boolean;
  }>;
}

export interface ImportantDateItem {
  id: string;
  label: string;
  date: string;
  note: string;
  highlight?: boolean;
}

export interface RegistrationCategory {
  id: string;
  category: string;
  audience: string;
  indianFee: string;
  internationalFee: string;
  includes: string[];
  featured?: boolean;
}

export const CONFERENCE_CONFIG = {
  // ---- Institution (Verified) ----
  institution: {
    shortName: 'PCE',
    name: 'Pallavan College of Engineering',
    department: 'Department of Electronics and Communication Engineering',
    established: 1997,
    trust: 'Pallavan Educational Trust (Est. 1985)',
    affiliation: 'Affiliated to Anna University, Chennai',
    approval: 'Approved by AICTE, New Delhi',
    addressLine1: 'Thimmasamudram (Near Whitegate)',
    addressLine2: 'Kanchipuram, Tamil Nadu – 631502, India',
    fullAddress:
      'Pallavan College of Engineering, Thimmasamudram (Near Whitegate), Kanchipuram, Tamil Nadu – 631502, India',
    phone: '044-27277967',
    email: 'pce_kanchi@rediffmail.com',
    conferenceEmail: 'icece2027@pallavan.edu.in', // Editable conference desk email
    website: 'http://www.pallavan.edu.in',
    campusPhotoUrl: '/campus.jpg',
    coordinates: { lat: 12.78627, lng: 79.65122 },
    // Google Maps embed pointing to Pallavan College of Engineering, Thimmasamudram, Kanchipuram
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Pallavan%20College%20of%20Engineering%20Thimmasamudram%20Kanchipuram%20631502&t=&z=15&ie=UTF8&iwloc=&output=embed',
    labs: [
      'Communication Systems & Linear Integrated Circuits (LIC) Lab',
      'Optical & Microwave Engineering Lab',
      'Microprocessors & Microcontrollers Lab',
      'VLSI & Digital Signal Processing (DSP) Lab',
      'Electronic Devices & Circuits Lab',
      'Electronic System Design Lab',
    ],
  },

  // ---- Conference Identity ----
  conference: {
    acronym: 'ICECE 2027',
    year: '2027',
    fullTitle:
      'International Conference on Emerging Innovations in Electronics and Communication Engineering',
    displayDates: 'Dates To Be Announced • 2027',
    venue: 'Pallavan College of Engineering, Kanchipuram, Tamil Nadu, India',
    mode: 'Hybrid Mode (Confirmation Pending)',
    // Editable action URLs — replace with official Google Form / CMT / EasyChair URLs
    registrationUrl: 'https://forms.gle/REPLACE-WITH-ICECE2027-REGISTRATION-FORM',
    submissionUrl: 'mailto:pce_kanchi@rediffmail.com?subject=ICECE%202027%20Paper%20Submission%20Inquiry',
    brochureUrl: '#submission',
    tickerItems: [
      'ICECE 2027 — Dates To Be Announced',
      'Pallavan College of Engineering, Kanchipuram',
      'Call for Papers — Opening Soon',
      'Department of Electronics & Communication Engineering',
      '10 Emerging Technical Tracks',
      'Thimmasamudram, Tamil Nadu – 631502',
    ],
  },

  // ---- Hero / Section Highlights ----
  stats: [
    { value: 1997, label: 'Institution Established', suffix: '' },
    { value: 10, label: 'Technical Research Tracks', suffix: '+' },
    { value: 6, label: 'Specialized ECE Laboratories', suffix: '' },
    { value: 4, label: 'Participant Categories', suffix: '' },
  ],

  // ---- Technical Themes (All 10 Required Areas) ----
  themes: [
    {
      id: 'ai-ml',
      number: '01',
      title: 'Artificial Intelligence & Machine Learning',
      summary:
        'Edge AI, deep learning architectures, explainable models, and intelligent signal inference for next-generation electronics.',
      iconName: 'BrainCircuit',
    },
    {
      id: 'vlsi',
      number: '02',
      title: 'VLSI & Semiconductor Technology',
      summary:
        'Low-power IC design, SoC verification, FPGA prototyping, FinFET/GAA devices, and sustainable semiconductor packaging.',
      iconName: 'Cpu',
    },
    {
      id: 'iot',
      number: '03',
      title: 'Internet of Things',
      summary:
        'Smart sensing architectures, LPWAN connectivity, industrial automation, digital twins, and energy-autonomous IoT nodes.',
      iconName: 'Network',
    },
    {
      id: '5g-6g',
      number: '04',
      title: '5G & 6G Communication',
      summary:
        'mmWave and THz communications, massive MIMO, reconfigurable intelligent surfaces, and ultra-reliable low-latency links.',
      iconName: 'Radio',
    },
    {
      id: 'embedded-robotics',
      number: '05',
      title: 'Embedded Systems & Robotics',
      summary:
        'Real-time operating systems, autonomous navigation, sensor fusion, drone avionics, and human-robot collaborative control.',
      iconName: 'Bot',
    },
    {
      id: 'signal-image',
      number: '06',
      title: 'Signal & Image Processing',
      summary:
        'Adaptive filtering, speech & acoustic analytics, computer vision, compressive sensing, and multispectral imaging.',
      iconName: 'Waves',
    },
    {
      id: 'antenna-microwave',
      number: '07',
      title: 'Antenna & Microwave Engineering',
      summary:
        'Phased arrays, metamaterial antennas, wearable RF systems, radar waveforms, and passive microwave circuit integration.',
      iconName: 'Antenna',
    },
    {
      id: 'wsn',
      number: '08',
      title: 'Wireless Sensor Networks',
      summary:
        'Energy-efficient routing protocols, cooperative localization, distributed environmental monitoring, and mesh reliability.',
      iconName: 'Share2',
    },
    {
      id: 'biomedical',
      number: '09',
      title: 'Biomedical Electronics',
      summary:
        'Wearable biosensors, ECG/EEG neural signal decoding, point-of-care diagnostics, and assistive medical instrumentation.',
      iconName: 'Activity',
    },
    {
      id: 'cybersecurity',
      number: '10',
      title: 'Cybersecurity & Communication Networks',
      summary:
        'Hardware security modules, post-quantum cryptography, zero-trust telecom architectures, and intrusion detection systems.',
      iconName: 'ShieldCheck',
    },
  ] as const,

  // ---- Chief Guest (Editable Placeholder — Do not invent details) ----
  chiefGuest: {
    id: 'chief-guest-1',
    name: 'Dr. vARSHINI SRI B',
    designation: 'Professor & Head',
    organization: 'Vellore Institute of Technology (VIT), Vellore',
    location: 'Chennai, India',
    researchInterest: 'Electronics, Communication Systems & Emerging Technologies',
    bio: 'Official Chief Guest profile, academic biography, and verified institutional affiliation will be published here once formally confirmed by the Pallavan College of Engineering organizing committee.',
    profileUrl: '',
    photoUrl: '/varshini.jpg', // Placeholder image path; replace with official photo URL once confirmed
    isPlaceholder: false,
  } as SpeakerProfile,

  // ---- Keynote Speakers (Editable Placeholders — Do not invent details) ----
  keynoteSpeakers: [
    {
      id: 'speaker-1',
      name: '[Keynote Speaker 1 — TBD]',
      designation: '[Professor / Senior Research Scientist]',
      organization: '[University / Research Laboratory]',
      location: '[Country]',
      researchInterest: '5G/6G Wireless Systems & Reconfigurable Intelligent Surfaces',
      bio: 'Speaker profile and keynote abstract will be updated upon official confirmation.',
      profileUrl: '',
      photoUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'speaker-2',
      name: '[Keynote Speaker 2 — TBD]',
      designation: '[Principal Engineer / Associate Professor]',
      organization: '[Institution / Semiconductor Organization]',
      location: '[Country]',
      researchInterest: 'VLSI Design, Low-Power Silicon & Edge AI Accelerators',
      bio: 'Speaker profile and keynote abstract will be updated upon official confirmation.',
      profileUrl: '',
      photoUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'speaker-3',
      name: '[Keynote Speaker 3 — TBD]',
      designation: '[Director / Research Chair]',
      organization: '[Academic Institution / Industry R&D]',
      location: '[Country]',
      researchInterest: 'Biomedical Electronics, Biosensors & Smart Healthcare',
      bio: 'Speaker profile and keynote abstract will be updated upon official confirmation.',
      profileUrl: '',
      photoUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'speaker-4',
      name: '[Keynote Speaker 4 — TBD]',
      designation: '[Faculty / Technical Lead]',
      organization: '[Partner University / Telecom Lab]',
      location: '[Country]',
      researchInterest: 'Cybersecurity, Secure IoT & Next-Generation Networking',
      bio: 'Speaker profile and keynote abstract will be updated upon official confirmation.',
      profileUrl: '',
      photoUrl: '',
      isPlaceholder: true,
    },
  ] as SpeakerProfile[],

  // ---- Organizing Committee (Editable Roles & Placeholders) ----
  committee: [
    {
      role: 'Chief Patron',
      group: 'leadership',
      members: [
        {
          name: '[Name — To Be Updated]',
          designation: '[Chairman / Managing Trustee]',
          affiliation: 'Pallavan Educational Trust, Kanchipuram',
          isPlaceholder: true,
        },
      ],
    },
    {
      role: 'Patron',
      group: 'leadership',
      members: [
        {
          name: '[Name — To Be Updated]',
          designation: '[Secretary / Correspondent]',
          affiliation: 'Pallavan College of Engineering',
          isPlaceholder: true,
        },
      ],
    },
    {
      role: 'Conference Chair',
      group: 'leadership',
      members: [
        {
          name: '[Name — To Be Updated]',
          designation: '[Principal]',
          affiliation: 'Pallavan College of Engineering',
          isPlaceholder: true,
        },
      ],
    },
    {
      role: 'Conference Co-Chair',
      group: 'leadership',
      members: [
        {
          name: '[Name — To Be Updated]',
          designation: '[Dean / Vice Principal]',
          affiliation: 'Pallavan College of Engineering',
          isPlaceholder: true,
        },
      ],
    },
    {
      role: 'Convenor',
      group: 'organizing',
      members: [
        {
          name: '[Name — To Be Updated]',
          designation: '[Head of the Department, ECE]',
          affiliation: 'Dept. of ECE, Pallavan College of Engineering',
          isPlaceholder: true,
        },
      ],
    },
    {
      role: 'Organizing Secretary',
      group: 'organizing',
      members: [
        {
          name: '[Name — To Be Updated]',
          designation: '[Associate / Assistant Professor, ECE]',
          affiliation: 'Dept. of ECE, Pallavan College of Engineering',
          isPlaceholder: true,
        },
        {
          name: '[Name — To Be Updated]',
          designation: '[Assistant Professor, ECE]',
          affiliation: 'Dept. of ECE, Pallavan College of Engineering',
          isPlaceholder: true,
        },
      ],
    },
    {
      role: 'Technical Committee',
      group: 'committees',
      members: [
        {
          name: '[Faculty / Reviewer Member — TBD]',
          designation: '[Track Chair — Signal & Communication]',
          affiliation: 'Dept. of ECE, Pallavan College of Engineering',
          isPlaceholder: true,
        },
        {
          name: '[Faculty / Reviewer Member — TBD]',
          designation: '[Track Chair — VLSI & Embedded]',
          affiliation: 'Dept. of ECE, Pallavan College of Engineering',
          isPlaceholder: true,
        },
        {
          name: '[Faculty / Reviewer Member — TBD]',
          designation: '[Track Chair — AI, IoT & Security]',
          affiliation: 'Dept. of ECE, Pallavan College of Engineering',
          isPlaceholder: true,
        },
      ],
    },
    {
      role: 'Advisory Committee',
      group: 'committees',
      members: [
        {
          name: '[External Academic Expert — TBD]',
          designation: '[Professor / Research Advisor]',
          affiliation: '[National / International University]',
          isPlaceholder: true,
        },
        {
          name: '[Industry Advisory Expert — TBD]',
          designation: '[Principal Architect / R&D Head]',
          affiliation: '[Industry Partner Organization]',
          isPlaceholder: true,
        },
        {
          name: '[International Advisor — TBD]',
          designation: '[Faculty / Scientist]',
          affiliation: '[Global Partner Institution]',
          isPlaceholder: true,
        },
      ],
    },
  ] as CommitteeRole[],

  // ---- Important Dates (All Editable Placeholders) ----
  importantDates: [
    {
      id: 'open',
      label: 'Paper Submission Opening',
      date: 'TBD',
      note: 'Portal opens for original full-length research papers.',
    },
    {
      id: 'deadline',
      label: 'Paper Submission Deadline',
      date: 'TBD',
      note: 'Final date for manuscript upload across all 10 tracks.',
      highlight: true,
    },
    {
      id: 'notification',
      label: 'Acceptance Notification',
      date: 'TBD',
      note: 'Authors receive peer-review decisions and feedback.',
    },
    {
      id: 'camera-ready',
      label: 'Camera-Ready Paper Submission',
      date: 'TBD',
      note: 'Final formatted manuscripts with review revisions.',
    },
    {
      id: 'reg-deadline',
      label: 'Registration Deadline',
      date: 'TBD',
      note: 'Author registration closes for proceedings inclusion.',
    },
    {
      id: 'conference-dates',
      label: 'Conference Dates',
      date: '2027 (TBD)',
      note: 'Main international technical sessions & keynotes.',
      highlight: true,
    },
  ] as ImportantDateItem[],

  // ---- Registration Categories (All Fees Remain Placeholders) ----
  registrationCategories: [
    {
      id: 'students',
      category: 'Students',
      audience: 'UG / PG Engineering & Science Students',
      indianFee: 'INR TBD',
      internationalFee: 'USD TBD',
      includes: [
        'Conference kit & participation badge',
        'Access to keynote & technical sessions',
        'Official certificate of presentation / attendance',
        'Refreshments & working lunch',
      ],
    },
    {
      id: 'scholars',
      category: 'Research Scholars',
      audience: 'Ph.D. & M.S. (By Research) Scholars',
      indianFee: 'INR TBD',
      internationalFee: 'USD TBD',
      featured: true,
      includes: [
        'Proceedings access (digital)',
        'Full access to all tracks & panel discussions',
        'Paper presentation slot & official certificate',
        'Conference kit, refreshments & working lunch',
      ],
    },
    {
      id: 'academicians',
      category: 'Academicians',
      audience: 'Faculty Members & University Researchers',
      indianFee: 'INR TBD',
      internationalFee: 'USD TBD',
      includes: [
        'Digital conference proceedings & kit',
        'All keynote addresses & technical tracks',
        'Session networking & academic collaboration',
        'Presentation certificate, refreshments & lunch',
      ],
    },
    {
      id: 'industry',
      category: 'Industry Professionals',
      audience: 'R&D Engineers, Architects & Delegates',
      indianFee: 'INR TBD',
      internationalFee: 'USD TBD',
      includes: [
        'Executive delegate pass & proceedings',
        'Access to keynotes & industry-academia forums',
        'Official delegate certificate',
        'Priority networking, refreshments & lunch',
      ],
    },
  ] as RegistrationCategory[],

  // ---- Social Links (Editable) ----
  socials: [
    { label: 'Official Website', url: 'http://www.pallavan.edu.in', iconName: 'Globe' },
    { label: 'Email Conference Desk', url: 'mailto:pce_kanchi@rediffmail.com', iconName: 'Mail' },
    { label: 'Phone Inquiry', url: 'tel:04427277967', iconName: 'Phone' },
  ],
};
