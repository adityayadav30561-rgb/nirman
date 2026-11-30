"""Publish reviewed blog drafts (blog/drafts/*.md) to Sanity.

Format of a draft: blog/BRIEF.md section 6. Images: blog/assets/<ID>.jpg|png|webp
(for example B01-1.jpg), made from the files the user generates.

Usage (from the repo root):
  python3 tools/blog/sanity_import.py check   [blog/drafts/01-*.md ...]
      Validates every draft (fields, lengths, links, image files) and prints
      a summary. Needs no token. Missing images are reported, not fatal.
  SANITY_WRITE_TOKEN=... python3 tools/blog/sanity_import.py publish [files]
      Uploads the images, creates the categories and the author if missing,
      and creates or replaces each article (id "post-<slug>"). Refuses an
      article whose review in blog/reviews/ does not say "Verdict: PASS".
      Add --date=2026-12-01T09:00:00Z to set the publish date (default now);
      a future date schedules the article (the site shows it once passed).

The token: sanity.io/manage, project iymga1c7, API, Tokens, "Editor".
Never commit it; pass it in the environment only.
"""
import glob, json, mimetypes, os, re, sys, urllib.request, uuid, datetime
import yaml

PROJECT, DATASET, API = "iymga1c7", "production", "v2025-02-19"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")

# One category per industry (blog/KEYWORDS.md). Description: shown on the
# category page and to search engines (max 160 characters).
CATEGORIES = {
    "Trades": "Websites, SEO and lead follow-up for UK plumbers, electricians, gas and heating engineers.",
    "Builders": "Websites and SEO for UK builders, roofers, kitchen fitters and landscapers that win better jobs.",
    "Dentists": "Website design and SEO for UK dental practices: more private patients, within GDC and ASA rules.",
    "Solicitors": "Law firm website design and SEO for UK solicitors, built around SRA rules and client trust.",
    "Estate agents": "Websites and SEO for UK estate and letting agents that win valuations, vendors and landlords.",
    "Accountants": "Website design and SEO for UK accountants and bookkeepers who want better clients.",
    "Restaurants": "Websites for UK restaurants, cafés and takeaways: menus, bookings and direct orders.",
    "Hotels and holiday lets": "Websites and SEO for UK hotels, B&Bs and holiday lets that take direct bookings.",
    "Beauty and aesthetics": "Websites and SEO for UK beauty salons, hair salons and aesthetics clinics with online booking.",
    "Ecommerce": "Ecommerce website design and SEO for independent UK online shops.",
}
CATEGORY_ORDER = list(CATEGORIES)


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def key():
    return uuid.uuid4().hex[:12]


# ---------- Markdown subset -> Portable Text ----------
INLINE = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|(?<![*\w])\*(?!\s)(.+?)(?<!\s)\*(?![*\w])")


def spans(text, mark_defs, marks=()):
    out, pos = [], 0
    for m in INLINE.finditer(text):
        if m.start() > pos:
            out.append({"_type": "span", "_key": key(), "text": text[pos:m.start()], "marks": list(marks)})
        if m.group(1) is not None:
            k = key()
            mark_defs.append({"_type": "link", "_key": k, "href": m.group(2)})
            out += spans(m.group(1), mark_defs, (*marks, k))
        elif m.group(3) is not None:
            out += spans(m.group(3), mark_defs, (*marks, "strong"))
        else:
            out += spans(m.group(4), mark_defs, (*marks, "em"))
        pos = m.end()
    if pos < len(text):
        out.append({"_type": "span", "_key": key(), "text": text[pos:], "marks": list(marks)})
    return out


def block(text, style="normal", list_item=None):
    defs = []
    b = {"_type": "block", "_key": key(), "style": style, "markDefs": defs, "children": spans(text.strip(), defs)}
    if list_item:
        b["listItem"], b["level"] = list_item, 1
    return b


FIG = re.compile(r'^!\[([^\]]+)\]\((B\d{2}-\d)(?:\s+"([^"]*)")?\)\s*$')


def to_portable_text(md, problems):
    blocks, para, images = [], [], []
    lines = md.strip("\n").split("\n")

    def flush():
        if para:
            blocks.append(block(" ".join(para)))
            para.clear()

    i = 0
    while i < len(lines):
        line = lines[i].rstrip()
        s = line.strip()
        if not s:
            flush()
        elif s.startswith(":::note"):
            flush()
            title, body = s[len(":::note"):].strip(), []
            i += 1
            while i < len(lines) and lines[i].strip() != ":::":
                body.append(lines[i].strip())
                i += 1
            note = {"_type": "note", "_key": key(), "text": " ".join(x for x in body if x)}
            if re.search(r"\]\(|\*\*", note["text"]):
                problems.append("links and bold are not supported inside a :::note (plain text only); move the link into a paragraph")
            if title:
                note["title"] = title
            blocks.append(note)
        elif s.startswith("### "):
            flush(); blocks.append(block(s[4:], "h3"))
        elif s.startswith("## "):
            flush(); blocks.append(block(s[3:], "h2"))
        elif s.startswith("# "):
            problems.append(f"h1 in the body: {s[:60]}")
        elif s.startswith("> "):
            flush(); blocks.append(block(s[2:], "blockquote"))
        elif re.match(r"^[-*] ", s):
            flush(); blocks.append(block(s[2:], list_item="bullet"))
        elif re.match(r"^\d+\. ", s):
            flush(); blocks.append(block(re.sub(r"^\d+\.\s+", "", s), list_item="number"))
        elif s.startswith("!["):
            flush()
            m = FIG.match(s)
            if not m:
                problems.append(f"bad image line: {s[:80]}")
            else:
                images.append(m.group(2))
                fig = {"_type": "figure", "_key": key(), "alt": m.group(1), "_image": m.group(2)}
                if m.group(3):
                    fig["caption"] = m.group(3)
                blocks.append(fig)
        elif s.startswith("|") or s.startswith("<"):
            problems.append(f"tables and HTML are not supported: {s[:60]}")
        else:
            para.append(s)
        i += 1
    flush()
    return blocks, images


# ---------- Drafts ----------
def load(path):
    text = open(path, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        raise SystemExit(f"{path}: no front matter")
    meta = yaml.safe_load(m.group(1))
    problems = []
    body, images = to_portable_text(m.group(2), problems)
    return meta, body, images, problems


def image_file(img_id):
    for ext in ("jpg", "jpeg", "png", "webp"):
        p = os.path.join(ROOT, "blog", "assets", f"{img_id}.{ext}")
        if os.path.exists(p):
            return p
    return None


def words(body):
    return sum(len(c["text"].split()) for b in body if b["_type"] == "block" for c in b["children"]) + sum(len(b["text"].split()) for b in body if b["_type"] == "note")


def check(meta, body, images, problems):
    p = list(problems)
    need = ["title", "slug", "excerpt", "category", "seoTitle", "seoDescription", "mainImage", "faq"]
    p += [f"missing {f}" for f in need if not meta.get(f)]
    if len(meta.get("title", "")) > 90: p.append("title over 90 characters")
    if not SLUG_RE.match(meta.get("slug", "")): p.append("slug not lowercase-hyphens")
    if not 60 <= len(meta.get("excerpt", "")) <= 220: p.append(f"excerpt {len(meta.get('excerpt',''))} chars (60-220)")
    if len(meta.get("seoTitle", "")) > 60: p.append(f"seoTitle {len(meta['seoTitle'])} chars (max 60)")
    if len(meta.get("seoDescription", "")) > 160: p.append(f"seoDescription {len(meta['seoDescription'])} chars (max 160)")
    if meta.get("category") not in CATEGORIES: p.append(f"unknown category {meta.get('category')!r}")
    for b in body:
        for d in b.get("markDefs", []):
            h = d["href"]
            if not re.match(r"^(/|https?://|mailto:|tel:)", h): p.append(f"bad link {h}")
            if h.startswith("/") and not re.match(r"^/[a-z0-9/-]*/(#[a-z0-9-]+)?$", h): p.append(f"internal link without trailing slash or lowercase: {h}")
    ids = [meta.get("mainImage", {}).get("id")] + images
    missing = [i for i in ids if i and not image_file(i)]
    return p, missing


# ---------- Sanity HTTP ----------
def req(method, url, token, data=None, ctype="application/json"):
    r = urllib.request.Request(url, data=data, method=method, headers={"Authorization": f"Bearer {token}", "Content-Type": ctype})
    with urllib.request.urlopen(r, timeout=60) as res:
        return json.loads(res.read())


def upload(path, token):
    ctype = mimetypes.guess_type(path)[0] or "image/jpeg"
    url = f"https://{PROJECT}.api.sanity.io/{API}/assets/images/{DATASET}?filename={os.path.basename(path)}"
    return req("POST", url, token, open(path, "rb").read(), ctype)["document"]["_id"]


def mutate(mutations, token):
    url = f"https://{PROJECT}.api.sanity.io/{API}/data/mutate/{DATASET}?returnIds=true"
    return req("POST", url, token, json.dumps({"mutations": mutations}).encode())


def review_passed(path):
    rev = os.path.join(ROOT, "blog", "reviews", os.path.basename(path))
    if not os.path.exists(rev):
        return False
    verdicts = re.findall(r"Verdict:\s*\**\s*(PASS|REVISE)", open(rev, encoding="utf-8").read())
    return bool(verdicts) and verdicts[-1] == "PASS"  # the latest round counts


def publish(path, meta, body, token, date):
    cache = {}

    def asset(img_id):
        if img_id not in cache:
            cache[img_id] = upload(image_file(img_id), token)
        return {"_type": "reference", "_ref": cache[img_id]}

    for b in body:
        if b["_type"] == "figure":
            b["asset"] = asset(b.pop("_image"))
    cat = meta["category"]
    cat_id = f"category-{slugify(cat)}"
    muts = [
        {"createIfNotExists": {"_id": cat_id, "_type": "category", "title": cat, "slug": {"_type": "slug", "current": slugify(cat)}, "description": CATEGORIES[cat], "order": CATEGORY_ORDER.index(cat) + 1}},
        {"createIfNotExists": {"_id": "author-nirman", "_type": "author", "name": "Nirman", "role": "Websites, SEO and software, Nirman", "bio": "Nirman designs and builds websites, runs SEO, AEO and GEO, and builds custom software, apps and Nirman CRM for businesses in India and worldwide."}},
    ]
    doc = {
        "_id": f"post-{meta['slug']}", "_type": "post", "title": meta["title"],
        "slug": {"_type": "slug", "current": meta["slug"]}, "excerpt": meta["excerpt"],
        "category": {"_type": "reference", "_ref": cat_id}, "author": {"_type": "reference", "_ref": "author-nirman"},
        "publishedAt": date, "mainImage": {"_type": "image", "asset": asset(meta["mainImage"]["id"]), "alt": meta["mainImage"]["alt"]},
        "body": body, "seoTitle": meta["seoTitle"], "seoDescription": meta["seoDescription"], "hidden": False,
        "faq": [{"_type": "qa", "_key": key(), "question": f["q"], "answer": f["a"]} for f in meta.get("faq", [])],
    }
    muts.append({"createOrReplace": doc})
    mutate(muts, token)
    return doc["_id"]


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    opts = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
    if not args or args[0] not in ("check", "publish"):
        raise SystemExit(__doc__)
    files = args[1:] or sorted(glob.glob(os.path.join(ROOT, "blog", "drafts", "*.md")))
    token = os.environ.get("SANITY_WRITE_TOKEN", "")
    date = opts.get("date") or datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    if args[0] == "publish" and not token:
        raise SystemExit("Set SANITY_WRITE_TOKEN (Editor token from sanity.io/manage).")
    failed = 0
    for f in files:
        meta, body, images, problems = load(f)
        p, missing = check(meta, body, images, problems)
        name = os.path.basename(f)
        print(f"{name}: {words(body)} words, {len(meta.get('faq') or [])} FAQs, images {[meta.get('mainImage',{}).get('id')] + images}")
        for x in p:
            print(f"  PROBLEM {x}")
        if missing:
            print(f"  missing image files in blog/assets/: {missing}")
        if args[0] == "publish":
            if p or missing:
                print("  skipped: fix the problems first"); failed += 1; continue
            if not review_passed(f):
                print("  skipped: review in blog/reviews/ is not PASS"); failed += 1; continue
            print(f"  published as {publish(f, meta, body, token, date)}")
        elif p:
            failed += 1
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
