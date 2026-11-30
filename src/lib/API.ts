import { CASE_COMPLEXITY, CASE_STATUS, CASE_SUBTYPES, CASE_TYPES, CASES } from "./Data";
import type { ICase, ICaseComplexity, ICaseStatus, ICaseSubType, ICaseType } from "./types";

const delay = 1000;

export async function getCaseTypes() : Promise<ICaseType[]>{
    return await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(CASE_TYPES)
        },delay)
    })
}

export async function getCaseSubTypes() : Promise<ICaseSubType[]>{
    return await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(CASE_SUBTYPES)
        },delay)
    })
}


export async function getCaseStautes() : Promise<ICaseStatus[]>{
    return await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(CASE_STATUS)
        },delay)
    })
}


export async function getCaseComplexities() : Promise<ICaseComplexity[]>{
    return await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(CASE_COMPLEXITY)
        },delay)
    })
}

export async function getCases() : Promise<ICase[]>{
    return await new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(getStoredCases())
        },delay)
    })
}

export async function addCase(caseItem: ICase) : Promise<boolean> {
    if(!caseItem) return false;
    return await new Promise((resolve)=>{
        setTimeout(()=>{
            const cases = getStoredCases();
            cases.push(caseItem);
            setCases(cases);
            resolve(true);
        },delay)
    })
}


const getStoredCases = () =>   localStorage.getItem('cases') !== null ? JSON.parse(localStorage.getItem('cases')) as ICase[] : CASES;
const setCases = (caseItems: ICase[]) => localStorage.setItem('cases', JSON.stringify(caseItems));