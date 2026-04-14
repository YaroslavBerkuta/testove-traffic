const apiKey = process.env.API_KEY;
if (!apiKey) throw new Error("API_KEY is not defined");

const corsOrigin = process.env.CORS_ORIGIN;
if (!corsOrigin) throw new Error("CORS_ORIGIN is not defined");

const backendUrl = process.env.BACKEND_URL;
if (!backendUrl) throw new Error("BACKEND_URL is not defined");

const authUrl = process.env.AUTH_URL;
if (!authUrl) throw new Error("AUTH_URL is not defined");

export const API_KEY: string = apiKey;
export const CORS_ORIGIN: string = corsOrigin;
export const BACKEND_URL: string = backendUrl;
export const AUTH_URL: string = authUrl;
