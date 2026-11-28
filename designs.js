// Categorías y ampliación de diseños.
const artDialog=document.getElementById('art-dialog');
document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.getElementById('art-2d').hidden=button.dataset.category!=='2d';document.getElementById('art-3d').hidden=button.dataset.category!=='3d';document.getElementById('art-niveles').hidden=button.dataset.category!=='niveles';document.querySelectorAll('.art-video video').forEach(v=>v.pause());}));
document.querySelectorAll('[data-art]').forEach(button=>button.addEventListener('click',()=>{artDialog.querySelector('img').src=button.dataset.art;artDialog.querySelector('img').alt=button.dataset.title;artDialog.querySelector('p').textContent=button.dataset.title;artDialog.showModal();}));
artDialog.querySelector('.art-close').addEventListener('click',()=>artDialog.close());

