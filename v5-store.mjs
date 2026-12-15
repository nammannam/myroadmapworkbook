import {validateLegacyState} from './legacy-validation.mjs';
export {validateLegacyState} from './legacy-validation.mjs';
import {createV5State,validateState,validateCurriculum,syncLegacyWork} from './v5-model.mjs';
export const LEGACY_KEY='roadmap-studio-v4-progress';
export const POINTER_KEY='roadmap-studio-v5:active';
const PREFIX='roadmap-studio-v5:snapshot:';
const MAX_BYTES=10*1024*1024;
const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const check=(value,message)=>{if(!value)throw new Error(message)};
export function fingerprint(text){let hash=2166136261;for(let i=0;i<text.length;i++){hash^=text.charCodeAt(i);hash=Math.imul(hash,16777619)}return (hash>>>0).toString(16).padStart(8,'0')}
export function parseJSON(text){check(typeof text==='string'&&new TextEncoder().encode(text).length<=MAX_BYTES,'File quá lớn (tối đa 10 MB).');let value;try{value=JSON.parse(text)}catch{throw new Error('JSON hỏng; dữ liệu hiện tại chưa thay đổi.')}return value}
export function decodeSnapshot(raw,curriculum){const envelope=parseJSON(raw);check(envelope?.format==='RoadmapWorkbook-v5-snapshot'&&typeof envelope.payload==='string'&&envelope.checksum===fingerprint(envelope.payload),'Snapshot hỏng hoặc thiếu checksum.');const state=parseJSON(envelope.payload);validateState(curriculum,state);return state}
export function encodeSnapshot(state){const payload=JSON.stringify(state);return JSON.stringify({format:'RoadmapWorkbook-v5-snapshot',checksum:fingerprint(payload),payload})}
export function openStore(storage,curriculum,legacyModel){
 let token=storage.getItem(POINTER_KEY),current=null;
 if(token){check(token.startsWith(PREFIX),'Con trỏ dữ liệu không hợp lệ.');const raw=storage.getItem(token);check(raw,'Không tìm thấy snapshot đang dùng. Dùng khôi phục, không reset dữ liệu.');current=decodeSnapshot(raw,curriculum)}
 function commit(next){
  check(storage.getItem(POINTER_KEY)===token,'Tiến độ đã thay đổi ở tab khác. Hãy tải lại trước khi lưu để tránh ghi đè.');
  const previous=token,updated=structuredClone(next);let maxRevision=current?.revision??0;for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith(PREFIX))maxRevision=Math.max(maxRevision,Number(key.slice(PREFIX.length).split(':')[0])||0)}updated.revision=maxRevision+1;updated.updatedAt=new Date().toISOString();validateState(curriculum,updated);
  const id=PREFIX+updated.revision+':'+Date.now()+':'+Math.random().toString(36).slice(2,8);if(!current&&updated.migrations[0]&&!updated.migrations[0].firstSnapshotRef)updated.migrations[0].firstSnapshotRef=id;const encoded=encodeSnapshot(updated);
  try{storage.setItem(id,encoded);check(storage.getItem(id)===encoded,'Không đọc lại được dữ liệu vừa lưu.');decodeSnapshot(storage.getItem(id),curriculum);check(storage.getItem(POINTER_KEY)===previous,'Tab khác đã lưu trong lúc chờ.');storage.setItem(POINTER_KEY,id);check(storage.getItem(POINTER_KEY)===id,'Không chuyển được snapshot active.')}catch(error){if(storage.getItem(POINTER_KEY)===id){if(previous===null)storage.removeItem(POINTER_KEY);else storage.setItem(POINTER_KEY,previous)}throw new Error('Chưa lưu được; bản cũ vẫn được giữ. '+error.message)}
  token=id;current=updated;
  // Retain migration baseline and five most recent revisions after a successful commit.
  try{const keys=[];for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith(PREFIX))keys.push(key)}keys.sort((a,b)=>Number(b.slice(PREFIX.length).split(':')[0])-Number(a.slice(PREFIX.length).split(':')[0]));for(const key of keys.slice(5))if(key!==current.migrations[0]?.firstSnapshotRef&&key!==previous)storage.removeItem(key)}catch{}
  return structuredClone(updated);
 }
 return {get state(){return current?structuredClone(current):null},get token(){return token},commit,
  previewMigration(){const raw=storage.getItem(LEGACY_KEY);const saved=raw===null?null:validateLegacyState(parseJSON(raw));const staged=createV5State(curriculum,legacyModel,saved,raw);validateState(curriculum,staged);return {staged,legacyRaw:raw,counts:staged.migrations[0].counts,sourceHash:curriculum.sourceHash,unmapped:Object.keys(staged.legacyUnmapped)}},
  migrate(preview,{backupExported=false,sourceAcknowledged=false}={}){
   if(current)return structuredClone(current);
   check(sourceAcknowledged,'Cần xác nhận giữ nguồn workbook hiện tại trước khi áp dụng.');check(preview?.legacyRaw===storage.getItem(LEGACY_KEY),'Tiến độ v4 đã thay đổi từ lúc xem trước; hãy tạo preview mới.');check(preview.legacyRaw===null||backupExported,'Hãy xuất và giữ JSON tiến độ v4 trước khi áp dụng.');
   const backupId='roadmap-studio-v5:backup:v4:'+Date.now();const backup=JSON.stringify({app:'Roadmap Studio',sourceSha256:curriculum.sourceHash,exportedAt:new Date().toISOString(),legacyRaw:preview.legacyRaw,state:preview.legacyRaw===null?null:parseJSON(preview.legacyRaw)});
   storage.setItem(backupId,backup);check(storage.getItem(backupId)===backup,'Không lưu được bản sao v4.');
   const staged=structuredClone(preview.staged);staged.migrations[0]={...staged.migrations[0],backupRef:backupId,outcome:'committed'};return commit(staged);
  },
  snapshots(){const list=[];for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith(PREFIX))try{const s=decodeSnapshot(storage.getItem(key),curriculum);list.push({key,revision:s.revision,at:s.updatedAt,current:key===token})}catch{list.push({key,invalid:true})}}return list.sort((a,b)=>(b.revision??-1)-(a.revision??-1))},
  rollback(key){check(key.startsWith(PREFIX),'Snapshot không hợp lệ');const raw=storage.getItem(key);check(raw,'Không có snapshot để khôi phục.');return commit(decodeSnapshot(raw,curriculum))},
  rollbackToV4(){check(current,'Chưa bật v5');check(storage.getItem(POINTER_KEY)===token,'Tab khác vừa thay đổi dữ liệu.');if(storage.getItem(LEGACY_KEY)===null&&current.legacyRaw){validateLegacyState(parseJSON(current.legacyRaw));storage.setItem(LEGACY_KEY,current.legacyRaw);check(storage.getItem(LEGACY_KEY)===current.legacyRaw,'Không khôi phục được raw v4.')}storage.removeItem(POINTER_KEY);token=null;current=null;return true}
 };
}
export function exportBundle(curriculum,state){validateState(curriculum,state);return {app:'RoadmapWorkbook',format:'v5-backup',schemaVersion:5,exportedAt:new Date().toISOString(),sourceHash:curriculum.sourceHash,curriculumVersion:curriculum.curriculumVersion,curriculum,state:structuredClone(state)}}
export function previewImport(text,curriculum,legacyModel,current){
 const input=parseJSON(text);let staged,kind;
 if(input?.app==='Roadmap Studio'){check(input.sourceSha256===curriculum.sourceHash,'Workbook hash của backup v4 không khớp; cần so nguồn trước khi nhập.');validateLegacyState(input.state);staged=createV5State(curriculum,legacyModel,input.state,JSON.stringify(input.state));kind='v4';}
 else{check(input?.app==='RoadmapWorkbook'&&input.format==='v5-backup'&&input.schemaVersion===5,'Không nhận diện được bản sao lưu.');check(input.sourceHash===curriculum.sourceHash&&input.curriculumVersion===curriculum.curriculumVersion,'Nguồn/phiên bản backup không khớp.');validateCurriculum(input.curriculum);for(const key of ['capstones','workItems','resources','skills','tracks','stages','researchAssignments','benchmarkProtocols','releaseGates','jobs'])check(JSON.stringify(input.curriculum[key])===JSON.stringify(curriculum[key]),'Nội dung curriculum '+key+' khác phiên bản đang chạy; cần migration catalog riêng.');staged=structuredClone(input.state);validateState(curriculum,staged);kind='v5'}
 const conflicts=[];if(current){for(const [id,p] of Object.entries(staged.workProgress)){const old=current.workProgress[id];if(old&&JSON.stringify(old)!==JSON.stringify(p))conflicts.push({entity:'work',id,current:old,incoming:p})}for(const key of ['plan','gateReviews','assignments','skillAssessments','equivalences','experiments','evidence','legacy','resourceNotes','milestones','shortlist'])if(JSON.stringify(current[key])!==JSON.stringify(staged[key]))conflicts.push({entity:key,id:key,current:current[key],incoming:staged[key]})}
 return {kind,staged,conflicts,counts:{workRecords:Object.keys(staged.workProgress).length,evidence:Object.keys(staged.evidence).length,experiments:staged.experiments.length},fingerprint:fingerprint(JSON.stringify(staged))};
}
export function mergeImport(current,preview,preferIncoming=false){
 if(!current)return structuredClone(preview.staged);const incoming=preview.staged;const merged=structuredClone(preferIncoming?incoming:current);const other=preferIncoming?current:incoming;
 for(const key of ['workProgress','evidence','gateReviews','assignments','skillAssessments','equivalences','resourceNotes','milestones','legacyUnmapped'])merged[key]={...other[key],...merged[key]};
 const runs=new Map(other.experiments.map(e=>[e.id,e]));merged.experiments.forEach(e=>runs.set(e.id,e));merged.experiments=[...runs.values()];
 // Preserve all v4 untouched fields; no duplicate actual time or automatic completion merge.
 merged.legacy={...other.legacy,...merged.legacy,taskProgress:{...other.legacy.taskProgress,...merged.legacy.taskProgress}};
 return merged;
}

// Resolve displayed decisions first; canonical work records also drive the legacy task screens.
export function resolveImport(c,current,preview,choices={}){
 const next=mergeImport(current,preview);
 if(!current){validateState(c,next);return next}
 for(const [i,choice] of Object.entries(choices)){
  if(choice!=='incoming')continue;const conflict=preview.conflicts[Number(i)];check(conflict,'Conflict không tồn tại');
  if(conflict.entity==='work')next.workProgress[conflict.id]=structuredClone(conflict.incoming);
  else next[conflict.entity]=structuredClone(conflict.incoming);
 }
 for(const [id,progress] of Object.entries(next.workProgress)){const alias=c.workById.get(id)?.legacyAliases[0],old=alias&&next.legacy.taskProgress[alias],evidence=progress.evidenceIds.map(id=>next.evidence[id]?.url||next.evidence[id]?.localRef).filter(Boolean).join('\n');if(alias&&(!old||old.status!==(progress.status==='unknown'?'todo':progress.status)||String(old.actualHours??'')!==String(progress.actualMinutes===null?'':progress.actualMinutes/60)||(old.note||'')!==progress.notes||(old.evidence||'')!==evidence||(old.blockedReason||'')!==(progress.blockedReason||'')||(old.skippedReason||'')!==(progress.skippedReason||'')))syncLegacyWork(c,next,id,progress);}
 validateState(c,next);return next;
}
