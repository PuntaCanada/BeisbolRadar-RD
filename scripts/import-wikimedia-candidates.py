#!/usr/bin/env python3
"""Offline-first Wikidata/Commons candidate importer. No automatic publication."""
import argparse, json, re, time, urllib.parse, urllib.request
from pathlib import Path
from html.parser import HTMLParser
from datetime import datetime, timezone

class Plain(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts=[]
    def handle_data(self, data):
        self.parts.append(data)
def plain(s):
    p=Plain(); p.feed(s); return " ".join(" ".join(p.parts).split())
def values(entity, prop):
    return [c["mainsnak"]["datavalue"]["value"] for c in entity.get("claims",{}).get(prop,[]) if c.get("rank")!="deprecated" and "datavalue" in c.get("mainsnak",{})]
def matches(e, row):
    births=values(e,"P569")
    return set(values(e,"P3541"))=={row[2]} and bool(births) and all(b.get("precision",0)>=11 and b.get("time","")[1:11]==row[1] for b in births)
def candidate(info):
    meta=info.get("extmetadata",{})
    def val(k): return meta.get(k,{}).get("value","")
    name=val("LicenseShortName")
    url=val("LicenseUrl")
    author=plain(val("Artist"))
    m=re.fullmatch(r"CC (BY|BY-SA) (2\.0|2\.5|3\.0|4\.0)",name)
    if not m or not author or not val("Credit") or val("Restrictions").strip() or val("Permission").strip(): return None
    expected="https://creativecommons.org/licenses/"+m[1].lower()+"/"+m[2]+"/"
    if url.replace("http://","https://",1).rstrip("/")!=expected.rstrip("/"): return None
    if info.get("mime") not in ("image/jpeg","image/png"): return None
    source=info.get("descriptionurl","")
    if not source.startswith("https://commons.wikimedia.org/wiki/File:"): return None
    return dict(author=author,credit=plain(val("Credit")),license=name,licenseUrl=expected,source=source,original=info.get("url"),sha1=info.get("sha1"),mime=info["mime"],reviewRequired=True)
def api(host, params, agent):
    url="https://"+host+"/w/api.php?"+urllib.parse.urlencode(dict(params,format="json",maxlag=5))
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":agent}),timeout=30) as f:
                data=json.load(f)
            if "error" in data: raise RuntimeError(str(data["error"]))
            time.sleep(1)
            return data
        except Exception:
            if attempt==3: raise
            time.sleep(2**(attempt+1))
def run(args):
    source=Path(args.profile).read_text(encoding="utf-8")
    reg=json.loads(re.search(r"const register=(\{[^\n]+\});",source)[1])
    eligible=[(k,v) for k,v in reg.items() if re.fullmatch(r"Q[1-9][0-9]*",v[3] or "")]
    results={}
    for start in range(0,len(eligible),25):
        batch=eligible[start:start+25]
        entities=api("www.wikidata.org",{"action":"wbgetentities","ids":"|".join(sorted({v[3] for _,v in batch})),"props":"claims|descriptions"},args.agent)["entities"]
        for key,row in batch:
            e=entities.get(row[3],{})
            if not matches(e,row): continue
            entry={"qid":row[3],"mlb":row[2],"descriptions":{l:d["value"] for l,d in e.get("descriptions",{}).items() if l in ("es","en","de","fr","it")},"photos":[]}
            for filename in sorted(set(values(e,"P18"))):
                data=api("commons.wikimedia.org",{"action":"query","titles":"File:"+filename,"prop":"imageinfo","iiprop":"url|mime|sha1|extmetadata","iiextmetadatalanguage":"en"},args.agent)
                for page in data.get("query",{}).get("pages",{}).values():
                    for info in page.get("imageinfo",[]):
                        c=candidate(info)
                        if c: entry["photos"].append(dict(c,filename=filename))
            results[key]=entry
        # Checkpoint outside public by default; never overwrite existing profile data.
        out=Path(args.output); out.parent.mkdir(parents=True,exist_ok=True)
        tmp=out.with_suffix(".tmp")
        tmp.write_text(json.dumps({"complete":start+25>=len(eligible),"retrieved":datetime.now(timezone.utc).isoformat(),"eligible":len(eligible),"entries":results},ensure_ascii=False,indent=2),encoding="utf-8")
        tmp.replace(out)
def selftest():
    def claim(v): return {"mainsnak":{"datavalue":{"value":v}}}
    row=["Name","1980-01-16","405395","Q148726"]
    entity={"claims":{"P3541":[claim("405395")],"P569":[claim({"precision":11,"time":"+1980-01-16T00:00:00Z"})]}}
    assert matches(entity,row)
    assert not matches(entity,["Name","1980-01-17","405395","Q148726"])
    assert not matches(entity,["Name","1980-01-16","1","Q148726"])
    meta={k:{"value":v} for k,v in {"LicenseShortName":"CC BY-SA 4.0","LicenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","Artist":"<b>Author</b>","Credit":"Own work"}.items()}
    info={"extmetadata":meta,"mime":"image/jpeg","descriptionurl":"https://commons.wikimedia.org/wiki/File:Test.jpg"}
    assert candidate(info)["author"]=="Author"
    for k,v in [("LicenseShortName","Fair use"),("Artist",""),("Restrictions","Personality rights"),("LicenseUrl","https://example.com")]:
        bad=dict(info,extmetadata=dict(meta,**{k:{"value":v}}))
        assert candidate(bad) is None
    assert candidate(dict(info,mime="image/svg+xml")) is None
    print("9 fixture assertions passed")
if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--self-test",action="store_true")
    p.add_argument("--profile",default="public/player-profile.js")
    p.add_argument("--output",default="media-review/candidates.json")
    p.add_argument("--agent",help="Descriptive Wikimedia User-Agent with contact")
    a=p.parse_args()
    if a.self_test: selftest()
    else:
        if not a.agent: p.error("--agent with contact required")
        run(a)
