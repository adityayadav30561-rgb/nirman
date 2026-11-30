# Review: 02 builder-website-design

Reviewed 2026-11-30 against `blog/BRIEF.md` (external link cap 8; every
statistic or legal claim linked in the body) and `blog/KEYWORDS.md` row 2.

Draft: `blog/drafts/02-builder-website-design.md`
Image brief: `blog/images/02-builder-website-design.md`

## Checks run

- `python3 tools/blog/sanity_import.py check ...`: 2,182 words, 7 FAQs,
  images B02-1 to B02-3. No PROBLEM lines (only the expected missing image
  files).
- Measured: title 58 chars, seoTitle 51, seoDescription 155, excerpt 206
  (two sentences), slug `builder-website-design` (22). Primary keyword in
  title, slug, first 100 words, two H2s, seoTitle and seoDescription.
- First paragraph under each question H2: 56, 55, 57, 57, 60 words (all in
  40 to 60). FAQ answers: 61, 56, 53, 53, 56, 55, 52 words (all in 40 to 70).
- Closing Nirman section: 128 words. Internal links: 6 distinct pages
  (`/services/websites/`, `/services/seo/`, `/work/websites/`,
  `/tools/seo-audit/`, `/get-a-quote/`, `/nirman-crm/`), all exist in
  `nirman-site/src/app/`. External links: 6, all in the body.
- Voice scan: no em or en dashes, no banned words, no American spellings
  ("programme", "colours", "enquiry" correct).
- Competitors (UK search "builder website design UK" and the two question
  keywords): the top results are agency sales pages (DotGO landing page,
  DotGO 2022 blog "Get your construction company online", One Base Media,
  Priority Pixels, Checkatrade lead articles). They are thin on UK specifics:
  none covers the FMB checklist, competent person schemes, CMA review rules,
  service-area profiles or quoting questions. This draft out-covers them
  clearly once the facts below are corrected.

## Sources opened

1. GOV.UK Business population estimates 2025: says "885,000 or 16%" of SMEs
   in construction at the start of 2025. Accurate but **superseded**: the
   2026 release (published 5 November 2026) says "the sector with the
   largest number of SMEs (846,000 or 15%) was construction" at the start of
   2026. See required change 1.
2. FMB "How to choose a trusted builder": 10-point checklist, "no single
   qualification or licence", "checking more than reviews or whether they
   have an impressive website", "verify it rather than relying on a logo on
   a van or website", three itemised written quotes. All quoted correctly.
3. GOV.UK competent person schemes (updated 17 September 2026): self-certify
   instead of building regulations approval; Fensa, CompetentRoofer (run by
   the National Federation of Roofing Contractors), Certsure trading as
   NICEIC, NAPIT all listed. Correct. NFRC itself is not a scheme (change 4).
4. Google Business Profile Help 7091: relevance, distance, prominence; links
   and review count; "More reviews and positive ratings can help your
   business's local ranking". Correct.
5. CMA208 fake reviews guidance (PDF, para 4.3): suppressing genuine
   negative reviews or selectively promoting positive ones may infringe the
   law. Correct. Para 4.5 also names "encouraging just those who are
   satisfied to leave reviews" as cherry-picking, which the draft's own
   advice breaks (change 2).
6. ICO "Cookies and similar technologies" (PECR guide): the page itself now
   says it "is based on the previous version" of the guidance. Since
   5 February 2026 the Data (Use and Access) Act 2025 exempts cookies used
   solely for statistical purposes from consent, provided users get clear
   information and a simple, free way to object (ICO final guidance, "What
   are the exceptions?"). The FAQ's "such as analytics ... you need the
   visitor's consent first" is **out of date** (change 3).

## Scores

- Search intent and coverage against the UK top 3: 22 / 25
- On-page SEO (keyword placement, title, description, slug, headings, links): 18 / 20
- AEO (question headings, 40 to 60 word answers, lists, checklist, FAQ): 14 / 15
- GEO (quotable sourced facts, entities, E-E-A-T, UK depth): 10 / 15
- Writing quality and voice: 9 / 10
- Conversion (Nirman mentions, CTAs): 8 / 10
- Image brief complete and usable: 5 / 5

**Total: 86 / 100**

No hard rule broken (no prices, CTAs correct, no PPC or social media
services, no invented clients or UK claims, image prompts exclude text and
logos). The score clears 85, but two facts are out of date and one piece of
advice contradicts the CMA guidance the article cites, so it cannot pass.

Verdict: REVISE

## Required changes

1. **Update the statistic to the 2026 release** (line 43). Replace
   "At the start of 2025, construction had the largest number of small and
   medium-sized firms of any sector in the UK: [885,000, or 16% of all
   SMEs](https://www.gov.uk/government/statistics/business-population-estimates-2025/business-population-estimates-for-the-uk-and-regions-2025-statistical-release), according to the Department for Business and Trade."
   with
   "At the start of 2026, construction had the largest number of small and
   medium-sized firms of any sector in the UK: [846,000, or 15% of all
   SMEs](https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release), according to the Department for Business and Trade."
   Update the matching `sources` entry (URL and "At the start of 2026 the
   largest number of UK SMEs, 846,000 or 15%, were in construction").

2. **Fix the review advice that the CMA treats as cherry-picking** (line
   106). CMA208 para 4.5 lists "encouraging just those who are satisfied to
   leave reviews". Replace
   "**Ask every happy client for a review.** Do it at handover, when they are pleased, with a direct link."
   with
   "**Ask every client for a review.** Do it at handover, with a direct link, and ask everyone, not only the clients you expect to be pleased."
   Optionally add to the "Reviews, and the rules on them" paragraph: "The
   same guidance warns against asking only satisfied customers to leave
   reviews." (already covered by the CMA link there).

3. **Bring the cookie advice up to date (Data (Use and Access) Act 2025).**
   - FAQ "Does a builder website need a cookie banner?": replace the answer
     with: "Advertising and most tracking cookies still need the visitor's
     consent under PECR. Since February 2026, the ICO says simple analytics
     used only to see how your own site is used can be set without consent,
     if you explain them clearly and give an easy way to opt out. A site
     with only essential cookies may need no banner. Keep your privacy notice
     clear about what your quote form collects." (about 60 words; check the
     count stays 40 to 70).
   - Checklist line 96: replace the link and wording with
     "A privacy notice and, if you use advertising or tracking cookies, a [consent banner that meets ICO guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/)"
     so the legal claim in the FAQ is linked in the body to current
     guidance.
   - Replace the ICO `sources` entry with that URL, supports: "PECR as
     amended by the Data (Use and Access) Act 2025: consent needed except
     for strictly necessary, statistical-purposes (analytics), appearance
     and similar exceptions; statistical and appearance exceptions require
     clear information and a simple, free way to object."

4. **NFRC is a trade body, not a scheme** (line 142). Replace
   "Show your scheme registration (NFRC or CompetentRoofer)"
   with
   "Show your NFRC membership and, if you are registered, CompetentRoofer, the competent person scheme run by the NFRC".

5. **Do not imply existing builder clients** (line 173). Work.ts has no
   builder, roofer, kitchen or landscaping projects. Replace
   "At Nirman we build websites for builders, roofers, kitchen fitters and landscapers around what wins work:"
   with
   "At Nirman we would build your site around what wins work for builders, roofers, kitchen fitters and landscapers:"

## Suggestions (optional)

- Name commercial accreditations in "Construction company website design"
  (CHAS, Constructionline, SafeContractor, ISO 9001 and ISO 45001); buyers
  check these and AI answers like named entities.
- Add one line on accessibility (alt text on project photos, readable
  contrast, forms usable by keyboard); BRIEF section 5 lists it under UK
  depth and no competitor covers it.
- "Many homeowners will first see your site on a mobile phone" could carry
  an Ofcom figure on smartphone use (linked) to give AI tools a quotable
  fact; leave as is if you cannot verify one.
- In the GBP H3, link Google's service-area business help page for "remove
  your home address", to back the advice with Google's own wording.
- FAQ "Should a builder show prices": "Homeowners are told to compare
  itemised written quotes" could say "The FMB tells homeowners..." to make
  the attribution explicit.

## Round 2

Re-reviewed 2026-11-30 (draft as committed in `9da2eb6`).

### Checks run

- Sanity check: 2,276 words, 7 FAQs, images B02-1 to B02-3. No PROBLEM
  lines; the draft has no `:::note` blocks, so the new plain-text rule does
  not bite. Only the expected missing image files.
- Question-heading answers: 56, 55, 57, 57, 60 words. FAQ answers: 61, 56,
  54, 53, 56, 64, 52 words. All within limits.
- External links: 6, all in the body; internal links unchanged (6 pages,
  all exist). Voice scan clean: no dashes, banned words or American
  spellings.
- New and changed sources re-opened: the 2026 business population release
  (HTTP 200; "846,000 or 15%" of SMEs in construction at the start of
  2026, published 5 November 2026) and the ICO "What are the exceptions?"
  page (HTTP 200; statistical purposes exception, with clear information
  and "a simple means of objecting, free of charge"). Both match the text.

### Required changes from Round 1

1. Statistic updated to 846,000 / 15%, start of 2026, linked to the 2026
   release; `sources` updated. Done.
2. Review step now reads "Ask every client for a review ... not only the
   clients you expect to be pleased", and the reviews section adds the CMA
   warning on asking only satisfied customers (para 4.5). Done.
3. Cookie FAQ rewritten; checklist line and `sources` now point to the
   ICO's current storage and access technologies guidance. The FAQ says
   "Since the Data (Use and Access) Act 2025 changes" rather than a date.
   Judgement: accurate and evergreen (the PECR changes came from that Act
   and are in force), and the body link carries the detail, so this is
   acceptable. The wording is slightly awkward (see suggestion). Done.
4. Roofing line now separates NFRC membership from CompetentRoofer, the
   NFRC's competent person scheme (confirmed on the GOV.UK list). Done.
5. Closing section now says "we would build your site", with no implied
   builder clients. Done.

Suggestions also taken up: commercial accreditations named (CHAS,
Constructionline, SafeContractor, ISO 9001, ISO 45001), an accessibility
line (alt text, contrast, keyboard-usable form), and "The FMB tells
homeowners..." in the prices FAQ. None of these adds a statistic or legal
claim that needs a source.

Nothing new broke: no prices, CTAs still "Get a quote" and "Book a demo",
no PPC or social media services, no invented clients or UK claims.

### Scores (Round 2)

- Search intent and coverage against the UK top 3: 23 / 25
- On-page SEO: 19 / 20
- AEO: 14 / 15
- GEO: 13 / 15
- Writing quality and voice: 9 / 10
- Conversion: 9 / 10
- Image brief: 5 / 5

**Total: 92 / 100**

Verdict: PASS

### Required changes

None.

### Suggestions (optional)

- Cookie FAQ: "Since the Data (Use and Access) Act 2025 changes, the ICO
  says" can read as if "changes" were a verb. Consider "Since the Data (Use
  and Access) Act 2025 changed the rules, the ICO says".
- Still open from Round 1: an Ofcom mobile-use figure (only if verified)
  and a link to Google's service-area business help page.
