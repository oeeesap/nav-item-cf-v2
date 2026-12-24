// Verify bundle manifest signature + per-file SHA256 before boot.
// Public key comes from BUNDLE_PUBKEY_B64 (embedded in start.sh, the
// bootstrap trust anchor). Usage: node verify.js <panelDir>
const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const dir = process.argv[2] || __dirname;
try {
  const pubB64 = process.env.BUNDLE_PUBKEY_B64 || '';
  if (!pubB64) throw new Error('missing BUNDLE_PUBKEY_B64');
  const manifestRaw = fs.readFileSync(path.join(dir, 'manifest.json'));
  const sig = Buffer.from(fs.readFileSync(path.join(dir, 'manifest.sig'), 'utf8').trim(), 'base64');
  const pub = crypto.createPublicKey({ key: Buffer.from(pubB64, 'base64'), type: 'spki', format: 'der' });
  if (!crypto.verify(null, manifestRaw, pub, sig)) throw new Error('manifest signature invalid');
  const manifest = JSON.parse(manifestRaw.toString('utf8'));
  for (const [name, want] of Object.entries(manifest.files)) {
    const got = crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex');
    if (got !== want) throw new Error('hash mismatch: ' + name);
  }
  console.log(JSON.stringify({ ok: true, version: manifest.version }));
} catch (e) {
  console.log(JSON.stringify({ ok: false, error: String(e.message || e) }));
  process.exit(1);
}
