// Maakt de app-iconen: een Pico op het water.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright');
require('../boten.js');
(async () => { const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch()); for (const n of [192, 512]) { const p = await b.newPage({ viewport: { width: n, height: n } });
  await p.setContent(`<body style="margin:0"><svg viewBox="0 0 100 100" width="${n}" height="${n}" style="display:block">${Boten.defs}<rect width="100" height="100" fill="#bfe3f7"/><rect y="74" width="100" height="26" fill="#2473b2"/><g transform="translate(18 16) scale(.27)">${Boten.T.pico.tuig}${Boten.T.pico.romp}</g><path d="M0 76q6 -4 12.500 0t12.500 0t12.500 0t12.500 0t12.500 0t12.500 0t12.500 0t12.500 0" fill="none" stroke="#fff" stroke-width="1.800"/></svg>`);
  await p.screenshot({ path: __dirname + `/../icon-${n}.png` }); } await b.close(); })();
