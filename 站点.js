(()=>{const el=document.documentElement;const theme=document.getElementById('theme');function setTheme(v){el.dataset.theme=v;theme.textContent=v==='dark'?'浅色':'深色';}try{setTheme(localStorage.getItem('biochem-theme')||'light')}catch{setTheme('light')}theme.onclick=()=>{let v=el.dataset.theme==='dark'?'light':'dark';setTheme(v);try{localStorage.setItem('biochem-theme',v)}catch{}};const menu=document.getElementById('menu');function toggle(open){document.body.classList.toggle('show-menu',open);menu.setAttribute('aria-expanded',String(open))}menu.onclick=()=>toggle(!document.body.classList.contains('show-menu'));document.querySelector('.shade').onclick=()=>toggle(false);const box=document.getElementById('find'),hits=document.querySelector('.hits');const links=[...document.querySelectorAll('.side a')];box.oninput=()=>{hits.replaceChildren();let q=box.value.trim().toLowerCase();if(!q)return;let choices=links.filter(a=>a.dataset.label.toLowerCase().includes(q)).slice(0,14);for(const a of choices){let b=document.createElement('a');b.href=a.href;b.textContent=a.dataset.label;hits.append(b)}if(!choices.length)hits.textContent='没有匹配的章节。'};document.addEventListener('keydown',e=>{if(e.key==='Escape'){box.value='';hits.replaceChildren();toggle(false)}else if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();box.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('.search'))hits.replaceChildren()});function progress(){let y=el.scrollHeight-innerHeight;document.querySelector('.progress').style.width=(y>0?Math.min(100,scrollY/y*100):0)+'%'}addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress()})();

for (const series of document.querySelectorAll('.figure-series')) {
  const figures = Array.from(series.children);
  const controls = document.createElement('div');
  controls.className = 'figure-choices';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', '切换课程插图');
  const buttons = figures.map((figure, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = figure.querySelector('figcaption strong').textContent;
    button.addEventListener('click', () => select(index));
    controls.append(button);
    return button;
  });
  function select(active) {
    figures.forEach((figure, index) => {
      figure.hidden = index !== active;
      buttons[index].setAttribute('aria-pressed', String(index === active));
    });
  }
  series.prepend(controls);
  select(0);
}
