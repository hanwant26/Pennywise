const test = require('node:test');
const assert = require('node:assert/strict');
const {loadExpenses,monthlyTotal,money,isExpense} = require('../app.js');

test('monthlyTotal includes only matching month and sums decimal amounts',()=>{
  const rows=[{date:'2026-12-01',amount:12.35},{date:'2026-12-20',amount:7.65},{date:'2026-11-30',amount:90}];
  assert.equal(monthlyTotal(rows,'2026-12'),20);
});
test('loadExpenses returns an empty list for missing or malformed storage',()=>{
  assert.deepEqual(loadExpenses({getItem:()=>null}),[]);
  assert.deepEqual(loadExpenses({getItem:()=>'{broken'}),[]);
});
test('loadExpenses discards invalid records',()=>{
  const good={id:'1',title:'Tea',amount:2,date:'2026-12-01',category:'Food'};
  assert.deepEqual(loadExpenses({getItem:()=>JSON.stringify([good,{...good,amount:-2}])}),[good]);
});
test('isExpense rejects zero and malformed dates',()=>{
  const base={id:'1',title:'Tea',amount:1,date:'2026-12-01',category:'Food'};
  assert.equal(isExpense(base),true);assert.equal(isExpense({...base,amount:0}),false);assert.equal(isExpense({...base,date:'yesterday'}),false);
});
test('money formats rupees using Indian grouping',()=>{
  assert.match(money(12345.5),/12,345\.5/);
});
