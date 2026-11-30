export type NotificationMode = "SMS" | "Email" | "None"

export interface ICaseType {
    caseTypeId: number
    name: string
}

export interface ICaseSubType {
    caseSubTypeId: number
    caseTypeId: number
    name: string
}

export interface ICaseStatus {
    caseStatusId : number
    name: string
}

export interface ICaseComplexity{
    caseComplexityId: number,
    name: string
}

export interface ICaseSubTypeTypeMapping {
    caseTypeId: number,
    caseSubTypeId: number,
    sequenceNumber: number
}

export interface ICase {
   caseId: number
   caseNumber: string
   referenceNumber?: string
   caseStatusId: number
   caseComplexityId?: number
   submittedDate: Date
   closedDate?: Date
   commencementDateAndTime: Date
   dispositionDateAndTime?: Date
   caseAmount: number
   bailAmount?: number
   caseNote: string
   caseAmountNote? : string
   isAGNamed: boolean
   preliminaryActivity?: boolean
   hasAdditionalDetails: boolean,
   notificationModeId: NotificationMode,
   caseTypeSubTypeMappings: ICaseSubTypeTypeMapping[]
}