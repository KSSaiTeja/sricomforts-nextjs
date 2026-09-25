export type DepartmentId =
  | "all"
  | "executive"
  | "projects"
  | "service"
  | "sales"
  | "operations";

export type DepartmentInfo = {
  id: DepartmentId;
  name: string;
  shortName: string;
  tagline: string;
  iconName: "crown" | "blueprint" | "wrench" | "chart" | "cpu";
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  count: number;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  departmentId: "executive" | "projects" | "service" | "sales" | "operations";
  departmentName: string;
  tier: 1 | 2 | 3 | 4; // 1 = CEO, 2 = COO, 3 = Department Head / AGM / Sr Mgr, 4 = Member / Specialist
  isLead?: boolean;
  image: string;
  badge?: string;
  location?: string;
  specialization: string;
  bio?: string;
};

export const departments: DepartmentInfo[] = [
  {
    id: "executive",
    name: "Executive Leadership",
    shortName: "Executive",
    tagline: "Strategic governance, growth vision, and executive operations",
    iconName: "crown",
    accentColor: "#f59e0b",
    accentBg: "rgba(245, 158, 11, 0.08)",
    accentBorder: "rgba(245, 158, 11, 0.3)",
    count: 2,
  },
  {
    id: "projects",
    name: "Projects & Engineering",
    shortName: "Projects",
    tagline: "Turnkey HVAC execution, design engineering, chillers & project billing",
    iconName: "blueprint",
    accentColor: "#00d4ff",
    accentBg: "rgba(0, 212, 255, 0.08)",
    accentBorder: "rgba(0, 212, 255, 0.3)",
    count: 6,
  },
  {
    id: "service",
    name: "Service & Maintenance",
    shortName: "Service & VRV",
    tagline: "Chiller diagnostics, VRV technical care, and 24-hour service guarantee",
    iconName: "wrench",
    accentColor: "#38bdf8",
    accentBg: "rgba(56, 189, 248, 0.08)",
    accentBorder: "rgba(56, 189, 248, 0.3)",
    count: 4,
  },
  {
    id: "sales",
    name: "Sales & Commercials",
    shortName: "Sales",
    tagline: "Enterprise client partnerships, Daikin VRV & non-VRV solutions",
    iconName: "chart",
    accentColor: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
    accentBorder: "rgba(16, 185, 129, 0.3)",
    count: 5,
  },
  {
    id: "operations",
    name: "IT, Admin & Marketing",
    shortName: "IT & Admin",
    tagline: "Digital infrastructure, brand marketing, and corporate administration",
    iconName: "cpu",
    accentColor: "#a855f7",
    accentBg: "rgba(168, 85, 247, 0.08)",
    accentBorder: "rgba(168, 85, 247, 0.3)",
    count: 1,
  },
];

export const allTeamMembers: TeamMember[] = [
  // --- EXECUTIVE LEADERSHIP ---
  {
    id: "bashyam-kalyanaraman",
    name: "Bashyam Kalyanaraman",
    role: "CEO",
    departmentId: "executive",
    departmentName: "Executive Leadership",
    tier: 1,
    isLead: true,
    image: "/images/team/members/bashyam-kalyanaraman.webp",
    badge: "Chief Executive Officer",
    location: "Hyderabad HQ",
    specialization: "Corporate Vision, Strategic Expansion & Brand Leadership",
    bio: "Guiding Sri Comforts as Chief Executive Officer, steering the organization's regional growth, strategic partnerships with global manufacturers, and adherence to highest engineering standards across South India.",
  },
  {
    id: "vasundara-parthasarathy",
    name: "Vasundara Parthasarathy",
    role: "COO",
    departmentId: "executive",
    departmentName: "Executive Leadership",
    tier: 2,
    isLead: true,
    image: "/images/team/members/vasundara-parthasarathy.webp",
    badge: "Chief Operating Officer",
    location: "Hyderabad HQ",
    specialization: "Operations Management, Enterprise Governance & Quality Assurance",
    bio: "Leading day-to-day operations and organizational workflows, ensuring seamless alignment between engineering, procurement, post-sales service, and administrative excellence.",
  },

  // --- PROJECTS & ENGINEERING ---
  {
    id: "krishnamachari-k",
    name: "Krishnamachari K",
    role: "AGM Projects",
    departmentId: "projects",
    departmentName: "Projects & Engineering",
    tier: 3,
    isLead: true,
    image: "/images/team/members/krishnamachari-k.webp",
    badge: "Division Head",
    location: "Hyderabad & Regional Sites",
    specialization: "Large-Scale Turnkey Project Leadership & Execution",
    bio: "Heading the Projects & Engineering division with deep technical expertise in turnkey commercial, healthcare, and industrial HVAC installations.",
  },
  {
    id: "ashok-reddy",
    name: "Ashok Reddy",
    role: "Project Manager",
    departmentId: "projects",
    departmentName: "Projects & Engineering",
    tier: 4,
    image: "/images/team/members/ashok-reddy.webp",
    badge: "Project Lead",
    location: "Site Operations",
    specialization: "Site Supervision, Project Milestones & Contractor Coordination",
    bio: "Managing site installations, timeline delivery, and on-ground engineering teams across complex architectural projects.",
  },
  {
    id: "selvam-t",
    name: "Selvam T",
    role: "Senior Projects Engineer",
    departmentId: "projects",
    departmentName: "Projects & Engineering",
    tier: 4,
    image: "/images/team/members/selvam-t.webp",
    badge: "Senior Engineer",
    location: "Project Sites",
    specialization: "Piping, Ducting, Testing & Commissioning Standards",
    bio: "Leading critical MEP piping and ventilation installations, ensuring zero-defect commissioning and code compliance.",
  },
  {
    id: "tj-premnath",
    name: "TJ Premnath",
    role: "Projects Chillers",
    departmentId: "projects",
    departmentName: "Projects & Engineering",
    tier: 4,
    image: "/images/team/members/tj-premnath.webp",
    badge: "Chiller Specialist",
    location: "Industrial & Central Plants",
    specialization: "Water-Cooled & Air-Cooled Central Chiller Plants",
    bio: "Specializing in central chiller plant implementations, chilled water pumping systems, and industrial thermal solutions.",
  },
  {
    id: "adil-shaik",
    name: "Adil Shaik",
    role: "Design Engg",
    departmentId: "projects",
    departmentName: "Projects & Engineering",
    tier: 4,
    image: "/images/team/members/adil-shaik.webp",
    badge: "Design Engineer",
    location: "Design Studio",
    specialization: "AutoCAD, Heat Load Calculations & MEP Shop Drawings",
    bio: "Crafting precision AutoCAD blueprints, heat-load evaluations, and acoustic calculations that translate architectural concepts into buildable HVAC designs.",
  },
  {
    id: "afreen",
    name: "Afreen",
    role: "Projects Billing",
    departmentId: "projects",
    departmentName: "Projects & Engineering",
    tier: 4,
    image: "/images/team/members/afreen.webp",
    badge: "Project Commercials",
    location: "Finance & Contracts",
    specialization: "Measurement Books, Vendor Reconciliation & Project Invoicing",
    bio: "Overseeing project billing cycles, milestone reconciliations, and contract commercials for accurate financial compliance.",
  },

  // --- SERVICE & MAINTENANCE ---
  {
    id: "ck-murthy",
    name: "CK Murthy",
    role: "Service Chillers & VRV",
    departmentId: "service",
    departmentName: "Service & Maintenance",
    tier: 3,
    isLead: true,
    image: "/images/team/members/ck-murthy.webp",
    badge: "Service Head",
    location: "Central Service Hub",
    specialization: "24-Hour SLA Delivery, VRV & Chiller Maintenance",
    bio: "Directing Sri Comforts' award-winning post-sales service unit, delivering rapid-response SLAs, preventive AMC care, and complex chiller troubleshooting.",
  },
  {
    id: "sanaullah",
    name: "Sanaullah",
    role: "VRV Service",
    departmentId: "service",
    departmentName: "Service & Maintenance",
    tier: 4,
    image: "/images/team/members/sanaullah.webp",
    badge: "VRV Specialist",
    location: "Field Service",
    specialization: "VRV Diagnostics, Electronic Expansion Valves & PCB Repairs",
    bio: "Field specialist dedicated to multi-zone VRV diagnostic procedures, refrigerant balancing, and electronic controller servicing.",
  },
  {
    id: "b-venkatesh",
    name: "B Venkatesh",
    role: "Sr Technician VRV",
    departmentId: "service",
    departmentName: "Service & Maintenance",
    tier: 4,
    image: "/images/team/members/b-venkatesh.webp",
    badge: "Senior Technician",
    location: "Field Operations",
    specialization: "Compressor Overhauls, Precision Brazing & Pressure Testing",
    bio: "Expert technician handling complex compressor diagnostics, precision pressure testing, and critical breakdown resolution.",
  },
  {
    id: "naveen-rayudu",
    name: "Naveen Rayudu",
    role: "NON VRV SERVICE",
    departmentId: "service",
    departmentName: "Service & Maintenance",
    tier: 4,
    image: "/images/team/members/naveen-rayudu.webp",
    badge: "Service Engineer",
    location: "Commercial & Retail",
    specialization: "Ductable, Cassette & Packaged AC Service & AMCs",
    bio: "Managing non-VRV split, cassette, and packaged air conditioning services with fast turnaround times across retail and commercial facilities.",
  },

  // --- SALES & COMMERCIALS ---
  {
    id: "sathyanarayana-ch",
    name: "Sathyanarayana CH",
    role: "Sr Sales Manager",
    departmentId: "sales",
    departmentName: "Sales & Commercials",
    tier: 3,
    isLead: true,
    image: "/images/team/members/sathyanarayana-ch.webp",
    badge: "Sales Head",
    location: "Hyderabad & Telangana",
    specialization: "Enterprise HVAC Solutions & Strategic Account Growth",
    bio: "Leading enterprise client acquisition, consulting with developers, architects, and facility heads on energy-efficient HVAC investments.",
  },
  {
    id: "balaji-n",
    name: "Balaji N",
    role: "Sr. Sales Manager - Chennai",
    departmentId: "sales",
    departmentName: "Sales & Commercials",
    tier: 3,
    isLead: true,
    image: "/images/team/members/balaji-n.webp",
    badge: "Regional Head - Chennai",
    location: "Chennai & Tamil Nadu",
    specialization: "Tamil Nadu Market Development & Corporate Accounts",
    bio: "Spearheading business expansion and institutional sales in Chennai and key industrial belts across Tamil Nadu.",
  },
  {
    id: "nandini",
    name: "Nandini",
    role: "Daikin VRV Sales",
    departmentId: "sales",
    departmentName: "Sales & Commercials",
    tier: 4,
    image: "/images/team/members/nandini.webp",
    badge: "VRV Product Specialist",
    location: "Commercial Sales",
    specialization: "Daikin VRV Systems, Heat Recovery & Energy Modeling",
    bio: "Specialist in Daikin VRV application sales, matching client cooling requirements to high-efficiency multi-zone configurations.",
  },
  {
    id: "avinash",
    name: "Avinash",
    role: "Daikin NON VRV",
    departmentId: "sales",
    departmentName: "Sales & Commercials",
    tier: 4,
    image: "/images/team/members/avinash.webp",
    badge: "Sales Consultant",
    location: "Retail & Commercial",
    specialization: "Daikin Non-VRV, Inverter Splits, Cassettes & Ductables",
    bio: "Consulting residential and commercial clients on premium non-VRV Daikin equipment, offering optimal comfort and lower life-cycle cost.",
  },
  {
    id: "maheshwari",
    name: "Maheshwari",
    role: "Daikin Commercials",
    departmentId: "sales",
    departmentName: "Sales & Commercials",
    tier: 4,
    image: "/images/team/members/maheshwari.webp",
    badge: "Commercial Lead",
    location: "Commercial Operations",
    specialization: "Tender Costing, BOQ Analysis & Manufacturer Pricing",
    bio: "Formulating competitive BOQ quotes, commercial tenders, and pricing agreements directly coordinated with Daikin India.",
  },

  // --- IT, ADMIN & MARKETING ---
  {
    id: "jaya-surya-ch",
    name: "Jaya Surya Ch",
    role: "Sr. IT, Admin & Marketing",
    departmentId: "operations",
    departmentName: "IT, Admin & Marketing",
    tier: 3,
    isLead: true,
    image: "/images/team/members/jaya-surya-ch.webp",
    badge: "Department Lead",
    location: "Corporate Office",
    specialization: "Digital Systems, Brand Communications & Infrastructure",
    bio: "Directing Sri Comforts' information technology backbone, corporate administration, and regional marketing initiatives for unified brand excellence.",
  },
];
