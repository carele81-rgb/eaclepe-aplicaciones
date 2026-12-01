import json, os, sys, re, unicodedata, urllib.request, urllib.parse, urllib.error
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
ROOT=Path(__file__).resolve().parents[1]/'biblioteca-eaclepe'
BLOG='3110532552908643527'
HOST='edwinalbertocastillo.blogspot.com'
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c))
RULES={'Economía y desarrollo':['economia','finanzas','macroeconomia','microeconomia','desarrollo economico'], 'Política, derecho y sociedad':['politica','derecho','notariado','sociedad'], 'Educación e investigación':['docencia','educacion','investigacion'], 'Cultura y cosmovisión maya':['maya','cosmovision','espiritualidad','cultura'], 'Filosofía, ciencia y pensamiento':['filosofia','ciencia','ia','tecnologia'], 'Recursos y proyectos':['libro','video','infografia','proyectos'], 'Territorio y desarrollo':['territorio','quetzaltenango']}
def classify(labels):
    tags={norm(x.strip()) for x in labels}
    return [a for a,keys in RULES.items() if tags.intersection(keys)]
def fetch(kind,key):
    result=[]; token=None; seen=set()
    while True:
        params={'key':key,'fetchBodies':'false','view':'READER'}
        if kind=='posts': params['maxResults']=100
        if token: params['pageToken']=token
        url=f'https://www.googleapis.com/blogger/v3/blogs/{BLOG}/{kind}?'+urllib.parse.urlencode(params)
        try:
            with urllib.request.urlopen(url,timeout=45) as r: payload=json.load(r)
        except urllib.error.HTTPError as e: raise RuntimeError(f'Blogger {kind}: HTTP {e.code}') from None
        except Exception: raise RuntimeError(f'Error de red o respuesta inválida: {kind}') from None
        if not isinstance(payload,dict) or 'error' in payload or not isinstance(payload.get('items',[]),list): raise RuntimeError('Respuesta inesperada')
        result.extend(payload.get('items',[])); token=payload.get('nextPageToken')
        if not token: return result
        if token in seen: raise RuntimeError('Paginación repetida')
        seen.add(token)
def merge(history, current, incoming):
    old={x['id']:x for x in history}; old.update({x['id']:x for x in current}); out={}
    for kind,items in incoming:
        for item in items:
            if item.get('status','LIVE')!='LIVE': continue
            ident='EACL-post-'+str(item['id']); prev=old.get(ident,{})
            if ident in out: raise RuntimeError('ID duplicado en API')
            url=urllib.parse.urlsplit(item['url']);
            if url.hostname!=HOST or url.scheme not in ('http','https'): raise RuntimeError('URL fuera del blog esperado')
            labels=item.get('labels',[]) or []; areas=classify(labels)
            primary=prev.get('area') if ident in {x['id'] for x in history} else None
            primary=primary or (areas[0] if areas else 'Pendiente de clasificación')
            areas=list(dict.fromkeys([primary]+areas))
            date=datetime.fromisoformat(item['published'].replace('Z','+00:00')).astimezone(ZoneInfo('America/Guatemala')).date().isoformat()
            out[ident]={**prev,'id':ident,'titulo':item.get('title','').strip() or prev.get('titulo') or 'Sin título','fecha':date,'area':primary,'areas':areas,'etiquetas':labels,'tipo':'Entrada' if kind=='posts' else 'Página','url':urllib.parse.urlunsplit(('https',HOST,url.path,url.query,'')),'fuente_relacionada':prev.get('fuente_relacionada',''),'nota':prev.get('nota','Autoría intelectual no auditada.')}
    if not out: raise RuntimeError('Catálogo vacío: no se reemplaza el anterior')
    return sorted(out.values(),key=lambda x:(x['fecha'],x['id']),reverse=True)
def main():
    key=os.environ.get('BLOGGER_API_KEY');
    if not key: raise RuntimeError('Falta BLOGGER_API_KEY')
    history=json.loads((ROOT/'catalogo-historico.json').read_text()); path=ROOT/'catalogo.json'; current=json.loads(path.read_text())
    incoming=[(k,fetch(k,key)) for k in ('posts','pages')]
    data=merge(history,current,incoming)
    if len(data)<len(current): raise RuntimeError('La API devuelve menos registros que el catálogo vigente. Revisar bajas antes de publicar.')
    missing={x['id'] for x in current}-{x['id'] for x in data}
    if missing: raise RuntimeError('Faltan registros vigentes: revisar bajas antes de publicar.')
    tmp=path.with_suffix('.tmp'); tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8'); tmp.replace(path)
    print(f'Catálogo actualizado: {len(data)} registros públicos; respaldo histórico intacto.')
if __name__=='__main__':
    try: main()
    except Exception as e: print('Sincronización cancelada; catálogo anterior conservado. '+(str(e) if isinstance(e,RuntimeError) else type(e).__name__),file=sys.stderr); sys.exit(1)
