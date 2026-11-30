# Review: 10 ecommerce-website-design-uk (round 1)

Reviewed 2026-11-30 against `blog/BRIEF.md` (including the 2026-11-30 change:
up to 8 external links; every statistic or legal claim linked in the body)
and `blog/KEYWORDS.md` row 10.

## What was checked

- `python3 tools/blog/sanity_import.py check`: 2,291 words, 6 FAQs, images
  B10-1 to B10-3. No PROBLEM lines (missing image files only, expected).
- SERP (primary "ecommerce website design UK", plus "best website builder for
  small online business UK" and the cookie-law question). The top results are
  agency service pages (ProfileTree, Envisage Digital, JDR Group, Finn
  Partners, IONOS, Webfactory) and one guide (Bond Media). ProfileTree's guide
  (about 3,950 words) is the strongest: platforms, UK compliance (SCA/PSD2,
  cookies, VAT display, Equality Act accessibility), cost with price ranges,
  choosing an agency. None of them covers the Consumer Contracts information
  duties, the CMA fake-review duty, Merchant Center or product structured
  data as well as this draft does. The draft wins on legal depth, ecommerce
  SEO steps and the checklist; it trails on payments (SCA / 3D Secure),
  accessibility law and "how to choose a designer".
- Every external source opened with curl:
  - ONS J4MC (released 20 Nov 2026): Oct 2026 29.3%, 2008 4.9%, 2020 28.1%,
    2025 27.5%. Correct. "Nearly a third" is an overstatement (see change 3).
  - GOV.UK distance selling page: information list, 14 days, 12 months, 30
    days, £42 exemption (front matter only, not used in the body; correct),
    "compensation ... unlimited fine or a prison sentence". Correct.
  - GOV.UK "Online selling" sub-page (`/online-and-distance-selling-for-businesses/online-selling`):
    pay-now button, steps, correct errors, email, VAT number, total price and
    delivery cost, tick-box consent for extras, storable terms, confirmation.
    Correct, but this page is not linked in the body or listed in sources.
  - ICO cookies page: **out of date.** The page itself says it is "based on
    the previous version" of the guidance. The Data (Use and Access) Act 2025
    cookie changes are in force (ICO DUAA page, updated 19 June 2026: "it
    allows you to set some types of cookies without having to get consent,
    such as those you may use to collect information for statistical
    purposes"), and the ICO has published its guidance on storage and access
    technologies with new "statistical purposes" and "appearance"
    exceptions, each needing clear information and "a simple and free means
    to object". So "most analytics ... cookies" need consent and "The ICO is
    revising this guidance" are no longer accurate.
  - CMA short guide (published 4 April 2025): reasonable and proportionate
    steps, fake and concealed incentivised reviews, publish policies that
    prohibit fake reviews. Correct.
  - Google, share product data: structured data improves understanding of
    price, discount, shipping; Merchant Center mandatory for the Shopping
    tab; crawling not guaranteed to find all products. Correct.
  - Google, Core Web Vitals: LCP 2.5 s, INP under 200 ms, CLS under 0.1,
    "aligns with what our core ranking systems seek to reward". Correct.
- Nirman proof against BRIEF section 3 and `work.ts`: Badowl 311K, +7,245%,
  6.2K purchases, 1 Feb to 25 Sep 2026; Kama 104K, +1,484%, 1 Mar to 25 Sep
  2026; Khadi 1.19M impressions, 10.3K clicks, 59.4K AI appearances, six
  months to Sep 2026. All exact, and the text says plainly they are Indian
  stores, not UK ones. Good.
- Internal links (7 unique, all routes exist in `nirman-site/src/app/`):
  `/work/seo/badowl/`, `/work/seo/kama-health-india/`,
  `/work/seo/khadi-organique/`, `/get-a-quote/` (x2), `/tools/seo-audit/`,
  `/services/websites/`, `/nirman-crm/`.
- Hard rules: no prices anywhere; services mentions end in "Get a quote";
  CRM CTA is "Book a demo"; no PPC or social media services offered; no
  invented clients or UK client claims; image prompts exclude text, logos,
  brand names and WhatsApp/Instagram/Facebook logos. No breaks.
- AEO counts: answers under the six question H2s are 54, 57, 59, 59, 55, 56
  words. FAQ answers 59, 53, 53, 54, 54, 57 words. One numbered list (9
  steps), several bullet lists, 12-item checklist.
- Meta: title 58 chars, seoTitle 51, seoDescription 155, excerpt 218 (two
  sentences), slug `ecommerce-website-design-uk` (27). Primary keyword in
  title, slug, first sentence and (as a close variant) two H2s.
- Voice: no em or en dashes, no banned words, British spelling throughout
  ("Merchant Center" is a product name, fine). Tight, concrete, no padding.

## Scores

- Search intent and coverage vs UK top 3: 21 / 25
- On-page SEO: 16 / 20
- AEO: 14 / 15
- GEO: 11 / 15
- Writing quality and voice: 9 / 10
- Conversion: 9 / 10
- Image brief: 5 / 5

**Total: 85 / 100**

Verdict: REVISE

The score reaches the pass mark, but the cookie claims rest on superseded ICO
guidance and are now wrong in law, one statistic is overstated, and the
online-selling legal claims are not linked to their source. A pass requires
no unverified or out-of-date facts.

## Required changes

1. **Update the cookie paragraph (body, "What must a UK online shop show by
   law?").** Replace:
   "The first is cookies. The [ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/) says you need consent before setting cookies that are not essential, and you cannot set them before the visitor agrees. Cookies that keep items in a basket are exempt. The ICO is revising this guidance, so check the current version before launch."
   with:
   "The first is cookies. The [ICO's guidance on storage and access technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/) says you need consent before setting cookies that are not essential, and you cannot set them before the visitor agrees. Cookies that keep items in a basket are exempt. Since the Data (Use and Access) Act 2025, some analytics cookies used only to see how your site is used, and cookies that remember display preferences, are also exempt, but you must explain them and give visitors a simple, free way to object. Advertising and tracking cookies still need consent."
   Update the `sources` entry to the new URL and what it supports
   (consent for non-essential storage; strictly necessary exception for a
   basket; statistical purposes and appearance exceptions with information
   and a simple, free means to object).

2. **Rewrite the cookie FAQ answer**, which repeats the outdated claim.
   Replace the answer to "Do I need a cookie banner on my online shop?" with
   (64 words, within the 40 to 70 FAQ range):
   "Usually yes. The ICO says you need consent before setting cookies that are not essential, such as advertising and tracking cookies. Cookies that keep a basket or make payment secure are exempt, and so, since 2026, are some analytics cookies used only to improve your site, but you must explain those and let people object easily. Optional cookies must not load before visitors choose."

3. **Fix the overstated statistic** (body, third paragraph). Replace
   "Nearly a third of retail spending now happens online, and for an independent shop the website is the till."
   with
   "More than a quarter of retail spending now happens online, and for an independent shop the website is the till."
   (29.3% is one pre-Christmas month; the 2025 annual figure is 27.5%.)

4. **Link the source of the online-selling duties in the body** (BRIEF rule
   of 2026-11-30). The bullets "The order steps", "Optional extras", the VAT
   number and email in "Who you are", and "Terms they can keep" come from the
   GOV.UK "Online selling" page, which the body does not link. Change
   "summarised in GOV.UK's guide to [online and distance selling](https://www.gov.uk/online-and-distance-selling-for-businesses)."
   to
   "summarised in GOV.UK's guides to [distance selling](https://www.gov.uk/online-and-distance-selling-for-businesses) and [online selling](https://www.gov.uk/online-and-distance-selling-for-businesses/online-selling)."
   and split the `sources` entry into two (one per page). External links in
   the body become 7 (within the new limit of 8).

5. **Soften the unsourced outcome claim in the FAQ** "What happens to my
   Google rankings if I change ecommerce platform?". Replace
   "Done properly, most stores keep their positions."
   with
   "Done properly, this keeps the value your old pages have built up."
   (no source supports "most stores").

6. **Keep the body within 1,800 to 2,400 words** after changes 1 and 4 (the
   cookie paragraph grows by about 40 words). If the count goes over, trim
   the "The middle path" paragraph or the closing line of "How much does
   ecommerce website design cost in the UK?". Re-run the sanity check.

## Suggestions (optional)

- Coverage gap against ProfileTree: one or two sentences in the checkout
  section on Strong Customer Authentication (3D Secure), e.g. "UK card
  payments usually need Strong Customer Authentication, so test that the
  bank's check works smoothly on a mobile phone." Only add it with a linked
  source (FCA) you have opened.
- Accessibility note: name the Equality Act 2010 (duty on service providers
  to make reasonable adjustments) and the WCAG 2.2 AA standard, with a
  linked, verified source. The EHRC site blocked automated access during this
  review, so verify by hand or leave it out.
- A short H3 under the cost section, "How to choose an ecommerce web
  designer" (portfolio of live shops, who owns the store and domain, who
  handles migration and redirects, support after launch), would match the
  agency-selection intent that ranking pages serve. Watch the word limit.
- Penalties: GOV.UK also lists "a prison sentence"; and since April 2025 the
  CMA can fine directly under the DMCC Act. Adding either strengthens the
  "penalties are real" line, but only with a linked source.
- "Since April 2025, the CMA says any business ..." reads as if the CMA
  started saying it in April. Better: "Since the law changed in April 2025,
  any business that publishes customer reviews must, the CMA says, take ...".
- Link "ecommerce SEO" (start of "This is ecommerce SEO ...") to
  `/services/seo/`, the service this section sells. That makes 8 unique
  internal links; to stay within 4 to 7, drop the second `/get-a-quote/`
  link in the "What this looks like in practice" paragraph or the closing
  one, keeping exactly one "Get a quote" after each services mention.
- seoDescription click appeal: "A practical guide." is weak. Option (151
  chars): "Ecommerce website design in the UK: what your shop site must show by
  law, Shopify or custom, and how to get products found on Google. With a
  checklist."
- Step 4 ("each colour or size option has its own address that points back
  to the main product") is right but could be clearer for owners: "if each
  colour or size has its own address, make sure Google can see they belong
  to one product".

## Round 2 (2026-11-30)

Re-checked the revised draft in full (diffed against the round 1 version,
commit `9376043`).

- Sanity check: 2,330 words, 6 FAQs, images B10-1 to B10-3. No PROBLEM lines
  (missing image files only, expected).
- Required changes:
  1. Cookie paragraph: done. It links the ICO guidance on storage and
     access technologies. I re-opened that page and its "About this
     guidance", "What are the exceptions?" and online advertising pages.
     They confirm the April 2026 update finalised the guidance, the basket
     (strictly necessary) exception, the statistical purposes and
     appearance exceptions with "clear and comprehensive information" and
     "a simple and free means to object", and that online advertising
     "requires consent". Every claim in the paragraph is supported.
  2. Cookie FAQ: done (68 words, within 40 to 70). Accurate.
  3. "More than a quarter of retail spending": done. Matches ONS (29.3% in
     October 2026, 27.5% for 2025).
  4. GOV.UK online-selling page: linked in the body and split into its own
     `sources` entry. Re-opened (200). It supports the pay-now button, order
     steps, error correction, email, VAT number, consent for extras,
     storable terms and confirmation. The distance-selling entry now
     includes "prison", which matches the page.
  5. Platform-change FAQ: done ("this keeps the value your old pages have
     built up").
  6. Word count: 2,330, within limits.
- Suggestions taken: the CMA sentence is reworded (accurate, matches the
  guide published 4 April 2025); the seoDescription is 151 characters and
  more clickable; step 4 is clearer; "ecommerce SEO" links to
  `/services/seo/`.
- Kama Health India link dropped and both `/get-a-quote/` links kept:
  **accepted.** It is the right call. The hard rule (every mention of
  Nirman's services ends in "Get a quote") outranks a proof link. The Kama
  figures and period are still exact and still presented as an Indian
  store. Badowl and Khadi Organique stay linked, so the proof is
  verifiable. Internal links are 7 unique, all existing routes:
  `/services/seo/`, `/work/seo/badowl/`, `/work/seo/khadi-organique/`,
  `/get-a-quote/`, `/tools/seo-audit/`, `/services/websites/`,
  `/nirman-crm/`.
- Nothing new broke:
  - Question-heading answers are still 54 to 59 words; FAQs are 53 to 68.
  - No em or en dashes, banned words or American spellings.
  - No prices, and the CTAs are correct.
  - There are 7 external links in the body (limit 8). Every statistic and
    legal claim is linked in the body.
  - The image brief is unchanged and still valid.

### Scores (round 2)

- Search intent and coverage vs UK top 3: 21 / 25
- On-page SEO: 18 / 20
- AEO: 15 / 15
- GEO: 14 / 15
- Writing quality and voice: 9 / 10
- Conversion: 10 / 10
- Image brief: 5 / 5

**Total: 92 / 100**

Verdict: PASS

### Remaining required changes

None.

### Suggestions (round 2, optional)

- Front matter only (not published): the ICO `supports` note says
  "finalised 29 April 2026". The ICO page says only "April 2026 update". Make
  it "finalised April 2026" so the record states only what was verified.
- The coverage suggestions from round 1 still stand, each only with a
  linked, verified source: SCA / 3D Secure, the Equality Act 2010 with
  WCAG 2.2 AA, and a short "How to choose an ecommerce web designer" H3.
  There is room within 2,400 words.
