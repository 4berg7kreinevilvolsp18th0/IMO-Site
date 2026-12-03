import fs from 'node:fs/promises';
const root=new URL('.',import.meta.url);
const assets=JSON.parse(await fs.readFile(new URL('assets.base64.json',root),'utf8'));
for(const [name,value] of Object.entries(assets)){if(!/^[a-z0-9.-]+$/i.test(name))throw new Error('Invalid filename');await fs.writeFile(new URL(name,root),Buffer.from(value,'base64'));}
console.log('Assets prepared');
