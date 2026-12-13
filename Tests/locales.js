(()=>{
  const must=(cond,why)=>{if(!cond)throw Error(why)};
  try{
    const ui=window.LitoUI;
    const calls=[];
    window.webkit={messageHandlers:{lito:{postMessage(o){calls.push(o)}}}};
    const langs=Object.keys(languageNames);
    const names=['Язык','Language','Idioma','Sprache','Langue','Lingua','Idioma','Мова','Dil','Bahasa','भाषा','Til','Тіл','Bahasa','语言','言語','언어','Limbă','Тил','ენა','Լեզու','Мова'];
    must(langs.length===22&&Object.keys(translations).length===22,'catalog count');
    for(const text of ['私は毎日日本語の文章を読みます。','我每天在家看书。']){
      must(Lito.stats(text).words>=3&&Lito.stats(text.repeat(100)).minutes>1,'word segmentation '+text);
    }
    must(Lito.stats('नमस्ते दुनिया').words===2,'combining marks');
    ui.init({text:'',fresh:true,kind:'md',locale:'es',choice:'auto'});
    must($('.wordmark svg')&&$('#start h1').textContent==='Nuevo documento','welcome');
    ui.setLocale('en','en');
    must($('#pick').textContent==='Open file'&&!$('#start').hidden,'welcome changed');
    ui.init({text:'Initial text',kind:'post',locale:'ru'});
    const draft='Hello **there**!\n'+'One two three.\n'.repeat(65)+'\n🧡';
    src.value=draft;src.dispatchEvent(new Event('input'));
    src.focus();src.setSelectionRange(8,13);
    src.scrollTop=75;
    const scroll=src.scrollTop;
    calls.length=0;
    for(const [i,lang] of langs.entries()){
      ui.setLocale(lang,lang);
      must(doc.lang===lang&&T('language')===names[i],lang+' name');
      must(src.value===draft&&src.selectionStart===8&&src.selectionEnd===13&&src.scrollTop===scroll,lang+' draft, selection, scroll');
      must(ui.state.view==='split'&&ui.state.kind==='post',lang+' mode');
      must(!calls.length,lang+' unwanted message');
      must($('#copy').textContent===T('copy')&&$('#metrics').textContent.includes(T('withSpaces')),lang+' buttons');
      must($('#query').placeholder===T('findIn')&&$('#search').title.includes(T('find')),lang+' search');
      must($('#format button').title.includes(T('bold')),lang+' format');
      if(!['ru','uk','kk','ky','be'].includes(lang))must(!/[а-яА-ЯёЁ]/.test(document.body.innerText),lang+' leftover Russian text');
      $('#more').click();
      const entry=$$('#menu button').find(b=>b.firstChild.textContent===names[i]);
      must(entry,lang+' menu');
      entry.click();
      const choices=$$('#menu button');
      const codes=choices.slice(1).map(b=>b.dataset.locale);
      must(choices.length===langs.length+1&&choices[0].dataset.locale==='auto'&&choices[0].textContent===T('auto'),lang+' system default first');
      must(new Set(codes).size===22&&langs.every(c=>codes.includes(c)),lang+' language codes');
      const collator=new Intl.Collator(lang,{sensitivity:'accent'});
      const rows=languageMenus[lang];
      for(const [j,row] of rows.entries()){
        const b=choices[j+1];
        must(codes[j]===row.code&&b.textContent.includes(row.label),lang+' localized name');
        must(b.textContent.includes(languageNames[row.code]),lang+' native name '+row.code);
        must(b.scrollWidth<=b.clientWidth+1,lang+' label width '+row.code);
        if(j)must(collator.compare(rows[j-1].label,row.label)<=0,lang+' sort '+row.code);
      }
      const checked=choices.filter(b=>b.getAttribute('aria-checked')==='true');
      must(checked.length===1 && checked[0].textContent.startsWith('✓'),lang+' selected language');
      const active=checked[0],m=menu.getBoundingClientRect(),r=active.getBoundingClientRect();
      must(active.dataset.locale===lang,lang+' checked');
      must(r.top>=m.top&&r.bottom<=m.bottom&&m.right<=innerWidth&&m.bottom<=innerHeight,lang+' menu limits');
      active.click();
      const msg=calls.pop();must(msg.op==='language'&&msg.value===lang,lang+' native message');
      ui.command('export');
      const payload=calls.pop();
      must(payload.text.startsWith('Hello there!')&&payload.tags[0].offset===6,lang+' Telegram export');
    }
    ui.setLocale('ru','auto');
    chooseLanguage();
    must($('#menu button').getAttribute('aria-checked')==='true','system checked');
    must($$('#menu button')[1].textContent.includes('Английский')&&$$('#menu button').at(-1).textContent.includes('Японский'),'ru order');
    $('#menu button[data-locale="es"]').click();
    must(calls.pop().value==='es','select a different language from sorted list');
    const mixed='**こんにちは** · 你好，世界！ · 안녕하세요 · नमस्ते · Привіт · გამარჯობა · Բարև';
    ui.init({locale:'ja',text:mixed,kind:'post'});
    src.focus();
    const composing=new KeyboardEvent('keydown',{key:'Escape',isComposing:true,bubbles:true,cancelable:true});
    src.dispatchEvent(composing);
    must(composing.isComposing&&!composing.defaultPrevented&&ui.state.view==='split','IME candidate escape');
    const before=JSON.stringify(ui.state.stats);
    for(const lang of langs){
      ui.setLocale(lang,lang);
      must(src.value===mixed && JSON.stringify(ui.state.stats)===before,lang+' content and counts');
      ui.command('export');
      const sent=calls.pop();
      must(sent.text===mixed.replaceAll('**','')&&sent.tags[0].length===5,lang+' Unicode post');
    }
    ui.command('link');
    const address=$$('#fields input')[1];
    address.value='https://example.org/edit';
    ui.setLocale('de','de');
    must($('#modal').open&&address.value==='https://example.org/edit'&&$('dialog h2').textContent===T('insertLink'),'live dialog localization');
    $('#cancel').click();
    for(const lang of langs){
      ui.init({text:'',kind:'md',locale:lang,choice:lang,fresh:true});
      const start=$('#start');
      must(start.scrollWidth<=start.clientWidth&&start.scrollHeight<=start.clientHeight+1,lang+' welcome size');
      for(const kind of ['md','post','caption','article']){
        ui.init({text:'x'.repeat(4097),kind,locale:lang,choice:lang});
        const header=$('header');
        must(header.scrollWidth<=header.clientWidth && $('#more').getBoundingClientRect().right<=innerWidth,lang+' '+kind+' header '+innerWidth);
        must($('#time').getBoundingClientRect().bottom<=header.getBoundingClientRect().bottom,lang+' metrics');
        if(kind==='post')must($('#info').textContent===T('over',1),lang+' limit');
        if(kind!=='md'){
          const options=$('#options').getBoundingClientRect(),copy=$('#copyGroup');
          must(options.right<=innerWidth&&copy.scrollWidth<=copy.clientWidth+1,lang+' '+kind+' copy button');
        }
      }
    }
    ui.init({text:'# MDLito\n\n**Hola** 👋',kind:'md',locale:'es'});
    return 'PASS: 22 locales, 4 formats, language switch, draft, selection, scroll, Telegram and metrics at '+innerWidth+' px';
  }catch(e){return String(e)+'  '+e.stack}
})()
