/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Leads data - powers leads.html rows and lead-detail.html
   ============================================================ */

window.LEADS = [
  {
    id: "LD-2024-9182",
    applicant: "Ananya Kulkarni",
    entity: "Apex Precision Tooling LLP",
    role: "Partner",
    pan: "AAJFA9102K",
    mobile: "+91 98220 41182",
    email: "ananya@apexprecision.in",
    city: "Pune, MH",
    ckyc: "CKYC-88214",
    dob: "14 Mar 1988",
    gender: "Female",
    ageLabel: "12 mins ago",
    channel: "FinServe Connect",
    channelType: "DSA Tier-1 (#9021)",
    product: "MSME Working Capital",
    amount: "₹45,00,000",
    bureau: 782,
    bureauTier: "Prime",
    scoreTone: "good",
    status: "Approved",
    statusTone: "green",
    flags: ["GST verified", "PAN-Aadhaar linked", "No DPD in 24 mo"],
    documents: [
      { name: "Entity PAN & CoI", status: "Verified", tone: "green" },
      { name: "GSTR-3B (12 mo)", status: "Verified", tone: "green" },
      { name: "Bank statements (12 mo)", status: "Parsed", tone: "green" },
      { name: "Audited financials (2 yr)", status: "In review", tone: "amber" }
    ],
    timeline: [
      { time: "Today, 10:24 AM", title: "Lead approved by BRE v4", note: "Score 782 · DTI 38% · policy MSME-01 passed" },
      { time: "Today, 10:02 AM", title: "CIBIL soft-pull completed", note: "Bureau score 782 · clean DPD checks" },
      { time: "Today, 09:48 AM", title: "De-duplication passed", note: "No PAN/mobile collisions across 14 co-lenders" },
      { time: "Today, 09:41 AM", title: "Lead received from FinServe Connect", note: "DSA Tier-1 · connector webhook #9021" }
    ]
  },
  {
    id: "LD-2024-9180",
    applicant: "Vikramaditya Singhania",
    entity: "Singhania Warehousing",
    role: "Proprietor",
    pan: "ACVPS9810Q",
    mobile: "+91 99670 21240",
    email: "vikram@singhaniawh.in",
    city: "Navi Mumbai, MH",
    ckyc: "CKYC-77190",
    dob: "02 Nov 1979",
    gender: "Male",
    ageLabel: "45 mins ago",
    channel: "Direct Web Portal",
    channelType: "Self-Serve Form",
    product: "Machinery & Medical",
    amount: "₹80,00,000",
    bureau: 600,
    bureauTier: "Eligible",
    scoreTone: "mid",
    status: "Eligible",
    statusTone: "amber",
    flags: ["GST verified", "1 DPD in 12 mo"],
    documents: [
      { name: "Entity PAN", status: "Verified", tone: "green" },
      { name: "GST returns (6 mo)", status: "Verified", tone: "green" },
      { name: "Bank statements (12 mo)", status: "Pending", tone: "amber" }
    ],
    timeline: [
      { time: "Today, 09:51 AM", title: "Marked eligible by BRE v4", note: "Score 600 · conditional policy MSME-02" },
      { time: "Today, 09:32 AM", title: "CIBIL soft-pull completed", note: "Bureau score 600 · 1 DPD in 12 months" },
      { time: "Today, 09:18 AM", title: "Self-serve form submitted", note: "Direct Web Portal · embedded SDK" }
    ]
  },
  {
    id: "LD-2024-9179",
    applicant: "Mohan Bhargav",
    entity: "Sahyadri Agro Processing",
    role: "Director",
    pan: "AABMB1209L",
    mobile: "+91 90280 11502",
    email: "mohan@sahyadriagro.in",
    city: "Nashik, MH",
    ckyc: "CKYC-66104",
    dob: "21 Jun 1974",
    gender: "Male",
    ageLabel: "1h 10m ago",
    channel: "Bank Mitra BC",
    channelType: "Node #4120",
    product: "Agri Infrastructure Term",
    amount: "₹25,00,000",
    bureau: 500,
    bureauTier: "Not Approved",
    scoreTone: "bad",
    status: "Not Approved",
    statusTone: "red",
    flags: ["GST verified", "Write-off on record"],
    documents: [
      { name: "Entity PAN", status: "Verified", tone: "green" },
      { name: "7/12 land extract", status: "Verified", tone: "green" },
      { name: "Bank statements (12 mo)", status: "Rejected", tone: "red" }
    ],
    timeline: [
      { time: "Today, 08:36 AM", title: "Rejected by BRE v4", note: "Score 500 · below 650 floor · prior write-off" },
      { time: "Today, 08:20 AM", title: "CIBIL soft-pull completed", note: "Bureau score 500 · serious delinquency" },
      { time: "Today, 08:08 AM", title: "Lead received from Bank Mitra BC", note: "Node #4120 · rural connector" }
    ]
  }
];
