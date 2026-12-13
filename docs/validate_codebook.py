#!/usr/bin/env python3
"""Run: python3 validate_codebook.py codebook_v1.json   -> prints PASS or the list of problems.
Run it after EVERY edit of the code book. Also contains the reference encoder/decoder used for the round-trip test."""
import json,re,sys,random,string
ESC=[("~","~t"),(":","~c"),("|","~p"),("\n","~n")]
def esc(s):
    s=s.replace("\r","")
    if s=="-": return "~h"
    for a,b in ESC: s=s.replace(a,b)
    return s
def unesc(s):
    if s=="~h": return "-"
    out=[];i=0
    m={"~t":"~","~c":":","~p":"|","~n":"\n"}
    while i<len(s):
        if s[i]=="~":
            k=s[i:i+2]
            if k not in m: raise ValueError("bad escape "+k)
            out.append(m[k]);i+=2
        else: out.append(s[i]);i+=1
    return "".join(out)
def b36(n):
    if n==0: return "0"
    a="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";o=""
    while n: n,r=divmod(n,36);o=a[r]+o
    return o
NA=object()   # not applicable
def enc_slot(cb,s,v):
    if v is None: return ""
    if v is NA: return "-"
    t=s["type"]
    if t=="i": assert isinstance(v,int) and v>=0; return str(v)
    if t=="s": assert isinstance(v,int); return str(v)
    if t=="b": assert isinstance(v,int) and v>=0; return b36(v)
    if t=="f": assert v in (0,1); return str(v)
    if t=="p": assert 0<=v<=100; return str(v)
    if t=="d": assert isinstance(v,int); return str(v)
    if t.startswith("c:"):
        codes={x["code"] for x in cb["lists"][t[2:]]}; assert v in codes,(t,v); return v
    if t.startswith("t:"): return esc(v[:int(t[2:])])
    raise ValueError(t)
def dec_slot(cb,s,x):
    if x=="": return None
    if x=="-": return NA
    t=s["type"]
    if t in("i","s","d","p","f"): return int(x)
    if t=="b": return int(x,36)
    if t.startswith("c:"):
        assert x in {y["code"] for y in cb["lists"][t[2:]]},(t,x); return x
    return unesc(x)
def encode(cb,vals):          # vals: {slot_key: value}
    cols=[]
    for c in cb["columns"]:
        parts=[enc_slot(cb,s,vals.get(s["key"])) for s in cb["slots"] if s["col"]==c["id"]]
        while parts and parts[-1]=="": parts.pop()
        cols.append(":".join(parts))
    while cols and cols[-1]=="": cols.pop()
    return "|".join(cols)
def decode(cb,line):
    cols=line.split("|"); out={}
    if len(cols)>len(cb["columns"]): raise ValueError("too many columns")
    for c,txt in zip(cb["columns"],cols):
        ss=[s for s in cb["slots"] if s["col"]==c["id"]]; xs=txt.split(":") if txt!="" else []
        if len(xs)>len(ss): raise ValueError("too many slots in "+c["id"])
        for s,x in zip(ss,xs):
            v=dec_slot(cb,s,x)
            if v is not None: out[s["key"]]=v
    return out
def rand_val(cb,s,rng):
    t=s["type"]
    if rng.random()<0.12: return NA
    if t=="i": return rng.randint(0,99999)
    if t=="s": return rng.randint(-5000,5000)
    if t=="b": return rng.randint(0,36**8-1)
    if t=="f": return rng.randint(0,1)
    if t=="p": return rng.randint(0,100)
    if t=="d": return rng.randint(0,999)
    if t.startswith("c:"): return rng.choice(cb["lists"][t[2:]])["code"]
    n=int(t[2:]); bad=list("~:|\n-é 😀")+["~t","~c","-"]
    return "".join(rng.choice(string.ascii_letters+string.digits+"".join(bad)) for _ in range(rng.randint(0,n+5)))
def check(cb):
    P=[]
    sl=cb["slots"]
    if [s["slot"] for s in sl]!=list(range(1,len(sl)+1)): P.append("slot numbers not 1..N")
    keys=[s["key"] for s in sl]
    if len(set(keys))!=len(keys): P.append("duplicate slot keys")
    ids=[c["id"] for c in cb["columns"]]
    for c in cb["columns"]:
        mine=[s for s in sl if s["col"]==c["id"]]
        if [s["pos"] for s in mine]!=list(range(1,len(mine)+1)): P.append(f"{c['id']}: positions not contiguous")
        if [s["name"] for s in mine]!=c["slots"]: P.append(f"{c['id']}: slot names differ from column list")
    last=-1
    for s in sl:
        if s["col"] not in ids: P.append("unknown column "+s["col"])
        if ids.index(s["col"])<last: P.append("slots not grouped by column order")
        last=ids.index(s["col"])
        t=s["type"]
        if t.startswith("c:") and t[2:] not in cb["lists"]: P.append(f"slot {s['key']}: missing list {t}")
        if not (t in("i","s","b","f","p","d") or re.fullmatch(r"c:[A-Z]+",t) or re.fullmatch(r"t:\d+",t)): P.append(f"slot {s['key']}: bad type {t}")
        if s["rel"] not in("High","Medium","Low"): P.append(f"slot {s['key']}: bad reliability")
    for ln,lst in cb["lists"].items():
        cs=[e["code"] for e in lst]
        if len(cs)!=len(set(cs)): P.append(f"{ln}: duplicate code")
        for e in lst:
            if not re.fullmatch(r"[A-Z0-9]{2}",e["code"]): P.append(f"{ln}: bad code {e['code']}")
            if e["status"] not in("active","retired","temporary"): P.append(f"{ln}.{e['code']}: bad status")
        ms=[e["meaning"] for e in lst if e["status"]!="retired"]
        if len(ms)!=len(set(ms)): P.append(f"{ln}: two live codes with the same meaning")
    return P
def roundtrip(cb,n=3000,seed=7):
    rng=random.Random(seed);bad=0;tot=0
    for _ in range(n):
        vals={s["key"]:rand_val(cb,s,rng) for s in cb["slots"] if rng.random()<0.35}
        line=encode(cb,vals); tot+=len(line.encode())
        assert "\n" not in line
        back=decode(cb,line)
        want={k:v for k,v in vals.items() if v is not None and not (isinstance(v,str) and v=="" )}
        # text values are cut to N chars before escaping
        for s in cb["slots"]:
            if s["type"].startswith("t:") and isinstance(want.get(s["key"]),str):
                want[s["key"]]=want[s["key"]][:int(s["type"][2:])].replace("\r","")
        want={k:v for k,v in want.items() if not(isinstance(v,str) and v=="")}
        if back!=want: bad+=1
    return bad,tot/n
if __name__=="__main__":
    cb=json.load(open(sys.argv[1] if len(sys.argv)>1 else "codebook_v1.json"))
    P=check(cb); print("structure:","PASS" if not P else P)
    bad,avg=roundtrip(cb); print(f"round trip 3000 random lines: {3000-bad} ok, {bad} wrong, average {avg:.0f} bytes")
    sys.exit(1 if P or bad else 0)
