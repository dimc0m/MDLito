"""Pack the offline reader and set an exact CSP hash for each bundled script."""
import json, base64, hashlib, re, plistlib, subprocess
from pathlib import Path
src = Path('Resources')
dst = Path('build/MDLito.app/Contents/Resources/index.html')
document = (src / 'index.html').read_text(encoding='utf-8')
css = (src / 'style.css').read_text(encoding='utf-8')
document = document.replace('<link rel="stylesheet" href="style.css">', '<style>'+css+'</style>')
def unique(entries):
    data = dict(entries)
    if len(data) != len(entries): raise ValueError('Duplicate translation key')
    return data

names=unique(json.loads((src/'Languages.json').read_text(encoding='utf-8')))
locales=list(names)
assert locales==plistlib.loads(Path('Info.plist').read_bytes())['CFBundleLocalizations']
assert len(set(names.values()))==len(names)
assert set(locales)=={x.stem for x in (src/'Strings').glob('*.json')}
assert set(locales)=={x.stem for x in (src/'Guides').glob('*.md')}
# Serialize the same sorted rows for the system menu, Settings and the document menu.
menus=subprocess.run(['/usr/bin/xcrun','swift','-module-cache-path',str(Path('build/cache').resolve()),
                      'Tests/LanguageMenus.swift'],input=(src/'Languages.json').read_bytes(),
                     stdout=subprocess.PIPE,check=True).stdout
assert set(json.loads(menus))==set(locales)
(dst.parent/'LanguageMenus.json').write_bytes(menus)
table={code:json.loads((src/'Strings'/(code+'.json')).read_text(encoding='utf-8'),
                      object_pairs_hook=unique) for code in locales}
for code,values in table.items():
    expected=table['en']
    assert values.keys()==expected.keys(), (code,values.keys() ^ expected.keys())
    for key,value in values.items():
        assert value.strip() and value==value.strip(), (code,key)
        assert sorted(re.findall(r'{\w+}',value))==sorted(re.findall(r'{\w+}',expected[key])),(code,key)
for file in ['app.js','engine.js','index.html','language.js','../Sources/Document.swift','../Sources/main.swift','../Sources/Data.swift','../Sources/Language.swift','../Sources/Settings.swift']:
    content=(src/file).read_text(encoding='utf-8')
    for key in re.findall(r"""(?:\b(?:tr|T|textFor)\(|data-(?:label|tip|aria|hint)=)["'](\w+)["']""",content):
        assert key in table['en'],(file,key)
catalog=json.dumps(table,ensure_ascii=False,separators=(',',':'))
(dst.parent/'Locales.json').write_text(catalog,encoding='utf-8')
for loc in locales:
    folder=dst.parent/(loc+'.lproj')
    folder.mkdir(exist_ok=True)
    (folder/'Guide.md').write_bytes((src/'Guides'/(loc+'.md')).read_bytes())
document=document.replace('<div class="wordmark" aria-label="MDLito" role="img"></div>', '<div class="wordmark" aria-label="MDLito" role="img">'+(src/'Wordmark.svg').read_text()+'</div>')
scripts=[]
hashes=[]
for filename in re.findall(r'<script defer src="([^"]+)"></script>',document):
    code = (src / filename).read_text(encoding='utf-8')
    if filename=='language.js':
        code=code.replace('/*CATALOG*/{}',catalog)
        code=code.replace('/*LANGUAGES*/{}',json.dumps(names,ensure_ascii=False))
        code=code.replace('/*MENUS*/{}',menus.decode('utf-8'))
    assert '</script' not in code.lower()
    digest = base64.b64encode(hashlib.sha256(code.encode()).digest()).decode()
    hashes.append("'sha256-"+digest+"'")
    scripts.append('<script>'+code+'</script>')
    document = document.replace('<script defer src="'+filename+'"></script>', '')
assert len(hashes) == 4
document = document.replace("script-src 'self'",'script-src '+' '.join(hashes))
document = document.replace('</body>', ''.join(scripts)+'</body>')
dst.write_text(document, encoding='utf-8')
