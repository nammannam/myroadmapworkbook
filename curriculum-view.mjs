// Presentation IDs are stable labels. Stored canonical IDs are never renamed.
export function workLabel(id){return String(id).replace(/^legacy:work:/,'').replace(/^V5-/,'').replace(/^V4-([LURE])(\d+)$/,'LAB-$1$2')}
export function skillLabel(id){return String(id).replace(/^v4:skill:(\d+)$/,(_,n)=>'KN-'+String(Number(n)-5).padStart(2,'0'))}
export function cleanText(value){return String(value??'').replace(/legacy:work:/g,'').replace(/V5-(CP\d+-[LBE]\d+)/g,'$1').replace(/V4-([LURE])(\d+)/g,'LAB-$1$2').replace(/Xem 03 cho bài paper-to-code cụ thể\./g,'Mở Research để xem assignment paper-to-code.').replace(/\btask v4\b/gi,'work nền tảng').replace(/\bv[234]\b/gi,'nguồn đã hợp nhất')}
const groups=[['v3:course:K1','v4:course:K1'],['v3:course:K2','v4:course:K2'],['v3:course:K5','v4:course:K6'],['v3:course:K7','v4:course:K8'],['v3:course:K8','v4:course:K9'],['v3:course:K9','v4:course:K4']];
export function groupResources(c){const result=[],seen=new Set();let course=0;for(const r of c.resources){if(seen.has(r.id))continue;const ids=groups.find(ids=>ids.includes(r.id))||[r.id],members=ids.map(id=>c.resources.find(x=>x.id===id)).filter(Boolean);members.forEach(x=>seen.add(x.id));result.push({id:r.type==='paper'?r.alias:'C'+String(++course).padStart(2,'0'),title:members.at(-1).title,type:r.type,members,memberIds:members.map(x=>x.id),sections:[...new Set(members.map(x=>x.sections).filter(Boolean))],urls:[...new Set(members.flatMap(x=>[x.url,x.codeUrl]).filter(Boolean))],status:members.every(x=>x.verificationStatus==='candidate')?'candidate':'source-unverified'})}return result}
export function resourceLabel(c,id){return groupResources(c).find(r=>r.memberIds.includes(id))?.id||id}
export const projectCP={P0:'CP01',P1:'CP02',P2:'CP05',P3:'CP08',P4:'CP10',U0:'CP15',V0:'CP12',U1:'CP17'};
export function resolveRoute(view,id='',extra={}){
 if(view==='syllabus')return {view:'foundation',id:'',extra};
 if(view==='tasks')return {view:'learn',id:id?'legacy:work:'+id:'',extra};
 if(view==='paths')return {view:id&&projectCP[id]?'capstones':id==='P5'?'careers':'roadmap',id:projectCP[id]||'',extra};
 if(view==='knowledge'||view==='competency')return {view:'skills',id:'',extra};
 if(view==='resources'){const [origin,alias]=id.split(':');return {view:'library',id:alias?origin+':course:'+alias:'',extra}}
 if(view==='papers')return {view:'library',id:id?'v4:paper:'+id:'',extra:{...extra,type:'paper'}};
 if(view==='experiments')return {view:'runs',id:'',extra};
 if(view==='gates')return {view:'assessment',id:'',extra};
 if(view==='timeline')return {view:'planner',id:'',extra};
 if(view==='archive')return {view:'workbook',id:'',extra};
 return {view,id,extra};
}

export function workText(c,w,value){return cleanText(value).replace(/\bK\d+\b/g,alias=>{const id=w.resourceIds.find(id=>id.endsWith(':'+alias));return id?resourceLabel(c,id):alias})}
