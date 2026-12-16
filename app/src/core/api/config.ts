// Set per environment in app/.env.development and app/.env.production.
const url = process.env.EXPO_PUBLIC_API_URL;
if (!url && !__DEV__) console.error('EXPO_PUBLIC_API_URL is not set for this build.');

export const API_URL = url || 'http://localhost:8787';
