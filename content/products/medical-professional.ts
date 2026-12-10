import type { ProductDetail, ProductMatrix } from "./types"

export const medicalProfessionalMatrix: ProductMatrix = {
  href: "/pdfs/matrices/UFF-Medical-Professional-Program-Matrix.pdf",
  label: "Program matrix",
  fileSize: "67 KB",
  lastUpdated: "October 22, 2026",
}

export const medicalProfessionalGlance = [
  { fico: "680", maxLtv: "95%", maxLoan: "$2,000,000" },
  { fico: "680", maxLtv: "100%", maxLoan: "$1,500,000" },
  { fico: "720", maxLtv: "100%", maxLoan: "$2,000,000" },
] as const

export const medicalProfessionalEligible = [
  "At least one borrower whose income is used to qualify must hold one of these degrees and be in active practice: MD, DO, DDS, DMD, Doctor of Ophthalmology (MD or DO), Doctor of Psychiatry (MD or DO), PharmD, VMD, DPM, CRNA (with DNAP or DNP), Nurse Practitioner (NP with MSN or DNP), or a medical resident, fellow, or intern holding one of those degrees.",
  "Professors, medical directors, and similar roles must have active clinical duties in their contract.",
  "Eligible borrowers include U.S. citizens, permanent resident aliens with evidence of lawful residency, and inter vivos revocable trusts on a 1-unit owner-occupied primary residence. Every borrower needs a valid Social Security number.",
  "Non-permanent resident aliens are limited to a primary residence and a maximum 95% LTV. They need a valid visa or documented lawful status and work authorization (a pending extension is acceptable with proof of timely filing) and 24 months of U.S. employment history.",
  "Chiropractors, DACA, and asylum status are not eligible. LLCs, corporations, and partnerships are not eligible.",
] as const

export const medicalProfessionalHighlights = [
  "Manual underwrite only. AUS findings are not eligible.",
  "Student loan payments in deferment, forbearance, or at $0 on IBR may be excluded when the borrower is in residency or a medical clinical fellowship and qualifies on that income.",
  "A housing allowance for residents and fellows may count with under 12 months of history when it is paid in cash to the borrower, shown on paystubs and the VOE or guaranteed in the contract, and does not end before the employment term.",
  "Projected income from a fully executed contract or offer letter, with a start date no more than 150 days after the note date.",
  "Up to four financed properties, including the subject, with 3 extra months of reserves for each additional financed property.",
  "Non-occupant co-borrowers may qualify when their income is 50% or less of total qualifying income.",
  "Gift funds are eligible for reserves.",
] as const

export const medicalProfessionalGuidelines = [
  {
    label: "DTI",
    value:
      "50% on the 680 / 95% LTV row. 45% on both 100% LTV rows. 15-year fixed has a maximum DTI of 45%.",
  },
  {
    label: "LTV and mortgage insurance",
    value:
      "Minimum LTV is 90.01%. At 90.01% and above, mortgage insurance is not required, secondary financing is not allowed, and escrow accounts are required unless prohibited by law.",
  },
  {
    label: "Reserves",
    value:
      "LTV under 95%: 0 months for loans from $100,000 to $1,500,000, and 3 months from $1,500,001 to $2,000,000. LTV over 95%: 3 months and 6 months for those same loan amounts. Gift funds are eligible for reserves.",
  },
  {
    label: "Credit and housing",
    value:
      "At least one FICO score, 24 months of credit history, and one active tradeline. Mortgage and rent history 0x30x12. Derogatory events require 4 years of seasoning. Medical collections may remain if under $10,000 in aggregate.",
  },
  {
    label: "Property",
    value:
      "1-unit owner-occupied, including PUDs, warrantable condos, and modular homes. Acreage up to 40 acres on 20, 25, or 30-year fixed, and up to 10 acres on 15-year fixed. Loan amounts under $2,000,000 require one full appraisal, with no appraisal waivers and no transferred appraisals.",
  },
  {
    label: "Income documentation",
    value:
      "Follow the Fannie Mae Selling Guide. A written verification of employment cannot be the sole verification; paystubs and W-2s are required.",
  },
  {
    label: "Transaction",
    value:
      "Loan amount $100,000 to $2,000,000. Purchase and rate/term refinance. Cash back on a rate/term refinance is limited to 1% of the loan amount. Texas equity refinances are not allowed.",
  },
  {
    label: "Not eligible",
    value:
      "Second homes, investment property, 2 to 4 units, manufactured homes, non-warrantable condos, interest-only, temporary buydowns, balloons, prepayment penalties, and HPML or higher-priced covered transactions. The matrix lists the full property and product limits.",
  },
] as const

export const medicalProfessional: ProductDetail = {
  slug: "medical-professional",
  name: "Medical Professional",
  href: "/loan-products/medical-professional",
  positioning:
    "Fixed-rate purchase and rate/term refinance for eligible medical professionals on a primary residence.",
  summary:
    "For eligible physicians and other listed medical professionals on a primary residence. Purchase and rate/term refinance, manual underwrite only, on 15, 20, 25, or 30-year fixed terms. Up to 100% LTV and loans to $2,000,000, with no mortgage insurance on LTVs of 90.01% and above.",
  idealBorrower: "Eligible medical professionals buying or refinancing a primary residence.",
  idealBorrowerProfile:
    "Physicians and other listed medical professionals in active practice, including residents, fellows, and interns with an eligible degree. Primary residence, 1-unit. Purchase and rate/term refinance.",
  keyLimit: "Up to 100% LTV · $2,000,000",
  offerings: ["Primary residence, 1-unit", "Purchase and rate/term refinance", "15, 20, 25, and 30-year fixed"],
  highlights: [
    "Manual underwrite",
    "Residents and fellows",
    "Gift funds for reserves",
  ],
  image: {
    src: "/images/products/medical-professional.png",
    alt: "A physician in a white coat holding a tablet in a new home",
  },
  matrix: medicalProfessionalMatrix,
  parameters: [
    { label: "Minimum FICO", value: "680" },
    { label: "Maximum LTV", value: "100%" },
    { label: "Minimum LTV", value: "90.01%" },
    { label: "Maximum DTI", value: "50% on the 95% LTV row; 45% on the 100% LTV rows and on 15-year fixed" },
    { label: "Loan amount", value: "$100,000 to $2,000,000" },
    { label: "Occupancy", value: "Primary residence, 1-unit" },
    { label: "Terms", value: "15, 20, 25, and 30-year fixed" },
    { label: "Underwriting", value: "Manual only. AUS findings are not eligible." },
  ],
  documentation: [
    "Valid Social Security number for every borrower",
    "Manual underwrite only",
    "Program matrix for eligibility, reserves, and property rules",
  ],
  relatedSlugs: ["non-qm", "investor"],
}
