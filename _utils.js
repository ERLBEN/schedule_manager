export function send(res, status, data) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(data);
}

export function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  return {};
}
