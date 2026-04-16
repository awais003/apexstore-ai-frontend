// src/utils/errors.ts

export class AppError extends Error {
    public readonly fieldErrors: Record<string, string>;
    public readonly isValidationError: boolean;
    public readonly status: number;

    constructor(
        message: string,
        status: number = 0,
        fieldErrors: Record<string, string> = {},
        isValidationError: boolean = false
    ) {
        super(message);
        this.name = 'AppError';
        this.status = status;
        this.fieldErrors = fieldErrors;
        this.isValidationError = isValidationError;

        // Ensure prototype is set correctly for instanceof checks
        Object.setPrototypeOf(this, AppError.prototype);
    }
}