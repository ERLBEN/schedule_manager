import { send } from './_utils.js';
export default function handler(req, res) {
  if (req.method !== 'GET') return send(res, 405, { error: 'Method not allowed' });
  return send(res, 200, { ok: true, message: 'Schedule Manager API is running' });
}
