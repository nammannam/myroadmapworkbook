import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createModel} from '../model.mjs';
import {indexCurriculum,createV5State,workProgress} from '../v5-model.mjs';
import {groupResources,resolveRoute,workLabel,skillLabel} from '../curriculum-view.mjs';
import {createUnifiedViews} from '../unified-ui.mjs';
import {capstoneDescriptions} from '../capstone-descriptions.mjs';
import {exportBundle,previewImport,resolveImport} from '../v5-store.mjs';
const c=indexCurriculum(JSON.parse(fs.readFileSync(new URL('../data/curriculum-v5.json',import.meta.url)))),u=JSON.parse(fs.readFileSync(new URL('../data/workbook-v5.json',import.meta.url))),m=createModel(JSON.parse(fs.readFileSync(new URL('../data/roadmap.json',import.meta.url))));
assert.deepEqual(Object.keys(capstoneDescriptions).sort(),c.capstones.map(cp=>cp.id).sort());
for(const description of Object.values(capstoneDescriptions)){
 assert.ok([description.summary,description.purpose,description.deliverable,description.evaluation].every(value=>typeof value==='string'&&value.trim()));
 assert.ok(description.goals.length>=2&&description.goals.every(goal=>goal.trim()));
}
const groups=groupResources(c);assert.equal(groups.length,47);assert.deepEqual(groups.flatMap(x=>x.memberIds).sort(),c.resources.map(x=>x.id).sort());assert.equal(new Set(groups.map(x=>x.id)).size,47);assert.equal(u.sheets.length,16);assert.equal(u.counts.work,148);assert.equal(workLabel('legacy:work:V4-L01'),'LAB-L01');assert.equal(skillLabel('v4:skill:6'),'KN-01');
for(const [view,id,expected,target] of [['tasks','0.1','learn','legacy:work:0.1'],['paths','P4','capstones','CP10'],['knowledge','','skills',''],['timeline','','planner',''],['archive','','workbook',''],['papers','P04','library','v4:paper:P04'],['syllabus','','foundation','']]){const r=resolveRoute(view,id);assert.equal(r.view,expected);assert.equal(r.id,target);}
const old={schemaVersion:1,selected:{P0:true},settings:{weeklyHours:8,buffer:.2},taskProgress:{'0.1':{status:'doing',actualHours:1.5,note:'Giữ v4 trong note người dùng, không sửa nội dung',evidence:''}},paperProgress:{P04:{steps:['R1'],note:'Shared note'}},experiments:[{id:'saved-run',hypothesis:'Negative result',metric:'unknown',conclusion:'Không đo'}],gateProgress:{'P0 v0.1':{status:'doing',result:'Saved result',evidence:''}},skillLevels:{'skill-0':'3'},learner:{checklist:{'0.1':[0]},goal:'Robot'}};
const s=createV5State(c,m,old,JSON.stringify(old)),before=JSON.stringify(s);s.resourceNotes['v4:paper:P04']='Assignment shared';const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ctx={model:m,esc};const views=createUnifiedViews({ctx,c,u,state:()=>s,active:()=>true,q:esc,head:(a,b,d,actions='')=>`<h1>${b}</h1><p>${d}</p>${actions}`,panel:(t,b)=>`<section><h2>${t}</h2>${b}</section>`,button:()=>'<button>Action</button>',ref:(v,id,t)=>`<a href="#${v}?id=${encodeURIComponent(id)}">${t}</a>`});
globalThis.location={hash:'#library'};
assert.ok(views.search('ket loi di').includes('#capstones?id=CP25'));
for(const id of ['welcome','profile','map','terms','faq']){const html=views.start(id),text=html.replace(/<[^>]+>/g,'');assert.ok(html.includes('<h1>'));assert.doesNotMatch(text,/Workbook v4|Lõi v3|Paper library v4|Học tập v5/);}
assert.ok(views.foundation().includes('data-lesson-check="0.1"'));assert.ok(views.foundation().includes('checked'));assert.ok(views.knowledge().includes('Ma trận')||views.knowledge().includes('mức liên quan'));assert.ok(views.workbook().includes(u.fileName));assert.ok(views.assessment().includes('Saved result'));assert.ok(views.retainedRuns().includes('Negative result'));
location.hash='#library?id=P04';const paper=views.library();assert.ok(paper.includes('Shared note'));assert.ok(paper.includes('Assignment shared'));assert.ok(paper.includes('CP06'));assert.ok(paper.includes('data-v5-form="paper-resource"'));
const payload=exportBundle(c,s),roundTrip=resolveImport(c,null,previewImport(JSON.stringify(payload),c,m,null));assert.deepEqual(roundTrip,s);assert.equal(workProgress(roundTrip,'legacy:work:0.1').actualMinutes,90);assert.deepEqual(roundTrip.legacy.learner.checklist['0.1'],[0]);assert.equal(roundTrip.legacy.paperProgress.P04.note,'Shared note');assert.equal(roundTrip.legacy.taskProgress['0.1'].note,old.taskProgress['0.1'].note);
console.log('PASS unified: 47 lossless resource groups, 16 workbook sheets, canonical deep links, single navigation content, retained notes/paper/run/gate/checklists, current v5 backup unchanged.');
