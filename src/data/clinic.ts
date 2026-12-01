export interface Department {
  id: string;
  name: string;
  tagline: string;
  description: string;
  waitTime: string;
  services: string[];
}

export interface Doctor {
  id: string;
  name: string;
  credentials: string;
  department: string;
  experience: string;
  nextSlot: string;
  telehealth: boolean;
  initials: string;
  bio: string;
  rating: string;
}

export const DEPARTMENTS: Department[] = [
  {
    id: "cardiology",
    name: "Preventive Cardiology",
    tagline: "Non-invasive diagnostics & longevity care",
    description:
      "Comprehensive lipid profiling, 3D echocardiography, stress testing, and personalized cardiovascular risk management.",
    waitTime: "Same-Week Consults",
    services: ["3D Echocardiography", "Coronary Calcium Scoring", "Holter Rhythm Monitoring"],
  },
  {
    id: "primary",
    name: "Internal & Primary Medicine",
    tagline: "Unhurried 45-minute preventive visits",
    description:
      "Annual executive physicals, metabolic health optimization, chronic condition coordination, and same-day sick visits.",
    waitTime: "Same-Day Available",
    services: ["Executive Physicals", "Metabolic & Biomarker Panels", "Immunizations & Travel"],
  },
  {
    id: "neurology",
    name: "Neurology & Sleep Medicine",
    tagline: "Migraine, cognitive & restorative sleep",
    description:
      "Evidence-based diagnostics for sleep architecture, neurovascular health, and personalized migraine protocols.",
    waitTime: "Next-Week Consults",
    services: ["Home Sleep Studies", "Cognitive Assessments", "Migraine Infusion Care"],
  },
  {
    id: "orthopedics",
    name: "Sports & Orthopedic Care",
    tagline: "Joint preservation & mobility recovery",
    description:
      "Ultrasound-guided joint diagnostics, non-surgical rehabilitation, and post-operative physical therapy.",
    waitTime: "Within 48 Hours",
    services: ["Musculoskeletal Ultrasound", "Regenerative Rehab", "Gait & Mobility Labs"],
  },
  {
    id: "dermatology",
    name: "Clinical Dermatology",
    tagline: "Full-body screening & medical skin care",
    description:
      "Digital dermoscopy mole mapping, eczema and autoimmune skin management, and evidence-based skin longevity.",
    waitTime: "Same-Week Consults",
    services: ["Digital Mole Mapping", "Medical Phototherapy", "Allergy Patch Testing"],
  },
  {
    id: "pediatrics",
    name: "Family & Pediatrics",
    tagline: "Compassionate care from infancy to teens",
    description:
      "Developmental milestones, newborn wellness, school physicals, and 24/7 parent nurse-line support.",
    waitTime: "Same-Day Available",
    services: ["Well-Child Visits", "Asthma & Allergy Care", "24/7 Nurse Triage"],
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Hannah Lin",
    credentials: "MD, FACC",
    department: "Preventive Cardiology",
    experience: "14 Years",
    nextSlot: "Today • 2:30 PM",
    telehealth: true,
    initials: "HL",
    bio: "Board-certified cardiologist trained at Johns Hopkins, specializing in preventive imaging and women's heart health.",
    rating: "4.98",
  },
  {
    id: "doc-2",
    name: "Dr. David Okafor",
    credentials: "MD, MPH",
    department: "Internal & Primary Medicine",
    experience: "12 Years",
    nextSlot: "Today • 4:00 PM",
    telehealth: true,
    initials: "DO",
    bio: "Integrates longitudinal primary care with metabolic biomarker analysis and preventive longevity protocols.",
    rating: "4.96",
  },
  {
    id: "doc-3",
    name: "Dr. Sofia Alvarez",
    credentials: "MD, PhD",
    department: "Neurology & Sleep Medicine",
    experience: "11 Years",
    nextSlot: "Tomorrow • 10:00 AM",
    telehealth: true,
    initials: "SA",
    bio: "Specializes in complex sleep disorders, neuro-rehabilitation, and circadian rhythm optimization.",
    rating: "4.95",
  },
  {
    id: "doc-4",
    name: "Dr. Benjamin Brooks",
    credentials: "DO, CAQSM",
    department: "Sports & Orthopedic Care",
    experience: "15 Years",
    nextSlot: "Tomorrow • 1:15 PM",
    telehealth: false,
    initials: "BB",
    bio: "Former collegiate team physician focused on ultrasound-guided joint care and athletic recovery.",
    rating: "4.99",
  },
  {
    id: "doc-5",
    name: "Dr. Priya Nair",
    credentials: "MD, FAAD",
    department: "Clinical Dermatology",
    experience: "10 Years",
    nextSlot: "Thu • 11:30 AM",
    telehealth: true,
    initials: "PN",
    bio: "Leader in digital dermoscopy skin-cancer screening and complex inflammatory dermatology.",
    rating: "4.97",
  },
  {
    id: "doc-6",
    name: "Dr. Claire Bennett",
    credentials: "MD, FAAP",
    department: "Family & Pediatrics",
    experience: "13 Years",
    nextSlot: "Today • 3:15 PM",
    telehealth: true,
    initials: "CB",
    bio: "Dedicated to gentle, family-centered pediatric care and proactive adolescent wellness.",
    rating: "4.99",
  },
];
