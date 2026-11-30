"""Collect Google autocomplete suggestions (UK, English) for seed phrases.
Usage: python3 tools/autocomplete.py out.json "seed one" "seed two" ...
Each seed is also expanded with question words and a-z suffixes is skipped
to stay light; pass the variants you want as seeds."""
import json, sys, time, urllib.parse, urllib.request
out, seeds = sys.argv[1], sys.argv[2:]
res = {}
for q in seeds:
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "gl": "uk", "hl": "en-GB", "q": q})
    try:
        with urllib.request.urlopen(url, timeout=10) as r:
            res[q] = json.loads(r.read().decode("utf-8", "replace"))[1]
    except Exception as e:
        res[q] = [f"ERROR {e}"]
    time.sleep(0.3)
json.dump(res, open(out, "w"), indent=1, ensure_ascii=False)
