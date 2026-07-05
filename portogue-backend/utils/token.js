const crypto = require('crypto');

const TOKEN_SECRET = process.env.TOKEN_SECRET || 'change-this-portogue-token-secret';
const TOKEN_AGE_MS = Number(process.env.TOKEN_AGE_MS || 1000 * 60 * 60 * 8);

function base64url(input) {
  return Buffer.from(input).toString('base64url');
}

function sign(value) {
  return crypto.createHmac('sha256', TOKEN_SECRET).update(value).digest('base64url');
}

function createToken(payload) {
  const body = {
    ...payload,
    exp: Date.now() + TOKEN_AGE_MS,
  };
  const encoded = base64url(JSON.stringify(body));
  return `${encoded}.${sign(encoded)}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;

  const [encoded, signature] = token.split('.');
  const expectedSignature = sign(encoded);

  if (signature.length !== expectedSignature.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
    return null;
  }

  const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  if (!payload.exp || Date.now() > payload.exp) return null;

  return payload;
}

module.exports = { createToken, verifyToken };
