// Genuine Indian Scholarship records sourced from official guidelines.
// Dates that vary by academic cycle or state are intentionally left null (unverified)
// so administrators can confirm and update current cycle deadlines before verification.

const SCHOLARSHIP_SEEDS = [
  {
    name: "National Scholarship Portal (NSP)",
    provider: "Government of India (MeitY / Multiple Central Ministries)",
    category: "General / Portal",
    description:
      "Unified central digital portal hosting Pre-Matric, Post-Matric, Merit-cum-Means, Central Sector, UGC, and AICTE scholarship schemes across India with Aadhaar-based One-Time Registration (OTR) and DBT disbursement.",
    eligibilityCriteria:
      "Eligibility varies by individual central or state scheme hosted on NSP (based on category, academic marks, family income, and course level). Requires valid Aadhaar OTR and an Aadhaar-seeded bank account.",
    educationLevels: ["10th", "12th", "Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "Aadhaar Card (for One-Time Registration / OTR)",
      "Aadhaar-seeded Bank Account Passbook",
      "Previous Academic Year Mark Sheet",
      "Family Income Certificate (issued by competent authority)",
      "Caste / Domicile Certificate (where applicable)",
      "Current Institution Admission / Fee Receipt"
    ],
    amount: "Varies by selected central/state scheme (tuition reimbursement and/or maintenance allowance via DBT)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Individual scheme deadlines vary each academic year; check active scheme timelines on scholarships.gov.in.",
    officialWebsite: "https://scholarships.gov.in",
    contactInfo: "NSP Helpdesk: 0120-6619540 (8 AM–8 PM) | helpdesk@nsp.gov.in",
    isVerified: false,
    verificationNotes: "Portal URL, OTR process, and official helpdesk verified; individual scheme opening/closing dates must be updated per academic cycle."
  },
  {
    name: "Central Sector Scheme of Scholarships (CSSS)",
    provider: "Department of Higher Education, Ministry of Education, Govt. of India",
    category: "Merit-Based",
    description:
      "Part of the PM-USP Yojana providing financial support to meritorious students from low-income families to meet day-to-day expenses while pursuing higher studies in colleges and universities.",
    eligibilityCriteria:
      "Must be above the 80th percentile in Class 12 board exams in the relevant stream; pursuing a regular full-time degree course at a recognized college/university; annual family income must not exceed Rs. 4.5 lakh; not availing any other scholarship.",
    educationLevels: ["12th", "Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "Class 12 Board Mark Sheet",
      "Family Income Certificate (<= Rs. 4.5 lakh/annum)",
      "Aadhaar Card & OTR Registration",
      "Bank Account Passbook (Aadhaar-seeded)",
      "College Admission / Bonafide Student Certificate"
    ],
    amount: "Rs. 12,000 per annum for first 3 years of UG; Rs. 20,000 per annum for 4th & 5th years / PG level",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Annual application window opens on NSP; administrator should update current academic-year dates.",
    officialWebsite: "https://scholarships.gov.in",
    contactInfo: "NSP Helpdesk: 0120-6619540 | helpdesk@nsp.gov.in",
    isVerified: false,
    verificationNotes: "Eligibility and grant rates verified from PM-USP CSSS guidelines; current-year application dates require admin update."
  },
  {
    name: "Post Matric Scholarship for SC Students",
    provider: "Ministry of Social Justice and Empowerment, Govt. of India",
    category: "SC / ST / OBC Welfare",
    description:
      "Centrally sponsored welfare scheme supporting Scheduled Caste students studying at post-matriculation and higher education stages to complete their education without financial barriers.",
    eligibilityCriteria:
      "Student must belong to the Scheduled Caste (SC) category; enrolled in Class 11 up to Ph.D. (including professional/technical/vocational courses) in a recognized institution; annual family income must not exceed Rs. 2.5 lakh.",
    educationLevels: ["12th", "Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "SC Caste Certificate",
      "Family Income Certificate (<= Rs. 2.5 lakh/annum)",
      "Previous Qualifying Exam Mark Sheet",
      "Fee Receipt & Bonafide Certificate",
      "Aadhaar-seeded Bank Passbook",
      "Hostel Certificate (if applying as hosteller)"
    ],
    amount: "Full compulsory non-refundable tuition/academic fees plus monthly maintenance allowance (typically Rs. 230 to Rs. 1,200/month by course group and hosteller/day scholar status)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Dates vary by State/UT DBT portal and NSP schedule; verify active cycle dates.",
    officialWebsite: "https://scholarships.gov.in",
    contactInfo: "NSP Helpdesk: 0120-6619540 | State Social Welfare Department / helpdesk@nsp.gov.in",
    isVerified: false,
    verificationNotes: "Income ceiling and benefit structure verified; state-wise opening and closing dates require admin update."
  },
  {
    name: "Post Matric Scholarship for ST Students",
    provider: "Ministry of Tribal Affairs, Govt. of India",
    category: "SC / ST / OBC Welfare",
    description:
      "Provides financial assistance to Scheduled Tribe students pursuing post-matriculation courses from Class 11 through postgraduate and doctoral levels across India.",
    eligibilityCriteria:
      "Must belong to Scheduled Tribe (ST) category per domicile State/UT; passed matriculation or higher exam; pursuing recognized post-matric courses; annual family income must not exceed Rs. 2.5 lakh.",
    educationLevels: ["12th", "Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "ST Tribe Certificate",
      "Family Income Certificate (<= Rs. 2.5 lakh/annum)",
      "Matriculation & Previous Exam Mark Sheets",
      "Admission & Compulsory Fee Receipt",
      "Aadhaar-linked Bank Account Details"
    ],
    amount: "Full compulsory non-refundable fees plus group-based maintenance allowance (higher rates for professional/PG/Ph.D. hostellers and day scholars)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Application schedules are notified via NSP and State Tribal Welfare portals.",
    officialWebsite: "https://scholarships.gov.in",
    contactInfo: "NSP Helpdesk: 0120-6619540 | State Tribal Welfare Department",
    isVerified: false,
    verificationNotes: "Eligibility and fee/stipend coverage verified; current-year application deadlines require admin update."
  },
  {
    name: "Pre-Matric Scholarship",
    provider: "Ministry of Social Justice & Empowerment / Ministry of Tribal Affairs",
    category: "SC / ST / OBC Welfare",
    description:
      "School-level scholarship supporting SC/ST students in secondary classes to cover books, stationery, and incidental expenses so they complete schooling up to Class 10.",
    eligibilityCriteria:
      "Must belong to SC or ST category studying as a regular student in Classes 9 and 10 (Classes 1–10 for children of parents in unclean/hazardous occupations) in a government or recognized school; family income <= Rs. 2.5 lakh/annum.",
    educationLevels: ["10th"],
    requiredDocuments: [
      "Caste / Tribe Certificate",
      "Family Income Certificate (<= Rs. 2.5 lakh/annum)",
      "School Enrollment / Bonafide Certificate",
      "Previous Class Mark Sheet",
      "Aadhaar-linked Bank Passbook"
    ],
    amount: "Annual book/ad-hoc grant and monthly maintenance allowance (approx. Rs. 2,250 to Rs. 7,000/year total depending on day scholar vs hosteller status)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Application cycle depends on State/UT and NSP notification; verify school submission dates.",
    officialWebsite: "https://scholarships.gov.in",
    contactInfo: "NSP Helpdesk: 0120-6619540 | helpdesk@nsp.gov.in",
    isVerified: false,
    verificationNotes: "Eligibility and approximate package range verified; exact state/central cycle dates pending admin verification."
  },
  {
    name: "PM YASASVI Scholarship",
    provider: "Ministry of Social Justice and Empowerment, Govt. of India",
    category: "SC / ST / OBC Welfare",
    description:
      "Prime Minister's Young Achievers Scholarship Award Scheme for Vibrant India supporting meritorious OBC, EBC, and DNT students in notified top-class schools and colleges.",
    eligibilityCriteria:
      "Must belong to OBC, EBC, or DNT category; annual family income must not exceed Rs. 2.50 lakh; enrolled in Classes 9–12 in notified top-class schools or full-time courses in notified top-class colleges; merit-based selection.",
    educationLevels: ["10th", "12th", "Undergraduate"],
    requiredDocuments: [
      "OBC / EBC / DNT Category Certificate",
      "Family Income Certificate (<= Rs. 2.50 lakh/annum)",
      "Qualifying Examination Mark Sheet",
      "Top-Class School/College Admission Proof",
      "Aadhaar Card & Bank Passbook"
    ],
    amount: "Classes 9–10: up to Rs. 75,000/year; Classes 11–12: up to Rs. 1,25,000/year; Top-Class College: tuition and hostel support per scheme norms",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Check annual PM YASASVI notice on NSP for current cycle dates.",
    officialWebsite: "https://scholarships.gov.in",
    contactInfo: "NSP Helpdesk: 0120-6619540 | helpdesk@nsp.gov.in",
    isVerified: false,
    verificationNotes: "School/college grant caps and income limit verified; current academic year deadlines require admin update."
  },
  {
    name: "INSPIRE Scholarship (SHE)",
    provider: "Department of Science and Technology (DST), Govt. of India",
    category: "Merit-Based",
    description:
      "Scholarship for Higher Education (SHE) under the INSPIRE program encouraging top young talent aged 17–22 to pursue Bachelor's and Master's degrees in Basic and Natural Sciences.",
    eligibilityCriteria:
      "Age 17–22 years; pursuing B.Sc., B.S., or Integrated M.Sc./M.S. in Basic & Natural Sciences; must be in top 1% of Class 12 board results OR hold qualifying ranks in JEE/NEET/Olympiads/KVPY/NTSE/JBNSTS.",
    educationLevels: ["12th", "Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "Class 12 Mark Sheet / Rank Certificate (JEE/NEET/Olympiad)",
      "Board Advisory Note (if applying via top 1% route)",
      "Endorsement Certificate from College Principal/Registrar",
      "SBI Bank Account Details & Aadhaar Card"
    ],
    amount: "Rs. 60,000 per annum (Rs. 5,000/month) plus Rs. 20,000/year mentorship grant in 3rd & 4th years (up to Rs. 80,000/year)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "DST opens annual INSPIRE-SHE calls on online-inspire.gov.in; update current batch dates.",
    officialWebsite: "https://online-inspire.gov.in",
    contactInfo: "DST INSPIRE Program: inspire.prog-dst@nic.in",
    isVerified: false,
    verificationNotes: "Official portal, DST email, eligibility, and Rs. 60k + Rs. 20k grant verified; batch dates require admin update."
  },
  {
    name: "AICTE Pragati Scholarship",
    provider: "All India Council for Technical Education (AICTE)",
    category: "Women in STEM",
    description:
      "Empowerment scheme providing financial assistance to meritorious girl students pursuing technical Degree or Diploma education in AICTE-approved institutions.",
    eligibilityCriteria:
      "Girl students only (maximum two girls per family); admitted to 1st year of Degree/Diploma (or 2nd year via lateral entry) in an AICTE-approved institution; annual family income must not exceed Rs. 8 lakh.",
    educationLevels: ["12th", "Undergraduate"],
    requiredDocuments: [
      "Class 10 & 12 / ITI Mark Sheets",
      "Admission Letter from AICTE-approved Institution",
      "Family Income Certificate (<= Rs. 8 lakh/annum)",
      "Director/Principal Study Verification Certificate",
      "Aadhaar-seeded Bank Passbook"
    ],
    amount: "Rs. 50,000 per annum lump sum (towards college fees, books, laptop/computer, software, and incidental expenses)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Applications are submitted through NSP; confirm current academic year closing date.",
    officialWebsite: "https://www.aicte-india.org",
    contactInfo: "NSP Helpdesk: 0120-6619540 | AICTE Portal: https://www.aicte-india.org",
    isVerified: false,
    verificationNotes: "Eligibility, Rs. 8 lakh income limit, and Rs. 50,000/year amount verified; current-year NSP dates require admin update."
  },
  {
    name: "AICTE Saksham Scholarship",
    provider: "All India Council for Technical Education (AICTE)",
    category: "Specially-Abled",
    description:
      "Dedicated scheme supporting specially-abled students pursuing technical Degree or Diploma programs in AICTE-approved institutions across India.",
    eligibilityCriteria:
      "Specially-abled students with disability of not less than 40%; admitted to 1st year of Degree/Diploma (or 2nd year lateral entry) in an AICTE-approved institution; annual family income must not exceed Rs. 8 lakh.",
    educationLevels: ["12th", "Undergraduate"],
    requiredDocuments: [
      "Disability Certificate (>= 40% disability)",
      "Qualifying Exam Mark Sheet (10th / 12th)",
      "Admission Proof in AICTE-approved Institution",
      "Family Income Certificate (<= Rs. 8 lakh/annum)",
      "Aadhaar-seeded Bank Passbook"
    ],
    amount: "Rs. 50,000 per annum lump sum for tuition fees, books, computer/software, and assistive devices",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Applications are processed via NSP; administrator should update current cycle dates.",
    officialWebsite: "https://www.aicte-india.org",
    contactInfo: "NSP Helpdesk: 0120-6619540 | AICTE Portal: https://www.aicte-india.org",
    isVerified: false,
    verificationNotes: "40% disability criterion, income ceiling, and Rs. 50,000/yr grant verified; cycle dates pending admin update."
  },
  {
    name: "Merit-cum-Means Scholarship",
    provider: "Ministry of Minority Affairs, Govt. of India",
    category: "Minority Welfare",
    description:
      "Supports meritorious students from notified minority communities pursuing professional and technical undergraduate or postgraduate degree courses.",
    eligibilityCriteria:
      "Notified minority community student (Muslim, Christian, Sikh, Buddhist, Jain, Parsi); minimum 50% marks in previous final exam; admitted to a recognized technical/professional UG or PG course; annual family income <= Rs. 2.50 lakh.",
    educationLevels: ["Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "Minority Community Self-Declaration / Certificate",
      "Family Income Certificate (<= Rs. 2.50 lakh/annum)",
      "Previous Final Exam Mark Sheet (>= 50%)",
      "Institution Verification & Fee Receipt",
      "Aadhaar-seeded Bank Account Passbook"
    ],
    amount: "Up to Rs. 20,000/year course fee (full fee for listed premier institutes) plus maintenance allowance (Rs. 1,000/month hosteller or Rs. 500/month day scholar for 10 months)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Applied via NSP; verify current academic year notification on scholarships.gov.in.",
    officialWebsite: "https://scholarships.gov.in",
    contactInfo: "Ministry Helpline: 011-24364311 | usscholarship-mma@nic.in",
    isVerified: false,
    verificationNotes: "Eligibility, maintenance rates, and Ministry helpline verified; current cycle dates require admin verification."
  },
  {
    name: "State Government Scholarships",
    provider: "State Welfare & Higher Education Departments (e.g., MahaDBT / UP Scholarship)",
    category: "State Government",
    description:
      "Umbrella sample entry representing state-specific Pre-Matric, Post-Matric, EBC fee reimbursement, and merit scholarships administered through portals such as MahaDBT (Maharashtra) and UP Scholarship.",
    eligibilityCriteria:
      "Must hold a valid domicile/residence certificate of the respective state; meet state-specific category (SC/ST/OBC/EWS/General), income cap, and previous exam attendance/marks norms.",
    educationLevels: ["10th", "12th", "Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "State Domicile Certificate",
      "Income & Caste/Category Certificate",
      "Aadhaar Card (NPCI/DBT seeded bank account)",
      "Previous Year Mark Sheets & Fee Receipt",
      "Institute Bonafide Certificate"
    ],
    amount: "Varies by state and scheme (tuition fee reimbursement and/or maintenance stipend)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Unverified umbrella entry: admin should replace or add specific state portals (e.g., mahadbt2.maharashtra.gov.in, scholarship.up.gov.in) with exact state deadlines.",
    officialWebsite: "https://mahadbt2.maharashtra.gov.in/",
    contactInfo: "Check respective State DBT / Social Welfare portal helpdesk",
    isVerified: false,
    verificationNotes: "Sample umbrella record representing state portals; amounts, eligibility, and dates depend on the specific state."
  },
  {
    name: "Reliance Foundation Undergraduate Scholarship",
    provider: "Reliance Foundation",
    category: "Corporate CSR",
    description:
      "Merit-cum-means CSR scholarship empowering talented 1st-year undergraduate students across India from all academic streams, paired with leadership development opportunities.",
    eligibilityCriteria:
      "Indian citizen resident in India; minimum 60% marks in Class 12; enrolled in 1st year of a regular full-time undergraduate degree in any stream; household income <= Rs. 15 lakh (preference < Rs. 2.5 lakh); mandatory online aptitude test.",
    educationLevels: ["Undergraduate"],
    requiredDocuments: [
      "Class 12 Mark Sheet (>= 60%)",
      "Current UG College Admission / Enrollment Proof",
      "Family Income Proof / Certificate",
      "Government Photo ID (Aadhaar / PAN)",
      "Disability Certificate (if applicable)"
    ],
    amount: "Up to Rs. 2,00,000 over the duration of the undergraduate degree program",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Check annual cohort opening and closing dates on scholarships.reliancefoundation.org.",
    officialWebsite: "https://scholarships.reliancefoundation.org/",
    contactInfo: "Email: RF.UGScholarships@reliancefoundation.org / rf.scholarships@reliancefoundation.org",
    isVerified: false,
    verificationNotes: "Official portal, contact email, eligibility, and Rs. 2,00,000 cap verified; current cohort dates require admin update."
  },
  {
    name: "HDFC Bank Parivartan's ECSS Programme",
    provider: "HDFC Bank Parivartan",
    category: "Corporate CSR",
    description:
      "Educational Crisis Scholarship Support (ECSS) programme designed to help students facing personal or family financial crises continue their school, diploma, or college education.",
    eligibilityCriteria:
      "Indian nationals in Classes 1–12, Diploma, ITI, Polytechnic, UG, or PG courses; minimum 55% marks in the previous exam; annual family income <= Rs. 2,50,000; preference for students facing recent family crisis (loss of breadwinner, terminal illness, job loss).",
    educationLevels: ["10th", "12th", "Undergraduate", "Postgraduate"],
    requiredDocuments: [
      "Previous Academic Mark Sheet (>= 55%)",
      "Family Income Proof (<= Rs. 2.5 lakh/annum)",
      "Crisis Proof Document (if applicable)",
      "Current Admission / Fee Receipt & Identity Proof",
      "Bank Account Details"
    ],
    amount: "Up to Rs. 75,000 per annum depending on course level (e.g., up to Rs. 10,000 for school and up to Rs. 25,000+ for college tiers)",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Cycle dates vary annually; verify active round on official portal.",
    officialWebsite: "https://www.parivartanecss.com",
    contactInfo: "Official Portal: https://www.parivartanecss.com (Verify partner helpline on portal)",
    isVerified: false,
    verificationNotes: "Eligibility criteria, official portal, and maximum support tiers verified; current-year deadlines and support email need admin verification."
  },
  {
    name: "Tata Capital Pankh Scholarship",
    provider: "Tata Capital Limited (CSR Initiative)",
    category: "Corporate CSR",
    description:
      "CSR scholarship supporting meritorious students from economically weaker families studying in Class 11–12, Diploma, ITI, or Undergraduate courses.",
    eligibilityCriteria:
      "Indian citizens enrolled in Class 11, Class 12, UG degree, Diploma, or ITI courses; minimum 60% marks in preceding academic year; annual family income <= Rs. 4,00,000; preference for girls, PwD, single-parent/orphaned, and SC/ST applicants.",
    educationLevels: ["12th", "Undergraduate"],
    requiredDocuments: [
      "Previous Academic Year Mark Sheet (>= 60%)",
      "Family Income Proof (<= Rs. 4 lakh/annum)",
      "Current Fee Receipt & Admission Letter",
      "Aadhaar Card & Passport Photograph",
      "Bank Passbook"
    ],
    amount: "Up to Rs. 15,000 (Class 11–12) and up to Rs. 18,000 (UG/Diploma/ITI), covering 80%–100% of tuition fees as per program rules",
    applicationStartDate: null,
    lastDateToApply: null,
    deadlineNote: "Verify active application cycle dates on the official Buddy4Study Tata Capital Pankh page.",
    officialWebsite: "https://www.buddy4study.com/page/the-tata-capital-pankh-scholarship-programme",
    contactInfo: "Tata Capital Customer Care: customercare@tatacapital.com",
    isVerified: false,
    verificationNotes: "Eligibility, fee caps, application partner page, and contact email verified; current academic year deadlines require admin update."
  }
];

module.exports = { SCHOLARSHIP_SEEDS };
