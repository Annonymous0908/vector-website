const header=document.querySelector('header'), menu=document.querySelector('.menu');
if(menu) menu.addEventListener('click',()=>{let open=header.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
document.querySelectorAll('form[data-demo]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();form.querySelector('.status').textContent='Demo only: connect this form to an inbox or form service before launch.';form.reset();}));
