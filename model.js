// Calendar arithmetic works on date-only keys. Only the conversion from an instant needs a zone.
const kampala = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Kampala', year: 'numeric', month: '2-digit', day: '2-digit'
});
export const today = (instant = new Date()) => kampala.format(instant);
export const dateObject = key => new Date(key + 'T00:00:00Z');
export const offset = (key, n) => new Date(+dateObject(key) + n * 86400000).toISOString().slice(0, 10);
export const distance = (start, end) => Math.round((dateObject(end) - dateObject(start)) / 86400000);
export const monday = key => offset(key, -(dateObject(key).getUTCDay() + 6) % 7);
export const inRange = (key, start, end) => key >= start && key <= end;
export const validDate = key => typeof key === 'string' && /^(19|20|21)\d\d-\d\d-\d\d$/.test(key)
  && Number.isFinite(+dateObject(key)) && offset(key, 0) === key;
export const id = () => crypto.randomUUID();
export const blankGoal = () => ({title: '', current: 0, target: 0, unit: '', steps: ['', '', '']});
export const blankDay = () => ({priorities: ['', '', ''], reflection: ''});
export const newPlan = (start = today()) => ({
  start, goals: [blankGoal(), blankGoal(), blankGoal()], days: {}, tasks: [],
  target: 0, leads: [], payments: [], reviews: {}, starter: false
});
export const stages = ['New lead', 'Contacted', 'Quoted', 'Won', 'Lost'];
export const maxMoney = 999999999999;

export function totalReceived(plan, start = plan.start, end = offset(start, 89)) {
  return plan.payments.reduce((sum, p) => sum + (inRange(p.date, start, end) ? p.amount : 0), 0);
}
export function outstanding(plan, lead) {
  if (lead.stage === 'Lost') return 0;
  const paid = plan.payments.reduce((sum, p) => sum + (p.leadId === lead.id ? p.amount : 0), 0);
  return Math.max(0, lead.quote - paid);
}
export const expected = plan => plan.leads.reduce((sum, l) => sum + outstanding(plan, l), 0);
export function toggleTask(task, date = today()) {
  task.done = task.done ? '' : date;
}
export function weekResults(plan, start) {
  const end = offset(start, 6);
  return {
    completed: plan.tasks.filter(task => inRange(task.done, start, end)),
    earned: totalReceived(plan, start, end),
    reflections: Object.entries(plan.days).filter(([date, d]) => inRange(date, start, end) && d.reflection).sort()
  };
}

export const phases = [
  'Polish two Blender samples and contact five potential clients.',
  'Follow up and aim to land a small paid animation project.',
  'Improve your offer and pitch for repeat work.'
];

export function starterPlan(start) {
  const goals = [
    {title: 'Polish my Blender portfolio', current: 0, target: 2, unit: 'samples',
      steps: ['Finish two polished samples', 'Tailor the reel to client feedback', 'Showcase my best client-ready work']},
    {title: 'Build a client pipeline', current: 0, target: 5, unit: 'prospects',
      steps: ['Contact five potential clients', 'Follow up with each prospect', 'Pitch repeat work to past clients']},
    {title: 'Land paid animation work', current: 0, target: 1, unit: 'project',
      steps: ['Write a clear animation offer', 'Aim to land one small paid project', 'Improve my offer and propose a follow-up project']}
  ];
  const actions = [
    [1, 0, 'Plan the headphone and soda commercials'], [15, 0, 'Finish the headphone commercial'],
    [30, 0, 'Export the soda commercial and package both samples'], [15, 2, 'Write a short animation offer'],
    [19, 1, 'List five potential clients'], [23, 1, 'Contact three potential clients'],
    [28, 1, 'Contact two more potential clients'], [31, 1, 'Follow up with the first three prospects'],
    [38, 1, 'Follow up with the other two prospects'], [45, 2, 'Send a quote for a small paid animation'],
    [52, 2, 'Confirm the project scope, fee and timeline'], [59, 0, 'Update my reel using feedback'],
    [61, 2, 'Improve the animation offer'], [68, 0, 'Publish a polished portfolio update'],
    [75, 2, 'Draft a repeat-work proposal'], [82, 1, 'Pitch repeat work to a client'],
    [89, 1, 'Follow up on the repeat-work pitch']
  ];
  return {goals, tasks: actions.map(([day, goal, text]) => ({
    id: id(), text, date: offset(start, day - 1), goal, done: '', weekly: true
  }))};
}

export function toCSV(plan, type) {
  const rows = type === 'tasks'
    ? [['Scheduled date', 'Task', 'Completed on', 'Weekly action', 'Goal'],
       ...plan.tasks.map(t => [t.date, t.text, t.done, t.weekly ? 'Yes' : 'No', plan.goals[t.goal]?.title || ''])]
    : [['Received date', 'Client', 'Amount (UGX)', 'Note'],
       ...plan.payments.map(p => [p.date, p.client, p.amount, p.note])];
  function cell(value) {
    const s = String(value);
    const safe = /^\s*[=+\-@＝＋－＠]|^[\r\n\t]/.test(s) ? "'" + s : s;
    return '"' + safe.replaceAll('"', '""') + '"';
  }
  return '\uFEFF' + rows.map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
}

// Reject unknown fields, duplicate identifiers and invalid dates at the storage boundary.
const record = obj => !!obj && typeof obj === 'object' && !Array.isArray(obj);
const shape = (obj, rules) => record(obj) && Object.keys(obj).length === Object.keys(rules).length
  && Object.entries(rules).every(([k, check]) => Object.hasOwn(obj, k) && check(obj[k]));
const str = (size, required = false) => v => typeof v === 'string' && v.length <= size && (!required || !!v.trim());
const number = v => Number.isSafeInteger(v) && v >= 0 && v <= maxMoney;
const bool = v => typeof v === 'boolean';
const uid = v => typeof v === 'string' && /^[a-f0-9-]{36}$/.test(v);
const three = check => arr => Array.isArray(arr) && arr.length === 3 && arr.every(check);
const entries = rules => arr => Array.isArray(arr) && arr.length <= 5000 && arr.every(v => shape(v, {id: uid, ...rules}))
  && new Set(arr.map(v => v.id)).size === arr.length;
const dated = rules => map => record(map) && Object.entries(map).every(([key,v]) => validDate(key) && shape(v, rules));

export const validPlan = p => shape(p, {
  start: d => validDate(d) && d <= '2199-10-03',
  goals: three(g => shape(g, {title: str(140), current: number, target: number, unit: str(35), steps: three(str(220))})),
  days: dated({priorities: three(str(160)), reflection: str(1500)}),
  tasks: entries({text: str(240, true), date: validDate, done: d => d === '' || validDate(d),
    goal: v => [null,0,1,2].includes(v), weekly: bool}),
  target: number,
  leads: entries({name: str(100, true), notes: str(500), stage: v => stages.includes(v),
    follow: d => d === '' || validDate(d), quote: number}),
  payments: entries({client: str(100), leadId: v => v === '' || uid(v), amount: v => number(v) && v > 0,
    date: validDate, note: str(300)}),
  reviews: dated({blocker: str(1500), change: str(1500)}),
  starter: bool
});

