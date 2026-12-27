const CUR='$';
const $=id=>document.getElementById(id);
const fmt=n=>(n<0?'-':'')+CUR+Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const now=new Date(), today=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
let items=[];
try{items=JSON.parse(localStorage.getItem('expenses'))||[]}catch(e){}
$('d').value=today; $('m').value=today.slice(0,7);
const save=()=>{try{localStorage.setItem('expenses',JSON.stringify(items))}catch(e){}};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
function render(){
 const m=$('m').value, shown=items.filter(x=>!m||x.d.startsWith(m)).sort((a,b)=>b.d.localeCompare(a.d));
 let inc=0,exp=0,cats={};
 $('list').replaceChildren(...shown.map(x=>{
  if(x.k==='in')inc+=x.a;else{exp+=x.a;cats[x.c]=(cats[x.c]||0)+x.a}
  const li=el('li'),n=el('div','name',x.t),del=el('button','del','✕');
  n.append(el('small','',x.c+', '+x.d));
  del.setAttribute('aria-label','Delete '+x.t);
  del.onclick=()=>{items=items.filter(y=>y!==x);save();render()};
  li.append(el('span','av',x.t[0].toUpperCase()),n,el('b',x.k,(x.k==='in'?'+':'-')+fmt(x.a)),del);
  return li;
 }));
 if(!shown.length)$('list').append(el('li','',m?'No entries this month. Add one with the form.':'No entries yet. Add one with the form.'));
 $('bal').textContent=fmt(inc-exp);$('inc').textContent=fmt(inc);$('exp').textContent=fmt(exp);
 $('cats').replaceChildren(...Object.entries(cats).sort((a,b)=>b[1]-a[1]).flatMap(([c,v])=>{
  const r=el('div','row'),bar=el('div','bar');
  r.append(el('span','',c),el('span','',fmt(v)));
  bar.style.width=v/exp*100+'%';
  return [r,bar];
 }));
 if(!exp)$('cats').append(el('small','','No spending to show.'));
}
$('f').onsubmit=e=>{
 e.preventDefault();
 const t=$('t').value.trim(); if(!t)return;
 items.push({t,a:+$('a').value,k:$('k').value,c:$('c').value,d:$('d').value});
 $('m').value=$('d').value.slice(0,7);
 save();render();$('t').value=$('a').value='';
};
$('m').onchange=render;
$('all').onclick=()=>{$('m').value='';render()};
render();
