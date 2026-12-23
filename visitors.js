// The build inserts only country/region codes from the private dashboard.
// null means no verified site. An empty list means connected, with no visits yet.
(() => {
  'use strict';
  const regions = null;
  const codes = [...new Set(regions || [])].filter(code => Object.hasOwn(regionPoints, code));
  const atlas = one('.atlas'), label = one('#map-label'), dots = new Map();
  const details = one('#region-details');
  const position = code => {
    const [x,y] = regionPoints[code];
    return [100*x/720,100*y/300];
  };
  let names = new Map(), active = null;
  function highlight(code) {
    if(active) dots.get(active).classList.remove('active');
    active = code;
    label.hidden = !active;
    if(!active) return;
    const [x,y] = position(code);
    dots.get(active).classList.add('active');
    label.textContent = names.get(code);
    const edge = Math.min(50, label.offsetWidth * 50 / atlas.clientWidth);
    label.style.left = Math.min(100-edge,Math.max(edge,x))+'%';
    label.style.top = y+'%';
  }
  function pin(code) {
    const dot = document.createElement('span');
    const [x,y] = position(code);
    dot.className = 'map-dot';
    dot.style.left = x+'%';
    dot.style.top = y+'%';
    dot.onpointerenter = e => {if(e.pointerType==='mouse') highlight(code)};
    dot.onpointerleave = e => {if(e.pointerType==='mouse') highlight(null)};
    dot.onclick = () => highlight(code);
    dots.set(code,dot);
    one('#pins').append(dot);
  }
  function translateMap() {
    if(!codes.length) return;
    highlight(null);
    const language = root.lang;
    const display = typeof Intl.DisplayNames==='function'
      ? new Intl.DisplayNames([language],{type:'region'}) : null;
    names = new Map(codes.map(code=>[code,display?.of(code)||code]));
    const count = codes.length;
    one('#region-count').textContent = i('查看 '+count+' 个国家和地区',count===1?'View 1 country or region':'View '+count+' countries and regions');
    const list = one('#region-list');
    list.replaceChildren();
    for(const [code,name] of [...names].sort((a,b)=>a[1].localeCompare(b[1],language))) {
      const item = document.createElement('button');
      item.type = 'button';
      item.textContent = name;
      item.onfocus = item.onpointerenter = item.onclick = () => highlight(code);
      item.onblur = item.onpointerleave = () => highlight(null);
      list.append(item);
    }
    details.hidden = false;
  }
  if(codes.length) {
    codes.forEach(pin);
    translateMap();
    one('#language').addEventListener('click',translateMap);
    details.ontoggle = () => highlight(null);
    document.addEventListener('click',e=>{
      if(!e.target.closest('.map-dot,#region-list button')) highlight(null);
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape') highlight(null)});
  }
  if(!Array.isArray(regions)) return;
  one('.analytics-info').hidden = false;
  if(location.origin !== 'https://a4444z.github.io' || window.top !== window ||
     navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack==='1' ||
     new URLSearchParams(location.search).get('preview')==='1') return;
  try {if(localStorage.getItem('skipgc')==='t') return} catch {}

  // GoatCounter's browser /count interface. Never report page queries, anchor
  // fragments, email addresses, or the paths of referring websites.
  const endpoint = 'https://a4444z.goatcounter.com/count';
  function record(path,title,event=false) {
    const q = new URLSearchParams({p:path,t:title,rnd:Math.random().toString(36).slice(2,10)});
    if(event) {
      q.set('e','true');
      q.set('ns','true');
    } else {
      try {
        const origin = new URL(document.referrer).origin;
        if(/^https?:\/\//.test(origin) && origin!==location.origin) q.set('r',origin+'/');
      } catch {}
    }
    // Navigation, downloads and external links never wait for analytics.
    try {
      fetch(endpoint+'?'+q, {method:'GET',credentials:'omit',referrerPolicy:'strict-origin',
        cache:'no-store',mode:'no-cors',keepalive:true}).catch(()=>{});
    } catch {}
  }
  const opened = () => record('/','Tianyi Zhang · Academic homepage');
  if(document.prerendering) document.addEventListener('prerenderingchange',opened,{once:true});
  else opened();

  const paperLinks = new Map(works.filter(p=>source(p)).map(p=>[source(p),p]));
  // A delegated handler covers both languages, the full list and figure dialogs.
  function track(e) {
    if(e.defaultPrevented || (e.type==='auxclick' ? e.button!==1 : e.button!==0)) return;
    const a = e.target.closest('a[href]');
    if(!a) return;
    const paper = paperLinks.get(a.getAttribute('href'));
    if(paper) return record('paper-'+paper.id,paper.title,true);
    if(a.matches('a.cv')) return record('cv-download','CV · Download link',true);
    if(a.closest('#links')) {
      if(a.hostname==='www.liulab-tsinghua.com') record('friend-liulab','Friends · Lei Liu Group',true);
      if(a.hostname==='yzy010418.github.io') record('friend-ziyi-yang','Friends · Ziyi Yang',true);
    }
  }
  document.addEventListener('click',track);
  document.addEventListener('auxclick',track);
})();
