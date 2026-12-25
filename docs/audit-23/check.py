"""Python 3.10+. Run after applying the update. Optional argument: original capture ZIP."""
from pathlib import Path
import json, re, sys, zipfile
from collections import Counter
base=Path(__file__).resolve().parents[2]/'data'
def read(name):return json.loads((base/name).read_text(encoding='utf-8'))
def walk(items):
 for x in items:
  yield x
  yield from walk(x.get('children',[]))
def runs(b):return [r for p in b.get('p',[]) for r in p]
def text(b):return ''.join(r['s'] for r in runs(b)).strip()
def symbols(b):return [(r.get('symbolSet'),r['s']) for r in runs(b) if r['font']=='symbol']
def shape(b):return ({k:v for k,v in b.items() if k not in ('p','children')},len(b.get('children',[])),len(b.get('p',[])),symbols(b))
def checks(a):return re.findall(r'\b(?:MENTAL|PHYSICAL|SOCIAL)\s*\+\s*[A-Z]+',a)
def require(ok,*info):
 if not ok:raise ValueError(info)
if len(sys.argv)>1:
 z=zipfile.ZipFile(sys.argv[1])
 def get(f):return json.loads(z.read('data/'+f+'.json'))
 commands={x['_id']:x for x in get('cta-en')}
 variants={x['_id']:x for x in get('variants-en')}
 mapping=get('variantMappings')
 def active(record,spec):
  render=json.dumps(spec['render'])
  for key,v in sorted(record.get('variablesValues',{}).items(),key=lambda kv:render.find(kv[0])):
   if key not in render:continue
   for node in v.get('values',[]):
    if node.get('ctaId'):
     yield node['ctaId']
     yield from active(node,commands[node['ctaId']])
   if v.get('type') in ['delimitationPage','page'] and v['value'] in ids:
    if spec['name']=='RULE GRAY CHAP 12 SPEECH BUBBLES NEW':
     require('113' in combined,loc)
    else:targets.append(v['value'])
counts=Counter()
patch={(x['card'],x['index']):x for x in read('../docs/audit-23/changes.json')}
for deck in read('catalog.json')['decks']:
 key=deck['id']+'.json'
 en,uk=(read(lang+'/'+key)['cards'] for lang in ('en','uk'))
 ids={x['id']for x in en}
 require(len(ids)==len(en)==deck['count'],key)
 if len(sys.argv)>1:raw={x['id']:x for x in get('decks/en/'+deck['id'])}
 counts['decks']+=1
 for c,d in zip(en,uk,strict=True):
  loc=(deck['name'],c['id'])
  require(all(c.get(k)==d.get(k) for k in ('id','n','kind','template','group')),loc)
  counts['cards']+=1
  blocks=list(walk(c['blocks']))
  dst=[x['target']for x in blocks if x.get('target')]
  require(set(dst)<=ids,loc,dst)
  counts['targets']+=len(dst)
  seq=[x['id']for x in blocks if x['t']=='cta']
  counts['commands']+=len(seq)
  if len(sys.argv)>1:
   src=raw[c['id']];targets=[];combined=' '.join(map(text,blocks))
   require(list(active(src,variants[mapping[src['frontVariant']]['variantWeb']]))==seq,loc,'source order')
   require(Counter(dst)==Counter(targets),loc,'source links',dst,targets)
  for i,(x,y) in enumerate(zip(blocks,walk(d['blocks']),strict=True)):
   require(shape(x)==shape(y),loc,i)
   a,b=text(x),text(y)
   if x['t']!='text':continue
   counts['texts']+=1
   require(bool(a)==bool(b),loc,i,a,b)
   edit=patch.pop((c['id'],i),None)
   if edit:require((edit['en'],edit['uk'])==(a,b),loc,i)
   if re.match('^[A-Z]{2}',a) and not re.search(r'\d+:\d+|M8\?',a):
    require(re.findall(r'\d+',a)==re.findall(r'\d+',b),loc,a,b)
    require(''.join(checks(a)).replace(' ','')==''.join(checks(b)).replace(' ',''),loc,a,b)
    for typ in ['ITEM','EFFECT','BOONS','STATUS']:
     if re.search(r'\b'+typ+r'\b',a):require(typ in b,loc,a,b)
   if re.fullmatch(r'GAIN \d+ (?:BOONS?|STATUS|XP)(?: EACH)?',a):
    require(('EACH'in a)==bool(re.search(r'\bПО\b|КОЖ',b)),loc,a,b)
    counts['rewards']+=1
require(not patch,'unmatched fixes',list(patch)[:2])
for a,b in zip(*[read('references/'+lang+'/alex-inventory.json')['sections']for lang in ('en','uk')],strict=True):
 require(a['id']==b['id']and a['items']==b['items'],a['id'])
 counts['inventory']+=len(a['items'])
print(dict(counts))
