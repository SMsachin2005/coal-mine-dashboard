document.addEventListener('DOMContentLoaded', ()=>{
  // Set current year
  document.querySelectorAll('[data-year]').forEach(e=> e.textContent = new Date().getFullYear());
  // simple toggle for details
  document.querySelectorAll('[data-toggle]').forEach(btn=> {
    btn.addEventListener('click', ()=>{
      const target = document.querySelector(btn.dataset.toggle);
      if(target) target.classList.toggle('hidden');
    });
  });
});