/* Lito. Only known Markdown tokens are rendered. Document HTML never becomes executable markup. */
(function(root) {
'use strict';
const textFor=key=>typeof T==='function'?T(key):key;
const md = typeof module !== 'undefined' ? require('./marked.js') : root.marked;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const unentity = s => s.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|mdash|ndash|hellip|copy);/gi, (whole,key)=>{
  if(key[0]==='#') {
    const n=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):+key.slice(1);
    return n>0 && n<=0x10ffff && !(n>=0xd800 && n<=0xdfff) ? String.fromCodePoint(n) : whole;
  }
  return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:'\u00a0',mdash:'—',ndash:'–',hellip:'…',copy:'©'})[key]||whole;
});
const custom = (name,first,pat)=>({name,level:'inline',start(s){return s.indexOf(first)}, tokenizer(s) {
  const match=pat.exec(s);
  if(match) return {type:name,raw:match[0],tokens:this.lexer.inlineTokens(match[1])};
}});
const parser = new md.Marked({gfm:true, extensions:[
  custom('spoiler','||',/^\|\|([\s\S]+?)\|\|/),
  custom('underline','<u>',/^<u>([\s\S]+?)<\/u>/i),
  custom('highlight','==',/^==([^\n]+?)==/),
  custom('spoiler','<tg-spoiler>',/^<tg-spoiler>([\s\S]+?)<\/tg-spoiler>/i)
]});
function linkOK(u) {
  return !/[\u0000-\u0020\u007f]/.test(u) && /^(?:https?:\/\/[^/]|mailto:.|tel:.|tg:\/\/(?:user|resolve)\?)/i.test(u);
}
function localOK(u) {return u && !/^(?:[a-z][\w+.-]*:|[~/\\])|[\u0000-\u001f]/i.test(u)}
const styles={strong:'b',em:'i',del:'s',underline:'u',spoiler:'tg-spoiler',highlight:'mark'};
const special = t => t.kind==='code' || t.kind==='pre';
function compile(source, mode='md') {
  const post=mode==='post'||mode==='caption', rich=mode==='article';
  const tokens=parser.lexer(source);
  const runs=[], toc=[], notices=new Set(), images=[];
  let plain='', serial=0, blockCount=0, depthMax=0;
  const append=(s,marks=[])=>{
    if(!s)return '';
    if(post) {
      let tags=marks;
      if(tags.some(special))tags=tags.filter(special).slice(-1);
      const old=runs.at(-1);
      if(old && old.tags===tags) old.text+=s;
      else runs.push({text:s,tags});
    }
    plain+=s;
    return esc(s);
  };
  function add(marks,kind,data='') {
    if(marks.some(t=>t.kind===kind))return marks;
    if((kind==='a'||kind==='tg-time'||kind==='quote')&&marks.some(t=>['a','quote','tg-time'].includes(t.kind)))return marks;
    return [...marks,{kind,data,id:serial++}];
  }
  function render(tokens,marks=[],level=0,inner=false) {
    if(level>72)throw Error(textFor('tooDeep'));
    depthMax=Math.max(depthMax,level);
    let html='',pending='',after=false;
    for(const t of tokens||[]) {
      if(t.type==='space'){pending=t.raw;continue}
      if(t.type==='def'||t.type==='checkbox')continue;
      if(!inner && after) {
        let n=pending?(pending.match(/\n/g)||[]).length:0;
        append('\n'.repeat(Math.max(1,n)),marks);
      }
      pending='';after=true;
      if(!inner)blockCount++;
      const child=(tags=marks)=>render(t.tokens,tags,level+1,true);
      if(Object.hasOwn(styles,t.type)) {
        const tag=styles[t.type];
        if(post && tag==='mark'){html+=child(); continue}
        html+='<'+tag+'>'+child(add(marks,tag))+'</'+tag+'>';
        continue;
      }
      switch(t.type) {
        case 'text': html+=t.tokens ? child() : append(unentity(t.text),marks); break;
        case 'escape':html+=append(t.text,marks);break;
        case 'html':
          if(/^<br\s*\/?>$/i.test(t.text)) {append('\n',marks);html+='<br>'}
          else if(!/^<!--[\s\S]*?-->\s*$/.test(t.text))html+=append(t.text,marks);
          break;
        case 'br':append('\n',marks);html+='<br>';break;
        case 'paragraph':html+='<p>'+child()+'</p>';break;
        case 'heading':{
          const start=plain.length, id='h'+toc.length;
          const body=child(post?add(marks,'b'):marks);
          toc.push({title:plain.slice(start),level:t.depth,id});
          html+='<h'+t.depth+' id="'+id+'">'+body+'</h'+t.depth+'>';
          break;
        }
        case 'hr':html+='<hr>';if(post)append('———',marks);break;
        case 'blockquote':{
          const fold=/^ {0,3}>!\s/.test(t.raw);
          const parts=fold?parser.lexer(t.text.replace(/^![ \t]/gm,'')):t.tokens;
          const body=render(parts,add(marks,'quote',fold?'expandable':''),level+1);
          html+=fold?'<details><summary>'+esc(textFor('quote'))+'</summary>'+body+'</details>':'<blockquote>'+body+'</blockquote>';
          break;
        }
        case 'list': {
          const tag=t.ordered?'ol':'ul';
          html+='<'+tag+(t.ordered?' start="'+Number(t.start)+'"':'')+'>';
          for(const [i,item] of t.items.entries()) {
            blockCount++;
            if(i)append('\n',marks);
            let prefix=item.task?(item.checked?'☑ ':'☐ '):t.ordered?(Number(t.start)+i)+'. ':'• ';
            if(post||item.task)append(prefix,marks);
            html+=item.task?'<li class="task"><span>'+(item.checked?'☑':'☐')+'</span> ':'<li>';
            html+=render(item.tokens,marks,level+1)+'</li>';
          }
          html+='</'+tag+'>';break;
        }
        case 'codespan': html+='<code>'+append(t.text,add(marks,'code'))+'</code>';break;
        case 'code':{
          const lang=/^[\w+#-]{1,48}$/.test(t.lang)?t.lang:'';
          html+='<pre><code>'+append(t.text,add(marks,'pre',lang))+'</code></pre>';break;
        }
        case 'link': {
          const u=unentity(t.href);
          const ok=linkOK(u);
          if(!ok && (!localOK(u)||post)) { html+=child();break }
          const body=child(ok && t.text!==u?add(marks,'a',u):marks);
          html+='<a href="#" data-url="'+esc(u)+'" title="'+esc(u)+'">'+body+'</a>';break;
        }
        case 'image': {
          const u=unentity(t.href),label=t.text||textFor('image');
          const date=/^tg:\/\/time\?unix=(\d{1,11})(?:&format=(r|w?[dD]?[tT]?))?$/.exec(u);
          if(date && (post||rich)) {
            const value=date[1]+' '+(date[2]||'');
            html+='<time>'+append(label,add(marks,'tg-time',value))+'</time>';
            notices.add(textFor('dateHint'));
          } else if(post) {
            notices.add(textFor('imageHint'));
            html+=append(label,marks);
          } else if(localOK(u)){
            images.push(u);
            html+='<span class="picture" data-image="'+(images.length-1)+'">'+esc(label)+'</span>';
          } else {
            html+=linkOK(u)?'<a href="#" data-url="'+esc(u)+'">↗ '+esc(label)+'</a>':esc(label);
          }
          break;
        }
        case 'table': {
          if(post)notices.add(textFor('tableHint'));
          if(rich&&t.header.length>20)notices.add(textFor('columns'));
          html+='<div class="table"><table>';
          for(const [i,row] of [t.header,...t.rows].entries()) {
            blockCount++;
            if(i)append('\n',marks);
            const tag=i?'td':'th';
            html+='<tr>';
            row.forEach((cell,j)=>{
              if(j)append(post?' · ':'\t',marks);
              html+='<'+tag+' class="'+(cell.align||'left')+'">'+render(cell.tokens,marks,level+1,true)+'</'+tag+'>';
            });
            html+='</tr>';
          }
          html+='</table></div>';break;
        }
        default: html+=t.tokens?child():append(t.raw||'',marks);
      }
    }
    return html;
  }
  let html='',position=0,previousEnd=0;
  for(const t of tokens) {
    const start=position;
    position+=t.raw.length;
    if(['space','def'].includes(t.type))continue;
    const before=plain.length;
    if(plain) {
      const gap=(source.slice(previousEnd,start).match(/\n/g)||[]).length;
      append('\n'.repeat(Math.max(gap,1)));
    }
    const body=render([t]);
    if(body)html+='<section data-offset="'+start+'">'+body+'</section>';
    if(plain.length>before)previousEnd=position-(t.raw.match(/\n+$/)?.[0].length||0);
  }
  if(rich){
    if(blockCount>500)notices.add(textFor('blocks'));
    if(depthMax>16)notices.add(textFor('levels'));
    if(images.length>50)notices.add(textFor('media'));
  }
  if(post) {
    html=encode(runs,'preview');
    if(runs.some(r=>r.tags.some(t=>t.kind==='quote' && t.data)))notices.add(textFor('foldHint'));
  }
  return {html,plain,runs,toc,images,notices:[...notices],blockCount};
}
function encode(runs,fmt='html') {
  const v2=fmt==='v2',preview=fmt==='preview';
  let open=[],out='';
  const codes={b:'*',i:'_',u:'__',s:'~','tg-spoiler':'||',code:'`'};
  const encUrl=s=>s.replace(/[\\)]/g,'\\$&');
  function emit(tag,end=false) {
    let {kind:k,data:d}=tag;
    if(v2){
      if(k==='pre')return end?'```':'```'+d+'\n';
      if(k==='quote')return end?(d?'||':''):(d?'**>':'>');
      if(k==='a')return end?']('+encUrl(d)+')':'[';
      if(k==='tg-time') {let [ts,f]=d.split(' ');return end?'](tg://time?unix='+ts+(f?'&format='+f:'')+')':'!['}
      if((k==='i'||k==='u') && /(^|[^\\_])_$/.test(out))return '**'+codes[k];
      return codes[k]||'';
    }
    if(k==='a')return end?'</a>':(preview?'<a href="#" data-url="':'<a href="')+esc(d)+'">';
    if(k==='quote'){
      if(preview && d)return end?'</details>':'<details><summary>'+esc(textFor('quote'))+'</summary>';
      return end?'</blockquote>':'<blockquote'+(d?' expandable':'')+'>';
    }
    if(k==='tg-time'){let [ts,f]=d.split(' ');return end?'</tg-time>':'<tg-time unix="'+ts+'"'+(f?' format="'+f+'"':'')+'>'}
    if(k==='pre'&&d)return end?'</code></pre>':'<pre><code class="language-'+esc(d)+'">';
    return '<'+(end?'/':'')+k+'>';
  }
  for(const r of [...runs,{tags:[],text:''}]) {
    let n=0;
    while(n<open.length && n<r.tags.length && open[n]===r.tags[n])n++;
    for(let i=open.length-1;i>=n;i--)out+=emit(open[i],true);
    for(let i=n;i<r.tags.length;i++)out+=emit(r.tags[i]);
    open=r.tags;
    let s=r.text;
    if(v2) {
      s=s.replace(open.some(special)?/[`\\]/g:/[_*[\]()~`>#+\-=|{}.!\\]/g,'\\$&');
      if(open.some(t=>t.kind==='quote'))s=s.replace(/\n/g,'\n>');
    } else s=esc(s);
    out+=s;
  }
  return out;
}
function clipboardTags(runs) {
  let offset=0,result=[];
  const names={b:'**',i:'__',u:'++',s:'~~','tg-spoiler':'||',code:'`',quote:'>'};
  for(const {text,tags} of runs){
    const tag=tags.map(t=>t.kind==='a'?t.data:t.kind==='pre'?'```'+t.data:names[t.kind]).filter(Boolean).join('\x10');
    if(tag && text.length)result.push({offset,length:text.length,tag});
    offset+=text.length;
  }
  return result;
}
// Count the source's script independently of the chosen UI language.
// A quick path for space-delimited prose also keeps combining marks in a word.
const wordBreakers=new Map();
function countWords(text){
  if(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text) && typeof Intl.Segmenter==='function'){
    const lang=/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(text)?'ja':'zh';
    if(!wordBreakers.has(lang))wordBreakers.set(lang,new Intl.Segmenter(lang,{granularity:'word'}));
    let count=0;
    for(const segment of wordBreakers.get(lang).segment(text))if(segment.isWordLike)count++;
    return count;
  }
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}\u200c\u200d]*(?:[-’‘'ʼ՚][\p{L}\p{N}][\p{L}\p{N}\p{M}\u200c\u200d]*)*/gu)||[]).length;
}
function stats(text) {
  let chars=0,solid=0;
  for(const c of text){chars++;if(!/\s/u.test(c))solid++}
  const words=countWords(text);
  return {chars,solid,words,minutes:Math.ceil(words/200)};
}
const api={compile,encode,clipboardTags,stats,esc,linkOK};
if(typeof module!=='undefined')module.exports=api;else root.Lito=api;
})(globalThis);
