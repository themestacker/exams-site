import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Exams";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "exams",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8010",
  frontendPort: 3010,
  navShowcaseLabel: "Exams & Test Centers",
  theme: {
    heroBg: "from-[#0B1120] via-[#172554] to-[#1E3A8A]",
    accentBg: "bg-[#4F46E5] hover:bg-[#4338CA] text-white",
    accentText: "text-[#4F46E5]",
    accentSoft: "bg-[#EEF2FF] text-[#172554] border-[#C7D2FE]",
    badgeDark: "bg-[#BEF264]/15 text-[#BEF264] border-[#BEF264]/40",
    surfaceTint: "bg-[#F4F7FB]",
    primaryHex: "#172554",
    accentHex: "#4F46E5",
  },
  inquiryTypes: [
    {
      value: "exam_registration",
      label: "Candidate Exam Registration & Seat Booking",
    },
    {
      value: "enterprise_proctoring",
      label: "Institutional / Credentialing Board Partnership",
    },
    {
      value: "bulk_vouchers",
      label: "Bulk Exam Vouchers & University Licensing",
    },
    {
      value: "ada_accommodation",
      label: "ADA Testing Accommodations & Support",
    },
    {
      value: "general",
      label: "General Assessment Desk Inquiry",
    },
  ],
  extraFields: [
    {
      key: "exam_program",
      label: "Target Exam / Credential Program",
      placeholder: "e.g., Cloud Architect, Clinical Licensure, CPA Prep",
    },
    {
      key: "delivery_mode",
      label: "Preferred Delivery Mode",
      placeholder: "Live Online Proctored / US Test Center / Hybrid",
    },
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Identity & Seat Registration",
      desc: "Candidates register online, verify government-issued photo ID, and select a US test center or live remote slot.",
    },
    {
      step: "02",
      title: "AI + Live Biometric Proctoring",
      desc: "Lockdown browser enforcement, dual-camera monitoring, and certified US proctors safeguard every exam window.",
    },
    {
      step: "03",
      title: "Psychometric IRT Scoring",
      desc: "Computer-adaptive item banks score responses instantaneously with item-response reliability checks and audit logs.",
    },
    {
      step: "04",
      title: "Tamper-Proof Digital Credentials",
      desc: "Passing candidates receive verifiable Open Badges, official score transcripts, and employer lookup links immediately.",
    },
  ],
} as const;

export const DEFAULT_CMS: CmsContent = {
  site_name: BRAND_LOGO_TEXT,
  tagline: "Computer-Based Testing, Live Proctoring & Credentialing ERP",
  logo_text: BRAND_LOGO_TEXT,
  announcement_bar:
    "2026 Q2–Q3 National Testing Windows & Live Remote Proctoring slots are now open across all 50 US states.",
  announcement_active: true,
  hero_badge: "ISO 17024 & NCCA-Aligned Assessment Engine • Live Proctoring",
  hero_title:
    "High-Stakes Online Exams, Live Proctoring & Verified US Credentials",
  hero_subtitle: `From computer-adaptive certification exams and AI-assisted live proctoring to ADA-compliant US test centers and instant psychometric score reports, ${BRAND_LOGO_TEXT} powers end-to-end assessment delivery.`,
  hero_cta_text: "Schedule an Exam or Demo",
  hero_cta_link: "/contact",
  hero_secondary_cta_text: "Browse Exams & Centers",
  hero_secondary_cta_link: "#erp-showcase",
  hero_image_url: "",
  stats_json: [
    { label: "Proctored Exams Delivered", value: "1.4M", suffix: "+" },
    { label: "Integrity Verification Rate", value: "99.8", suffix: "%" },
    { label: "US Test Center Locations", value: "185", suffix: "+" },
    { label: "Avg. Score Report Turnaround", value: "<60", suffix: "s" },
  ],
  features_section_title:
    "Complete Psychometric & Examination Lifecycle Platform",
  features_section_subtitle:
    "Every item bank, candidate registration, live proctor session, and verifiable credential runs seamlessly on one connected ERP.",
  features_json: [
    {
      title: "Item Banking & CAT Authoring",
      description:
        "Manage multi-format question pools, psychometric difficulty calibrations, randomized blueprints, and versioned exam forms.",
      badge: "Psychometrics",
    },
    {
      title: "Live & AI Remote Proctoring",
      description:
        "Secure lockdown browser, room scans, biometric ID checks, and real-time incident escalation staffed by US-based proctors.",
      badge: "Security",
    },
    {
      title: "Nationwide US Test Centers",
      description:
        "Book seats across 185+ ADA-accessible physical testing labs equipped with dual monitors, acoustic booths, and palm-vein check-in.",
      badge: "50 States",
    },
    {
      title: "Automated Scoring & Analytics",
      description:
        "Instant scaled scores, domain-level mastery breakdowns, cut-score modeling, and NCCA-ready psychometric audit reports.",
      badge: "Analytics",
    },
    {
      title: "Enterprise Voucher & Billing",
      description:
        "Issue bulk USD exam vouchers for universities, bootcamps, and corporate L&D teams with automated seat redemption tracking.",
      badge: "Vouchers",
    },
    {
      title: "Verifiable Digital Badges",
      description:
        "Publish cryptographically signed certificates and employer verification links automatically upon passing threshold completion.",
      badge: "Credentials",
    },
  ],
  showcase_title: "Live Exam Catalog, Testing Windows & US Proctored Centers",
  showcase_subtitle:
    "Explore active certification exams, upcoming seat windows, institutional USD voucher pricing, and nationwide US testing labs.",
  testimonials_json: [
    {
      name: "Kaitlyn Morrison",
      role: "Director of Certification Programs",
      organization: "National Cloud Practitioners Board (Denver, CO)",
      quote:
        "Transitioning our 45,000 annual licensure exams onto this platform cut candidate check-in friction in half while giving our psychometricians real-time item drift visibility.",
      rating: 5,
    },
    {
      name: "Dr. Jeffrey Kowalski",
      role: "Associate Dean of Assessment",
      organization: "Rocky Mountain Health Sciences University",
      quote:
        "The ADA accommodation workflows, lockdown browser stability, and instant domain scorecards have made every high-stakes clinical exam window effortless to run.",
      rating: 5,
    },
    {
      name: "Derrick Washington",
      role: "VP of Technical Enablement",
      organization: "Meridian FinTech Systems (Atlanta, GA)",
      quote:
        "Issuing bulk USD vouchers and tracking pass rates across our engineering org in real time saved our L&D team hundreds of administrative hours.",
      rating: 5,
    },
  ],
  faq_json: [
    {
      question: "How does live online proctoring verify candidate identity?",
      answer:
        "Before the exam unlocks, candidates complete a government-issued US photo ID scan, facial match verification, and a 360-degree workspace check supervised by a certified proctor.",
    },
    {
      question: "Are ADA testing accommodations supported for both remote and in-person exams?",
      answer:
        "Yes. Extended time (1.5x or 2x), screen-reader compatibility, separate quiet rooms, and scheduled break accommodations can be attached directly to a candidate's registration profile.",
    },
    {
      question: "How quickly are official exam scores and digital credentials issued?",
      answer:
        "Objective computer-based exams generate scaled score reports in under 60 seconds, with verifiable digital badges and transcript links dispatched automatically upon passing.",
    },
    {
      question: "Can universities or employers purchase bulk USD exam vouchers?",
      answer:
        "Yes. Institutional buyers can purchase volume-discounted USD vouchers (starting at 10 seats) with centralized expiration management and real-time redemption dashboards.",
    },
    {
      question: "What happens if a candidate loses internet connectivity during a remote exam?",
      answer:
        "Our testing engine autosaves every answer locally and pauses the exam timer automatically upon disconnect, allowing proctor-assisted resumption without losing progress.",
    },
  ],
  cta_banner_title: "Ready to Launch Secure, Scalable High-Stakes Testing?",
  cta_banner_subtitle:
    "Book a candidate exam seat, request bulk institutional vouchers, or schedule a live walkthrough of our proctoring & credentialing ERP.",
  cta_banner_button_text: "Talk to Assessment Desk",
  cta_banner_button_link: "/contact",
  about_title: "Engineering Trust & Precision in Modern Credentialing",
  about_subtitle:
    "Combining psychometric rigor, human-centered proctoring, and cloud-resilient exam delivery across the United States.",
  about_story: `Founded by psychometricians and assessment engineers in Denver, Colorado, ${BRAND_LOGO_TEXT} was built to replace brittle legacy testing software with a transparent, candidate-respectful assessment ERP. Today, credentialing boards, universities, healthcare licensure bodies, and Fortune 500 certification programs rely on our platform to author calibrated item banks, deliver proctored exams online and in 185+ US testing centers, and issue tamper-proof digital credentials.`,
  mission:
    "To deliver fair, accessible, and rock-solid exam experiences that protect credential integrity while respecting every candidate's time and privacy.",
  vision:
    "To set the US gold standard for transparent psychometrics, seamless ADA accessibility, and instant verifiable skills credentialing.",
  values_json: [
    {
      title: "Psychometric Rigor",
      description:
        "Every exam blueprint, cut-score study, and item-response curve adheres to ISO 17024 and NCCA accreditation benchmarks.",
    },
    {
      title: "Candidate-First Proctoring",
      description:
        "High security never requires invasive stress—our US-trained proctors resolve technical hiccups calmly within seconds.",
    },
    {
      title: "Universal Accessibility",
      description:
        "WCAG 2.2 AA exam interfaces and seamless ADA accommodations ensure every qualified candidate can demonstrate mastery.",
    },
  ],
  team_json: [
    {
      name: "Dr. Patricia Zimmerman, PhD",
      role: "Chief Psychometrician & Co-Founder",
      bio: "18 years leading computer-adaptive testing research and NCCA accreditation audits for national US licensure boards.",
    },
    {
      name: "Christopher Okafor",
      role: "VP of Proctoring Operations & Security",
      bio: "Architects low-latency remote proctoring infrastructure and oversees our 185+ US biometric testing center network.",
    },
    {
      name: "Stephanie Lindholm",
      role: "Head of Institutional Partnerships",
      bio: "Partners with US universities, state boards, and enterprise L&D teams on voucher programs and LMS/ERP integrations.",
    },
  ],
  contact_email: "testing@themestacker-exams.com",
  contact_phone: "+1 (303) 555-0147",
  contact_address: "1660 Lincoln Street, Suite 1800, Denver, CO 80264",
  business_hours: "Mon – Sat: 7:00 AM – 8:00 PM MST (24/7 Live Proctoring Support)",
  map_embed_url: "",
  privacy_policy_content: `## 1. Candidate & Assessment Data Collected
When you register for an exam, purchase vouchers, or submit an inquiry on ${BRAND_LOGO_TEXT}, we collect candidate identification details, contact information, accommodation requests, and exam session telemetry required to administer secure testing.

## 2. Proctoring Privacy & Retention
Proctoring video, audio, and screen recordings are encrypted in transit and at rest (AES-256) and retained strictly for the credentialing board's audit window (typically 30 to 90 days) before automated permanent deletion.

## 3. FERPA, CCPA & Colorado Privacy Act Compliance
We process educational and candidate records in full compliance with FERPA, the California Consumer Privacy Act (CCPA), and the Colorado Privacy Act (CPA). We never sell candidate personal data or biometric templates.

## 4. Credential Verification
Public credential verification links display only your name, credential title, issue/expiration date, and active status—never raw exam scores or personal contact details.

## 5. Privacy Requests
Contact our Data Protection Officer at testing@themestacker-exams.com to request access, correction, or deletion of inquiry records.`,
  terms_of_service_content: `## 1. Exam Registration & USD Fees
All exam registration fees, retake fees, and institutional voucher orders are billed in US Dollars (USD). Seat reservations are confirmed upon receipt of payment or valid voucher redemption.

## 2. Rescheduling & Cancellation Policy
Candidates may reschedule or cancel an exam appointment up to 48 hours prior to the scheduled testing window without penalty. Late cancellations or no-shows forfeit the sitting fee unless covered by documented emergency exceptions.

## 3. Candidate Honor Code & Exam Integrity
Candidates agree not to record, reproduce, share, or disclose exam questions or item banks. Verified violations of proctoring rules result in immediate score invalidation and notification to the sponsoring credentialing board.

## 4. Governing Law
These terms are governed by the laws of the State of Colorado and applicable United States federal law, with exclusive venue in Denver County, Colorado.`,
  footer_description:
    "US computer-based testing, live remote proctoring, psychometric analytics, and verifiable credentialing ERP.",
  social_links_json: {
    linkedin: "https://linkedin.com/company/themestacker-exams",
    twitter: "https://x.com/themestacker",
  },
  primary_color: "#172554",
  accent_color: "#4F46E5",
};

export const FALLBACK_ERP: Record<string, any> = {
  exams: [
    {
      code: "CSA-401",
      title: "Certified Cloud Systems Architect",
      track: "IT & Cloud",
      duration_mins: 130,
      questions: 75,
      passing_score: "720 / 1000",
      fee_usd: 295,
      mode: "Online Proctored & Test Center",
      accreditation: "ISO 17024",
    },
    {
      code: "HCL-210",
      title: "US Clinical Informatics & HIPAA Specialist",
      track: "Healthcare",
      duration_mins: 150,
      questions: 110,
      passing_score: "75%",
      fee_usd: 340,
      mode: "US Test Center & Live Proctor",
      accreditation: "NCCA Accredited",
    },
    {
      code: "FPA-305",
      title: "Corporate Treasury & Financial Modeling",
      track: "Finance",
      duration_mins: 180,
      questions: 90,
      passing_score: "70%",
      fee_usd: 385,
      mode: "Online Proctored & Test Center",
      accreditation: "NASBA Aligned",
    },
    {
      code: "CYB-502",
      title: "Zero-Trust Security & Incident Response",
      track: "IT & Cloud",
      duration_mins: 120,
      questions: 80,
      passing_score: "750 / 1000",
      fee_usd: 325,
      mode: "Live Online Proctored",
      accreditation: "DoD 8140 Aligned",
    },
    {
      code: "GRD-115",
      title: "Graduate Quantitative Reasoning Benchmark",
      track: "Graduate",
      duration_mins: 115,
      questions: 60,
      passing_score: "Scaled 130–170",
      fee_usd: 185,
      mode: "Adaptive Online & Center",
      accreditation: "University Verified",
    },
    {
      code: "RNP-240",
      title: "Advanced Nursing Telemetry & Pharmacology",
      track: "Healthcare",
      duration_mins: 165,
      questions: 125,
      passing_score: "Adaptive Pass",
      fee_usd: 260,
      mode: "US Test Center Only",
      accreditation: "State Board Ready",
    },
  ],
  windows: [
    {
      window_code: "WIN-2026-Q2A",
      exam_title: "Certified Cloud Systems Architect (CSA-401)",
      dates: "May 12 – May 24, 2026",
      delivery: "Online Proctored + 185 Centers",
      seats_left: 42,
      status: "Open",
    },
    {
      window_code: "WIN-2026-Q2B",
      exam_title: "US Clinical Informatics Specialist (HCL-210)",
      dates: "Jun 02 – Jun 14, 2026",
      delivery: "US Test Centers & Remote",
      seats_left: 19,
      status: "Filling Fast",
    },
    {
      window_code: "WIN-2026-Q3A",
      exam_title: "Corporate Treasury & Modeling (FPA-305)",
      dates: "Jul 08 – Jul 19, 2026",
      delivery: "Online Proctored + Centers",
      seats_left: 65,
      status: "Open",
    },
    {
      window_code: "WIN-2026-Q3B",
      exam_title: "Zero-Trust Security Response (CYB-502)",
      dates: "Aug 04 – Aug 16, 2026",
      delivery: "24/7 Live Online Proctoring",
      seats_left: 110,
      status: "Open",
    },
  ],
  centers: [
    {
      name: "Denver Downtown Flagship Testing Lab",
      address: "1660 Lincoln Street, Suite 1800, Denver, CO 80264",
      city: "Denver",
      state: "CO",
      workstations: 48,
      ada_booths: 4,
      phone: "+1 (303) 555-0147",
    },
    {
      name: "Dallas Uptown Psychometric Center",
      address: "2100 Ross Avenue, Suite 920, Dallas, TX 75201",
      city: "Dallas",
      state: "TX",
      workstations: 56,
      ada_booths: 5,
      phone: "+1 (214) 555-0168",
    },
    {
      name: "Atlanta Midtown Credentialing Hub",
      address: "1180 Peachtree Street NE, Suite 1450, Atlanta, GA 30309",
      city: "Atlanta",
      state: "GA",
      workstations: 40,
      ada_booths: 4,
      phone: "+1 (404) 555-0129",
    },
    {
      name: "Philadelphia Center City Exam Suite",
      address: "1735 Market Street, Suite 2200, Philadelphia, PA 19103",
      city: "Philadelphia",
      state: "PA",
      workstations: 44,
      ada_booths: 4,
      phone: "+1 (215) 555-0193",
    },
  ],
};
