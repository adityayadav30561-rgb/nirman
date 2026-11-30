# Review: 03 dental-practice-website-design-uk

Reviewed 2026-11-30 against `blog/BRIEF.md` (including the 2026-11-30 change:
3 to 8 external links, and every statistic or legal claim linked in the body,
not only in the front matter) and `blog/KEYWORDS.md` row 3.

## Checks run

- `python3 tools/blog/sanity_import.py check`: 2,309 words, 6 FAQs, images
  B03-1 to B03-3. No PROBLEM lines (missing image files expected).
- Lengths: title 63 (ideal is 60 or less, limit 70), seoTitle 55, seoDescription
  159, excerpt 179, slug 33. All within limits.
- Answers under question headings (words): H2s 57, 57, 60, 53, 56, 60, 57;
  H3 "What about the CQC?" **67 (over 60)**. FAQ answers 55 to 60 (fine).
- Lists: one numbered list (6 steps), several bullet lists, checklist of 12.
- Internal links: `/services/websites/`, `/services/seo/`, `/tools/seo-audit/`
  (twice: body and closing, as BRIEF section 4 allows), `/nirman-crm/`,
  `/get-a-quote/`. All routes exist in `nirman-site/src/app/`.
- Voice: no banned words, no em or en dashes, British spelling throughout.
- SERP: UK results for the primary keyword are mostly agency sales pages
  (DotGO, Webpop, Cloudswitched, Bond Media) plus IONOS and two guides
  (Whitehat SEO, Priority Pixels). The strongest guide (Whitehat SEO, 2026)
  covers WCAG 2.2 AA accessibility, PECR cookie consent, schema types, Core Web
  Vitals and CMS choice, and quotes price ranges. This draft beats every result
  on UK regulatory precision (the GDC website list, specialist titles, CQC
  ratings exemption, NHS Profile Manager, ASA before and afters) and answer
  quality, but is **missing accessibility entirely**, which the leading guide and
  Priority Pixels (accessibility audit of dental homepages) both lead with.

## Source check (each opened with curl)

1. GDC guidance on advertising: confirms the website list (name, geographic
   address, email and phone, GDC contact details or link, complaints procedure
   with NHS body or Dental Complaints Service, last-updated date), qualification
   plus country plus GDC number for each named professional, NHS/mixed/private
   status, regular updates, no skill comparisons, specialist titles, "special
   interest in / experienced in / practice limited to", "Smile specialist",
   abbreviated memberships, Standard 1.3.3. **Accurate.**
2. ASA "Dental: General" (16 Mar 2022): confirms before and afters genuine and
   representative with signed and dated proof; whitening not exaggerated, with
   evidence; "Dr" caution; Botox prescription-only, cannot be advertised to the
   public. It does **not** mention "borrowed images from a supplier" (see change 4).
3. ASA "A fine line" Botox (17 Oct 2019): confirms the ban covers price lists,
   logos and links; consultations "for the treatment of lines and wrinkles" are
   allowed if suitability is assessed. It also says very limited, factual
   references on a website may be acceptable if not on the home page, so a flat
   "No" in the FAQ needs that nuance. **Only in front matter, not linked in body.**
4. web.dev Core Web Vitals: confirms LCP, INP, CLS (loading, interactivity,
   visual stability). **Only in front matter, not linked in body.**
5. CQC how providers must display ratings: confirms primary dental services
   exempt from ratings, "Regulated by" graphics, action over false or misleading
   ratings. **Accurate.**
6. ICO special category data: confirms health data is special category, Article
   6 basis plus separate Article 9 condition. **Accurate.**
7. NHSBSA news item (2024): confirms quarterly confirmation in NHS Profile
   Manager of new patients, contact details, opening times, services, facilities,
   under regulations passed in November 2022. Accurate, but the NHS website and
   these regulations cover **England**; the article does not say so.
8. Google Business Profile help 7091: the page now opens "Local results are
   mainly based on relevance, distance, and **popularity**", while its section
   heading is still "Prominence". Reviews and replies help: confirmed.
   Acceptable, but see suggestion 1.
9. Not sourced or overstated in the draft: "the advertising lines practices most
   often cross", "One of them often goes missing in a redesign", "where practices
   most often go wrong" (Botox FAQ), "Many practices lose private enquiries",
   "Patients comparing private treatments look for fees first". Nirman has no
   dental clients, so these read as experience it does not have (change 5).
10. "Ask every satisfied patient for a Google review" conflicts with Google's
    Maps user-contributed content policy, which forbids merchants to
    "selectively solicit positive reviews from customers" (checked at
    support.google.com/contributionpolicy/answer/7400114). Advice that would get
    a reader's reviews removed must go (change 3).

## Hard rules (BRIEF section 3)

- No prices: pass (cost section gives factors only; fees FAQ gives no figures).
- "Get a quote" after each service mention (lines 80, 132, 192): pass.
  "Book a demo" for Nirman CRM: pass.
- No PPC or social media services: pass.
- No invented clients, results or UK clients; no proof stretched: pass (no
  case studies used, correctly). Soft experience claims listed in change 5 must
  still be fixed.
- Image prompts exclude text, logos, brand names and the three social logos;
  screens unreadable; diverse UK people; banner subject in middle 60%: pass.

## Scores

- Search intent and coverage against the UK top 3: 20 / 25
- On-page SEO: 17 / 20
- AEO: 13 / 15
- GEO: 11 / 15
- Writing quality and voice: 9 / 10
- Conversion: 9 / 10
- Image brief: 5 / 5

**Total: 84 / 100**

Verdict: REVISE

Below 85, two front-matter-only sources (now required in the body), one claim
that contradicts Google policy, one overstated ASA claim, and several unverified
"most often" claims. All are quick fixes; the article is close to a pass.

## Required changes

1. **Add an accessibility section** (the main coverage gap against the top
   results). Add an H3 under "What makes good dental practice website design?"
   such as "### Make it accessible", 60 to 100 words: build to WCAG 2.2 level AA
   (link https://www.w3.org/WAI/standards-guidelines/wcag/ , opened and
   checked: it introduces WCAG 2.0, 2.1 and 2.2); colour contrast, text that
   resizes, alt text on photos, forms that work with a keyboard and screen
   reader; mention that older and anxious patients benefit most. Add the W3C
   page to `sources`. Do not state legal duties (Equality Act) unless you link
   and quote a source for them. Add "Meets WCAG 2.2 AA accessibility" to the
   checklist (replace or merge one item to keep 12).
2. **Keep body external links within 8, with every legal or statistic claim
   linked in the body** (BRIEF change of 2026-11-30). Recommended set of 8:
   GDC, CQC, ASA dental, ASA Botox, ICO, NHSBSA, Google 7091, W3C WCAG.
   - Link the ASA Botox article in the body: change "**Botox and similar
     products** are prescription-only medicines. Promoting them to the public
     breaks the CAP Code" to "**Botox and similar products** are
     prescription-only medicines. [Promoting them to the public](https://www.asa.org.uk/news/a-fine-line-the-dos-and-don-ts-of-advertising-botox.html),
     including on a price list, breaks the CAP Code".
   - Core Web Vitals (line 55) is sourced only in front matter. To stay within 8
     links, cut the claim and the web.dev source: replace "Google measures page
     experience through its Core Web Vitals (loading speed, responsiveness and
     visual stability), so a slow site costs you twice: patients leave, and
     rankings suffer." with "A slow page costs you twice: patients leave before
     it loads, and Google ranks it below faster rivals." If you would rather keep
     Core Web Vitals (it is a useful entity), link https://web.dev/articles/vitals
     in that sentence and drop one other link, keeping the total at 8 or fewer.
3. **Fix review gating** (line 129). Change "Ask every satisfied patient for a
   Google review, and reply to every review" to "Ask every patient for a Google
   review (Google does not allow practices to ask only happy patients), and reply
   to every review". Likewise in the checklist or elsewhere, never suggest
   asking only satisfied patients.
4. **ASA overstatement** (line 110): replace "Borrowed images from a supplier,
   or edited results, are a breach." with "Edited results, or a supplier's images
   shown as if they were your own patients, are likely to mislead." In FAQ 2,
   replace "The ASA's advice is that before and after photos of dental treatment,
   whitening or straightening must be real results, not edited or borrowed, and
   the practice must hold signed and dated proof." with "The ASA's advice is that
   before and after photos of dental treatment, whitening or straightening must
   be genuine and representative, and the practice must hold signed and dated
   proof."
5. **Remove unverified experience claims** (Nirman has no dental clients):
   - Line 45: "the advertising lines practices most often cross" to "the
     advertising lines that are easy to cross".
   - Line 97: "One of them often goes missing in a redesign." to "Any of them
     can go missing in a redesign."
   - Line 192: "Many practices lose private enquiries in the gap between the form
     and the phone." to "Private enquiries are easy to lose in the gap between
     the form and the phone."
   - FAQ "Should a dental website show treatment fees?": "Patients comparing
     private treatments look for fees first, and a clear price list builds
     trust." to "Patients comparing private treatments want to know the cost
     before they call, and a clear fee list builds trust."
6. **Botox FAQ nuance** (the ASA says limited factual references may be
   acceptable away from the home page, and gives no "most often" data). Replace
   the answer with: "Not as a promotion. Botox and similar products are
   prescription-only medicines, and the CAP Code bans advertising them to the
   public, including on price lists. You can promote consultations for lines and
   wrinkles, as long as it is clear that suitability is decided at assessment.
   Keep any mention of the product itself factual, brief and off the home page."
   (about 60 words; keep within 40 to 70).
7. **Trim the CQC answer to 60 words or fewer** (now 67). Suggested: "In
   England, the CQC registers and inspects primary dental services but does not
   rate them, so there is no rating to display. The [CQC's guidance on displaying
   ratings](https://www.cqc.org.uk/cqc-ratings-and-promotional-graphics/how-providers-must-display-ratings)
   says registered providers may use its "Regulated by" graphics instead, a simple
   trust signal for your footer." (about 50 words) Move the Wales, Scotland and
   Northern Ireland sentence into a second paragraph and name the bodies if you
   can source them (Healthcare Inspectorate Wales, RQIA; check Scotland).
8. **Say England for the NHS profile rule** (line 136): "If you hold an NHS
   contract" to "If you hold an NHS contract in England". Also in FAQ 1 change
   "it is the page Google links from your Business Profile" to "it is the page
   your Google Business Profile links to".

## Suggestions (optional)

1. Google's ranking page now leads with "relevance, distance, and popularity"
   while the section is still headed "Prominence". Write "relevance, distance and
   prominence (how well known a business is)" so the claim matches either wording.
2. Reviews freshness: the CMA's "Fake reviews" guidance (GOV.UK, published 4
   April 2025, on consumer protection law for reviews under the DMCC Act) is the
   current UK rule set and no competitor uses it. If you have a link slot spare,
   open https://www.gov.uk/government/publications/fake-reviews-cma208 , confirm
   the exact rule (fake reviews and concealing negative reviews) and cite it in
   the reviews paragraph instead of leaning on the GDC.
3. GDC rule worth one line on treatment pages: when promoting treatments on
   marketing or social sites the GDC requires you to say the treatment "may not be
   appropriate for every patient" and is conditional on assessment. The same
   wording on treatment pages is good practice.
4. Name the schema type in step 4: "structured data (schema.org `Dentist`)".
5. Name PECR next to the cookie banner ("as PECR requires"), linking the ICO
   cookies page only if a link slot is free.
6. Title is 63 characters; "Dental Practice Website Design UK: Rules and Results"
   (52) is tighter and keeps the click reason.
7. FAQs 2, 3 and 4 partly repeat bullets in the GDC and ASA sections. Consider
   swapping one for a question people ask that the body does not answer, such as
   "Can I use patient reviews from the NHS website on my own site?" (only if you
   can source the answer) or "Who should own the practice website and domain?".

---

## Round 2 (2026-11-30)

Re-checked the whole revised draft, not only the changed lines.

### Checks run

- Sanity check: 2,362 words, 6 FAQs, images B03-1 to B03-3, no PROBLEM lines
  (`:::note` block is plain text; missing image files expected).
- Answers under question headings: 57, 57, 60, CQC H3 now 45, 53, 56, 60, 57.
  FAQ answers 53 to 60. All within range.
- Title now 52 characters; seoTitle 55; seoDescription 159; excerpt 179.
- Body external links: 8 distinct (GDC, W3C, CQC, ASA dental, ASA Botox,
  Google 7091, NHSBSA, ICO). Within the limit of 8.
- Voice: no banned words or dashes; British spelling throughout.
- Re-opened: W3C WCAG overview ("the Web Content Accessibility Guidelines
  (WCAG) international standard, including WCAG 2.0, WCAG 2.1, and WCAG 2.2"):
  supports the new H3. Google Maps contribution policy: merchants may not
  "selectively solicit positive reviews from customers": supports step 5.
  Google Search Central, page experience: "Core Web Vitals are used by our
  ranking systems" but "Google Search always seeks to show the most relevant
  content, even if the page experience is sub-par" (relevant to change R2-1).
- Hard rules (BRIEF section 3): all pass. No prices, CTAs right, no PPC or
  social services, no invented claims, image brief unchanged and compliant.

### Round 1 required changes

1. Accessibility H3 with W3C link and checklist item: **done**, well written.
2. Links within 8, Botox linked in body, Core Web Vitals claim cut: **done**,
   but the replacement sentence overstates Google (see R2-1; my round 1 wording
   was at fault).
3. Review gating: **done**. The Google policy claim is verified; it is a
   platform policy, not a legal claim, so front-matter-only sourcing is
   acceptable.
4. ASA overstatement in body and FAQ 2: **done**.
5. Unverified experience claims (four places): **done**.
6. Botox FAQ rewritten with the ASA nuance: **done** (59 words).
7. CQC answer trimmed (45 words): **done**.
8. England for the NHS profile; FAQ 1 wording: **done**.
- Suggestions taken: prominence wording, schema.org Dentist, shorter title, a
  new ownership FAQ in place of the specialist one, GDC "may not be appropriate"
  line (but its scope is widened, see R2-2).

### Cookie removal (judged)

The writer removed the cookie banner advice from the forms list and the
checklist "to stay within 8 links". It did not need a link: it was practical
advice, not a cited legal claim. BRIEF section 5 names "UK GDPR and cookies" as
expected depth and the leading competitor covers cookie consent, so removing it
is a coverage loss for nothing. Restore it as advice (R2-3).

### Scores (Round 2)

- Search intent and coverage against the UK top 3: 22 / 25
- On-page SEO: 18 / 20
- AEO: 14 / 15
- GEO: 13 / 15
- Writing quality and voice: 9 / 10
- Conversion: 9 / 10
- Image brief: 5 / 5

**Total: 90 / 100**

Verdict: REVISE

The score clears 85 and no hard rule is broken, but two claims overstate their
source, and PASS needs no unverified facts. Three one-line edits; Round 3 will
only check them.

### Required changes (Round 2)

R2-1. Line 57, overstated Google claim. Replace "A slow page costs you twice:
patients leave before it loads, and Google ranks it below faster rivals." with
"A slow page loses patients before it has even loaded." (Google says relevance
comes first even when page experience is poor, so "ranks it below faster
rivals" is not supported.)

R2-2. Line 84, GDC scope widened. The GDC rule covers treatments promoted on
marketing and social networking websites, not every promotion. Replace "The GDC
asks that promoted treatments make clear they [may not be appropriate for every
patient](...) and depend on assessment; say the same on each treatment page."
with "When you promote treatments on marketing or social media sites, the GDC
requires you to say they [may not be appropriate for every patient](...) and
depend on assessment; saying the same on each treatment page is good practice."
(keep the same GDC URL).

R2-3. Restore the cookie advice, with no legal claim and no link needed:
- Line 159: "Link to a privacy notice that explains how you use the data." to
  "Link to a privacy notice that explains how you use the data, and use a cookie
  banner that lets visitors refuse non-essential cookies."
- Line 193: "Short enquiry forms and a clear privacy notice." to "Short enquiry
  forms, a clear privacy notice and a fair cookie banner."

### Suggestions (Round 2, optional)

1. Line 61: "they are often the patients a practice most wants to keep" is an
   unsourced generalisation; "Older and anxious patients gain most." is enough.
2. Front matter `supports` for the Google policy URL contains a working note
   ("front matter only; no spare body link slot"). Drop the bracket so only the
   fact remains, in case `sources` is ever shown.

---

## Round 3 (2026-11-30)

Checked only the Round 2 edits, plus the sanity check.

- Sanity check: 2,368 words, 6 FAQs, images B03-1 to B03-3, no PROBLEM lines
  (missing image files expected). No em dashes.
- R2-1 (line 57): now "A slow page loses patients before it has even loaded."
  **Done.**
- R2-2 (line 84): now scoped to marketing or social media sites, same GDC URL,
  and treatment pages framed as good practice. **Done.**
- R2-3 (lines 159 and 193): cookie banner advice restored in the forms list and
  the checklist (still 12 items). **Done.**
- Optional edits: line 61 now ends "Older patients and anxious ones gain most.";
  the Google policy `supports` note no longer has the working note. **Done.**
- Body external links unchanged at 8; no new claims introduced.

Score: 91 / 100 (coverage 23 / 25 with cookies restored; other lines as Round 2).

Verdict: PASS

Small point that does not block the pass: the GDC `supports` text in the front
matter still says "promoted treatments may not be appropriate"; it could read
"treatments promoted on marketing or social media sites" to match the body.
