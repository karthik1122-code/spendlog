// A fresh ledger per page. These records never cross the network.
import { buildSummary } from '../../../server/lib/dates.js';
import { readExpense } from '../../../server/validators/expense.validator.js';
import { toCsv } from '../../../server/lib/csv.js';
import { monthKey } from './format.js';

let next = 0;
const now = new Date();
const rows = [];
for (let m = 0; m < 6; m++) {
  for (const [title, amount, category] of [
    ['Metro card', 500, 'Travel'], ['Lunch', 140, 'Food'],
    ['Books', 360, 'Study'], ['Movie', 220, 'Fun'],
  ]) {
    const date = new Date(now.getFullYear(), now.getMonth()-m, 1);
    rows.push({ _id: String(++next), title, category, date, amount: amount + 10*m });
  }
}

export function downloadSample() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([toCsv(rows)], {type:'text/csv'}));
  a.download = 'sample.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export async function sample(path, method, body) {
  const {pathname, searchParams:q} = new URL(path, 'https://sample.invalid');
  const month = q.get('month');
  if (pathname === '/summary') return buildSummary(rows, month, Number(q.get('tz')));
  if (pathname === '/budget') return {budget:Number(body.amount)};
  if (method === 'GET') {
    const page = Number(q.get('page')) || 1;
    const query = q.get('q')?.toLowerCase();
    const matches = rows.filter(x => (!q.has('category') || x.category === q.get('category')) &&
      (query ? x.title.toLowerCase().includes(query) : monthKey(x.date) === month));
    return {items:matches.slice((page-1)*10,page*10), total:matches.length, page, pages:Math.max(1,Math.ceil(matches.length/10))};
  }
  const i = rows.findIndex(x => x._id === pathname.split('/').pop());
  if (method !== 'POST' && i < 0) throw Error('Expense not found');
  if (method === 'DELETE') return rows.splice(i,1);
  const {value,error} = readExpense(body);
  if (error) throw Error(error);
  if (method === 'POST') rows.unshift({_id:String(++next),date:new Date(),...value});
  else Object.assign(rows[i],value);
  rows.sort((a,b) => b.date-a.date);
}
