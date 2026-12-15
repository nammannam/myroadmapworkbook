const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const check=(x,message)=>{if(!x)throw new Error(message)};
export function validateLegacyState(s){
 check(object(s)&&s.schemaVersion===1,'Schema tiến độ v4 chưa được hỗ trợ. Không tạo dữ liệu trắng thay thế.');
 for(const key of ['selected','taskProgress'])check(object(s[key]),'Thiếu '+key);
 for(const key of ['gateProgress','paperProgress','skillLevels','settings','learner'])if(s[key]!==undefined)check(object(s[key]),'Sai cấu trúc '+key);
 check(Object.values(s.selected).every(v=>typeof v==='boolean'),'Lựa chọn phải là boolean');
 for(const [id,p] of Object.entries(s.taskProgress)){check(object(p)&&['todo','doing','done'].includes(p.status),'Trạng thái v4 sai: '+id);check(p.actualHours===undefined||p.actualHours===null||p.actualHours===''||Number.isFinite(Number(p.actualHours))&&Number(p.actualHours)>=0,'Giờ v4 sai: '+id);for(const k of ['evidence','note'])if(p[k]!==undefined)check(typeof p[k]==='string','Field v4 sai: '+k)}
 for(const p of Object.values(s.paperProgress||{}))check(object(p)&&Array.isArray(p.steps)&&p.steps.every(x=>/^R[1-6]$/.test(x))&&(p.note===undefined||typeof p.note==='string'),'Paper progress v4 không hợp lệ');
 for(const g of Object.values(s.gateProgress||{}))check(object(g)&&['todo','doing','done'].includes(g.status),'Gate progress v4 sai');
 if(s.experiments!==undefined)check(Array.isArray(s.experiments)&&s.experiments.every(x=>object(x)&&typeof x.id==='string'),'Experiment v4 sai');
 if(s.settings){for(const [key,max] of [['weeklyHours',168],['buffer',2]])if(s.settings[key]!==undefined)check(typeof s.settings[key]==='number'&&Number.isFinite(s.settings[key])&&s.settings[key]>=0&&s.settings[key]<=max,'Settings v4 sai: '+key)}
 if(s.learner?.checklist!==undefined)check(object(s.learner.checklist)&&Object.values(s.learner.checklist).every(x=>Array.isArray(x)&&x.every(Number.isInteger)),'Checklist v4 sai');
 return s;
}
