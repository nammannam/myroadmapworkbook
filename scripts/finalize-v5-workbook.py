#!/usr/bin/env python3
"""Add fixed native URL relationships after Artifact Tool authoring; no cell data changes."""
import json,sys,zipfile,posixpath
from pathlib import Path
from xml.etree import ElementTree as E
p=Path(sys.argv[1]);links=json.loads((p.parent/'native-links.json').read_text())
MAIN='http://schemas.openxmlformats.org/spreadsheetml/2006/main';REL='http://schemas.openxmlformats.org/officeDocument/2006/relationships';PKG='http://schemas.openxmlformats.org/package/2006/relationships'
E.register_namespace('',MAIN);E.register_namespace('r',REL)
with zipfile.ZipFile(p) as z:files={name:z.read(name) for name in z.namelist()}
relations={x.get('Id'):x.get('Target') for x in E.fromstring(files['xl/_rels/workbook.xml.rels'])}
for s in E.fromstring(files['xl/workbook.xml']).find('{'+MAIN+'}sheets'):
 relevant=[x for x in links if x['sheet']==s.get('name')]
 if not relevant:continue
 target=relations[s.get('{'+REL+'}id')];name=target.lstrip('/') if target.startswith('/') else posixpath.normpath('xl/'+target);xml=E.fromstring(files[name]);relname=posixpath.dirname(name)+'/_rels/'+posixpath.basename(name)+'.rels'
 rels=E.fromstring(files[relname]) if relname in files else E.Element('{'+PKG+'}Relationships')
 h=xml.find('{'+MAIN+'}hyperlinks')
 if h is None:
  h=E.Element('{'+MAIN+'}hyperlinks');following={'printOptions','pageMargins','pageSetup','headerFooter','rowBreaks','colBreaks','customProperties','cellWatches','ignoredErrors','smartTags','drawing','legacyDrawing','legacyDrawingHF','picture','oleObjects','controls','webPublishItems','tableParts','extLst'}
  index=next((i for i,x in enumerate(xml) if x.tag.split('}')[-1] in following),len(xml));xml.insert(index,h)
 used={x.get('Id') for x in rels}
 for i,x in enumerate(relevant):
  rid='fixedSource'+str(i+1)
  while rid in used:rid+='x'
  used.add(rid);E.SubElement(rels,'{'+PKG+'}Relationship',{'Id':rid,'Type':REL+'/hyperlink','Target':x['url'],'TargetMode':'External'});E.SubElement(h,'{'+MAIN+'}hyperlink',{'ref':x['cell'],'{'+REL+'}id':rid})
 files[name]=E.tostring(xml,encoding='utf-8',xml_declaration=True);files[relname]=E.tostring(rels,encoding='utf-8',xml_declaration=True)
with zipfile.ZipFile(p,'w',zipfile.ZIP_DEFLATED) as z:
 for name,data in files.items():z.writestr(name,data)
print('Native hyperlinks:',len(links))
