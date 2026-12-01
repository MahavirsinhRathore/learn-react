import type { ICaseComplexity, ICaseStatus, ICaseSubType, ICaseType } from "@/lib/types";
import z from "zod";

export const CaseTypeMapSchema = z.object({
    caseTypeId: z.number().min(1),
    caseSubTypeId: z.number().min(1),
    sequenceNumber: z.number().min(1)
})

export const CaseFormSchema = z.object({
    caseId: z.number().nullable(),
    caseTypeIds: z.array(z.number()).min(1,'Case type is required'),
    caseSubTypeIds: z.array(z.number()).nullable(),
    caseNumber : z.string().min(1, 'case number is required'),
    referenceNumber: z.string().nullable(),
    caseStatusId: z.number().min(1, 'case status is required'),
    caseComplexityId: z.number().nullable(),
    submittedDate: z.date('Submitted date is required'),
    closedDate: z.date().nullable(),
    commencementDateAndTime: z.date('commencement date is required'),
    dispositionDateAndTime: z.date().nullable(),
    caseAmount: z.number().min(1,'case amount is required'),
    bailAmount: z.number().nullable(),
    caseNote: z.string().min(1,'case note is required'),
    caseAmountNote: z.string().nullable(),
    isAGNamed: z.boolean().refine((value) => value === true, {message: 'AG name is Required'}),
    preliminaryActivity: z.boolean().nullable(),
    hasAdditionalDetails: z.boolean().refine(v => v === true, {message: "Please confirm has additional details"}),
    notificationModeId: z.enum(["SMS", "EMAIL" , "NONE"]),
});

export type CaseFormModel = z.infer<typeof CaseFormSchema>;

export const defaultCaseFormModel: CaseFormModel = {
    caseId: null,
    caseTypeIds: [],
    caseSubTypeIds: null,
    caseNumber: '',
    referenceNumber: null,
    caseStatusId: 0,
    caseComplexityId: null,
    submittedDate: new Date('2026-11-23 00:00:00.000'),
    closedDate: null,
    commencementDateAndTime: null,
    dispositionDateAndTime: null,
    caseAmount: 0,
    bailAmount: null,
    caseNote: '',
    caseAmountNote: null,
    isAGNamed: false,
    preliminaryActivity: null,
    hasAdditionalDetails: false,
    notificationModeId: "NONE",
}

export type CaseFormModleMasterData  = {
    caseTypes: ICaseType[],
    caseSubTypes: ICaseSubType[],
    caseStatues : ICaseStatus[],
    caseComplexities: ICaseComplexity[]
}

export type DropDownModel = {
    label: string,
    value: string
}
