const encoder = new TextEncoder();
const derivationIterations = 310000;

export async function deriveMasterKey(mainPassword) {
  const material = await crypto.subtle.importKey(
    'raw',
    encoder.encode(mainPassword),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: encoder.encode('vilano-password-v2'),
      iterations: derivationIterations,
      hash: 'SHA-512',
    },
    material,
    { name: 'HMAC', hash: 'SHA-512', length: 512 },
    false,
    ['sign']
  );
}

export async function generatePassword(key, service) {
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(`vilano-service-v2:${service}`)
  );
  const bytes = new Uint8Array(signature);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
  const base64url = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_');

  return {
    service,
    password: base64url.slice(0, 20),
  };
}
