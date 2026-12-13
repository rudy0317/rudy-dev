export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  images?: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  period: string;
  location: string;
  description: string[];
  tech: string[];
  images?: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    github: string;
    linkedin: string;
    credly: string;
    photo: string;
    summary: string;
  };
  stats: { value: string; label: string }[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  groupedCertifications: {
    category: string;
    color: string;
    certs: { name: string; pdf: string }[];
  }[];
  skills: {
    webDev: string[];
    devops: string[];
    networking: string[];
    ftth: string[];
  };
  education: {
    institution: string;
    degree: string;
    period: string;
    detail: string;
  }[];
  labels: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
    expTitle: string;
    expSub: string;
    projTitle: string;
    projSub: string;
    skillsTitle: string;
    skillsSub: string;
    eduTitle: string;
    certTitle: string;
  };
}

import { FOTO_CUTOUT_DATA_URI } from './fotoCutout';

export const PORTFOLIO_DATA: PortfolioData = {
  labels: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    contact: "Get In Touch",
    expTitle: "Work Experience",
    expSub: "Field-tested in telecom, FTTH infrastructure, & enterprise software.",
    projTitle: "Featured Projects",
    projSub: "Telecom FTTH operations, 600-core PLN splicing, hospital networks, & internal tools.",
    skillsTitle: "Technical Capabilities",
    skillsSub: "Fullstack development + FTTH telecom network operational skills.",
    eduTitle: "Education",
    certTitle: "Certifications & Verification"
  },
  profile: {
    name: "RUDY",
    title: "Fullstack Developer & Infrastructure-Aware Engineer",
    location: "Banjarmasin, South Kalimantan, Indonesia",
    phone: "089630078446",
    email: "rudy2310010148@gmail.com",
    github: "https://github.com/rudy0317",
    linkedin: "https://www.linkedin.com/in/rudyyy",
    credly: "https://www.credly.com/users/rudy-network",
    photo: FOTO_CUTOUT_DATA_URI,
    summary: "Network Operation Engineer & Fullstack Developer with 5+ years of hands-on experience in ISP/FTTH infrastructure, MikroTik & Ruijie networking, Linux/Docker deployments, and Laravel + React operational systems."
  },
  stats: [
    { value: "3.79", label: "GPA at UNISKA MAB (Sem 1-6)" },
    { value: "5+ YRS", label: "Field & Dev Experience" },
    { value: ">99%", label: "SLA Network Recovery" },
    { value: "1000+", label: "Core FO Spliced (PLN & Outage)" }
  ],
  experience: [
    {
      company: "PT Supra Primatama Nusantara (Biznet)",
      role: "Network Operation Engineer (Distribution & Access)",
      period: "Sep 2026 - Present",
      location: "Banjarmasin, South Kalimantan",
      points: [
        "Monitor and maintain daily network infrastructure operations to ensure stable connectivity, high availability, and rapid incident response.",
        "Perform technical troubleshooting, fault isolation, and root-cause analysis on distribution and access network disruptions.",
        "Maintain updated network topology documentation, perform QoS and bandwidth analysis (Wireshark, iPerf3, GNS3), and coordinate escalations with field and core teams."
      ],
      images: [
        "assets/Biznet/Troubleshooting Connection Slow.jpeg",
        "assets/Biznet/Troubleshooting Wireshark.jpeg"
      ]
    },
    {
      company: "PT Telkom Akses",
      role: "Full Stack Engineer & DevOps",
      period: "May 2026 - Oct 2026",
      location: "Banjarmasin, South Kalimantan",
      points: [
        "Containerized application environments using Docker & Docker Compose, configured Nginx reverse proxies, and managed Linux server deployments.",
        "Built automated Python scraping scripts and data pipelines feeding operational network data into central API endpoints for real-time monitoring.",
        "Architected internal web platforms using React and Laravel (RESTful APIs) with JWT/Sanctum authentication, RBAC, and SQL query optimization.",
        "Mentored polytechnic interns on QA testing, structured bug reporting, and GitHub collaborative workflows."
      ],
      images: ["assets/Telkom Akses/Full Stack/IT Programmer.jpeg"]
    },
    {
      company: "PT Upaya Tehnik",
      role: "Network Engineer - Access / IOAN",
      period: "Jan 2023 - Apr 2026",
      location: "Banjarmasin, South Kalimantan",
      points: [
        "Executed deep-dive technical diagnostics, fault isolation, and root-cause analysis across ODP-ODC-FTM optical paths, consistently maintaining 99%+ SLA compliance.",
        "Managed OLT service profile configurations (ONT status, LOS/LOF, VLAN binding) and system recovery logic for continuous availability.",
        "Streamlined operational workflows and technical escalation paths across field teams to accelerate incident resolution."
      ],
      images: [
        "assets/Upaya Teknik/IOAN/Evidance.jpeg",
        "assets/Upaya Teknik/IOAN/Troubleshooting-Evidence.jpeg"
      ]
    },
    {
      company: "PT Upaya Tehnik",
      role: "Quality Engineer - FTTH Access",
      period: "Apr 2021 - Dec 2022",
      location: "Banjarmasin, South Kalimantan",
      points: [
        "Audited and verified actual network topology data in the field to ensure documentation accuracy and accelerate service recovery during major outages.",
        "Collaborated with operations teams to uphold strict FTTH access network quality standards."
      ],
      images: [
        "assets/Upaya Teknik/Quality Engineer/QE.jpeg",
        "assets/Upaya Teknik/Quality Engineer/Quality Engineer.jpeg",
        "assets/Upaya Teknik/Quality Engineer/Gangguan Massal.jpeg"
      ]
    },
    {
      company: "PT Upaya Tehnik",
      role: "Network Assurance (Internship)",
      period: "Jan 2020 - Mar 2020",
      location: "Banjarmasin, South Kalimantan",
      points: [
        "Assisted in service recovery and optical line quality verification.",
        "Learned network assurance procedures and escalation workflows."
      ]
    }
  ] as ExperienceItem[],
  projects: [
    {
      title: "Campus & Hospital Network Infrastructure (MikroTik)",
      category: "Networking & Infra",
      period: "Feb 2026",
      location: "Banjarmasin",
      description: [
        "Installed structured cabling and configured core MikroTik routers for campus & hospital local networks.",
        "Implemented VLAN segmentation, PPPoE server, and PCQ / Queue Tree bandwidth management.",
        "Ensured stable network connectivity with zero downtime during daily hospital operations."
      ],
      tech: ["MikroTik RouterOS", "VLAN", "PPPoE", "Queue Tree", "PCQ"],
      images: ["assets/Kampus dan Hospital/IKG.jpeg", "assets/Kampus dan Hospital/Setting.jpeg"]
    },
    {
      title: "Fiber Optic Jointer - PLN 600-Core Cable Project",
      category: "FTTH & Fiber",
      period: "Dec 2025",
      location: "Banjarmasin",
      description: [
        "Executed high-precision fusion splicing for 600-core fiber optic trunk cable in PLN infrastructure.",
        "Maintained minimal signal loss (<0.02dB per joint) across all optical lines.",
        "Ensured strict compliance with K3 safety and technical standards during high-risk field operations."
      ],
      tech: ["Fusion Splicer", "OTDR", "600-Core Cable", "FTM", "K3 Safety"],
      images: ["assets/PLN/Evidance.jpg", "assets/PLN/PLN FO.png"]
    },
    {
      title: "Fullstack FTTH & Server Monitoring Web Apps",
      category: "Fullstack & DevOps",
      period: "2026",
      location: "Telkom Akses",
      description: [
        "Built web-based dashboard connecting OLT/Router status APIs with real-time operational UI.",
        "Configured Docker containers and automated server deployment for internal tools."
      ],
      tech: ["Laravel", "React", "Docker", "REST API", "TailwindCSS"],
      images: ["assets/Telkom Akses/Full Stack/IT Programmer.jpeg"]
    },
    {
      title: "Enterprise Home Lab Network Infrastructure",
      category: "Networking & Infra",
      period: "2021 - Present",
      location: "Banjarmasin",
      description: [
        "Built personal enterprise-grade home lab to simulate VLAN, PPPoE authentication, and failover routing.",
        "Tested containerized network services using Docker & Linux environments."
      ],
      tech: ["MikroTik", "Linux Server", "Docker", "VLAN", "WireGuard"],
      images: ["assets/Homelab/Mikrotikjpg.jpg"]
    }
  ] as ProjectItem[],
  groupedCertifications: [
    {
      category: "Cisco Networking Academy",
      color: "var(--accent-indigo)",
      certs: [
        { name: "CCNA - Enterprise Networking & Security", pdf: "assets/CCNA/CCNA-_Enterprise_Networking-_Security-_and_Automation_certificate_rudy2310010148-gmail-com_45135a13-4536-4d12-9e51-85cd76c021bc.png" },
        { name: "CCNA - Introduction to Networks", pdf: "assets/CCNA/CCNA-_Introduction_to_Networks_certificate_rudy2310010148-gmail-com_11ede699-5583-4031-b7b7-80dd898c1515.png" },
        { name: "CCNA - Switching & Routing Essentials", pdf: "assets/CCNA/CCNA-_Switching-_Routing-_and_Wireless_Essentials_certificate_rudy2310010148-gmail-com_bd66296d-8ceb-455d-b654-8e3e4c83c8ce.png" },
        { name: "Cisco Network Basics", pdf: "assets/Cisco Network Basics/Networking_Basics_certificate_rudy2310010148-gmail-com_73275acc-a7e6-4f57-8066-b184300188a0.png" },
        { name: "Cisco Cyber Security Essentials", pdf: "assets/Cisco Cyber Security/Introduction_to_Cybersecurity_certificate_rudy2310010148-gmail-com_c6555847-04db-45cf-8f8d-59590e91fef2.png" }
      ]
    },
    {
      category: "Telkom Akses Certifications",
      color: "var(--accent-emerald)",
      certs: [
        { name: "Assurance Basic", pdf: "assets/Telkom Akses/Assurance Basic.png" },
        { name: "Provisioning Basic", pdf: "assets/Telkom Akses/Provisioning Basic.png" },
        { name: "Service Deploy Technician", pdf: "assets/Telkom Akses/Serivce Deploy Technician.png" },
        { name: "Indihome 3P Network", pdf: "assets/Telkom Akses/Indihome 3P.png" },
        { name: "K3 Basic & Safety Standards", pdf: "assets/Telkom Akses/K3.png" },
        { name: "Code of Conduct", pdf: "assets/Telkom Akses/Code of Conduct.png" },
        { name: "E-Learning AKHLAK", pdf: "assets/Telkom Akses/E-Learning Akhlak.png" },
        { name: "Effective Communication & Interpersonal Skill", pdf: "assets/Telkom Akses/Efective Communication & Interpersonal Skill.png" }
      ]
    },
    {
      category: "IBM Credly Certifications",
      color: "var(--accent-silver)",
      certs: [
        { name: "Code Generation & Optimization Using IBM", pdf: "assets/IBM/Credly Code Generation and Optimization Using IBM.png" },
        { name: "Data Classification & Security", pdf: "assets/IBM/Data Classification .png" }
      ]
    },
    {
      category: "Academic & University",
      color: "var(--accent-indigo)",
      certs: [
        { name: "Web Development Practicum 2", pdf: "assets/Praktikum Kampus/Praktikum Pemrograman Web 2.png" },
        { name: "Data Science Certificate", pdf: "assets/Praktikum Kampus/Data Science.png" },
        { name: "Graphic Design Practicum", pdf: "assets/Praktikum Kampus/Praktikum Desain Grafis.png" },
        { name: "Commercial Suite Application Practicum (PPN)", pdf: "assets/Praktikum Kampus/Praktikum Program Paket Niaga (ppn).png" }
      ]
    }
  ],
  skills: {
    webDev: ["Laravel", "React.js", "TypeScript", "Python (Automation)", "RESTful APIs", "TailwindCSS", "HTML5/CSS3", "Bootstrap"],
    devops: ["Docker & Compose", "Linux Server Admin", "Nginx", "MySQL", "PostgreSQL", "Git / GitHub", "Postman"],
    networking: ["MikroTik RouterOS", "Ruijie Cloud", "Cisco IOS (CCNA)", "VLAN / Routing", "PPPoE / QoS", "Wireshark / iPerf3 / GNS3"],
    ftth: ["OLT (ZTE/Huawei)", "ONT Config", "ODP / ODC / FTM", "OTDR & 600-Core Splicing", "Fault Isolation", "SLA Assurance"]
  },
  education: [
    {
      institution: "Universitas Islam Kalimantan Muhammad Arsyad Al Banjari (UNISKA MAB)",
      degree: "Bachelor of Informatics Engineering (S1 Teknik Informatika)",
      period: "Expected 2027",
      detail: "GPA: 3.79 / 4.00 (Semester 1–6)"
    },
    {
      institution: "SMKN 1 Banjarmasin",
      degree: "Computer & Network Engineering (TKJ)",
      period: "2018 - 2021",
      detail: "Final Grade: 84.50"
    }
  ]
};
