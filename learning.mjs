import {validateLegacyState} from './legacy-validation.mjs';
import {allTasks,isSelected,taskState,initialState,totals} from './model.mjs';
export const STORAGE_KEY='roadmap-studio-v4-progress';
export const requirements={P0:[],P1:['P0'],P2:['P1'],P3:['P1','P2'],P4:['P0','P2','P3'],P5:['P1'],U0:[],V0:['P4'],U1:['U0','P2']};
export const careerPresets=[
 {projects:['P0','P1','P3','P5'],labs:['V4-L01','V4-L02','V4-L03','V4-L04'],extras:[],note:'P2 được thêm theo tiên quyết P3 trong workbook. NAV-RL là lựa chọn chuyên sâu.'},
 {projects:['P0','P2','P3','P5'],labs:['V4-L01','V4-L05','V4-L06','V4-L07'],extras:[],note:'P1 được thêm theo tiên quyết P2/P3 trong workbook. Có thể chọn thêm DOC, EDGE hoặc LLM sau baseline.'},
 {projects:['P0','P2','P4','P5'],labs:['V4-L01','V4-L08','V4-L09','V4-L10'],extras:[],note:'P1/P3 được thêm theo tiên quyết của workbook. VLA/V0 là bước chuyên sâu có kiểm tra compute riêng.'},
 {projects:['P0','P1','P2','U0','U1','P5'],labs:['V4-L01','V4-U01','V4-U02'],extras:[],note:'U0 có gợi ý lịch sau P3/P5 trong workbook; đây là hướng UAV tập trung. Kiểm tra frame/failsafe trong SITL trước U1.'},
 {projects:['P0','P1','P5'],labs:['V4-L01','V4-R01'],extras:[],note:'Dùng navigation làm project mẫu có baseline. Bạn có thể thay bằng project khác rồi thực hiện R1–R6 trên 1–2 paper.'},
 {projects:['P0','P2','P5'],labs:['V4-L01','V4-L05','V4-E01'],extras:['EDGE1','EDGE2','EDGE3','EDGE4'],note:'P1 được thêm theo tiên quyết P2 trong workbook. Ghi rõ target PC/cloud nếu chưa có thiết bị edge; IOT/LLM là nhánh chọn thêm.'}
];
export function hydrateState(model,saved){
 if(saved&&saved.schemaVersion!==1)throw new Error('Phiên bản tiến độ chưa được hỗ trợ. Dữ liệu gốc vẫn được giữ; hãy dùng khôi phục.');
 const base=initialState(model);const old=saved?.schemaVersion===1?saved:{};
 const doing=allTasks(model).find(t=>old.taskProgress?.[t.id]?.status==='doing');
 return {...base,...old,selected:{...base.selected,...old.selected},settings:{...base.settings,...old.settings},learner:{onboarded:false,focus:doing&&model.path.some(p=>p.id===doing.project)?doing.project:'P0',goal:'',background:'',machine:'',budget:'',checklist:{},...old.learner}};
}
export function validateBackup(payload,checksum){
 if(payload?.app!=='Roadmap Studio'||payload.sourceSha256!==checksum||payload.state?.schemaVersion!==1)throw new Error('File không khớp workbook v4 hoặc sai định dạng.');
 const s=payload.state;const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(!object(s.selected)||!object(s.taskProgress)||Object.values(s.selected).some(x=>typeof x!=='boolean'))throw new Error('Phạm vi hoặc tiến độ trong bản sao lưu không hợp lệ.');
 for(const v of Object.values(s.taskProgress))if(!object(v)||!['todo','doing','done'].includes(v.status)||Number(v.actualHours||0)<0||!Number.isFinite(Number(v.actualHours||0)))throw new Error('Trạng thái hoặc giờ thực tế trong bản sao lưu không hợp lệ.');
 for(const key of ['gateProgress','paperProgress','skillLevels','settings','learner'])if(s[key]!==undefined&&!object(s[key]))throw new Error('Cấu trúc bản sao lưu không hợp lệ.');
 if(s.experiments!==undefined&&!Array.isArray(s.experiments))throw new Error('Nhật ký thí nghiệm không hợp lệ.');
 validateLegacyState(s);return s;
}
export function presetSelection(model,index,selection,mode='replace'){
 const p=careerPresets[index];if(!p)throw new Error('Hướng nghề không hợp lệ');
 const next=mode==='add'?{...selection}:Object.fromEntries(Object.keys(model.defaultSelected).map(k=>[k,false]));
 const include=id=>{if(next[id]===true&&mode==='replace')return;next[id]=true;for(const req of requirements[id]||[])include(req)};
 p.projects.forEach(include);[...p.labs,...p.extras].forEach(id=>next[id]=true);return next;
}
export function projectDone(model,state,id){const tasks=model.tasks.filter(t=>t.project===id);return tasks.length>0&&tasks.every(t=>taskState(t,state).status==='done')}
export function blockers(model,state,project){return (requirements[project]||[]).filter(id=>!projectDone(model,state,id))}
export function recommendations(model,state){
 const selected=allTasks(model).filter(t=>isSelected(t,state)&&taskState(t,state).status!=='done');
 const focus=state.learner?.focus||'P0';
 const order={'0.1':0,'0.2':1,'V4-L01':2,'0.3':3,'0.4':4};
 const rank=t=>taskState(t,state).status==='doing'?-100:(order[t.id]??10);
 const focused=selected.filter(t=>t.project===focus).sort((a,b)=>rank(a)-rank(b));
 const missing=blockers(model,state,focus);
 const next=focused[0];
 if(next&&taskState(next,state).status==='doing')return [{task:next,reason:'Bạn đã ghi nhận đang làm. Tiếp tục next action và lưu evidence của buổi học.',blocked:missing}];
 if(missing.length){const prep=selected.filter(t=>missing.includes(t.project)&&!blockers(model,state,t.project).length).sort((a,b)=>rank(a)-rank(b));if(prep.length)return [{task:prep[0],reason:`Bổ sung tiên quyết ${prep[0].project} cho project đang tập trung ${focus}.`,blocked:[]}];}
 if(next){return [{task:next,reason:missing.length?`Project ${focus} còn tiên quyết ${missing.join(', ')}. Bạn có thể mở task để xem trước hoặc quay lại nền tảng.`:`Đầu việc tiếp theo trong ${focus} theo thứ tự học đề xuất. Kiểm tra đầu vào của task trước khi làm.`,blocked:missing}];}
 const other=selected.find(t=>!blockers(model,state,t.project).length);
 return other?[{task:other,reason:`${focus} không còn task đã chọn đang mở. Đây là việc trong phạm vi có tiên quyết project đã được ghi nhận hoàn thành hoặc không yêu cầu.`,blocked:[]}]:[];
}
export function previewTotals(model,state,index,mode){return totals(model,{...state,selected:presetSelection(model,index,state.selected,mode)})}
