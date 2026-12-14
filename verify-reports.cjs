const fs=require('fs');
for(const feature of ['fr05','fr11','fr16']) for(const browser of ['chromium','firefox','webkit']) { const p=`reports/${feature}-${browser}/index.html`; const s=fs.readFileSync(p,'utf8'); if(!s.includes('Run by: 23120058')||!s.includes('Run timestamp: 2026-')) throw new Error('report metadata missing: '+p); console.log('OK',p); }
