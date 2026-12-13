(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (typeof document !== 'undefined') api.start(document, root.localStorage);
})(globalThis, function () {
  const STORAGE_KEY = 'pennywise.expenses.v1';
  const categories = {Food:'☕',Travel:'↗',Home:'⌂',Health:'♡',Work:'▤',Fun:'✳',Other:'•'};
  function loadExpenses(storage) {
    try { const rows = JSON.parse(storage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(rows) ? rows.filter(isExpense) : []; }
    catch { return []; }
  }
  function isExpense(x) { return x && typeof x.id === 'string' && typeof x.title === 'string' && Number.isFinite(x.amount) && x.amount > 0 && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && typeof x.category === 'string'; }
  function monthlyTotal(rows, month) { return rows.filter(x => x.date.slice(0,7) === month).reduce((sum,x) => sum + x.amount, 0); }
  function money(amount) { return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(amount); }
  function start(doc, storage) {
    if (!doc || !storage) return;
    const form=doc.getElementById('expense-form'), title=doc.getElementById('title'), amount=doc.getElementById('amount'), category=doc.getElementById('category'), date=doc.getElementById('date');
    const monthSelect=doc.getElementById('month-select'), list=doc.getElementById('expense-list'), empty=doc.getElementById('empty-state'), message=doc.getElementById('form-message');
    let expenses=loadExpenses(storage), current=new Date(); current=new Date(current.getFullYear(),current.getMonth(),1);
    date.value=new Date().toISOString().slice(0,10);
    function key(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;}
    function renderMonths(){monthSelect.replaceChildren();for(let i=11;i>=0;i--){const d=new Date(current.getFullYear(),current.getMonth()-i,1),o=doc.createElement('option');o.value=key(d);o.textContent=d.toLocaleDateString('en-IN',{month:'long',year:'numeric'});monthSelect.append(o);}monthSelect.value=key(current);}
    function render(){renderMonths();const m=key(current),rows=expenses.filter(x=>x.date.slice(0,7)===m).sort((a,b)=>b.date.localeCompare(a.date));doc.getElementById('month-total').textContent=money(monthlyTotal(expenses,m));doc.getElementById('entry-count').textContent=`${rows.length} ${rows.length===1?'expense':'expenses'}`;list.replaceChildren();empty.hidden=rows.length>0;
      rows.forEach(x=>{const row=doc.createElement('article');row.className='expense-item';const icon=doc.createElement('span');icon.className='expense-icon';icon.textContent=categories[x.category]||categories.Other;const details=doc.createElement('div'),name=doc.createElement('div'),meta=doc.createElement('div');name.className='expense-name';name.textContent=x.title;meta.className='expense-meta';meta.textContent=`${x.category} · ${new Date(`${x.date}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}`;details.append(name,meta);const right=doc.createElement('div');right.className='expense-right';const val=doc.createElement('div');val.className='expense-amount';val.textContent=money(x.amount);const del=doc.createElement('button');del.className='delete-expense';del.type='button';del.textContent='Remove';del.setAttribute('aria-label',`Remove ${x.title}`);del.addEventListener('click',()=>{expenses=expenses.filter(e=>e.id!==x.id);save();render();});right.append(val,del);row.append(icon,details,right);list.append(row);}); }
    function save(){storage.setItem(STORAGE_KEY,JSON.stringify(expenses));}
    form.addEventListener('submit',e=>{e.preventDefault();const value=Number(amount.value),name=title.value.trim();if(!name||!Number.isFinite(value)||value<=0||!date.value){message.textContent='Add a description, a valid amount, and a date.';return;}expenses.push({id:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`,title:name,amount:Math.round(value*100)/100,category:category.value,date:date.value});save();const d=new Date(`${date.value}T12:00:00`);current=new Date(d.getFullYear(),d.getMonth(),1);form.reset();date.value=new Date().toISOString().slice(0,10);message.textContent='Expense saved on this device.';render();title.focus();});
    monthSelect.addEventListener('change',()=>{const [y,m]=monthSelect.value.split('-').map(Number);current=new Date(y,m-1,1);render();});
    doc.getElementById('prev-month').addEventListener('click',()=>{current=new Date(current.getFullYear(),current.getMonth()-1,1);render();});doc.getElementById('next-month').addEventListener('click',()=>{current=new Date(current.getFullYear(),current.getMonth()+1,1);render();});
    const dialog=doc.getElementById('confirm-dialog');doc.getElementById('clear-data').addEventListener('click',()=>{dialog.hidden=false;doc.getElementById('cancel-clear').focus();});doc.getElementById('cancel-clear').addEventListener('click',()=>{dialog.hidden=true;doc.getElementById('clear-data').focus();});doc.getElementById('confirm-clear').addEventListener('click',()=>{expenses=[];save();dialog.hidden=true;message.textContent='All expense data cleared.';render();doc.getElementById('clear-data').focus();});
    render();
  }
  return {STORAGE_KEY,loadExpenses,monthlyTotal,money,isExpense,start};
});
