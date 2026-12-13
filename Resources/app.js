'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const doc=document.documentElement,body=document.body,src=$('#source'),article=$('article'),preview=$('#preview'),menu=$('#menu');
const bridge=(op,args={})=>window.webkit?.messageHandlers?.lito?.postMessage({op,...args});
const paths={
  book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
  pen:'M4 16 16.8 3.2a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L8 20l-5 1z M14.5 5.5l4 4',
  split:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2 M12 4v16',
  folder:'M2 8V6a2 2 0 0 1 2-2h5l2 2h8a2 2 0 0 1 2 2v1M2 8v10a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2l1-8H6L4 18',
  outline:'M9 5h12M9 12h12M9 19h12 M3 5h1M3 12h1M3 19h1',
  clock:'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18M12 7v5l3 2',
  plane:'M3 10 21 3l-5 18-5-7-8-4z M11 14 21 3 M11 14l-1 5 3-2',
  md:'M3 18V6l5 7 5-7v12M19 6v11m-3-3 3 4 3-4',
  search:'M10.5 3.5a7 7 0 1 1 0 14 7 7 0 1 1 0-14M16 16l5 5',
  down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',x:'M6 6l12 12M6 18 18 6',
  more:'M5 12h.2M12 12h.2M19 12h.2',
  copy:'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2',
  b:'M6 12h8a4 4 0 1 0 0-8H6v16h9a4 4 0 1 0 0-8z',
  i:'M10 4h9M5 20h9M14.5 4l-5 16',
  u:'M6 4v7a6 6 0 0 0 12 0V4M5 21h14',
  strike:'M18 7c-1-5-12-5-12 0 0 3 4 4 6 5 4 1 6 2 6 5 0 5-11 5-12 0M3 12h18',
  hide:'M3 3l18 18M9 5a12 12 0 0 1 13 7l-3 4M6 6a17 17 0 0 0-4 6q5 9 15 6 M10 10a3 3 0 0 0 4 4',
  quote:'M4 6h6v7q0 5-5 6q3-2 3-6H4zM14 6h6v7q0 5-5 6q3-2 3-6h-4z',
  code:'M7 8l-5 4 5 4M17 8l5 4-5 4M14 4l-4 16',
  link:'M10 14l4-4M8 11l-3 3a4 4 0 0 0 6 6l4-4M16 13l4-4a4 4 0 0 0-6-6l-4 4',
  table:'M3 4h18v16H3zM3 10h18M3 15h18M12 10v10',
  task:'M4 4h16v16H4z M8 12l3 3 6-7',
  save:'M5 4h12l4 4v12H3V4zM7 4v6h9V4M8 20v-6h8v6'
};
const icon=k=>k==='md'?'<svg aria-hidden="true" viewBox="0 0 40 24"><path fill="currentColor" d="M1 21V3h5l5 8 5-8h5v18h-5V11l-5 7-5-7v10z"/><path fill="var(--brand)" d="M29 3h6v10h5v3h-3v3h-3v3h-4v-3h-3v-3h-3v-3h5z"/></svg>':'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(k==='more'?3.5:k==='b'?2.8:1.75)+'"><path d="'+paths[k]+'"/></svg>';
$$('[data-icon]').forEach(n=>{n.insertAdjacentHTML('afterbegin',icon(n.dataset.icon)); if(n.title)n.setAttribute('aria-label',n.title)});
const formats={md:['Markdown',0],post:['post',4096],caption:['caption',1024],article:['article',32768]};
let view='read',kind='md',style={font:17,theme:'system',wide:false,spell:false},model={},timer,toastTimer,anchor,ready=false,welcome=false,version=0,dirty=false;
let activeFind=-1,found=[],savedPos=0;
function notify(s){clearTimeout(toastTimer);$('#toast').textContent=s;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,2400)}
function hideMenu(){menu.hidden=true;anchor?.removeAttribute('aria-expanded');anchor=null}
function popup(btn,items){
  if(anchor===btn)return hideMenu();
  hideMenu();anchor=btn;btn.setAttribute('aria-expanded','true');
  menu.replaceChildren();menu.scrollTop=0;
  for(const item of items) {
    if(!item){menu.append(document.createElement('hr'));continue}
    const [label,action,note,checked]=item,b=document.createElement('button');b.setAttribute('role','menuitem');
    if(checked!==undefined){const tick=document.createElement('b');tick.textContent=checked?'✓':'';b.append(tick)}
    b.append(label);
    if(note){const small=document.createElement('small');small.textContent=note;b.append(small)}
    b.onclick=()=>{hideMenu();action()};menu.append(b);
  }
  menu.hidden=false;menu.scrollTop=0;
  const r=btn.getBoundingClientRect();
  menu.style.left=Math.max(7,Math.min(r.x,innerWidth-menu.offsetWidth-8))+'px';
  menu.style.top=Math.min(r.bottom+5,innerHeight-menu.offsetHeight-5)+'px';
}
document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&!anchor?.contains(e.target))hideMenu()});
window.addEventListener('resize',hideMenu);
window.addEventListener('blur',hideMenu);
function settings(changes,save=true){
  Object.assign(style,changes);style.font=Math.max(12,Math.min(28,style.font));
  doc.style.setProperty('--font',style.font+'px');doc.style.setProperty('--edit',(style.font-2)+'px');
  doc.style.setProperty('--col',style.wide?'990px':'744px');doc.dataset.theme=style.theme;
  src.spellcheck=style.spell;
  if(save)bridge('style',{style});
}
const num=n=>n.toLocaleString(uiLocale);
function render(){
  clearTimeout(timer);timer=null;version++;
  let o;
  try{o=Lito.compile(src.value,kind)}catch(e){
    o={html:'<pre>'+Lito.esc(src.value)+'</pre>',plain:src.value,images:[],toc:[],notices:[T('parseError')],runs:[],failed:true};
  }
  model=o;
  const count=Lito.stats(o.plain),cap=formats[kind][1],left=cap-count.chars;
  $('#chars').textContent=num(count.chars);$('#solid').textContent=num(count.solid);
  $('#minutes').textContent=(!count.words?'0':count.words<200?'< 1':'≈ '+num(count.minutes))+' '+T('minute');
  $('#metrics').title=T('metrics',num(count.words));
  $('#limit').textContent=num(count.chars)+' / '+num(cap);
  $('#limit').className=left<0?'over':left<cap*.1?'near':'';
  $('#limit').title=left<0?T('over',num(-left)):T('left',num(left));
  if(cap&&left<0)o.notices.unshift(T('over',num(-left)));
  $('#info').className=cap&&left<0?'over':'';
  $('#info').textContent=o.notices.join(' ');$('#info').hidden=!o.notices.length;
  fitHeader();
  const pos=preview.scrollTop;
  article.innerHTML=o.html;
  for(const n of $$('article [data-image]'))bridge('image',{file:o.images[Number(n.dataset.image)],index:Number(n.dataset.image),version});
  preview.scrollTop=pos;
  const used=new Set();
  for(const h of o.toc){
    const base=h.title.toLowerCase().trim().replace(/[^\p{L}\d _-]/gu,'').replace(/\s/g,'-');
    h.slug=base;
    for(let i=1;used.has(h.slug);i++)h.slug=base+'-'+i;
    used.add(h.slug);
  }
  if(!$('aside').hidden)contents();
  if(!$('#findbar').hidden)match(false);
}
function imageReady(v,i,data){
  if(v!==version||!/^data:image\/(jpeg|gif|png|webp);base64,/.test(data))return;
  const n=article.querySelector('[data-image="'+i+'"]');if(!n)return;
  const img=new Image();img.alt=n.textContent;img.src=data;n.replaceWith(img);
}
function contents(){
  const nav=$('nav');nav.replaceChildren();
  if(!model.toc.length||kind==='post'||kind==='caption'){nav.innerHTML='<p>'+Lito.esc(T('noHeadings'))+'</p>';return}
  for(const h of model.toc){
    const b=document.createElement('button');b.style.paddingLeft=(12+Math.min(4,h.level-1)*12)+'px';
    b.textContent=b.title=h.title;
    b.onclick=()=>{if(view==='edit')setView('read');$('#'+h.id)?.scrollIntoView({block:'start'});markHeading()};
    nav.append(b);
  }
  markHeading();
}
function markHeading(){
  if($('aside').hidden)return;
  let index=0;
  const top=preview.getBoundingClientRect().top+55;
  for(const [i,h] of model.toc.entries()){if(($('#'+h.id)?.getBoundingClientRect().top||0)>top)break;index=i}
  $$('nav button').forEach((b,i)=>b.classList.toggle('on',i===index));
}
preview.addEventListener('scroll',markHeading,{passive:true});
function outline(){if(kind==='post'||kind==='caption')return;const a=$('aside');a.hidden=!a.hidden;$('#outline').classList.toggle('on',!a.hidden);if(!a.hidden)contents()}
function dismiss(){welcome=false;$('#start').hidden=true;src.placeholder=T('write')}
function setView(next,focus=true){
  const before=view;
  if(next!=='edit')dismiss();
  if(timer)render();
  if(view!=='read')savedPos=src.scrollTop/(src.scrollHeight-src.clientHeight||1);
  else savedPos=preview.scrollTop/(preview.scrollHeight-preview.clientHeight||1);
  body.dataset.view=view=next;
  $$('#views button').forEach(b=>{b.classList.toggle('on',b.dataset.view===view);b.setAttribute('aria-pressed',String(b.dataset.view===view))});
  if(before!==view){
    if(before==='read')src.scrollTop=savedPos*(src.scrollHeight-src.clientHeight);
    if(before==='edit')preview.scrollTop=savedPos*(preview.scrollHeight-preview.clientHeight);
  }
  if(focus)(view==='read'?preview:src).focus({preventScroll:true});
  if(!$('#findbar').hidden)match(false);
}
function setKind(k,initial=false){
  if(!formats[k])k='md';
  kind=body.dataset.kind=k;
  $('#kind').innerHTML=icon(k==='md'?'md':'plane')+(k==='md'?'Markdown':T(k))+icon('down');
  $('#copy').innerHTML=icon('copy')+(k==='article'?'Rich Markdown':T('copy'));
  $('#copy').title=k==='article'?T('copyRich'):T('copyDesktop')+'  ⌘⇧C';
  $('#outline').hidden=['post','caption'].includes(k);
  if($('#outline').hidden){$('aside').hidden=true;$('#outline').classList.remove('on')}
  tools();
  if(!initial){
    dismiss();bridge('mode',{kind});
    if(k!=='md')setView('split');
    render();
  }
}
function init(data){
  setLocale(data.locale||'ru',data.choice||'auto',false);
  src.value=data.text;settings(data.style||{},false);
  setKind(data.kind,true);
  welcome=data.fresh && kind==='md' && !src.value;
  $('#start').hidden=!welcome;src.placeholder=welcome?'':T('write');
  render();setView(kind!=='md'?'split':(data.fresh||!src.value)?'edit':'read',false);
  if(view!=='read')src.focus();
  ready=true;
}
src.addEventListener('input',()=>{
  dismiss();dirty=true;
  bridge('changed',{text:src.value});
  clearTimeout(timer);timer=setTimeout(()=>{timer=null;render();syncScroll()},src.value.length>150000?240:65);
});
src.addEventListener('pointerdown',dismiss);
src.addEventListener('scroll',syncScroll,{passive:true});
function syncScroll(){
  if(view!=='split'||document.activeElement!==src)return;
  const a=src.scrollHeight-src.clientHeight;if(a<1)return;
  preview.scrollTop=(preview.scrollHeight-preview.clientHeight)*(src.scrollTop/a);
}
$('#divider').onpointerdown=e=>{
  const d=e.currentTarget,rect=$('#workspace').getBoundingClientRect();
  d.setPointerCapture(e.pointerId);
  d.onpointermove=ev=>doc.style.setProperty('--left',Math.min(72,Math.max(28,100*(ev.clientX-rect.x)/rect.width))+'%');
  d.onlostpointercapture=()=>{d.onpointermove=null};
};
$('#divider').ondblclick=()=>doc.style.setProperty('--left','50%');
article.onclick=e=>{
  const sp=e.target.closest('tg-spoiler');
  if(sp&&!sp.classList.contains('revealed')){e.preventDefault();sp.classList.add('revealed');return}
  const link=e.target.closest('a');
  if(!link){if(sp)sp.classList.remove('revealed');return}
  e.preventDefault();const url=link.dataset.url;
  if(url.startsWith('#')){
    let slug=url.slice(1);try{slug=decodeURIComponent(slug)}catch{}
    const h=model.toc.find(x=>x.slug===slug||x.id===slug);if(h)$('#'+h.id)?.scrollIntoView();
  } else bridge('link',{url});
};
article.ondblclick=e=>{
  if(e.target.closest('a,tg-spoiler,summary'))return;
  const section=e.target.closest('section'),selection=window.getSelection().toString();
  const base=Number(section?.dataset.offset||0);
  let p=selection?src.value.indexOf(selection,base):base;
  if(p<0)p=base;
  if(view==='read')setView('edit');
  selectSource(p,p+selection.length);
};
function selectSource(a,b){
  src.focus({preventScroll:true});src.setSelectionRange(a,b);
  const css=getComputedStyle(src), width=src.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);
  const mirror=document.createElement('div');
  Object.assign(mirror.style,{position:'fixed',visibility:'hidden',whiteSpace:'pre-wrap',overflowWrap:'anywhere',fontFamily:css.fontFamily,fontSize:css.fontSize,lineHeight:css.lineHeight,letterSpacing:css.letterSpacing,width:width+'px',tabSize:4});
  mirror.textContent=src.value.slice(0,a)+'|';body.append(mirror);src.scrollTop=mirror.offsetHeight-src.clientHeight*.38;mirror.remove();
}
function replace(a,b,text,x=a+text.length,y=x){
  dismiss();src.focus({preventScroll:true});src.setSelectionRange(a,b);
  const old=src.value;
  if(!document.execCommand('insertText',false,text)&&src.value===old){
    src.setRangeText(text,a,b,'end');src.dispatchEvent(new Event('input'));
  }
  src.setSelectionRange(x,y);
}
function wrap(l,r=l,sample=T('placeholder')){
  let a=src.selectionStart,b=src.selectionEnd;const str=src.value;
  while(a<b&&/\s/.test(str[a]))a++;
  while(b>a&&/\s/.test(str[b-1]))b--;
  if(a>=l.length&&str.slice(a-l.length,a)===l&&str.slice(b,b+r.length)===r)
    return replace(a-l.length,b+r.length,str.slice(a,b),a-l.length,b-l.length);
  const text=str.slice(a,b)||sample;
  replace(a,b,l+text+r,a+l.length,a+l.length+text.length);
}
function lines(prefix){
  const s=src.value,p=src.selectionStart,q=src.selectionEnd;
  const a=p?s.lastIndexOf('\n',p-1)+1:0, end=s.indexOf('\n',q>p?q-1:q),b=end===-1?s.length:end;
  const list=s.slice(a,b).split('\n'),remove=list.every(l=>l.startsWith(prefix));
  const result=list.map((l,i)=>remove?l.slice(prefix.length):(prefix==='1. '?(i+1)+'. ':prefix)+(/^#+ /.test(prefix)?l.replace(/^#{1,6}\s/,''):l)).join('\n');
  replace(a,b,result,a+(p===q?result.length:0),a+result.length);
}
function dialog(title,fields,onOK){
  const m=$('#modal'),f=$('#fields');
  $('dialog h2').dataset.label=title;$('dialog h2').textContent=T(title);f.replaceChildren();
  const inputs=fields.map(([name,value,type='text'])=>{
    const row=document.createElement('label'),input=document.createElement('input');const caption=document.createElement('span');
    caption.dataset.label=name;caption.textContent=T(name);row.append(caption);input.type=type;
    input.required=true;input.value=value;row.append(input);f.append(row);return input;
  });
  $('#dialogForm').onsubmit=e=>{e.preventDefault();m.close();onOK(...inputs.map(i=>i.value))};
  $('#cancel').onclick=()=>m.close();m.showModal();inputs[0].focus();inputs[0].select();
}
function action(k){
  if(view==='read')setView('split');
  dismiss();
  const a=src.selectionStart,b=src.selectionEnd,sel=src.value.slice(a,b);
  const surrounds={b:['**'],i:['_'],strike:['~~'],hide:['||'],u:['<u>','</u>'],code:['`','`',T('codeExample')],mark:['==']};
  const prefixes={h1:'# ',h2:'## ',h3:'### ',quote:'> ',fold:'>! ',list:'- ',task:'- [ ] ',ol:'1. '};
  if(surrounds[k])return wrap(...surrounds[k]);
  if(prefixes[k])return lines(prefixes[k]);
  if(k==='pre')return wrap((a&&src.value[a-1]!=='\n'?'\n':'')+'```\n','\n```\n',T('codeExample'));
  if(k==='link'||k==='image'){
    const image=k==='image';
    dialog(image?'insertImage':'insertLink',[[image?'desc':'text',sel||(image?T('photo'):T('link'))],[image?'imagePath':'address',image?'photo.jpg':'https://']],(s,url)=>{
      replace(a,b,(image?'!':'')+'['+s.replace(/\]/g,'\\]')+']('+url.trim().replace(/ /g,'%20').replace(/[()]/g,c=>c==='('? '%28':'%29')+')');
    });return;
  }
  if(k==='date'){
    const now=new Date();const local=new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,16);
    dialog('dateTime', [['localDate',local,'datetime-local']],s=>{
      const d=new Date(s);replace(a,b,'!['+(sel||d.toLocaleString(uiLocale,{dateStyle:'medium',timeStyle:'short'}))+'](tg://time?unix='+Math.floor(+d/1000)+'&format=dt)');
    });return;
  }
  if(k==='table')replace(a,b,(a?'\n\n':'')+'| '+T('name')+' | '+T('value')+' |\n| --- | --- |\n| '+T('row')+' | '+T('text')+' |\n\n');
  if(k==='hr')replace(a,b,'\n\n---\n\n');
}
function tools(){
  const f=$('#format'),regular=kind==='post'||kind==='caption';
  f.replaceChildren();
  let config=[['b',T('bold')+'  ⌘B'],['i',T('italic')+'  ⌘I'],['u',T('underline')+'  ⌘U'],['strike',T('strike')],...(kind==='md'?[]:[['hide',T('spoiler')]]),null,['link',T('link')+'  ⌘K'],['quote',T('quote')],['code',T('code')]];
  if(!regular)config=[['h1',T('h1'),'H1'],['h2',T('h2'),'H2'],null,...config,['list',T('list'),'outline'],['task',T('task')],['table',T('table')]];
  config.push(['extra',T('extra'),'more']);
  for(const c of config) {
    if(!c){const line=document.createElement('i');line.className='line';f.append(line);continue}
    const [key,title,sym]=c,b=document.createElement('button');
    b.title=title;b.setAttribute('aria-label',title);b.dataset.action=key;
    b.innerHTML=paths[sym||key]?icon(sym||key):sym;
    b.onmousedown=e=>e.preventDefault();
    b.onclick=()=>{
      if(key!=='extra')return action(key);
      const extras=[[T('pre'),'pre'],[T('bullets'),'list'],[T('numbers'),'ol']];
      if(!regular)extras.push([T('h3'),'h3'],[T('rule'),'hr'],[T('image'),'image'],[T('mark'),'mark']);
      if(regular)extras.push([T('fold'),'fold']);
      if(kind!=='md')extras.push([T('dateTime'),'date']);
      popup(b,extras.map(([name,k])=>[name,()=>action(k)]));
    };
    f.append(b);
  }
}

function copy(type){
  render();
  if(!src.value)return notify(T('emptyDoc'));
  if(model.failed&&type!=='source')return notify(T('check'));
  let text=model.plain,html,tags;
  if(type==='html'||type==='v2')text=Lito.encode(model.runs,type);
  if(type==='source')text=src.value;
  if(type==='telegram'){
    html=Lito.encode(model.runs,'html');tags=Lito.clipboardTags(model.runs);
    if(!text.trim())return notify(T('emptyPost'));
  }
  bridge('copy',{text,html:html||'',tags:tags||[],type});
}
function copyMain(){copy(kind==='article'?'source':kind==='md'?'plain':'telegram')}
$('#copy').onclick=copyMain;
$('#options').onclick=()=>{
  const items=kind==='article'?[['Rich Markdown',()=>copy('source'),'Bot API']]:
  [[T('desktop'),()=>copy('telegram'),'⇧⌘C'],['HTML',()=>copy('html'),'Bot API'],['MarkdownV2',()=>copy('v2'),'Bot API']];
  popup($('#options'),[...items,null,[T('plain'),()=>copy('plain')]]);
};
$('#kind').onclick=()=>{
  popup($('#kind'),[['Markdown',()=>setKind('md'),T('document'),kind==='md'],null,
  [T('tgPost'),()=>setKind('post'),num(4096),kind==='post'],[T('tgCaption'),()=>setKind('caption'),num(1024),kind==='caption'],[T('tgArticle'),()=>setKind('article'),'Premium',kind==='article']]);
};
$('#more').onclick=()=>popup($('#more'),[
  [T('save'),()=>bridge('save'),'⌘S'],[T('saveAs'),()=>bridge('saveAs'),'⇧⌘S'],
  [T('copyPlain'),()=>copy('plain')],null,
  [T('bigger'),()=>command('bigger'),'⌘+'],[T('smaller'),()=>command('smaller'),'⌘−'],
  [T('language'),chooseLanguage,languageNames[uiLocale]+'  ›'],
  [T('wide'),()=>settings({wide:!style.wide}),null,style.wide],
  [T('spell'),()=>settings({spell:!style.spell}),null,style.spell],null,
  ...[['system',T('systemTheme')],['light',T('light')],['dark',T('dark')]].map(([key,title])=>[title,()=>settings({theme:key}),null,style.theme===key]),
  null,[T('guide'),()=>bridge('guide')],[T('defaultShort'),()=>bridge('default')]
]);
$('#open').onclick=$('#pick').onclick=()=>bridge('open');
$('#limit').onclick=()=>notify($('#limit').title);
$('#startPost').onclick=()=>setKind('post');
$('#outline').onclick=outline;
$$('#views button').forEach(b=>b.onclick=()=>setView(b.dataset.view));
function match(jump=true){
  const q=$('#query').value.toLowerCase();
  found=[];activeFind=-1;
  if(q) {
    const search=(s,node)=>{
      s=s.toLowerCase();let n=0;
      while((n=s.indexOf(q,n))>=0&&found.length<10000){found.push({node,n,len:q.length});n+=q.length}
    };
    if(view!=='read')search(src.value,null);
    else {
      const walker=document.createTreeWalker(article,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()&&found.length<10000)search(walker.currentNode.data,walker.currentNode);
    }
  }
  $('#matches').textContent=q?T('matches',num(found.length)):'';
  if(jump&&found.length)go(1);
}
function go(by) {
  if(!found.length)return;
  activeFind=activeFind<0?(by>0?0:found.length-1):(activeFind+by+found.length)%found.length;
  const {node,n,len}=found[activeFind];$('#matches').textContent=(activeFind+1)+' / '+found.length;
  if(node){
    const r=document.createRange();r.setStart(node,n);r.setEnd(node,n+len);
    const sel=getSelection();sel.removeAllRanges();sel.addRange(r);
    const rect=r.getBoundingClientRect();preview.scrollTop+=rect.y-preview.getBoundingClientRect().y-preview.clientHeight/2;
  } else {
    selectSource(n,n+len);$('#query').focus({preventScroll:true});
  }
}
function find(){ $('#findbar').hidden=false;$('#query').focus();$('#query').select();match() }
function closeFind(){ $('#findbar').hidden=true;(view==='read'?preview:src).focus({preventScroll:true}) }
$('#query').oninput=()=>match();$('#query').onkeydown=e=>{if(!e.isComposing&&e.keyCode!==229&&e.key==='Enter'){go(e.shiftKey?-1:1);e.preventDefault()}};
$('#search').onclick=find;$('#endFind').onclick=closeFind;$('#next').onclick=()=>go(1);$('#prev').onclick=()=>go(-1);
function command(k){
  if($('#modal').open)return;
  if(['edit','read','split'].includes(k))return setView(k);
  if(k==='find')return find();
  if(k==='next'||k==='prev')return $('#findbar').hidden?find():go(k==='next'?1:-1);
  if(k==='outline')return outline();
  if(k==='export')return copyMain();
  if(k==='bigger'||k==='smaller'||k==='reset')return settings({font:k==='reset'?17:style.font+(k==='bigger'?1:-1)});
  if(k==='toggle')return setView(view==='read'?'edit':'read');
  if(k==='telegram')return setKind('post');
  if(k==='undo'||k==='redo'){if(view==='read')setView('edit');document.execCommand(k);return}
  action(k);
}
document.addEventListener('keydown',e=>{
  // Escape and Enter belong to the input method while a candidate is being composed.
  if(e.isComposing||e.keyCode===229||$('#modal').open)return;
  if(e.key==='Escape'){
    if(!menu.hidden)hideMenu();
    else if(!$('#findbar').hidden)closeFind();
    else if(!$('aside').hidden)outline();
    else if(view!=='read')setView('read');
    e.preventDefault();return;
  }
  if(!menu.hidden && ['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();
    const items=$$('#menu button'),idx=items.indexOf(document.activeElement);
    items[(idx+items.length+(e.key==='ArrowDown'?1:-1))%items.length].focus();return;
  }
  if(e.metaKey&&!e.ctrlKey&&!e.altKey){
    const c=e.code,keys=e.shiftKey?{KeyC:'export',KeyO:'outline',KeyG:'prev',Equal:'bigger'}:
    {KeyB:'b',KeyI:'i',KeyK:'link',KeyU:'u',KeyF:'find',KeyE:'toggle',KeyG:'next',Digit1:'read',Digit2:'edit',Digit3:'split',Digit0:'reset',Equal:'bigger',Minus:'smaller'};
    if(keys[c]){e.preventDefault();command(keys[c]);return}
  }
  if(e.target!==src)return;
  if(e.key==='Tab'&&!e.metaKey&&!e.shiftKey){e.preventDefault();replace(src.selectionStart,src.selectionEnd,'    ');return}
  if(e.key==='Enter'&&!e.metaKey&&!e.shiftKey&&src.selectionStart===src.selectionEnd){
    const pos=src.selectionStart,line=src.value.slice(0,pos).split('\n').pop();
    const m=/^(\s*)([-*+] (?:\[[xX ]\] )?|\d+\. |> )(.*)$/.exec(line);
    if(m){
      e.preventDefault();
      if(!m[3])replace(pos-line.length,pos,'');
      else replace(pos,pos,'\n'+m[1]+m[2].replace(/\[[xX]\]/,'[ ]').replace(/^\d+/,n=>String(Number(n)+1)));
    }
  }
});
document.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();notify(T('drop'))}});
window.LitoUI={init,setLocale,command,imageReady,notify,get state(){return {text:src.value,kind,view,ready,stats:Lito.stats(model.plain||'')}}};
bridge('ready');

