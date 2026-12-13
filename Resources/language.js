'use strict';
// A single catalog, validated and packed by Tests/Bundle.py, supplies WebKit and AppKit.
const translations=/*CATALOG*/{};
const languageNames=/*LANGUAGES*/{};
const languageMenus=/*MENUS*/{};
let uiLocale='ru',languageChoice='auto';
function T(key,n){
  const value=translations[uiLocale]?.[key]??translations.en?.[key]??key;
  return n===undefined?value:value.replace('{n}',String(n));
}
function chooseLanguage(){
  const item=({code,label,native})=>[label,()=>bridge('language',{value:code}),native,code===languageChoice];
  const entries=[{code:'auto',label:T('auto')},...languageMenus[uiLocale]];
  popup($('#more'),[item(entries[0]),null,...entries.slice(1).map(item)]);
  const buttons=$$('#menu button');
  for(const [i,{code:key}] of entries.entries()){
    const b=buttons[i];
    b.dataset.locale=key;
    const native=b.querySelector('small');
    if(native)native.lang=key;
    b.setAttribute('role','menuitemradio');
    b.setAttribute('aria-checked',String(key===languageChoice));
  }
  const active=buttons.find(b=>b.getAttribute('aria-checked')==='true');
  if(active)menu.scrollTop=active.offsetTop-(menu.clientHeight-active.offsetHeight)/2;
}
function fitHeader(){
  const bar=$('header');
  bar.classList.remove('tight');
  if(innerWidth>735&&bar.scrollWidth>bar.clientWidth)bar.classList.add('tight');
}
window.addEventListener('resize',fitHeader);
function setLocale(lang,choice,live=true){
  uiLocale=Object.hasOwn(translations,lang)?lang:'en';
  languageChoice=choice;
  doc.lang=uiLocale;
  for(const n of $$('[data-label]'))n.textContent=T(n.dataset.label);
  for(const n of $$('[data-tip]')){
    n.title=T(n.dataset.tip)+(n.dataset.shortcut?'  '+n.dataset.shortcut:'');
    if(n.matches('button')&&n.id!=='kind')n.setAttribute('aria-label',n.title);
  }
  for(const n of $$('[data-aria]'))n.setAttribute('aria-label',T(n.dataset.aria));
  for(const n of $$('[data-hint]'))n.placeholder=T(n.dataset.hint);
  article.dataset.empty=T('emptyPreview');
  if(live){
    hideMenu();
    if(welcome)src.placeholder='';
    setKind(kind,true);
    render();
  }
  fitHeader();
}
