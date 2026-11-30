# Review: 04 law-firm-website-design-uk-solicitors

Reviewed 2026-11-30 against `blog/BRIEF.md` (incl. the 2026-11-30 change:
up to 8 external links, and every statistic or legal claim linked in the
body) and `blog/KEYWORDS.md` row 4.

## Round 1

### Checks run

- `python3 tools/blog/sanity_import.py check ...`: no PROBLEM lines (2,285
  words, 6 FAQs, images B04-1 to B04-4; image files missing, as expected).
- Lengths: title 60, seoTitle 50, seoDescription 148, excerpt 205, slug 37.
  Body about 2,290 words (brief: 1,800 to 2,400).
- Answers under question H2s: 55, 47, 56, 57, 58 words (all within 40 to
  60). FAQ answers: 60, 62, 59, 59, 64, 63 words (all within 40 to 70).
- Lists: one numbered list (10 steps), bullet lists, checklist of 12 items.
- Internal links (6): `/services/websites/`, `/get-a-quote/` (x2),
  `/tools/seo-audit/`, `/services/seo/`, `/work/`, `/nirman-crm/`. All
  routes exist in `nirman-site/src/app/`.
- External links in the body (6): SRA Transparency Rules, SRA year three
  evaluation, SRA badge Q&A, SRA Code of Conduct, Google Business Profile
  guidelines, Google Search Central. Six more sources sit only in the front
  matter (see required change 3).
- Voice: no em or en dashes, no banned words, British spelling throughout
  ("lasting powers of attorney" is correct UK usage). One cliché ("leaky
  bucket").
- Hard rules: no Nirman prices or price ranges; CTAs are "Get a quote" and
  "Book a demo" with the right links; ads mentioned only as "if you already
  run ads" (allowed); no PPC or social media services offered; no invented
  clients, stats or UK clients. One phrase stretches Nirman's experience
  (required change 9). Image prompts exclude text, logos, the SRA logo, the
  Google logo and WhatsApp/Instagram/Facebook logos. No rule break found.

### Sources opened (all returned 200)

| Source | Verdict |
|---|---|
| SRA Transparency Rules | Confirmed: version in effect from 11 April 2025; Rule 1 service list and 1.5 contents (total/average/range, basis, experience and qualifications, disbursements, VAT amount, key stages and timescales, what is not included); "clear and accessible and in a prominent place"; Rule 2 complaints; Rule 3 no website = on request; Rule 4 SRA number and badge, "authorised and regulated by the Solicitors Regulation Authority" on letterhead and emails. Rule 1 does not require staff to be *named* (draft overstates, change 6). Does not say "the SRA monitors compliance" (change 4). |
| SRA complaints guidance | Confirmed: template wording "developed ... with the Legal Ombudsman", not mandatory. |
| SRA badge Q&A (redirects to `/solicitors/resources/fees/digital-badge-q-a/`) | Confirmed: mandatory 25 Nov 2019; Yoshki code; works only on domains in mySRA; click leads to SRA page; daily validation and current date; still state SRA number; website only; free; 79% of nearly 2,000; "allow at least 24 hours"; "we will monitor compliance". |
| SRA clickable logo page (redirects to `/solicitors/resources/fees/clickable-logo`) | Confirmed 24 hours, three colours, Welsh. |
| SRA year three evaluation (24 Oct 2023, Economic Insight) | Confirmed 88% badge, 42% all price info (of firms offering the listed services), 55% individuals / 60% SMEs compared, 51% aware of review sites, 15% to 55%, 48%. "SMEs" are small **and medium** enterprises, not "small businesses" (change 5). Data is three years old and undated in the body (change 5). |
| SRA Code of Conduct | Confirmed 8.8, 8.9, 8.10. |
| SRA "who we are" | Confirmed: all solicitors and most law firms in England and Wales. |
| SLCC about us | Confirmed: first point of contact for all complaints about lawyers in Scotland. |
| Google Search Central, helpful content | Confirmed YMYL and E-E-A-T weight; bylines. |
| Google Business Profile guidelines | Confirmed individual practitioners (lawyers), one profile per location, no profiles per specialisation. |
| web.dev Core Web Vitals | Confirmed LCP 2.5 s, INP 200 ms, CLS 0.1. |
| ICO PECR cookies page | **Out of date.** The page now says it "is based on the previous version of the detailed cookies guidance". The ICO's current guidance on storage and access technologies (last updated 29 April 2026) reflects the Data (Use and Access) Act 2025, which added exceptions (for example "statistical purposes" and "appearance") with a simple means of objecting. The draft's "get active consent before setting any cookie that is not essential" is no longer accurate as stated (change 2). |
| W3C WCAG overview | Confirmed WCAG 2.2 current. |

Also opened for the SERP gap: SRA news release "SRA issues first fixed
penalties" (16 Nov 2023): £750 fixed penalties to three firms for
transparency breaches (missing key stages and timescales, staff experience
and qualifications, disbursements and VAT), possible further £1,500; and
"SRA issues more fixed penalties" (9 Jan 2024): seven more firms.

### SERP comparison (UK intent)

Searched "law firm website design UK solicitors", "what must a solicitor's
website show SRA transparency rules digital badge", "how much does a law
firm website cost UK". Results are agency pages (Intellistart, Magnify Lab,
Whitehat SEO, Clio UK, Kolonell, localpage.uk), the Law Society's "10 steps"
blog and the SRA itself. Clio, the Law Society and Magnify Lab's guide
blocked curl (403); Whitehat SEO, Intellistart, Legal Futures and Magnify
Lab's cost page were read.

- **The draft beats them on** SRA accuracy and depth (the full Rule 1 list
  and 1.5 contents, badge mechanics, the 24-hour mySRA delay, complaints
  template), the Google Business Profile individual-practitioner rule (no
  competitor has it), sourced consumer research, and a redesign plan. It
  answers cost with factors, which suits our rules. Competitors quote
  unsourced agency prices and stats.
- **The strongest competitor (Whitehat SEO, 2,800 words) has what the
  draft lacks:** SRA enforcement (fixed penalties of £750 and £1,500), schema
  markup for legal sites (LegalService, LocalBusiness, FAQPage), site
  structure for practice areas (hub and spoke), CMS choice, redesign
  timeline, and "optimise for AI search". The draft touches structured data
  only in one FAQ.
- **Freshness:** the newest figures are from October 2023 and the cookie
  guidance is stale; competitors present themselves as 2025/2026.
- With the required changes it should out-rank the agency pages on depth
  and trust; without enforcement and schema it is on a par with Whitehat.

### Slug

`law-firm-website-design-uk-solicitors` is long and ends in a word that
adds nothing for ranking ("solicitors" is already in the title, headings
and body). Slug words are a minor signal, but a shorter exact-match slug is
cleaner in results, easier to share and matches the sibling articles
(`dental-practice-website-design-uk`, `accountant-website-design-uk`). The
article is unpublished, so changing it costs nothing now. Use
`law-firm-website-design-uk` (change 1).

### Scores

| Criterion | Max | Score |
|---|---|---|
| Search intent and coverage against the UK top 3 | 25 | 20 |
| On-page SEO (keyword placement, title, description, slug, headings, links) | 20 | 16 |
| AEO (question headings, 40 to 60 word answers, lists, checklist, FAQ) | 15 | 14 |
| GEO (quotable sourced facts, entities, E-E-A-T, UK depth) | 15 | 11 |
| Writing quality and voice | 10 | 9 |
| Conversion (Nirman mentions, CTAs) | 10 | 8 |
| Image brief | 5 | 5 |
| **Total** | **100** | **83** |

Verdict: REVISE

Below 85, one out-of-date legal claim (cookies), unsourced "most firms"
claims, and several claims sourced only in the front matter.

### Required changes

1. **Slug.** Change `slug: "law-firm-website-design-uk-solicitors"` to
   `slug: "law-firm-website-design-uk"`. (Renaming the draft and image-brief
   files to `04-law-firm-website-design-uk.md` is the coordinator's call;
   if renamed, move this review file too.)

2. **Cookies claim is out of date.** Replace "Follow ICO guidance on
   cookies: get active consent before setting any cookie that is not
   essential to the service the visitor asked for." with:
   "Follow the [ICO's guidance on cookies and similar technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/): advertising and most tracking cookies still need the visitor's consent before they are set, while the Data (Use and Access) Act 2025 added narrow exceptions, such as some analytics, that still need a simple way to object."
   Replace the front-matter source URL with the same link and update its
   `supports` line. Also update the checklist item "Cookie consent and a
   clear privacy notice" to "Cookie consent where needed and a clear
   privacy notice".

3. **Link every statistic and legal claim in the body, within 8 external
   links.** Use exactly these 8 body links: (1) SRA Transparency Rules,
   (2) SRA badge Q&A, (3) SRA year three evaluation, (4) SRA fixed penalties
   release (change 4), (5) SRA Code of Conduct, (6) Google Business Profile
   guidelines, (7) Google Search Central, (8) ICO storage and access
   guidance (change 2). To stay within 8:
   - **Badge facts:** move the badge Q&A link up into the first badge
     paragraph and use the final address: "The digital badge (the SRA calls
     it the clickable logo in its [badge Q&A](https://www.sra.org.uk/solicitors/resources/fees/digital-badge-q-a/)) has been mandatory since 25 November 2019." The 24-hour point is
     on that page too: change the `sources` entry for
     `.../transparency/digital-badge/` to point to the Q&A, or delete it.
     In the later sentence "According to the [SRA's badge Q&A](...)", drop
     the link and keep the words ("The same Q&A reports that an SRA online
     trial ...").
   - **Core Web Vitals:** remove the thresholds (sourced only in front
     matter). Replace "Google's Core Web Vitals set clear targets: the main
     content should load within 2.5 seconds, the page should respond to a
     tap within 200 milliseconds, and the layout should not jump around."
     with "Google's Core Web Vitals measure how fast the main content loads,
     how quickly the page responds to a tap and whether the layout jumps
     about; aim for a 'good' rating on all three on mobile." Remove the
     web.dev source.
   - **Scotland:** delete the `:::note Scotland differs` block from the body
     (the FAQ covers it). In the intro, replace "It is written for firms in
     England and Wales; Scotland has its own rules, noted below." with "It
     is written for firms in England and Wales; Scottish firms have their
     own rules, covered in the FAQ."
   - **WCAG:** "Build to the WCAG 2.2 AA accessibility standard" is a
     recommendation, not a claim; it may stay unlinked. Remove the W3C
     `sources` entry or keep it, but do not add a body link.

4. **"The SRA monitors compliance" is not on the linked page; replace it
   with the enforcement fact competitors use (verified at the source).**
   Replace "These are not optional extras. The current version of the
   rules has been in effect since 11 April 2025, and the SRA monitors
   compliance." with:
   "These are not optional extras. The current version of the rules has
   been in effect since 11 April 2025, and the SRA enforces them: in
   November 2023 it issued its [first fixed penalties](https://www.sra.org.uk/news/news/releases/2023/first-fixed-fines/), £750 each to three firms whose price pages left out key stages and timescales, staff experience or disbursements and VAT, with a further £1,500 possible if they still did not comply."
   Add the release to `sources`. (A regulator's fine is not a price for
   Nirman's services, so it is allowed.) Keep this paragraph's answer
   paragraph above unchanged so the 47-word snippet answer stays intact.

5. **Date and describe the SRA research accurately.**
   - Replace "Its [year three evaluation](...) found that 88% of firms
     surveyed" with "Its [year three evaluation](...), published in October
     2023, found that 88% of firms surveyed".
   - Replace "but only 42% said they were publishing all the required price
     and service information" with "but only 42% of firms offering the
     listed services said they published all the required price and service
     information".
   - Replace "55% of individuals and 60% of small businesses said they
     compared prices and services first" with "55% of individual clients
     and 60% of small and medium-sized businesses said they compared prices
     and services first".

6. **Rule 1 does not require names.** Replace "This also serves the SRA
   rule that price pages name the experience of those doing the work." with
   "It also gives you the material for the SRA rule that price pages
   describe the experience and qualifications of the people doing the work
   and their supervisors."

7. **Remove unsourced "most firms" claims.**
   - FAQ 2: replace "Most firms put the badge in the site-wide footer, so it
     appears on every page, and some also show it on the homepage." with
     "A common choice is the site-wide footer, so the badge appears on every
     page, often with a second badge on the homepage." (Recount: keep 40 to
     70 words.)
   - Image B04-2 caption in the draft: replace "Most firms meet the SRA's
     'prominent place' test with a site-wide footer." with "A site-wide
     footer puts the SRA details on every page."

8. **Do not present an interpretation as the rule.** Replace "In design
   terms, that means a proper web page linked from the service page, not a
   scanned PDF." with "The safest way to meet that is a proper web page
   linked from the service page; a scanned PDF three clicks deep risks
   failing it."

9. **Do not imply experience with professional firms.** The work page shows
   restaurants, villas, laundry and online stores, not law or professional
   firms. Replace "Nirman designs and builds websites for professional firms
   that need to be trusted and found. For a law firm, we would build" with
   "Nirman designs and builds websites for businesses that need to be
   trusted and found. For a law firm, we would build".

10. **Add a short structured data section (SERP gap).** Under "How do law
    firms get more clients from their website?", after "Expertise matters
    more in law", add an H3 of 60 to 90 words, no new external link, e.g.:
    "### Structured data helps Google and AI read your firm" / "Add
    structured data (schema markup) so search engines and AI tools can read
    your firm's details without guessing: your firm name, offices, opening
    hours and phone number, each practice area as a service, each solicitor
    as a person linked to the firm, and the questions and answers on your
    guides. It does not guarantee a rich result, but it removes doubt about
    who you are and what you do." Keep the body at or under 2,400 words
    (removing the Scotland note in change 3 frees about 45 words).

11. **Cliché.** Replace "A website that produces enquiries nobody answers
    until next week is a leaky bucket." with "A website that produces
    enquiries nobody answers until next week wastes the work that won
    them."

12. **Re-run the checks** after editing: `sanity_import.py check` with no
    PROBLEM lines, answers under question H2s still 40 to 60 words, FAQ
    answers 40 to 70, body 1,800 to 2,400 words, 4 to 7 internal links,
    no more than 8 external links in the body, and every `sources` URL
    either linked in the body or supporting only an FAQ answer.

### Suggestions (optional)

- seoTitle: "Law Firm Website Design UK: SRA Rules, Pages and SEO" (52) gives
  a sharper reason to click than "A Guide for Solicitors" and puts the
  differentiator (SRA rules) in the result.
- Excerpt: make the second sentence an answer, not a table of contents,
  e.g. "It must show your SRA number, live digital badge, complaints
  procedure and, for listed services, prices; the rest is clear pages per
  problem and fast replies."
- Mention that Rule 1 does not apply to publicly funded (legal aid) work,
  a detail practitioners will look for.
- FAQ 4 (reviews): the Digital Markets, Competition and Consumers Act 2024
  bans fake reviews and concealed incentivised reviews; one sentence would
  add UK depth (only if sourced, e.g. GOV.UK or CMA, within the link cap or
  in front-matter sources for the FAQ).
- FAQ 1: "the many clients who compare firms online first" slightly
  stretches the research (it measured comparing, not comparing online).
  "the many clients who compare firms before choosing" is exact.
- Line 117: "This is the kind of site we build at Nirman" reads more
  honestly than "This is the work we do at Nirman" in a law-firm context.
- Badge: the Q&A says a firm with several websites should allow up to 5
  working days after adding them in mySRA; worth a clause in the bullet.
- Consider a round-2 article "SRA rules for solicitor websites" that goes
  deeper on enforcement and the price-page template, linked from here.

## Round 2

Re-reviewed 2026-11-30: draft `blog/drafts/04-law-firm-website-design-uk.md`
and image brief `blog/images/04-law-firm-website-design-uk.md` (renamed for
the new slug).

### Checks run

- `sanity_import.py check`: no PROBLEM lines; 2,388 words (within 2,400),
  6 FAQs, images B04-1 to B04-4 (files missing, as expected). No `:::note`
  blocks remain (the Scotland note was removed), so the plain-text rule is
  met.
- Lengths: title 60, seoTitle 52, seoDescription 148, excerpt 200, slug 26.
- Answers under question H2s: 55, 47, 56, 57, 58 words. FAQ answers: 60,
  61, 59, 59, 64, 63 words.
- Primary keyword in the first 100 words, title, seoTitle, seoDescription,
  slug and an H2.
- External links in the body: 8, all distinct (cap is 8). Internal links:
  7 (6 distinct pages, all routes exist).
- Voice: no dashes, no banned words or clichés, British spelling
  ("medium-sized" is the only "-ized" form, correctly).
- Hard rules: no Nirman prices (the only £ figures are the SRA's £100,000
  rule threshold and its £750 and £1,500 fines); CTAs "Get a quote" and
  "Book a demo"; the ads sentence was removed; no PPC or social media
  services; no invented or UK clients; closing now says "businesses".
  Image brief unchanged apart from the title line; still compliant.

### Sources re-opened

- SRA first fixed penalties release (final URL
  `https://www.sra.org.uk/news/news/releases/2023/first-fixed-fines/`,
  200): 16 November 2023, £750 to three firms for transparency breaches
  (key stages and timescales, experience and qualifications, disbursements
  and VAT), further £1,500 possible. Body sentence matches.
- SRA badge Q&A (final URL `/solicitors/resources/fees/digital-badge-q-a/`,
  200, no redirect): 25 Nov 2019, Yoshki, mySRA, daily date check, 24
  hours, up to 5 working days for several websites, still state SRA
  number, 79% of nearly 2,000. All match.
- ICO guidance on storage and access technologies (200): updated for the
  Data (Use and Access) Act 2025; the exceptions chapter confirms the
  "statistical purposes" exception and the "simple means of objecting",
  and that no advertising purpose meets the strictly necessary exception.
  The body sentence ("advertising and most tracking cookies still need
  consent ... narrow exceptions, such as some analytics, that still need a
  simple way to object") is accurate. Note the ICO marks parts of this
  guidance as still in draft; the wording is hedged enough.
- SRA Transparency Rules, rule 1.2: "Rule 1.1 does not apply to publicly
  funded work." Body sentence matches.
- Year three evaluation: new wording (published October 2023; 42% "of
  firms offering the listed services"; "small and medium-sized
  businesses") matches the report.

### Required changes from Round 1

1. Slug `law-firm-website-design-uk`: done.
2. Cookies sentence rewritten, ICO link and source updated, checklist item
   changed: done, and accurate.
3. Eight body links exactly as specified; badge Q&A moved to the first
   badge paragraph with the final URL; CWV thresholds and web.dev removed;
   Scotland note removed and intro reworded; WCAG unlinked: done. The SRA
   "who we are" and SLCC sources remain in front matter supporting only
   FAQ 3, which is acceptable.
4. Fixed penalties sentence replaces "monitors compliance": done.
5. Research dated and described accurately: done.
6. "describe the experience and qualifications ... and their
   supervisors": done.
7. "Most firms" removed from FAQ 2 and the B04-2 caption: done.
8. PDF sentence softened: done.
9. "businesses" in the closing section: done.
10. Structured data H3 (69 words, no link, no overclaim: "It does not
    guarantee a rich result"): done. It covers firm details, practice
    areas as services, solicitors as people and FAQs, which closes the gap
    with the strongest competitor.
11. Cliché replaced: done.
12. Checks re-run: all within limits (see above).

Optional suggestions also taken: new seoTitle, answer-first excerpt,
legal-aid exclusion, FAQ 1 wording, "kind of site we build", the 5
working days.

### Scores

| Criterion | Max | Score |
|---|---|---|
| Search intent and coverage against the UK top 3 | 25 | 23 |
| On-page SEO | 20 | 19 |
| AEO | 15 | 14 |
| GEO | 15 | 14 |
| Writing quality and voice | 10 | 9 |
| Conversion | 10 | 9 |
| Image brief | 5 | 5 |
| **Total** | **100** | **93** |

Verdict: PASS

No rule breaks, every statistic and legal claim in the body is linked to a
source I opened and checked.

### Required changes

None.

### Suggestions (optional)

- "That is the gap most firms still need to close." The 2023 data supports
  "more than half" (the SRA's own phrase) but not "still" today. Consider
  "In 2023 that was the gap for more than half of them."
- Optionally mention the SRA's January 2024 round of fixed penalties (seven
  more firms) if a link slot frees up later; it shows enforcement is
  ongoing.
- The Digital Markets, Competition and Consumers Act 2024 ban on fake
  reviews would still add depth to FAQ 4 if sourced.
