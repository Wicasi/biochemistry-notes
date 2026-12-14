(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],el=(t,c='',v='')=>{const a=document.createElement(t);a.className=c;a.textContent=v;return a};
const base=new URL('.',document.currentScript.src),here=document.body.dataset.section;
const get=k=>{try{return JSON.parse(localStorage.getItem('bc2:'+k))}catch{return null}},set=(k,v)=>{try{localStorage.setItem('bc2:'+k,JSON.stringify(v));return true}catch{return false}};
function link(path,t){let a=el('a','btn',t);a.href=new URL(path,base);return a}
for(let stage of all('.stage')){
 const panels=[...stage.children],controls=el('div','switches');
 controls.role='group';controls.setAttribute('aria-label','图解条件');
 function show(i){panels.forEach((x,j)=>{x.hidden=i!==j;controls.children[j].setAttribute('aria-pressed',String(i===j))})}
 panels.forEach((x,i)=>{const b=el('button','control',x.dataset.tab);b.onclick=()=>show(i);controls.append(b)});
 stage.prepend(controls);show(0)
}
if(!window.chapters)return;
const ch=window.chapters;
if(here)set('last',here);
function refresh(){
 const last=get('last'),saved=$('#saved');
 if($('#last'))$('#last').replaceChildren(...(ch[last]?[link(ch[last][0],'上次阅读　'+ch[last][1]+' →')]:[]));
 if(saved){
 saved.replaceChildren();const keys=Object.keys(ch).filter(k=>get(k)===true);
 if(keys.length){saved.append(el('b','','待复习 · '+keys.length));const n=el('nav');for(const k of keys)n.append(link(ch[k][0]+'#test-'+k,ch[k][2]));saved.append(n)}
 else saved.append(el('p','hint','每节一道自拟题。展开答案后可标记「待复习」，标记保存在当前浏览器中。'))
 }
 all('.flag').forEach(b=>{const saved=get(b.closest('.case').dataset.key)===true;b.textContent=saved?'已标记 · 取消':'加入待复习';b.setAttribute('aria-pressed',String(saved))})
}
for(const card of all('.case')){
 const k=card.dataset.key,b=el('button','control flag');
 b.onclick=()=>{if(set(k,!get(k)))refresh();else b.textContent='浏览器未允许本地保存'};
 card.querySelector('nav').append(b,link('index.html#review','复习目录'));
}
refresh();addEventListener('pageshow',refresh);addEventListener('storage',refresh);
const box=$('#find'),hits=$('.hits');
const norm=q=>q.normalize('NFKC').toLowerCase().replace(/[\s·\-–、_（）()]/g,'').replaceAll('β','beta').replaceAll('α','alpha').replaceAll('γ','gamma').replaceAll('′',"'");
const alias={'tca':'三羧酸循环','krebs':'三羧酸循环','柠檬酸循环':'三羧酸循环','糖酵解':'糖酵解','复制泡':'复制眼','冈崎':'冈崎','hbs':'镰状','还原当量':'还原当量','pentose':'磷酸戊糖','gluconeogenesis':'糖异生','betaoxidation':'beta氧化','pka':'蛋白激酶a','线粒体电子传递链':'呼吸链','嘌呤补救':'嘌呤补救合成','尿素循环':'鸟氨酸循环','反向转录':'反转录','嘌呤回收':'嘌呤补救合成'};
let idx;
function search(){
 hits.replaceChildren();const q=norm(box.value);if(!q)return;
 if(!idx)idx=window.terms.map(([k,id,t,s])=>({k,id,t,s,h:norm(t),body:norm(s)}));
 const qs=[q,alias[q]].filter(Boolean),out=[];
 for(const k in ch)if(qs.some(q=>norm(ch[k][1]).includes(q)))out.push([2,ch[k][0],ch[k][1],'本节全文']);
 for(let {k,id,t,s,h,body} of idx){
 let n=qs.find(q=>h.includes(q)||body.includes(q));if(!n)continue;
 let v=h.includes(n)?(id.startsWith('map-')?5:id.startsWith('compare-')?4:3):id.startsWith('test-')?0:1;
 let start=body.indexOf(n),j=0;
 if(start>18){let count=0;while(j<s.length && count<start-14)count+=norm(s[j++]).length;}
 out.push([v,ch[k][0]+'#'+id,t,ch[k][1]+'　·　'+(j?'…':'')+s.slice(j,j+65)+'…']);
 }
 out.sort((a,b)=>b[0]-a[0]);
 if(!out.length)hits.append(el('p','hint','未找到相关内容，可试试更短的关键词。'));
 for(const [,p,t,s] of out.slice(0,50)){
 const a=link(p,t);a.append(el('small','',s));a.onclick=()=>{hits.replaceChildren();box.blur()};hits.append(a)
 }
}
box.oninput=search;box.onfocus=search;
box.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&hits.firstElementChild?.href){e.preventDefault();hits.firstElementChild.click()}};
function go(){
 const hash=decodeURIComponent(location.hash.slice(1)),target=document.getElementById(hash);if(!target)return;
 const fig=target.closest('.figure-series>figure');
 if(fig?.hidden){const series=fig.parentElement;series.querySelectorAll('.figure-choices button')[[...series.querySelectorAll(':scope>figure')].indexOf(fig)]?.click()}
 if(target.closest('article')||target.closest('.tour')||hash==='practice'||hash==='focus')target.scrollIntoView({block:'start'});
}
addEventListener('load',go);addEventListener('hashchange',go)
})();
