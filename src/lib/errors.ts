import { NextResponse } from 'next/server';
import { ApiError } from './types';

export class AppError extends Error {
    constructor(
        public message: string,
        public statusCode: number = 500,
        public code: string = 'INTERNAL_SERVER_ERROR'
    ) {
        super(message);
        this.name = 'AppError';
    }
}

export function handleApiError(error: any) {
    let statusCode = 500;
    let message = 'An unexpected error occurred';
    let errorCode = 'INTERNAL_SERVER_ERROR';

    if (error.errors && Array.isArray(error.errors)) {
        const squareError = error.errors[0];
        message = squareError.detail || squareError.category || message;
        statusCode = error.statusCode || 500;
        errorCode = squareError.code || 'SQUARE_ERROR';
    } else if (error instanceof AppError) {
        statusCode = error.statusCode;
        message = error.message;
        errorCode = error.code;
    }

    const response: ApiError = {
        error: errorCode,
        message: message,
        statusCode: statusCode,
    };

    return NextResponse.json(response, { status: statusCode });
}
