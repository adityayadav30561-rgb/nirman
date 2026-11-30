# Review: 07 restaurant-website-design-uk

Reviewed 2026-11-30 against `blog/BRIEF.md` (sections 2, 3, 5, 8) and
`blog/KEYWORDS.md` row 7. Draft: `blog/drafts/07-restaurant-website-design-uk.md`.
Image brief: `blog/images/07-restaurant-website-design-uk.md`.

## Checks run

- `sanity_import.py check`: 2,221 words, 6 FAQs, images B07-1 to B07-3. No
  PROBLEM lines (only the expected missing image files).
- SERP (primary keyword plus "what should a restaurant website have UK" and
  "do restaurants need a website if they are on delivery apps"): page one is
  agency sales pages and builder content (startups.co.uk, Limely, IONOS,
  123-reg, Toast UK, NCASS, DoorDash, ChowNow). Opened startups.co.uk, NCASS,
  Limely and Toast UK: none mentions allergens, food hygiene ratings,
  calorie labelling or structured data; startups.co.uk and Toast mention
  commission only in passing; NCASS is a stub. This draft is the only one
  that answers the UK legal question, and it gives a direct answer under
  every question heading. Gaps against the field: no UK diner statistic
  (several rivals cite a YouGov figure on diners checking menus online),
  and accessibility gets one mention.
- Sources: all 9 opened with curl; every claim checked (see table below).
- Guru's Indian Cuisine checked against `nirman-site/src/content/work.ts`:
  family-run, Coffs Harbour, Australia; View menu / Order now / Book a table
  side by side; open-or-closed note with next opening time; gluten-free,
  dairy-free and nut-free tags; Call, Order, Book and Directions bar on
  phones. All accurate. The article does not imply UK clients.
- Internal links: `/work/websites/gurus-indian-cuisine/`,
  `/services/websites/`, `/get-a-quote/`, `/tools/seo-audit/`,
  `/nirman-crm/` (5 unique, all routes exist). External links in body: 6.

### Source verification

1. GOV.UK/FSA allergen guidance: confirmed (14 allergens; every non-prepacked
   item; distance selling at two stages, before purchase and on delivery;
   FSA advises written information at both stages; local authority
   enforcement, improvement notice, possible prosecution; PPDS foods need a
   full ingredients list with allergens emphasised). Page updated
   23 Nov 2026.
2. GOV.UK PPDS introduction: confirmed (labels from 1 October 2021).
   **Not linked in body.**
3. GOV.UK FHRS guidance: confirmed (scale 5 to 0 with wording; display a
   legal duty in Wales and NI, optional in England; Welsh bilingual
   statement on takeaway menus and leaflets with a way to order; FSA
   encourages display on your website). Updated 30 June 2026.
4. Food Standards Scotland FHIS: confirmed (Pass / Improvement Required).
   **Not linked in body** (and the GOV.UK FHRS page covers only England, NI
   and Wales, so it does not support the Scotland sentence).
5. GOV.UK calorie labelling: confirmed (250+ employees; from 6 April 2022;
   includes websites and apps; kcal, portion size, "adults need around
   2000 kcal a day"; smaller businesses encouraged voluntarily).
6. Which? 17 June 2021: confirmed (restaurants said they pay 15% to 35% of
   the order in commission; chicken shish £12.95 direct, £14.95 on
   Deliveroo; restaurants charge more on apps to recover commission). The
   figures are five years old, but the draft states the year twice and adds
   "Rates change and depend on your contract, so check your own
   statements." Acceptable as written. The £12.95 / £14.95 figures are a
   third-party menu example, not Nirman prices: no rule break.
7. Google Business Profile food ordering: confirmed (add custom ordering
   links, set preferred for collection or delivery, hide providers).
8. Google "improve your local ranking": confirmed (relevance, distance,
   prominence; links and reviews).
9. Google local business structured data: confirmed (Restaurant example
   with servesCuisine, opening hours, `menu` = URL of the menu for food
   establishments). **Not linked in body.**

## Scores

- Search intent and coverage against the UK top 3: 21/25
- On-page SEO (keyword placement, title, description, slug, headings,
  links): 17/20
- AEO (question headings, 40 to 60 word answers, lists, checklist, FAQ):
  13/15
- GEO (sourced facts, entities, E-E-A-T, UK depth): 13/15
- Writing quality and voice: 9/10
- Conversion (Nirman mentions, CTAs): 10/10
- Image brief: 5/5

**Total: 88/100**

Notes on the numbers. Keyword in the first sentence, in the slug, in two
H2s and in seoTitle/seoDescription. Title 67 characters (allowed, over the
ideal 60). seoTitle 53. seoDescription 153. Excerpt 197. Answers under
question H2s: 56, 47, 53, 53, 51, 45 words (all in range); "Café website
design and takeaways: what changes?" has a 15-word first paragraph. FAQ
answers 52 to 62 words, none repeats an H2. One numbered list (8 steps), a
12-item checklist, several bullet lists. No em dashes, no banned words, no
American spellings found. Hard rules: no Nirman prices, cost answered with
factors, "Get a quote" and "Book a demo" correct, no PPC or social media
services, no invented clients or stats, no UK-client claim, image prompts
exclude text, logos and app branding.

Verdict: REVISE

The article is the strongest page for this query I have seen in the UK
results, and every fact checks out. It fails the gate only because three
legal or factual claims are sourced in the front matter but not linked in
the body, plus one AEO slip. Fix these and it passes.

## Required changes

1. **Scotland claim, link it** (body, "Food hygiene ratings" section).
   Change "Scotland runs a separate scheme with a Pass or Improvement
   Required result." to
   "Scotland runs a separate scheme, the [Food Hygiene Information
   Scheme](https://www.foodstandards.gov.scot/business-guidance/running-a-food-business/hygiene-ratings-and-awards/food-hygiene-information-scheme-business-guidance),
   with a Pass or Improvement Required result."
2. **Structured data claim, link it** (body, "A menu people can read on a
   phone"). Change "Google's documentation on local business structured
   data even uses a restaurant as its example, with a property that points
   to your menu page." to
   "[Google's documentation on local business structured
   data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
   uses a restaurant as its example, with a property that points to your
   menu page."
3. **Natasha's Law, source it without breaking the 8-link cap.** After
   changes 1 and 2 the body has 8 external links, so do not add a ninth.
   The already-linked FSA allergen guidance supports the labelling rule but
   not the date. Change "If your café packs sandwiches or salads on the
   premises to sell from the counter, Natasha's Law applies: since
   1 October 2021 that prepacked-for-direct-sale food needs a label with a
   full ingredients list and the allergens emphasised." to
   "If your café packs sandwiches or salads on the premises to sell from
   the counter, Natasha's Law applies: the same FSA guidance says this
   prepacked-for-direct-sale food needs a label with a full ingredients
   list and the allergens emphasised."
   Then remove the PPDS entry
   (`introduction-to-allergen-labelling-for-ppds-food`) from `sources`, and
   add "PPDS food needs a label with a full ingredients list and allergens
   emphasised" to the `supports` text of the allergen guidance entry.
   (Alternative: keep the date and link "Natasha's Law" to the PPDS page,
   but then drop one other external link to stay at 8.)
4. **AEO: fix the short answer under a question heading.** Under "## Café
   website design and takeaways: what changes?", replace "The same
   principles apply, but the main job of the site changes with the
   business." with a 40 to 60 word standalone answer, for example:
   "The same principles apply, but the main job of the site changes. A
   café site wins the morning decision with hours, the breakfast menu and
   directions. A takeaway site is a shop that must make ordering fast and
   show allergens before checkout. A restaurant with private dining needs
   a page that turns party enquiries into bookings." (55 words)
5. **Cliché.** In the Nirman CRM paragraph, change "If private dining,
   catering or event enquiries slip through the cracks," to "If private
   dining, catering or event enquiries go unanswered,".

## Suggestions (optional)

- Shorten the title to 60 characters or under so it is not cut in results,
  e.g. "Restaurant website design UK: menus, bookings and orders" (56).
- "We built exactly this for Guru's Indian Cuisine" reads as a slight
  overclaim (the section also covers bank-holiday hours, which the work
  record does not mention). Consider "We built this for ...".
- The 14 allergens sentence names 11. Either list all 14 (add lupin,
  molluscs, sulphur dioxide and sulphites) or say "such as" so no reader
  thinks the list is complete.
- Accessibility is thin for E-E-A-T (one mention of screen readers). A
  short paragraph in "What UK rules apply" on readable contrast, alt text
  on dish photos and a menu that works with screen readers would help; if
  you cite the Equality Act 2010, link it and drop another link to stay
  within 8.
- Rivals cite a UK diner statistic (a YouGov figure on diners checking
  menus online). If you can open and verify the original YouGov source, one
  such line in "Do restaurants need a website?" would add a quotable fact.
  Do not use it second-hand.
- A newer source on delivery-app commission (published 2024 to 2026 by an
  authoritative UK body) would improve freshness; keep Which? 2021 if none
  is found.

## Round 2

Re-reviewed 2026-11-30 against the revised draft.

### Checks run

- `sanity_import.py check`: 2,208 words, 6 FAQs, images B07-1 to B07-3.
  No PROBLEM lines (only the expected missing image files).
- Sources: the PPDS page is removed from `sources`. No new URLs were added.
  The two links now in the body (Food Standards Scotland FHIS and Google's
  local business structured data) are the same pages opened in round 1:
  they still say what the draft claims (Pass / Improvement Required; a
  Restaurant example with a `menu` property for the menu URL). The
  allergen guidance entry now also lists the PPDS labelling rule, which
  the page supports (section 3.4).
- External links in the body: 8 (Which?, GBP food ordering, Google
  structured data, FSA allergen guidance, FHRS guidance, FSS FHIS, calorie
  labelling guidance, Google local ranking). This is the cap. Internal
  links unchanged (5 unique, all routes exist).
- Opening paragraph, hard rules, CTAs, Guru's Indian Cuisine wording and
  FAQ unchanged and still correct. No em dashes, banned words or
  American spellings.

### Required changes from round 1

1. Scotland claim linked to Food Standards Scotland: done, correct.
2. Structured data claim linked to Google's documentation, "even" removed:
   done, correct.
3. Natasha's Law sentence now cites "the same FSA guidance", the
   unlinked date is gone, the PPDS source entry is removed, and the allergen
   entry's `supports` text has the PPDS rule added: done, correct.
4. The answer under "Café website design and takeaways: what changes?" is
   now 55 words and stands alone: done.
5. "slip through the cracks" replaced with "go unanswered": done.

Suggestions taken: the title is now "Restaurant website design UK: menus,
bookings and orders" (56 characters); "exactly" removed; the allergen list
says "such as".

### The removed cookies/GDPR subsection

The subsection had no external link, so removing it did not affect the link
count. Its one legal claim ("Under UK GDPR you need a clear privacy
notice...") would have needed a ninth link (the ICO), so cutting it rather
than leaving an unsourced legal claim is a defensible choice. The
cost is a little UK depth: the article no longer names UK GDPR. What
remains, the checklist line "A privacy page explaining what you do with
booking and order data.", is advice rather than a legal claim and needs no
source. The intro sentence under "What UK rules apply" was updated to drop
GDPR, so nothing now promises a section that is missing. I count this as a
small GEO deduction, not a required change.

### Scores (round 2)

- Search intent and coverage against the UK top 3: 21/25
- On-page SEO: 19/20
- AEO: 15/15
- GEO: 13/15
- Writing quality and voice: 10/10
- Conversion: 10/10
- Image brief: 5/5

**Total: 93/100**

Verdict: PASS

No rule breaks. Every fact is verified at a source linked in the body.

### Remaining required changes

None.

### Suggestions (optional, round 2)

- If a later edit frees an external link slot, put back one sentence on UK
  GDPR for booking and order data, linked to the ICO's guidance for small
  businesses. For example, swap it for the Google local ranking link and
  source that claim another way.
- The round 1 optional suggestions on accessibility, a verified UK diner
  statistic and a newer source on commission still apply.
