#!/usr/bin/env python3
"""Release checks using Python stdlib; authoring libraries are not needed by Pages CI."""
import hashlib,json,zipfile,posixpath
from pathlib import Path
from xml.etree import ElementTree as E
root=Path(__file__).resolve().parents[1];u=json.loads((root/'data/workbook-v5.json').read_text());c=json.loads((root/'data/curriculum-v5.json').read_text());p=root/'data'/u['fileName'];assert hashlib.sha256(p.read_bytes()).hexdigest()==u['sha256'],'Workbook checksum differs'
ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'};rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
with zipfile.ZipFile(p) as z:
 book=E.fromstring(z.read('xl/workbook.xml'));refs={x.get('Id'):x.get('Target') for x in E.fromstring(z.read('xl/_rels/workbook.xml.rels'))};sheets={}
 strings=[]
 if 'xl/sharedStrings.xml' in z.namelist():strings=[''.join(x.itertext()) for x in E.fromstring(z.read('xl/sharedStrings.xml'))]
 def value(cell):
  if cell is None:return None
  if cell.get('t')=='inlineStr':return ''.join(cell.find('m:is',ns).itertext())
  raw=cell.findtext('m:v',namespaces=ns)
  return strings[int(raw)] if cell.get('t')=='s' and raw is not None else raw
 for sheet in book.find('m:sheets',ns):
  target=refs[sheet.get('{'+rel+'}id')];name=target.lstrip('/') if target.startswith('/') else posixpath.normpath('xl/'+target);xml=E.fromstring(z.read(name));sheets[sheet.get('name')]={x.get('r'):x for x in xml.findall('m:sheetData/m:row/m:c',ns)}
  assert not xml.findall('m:sheetData/m:row/m:c[@t="e"]',ns),'Cached Excel error in '+sheet.get('name')
 assert list(sheets)==[s['name'] for s in u['sheets']]
 assert [value(sheets['Capstone'].get('B'+str(i))) for i in range(8,35)]==[cp['id'] for cp in c['capstones']]
 assert [value(sheets['Cong viec'].get('B'+str(i))) for i in range(8,156)]==[u['workLabels'][w['id']] for w in c['workItems']]
 for i in range(8,156):
  assert value(sheets['Cong viec'].get('F'+str(i)))=='Chưa cập nhật'
  assert value(sheets['Cong viec'].get('G'+str(i))) in [None,'']
  assert sheets['Cong viec']['E'+str(i)].find('m:f',ns) is not None
 assert float(value(sheets['Tong quan']['C9']))==0
 assert value(sheets['Tong quan']['C11'])=='n.a.'
 assert book.find('m:calcPr',ns).get('calcMode')=='autoNoTable'
 assert book.find('m:calcPr',ns).get('iterate')=='1'
 hyperlinks=sum(len(E.fromstring(z.read(name)).findall('m:hyperlinks/m:hyperlink',ns)) for name in z.namelist() if name.startswith('xl/worksheets/sheet') and name.endswith('.xml'))
 assert hyperlinks==81
print('PASS workbook v5: checksum, 16 purpose-based sheets, 27 CP, 148 stable work labels, live formulas, 81 native links, unknown progress and blank actuals.')
