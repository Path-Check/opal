import { getStore } from '@netlify/blobs';
import { handle } from '../lib/telemetry.mjs';

export default async (req) => handle(req, getStore({ name: 'opal-telemetry', consistency: 'strong' }), { ADMIN_USER: process.env.ADMIN_USER, ADMIN_PASSWORD: process.env.ADMIN_PASSWORD, ADMIN_TOKEN_SECRET: process.env.ADMIN_TOKEN_SECRET, TELEMETRY_KEY: process.env.TELEMETRY_KEY });
export const config = { path: ['/api/t', '/api/t/*'] };
