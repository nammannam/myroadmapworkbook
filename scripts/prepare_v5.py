#!/usr/bin/env python3
"""Prepare additive v5 curriculum from authored specs and the unchanged v4 source.
Run intentionally when curriculum changes; production builds consume committed JSON.
"""
import json,re,hashlib,zipfile,posixpath
from pathlib import Path
from xml.etree import ElementTree as E
ROOT=Path(__file__).resolve().parents[1]
SPEC=ROOT/'docs/roadmap_v5'
book=json.loads((ROOT/'data/roadmap.json').read_text())
def rows(name):return [r for r in next(s for s in book['sheets'] if s['name']==name)['rows'] if r['number']>=6]
def val(r,col):return r.get('cells',{}).get(col,{}).get('value')
def text(r,col):return str(val(r,col) or '').strip()
def url(r,col):return r.get('cells',{}).get(col,{}).get('hyperlink') or (text(r,col) if re.match(r'^https?://',text(r,col)) else None)
def src(name,row):return {'sourceVersion':'v4','sheet':name,'rowNumber':row,'stableKey':f'v4:{name}:{row}'}
def workid(alias):return 'legacy:work:'+alias
works=[]
for sheet,kind,idcol,projcol,hcol,titlecol,outcol,stcol,actcol,evcol in [('Cong viec','build','B','C','D','F','J','G','H','I'),('Mo rong','build','B','C','F','G','H','K','L','M'),('V4 Mini labs','lab','B','S','K','F','G','N','O','P')]:
 for r in rows(sheet):
  alias=text(r,idcol)
  if not re.match(r'^(\d+\.\d+|U[01]\.\d+|V0\.\d+|DOC\d+|LLM\d+|EDGE\d+|IOT\d+|NAV-RL$|UAV-RL$|W2\.\d+|V4-[LURE]\d+)$',alias):continue
  guide=next((g for g in rows('Huong dan') if text(g,'B')==alias),{})
  low=val(r,hcol);low=low if isinstance(low,(int,float)) else None
  refs=re.findall(r'\bK\d+\b',text(r,'E')) if sheet=='Cong viec' else []
  works.append({'id':workid(alias),'legacyAliases':[alias],'type':kind,'title':text(r,titlecol),'project':text(r,projcol),'instructions':text(guide,'D') if guide else text(r,titlecol),'estimateLow':low,'estimateHigh':low,'computeTier':'T0' if sheet!='V4 Mini labs' or not val(r,'Q') else 'T1','gpuHoursRange':[val(r,'Q'),val(r,'Q')] if sheet=='V4 Mini labs' and isinstance(val(r,'Q'),(int,float)) else None,'dependencyIds':[],'resourceIds':['v3:course:'+x for x in refs],'deliverables':[text(r,outcol),text(guide,'E')] if guide else [text(r,outcol)],'acceptanceChecks':[text(guide,'F') or (text(r,'I') if sheet=='Mo rong' else text(r,outcol))],'sourceRefs':[src(sheet,r['number'])],'sourceStatus':val(r,stcol),'sourceActual':val(r,actcol),'sourceEvidence':val(r,evcol)})
resources=[]
for sheet,origin,titlecol,sectioncol,ucol in [('Khoa hoc','v3','C','H','J'),('V4 Hoc lieu','v4','C','E','I'),('V4 Paper','v4','C','F','H')]:
 for r in rows(sheet):
  alias=text(r,'B')
  if not re.match(r'^[KP]\d+$',alias):continue
  typ='paper' if sheet=='V4 Paper' else 'course'
  resources.append({'id':f'{origin}:{typ}:{alias}','alias':alias,'type':typ,'title':text(r,titlecol),'sections':text(r,sectioncol),'url':url(r,ucol),'codeUrl':url(r,'I') if typ=='paper' else None,'codeStatus':text(r,'G') if typ=='paper' else None,'year':val(r,'D') if typ=='paper' else None,'verificationStatus':'source-unverified','verifiedAt':None,'author':None,'license':None,'sourceRefs':[src(sheet,r['number'])]})
# Candidate additions stay explicitly unverified.
learning=(SPEC/'03_LEARNING_RESEARCH.md').read_text()
for line in learning.splitlines():
 cells=[x.strip() for x in line.split('|')[1:-1]]
 if not cells or not re.match(r'^(K1[3-8]|P(1[4-9]|2[0-6]))$',cells[0]):continue
 alias=cells[0];typ='paper' if alias.startswith('P') else 'docs';links=re.findall(r'\[([^\]]+)\]\((https?://[^)]+)\)',cells[1]);title=links[0][0] if links else cells[1];href=links[0][1] if links else None
 code=re.findall(r'\[[^\]]+\]\((https?://[^)]+)\)',cells[2]) if typ=='paper' else []
 resources.append({'id':f'v5:{"paper" if typ=="paper" else "course"}:{alias}','alias':alias,'type':typ,'title':re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',cells[1]),'url':href,'codeUrl':code[0] if code else None,'sections':cells[-1],'verificationStatus':'candidate','verifiedAt':None,'author':None,'license':None,'sourceRefs':[{'sourceVersion':'v5','document':'03_LEARNING_RESEARCH.md','alias':alias}]})
resource_map={r['alias']:r['id'] for r in resources if r['id'].startswith(('v4:','v5:'))}
tracks_data=[('robotics','Robotics Software',['CP01','CP02','CP08'],['CP03','CP04','CP23','CP25'],['J1','J2','J4','J9']),('autonomy','SLAM / Autonomy',['CP02','CP03','CP04'],['CP22','CP23'],['J1','J9','J11']),('ai-ml','AI / ML',['CP05','CP07','CP19'],['CP18','CP20','CP21','CP24'],['J3','J5','J10']),('cv-vlm','CV / VLM',['CP05','CP06','CP07'],['CP18','CP20'],['J3','J10','J11']),('manipulation','Manipulation',['CP09','CP10','CP14'],['CP26'],['J1','J2','J6']),('physical-ai','Physical AI / VLA',['CP09','CP10','CP12'],['CP11','CP13','CP14','CP24'],['J2','J3','J10']),('uav','UAV / GNC',['CP03','CP15','CP16','CP17'],['CP23','CP27'],['J7','J11']),('edge','Edge / Embedded',['CP05','CP18','CP21'],['CP19','CP26'],['J6']),('research','Research',['CP10','CP11','CP12'],['CP13','CP22','CP27'],['J8','J10']),('data-systems','Data / ML Systems',['CP07','CP19','CP24'],['CP18','CP20','CP23'],['J5','J10'])]
tracks=[{'id':id,'name':name,'description':'Tổ hợp evidence đề xuất; bạn tự chọn phạm vi và độ sâu.','recommendedCapstoneIds':core,'optionalIds':extra,'roleIds':jobs} for id,name,core,extra,jobs in tracks_data]
stages=[{'id':id,'label':label,'orderDisplay':i,'capstoneIds':ids} for i,(id,label,ids) in enumerate([('S0','Nền tảng chung',['CP01']),('S1','Autonomy',['CP02','CP03','CP04']),('S2','AI Perception',['CP05','CP06','CP07']),('S3','Tích hợp hệ thống',['CP08']),('S4','Manipulation',['CP09','CP10','CP11']),('S5','Physical AI nâng cao',['CP12','CP13','CP14']),('SU','UAV',['CP15','CP16','CP17','CP27']),('SE','ML Systems / Edge',['CP18','CP19','CP20','CP21']),('SX','Engineering / Research',['CP22','CP23','CP24','CP25','CP26'])])]
conditional={'V4-L11','V4-L12','V4-U02','V4-E01'}
caps=[];assignments=[]
catalog=(SPEC/'02_CAPSTONE_CATALOG.md').read_text()
for match in re.finditer(r'^## (CP\d{2}) — (.+)\n([\s\S]*?)(?=^## |\Z)',catalog,re.M):
 id,title,body=match.groups()
 def field(key):return re.search(r'^- '+re.escape(key)+r': (.+)$',body,re.M).group(1)
 old=re.search(r'Existing work: `([^`]+)`',body).group(1).split(',');old=[x for x in old if x!='—'];lo,hi=map(int,re.search(r'`, (\d+)-(\d+)h incremental',body).groups());scope=field('Objective & scope');bench=field('Benchmark/gate');deliverables=field('Deliverables');learn=field('Learn & lab');rids=list(dict.fromkeys(resource_map[x] for x in re.findall(r'\b[KP]\d+\b',learn) if x in resource_map));prereqs=field('Prerequisite').split('.')[0].split(',');level=re.search(r'\*\*(C\d)\*\*',body).group(1);compute='T2' if 'Compute: T2' in body else 'T1' if 'Compute: T1' in body else 'T0'
 leaves=[]
 for suffix,typ,ratio,goal in [('L01','study',.2,'Lập scope, chọn baseline và protocol; học đúng phần cần dùng'),('B01','build',.5,'Triển khai phần bổ sung, test interface và lỗi'),('E01','eval',.3,'Chạy evaluation, phân tích failure và đóng gói release')]:
  wid=f'V5-{id}-{suffix}';leaves.append(wid);works.append({'id':wid,'legacyAliases':[],'type':typ,'title':f'{id} · {goal}','instructions':scope if typ=='build' else learn if typ=='study' else bench,'estimateLow':round(lo*ratio,2),'estimateHigh':round(hi*ratio,2),'computeTier':compute,'gpuHoursRange':None,'dependencyIds':[] if typ=='study' else [f'V5-{id}-L01'] if typ=='build' else [f'V5-{id}-B01'],'resourceIds':rids,'deliverables':[deliverables] if typ=='eval' else [goal],'acceptanceChecks':[bench] if typ=='eval' else [goal+'; lưu evidence tái lập.'],'sourceRefs':[{'sourceVersion':'v5','document':'02_CAPSTONE_CATALOG.md','capstoneId':id}],'estimateBasis':'proposed-delta-20/50/30'})
 required=[workid(x) for x in old if x not in conditional]+leaves;optional=[workid(x) for x in old if x in conditional]
 equivalents=[{'ref':'CP03','reasonRequired':True,'evidenceRequired':True}] if id=='CP16' else [{'ref':'CP16','reasonRequired':True,'evidenceRequired':True}] if id=='CP17' else []
 caps.append({'id':id,'title':title,'level':level,'objective':scope,'scope':scope,'simulationMode':'simulation-or-dataset-replay','hardwareRequired':False,'computeTier':compute,'trackIds':[t['id'] for t in tracks if id in t['recommendedCapstoneIds']+t['optionalIds']],'stageId':next(s['id'] for s in stages if id in s['capstoneIds']),'requiredWorkIds':required,'optionalWorkIds':optional,'prerequisiteRefs':[{'id':x,'type':'capstone' if x.startswith('CP') else 'skill','edge':'hard'} for x in prereqs],'equivalentOptions':equivalents,'releaseIds':[id+'-r'+str(i) for i in range(4)],'resourceIds':rids,'metricProtocolIds':list(dict.fromkeys(['E0','E10','E11']+re.findall(r'\bE\d+\b',bench))), 'baseline':bench.split(';')[0],'benchmark':bench,'artifacts':deliverables,'cvTemplate':re.search(r'`([^`]+)`',field('CV evidence (template, chưa thực hiện)')).group(1),'epicEstimateRange':[lo,hi],'sourceRefs':[{'sourceVersion':'v5','document':'02_CAPSTONE_CATALOG.md','capstoneId':id}]})
 for rid in rids:
  if ':paper:' in rid:assignments.append({'id':f'{id}:{rid}','paperId':rid,'capstoneIds':[id],'targetRLevel':'R5','protocol':'R1 câu hỏi; R2 toán/hệ thống; R3 code và test; R4 baseline cùng protocol; R5 ablation; R6 tích hợp tùy scope.','expectedArtifacts':['Paper note','Code map','Config/split/seed/commit','Report và giới hạn'],'workId':None,'type':'adapted_reproduction'})
skills=[{'id':id,'label':label,'workIds':[workid(x) for x in ids],'targetLevel':target,'assessmentRubric':'L0 explore; L1 understand; L2 implement; L3 integrate; L4 evaluate/optimize; L5 research. Evidence tương đương cần reason và link.'} for id,label,ids,target in [('SK-BASE','Linux/Git và lập trình',['0.1'],2),('SK-GEOM','Geometry, frame và units',['0.2'],2),('SK-ML','Train/eval và dữ liệu',['0.4'],2),('SK-CONTROL','Tracking và noise',['0.3','V4-L04'],3),('SK-RL','MDP, reward và termination',[],2)]]
for r in rows('V4 Tien quyet'):
 if text(r,'B'):skills.append({'id':'v4:skill:'+str(r['number']),'legacyKey':'skill-'+str(r['number']-6),'label':text(r,'B'),'targetLevel':None,'legacyTargetLevel':text(r,'E'),'legacyScale':'v4-L0-L4','workIds':[],'assessmentRubric':text(r,'G'),'sourceRefs':[src('V4 Tien quyet',r['number'])]})
protocols=[{'id':text(r,'B'),'version':'v4-1','scenario':text(r,'C'),'title':text(r,'D'),'definition':text(r,'E'),'target':text(r,'F'),'caveats':text(r,'G'),'sourceRefs':[src('Danh gia',r['number'])]} for r in rows('Danh gia') if re.match('^E\\d+$',text(r,'B'))]
jobs=[]
for r in rows('JD va nang luc'):
 if not re.match('^J\\d+$',text(r,'B')):continue
 id=text(r,'B');jobs.append({'id':id,'role':text(r,'D'),'region':text(r,'C'),'locationSeniority':text(r,'E'),'sourceType':text(r,'F'),'url':url(r,'J'),'verifiedAt':None,'status':'unknown','requirements':[{'id':id+'-req-'+str(i+1),'requirementText':v.strip(),'classification':'unknown','skillIds':[],'evidenceCriteria':text(r,'H'),'relevantCPIds':list(dict.fromkeys(cp for t in tracks if id in t['roleIds'] for cp in t['recommendedCapstoneIds']))} for i,v in enumerate(re.split(r';\s*',text(r,'G'))) if v.strip()],'caveats':text(r,'I'),'sourceRefs':[src('JD va nang luc',r['number'])]})
gates=[{'id':f'{c["id"]}-r3','capstoneIds':[c['id']],'requiredWorkIds':c['requiredWorkIds'],'protocolIds':c['metricProtocolIds'],'mandatoryChecks':['implementation','benchmark','reproducibility','scope','dataIntegrity'],'scope':'full'} for c in caps]
data={'schemaVersion':5,'curriculumVersion':'v5.0.0','migrationVersion':1,'sourceHash':book['sha256'],'sourceName':book['sourceFile'],'specExpectedHash':'8e27dc3b1698db00aa7ba13e2badcbc01a394ea20855aafa1e03891334822fda','provenanceStatus':'current-repository-source-preserved; specification-binary-hash-differs; displayed-values-match','tracks':tracks,'stages':stages,'capstones':caps,'workItems':works,'skills':skills,'resources':resources,'researchAssignments':assignments,'benchmarkProtocols':protocols,'releaseGates':gates,'jobs':jobs,'crossCuttingWorkIds':[workid(x) for x in ['5.1','5.2','5.3','V4-R01']]}
(ROOT/'data/curriculum-v5.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
# Preserve raw merge and cell types in a sidecar, leaving the v4 JSON bytes unchanged.
ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'};REL='http://schemas.openxmlformats.org/officeDocument/2006/relationships';metadata=[]
with zipfile.ZipFile(ROOT/'data'/book['sourceFile']) as z:
 rels={x.get('Id'):x.get('Target') for x in E.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
 for s in E.fromstring(z.read('xl/workbook.xml')).find('m:sheets',ns):
  target=rels[s.get('{'+REL+'}id')];path=target.lstrip('/') if target.startswith('/') else posixpath.normpath('xl/'+target);xml=E.fromstring(z.read(path));metadata.append({'sheet':s.get('name'),'mergedRanges':[x.get('ref') for x in xml.findall('m:mergeCells/m:mergeCell',ns)],'cellTypes':{x.get('r'):{'type':x.get('t','n'),'style':x.get('s'),'rawValue':x.findtext('m:v',default=None,namespaces=ns)} for x in xml.findall('m:sheetData/m:row/m:c',ns)}})
(ROOT/'data/source-v4-metadata.json').write_text(json.dumps({'sourceHash':book['sha256'],'sheets':metadata},ensure_ascii=False,separators=(',',':'))+'\n')
print(f'Prepared {len(caps)} CP, {len(works)} unique leaf work, {len(resources)} resources, {len(jobs)} JD; original v4 files unchanged.')
