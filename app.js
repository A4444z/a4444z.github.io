'use strict';
const root=document.documentElement, one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const i=(cn,en)=>root.lang==='en'?en:cn;
const loc=x=>x?i(x[0],x[1]):'';
const icon=name=>'<svg aria-hidden="true" class="icon"><use href="#'+name+'"/></svg>';
const link=(url,content,cls='action')=>'<a href="'+url+'" target="_blank" rel="noopener" class="'+cls+'">'+content+'</a>';
const button=(a,b,txt)=>'<button class="action" data-'+a+'="'+b+'">'+txt+'</button>';
const escapeHTML=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const selected=works.filter(p=>p.role), other=works.filter(p=>!p.role);
const dialog=one('#detail'), inner=one('#detail-content'), nav=one('#nav');
let showAll=false;
function storeSetting(k,v){try{localStorage.setItem('tz.'+k,v)}catch{}}
function info(p){
 const date=p.year?' '+p.year:'';
 return '<div class="tags"><b>'+(p.short||p.venue)+date+'</b>'+
 (p.status?'<i></i><span>'+loc(p.status)+'</span>':'')+
 (p.role?'<span class="tag-separator"></span><span>'+loc(p.role)+'</span>':'')+'</div>';
}
function authorLine(p){
 const people=p.authors.split(', ').map((a,n)=>(a==='Tianyi Zhang'?'<strong>'+a+'</strong>':a)+(p.equal>n?'<sup>*</sup>':''));
 return '<p class="authors">'+people.join(', ')+'</p>';
}
const source=p=>p.doi?'https://doi.org/'+p.doi:p.href;
function paper(p){
 const href=source(p), imgTitle=i('查看图解','View figure'), citeTitle=i('引用','Cite');
 const illustration=p.views?'<button class="thumb '+p.id+'" data-figure="'+p.id+'" aria-label="'+imgTitle+' · '+loc(p.description)+'"><img src="assets/'+p.views[0][0]+'.webp" alt="'+loc(p.description)+'" '+(p.id==='tsea'?'':'loading="lazy"')+'>'+icon('enlarge')+'</button>':'';
 const title='<h3 class="pub-title">'+(href?link(href,p.title,'paper-link'):p.title)+'</h3>';
 const body=p.summary?'<p class="summary">'+loc(p.summary)+'</p>':authorLine(p);
 const actions=(href?link(href,icon('book')+(p.source||i('论文原文','Paper'))):'')+
 (p.views?button('figure',p.id,icon('enlarge')+imgTitle):'')+
 (p.authors?button('citation',p.id,icon('quote')+citeTitle):'')+
 (p.code?link(p.code,icon('github')+i('代码','Code')):'');
 return '<article class="'+(p.role?'work':'additional')+'" id="'+p.id+'">'+illustration+'<div>'+info(p)+title+body+'<div class="actions">'+actions+'</div></div></article>';
}
function toggleList(value){
 showAll=value;
 one('#other-list').hidden=!value;
 one('#expand').setAttribute('aria-expanded',String(value));
 one('#expand').textContent=value?i('仅看一作与共一','Show first & co-first only'):i('查看全部 '+works.length+' 项成果','View all '+works.length+' works');
 all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.filter==='all')===value)));
}
function loadText(){
 document.title=i('张天翊 · Tianyi Zhang | 清华大学','Tianyi Zhang · 张天翊 | Tsinghua University');
 one('meta[name="description"]').content=i('张天翊，清华大学刘磊课题组生物学博士生。研究方向为化学生物学、蛋白质设计、分子胶建模与 AI 药物研发。','Tianyi Zhang, PhD student in Biology at Tsinghua University. Chemical biology, protein design, molecular glues and AI for drug discovery.');
 const label=(s,t)=>{one(s).setAttribute('aria-label',t);one(s).title=t};
 label('#language',i('Switch to English','切换至中文'));
 label('#hamburger',i('导航菜单','Navigation menu'));
 label('#close-modal',i('关闭','Close'));
 label('.cv',i('下载英文简历 (PDF)','Download CV (PDF)'));
 one('#filters').setAttribute('aria-label',i('按作者身份筛选','Filter by authorship'));
 one('#filters').setAttribute('role','group');
 one('.total').textContent=works.length;
 one('#feature-list').innerHTML=selected.map(paper).join('');
 one('#other-list').innerHTML='<h3 class="separator">'+i('合作论文与技术报告','Collaborations & technical reports')+'</h3>'+other.map(paper).join('');
 toggleList(showAll);themeButton();
}
function themeButton(){
 const dark=root.dataset.theme==='dark';
 one('#theme').innerHTML=icon(dark?'sun':'moon');
 one('#theme').title=dark?i('切换浅色模式','Switch to light mode'):i('切换深色模式','Switch to dark mode');
 one('#theme').setAttribute('aria-label',one('#theme').title);
 one('meta[name=theme-color]').content=dark?'#101824':'#ffffff';
}
function figure(p,n=0){
 const view=p.views[n];
 const options=p.views.length<2?'':'<div class="views">'+p.views.map((v,k)=>'<button data-view="'+k+'" aria-pressed="'+(k===n)+'">'+i(v[1],v[2])+'</button>').join('')+'</div>';
 const cap=n===0?loc(p.caption):p.id==='tsea'?i('图 2 中的原始蛋白质与配体复合物，橙色为配体。','The original protein–ligand complex from Figure 2. The ligand is shown in orange.'):i('蓝色为 BAP1，绿色为 ASXL1，另外两条色带为泛素。','BAP1 is blue, ASXL1 is green, and the remaining two ribbons represent ubiquitin.');
 inner.innerHTML='<h3 id="detail-heading">'+loc(p.description)+'</h3><div class="plate '+p.id+'"><img alt="'+cap+'" src="assets/'+view[0]+'.webp"></div>'+options+'<p class="caption">'+cap+'</p><div class="actions">'+
 (p.pdb?link('https://www.rcsb.org/structure/'+p.pdb,icon('globe')+'PDB '+p.pdb):'')+
 (source(p)?link(source(p),icon('book')+(p.source||i('论文原文','Paper'))):'')+'</div>';
 all('[data-view]').forEach(b=>b.onclick=()=>{const idx=+b.dataset.view;figure(p,idx);one('[data-view="'+idx+'"]').focus({preventScroll:true})});
}
function bibtex(p){
 const conf=p.id==='chiral'||p.id==='cpsea',report=p.id==='anew';
 const a=p.authors.split(', ').map(a=>a==='Anew Labs Team'?'{Anew Labs Team}':a.split(' ').reverse().join(', '));
 const fields={title:'{'+p.title+'}',author:a.join(' and ')};
 if(conf)fields.booktitle=p.id==='chiral'?'Proceedings of the 43rd International Conference on Machine Learning':'Advances in Neural Information Processing Systems';
 else fields.journal=report?'bioRxiv':p.venue;
 fields.year=p.year;
 if(p.vol)fields.volume=p.vol;
 if(p.pages)fields.pages=p.pages.replace('–','--');
 if(p.doi)fields.doi=p.doi;
 fields.url=source(p);
 return '@'+(conf?'inproceedings':'article')+'{'+(report?'anew':p.authors.split(', ')[0].split(' ').pop().toLowerCase())+p.year+p.id+',\n'+
 Object.entries(fields).map(([key,value])=>'  '+key+' = {'+value+'}').join(',\n')+'\n}';
}
function citation(p){
 const code=bibtex(p);
 inner.innerHTML='<h3 id="detail-heading">'+p.title+'</h3>'+info(p)+authorLine(p)+(p.equal?'<p class="authors">'+i('* 共同第一作者','* Equal contribution')+'</p>':'')+
 '<pre tabindex="0">'+escapeHTML(code)+'</pre><div class="actions"><button class="action copy-btn">'+icon('copy')+'<span aria-live="polite">'+i('复制 BibTeX','Copy BibTeX')+'</span></button>'+link(source(p),icon('book')+i('查看原文','Open paper'))+'</div>';
 const copy=one('.copy-btn');
 copy.onclick=async()=>{
  let success=false;
  try{await navigator.clipboard.writeText(code);success=true}catch{
   const range=document.createRange();range.selectNodeContents(inner.querySelector('pre'));
   const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
   try{success=document.execCommand('copy')}catch{}
   if(success)sel.removeAllRanges();
  }
  copy.querySelector('span').textContent=success?i('已复制','Copied'):i('已选中，请手动复制','Selected for manual copy');
 };
}
function menu(open){
 nav.classList.toggle('open',open);
 one('#hamburger').setAttribute('aria-expanded',String(open));
 one('#hamburger').innerHTML=icon(open?'close':'menu');
}
function markSection(){
 let id='about';
 for(const s of ['publications','experience'])if(one('#'+s).getBoundingClientRect().top<=Math.max(115,innerHeight*.2))id=s;
 if(window.innerHeight+scrollY>=root.scrollHeight-4)id='experience';
 all('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
one('#hamburger').onclick=()=>menu(!nav.classList.contains('open'));
one('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';storeSetting('theme',root.dataset.theme);themeButton()};
one('#language').onclick=()=>{
 const anchor=[...all('main section,main article')].reverse().find(x=>x.getBoundingClientRect().top<=120);
 const offset=anchor?.getBoundingClientRect().top;
 root.lang=i('en','zh-CN');storeSetting('lang',root.lang);
 try{const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',root.lang==='en'?'en':'zh');history.replaceState(null,'',u)}}catch{}
 loadText();
 if(anchor?.id&&scrollY>100)scrollBy({top:one('#'+anchor.id).getBoundingClientRect().top-offset,behavior:'instant'});
 markSection();
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-figure],[data-citation]');
 if(nav.classList.contains('open')&&!e.composedPath().includes(one('#hamburger')))menu(false);
 if(btn){
  const p=works.find(p=>p.id===(btn.dataset.figure||btn.dataset.citation));
  btn.dataset.figure?figure(p):citation(p);
  dialog.showModal();dialog.scrollTop=0;
 }
});
one('#close-modal').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const box=dialog.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
});
all('[data-filter]').forEach(b=>b.addEventListener('click',()=>toggleList(b.dataset.filter==='all')));
one('#expand').onclick=()=>{
 toggleList(!showAll);
 one(showAll?'#other-list':'#publications').scrollIntoView({block:'start'});
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);one('#hamburger').focus()}});
window.addEventListener('scroll',markSection,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>740&&nav.classList.contains('open'))menu(false);markSection()});
loadText();markSection();
if(other.some(p=>location.hash==='#'+p.id))toggleList(true);
