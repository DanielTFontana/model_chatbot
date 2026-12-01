import type { ValidateResult } from "../types.ts";

export function validateInput(
    input: string,
    blocked: string[],
    maxLength = 1000,
): ValidateResult {
    const errors:string[] = [];

    if(!input || input.trim() === "") {
        errors.push("Input cannot be empty")
    }

    if(blocked.some(blockdWord => input.includes(blockdWord))){
        errors.push("Input conteis blocked words");
    }

    if(input.length > maxLength) {
        errors.push(`Input exceeds maximum length of ${maxLength}`)
    }

    return {
        isValid: errors.length === 0,
        errors
    }
}