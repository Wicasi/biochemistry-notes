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
const ch=window.chapters,bookList={"00": ["绪论", "00-绪论/章结构.html"], "01": ["蛋白质化学", "01-蛋白质化学/章结构.html"], "02": ["核酸化学", "02-核酸化学/章结构.html"], "03": ["酶与酶促反应", "03-酶与酶促反应/章结构.html"], "04": ["糖代谢", "04-糖代谢/章结构.html"], "06": ["生物氧化", "06-生物氧化/章结构.html"], "07": ["脂质代谢", "07-脂质代谢/章结构.html"], "08": ["蛋白质消化吸收和氨基酸代谢", "08-蛋白质消化吸收和氨基酸代谢/章结构.html"], "09": ["核苷酸代谢", "09-核苷酸代谢/章结构.html"], "10": ["代谢的整合与调节", "10-代谢的整合与调节/章结构.html"], "12.1": ["DNA 生物合成（第一讲）", "D1-DNA 生物合成（第一讲）/章结构.html"], "12.2": ["DNA 生物合成（第二讲）", "D2-DNA 生物合成（第二讲）/章结构.html"], "13": ["DNA 损伤与修复", "DR-DNA 损伤与修复/章结构.html"], "14": ["RNA 生物合成", "RN-RNA 生物合成/章结构.html"], "20": ["细胞信号转导", "20-细胞信号转导/章结构.html"], "17": ["肝的生物化学", "25-肝的生物化学/章结构.html"], "15": ["蛋白质生物合成", "15-蛋白质生物合成/章结构.html"], "16": ["基因表达调控", "16-基因表达调控/章结构.html"], "19": ["DNA 重组和重组 DNA 技术", "19-DNA 重组和重组 DNA 技术/章结构.html"], "23": ["癌基因与抑癌基因", "23-癌基因与抑癌基因/章结构.html"], "27": ["组学与系统生物学", "27-组学与系统生物学/章结构.html"]};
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
const alias={'lac':'乳糖操纵子','trp':'色氨酸操纵子','p53':'p53','原癌基因的活化':'原癌基因活化','rna测序':'rnaseq','肿瘤抑制基因':'抑癌基因','tca':'三羧酸循环','krebs':'三羧酸循环','柠檬酸循环':'三羧酸循环','糖酵解':'糖酵解','复制泡':'复制眼','冈崎':'冈崎','hbs':'镰状','还原当量':'还原当量','pentose':'磷酸戊糖','gluconeogenesis':'糖异生','betaoxidation':'beta氧化','pka':'蛋白激酶a','线粒体电子传递链':'呼吸链','嘌呤补救':'嘌呤补救合成','尿素循环':'鸟氨酸循环','反向转录':'反转录','嘌呤回收':'嘌呤补救合成'};
let idx;
function search(){
 hits.replaceChildren();const q=norm(box.value);if(!q)return;
 if(!idx)idx=window.terms.map(([k,id,t,s])=>({k,id,t,s,h:norm(t),body:norm(s)}));
 const qs=[q,alias[q]].filter(Boolean),out=[];
 for(const [num,[title,file]] of Object.entries(bookList)){
 const numeric=q.replace(/^第/,'').replace(/章$/,'');
 if(num===numeric || norm(title).includes(q) || norm(num+title)===q || (num==='27'&&q==='组学与医学')){
 out.push([num===numeric||q===norm(title)?8:2,file,num+'　'+title,'章首结构图与分节目录'])
 }
 }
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
