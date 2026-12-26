document.querySelectorAll('.quiz button').forEach(button=>{
 button.onclick=()=>{
  const box=button.closest('.quiz')
  box.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)))
  box.querySelector('output').textContent=(button.dataset.correct==='true'?'إجابة صحيحة! ':'جرّب مرة أخرى. ')+box.dataset.explanation
 }
})
