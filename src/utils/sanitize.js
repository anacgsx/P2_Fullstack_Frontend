const sanitizeString = (value) => String(value).replace(/[<>]/g, '').trim();

const sanitizePayload = (payload) => {
  if (!payload || typeof payload !== 'object') return payload;
  return Object.entries(payload).reduce((acc, [key, value]) => {
    if (typeof value === 'string') acc[key] = sanitizeString(value);
    else acc[key] = value;
    return acc;
  }, {});
};

module.exports = { sanitizeString, sanitizePayload };
