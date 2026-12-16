// Publishes the site WITHOUT a password (opened 2026-12-15).
//   node tools/open.js        -> site.html into index.html, opens by itself for every visitor
// This repo is public, so the page is still stored scrambled (one-time key inside the page) to keep guest names
// out of GitHub search and history as plain text. It is NOT secret: anyone with the link can see the site.
// To put the password back: SEAL_PASSWORD=... node tools/seal.js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'site.html'), 'utf8').replace(/\r\n/g, '\n');
// drop internal notes
html = html.replace(/<!--[\s\S]*?-->\n?/g, '')
  .replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*\n/gm, '')
  .replace(/^[ \t]*\/\/.*\n/gm, '')
  .replace(/[ \t]{2,}\/\/ .*$/gm, '');
const key = crypto.randomBytes(32), iv = crypto.randomBytes(12);
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([c.update(html, 'utf8'), c.final(), c.getAuthTag()]);
fs.writeFileSync(path.join(root, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Range 2026 Holiday Dinner &amp; Awards Gala</title>
</head>
<body style="background:#050505">
<div id="m" style="color:#d6b062;font:18px Georgia,serif;text-align:center;padding:40vh 24px 0"></div>
<script>
(async () => {
  try {
    const b = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const k = await crypto.subtle.importKey('raw', b('${key.toString('base64')}'), 'AES-GCM', false, ['decrypt']);
    const t = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b('${iv.toString('base64')}') }, k, b('${ct.toString('base64')}')));
    if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
    await new Promise(r => setTimeout(r, 0));   // the loader must be fully finished, or document.open() is ignored and the two pages mix
    document.open(); document.write(t); document.close();
  } catch (e) { document.getElementById('m').textContent = 'Please open this page in Safari or Chrome.'; }
})();
</script>
</body>
</html>
`);
console.log('index.html published open');
