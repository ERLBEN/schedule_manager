import { send } from './_utils.js';
export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed' });
  }
  // Placeholder only: implement authenticated, server-validated file upload to private storage.
  return send(res, 501, { error: 'Upload is not configured yet. Add server-side type, size, and authorization checks before enabling uploads.' });
}
