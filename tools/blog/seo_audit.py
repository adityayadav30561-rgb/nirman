"""On-page SEO audit of blog drafts (no network). Usage: python3 tools/blog/seo_audit.py"""
import glob, re, yaml, statistics
def strip(md): return re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", md)
rows=[]
for f in sorted(glob.glob("blog/drafts/*.md")):
    t=open(f).read(); _,fm,body=t.split("---",2); m=yaml.safe_load(fm)
    kw=m["primaryKeyword"].lower(); kwc=kw.replace(" uk","")
    text=strip(body); low=text.lower()
    words=re.findall(r"[A-Za-z0-9'’£%-]+",re.sub(r"!\[.*?\]\(.*?\)","",text))
    first100=" ".join(words[:100]).lower()
    h2=re.findall(r"^## (.+)$",body,re.M); h3=re.findall(r"^### (.+)$",body,re.M)
    qh=[h for h in h2+h3 if h.strip().endswith("?")]
    ext=set(re.findall(r"\]\((https?://[^)]+)\)",body)); inn=set(re.findall(r"\]\((/[^)]*)\)",body))
    sents=[s for s in re.split(r"(?<=[.!?])\s+",re.sub(r"^[#>\-\d.* ]+","",text,flags=re.M)) if len(s.split())>2]
    sl=[len(s.split()) for s in sents]
    alts=re.findall(r"!\[([^\]]+)\]",body)+[m["mainImage"]["alt"]]
    issues=[]
    if len(m["title"])>60: issues.append(f"title {len(m['title'])}>60")
    if not m["seoTitle"].lower().startswith(kwc.split()[0]): issues.append("seoTitle: keyword not at start")
    if kwc not in m["seoTitle"].lower(): issues.append("seoTitle lacks keyword")
    if kwc not in m["seoDescription"].lower(): issues.append("description lacks keyword")
    if not 120<=len(m["seoDescription"])<=160: issues.append(f"description {len(m['seoDescription'])}")
    if kwc not in first100: issues.append("keyword not in first 100 words")
    if not any(kwc in h.lower() for h in h2): issues.append("keyword in no H2")
    if not any(kwc.split()[0] in a.lower() for a in alts): issues.append("no image alt mentions topic")
    if len(m["slug"])>45: issues.append(f"slug {len(m['slug'])} chars")
    if len(ext)>8 or len(ext)<3: issues.append(f"external links {len(ext)}")
    if len(inn)<4: issues.append(f"internal pages {len(inn)}")
    if sum(1 for s in sl if s>30)>8: issues.append(f"{sum(1 for s in sl if s>30)} sentences >30 words")
    dens=low.count(kwc)/max(1,len(words))*100
    if dens>2.5: issues.append(f"keyword density {dens:.1f}%")
    if "/blog/" not in " ".join(inn): issues.append("no link to other blog articles")
    rows.append((f[12:14],m["title"],len(m["title"]),len(m["seoTitle"]),len(m["seoDescription"]),len(words),len(h2),len(qh),len(ext),len(inn),len(m["faq"]),low.count(kwc),f"{dens:.2f}",f"{statistics.mean(sl):.0f}",issues))
print("NN tlen stl dlen words H2 qH ext int faq kw dens avgSent")
for r in rows: print(r[0],*r[2:14]); [print("   -",i) for i in r[14]]
titles=[r[1] for r in rows]; print("\nTitle case styles:",sum(1 for t in titles if re.search(r": [a-z]",t) or re.search(r" [a-z]+ [a-z]+ [a-z]+",t.split(":")[0])),"sentence-ish of",len(titles))
