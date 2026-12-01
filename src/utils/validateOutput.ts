import type { ValidateResult } from "../types.ts";

export function validateOutput(
    response: string,
    hallucinationSignals: string[],
): ValidateResult {
    const errors:string[] = [];


    if(hallucinationSignals.some(signal => response.includes(signal))){
        errors.push("Output contains hallucination signal");
    }

    return {
        isValid: errors.length === 0,
        errors
    }
}