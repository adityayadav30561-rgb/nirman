# Review: 05 estate-agent-website-design

Reviewed 2026-11-30 against `blog/BRIEF.md` (sections 2, 3, 5, 8) and
`blog/KEYWORDS.md` row 5. Draft: `blog/drafts/05-estate-agent-website-design.md`.
Image brief: `blog/images/05-estate-agent-website-design.md`.

## Checks run

- `python3 tools/blog/sanity_import.py check ...`: 2,345 words, 6 FAQs,
  images B05-1, B05-2, B05-3. Only "missing image files" (expected). No
  PROBLEM lines.
- Lengths: title 64 chars (target <= 70, ideally <= 60; acceptable), seoTitle
  51, seoDescription 152, excerpt 206 (60 to 220). Slug
  `estate-agent-website-design` (contains primary keyword, 27 chars).
- Primary keyword: first sentence, title, seoTitle, seoDescription, slug and
  one H2. Good.
- Answers under the six question H2s: 54, 57, 54, 53, 51, 55 words. All in
  the 40 to 60 band and stand alone.
- FAQ answers: 65, 66, 60, 63, 65, 61 words (40 to 70). Not repeats of H2s.
- Lists: one numbered list (7 steps), several bullet lists, checklist of 11
  items. Good.
- Internal links: 7 distinct (`/services/websites/`, `/services/seo/`,
  `/tools/seo-audit/`, `/work/websites/`, `/work/websites/ashville-homes/`,
  `/get-a-quote/`, `/nirman-crm/`). All routes exist in `nirman-site/src/app/`.
- External links in body: 6. Two front-matter sources (CRA s87, CMA fake
  reviews guide) and the Scottish register source are not linked in the body.
- Voice: no em or en dashes, no banned words, British spelling throughout,
  no American spellings found.

## Competitor check (UK, "estate agent website design")

The top results are vendor pages (Homeflow, Rex, Design Thing, Union Room,
bwebsites) and trade-press features (The Negotiator). They cover valuation
forms, property feeds, area guides, mobile, templates vs bespoke, and lately
AI chat. None covers the UK legal duties (fee list, CMP certificate,
redress, rental bidding, material information, DMCC reviews) in any depth,
and none answers "do I need a website if I use Rightmove" plainly. This
draft beats them on depth, UK specificity and answer quality. Gaps against
them: virtual tours / video, accessibility, and a word on AI chat or instant
replies on the site itself (partly covered via Nirman CRM).

## Source verification (each opened with curl)

1. legislation.gov.uk CRA 2015 s83: confirms fee list on website, each fee
   inclusive of tax, description of each fee, statement naming CMP scheme
   and redress scheme (England), extent E+W. Matches.
2. CRA 2015 s87(7): penalty "must not exceed £5,000". Correct, statutory.
   **Not linked in the body** (the body links s83 for the £5,000 claim; s83
   does not contain it).
3. SI 2019/386: reg 4 requires a copy of the CMP certificate on the website;
   Schedule/reg 7: up to £5,000 for breach of reg 4 (and £30,000 for reg 3).
   Matches.
4. GOV.UK redress page: estate agents dealing with residential property in
   the UK, letting agents and property managers in England or Wales; The
   Property Ombudsman and Property Redress Scheme. Matches.
5. GOV.UK rental bidding (Assured tenancy guide, England): specific rent, no
   range, online adverts included, cannot ask for or accept higher offers,
   fine up to £7,000 for a first offence. Matches. The guide refers to
   tenancies "started before 1 May 2026", consistent with the Renters'
   Rights Act 2025 tenancy reforms (including the rental bidding ban) being
   in force in England from 1 May 2026. Current as of 2026-11-30.
6. Propertymark (published 9 May 2025): "quiet withdrawal" of the NTSELAT
   Material Information Guidance that "coincides with" DMCC enforcement on
   6 April 2025; omitting material information is now automatically an
   unfair commercial practice; drip pricing prohibited; fake review
   prevention. **But it does not say the guidance was withdrawn on 6 April.**
   Today's Conveyancer (12 May 2025,
   https://todaysconveyancer.co.uk/ntselat-material-information-guidance-withdrawn-but-duty-remains/)
   reports NTSELAT withdrew Parts A, B and C **effective 8 May 2025**. The
   draft's "withdrawn when the Act took effect on 6 April 2025" is wrong.
7. Google Business Profile help (hl=en-GB): the page now says local results
   are "mainly based on relevance, distance and **popularity**", while the
   subsection is still headed "Prominence" (links and reviews). No way to
   pay for better ranking: confirmed. The draft quotes "relevance, distance
   and prominence" as what "Google says"; align with the current wording.
8. mygov.scot: letting agents in Scotland must follow the Letting Agent Code
   of Practice and be on the Scottish Letting Agent Register. Matches, but
   only cited in front matter (FAQ).
9. GOV.UK CMA short guide (published 4 April 2025): publishers must take
   reasonable and proportionate steps against fake and concealed
   incentivised reviews. DMCC Act Sch 20 para 13 (in force 6 April 2025)
   bans fake and concealed incentivised reviews. The draft's sentence is
   correct but **not linked in the body**.

## AshVille Homes as proof

`work.ts`: AshVille Homes rents four three-bedroom pool villas in Arpora,
North Goa; the site "leads to an enquiry" from every part. The draft says
exactly that and uses it only to show "how we build around enquiries", with
no claim of estate-agency or UK clients. It is property-adjacent and
honestly framed, so it is a fair fit, not a stretch. Calling it holiday lets
would remove any chance a reader takes it for an agency client (suggestion
1).

## Hard rules (BRIEF section 3)

- No Nirman prices; cost section gives factors only. The £5,000 and £7,000
  figures are statutory penalties, verified. Pass.
- "Get a quote" links to `/get-a-quote/`; Nirman CRM CTA is "Book a demo" to
  `/nirman-crm/`. Pass.
- No PPC / Google Ads or social media services offered. Pass.
- No invented clients, stats or UK clients. "The sequence we would follow"
  is framed as advice, not a claim. Pass.
- Image prompts exclude text, logos, WhatsApp/Instagram/Facebook logos,
  prices, watermarks; banner keeps subject in middle 60%. Pass.

## Scores

- Search intent and coverage vs UK top 3: 22/25
- On-page SEO: 16/20 (unlinked penalty source, two secondary keywords
  absent: "estate agent websites UK", "valuation leads")
- AEO: 14/15
- GEO (sourced facts, entities, E-E-A-T, UK depth): 10/15 (one wrong date,
  one misquoted Google wording, two legal claims unlinked in body)
- Writing quality and voice: 9/10
- Conversion: 9/10
- Image brief: 5/5

**Total: 85/100**

Verdict: REVISE

The score reaches the bar, but the draft states one fact that is wrong (the
NTSELAT withdrawal date) and two legal claims have sources only in the front
matter. Pass requires no unverified facts.

## Required changes

1. Fix the NTSELAT withdrawal date (line 105). Replace
   "that the National Trading Standards material information guidance (Parts A, B and C) was withdrawn when the Act took effect on 6 April 2025, and that leaving out material information is now automatically an unfair commercial practice."
   with
   "that the National Trading Standards material information guidance (Parts A, B and C) has been withdrawn now that the Act's consumer rules apply from 6 April 2025, and that leaving out material information is now automatically an unfair commercial practice."
   In front matter, change the Propertymark `supports` to "NTSELAT material
   information guidance withdrawn as the DMCC Act consumer rules took over
   (from 6 April 2025); omitting material information is automatically an
   unfair practice; drip pricing prohibited; agents must take steps against
   fake reviews." (Optional: add the Today's Conveyancer URL to `sources`
   as "withdrawal effective 8 May 2025", without a body link.)
2. Link the source of the £5,000 fee-list penalty in the body and stay within
   8 external links: in line 93 change the link target of "Consumer Rights
   Act 2015" from `https://www.legislation.gov.uk/ukpga/2015/15/section/83`
   to `https://www.legislation.gov.uk/ukpga/2015/15/part/3/chapter/3` (the
   chapter page holds both s83 and s87(7) "must not exceed £5,000"), and
   write "Section 83 of the [Consumer Rights Act 2015](...) requires ... and
   section 87 lets Trading Standards fine an agent up to £5,000 for a
   breach." Update `sources` to the chapter URL (or keep both URLs there).
3. Link the fake-reviews claim (line 83). Replace "the Digital Markets,
   Competition and Consumers Act has made fake and concealed incentivised
   reviews unlawful" with "the Digital Markets, Competition and Consumers
   Act has made fake and concealed incentivised reviews unlawful, and [the
   CMA expects](https://www.gov.uk/government/publications/fake-reviews/short-guide-for-businesses-publishing-consumer-reviews-and-complying-with-consumer-protection-law)
   any business publishing reviews to take reasonable steps to stop them".
4. Link the Scottish rules in the body (they are in the FAQ only). Replace
   line 117 "Wales and Scotland have their own rules in places, so check
   with your redress scheme or trade body, such as Propertymark, if you work
   across borders." with "Wales and Scotland have their own rules in places:
   letting agents in Scotland, for example, [must be on the Scottish Letting
   Agent Register](https://www.mygov.scot/letting-agent-registration/) and
   follow its code of practice. Check with your redress scheme or a trade
   body such as Propertymark if you work across borders." (This makes 8
   external links with change 3.)
5. Match Google's current wording (lines 137 and 139). Line 137: replace
   "Google says local results depend mainly on relevance, distance and
   prominence" with "Google says local results depend mainly on relevance,
   distance and how well known a business is". Line 139: replace
   "Prominence is how well-known you are" with "Prominence (Google also
   calls it popularity) is how well known you are". Re-count the line 137
   answer (must stay 40 to 60 words).
6. Add the two missing secondary keywords once each, naturally, without
   pushing the body over 2,400 words. For example, line 47: "This guide
   covers what UK estate agent websites need, ..."; line 133: "...hands the
   instruction, and every other valuation lead, to whoever calls back
   first." (or use "valuation leads" in step 7: "Track valuation leads and
   instructions by source, not page views.").

## Suggestions (optional)

1. AshVille line 184: say "a holiday-let business with four pool villas in
   North Goa" so no reader mistakes it for an agency client.
2. Name the law behind the rental-bidding rule for E-E-A-T (line 103): "Since
   1 May 2026, under the Renters' Rights Act 2025, any written advert..."
   (GOV.UK page confirms the rule and fine; check the Act's commencement
   wording on GOV.UK before adding the date).
3. Add accessibility (BRIEF section 5 names it): one checklist item, e.g.
   "Readable text, alt text on photos and forms that work with a keyboard
   (WCAG 2.2 AA)". Competitors also mention virtual tours and video; one
   sentence in "Listings that work harder" would close that gap.
4. Line 55 "Leads from your own site, by contrast, cost nothing extra each
   month" overstates (hosting, SEO, content cost money). Try "carry no
   per-lead or listing fee".
5. Line 163 "...cost more to set up than a plain email form, and earn more."
   is an unsourced outcome claim; "and lose fewer enquiries" is safer.
6. Line 57 "So the case is not portal *or* website. It is ..." is a stock
   contrast pattern; "Use the portal for buyers and tenants, and your website
   for vendors and landlords." says it plainly.
7. Title (64 chars) could drop to <= 60: "Estate Agent Website Design: Win
   More Instructions in the UK" is 60.

## Round 2

Re-reviewed 2026-11-30 against the revised draft.

### Checks re-run

- Sanity check: 2,363 words, 6 FAQs, images B05-1 to B05-3. Only "missing
  image files" (expected). No PROBLEM lines.
- Title 60 chars, seoTitle 51, seoDescription 152, excerpt 206, slug
  unchanged.
- Question-H2 answers: 54, 57, 54, 53, 56, 55 words (all 40 to 60). The
  local SEO answer was re-counted after its edit and is 56.
- FAQ unchanged (60 to 66 words each).
- External links in body: 8 distinct (cap 8). Internal links: 7 distinct, all
  existing routes.
- No em or en dashes, no banned words, British spelling. Secondary keywords
  "estate agent websites" and "valuation leads" now appear once each.

### Required changes from round 1

1. NTSELAT date: done. Line 111 now reads "has been withdrawn now that the
   Act's consumer rules apply from 6 April 2025". Propertymark supports this
   wording and names Parts A, B and C. Today's Conveyancer (8 May 2025
   effective date) is in sources as background only. Correct.
2. £5,000 fee-list penalty: done. The body links
   `legislation.gov.uk/ukpga/2015/15/part/3/chapter/3`. I re-opened it: it
   holds s83(3) "must publish a list of the fees on the agent's website" and
   s87(7)(b) "must not exceed £5,000". Correct.
3. Fake reviews: done. The CMA short guide is linked. I re-opened it
   (published 4 April 2025): "reasonable and proportionate steps to prevent
   and remove fake reviews, concealed incentivised reviews ...". Correct.
4. Scottish rules: done, linked at line 123. mygov.scot now returns a 202
   bot-check page to curl. In round 1 today it returned 200 with "required by
   law to: follow a Letting Agent Code of Practice; be registered on the
   Scottish Letting Agent Register". Verified.
5. Google wording: done ("how well known a business is"; "Prominence (Google
   also calls it popularity)"). Matches the en-GB help page.
6. Secondary keywords: done (line 53 and step 7).

### New source: Renters' Rights Act overview

GOV.UK "Renters' Rights Act: an overview for landlords" (MHCLG, published 1
May 2026, applies to England): "These changes came into effect on 1 May
2026". It also says adverts must publish an asking rent, and landlords cannot
encourage bidding or accept offers above the advertised rent. This supports
line 109 "Since 1 May 2026, under the Renters' Rights Act 2025".

This source sits in front matter only. The body link on that sentence goes
to the GOV.UK rental-bidding guide. That guide supports the rule itself
(specific amount, no range, no offers above it, £7,000 first-offence fine)
and is the post-reform version: it has a section "If the tenancy started
before 1 May 2026". It does not name the Act. All 8 body links are needed for
other legal claims, and the Act's name and start date are verified. So I am
treating this as verified and adequately evidenced, and not requiring a
change. If a link slot ever frees up, link "Renters' Rights Act 2025" to the
overview.

### Suggestions taken from round 1

The writer took suggestions 1 to 7:
- AshVille is now called a holiday-let business.
- The Act and its start date are named.
- WCAG checklist item and virtual tour line added.
- "no per-lead or listing fee" and "lose fewer enquiries" replace the
  overstated lines.
- The contrast pattern is gone.
- The title is now 60 characters.

AshVille is now unambiguous and a fair fit.

### Cookie line

The compliance list lost the cookie item and now has only "A privacy notice
that matches what the site really collects". Restore one plain, unlinked
line. Cookie consent is standard UK GDPR/PECR practice that BRIEF section 5
asks for. Phrased as advice, it makes no statistic or contested legal claim,
so it needs no source. Add as the last item of the compliance list:
"A cookie banner that lets visitors refuse non-essential cookies as easily as
they accept them". It adds about 14 words, so the body stays under 2,400.

### Hard rules

All pass:
- No Nirman prices; only statutory fines.
- "Get a quote" goes to `/get-a-quote/` and "Book a demo" to `/nirman-crm/`.
- No ads or social media services.
- No invented clients or UK clients.
- The image brief is unchanged and compliant.

### Scores (round 2)

- Search intent and coverage vs UK top 3: 23/25
- On-page SEO: 19/20
- AEO: 14/15
- GEO: 13/15 (Act name and date sourced in front matter only, see above)
- Writing quality and voice: 9/10
- Conversion: 9/10
- Image brief: 5/5

**Total: 92/100**

Verdict: PASS

### Required changes (round 2)

None blocking. Make these two small edits before import (no re-review
needed):

1. Line 53 grammar: the subject is now plural. Replace "what the law says it
   must show" with "what the law says they must show".
2. Restore the cookie item in the compliance list (line 121 area): add
   "- A cookie banner that lets visitors refuse non-essential cookies as
   easily as they accept them".

### Suggestions (round 2, optional)

1. If a future edit removes an external link, use the slot to link "Renters'
   Rights Act 2025" (line 109) to
   https://www.gov.uk/guidance/renters-rights-act-an-overview-for-landlords.
2. In front matter, the separate s83 and s87 entries are now redundant with
   the chapter URL. Keeping them is harmless.
