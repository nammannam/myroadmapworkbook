export const value = (row, column) => row?.cells?.[column]?.value ?? '';
export const sheet = (book, name) => book.sheets.find(item => item.name === name);
export const records = (book, name, first = 6) => (sheet(book, name)?.rows ?? []).filter(row => row.number >= first);
export const text = input => String(input ?? '').trim();
export const number = input => Number(input) || 0;
export const cleanStatus = input => {
  const status = text(input).toLowerCase();
  if (/hoàn thành|đã xong|completed|done/.test(status)) return 'done';
  if (/đang|in progress/.test(status)) return 'doing';
  return 'todo';
};

export function createModel(book) {
  const path = records(book, 'Lo trinh').filter(row => /^(P[0-5]|U[01]|V0)$/.test(text(value(row, 'B')))).map(row => ({
    id: text(value(row, 'B')), scope: text(value(row, 'C')), title: text(value(row, 'D')),
    prerequisite: text(value(row, 'E')), hours: number(value(row, 'F')),
    gate: text(value(row, 'J')), course: text(value(row, 'K')),
  }));
  const guides = new Map(records(book, 'Huong dan').map(row => [text(value(row, 'B')), row]));
  const tasks = records(book, 'Cong viec').filter(row => /^\d+\.\d+|^(U0|U1|V0)\./.test(text(value(row, 'B')))).map(row => {
    const id = text(value(row, 'B'));
    const guide = guides.get(id);
    return {id, kind:'core', project:text(value(row,'C')), hours:number(value(row,'D')),
      learn:text(value(row,'E')), title:text(value(row,'F')), deliverable:text(value(row,'J')),
      steps:text(value(guide,'D')), guideDeliverable:text(value(guide,'E')), doneWhen:text(value(guide,'F')),
      sourceStatus:cleanStatus(value(row,'G')), sourceActual:value(row,'H'), sourceEvidence:text(value(row,'I'))};
  });
  const extensions = records(book, 'Mo rong').filter(row => /^(DOC|LLM|EDGE|IOT|NAV-RL|UAV-RL|W2\.)/.test(text(value(row,'B')))).map(row => ({
    id:text(value(row,'B')), kind:'extension', project:text(value(row,'C')),
    prerequisite:text(value(row,'D')), next:text(value(row,'E')), hours:number(value(row,'F')),
    title:text(value(row,'G')), deliverable:text(value(row,'H')), doneWhen:text(value(row,'I')),
    sourceSelected:text(value(row,'J')) === 'Có', sourceStatus:cleanStatus(value(row,'K')),
    sourceActual:value(row,'L'), sourceEvidence:text(value(row,'M')),
  }));
  const labs = records(book,'V4 Mini labs').filter(row => /^V4-/.test(text(value(row,'B')))).map(row => ({
    id:text(value(row,'B')), kind:'lab', branch:text(value(row,'C')), project:text(value(row,'S')) || text(value(row,'D')),
    phase:text(value(row,'D')), related:text(value(row,'E')), title:text(value(row,'F')),
    deliverable:text(value(row,'G')), learnHours:number(value(row,'H')), buildHours:number(value(row,'I')),
    evalHours:number(value(row,'J')), hours:number(value(row,'K')), sourceSelected:text(value(row,'L'))==='Có',
    sourceStatus:cleanStatus(value(row,'N')), sourceActual:value(row,'O'), sourceEvidence:text(value(row,'P')),
    gpuHours:number(value(row,'Q')),
  }));
  const careers = records(book,'V4 Nhanh nghe').filter(row => text(value(row,'B'))).map((row,index) => ({
    id:`career-${index}`, title:text(value(row,'B')), role:text(value(row,'C')),
    start:text(value(row,'D')), advanced:text(value(row,'E')), extras:text(value(row,'F')),
    evidence:text(value(row,'G')), unlock:text(value(row,'H')), optional:text(value(row,'I')),
  }));
  const knowledge = records(book,'V4 Tien quyet').filter(row => text(value(row,'B'))).map((row,index) => ({
    id:`skill-${index}`, title:text(value(row,'B')), basics:text(value(row,'C')),
    reused:text(value(row,'D')), target:text(value(row,'E')), tasks:text(value(row,'F')), check:text(value(row,'G')),
  }));
  const courses = records(book,'V4 Hoc lieu').filter(row => /^K\d+/.test(text(value(row,'B')))).map(row => ({
    id:text(value(row,'B')), title:text(value(row,'C')), when:text(value(row,'D')),
    section:text(value(row,'E')), exercise:text(value(row,'F')), prerequisite:text(value(row,'G')),
    priority:text(value(row,'H')), url:text(value(row,'I')),
  }));
  const olderCourses = records(book,'Khoa hoc').filter(row => /^K\d+/.test(text(value(row,'B')))).map(row => ({
    id:text(value(row,'B')), title:text(value(row,'C')), type:text(value(row,'D')),
    when:text(value(row,'E')), priority:text(value(row,'F')), prerequisite:text(value(row,'G')),
    section:text(value(row,'H')), caveat:text(value(row,'I')), url:row.cells.J?.hyperlink||text(value(row,'J')),
  }));
  const papers = records(book,'V4 Paper').filter(row => /^P\d+/.test(text(value(row,'B')))).map(row => ({
    id:text(value(row,'B')), title:text(value(row,'C')), year:text(value(row,'D')),
    project:text(value(row,'E')), focus:text(value(row,'F')), codeStatus:text(value(row,'G')),
    url:text(value(row,'H')), codeUrl:text(value(row,'I')), apply:text(value(row,'J')),
  }));
  const paperSteps = records(book,'V4 R1-R6').filter(row => /^R[1-6]$/.test(text(value(row,'B')))).map(row => ({
    id:text(value(row,'B')), title:text(value(row,'C')), action:text(value(row,'D')),
    evidence:text(value(row,'E')), gate:text(value(row,'F')), example:text(value(row,'G')),
  }));
  const gates = records(book,'V4 Gate').filter(row => text(value(row,'B'))).map(row => ({
    id:text(value(row,'B')), after:text(value(row,'C')), deliverable:text(value(row,'D')),
    protocol:text(value(row,'E')), target:text(value(row,'F')), sourceStatus:cleanStatus(value(row,'G')),
    sourceResult:text(value(row,'H')), sourceEvidence:text(value(row,'I')),
  }));
  const metrics = records(book,'Danh gia').filter(row => /^E\d+/.test(text(value(row,'B')))).map(row => ({
    id:text(value(row,'B')), scope:text(value(row,'C')), title:text(value(row,'D')),
    protocol:text(value(row,'E')), target:text(value(row,'F')), risk:text(value(row,'G')),
    sourceResult:text(value(row,'H')), sourceEvidence:text(value(row,'I')),
  }));
  const competency = records(book,'v2 Skill Matrix').filter(row => text(value(row,'A'))).map(row => ({
    project:text(value(row,'A')), LLM:number(value(row,'B')), CV:number(value(row,'C')),
    VLM:number(value(row,'D')), RL:number(value(row,'E')), ROS:number(value(row,'F')),
    Edge:number(value(row,'G')), AIoT:number(value(row,'H')), focus:text(value(row,'I')),
  }));
  const defaultSelected = Object.fromEntries([
    ...records(book,'V4 Gia dinh',19).filter(row => /^(P[0-5])$/.test(text(value(row,'B')))).map(row => [text(value(row,'B')),text(value(row,'C'))==='Có']),
    ...records(book,'V4 Gia dinh').filter(row => /^(U0|U1|V0):/.test(text(value(row,'B')))).map(row => [text(value(row,'B')).split(':')[0],text(value(row,'C'))==='Có']),
    ...extensions.map(item=>[item.id,item.sourceSelected]), ...labs.map(item=>[item.id,item.sourceSelected]),
  ]);
  const settings = {weeklyHours:number(value(sheet(book,'START.HERE')?.rows.find(row=>row.number===6),'C')) || 10,
    buffer:number(value(sheet(book,'START.HERE')?.rows.find(row=>row.number===7),'C')) || 0.2};
  return {path,tasks,extensions,labs,careers,knowledge,courses,olderCourses,papers,paperSteps,gates,metrics,competency,defaultSelected,settings};
}

export const allTasks = model => [...model.tasks,...model.extensions,...model.labs];
export function isSelected(task,state) {return task.kind==='core' ? state.selected[task.project] !== false : !!state.selected[task.id];}
export function taskState(task,state) {return state.taskProgress[task.id] || {status:task.sourceStatus,actualHours:task.sourceActual || '',evidence:task.sourceEvidence || '',note:''};}
export function totals(model,state) {
  const selected=allTasks(model).filter(task=>isSelected(task,state));
  const done=selected.filter(task=>taskState(task,state).status==='done');
  const doing=selected.filter(task=>taskState(task,state).status==='doing');
  return {selected:selected.length,done:done.length,doing:doing.length,
    plannedHours:selected.reduce((sum,task)=>sum+task.hours,0),
    actualHours:selected.reduce((sum,task)=>sum+number(taskState(task,state).actualHours),0),
    remainingHours:selected.filter(task=>taskState(task,state).status!=='done').reduce((sum,task)=>sum+task.hours,0)};
}
export function initialState(model) {return {schemaVersion:1,selected:{...model.defaultSelected},taskProgress:{},gateProgress:{},paperProgress:{},skillLevels:{},experiments:[],settings:{...model.settings}};}
