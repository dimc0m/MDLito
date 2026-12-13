(()=>{
  const must=(cond,why)=>{if(!cond)throw Error(why)};
  try{
    const ui=window.LitoUI;
    const run=ui.command,source=document.querySelector('#source');
    const sel=(a,b)=>{source.focus();source.setSelectionRange(a,b)};
    must(ui.state.ready&&ui.state.view==='read','read');
    must(document.querySelectorAll('article table tr').length===4,'table');
    run('outline');must(document.querySelectorAll('nav button').length===3,'toc');run('outline');
    run('edit');sel(2,8);run('b');
    must(source.value.startsWith('# **Первый** выезд'),'bold '+source.value.slice(0,20));
    run('b');must(source.value.startsWith('# Первый выезд'),'toggle');
    run('split');run('find');document.querySelector('#query').value='город';
    document.querySelector('#query').dispatchEvent(new Event('input'));
    must(document.querySelector('#matches').textContent.startsWith('1 / '),'search');
    document.querySelector('#endFind').click();
    ui.init({text:'💚 Встреча в субботу!',kind:'post'});
    sel(3,10);run('b');must(source.value==='💚 **Встреча** в субботу!','emoji offset '+source.value);
    const calls=[];
    window.webkit={messageHandlers:{lito:{postMessage(o){calls.push(o)}}}};
    run('export');
    let copy=calls.pop();must(copy.text==='💚 Встреча в субботу!'&&copy.tags[0].offset===3&&copy.tags[0].length===7,'copy payload');
    sel(14,15);run('link');must(document.querySelector('#modal').open,'dialog');document.querySelector('#cancel').click();
    ui.init({text:'**'+'Я'.repeat(4096)+'**',kind:'post'});
    must(document.querySelector('#info').hidden===true,'4096');
    source.value+='😄';source.dispatchEvent(new Event('input'));run('export');
    must(document.querySelector('#info').textContent.includes('на 1.'),'4097');
    ui.init({text:'🔔 Тест',kind:'caption'});must(ui.state.stats.chars===6,'caption');
    ui.init({text:'## Статья',kind:'article'});run('export');must(calls.pop().text==='## Статья','article');
    ui.init({text:'',kind:'md',fresh:true});
    document.querySelector('#startPost').click();
    must(ui.state.kind==='post'&&ui.state.view==='split','new post');
    ui.init({text:'Начало\n\n- **пример**\n- [ ] тест\n\n> Здесь будет цитата',kind:'md'});
    return 'PASS: editor, counters, table, TOC, selection, formatting, search, dialog, clipboard bridge, modes';
  }catch(e){return String(e)+'  '+e.stack}
})()
