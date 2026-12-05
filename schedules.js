import { send, readJson } from './_utils.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    return send(res, 200, { schedules: [], message: 'Connect this route to Supabase to load saved schedules.' });
  }
  if (req.method === 'POST') {
    const body = readJson(req);
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const date = typeof body.date === 'string' ? body.date.trim() : '';
    if (!title || !date) return send(res, 400, { error: 'Title and date are required.' });
    return send(res, 201, { message: 'Validated schedule payload. Connect Supabase insert to persist it.', schedule: { title, date } });
  }
  res.setHeader('Allow', 'GET, POST');
  return send(res, 405, { error: 'Method not allowed' });
}
