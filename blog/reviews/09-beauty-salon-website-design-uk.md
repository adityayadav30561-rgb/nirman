# Review: 09 beauty-salon-website-design-uk

Reviewed 2026-11-30 against `blog/BRIEF.md` (sections 2, 3, 5, 8) and
`blog/KEYWORDS.md` row 9. Draft: `blog/drafts/09-beauty-salon-website-design-uk.md`.
Image brief: `blog/images/09-beauty-salon-website-design-uk.md`.

## Checks run

- `sanity_import.py check`: 2,359 words, 7 FAQs, images B09-1 to B09-4. No
  PROBLEM lines (only the expected missing image files). Body is 41 words
  under the 2,400 ceiling, so the additions below must be paid for with cuts.
- SERP ("beauty salon website design UK", "what should a salon website
  include", "can aesthetics clinic advertise Botox on website ASA rules").
  Page one for the primary keyword is vendor and agency pages (Zenoti UK,
  NHBF blog, DotGO, Steony, Jamie McKaye, Wix, UENI, Nettl). Opened Zenoti UK
  (best of them: booking, menu, gallery, local SEO, an unsourced "64% mobile"
  figure), NHBF's blog and Steony: none covers the ASA/CAP rules, the DHSC
  consultation, UK GDPR health data, skin-test policy or cookies. The
  question queries return US/generic builder content (Square, IONOS, Booksy,
  Phorest) and, for the Botox query, ASA pages only. This draft beats the
  field on depth, UK specificity and answer quality, and is the only page
  that joins "salon website" with "aesthetics advertising rules". Gap against
  the field: no sourced UK figure on how clients search or book.
- Sources: all 12 front-matter URLs opened with curl, plus the DHSC
  consultation document, the ASA Botox FAQs and the 2023 licensing response
  body. Results below.
- Internal links: `/services/websites/`, `/get-a-quote/`, `/tools/seo-audit/`,
  `/services/seo/`, `/nirman-crm/` (5 unique; all routes exist in
  `nirman-site/src/app/`). External links in body: 6.

### Source check

| Claim in draft | Source | Result |
|---|---|---|
| Botox is a POM, rule 12.12 bars advertising to the public; brands incl. Azzalure | ASA AdviceOnline, botulinum toxin (29 Oct 2025) | Correct |
| No reference in sponsored ad, homepage, logos, testimonials, hover text | same | Correct, but incomplete: the page also bars POM mentions in homepage small print and direct links from the homepage, and says a casual browser should not come across POM information with ease (HB Health of Knightsbridge). Draft omits this (legal risk) |
| "Beautox", hashtags, rule 12.18 endorsements | same | Correct |
| Before-and-after of Botox: "the ASA reads them as efficacy claims" | same: "likely to be interpreted ... as an efficacy claim" | Slightly overstated |
| Valterous Ltd, 18 Dec 2024, "cosmetic injections" | same | Correct |
| "a consultation for the treatment of lines and wrinkles"; balanced factual info as a possible option after consultation | same | Correct |
| Fillers may be called "cosmetic fillers" / "injected fillers" | same | Correct |
| Price list: no product claims, no pushing a medicine on price (FAQ) | same; ASA Botox FAQs adds that a Botox price on the homepage or a direct "Prices" link is unlikely to be acceptable, and price promotions are unlikely to be acceptable even on your own site | Correct but incomplete (FAQ 1) |
| Before-and-after must reflect genuine results; no retouching of the treated area | ASA "Cosmetic interventions and the CAP Code" | Correct, but **not linked in body** |
| Rule 12.25, under-18s, since 25 May 2022 | ASA news page | Correct. The cosmetic-interventions page also states the rule and adds that it covers marketers' own websites and media where 25% or more of the audience is under 18 |
| CAP Copy Advice free for standard enquiries | ASA bespoke copy advice | Correct (standard 3 to 5 working days free; paid faster options). Not a legal claim; unlinked is acceptable |
| DHSC consultation 21 Oct 2026, closes 13 Jan 2027; procedures, professions, CQC registration, 18+ | GOV.UK consultation page and consultation document | Correct (closes 11:59pm; exceptions for NHS and medical conditions omitted, acceptable) |
| "A local authority licensing scheme for lower-risk treatments is to follow" | 2023 licensing response (updated 7 Aug 2025) | Supported, but **not linked in body**, and stated more firmly than the source, which says further consultations and Parliamentary debate come first |
| Health data is special category data | ICO | Correct |
| Cookie consent with exception for essential cookies | ICO PECR cookies guide | Correct, but **not linked in body** |
| Allergy alert test at least 48 hours before | NHBF factsheet 2025 (PDF) | Correct |
| Local results: relevance, distance, prominence; reviews help | Google Business Profile help 7091 | Correct (the page's intro now says "popularity", its heading still says "Prominence"; fine) |
| Owners can add booking links; partners' links appear automatically | Google help 6218037 | Correct |
| Most specific LocalBusiness subtype | Google Search Central | Correct (HairSalon, BeautySalon, NailSalon, DaySpa are valid schema.org types) |

### Hard rules (BRIEF section 3)

- No Nirman prices; cost section gives factors only. Pass.
- Nirman service mentions end in "Get a quote" (`/get-a-quote/`); CRM CTA is
  "Book a demo" (`/nirman-crm/`). Pass.
- No PPC or social media services offered ("social media posts, paid ads"
  describes ASA scope only). Pass.
- No invented clients, stats or UK clients; no proof stretched. Pass.
- Image prompts exclude text, logos, WhatsApp/Instagram/Facebook logos,
  prices, watermarks. Pass.

### AEO/GEO mechanics

- Primary keyword in title, seoTitle, slug, excerpt, description, first
  sentence, a heading and the checklist heading. Secondary keywords used
  naturally ("hair salon website design", "aesthetics clinic website
  design", "salon website with online booking", "beauty salon SEO").
- Title 52 chars, seoTitle 52, seoDescription 151, excerpt 216 (two
  sentences), slug 30. All within limits.
- Answers under question headings: 57, 52, 58, 58, 53, 58, 56 words. All in
  40 to 60.
- Numbered list (7-step booking flow), bullet lists, checklist of 12 items.
- FAQ: 7 questions, 57 to 66 words each, not repeats of the H2s.
- Closing section about 109 words; audit tool, Get a quote, Book a demo.

### Voice

No em or en dashes, no banned words, British spelling throughout. Clear,
concrete, trade-specific ("balayage Harrogate" at 10 pm, colour processing
time). Minor: the client is "she" throughout, while the article also names
barbers.

## Scores

- Search intent and coverage against the UK top 3: 23/25
- On-page SEO: 16/20 (three legal claims sourced only in front matter)
- AEO: 14/15
- GEO: 11/15 (homepage/price-list rules incomplete in a legal-risk section; proposals stated too firmly)
- Writing quality and voice: 9/10
- Conversion: 9/10
- Image brief: 4/5

**Total: 86/100**

Verdict: REVISE

The score clears 85 and no section 3 rule is broken, but three legal claims
are sourced only in the front matter and the Botox section leaves out rules
that a clinic reading this could breach (homepage small print and links,
price lists). Those must be fixed before publishing.

## Required changes

Link budget after these changes: 8 external links (the maximum): NHBF, ASA
Botox, ASA cosmetic interventions, DHSC consultation, 2023 licensing
response, ICO special category, ICO cookies, Google 7091. The ASA news link
on rule 12.25 is replaced, not added.

1. **Link the before-and-after claim and fold rule 12.25 into the same
   link.** Replace the paragraph starting "For every other cosmetic
   procedure" with:
   "For other cosmetic procedures, the ASA's note on [cosmetic interventions and the CAP Code](https://www.asa.org.uk/news/cosmetic-interventions-and-the-cap-code.html) says before-and-after images must reflect genuine results, and retouching must not improve the treated area. CAP rule 12.25 says ads for cosmetic interventions must not be directed at under-18s, and that includes your own website and social media: no media aimed at under-18s, or where a quarter or more of the audience is under 18. Keep teenagers out of your imagery and your targeting."
   In front matter, extend the cosmetic-interventions `supports` to: "...;
   rule 12.25 applies to marketers' own websites, social media and
   influencer marketing; no placement in media aimed at under-18s or where
   25% or more of the audience is under 18." The 12.25 news URL may stay in
   `sources` or be removed.
2. **Complete the homepage and price-list rules** (from the linked ASA
   Botox page). Under "What you cannot say", add two bullets after the
   first one:
   "- No mention in small print at the foot of the homepage, and no direct link from the homepage to a page that names the medicine."
   "- No price list that makes claims or encourages a client to choose the medicine on price."
3. **Say how inner pages are reached.** In "What you can do", replace
   "Inner pages may give balanced, factual information about treatment options, but only as possible outcomes of that consultation."
   with
   "Inner pages may give balanced, factual information about treatment options, but only as possible outcomes of that consultation, and the ASA says a casual visitor should not come across them with ease: link to them from the consultation page, not the main menu."
4. **Soften the efficacy wording.** Replace "the ASA reads them as efficacy claims." with "the ASA is likely to treat them as efficacy claims."
5. **Hedge and link the licensing claim; retitle the H3.** Change
   "### Rules that are coming" to "### Proposed rules for clinics", and
   replace "A local authority licensing scheme for lower-risk treatments is to follow." with
   "The government also plans [local authority licensing for lower-risk treatments](https://www.gov.uk/government/consultations/licensing-of-non-surgical-cosmetic-procedures/outcome/the-licensing-of-non-surgical-cosmetic-procedures-in-england-consultation-response), which is likely to cover many high street salons, after further consultation and a vote in Parliament."
6. **Link the cookie rule.** Replace "The ICO's guidance says you must tell visitors" with "The ICO's [guidance on cookies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/) says you must tell visitors".
7. **Fix FAQ 1** (clinic part is incomplete). Replace the answer with (67 words):
   "Yes, for most treatments. Clients compare salons on their phones, and a menu with prices and durations answers their first question. Use \"from\" prices where the cost depends on hair length or a consultation. Clinics must keep prescription-only medicines off the homepage, and the ASA says a price list must not include product claims or push a medicine on price, so avoid money-off offers on anti-wrinkle treatment."
   Add to `sources`: `https://www.asa.org.uk/news/botox-frequently-asked-questions-faqs.html`
   supporting "a Botox price on the homepage or a direct 'Prices' link is
   unlikely to be acceptable; price promotions such as money off are
   unlikely to be acceptable even on your own website".
8. **Fix FAQ 3** to match change 3. Replace the answer with (69 words):
   "Not on the homepage or its small print, in logos, testimonials, hover text or sponsored ads, says the ASA. Clinic websites may give balanced, factual information about a prescription-only treatment, but only as a possible option after a consultation, on inner pages a casual visitor does not reach with ease. Lead with \"a consultation for the treatment of lines and wrinkles\" and let the prescriber decide face to face."
9. **Stay within 2,400 body words.** Changes 1 to 6 add about 75 words.
   Cut at least that many, for example:
   - Delete "You decide what a client reads first, and you build pages that rank for your name and your treatments for years, whichever app you use next." and replace with "And the pages you build keep ranking, whichever app you use next." (saves about 15)
   - Delete "Ongoing SEO and hosting are separate." (the bullets already say it; saves 6; the answer stays at 50 words)
   - Delete "Saying so on the site saves an awkward phone call on the day." (saves 13)
   - Delete "Each trade bends this a little." (saves 6)
   - Shorten "A good booking system or client record keeps this out of shared inboxes and paper folders." to "Good booking software keeps it out of shared inboxes." (saves 8)
   - Delete "It applies to hair salons, beauty salons, nail and lash studios, barbers and clinics alike." only if still over (saves 15).
   Re-run `sanity_import.py check` and confirm the body is 2,400 words or
   fewer and the answer under "What are the advertising rules..." is still
   58 words (unchanged).

## Suggestions

- Add one internal proof link where it fits honestly, e.g. after the Nirman
  mention: "See [websites we have built](/work/websites/)." (6 internal
  links; no claim of salon clients).
- Vary the client pronoun once or twice ("a client", "he" in a barber
  example) since the article covers barbers.
- Move B09-4 to sit after the H3 "A page for each treatment that earns
  money", where it explains that passage, rather than after the audit line.
- B09-2 alt and caption say "four steps" while the list has seven; fine as
  a simplification, but "the flow in four stages" would avoid a reader
  noticing the mismatch.
- If a sourced UK figure on clients searching or booking on mobile phones
  can be found (Ofcom Online Nation), it would give AI answers a number to
  quote; leave it out if it cannot be verified.
- The CAP Copy Advice note could link the service page if a link slot
  frees up; not required.

## Round 2

Re-reviewed 2026-11-30 against the revised draft and image brief.

### Checks run

- `sanity_import.py check`: 2,386 words (under the 2,400 ceiling), 7 FAQs,
  images B09-1 to B09-4. No PROBLEM lines (only the expected missing image
  files). The `:::note` block is plain text.
- Re-opened with curl: ASA "Cosmetic interventions and the CAP Code"
  (before-and-after must reflect genuine results; no retouching of the
  treated area; rule 12.25 covers marketers' own websites, social media and
  influencer marketing; no media aimed at under-18s or with 25% or more
  under-18s), the 2023 licensing response (updated 7 August 2025: officials
  will "develop and implement local authority licensing for lower-risk
  procedures"; further public consultations and Parliamentary debate before
  implementation), and the ASA Botox FAQs (homepage price or a direct
  "Prices" link naming Botox unlikely to be acceptable; price promotions
  unlikely to be acceptable even on your own website). All match the draft.
- New cookie source: ICO "Guidance on the use of storage and access
  technologies" (finalised 29 April 2026, reflecting the Data (Use and
  Access) Act 2025) and its chapter "What are the exceptions?". It confirms
  the strictly necessary, statistical purposes (analytics) and appearance
  exceptions; the last two require clear and comprehensive information and
  "a simple means of objecting, free of charge"; advertising purposes can
  never rely on an exception. The writer's choice of this page over the old
  PECR cookies guide is correct and better. One wording slip (change 2
  below).
- Links: 8 external (maximum), 6 internal (`/services/websites/`,
  `/work/websites/`, `/get-a-quote/`, `/tools/seo-audit/`, `/services/seo/`,
  `/nirman-crm/`; all routes exist).
- Answers under question headings: 57, 52, 58, 58, 53, 58, 50 words (all 40
  to 60). FAQs 57 to 69 words. Closing section about 114 words. Title 52,
  seoTitle 52, seoDescription 151, excerpt 216. No em dashes, banned words or
  American spellings.
- Cuts and the barber example: "skin fade Croydon" and the switch to
  "client"/"they" read well and fix the pronoun point. The cost answer is
  still a complete 50-word answer after losing "Ongoing SEO and hosting are
  separate." (the bullets cover it). One cut left a dangling pronoun
  (change 1 below).
- Hard rules (BRIEF section 3): all still pass. `/work/websites/` is linked
  as "websites we have built" with no claim of salon or UK clients.
- Image brief: B09-2 alt and caption now say "four stages" / "the seven
  steps in four stages"; B09-4 moved under "A page for each treatment that
  earns money", and the brief's Use line matches.

### Round 1 required changes

1. Cosmetic-interventions link with rule 12.25 folded in: done, accurate;
   front-matter `supports` extended.
2. Two homepage and price-list bullets: done, word for word.
3. Inner pages reached from the consultation page, not the main menu: done.
4. "is likely to treat them as efficacy claims": done.
5. H3 renamed "Proposed rules for clinics"; licensing claim hedged and
   linked: done, accurate.
6. Cookie rule linked: done, to the newer ICO guidance (see above).
7. FAQ 1 replaced; ASA Botox FAQs added to `sources`: done.
8. FAQ 3 replaced: done.
9. Body within 2,400 words: done (2,386).

### Scores (Round 2)

- Search intent and coverage against the UK top 3: 23/25
- On-page SEO: 19/20
- AEO: 14/15
- GEO: 14/15
- Writing quality and voice: 9/10
- Conversion: 10/10
- Image brief: 5/5

**Total: 94/100**

Verdict: PASS

No section 3 rule is broken and every fact is verified against an opened
source. The three edits below are copy-level fixes. Apply them before
publishing. They do not need another review.

### Edits to apply before publishing

1. Dangling pronoun after the cut. Replace
   "An aesthetics clinic website design that ignores them can be the subject of an upheld ASA ruling"
   with
   "An aesthetics clinic website design that ignores the code can be the subject of an upheld ASA ruling".
2. Cookie conditions apply only to analytics and appearance cookies, not to
   strictly necessary ones. Replace
   "lets you set strictly necessary cookies, some analytics cookies and cookies that remember display choices without consent, as long as visitors are told and can object simply and free of charge."
   with
   "lets you set strictly necessary cookies without consent, and also some analytics cookies and cookies that remember display choices, as long as visitors are clearly told and can object simply and free of charge."
3. Unclear "it". Replace "Good booking software keeps it out of shared inboxes." with "Good booking software keeps this data out of shared inboxes."

### Suggestions (Round 2)

- The front-matter `supports` for the cosmetic-interventions source has a
  stray ".;" ("prescription-only medicine.; rule 12.25"). Tidy it.
- "CAP Code" now appears without saying who CAP is. Consider "the CAP Code
  (written by the Committee of Advertising Practice)" at its first mention,
  if the word budget allows.
