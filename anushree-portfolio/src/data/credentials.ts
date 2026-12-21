export interface Publication {
  id: string;
  title: string;
  venue: string;
  detail: string;
  authors: string;
  url: string;
  proofUrl?: string;
  proofLabel?: string;
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  tag: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  dateLabel?: string;
  credentialUrl?: string;
  proofImage?: string;
  proofUrl?: string;
  proofLabel?: string;
}

export const publications: Publication[] = [
  {
    id: "intersection-alert-irjet",
    title: "Intersection Alert System",
    venue: "International Research Journal of Engineering and Technology (IRJET) · Volume 12, Issue 11 · November 2025",
    detail: "e-ISSN 2395-0056 · p-ISSN 2395-0072",
    authors: "Anushree U, Dr. Kavitha AS, Anusha A, Kritika Shridhar Naik",
    url: "https://www.irjet.net/archives/V12/i11/IRJET-V12I11173.pdf",
    proofUrl:
      "/certificates/publications/irjet-intersection-alert-certificate.pdf",
    proofLabel:
      "IRJET publication certificate for Intersection Alert System",
  },
];

export const achievements: Achievement[] = [
  {
    id: "kscst-49",
    title: "KSCST 49th Series selection",
    detail:
      "Selected under the Karnataka State Council for Science and Technology (KSCST) 49th Series of Student Projects Programme, 2025-26.",
    tag: "2025-26",
  },
];

export const certifications: Certification[] = [
  {
    id: "career-essentials-a2o",
    title: "Career Essentials - A2O",
    issuer: "IBM SkillsBuild",
    detail: "17 Dec 2025 · PLAN-A6460B623AE7",
    dateLabel: "Completed",
    proofUrl: "/certificates/skillsbuild-completion.pdf",
    proofLabel:
      "IBM SkillsBuild completion certificate for Career Essentials - A2O",
  },
  {
    id: "career-management-essentials",
    title: "Career Management Essentials",
    issuer: "IBM SkillsBuild",
    detail: "17 Dec 2025",
    dateLabel: "Issued",
    credentialUrl:
      "https://www.credly.com/badges/1a07be56-c45f-4dd2-a652-4cd8da20c52f",
    proofImage: "/certificates/career-management-essentials.png",
    proofUrl: "/certificates/credly.pdf",
    proofLabel: "Credly badge for Career Management Essentials",
  },
  {
    id: "udemy-data-analytics-big-data",
    title:
      "Data Analytics, Storage, Mining & Visual Big Data Technologies",
    issuer: "Udemy",
    detail: "20 Sep 2025 · UC-4109ab40-7971-483d-85f8-5a9fab79f403",
    dateLabel: "Completed",
    credentialUrl:
      "https://ude.my/UC-4109ab40-7971-483d-85f8-5a9fab79f403",
    proofUrl: "/certificates/udemy-data-analytics-big-data.pdf",
    proofLabel:
      "Udemy certificate for Data Analytics, Storage, Mining & Visual Big Data Technologies",
  },
  {
    id: "hp-life-ai-for-beginners",
    title: "AI for Beginners",
    issuer: "HP LIFE",
    detail: "15 Sep 2025 · e91af00f-3c2c-423e-b44a-21873355fdfd",
    dateLabel: "Completed",
    proofUrl: "/certificates/hp-life-ai-for-beginners.pdf",
    proofLabel: "HP LIFE online course certificate for AI for Beginners",
  },
  {
    id: "deloitte-data-analytics-job-simulation",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    detail: "05 Sep 2025",
    dateLabel: "Completed",
    proofUrl: "/certificates/deloitte-data-analytics-job-simulation.pdf",
    proofLabel:
      "Deloitte Data Analytics Job Simulation certificate on Forage",
  },
  {
    id: "forage-data-visualisation",
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Forage",
    detail: "02 Sep 2025",
    dateLabel: "Completed",
    proofUrl: "/certificates/forage-data-visualisation.pdf",
    proofLabel:
      "Forage certificate for Data Visualisation: Empowering Business with Effective Insights",
  },
  {
    id: "oracle-ai-foundations-associate",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    detail: "22 Aug 2025 · Credential 102397957OCI25AICFA",
    dateLabel: "Issued",
    proofUrl: "/certificates/oracle-ai-foundations-associate.pdf",
    proofLabel:
      "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate certificate",
  },
  {
    id: "infosys-python-for-beginners",
    title: "Python for Beginners: 2022",
    issuer: "Infosys",
    detail: "29 Jul 2025 · Completed 28 Jul 2025",
    dateLabel: "Issued",
    proofUrl: "/certificates/infosys-python-for-beginners.pdf",
    proofLabel: "Infosys certification for Python for Beginners: 2022",
  },
  {
    id: "ibm-python-101-for-data-science",
    title: "Python 101 for Data Science",
    issuer: "IBM Developer Skills Network · Cognitive Class",
    detail: "28 Jul 2025 · PY0101EN",
    dateLabel: "Issued",
    credentialUrl:
      "https://courses.cognitiveclass.ai/certificates/1c934a8305344016b88189c934856f02",
    proofUrl: "/certificates/ibm-python-101-for-data-science.pdf",
    proofLabel:
      "Cognitive Class and IBM Developer Skills Network certificate for Python 101 for Data Science",
  },
  {
    id: "geeksforgeeks-python-course",
    title: "Free Python Course [2025]",
    issuer: "GeeksforGeeks",
    detail: "Three-week course · 2025",
    dateLabel: "Completed",
    proofUrl: "/certificates/geeksforgeeks-python-course.pdf",
    proofLabel: "GeeksforGeeks certificate for the three-week Free Python Course",
  },
];
