import {cpSync,copyFileSync,mkdirSync,rmSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';

const root=dirname(dirname(fileURLToPath(import.meta.url)));
execFileSync(process.execPath,[join(root,'scripts/verify.mjs')],{stdio:'inherit'});
for(const file of ['app.js','model.mjs','learning.mjs','guided-content.mjs','guided-ui.mjs'])execFileSync(process.execPath,['--check',join(root,file)],{stdio:'inherit'});
execFileSync(process.execPath,[join(root,'scripts/verify-guided.mjs')],{stdio:'inherit'});
const dist=join(root,'dist');
rmSync(dist,{recursive:true,force:true});mkdirSync(dist,{recursive:true});
for(const file of ['index.html','styles.css','app.js','model.mjs','learning.mjs','guided-content.mjs','guided-ui.mjs'])copyFileSync(join(root,file),join(dist,file));
cpSync(join(root,'data'),join(dist,'data'),{recursive:true});
writeFileSync(join(dist,'.nojekyll'),'');
console.log(`Built static site: ${dist}`);
