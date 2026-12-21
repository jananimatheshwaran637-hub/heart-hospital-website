/**
 * Centralized Hospital Configuration
 * ----------------------------------
 * Replace bracketed placeholder fields with verified institutional details,
 * clinician names, credentials, phone numbers, and hospital statistics.
 * No fabricated names, medical claims, awards, or statistics are included.
 */

export const SITE = {
  brand: 'HEART HOSPITAL',
  tagline: 'Institute of Cardiac Care',
  heroHeadlineLine1: 'COMPASSIONATE CARE.',
  heroHeadlineLine2: 'HEALTHIER HEARTS.',
  heroSubtitle:
    'Advanced cardiac care with expertise, innovation and compassion.',
  contact: {
    addressLine1: '[Hospital Street Address]',
    addressLine2: '[City, State / Region, Postal Code]',
    phone: '[+00 0000 000 000]',
    emergencyLine: '[Emergency Desk Number]',
    email: 'care@yourhearthospital.example',
    hours: '[OPD Consultation Hours — Mon to Sat]',
  },
  social: [
    { label: 'LinkedIn', href: '#contact' },
    { label: 'Instagram', href: '#contact' },
    { label: 'YouTube', href: '#contact' },
    { label: 'X / Twitter', href: '#contact' },
  ],
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Cardiology', href: '#cardiology' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Specialists', href: '#specialists' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Patient Care', href: '#patient-care' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Clinical Precision',
    description:
      'Structured diagnostic pathways and imaging-guided evaluation designed to bring clarity before every clinical decision.',
  },
  {
    index: '02',
    title: 'Multidisciplinary Care',
    description:
      'Cardiologists, imaging teams, surgical specialists, and rehabilitation staff coordinating around a single care plan.',
  },
  {
    index: '03',
    title: 'Compassionate Guidance',
    description:
      'Clear communication, attentive bedside support, and unhurried consultations for patients and their families.',
  },
];

export const CARDIOLOGY_SERVICES = [
  {
    id: 'preventive',
    index: '01',
    category: 'Prevention',
    title: 'Preventive Cardiology',
    summary:
      'Risk factor assessment, blood pressure and lipid management, lifestyle counseling, and structured screening programs for long-term heart health.',
    image: '/images/atrium.jpg',
    focus: ['Cardiovascular Risk Screening', 'Lifestyle & Nutrition Guidance', 'Longitudinal Monitoring'],
  },
  {
    id: 'diagnostics',
    index: '02',
    category: 'Diagnostics',
    title: 'Non-Invasive Diagnostics',
    summary:
      'Comprehensive heart evaluation using resting ECG, echocardiography, stress testing, and ambulatory rhythm monitoring inside calm diagnostic suites.',
    image: '/images/echo-suite.jpg',
    focus: ['Transthoracic Echocardiography', 'ECG & Stress Evaluation', 'Holter Rhythm Monitoring'],
  },
  {
    id: 'interventional',
    index: '03',
    category: 'Intervention',
    title: 'Interventional Cardiology',
    summary:
      'Catheter-based assessment and minimally invasive coronary procedures performed in modern imaging-guided catheterization laboratories.',
    image: '/images/cath-lab.jpg',
    focus: ['Coronary Angiography', 'Percutaneous Interventions', 'Post-Procedure Monitoring'],
  },
  {
    id: 'electrophysiology',
    index: '04',
    category: 'Rhythm',
    title: 'Electrophysiology & Rhythm Care',
    summary:
      'Dedicated evaluation for irregular heartbeats, conduction disorders, and device follow-up clinics coordinated by cardiac rhythm teams.',
    image: '/images/stethoscope-detail.jpg',
    focus: ['Arrhythmia Assessment', 'Device Evaluation & Checks', 'Syncope Workups'],
  },
  {
    id: 'structural',
    index: '05',
    category: 'Structural',
    title: 'Structural & Valve Care',
    summary:
      'Collaborative evaluation of heart valve conditions and structural abnormalities through echocardiography, imaging review, and multidisciplinary discussion.',
    image: '/images/recovery-suite.jpg',
    focus: ['Valve Function Assessment', 'Team-Based Planning', 'Recovery Coordination'],
  },
  {
    id: 'rehab',
    index: '06',
    category: 'Recovery',
    title: 'Cardiac Rehabilitation',
    summary:
      'Supervised exercise conditioning, education, and progressive recovery programs supporting strength and confidence after cardiac events or procedures.',
    image: '/images/rehab-studio.jpg',
    focus: ['Supervised Conditioning', 'Recovery Education', 'Follow-Up Checkpoints'],
  },
];

export const ADVANCED_TREATMENTS = [
  {
    id: 'angiography',
    index: '01',
    title: 'Coronary Angiography & Intervention',
    subtitle: 'Imaging-guided arterial evaluation',
    description:
      'High-definition vascular imaging allows clinicians to examine coronary arteries directly and discuss appropriate medical, interventional, or surgical pathways tailored to each patient.',
    highlights: [
      'Real-time fluoroscopic imaging in hybrid suites',
      'Individualized post-procedure monitoring',
      'Family briefing following diagnostic review',
    ],
    image: '/images/cath-lab.jpg',
  },
  {
    id: 'echo',
    index: '02',
    title: 'Comprehensive Echocardiography',
    subtitle: 'Non-invasive structural heart imaging',
    description:
      'Detailed ultrasound imaging assesses heart chamber dimensions, pumping function, and valve motion without radiation—supporting early detection and routine follow-up.',
    highlights: [
      'Calm, private daylight diagnostic rooms',
      'Same-visit clinician review where scheduled',
      'Baseline and longitudinal comparison records',
    ],
    image: '/images/echo-suite.jpg',
  },
  {
    id: 'rhythm',
    index: '03',
    title: 'Rhythm & Pacemaker Care',
    subtitle: 'Continuous electrical heart assessment',
    description:
      'Patients experiencing palpitations, dizziness, or irregular rhythms receive coordinated ECG diagnostics, ambulatory monitoring, and long-term device management guidance.',
    highlights: [
      'Structured evaluation for arrhythmias',
      'Routine pacemaker and device follow-up clinics',
      'Patient-friendly symptom tracking education',
    ],
    image: '/images/hero-poster.jpg',
  },
  {
    id: 'recovery',
    index: '04',
    title: 'Critical Cardiac Monitoring & Recovery',
    subtitle: 'Quiet, healing clinical environments',
    description:
      'Dedicated recovery suites combine discreet bedside telemetry with natural daylight and calm interiors to support rest, close observation, and family reassurance.',
    highlights: [
      'Continuous bedside monitoring infrastructure',
      'Coordinated nursing and specialist handoffs',
      'Step-down discharge preparation checklist',
    ],
    image: '/images/recovery-suite.jpg',
  },
  {
    id: 'rehabilitation',
    index: '05',
    title: 'Guided Cardiac Rehabilitation',
    subtitle: 'Structured return to daily strength',
    description:
      'Post-treatment recovery extends beyond the clinic. Supervised mobility, pacing guidance, and heart-healthy lifestyle coaching help patients rebuild daily confidence steadily.',
    highlights: [
      'Individualized activity progression',
      'Dietary and stress-management guidance',
      'Scheduled follow-up milestones',
    ],
    image: '/images/rehab-studio.jpg',
  },
];

/**
 * Intentionally role-based placeholders — no fabricated doctor names or degrees.
 * Replace `name` and `credentials` with verified clinician profiles before launch.
 */
export const SPECIALISTS = [
  {
    id: 'interventional-lead',
    role: 'Clinical Lead — Interventional Cardiology',
    name: '[Physician Name]',
    credentials: '[Add Verified Qualifications]',
    focus: 'Coronary diagnostics, catheter-based care pathways, and outpatient cardiology consultations.',
    image: '/images/specialist-male.jpg',
    imagePosition: 'center top',
  },
  {
    id: 'surgery-lead',
    role: 'Clinical Lead — Preventive & Clinical Cardiology',
    name: '[Physician Name]',
    credentials: '[Add Verified Qualifications]',
    focus: 'Patient-centered heart assessments, preventive risk planning, and family care guidance.',
    image: '/images/specialist-female.jpg',
    imagePosition: 'center top',
  },
  {
    id: 'senior-lead',
    role: 'Senior Consultant — Cardiac Care & Imaging',
    name: '[Physician Name]',
    credentials: '[Add Verified Qualifications]',
    focus: 'Complex cardiac evaluation, multidisciplinary case review, and long-term patient follow-up.',
    image: '/images/specialist-senior.jpg',
    imagePosition: 'center 20%',
  },
];

export const FACILITIES = [
  {
    id: 'hybrid-cath',
    code: 'F-01',
    title: 'Hybrid Catheterization Suite',
    subtitle: 'Integrated imaging and interventional architecture designed for precision workflows.',
    image: '/images/cath-lab.jpg',
    span: 'wide',
  },
  {
    id: 'atrium-wing',
    code: 'F-02',
    title: 'Arrival Atrium & Care Desk',
    subtitle: 'Calm, daylight-filled arrival space reducing anxiety for patients and visiting families.',
    image: '/images/atrium.jpg',
    span: 'tall',
  },
  {
    id: 'echo-wing',
    code: 'F-03',
    title: 'Diagnostic Imaging Wing',
    subtitle: 'Private echocardiography and non-invasive testing suites with serene clinical finishes.',
    image: '/images/echo-suite.jpg',
    span: 'standard',
  },
  {
    id: 'ccu-suite',
    code: 'F-04',
    title: 'Cardiac Recovery Suites',
    subtitle: 'Private observation rooms pairing discreet bedside telemetry with natural daylight.',
    image: '/images/recovery-suite.jpg',
    span: 'standard',
  },
  {
    id: 'rehab-wing',
    code: 'F-05',
    title: 'Cardiac Rehabilitation Studio',
    subtitle: 'Sunlit exercise conditioning wing supporting supervised recovery and strength building.',
    image: '/images/rehab-studio.jpg',
    span: 'wide',
  },
];

export const CARE_JOURNEY = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'An unhurried conversation to review symptoms, medical history, and questions—establishing trust from your first visit.',
  },
  {
    step: '02',
    title: 'Focused Diagnostics',
    description:
      'Coordinated non-invasive testing and cardiac imaging to build a complete, accurate picture of your heart health.',
  },
  {
    step: '03',
    title: 'Personalized Care Plan',
    description:
      'Clear explanation of findings and care options so patients and families can make informed decisions together.',
  },
  {
    step: '04',
    title: 'Follow-Up & Recovery',
    description:
      'Ongoing monitoring, rehabilitation guidance, and scheduled check-ins supporting steady long-term wellness.',
  },
];

export const DEPARTMENTS = [
  'General Cardiology Consultation',
  'Preventive Heart Screening',
  'Echocardiography & Diagnostics',
  'Interventional Cardiology',
  'Rhythm & Electrophysiology',
  'Cardiac Rehabilitation',
  'Second Opinion Review',
];
