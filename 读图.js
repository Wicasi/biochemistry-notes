const modal=document.querySelector('#zoom');document.querySelectorAll('.zoom').forEach(b=>b.addEventListener('click',()=>{let im=b.querySelector('img');modal.querySelector('img').src=im.src;modal.querySelector('img').alt=im.alt;modal.querySelector('p').textContent=im.alt;modal.showModal()}));if(modal){modal.querySelector('button').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})}

function showEvidence(){if(!location.hash)return;const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!target)return;for(let e=target;e;e=e.parentElement){if(e.tagName==='DETAILS')e.open=true;}target.scrollIntoView({block:'start'});}
window.addEventListener('hashchange',showEvidence);window.addEventListener('load',showEvidence);
