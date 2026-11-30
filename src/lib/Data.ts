import type { ICase, ICaseComplexity, ICaseStatus, ICaseSubType, ICaseType } from "./types";

export const CASE_TYPES: ICaseType[] = [
    { caseTypeId: 1, name: "Civil" },  
    { caseTypeId: 2, name: 'Criminal'},
    { caseTypeId: 3, name: 'Probate'},
    { caseTypeId: 4, name: 'Ticketing'}
]

export const CASE_SUBTYPES : ICaseSubType[] = [
    { caseSubTypeId: 1, name: 'Contract Breach', caseTypeId: 1},
    { caseSubTypeId: 2, name: 'Appeal', caseTypeId: 1},
    { caseSubTypeId: 3, name: 'Economic Related', caseTypeId: 2},
    { caseSubTypeId: 4, name: 'Drug Related', caseTypeId: 2},
    { caseSubTypeId: 5, name: 'Grant of Probate', caseTypeId: 3},
    { caseSubTypeId: 6, name: 'Fine', caseTypeId: 4}
]


export const CASE_STATUS : ICaseStatus[] = [
    {caseStatusId: 1, name: 'Submitted'},
    {caseStatusId: 2, name: 'Disposed'},
    {caseStatusId: 3, name: 'Recorded'},
    {caseStatusId: 4, name: 'Unassigned'}
]

export const CASE_COMPLEXITY : ICaseComplexity[] =[
    {caseComplexityId: 1, name: 'Low'},
    {caseComplexityId: 2, name: 'Medium'},
    {caseComplexityId: 3, name: 'High'},
    {caseComplexityId: 4, name: 'Critical'},
]

export const CASES: ICase[] = [
  // 1. Criminal Case - With ALL fields (required + optional)
  {
    caseId: 101,
    caseNumber: "CRIM-2026-001",
    referenceNumber: "REF-CR-9041",
    caseStatusId: 1, 
    caseComplexityId: 3, // High
    submittedDate: new Date("2026-01-15T10:00:00Z"),
    closedDate: new Date("2026-03-20T17:00:00Z"),
    commencementDateAndTime: new Date("2026-02-01T09:30:00Z"),
    dispositionDateAndTime: new Date("2026-03-20T16:30:00Z"),
    caseAmount: 250000,
    bailAmount: 50000,
    caseNote: "State prosecution for multi-jurisdictional financial fraud and racketeering.",
    caseAmountNote: "Restitution sum estimated by forensic audit.",
    isAGNamed: true,
    preliminaryActivity: true,
    hasAdditionalDetails: true,
    notificationModeId: "Email", 
    caseTypeSubTypeMappings: [
      { caseTypeId: 1, caseSubTypeId: 1, sequenceNumber: 1 },
      { caseTypeId: 2, caseSubTypeId: 3, sequenceNumber: 2 } // Criminal -> Economic Related
    ],
  },
  // 2. Criminal Case - With ONLY REQUIRED fields (no optional fields)
  {
    caseId: 102,
    caseNumber: "CRIM-2026-002",
    caseStatusId: 4, // Unassigned
    submittedDate: new Date("2026-02-10T08:00:00Z"),
    commencementDateAndTime: new Date("2026-02-18T10:00:00Z"),
    caseAmount: 15000,
    caseNote: "Possession and distribution charges pending grand jury hearing.",
    isAGNamed: false,
    hasAdditionalDetails: false,
    notificationModeId: "None",
    caseTypeSubTypeMappings: [
      { caseTypeId: 2, caseSubTypeId: 4, sequenceNumber: 1 }, // Criminal -> Drug Related
    ],
  },
  // 3. Civil Case - Random fields (has referenceNumber, caseComplexityId, bailAmount)
  {
    caseId: 103,
    caseNumber: "CIV-2026-101",
    referenceNumber: "REF-CV-4421",
    caseStatusId: 1, // Submitted
    caseComplexityId: 2, // Medium
    submittedDate: new Date("2026-01-20T11:15:00Z"),
    commencementDateAndTime: new Date("2026-02-15T14:00:00Z"),
    caseAmount: 850000,
    bailAmount: 25000,
    caseNote: "Breach of software licensing and maintenance contract agreement.",
    isAGNamed: false,
    preliminaryActivity: true,
    hasAdditionalDetails: true,
    notificationModeId: "Email",
    caseTypeSubTypeMappings: [
      { caseTypeId: 1, caseSubTypeId: 1, sequenceNumber: 1 }, // Civil -> Contract Breach
    ],
  },
  // 4. Civil Case - Random fields (has closedDate, dispositionDateAndTime, caseAmountNote)
  {
    caseId: 104,
    caseNumber: "CIV-2026-102",
    caseStatusId: 2, // Disposed
    submittedDate: new Date("2025-11-05T09:00:00Z"),
    closedDate: new Date("2026-01-12T15:00:00Z"),
    commencementDateAndTime: new Date("2025-12-01T10:30:00Z"),
    dispositionDateAndTime: new Date("2026-01-12T14:30:00Z"),
    caseAmount: 120000,
    caseNote: "Appellate review of municipal zoning easement determination.",
    caseAmountNote: "Attorneys fees and municipal settlement costs awarded.",
    isAGNamed: true,
    hasAdditionalDetails: false,
    notificationModeId: "SMS",
    caseTypeSubTypeMappings: [
      { caseTypeId: 1, caseSubTypeId: 2, sequenceNumber: 1 }, // Civil -> Appeal
    ],
  },
  // 5. Probate Case - Random fields (has referenceNumber, caseComplexityId, preliminaryActivity)
  {
    caseId: 105,
    caseNumber: "PROB-2026-201",
    referenceNumber: "REF-PB-0889",
    caseStatusId: 3, // Recorded
    caseComplexityId: 1, // Low
    submittedDate: new Date("2026-02-01T13:45:00Z"),
    commencementDateAndTime: new Date("2026-02-25T11:00:00Z"),
    caseAmount: 450000,
    caseNote: "Petition for formal grant of probate and estate administration.",
    isAGNamed: false,
    preliminaryActivity: false,
    hasAdditionalDetails: true,
    notificationModeId: "Email",
    caseTypeSubTypeMappings: [
      { caseTypeId: 3, caseSubTypeId: 5, sequenceNumber: 1 }, // Probate -> Grant of Probate
    ],
  },
];