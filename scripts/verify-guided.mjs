import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createModel,allTasks,totals} from '../model.mjs';
import {hydrateState,presetSelection,careerPresets,recommendations,validateBackup,STORAGE_KEY} from '../learning.mjs';
import {sheetGuide,p0Lessons} from '../guided-content.mjs';
import {startPage,dashboard,syllabus,taskGuidance,careerPreview} from '../guided-ui.mjs';
const book=JSON.parse(readFileSync(new URL('../data/roadmap.json',import.meta.url)));const model=createModel(book);
const old={schemaVersion:1,selected:{...model.defaultSelected,P4:false},taskProgress:{'0.1':{status:'done',actualHours:12,evidence:'https://example.org/commit/abc',note:'giữ ghi chú'},'0.2':{status:'doing',actualHours:2.5,evidence:'',note:'test quaternion'}},gateProgress:{'P0 v0.1':{status:'doing',result:'chưa đủ',evidence:''}},paperProgress:{P01:{steps:['R1'],note:'note'}},skillLevels:{'skill-0':'2'},experiments:[{id:'EXP-old',hypothesis:'old'}],settings:{weeklyHours:6,buffer:0.3}};
const original=structuredClone(old);const upgraded=hydrateState(model,old);
assert.equal(STORAGE_KEY,'roadmap-studio-v4-progress');
for(const key of Object.keys(old))assert.deepEqual(upgraded[key],old[key],`Preserve v1 ${key}`);
assert.deepEqual(old,original,'Hydration must not mutate prior data');
assert.equal(upgraded.learner.focus,'P0');assert.equal(totals(model,upgraded).done,1);
assert.equal(recommendations(model,upgraded)[0].task.id,'0.2');
const fresh=hydrateState(model,null);assert.equal(totals(model,fresh).done,0);assert.equal(totals(model,fresh).plannedHours,644);assert.equal(recommendations(model,fresh)[0].task.id,'0.1');
for(let i=0;i<careerPresets.length;i++){
 const before=JSON.stringify(upgraded);const selection=presetSelection(model,i,upgraded.selected);
 assert.equal(JSON.stringify(upgraded),before,'Preview must be read-only');
 for(const [id,on] of Object.entries(selection))assert.ok(!on||model.path.some(p=>p.id===id)||allTasks(model).some(t=>t.id===id),`Valid preset ID ${id}`);
 const applied={...upgraded,selected:selection};assert.deepEqual(applied.taskProgress,old.taskProgress);assert.deepEqual(applied.experiments,old.experiments);
 const added=presetSelection(model,i,upgraded.selected,'add');for(const [id,on] of Object.entries(upgraded.selected))if(on)assert.equal(added[id],true,'Add mode preserves scope');
}
const hidden={...upgraded,selected:{...upgraded.selected,P0:false}};assert.equal(totals(model,hidden).done,0);hidden.selected.P0=true;assert.equal(totals(model,hidden).done,1);
assert.deepEqual(validateBackup({app:'Roadmap Studio',sourceSha256:book.sha256,state:old},book.sha256),old);
assert.deepEqual(hydrateState(model,JSON.parse(JSON.stringify(upgraded))),upgraded,'Upgraded backup round-trip');
assert.throws(()=>validateBackup({app:'Roadmap Studio',sourceSha256:'wrong',state:old},book.sha256));
assert.throws(()=>validateBackup({app:'Roadmap Studio',sourceSha256:book.sha256,state:{...old,taskProgress:{x:{status:'done',actualHours:-1}}}},book.sha256));
assert.deepEqual(Object.keys(sheetGuide).sort(),book.sheets.map(s=>s.name).sort(),'Guide covers every real sheet');
for(const id of ['0.1','0.2','0.3','0.4','V4-L01'])assert.ok(p0Lessons[id]?.checks.length>=2);
// Render all new views with real data and existing progress; detect missing references/runtime errors.
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ctx={model,book,state:upgraded,esc,fmt:x=>String(x),head:(a,b,c)=>`<h1>${b}</h1><p>${c}</p>`,panel:(t,b)=>`<section><h2>${t}</h2>${b}</section>`,link:(v,id,label)=>`<a href="#${v}${id?'?id='+encodeURIComponent(id):''}">${label}</a>`};
for(const id of ['welcome','profile','map','terms','faq'])assert.ok(startPage(ctx,id).includes('<h1>'));
assert.ok(startPage(ctx,'map').includes('v2 Flagship Architecture'));
assert.ok(dashboard(ctx).includes('test quaternion'));
assert.ok(syllabus(ctx).includes('P0 v0.1'));
for(const t of allTasks(model).filter(t=>p0Lessons[t.id]))assert.ok(taskGuidance(ctx,t).includes('data-lesson-check'));
for(let i=0;i<6;i++)for(const mode of ['add','replace'])assert.ok(careerPreview(ctx,i,mode).includes('Áp dụng phạm vi đã xem'));
console.log('PASS: v1 progress preserved, backup validation/round-trip, 6 read-only preset previews, scope restore, recommendations, 28-sheet guide and P0 views.');
