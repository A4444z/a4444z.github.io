// Page and link counts go directly to the registered site. Only the
// public map needs a build-time list of countries and regions.
(() => {
  'use strict';
  const regions = [];
  const codes = [...new Set(regions)].filter(code => Object.hasOwn(regionPoints, code));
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
  if(location.origin !== 'https://a4444z.github.io') return;
  const privacy = one('.analytics-info');
  privacy.hidden = false;
  const query = new URLSearchParams(location.search);
  function report(zh,en) {
    if(query.get('analytics')!=='check') return;
    let line = one('#analytics-check');
    if(!line) {
      line = document.createElement('p');
      line.className = 'wrap';
      line.id = 'analytics-check';
      line.setAttribute('role','status');
      line.style.cssText = 'padding-bottom:24px;color:var(--muted);font-size:.9rem';
      privacy.parentElement.after(line);
    }
    line.textContent = i('统计检查 · '+zh,'Analytics check · '+en);
  }
  if(window.top !== window || navigator.webdriver || query.get('preview')==='1')
    return report('已跳过预览或自动化访问','Preview or automated visit excluded');
  if(navigator.globalPrivacyControl || navigator.doNotTrack==='1')
    return report('已遵循浏览器的隐私偏好，未发送统计','Skipped in accordance with your browser privacy preferences');
  try {if(localStorage.getItem('skipgc')==='t') return report('此浏览器已退出统计','This browser has opted out')} catch {}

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
    const failed = () => report('请求未送达，请检查网络或内容拦截设置','Request failed. Check your network or content blocker.');
    try {
      report('正在向 GoatCounter 发送请求','Sending request to GoatCounter');
      fetch(endpoint+'?'+q, {method:'GET',credentials:'omit',referrerPolicy:'strict-origin',
        mode:'cors',keepalive:true}).then(response=>{
        if(response.status===200) report('GoatCounter 已响应 · '+path,'GoatCounter responded · '+path);
        else report('服务返回 HTTP '+response.status,'Service returned HTTP '+response.status);
      }).catch(failed);
    } catch {failed()}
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
