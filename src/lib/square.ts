import { SquareClient, SquareEnvironment } from 'square';

const token = process.env.SQUARE_ACCESS_TOKEN;

if (!token) {
    if (process.env.NODE_ENV === 'production') {
        console.warn('SQUARE_ACCESS_TOKEN is not defined in environment variables. API calls will fail at runtime.');
    }
}

const squareClient = new SquareClient({
    token: token || 'placeholder-for-build',
    environment: process.env.SQUARE_ENVIRONMENT === 'production' ? SquareEnvironment.Production : SquareEnvironment.Sandbox,
});

export const locationsApi = squareClient.locations;
export const catalogApi = squareClient.catalog;
export default squareClient;
