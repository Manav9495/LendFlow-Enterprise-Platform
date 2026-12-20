/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Applications data - powers loan-applications.html rows and
   application-detail.html
   ============================================================ */

window.APPLICATIONS = [
  {
    id: "APP-2024-8841",
    entity: "Apex Precision Tooling LLP",
    borrower: "Ananya Kulkarni",
    role: "Partner",
    pan: "AAJFA9102K",
    city: "Pune, MH",
    channel: "DSA Tier-1",
    product: "MSME Working Capital",
    amount: "₹45,00,000",
    tenure: "36 Months @ 11.25%",
    stage: "Credit Underwriting",
    step: 3,
    stageNote: "CAM Draft Ready",
    noteTone: "violet",
    assignee: { name: "Rohan Verma", role: "MSME Desk 04", initials: "RV", tone: "violet" },
    bureau: 782,
    scoreTone: "good",
    pd: "2.1%",
    dti: "38%",
    date: "Today, 10:24 AM",
    priority: true,
    documents: [
      { name: "Entity PAN & CoI", status: "Verified", tone: "green" },
      { name: "GSTR-3B (12 mo)", status: "Verified", tone: "green" },
      { name: "Bank statements (12 mo)", status: "Parsed", tone: "green" },
      { name: "Audited financials (2 yr)", status: "In review", tone: "amber" }
    ],
    timeline: [
      { time: "Today, 10:24 AM", title: "CAM draft generated", note: "Credit memo v2 · pending desk review" },
      { time: "Today, 09:12 AM", title: "Moved to Credit Underwriting", note: "Stage 3/5 · assignee Rohan Verma" },
      { time: "Yesterday, 06:40 PM", title: "Document verification completed", note: "4 documents checked · 1 flagged" },
      { time: "14 Oct, 03:30 PM", title: "Application created from lead LD-2024-9182", note: "Converted by Manav Portfolio" }
    ]
  },
  {
    id: "APP-2024-8835",
    entity: "Sanjeevani Specialty Hospital",
    borrower: "Dr. Rajeshwari Nair",
    role: "Managing Director",
    pan: "AFMPN4481P",
    city: "Bengaluru, KA",
    channel: "DSA Tier-1",
    product: "Healthcare Equip LAP",
    amount: "₹80,00,000",
    tenure: "60 Months @ 10.75%",
    stage: "Sanction & Offer",
    step: 4,
    stageNote: "Sanction Letter Issued",
    noteTone: "green",
    assignee: { name: "Ananya Pathak", role: "LAP Desk 02", initials: "AP", tone: "amber" },
    bureau: 782,
    scoreTone: "good",
    pd: "1.4%",
    dti: "31%",
    date: "Yesterday, 04:40 PM",
    priority: false,
    documents: [
      { name: "Entity PAN", status: "Verified", tone: "green" },
      { name: "Property title chain", status: "Verified", tone: "green" },
      { name: "Valuation report", status: "Verified", tone: "green" },
      { name: "Bank statements (12 mo)", status: "Verified", tone: "green" }
    ],
    timeline: [
      { time: "Yesterday, 04:40 PM", title: "Sanction letter issued", note: "Approved ₹80,00,000 @ 10.75% · 60 months" },
      { time: "Yesterday, 02:10 PM", title: "Approval matrix L2 cleared", note: "LAP Desk 02 · delegated authority ₹1 Cr" },
      { time: "13 Oct, 11:25 AM", title: "Legal & technical cleared", note: "Title chain and valuation accepted" }
    ]
  },
  {
    id: "APP-2024-8817",
    entity: "Singhania Logistics Park",
    borrower: "Vikramaditya Singhania",
    role: "Promoter",
    pan: "BCDPS9810M",
    city: "Nagpur, MH",
    channel: "DSA Tier-1",
    product: "Warehouse Infra Loan",
    amount: "₹1,20,00,000",
    tenure: "48 Months @ 11.50%",
    stage: "Document Verification",
    step: 1,
    stageNote: "Bank Statements Pending",
    noteTone: "red",
    assignee: { name: "Sunil Gavaskar", role: "Operations Desk", initials: "SG", tone: "green" },
    bureau: 714,
    scoreTone: "mid",
    pd: "4.6%",
    dti: "44%",
    date: "Today, 10:24 AM",
    priority: true,
    documents: [
      { name: "Entity PAN", status: "Verified", tone: "green" },
      { name: "Bank statements (12 mo)", status: "Pending", tone: "red" },
      { name: "Warehouse lease deeds", status: "In review", tone: "amber" }
    ],
    timeline: [
      { time: "Today, 10:24 AM", title: "Document request sent", note: "Bank statements pending from borrower" },
      { time: "Today, 09:58 AM", title: "Application assigned", note: "Operations Desk · Sunil Gavaskar" },
      { time: "Today, 09:40 AM", title: "Application created", note: "Warehouse Infra Loan · ₹1.20 Cr" }
    ]
  },
  {
    id: "APP-2024-8819",
    entity: "Sundaram Textiles Pvt Ltd",
    borrower: "Meenakshi Sundaram",
    role: "Director",
    pan: "AATMS5521H",
    city: "Coimbatore, TN",
    channel: "Co-Lender API",
    product: "Textile Modernization Term",
    amount: "₹60,00,000",
    tenure: "48 Months @ 10.95%",
    stage: "Disbursement Ready",
    step: 5,
    stageNote: "e-NACH & Agreement Signed",
    noteTone: "green",
    assignee: { name: "Manav Portfolio", role: "Disbursement Desk", initials: "MP", tone: "violet" },
    bureau: 795,
    scoreTone: "good",
    pd: "1.1%",
    dti: "27%",
    date: "14 Oct, 03:30 PM",
    priority: false,
    documents: [
      { name: "Entity PAN", status: "Verified", tone: "green" },
      { name: "Sanction letter", status: "Verified", tone: "green" },
      { name: "e-NACH mandate", status: "Signed", tone: "green" },
      { name: "Loan agreement", status: "Signed", tone: "green" }
    ],
    timeline: [
      { time: "14 Oct, 05:10 PM", title: "e-NACH & agreement signed", note: "Digital execution completed" },
      { time: "14 Oct, 04:02 PM", title: "Sanction accepted by borrower", note: "Co-lender API · partner bank share 70%" },
      { time: "13 Oct, 12:30 PM", title: "Disbursement account verified", note: "Penny drop · operative current A/C" }
    ]
  }
];
