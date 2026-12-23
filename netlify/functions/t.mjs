import { getStore } from '@netlify/blobs';
import { handle } from '../lib/telemetry.mjs';

export default async (req) => handle(req, getStore({ name: 'opal-telemetry', consistency: 'strong' }), { TELEMETRY_KEY: process.env.TELEMETRY_KEY });
export const config = { path: ['/api/t', '/api/t/*'] };
