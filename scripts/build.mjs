import {cpSync,mkdirSync,rmSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';

const root=dirname(dirname(fileURLToPath(import.meta.url)));
execFileSync(process.execPath,[join(root,'scripts/verify.mjs')],{stdio:'inherit'});
for(const file of ['app.js','model.mjs','learning.mjs','guided-content.mjs','guided-ui.mjs','legacy-validation.mjs','v5-model.mjs','v5-store.mjs','v5-ui.mjs','curriculum-view.mjs','unified-ui.mjs','capstone-descriptions.mjs'])execFileSync(process.execPath,['--check',join(root,file)],{stdio:'inherit'});
execFileSync(process.execPath,[join(root,'scripts/verify-guided.mjs')],{stdio:'inherit'});
execFileSync(process.execPath,[join(root,'scripts/verify-v5.mjs')],{stdio:'inherit'});
execFileSync(process.execPath,[join(root,'scripts/verify-unified.mjs')],{stdio:'inherit'});
execFileSync('python3',[join(root,'scripts/verify-workbook.py')],{stdio:'inherit'});
const dist=join(root,'dist');
rmSync(dist,{recursive:true,force:true});mkdirSync(dist,{recursive:true});
const assets=['styles.css','app.js','model.mjs','learning.mjs','guided-content.mjs','guided-ui.mjs','legacy-validation.mjs','v5-model.mjs','v5-store.mjs','v5-ui.mjs','curriculum-view.mjs','unified-ui.mjs','capstone-descriptions.mjs'];
const dataFiles=['roadmap.json','curriculum-v5.json','source-v4-metadata.json','workbook-v5.json','Robotics_PhysicalAI_Portfolio_Roadmap_v5.xlsx'];
const revision=createHash('sha256').update([...assets,'data/roadmap.json','data/curriculum-v5.json','data/workbook-v5.json'].map(file=>readFileSync(join(root,file),'utf8')).join('\n')).digest('hex').slice(0,12);
for(const file of assets){let content=readFileSync(join(root,file),'utf8');if(file.endsWith('.js')||file.endsWith('.mjs'))content=content.replace(/from (['"])(\.\/[^'"]+\.mjs)\1/g,(_,quote,path)=>`from ${quote}${path}?v=${revision}${quote}`);content=content.replace(/fetch\((['"])(\.\/data\/[^'"]+\.json)\1\)/g,(_,quote,path)=>`fetch(${quote}${path}?v=${revision}${quote})`);writeFileSync(join(dist,file),content)}
const html=readFileSync(join(root,'index.html'),'utf8').replace('./styles.css',`./styles.css?v=${revision}`).replace('./app.js',`./app.js?v=${revision}`);
writeFileSync(join(dist,'index.html'),html);
// Every imported module must point to the same release, preventing stale-cache mixtures.
for(const file of assets.filter(f=>f.endsWith('.mjs')||f.endsWith('.js'))){const imports=[...readFileSync(join(dist,file),'utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g)];for(const [,path] of imports)if(!path.endsWith(`?v=${revision}`))throw new Error(`Unversioned module in ${file}: ${path}`)}
console.log(`Asset revision: ${revision}`);
mkdirSync(join(dist,'data'),{recursive:true});
for(const file of dataFiles)cpSync(join(root,'data',file),join(dist,'data',file));
for(const file of ['app.js','v5-ui.mjs'])if(!readFileSync(join(dist,file),'utf8').includes(`.json?v=${revision}`))throw new Error('Unversioned curriculum fetch: '+file);
writeFileSync(join(dist,'.nojekyll'),'');
console.log(`Built static site: ${dist}`);
