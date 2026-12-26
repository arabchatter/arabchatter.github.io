const input=document.querySelector('input'), buttons=[...document.querySelectorAll('button')], entries=[...document.querySelectorAll('.entry')];
const normalize=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[ً-ْـ]/g,'').trim();
function filter(){
 const type=buttons.find(b=>b.getAttribute('aria-pressed')==='true').textContent;
 for(const card of entries)card.hidden=(type!=='الكل'&&card.dataset.type!==type)||!normalize(card.dataset.name).includes(normalize(input.value));
 document.querySelector('[role=status]').hidden=entries.some(e=>!e.hidden);
}
input.oninput=filter;
for(const b of buttons)b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()};
filter();
