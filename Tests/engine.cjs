'use strict';
const assert=require('node:assert/strict');
const {performance}=require('node:perf_hooks');
const {compile,stats,encode,clipboardTags}=require('../Resources/engine.js');
const post=s=>compile(s,'post');
const html=s=>encode(post(s).runs);
const api=s=>encode(post(s).runs,'v2');
assert.equal(html('**Привет**, _мир_!'),'<b>Привет</b>, <i>мир</i>!');
assert.equal(html('<u>Раз</u>, ~~два~~, ||секрет||'),'<u>Раз</u>, <s>два</s>, <tg-spoiler>секрет</tg-spoiler>');
assert.equal(html('**Текст _курсив_**'),'<b>Текст <i>курсив</i></b>');
assert.equal(html('>! Один\n>! Два'),'<blockquote expandable>Один\nДва</blockquote>');
assert.equal(html('А & Б < 10'), 'А &amp; Б &lt; 10');
assert.equal(html('[Сайт](https://example.org/a?x=1&b=2)'),'<a href="https://example.org/a?x=1&amp;b=2">Сайт</a>');
assert.equal(api('**Тест!** 2+3=5.'),'*Тест\\!* 2\\+3\\=5\\.');
assert.equal(api('>! Текст\n> продолжение'),'**>Текст\n>продолжение||');
assert.equal(api('<u>_важно_</u>'),'___важно_**__');
assert.equal(html('![завтра](tg://time?unix=1784055600&format=dt)'),'<tg-time unix="1784055600" format="dt">завтра</tg-time>');
assert.equal(html('```js\nlet n = 1 < 2;\n```'),'<pre><code class="language-js">let n = 1 &lt; 2;</code></pre>');
assert.deepEqual(clipboardTags(post('🔥 **тест**').runs),[{offset:3,length:4,tag:'**'}]);
assert.deepEqual(stats('Я 😄\nТы'),{chars:6,solid:4,words:2,minutes:1});
for(const [sample,expected] of [
  ['नमस्ते दुनिया',2],['यह एक किताब है',4],['Oʻzbekcha o‘qish',2],['L’été cafe\u0301',2],
  ['오늘도 글을 씁니다',3],['Доброго ранку',2],['Հայերեն բառեր',2],['ახალი ფაილი',2]
])assert.equal(stats(sample).words,expected,sample);
for(const sentence of ['私は毎日日本語の文章を読みます。','我每天在家看书。']){
  const count=stats(sentence).words;
  assert.ok(count>=3,sentence);
  assert.equal(stats(sentence.repeat(100)).minutes,Math.ceil(count*100/200));
}
assert.deepEqual(stats(''),{chars:0,solid:0,words:0,minutes:0});
assert.equal(stats('тест '.repeat(201)).minutes,2);
assert.equal(post('**тест** и [ссылка](https://example.org)').plain,'тест и ссылка');
assert.equal(post('1. Один\n2. Два').plain,'1. Один\n2. Два');
assert.equal(stats(post('**'+'Я'.repeat(4096)+'**').plain).chars,4096);
assert.equal(stats(compile('🙂'.repeat(1025),'caption').plain).chars,1025);
assert.equal(stats(compile('ю'.repeat(32768),'article').plain).chars,32768);
assert.equal(compile('# Один\n\n## Два').toc.length,2);
assert(compile('| 1 | 2 |\n| --- | --- |\n| a | b |').html.includes('<table>'));
assert.equal(compile('![pic](./pic.png)').images[0],'./pic.png');
assert.equal(compile('![pic](https://example.org/pixel.png)').images.length,0);
for(const s of ['<script>alert(1)</script>','[X](javascript:alert(1))','<img src=x onerror=alert(1)>','![e](file:///etc/hosts)','<iframe src="http://example.org">','[x](data:text/html,test)']){
  for(const kind of ['md','post','article']){
    const res=compile(s,kind);
    assert(!/<script|<iframe|<img |data-url="(javascript|data|file)/i.test(res.html));
    assert(!res.images.length);
  }
}
const big=require('node:fs').readFileSync('Tests/sample.md','utf8').repeat(120);
const start=performance.now(),model=compile(big);
assert.equal(model.toc.length,360);
console.log('PASS: Markdown, Telegram, counts, links, escaping. Sample:',Buffer.byteLength(big),'bytes in',Math.round(performance.now()-start),'ms (parse only).');
