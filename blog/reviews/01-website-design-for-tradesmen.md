# Review: 01 Website design for tradesmen

Draft: `blog/drafts/01-website-design-for-tradesmen.md`
Image brief: `blog/images/01-website-design-for-tradesmen.md`
Reviewed: 2026-11-30 (round 1). Brief version: external links 3 to 8; every
statistic or legal claim must be linked in the body, not only in `sources`.

## Scores

- Search intent and coverage against the UK top 3: 21 / 25
- On-page SEO: 16 / 20
- AEO: 13 / 15
- GEO: 13 / 15
- Writing quality and voice: 9 / 10
- Conversion: 8 / 10
- Image brief: 4 / 5

**Total: 84 / 100**

Verdict: REVISE

## Checks done

**Sanity script:** `python3 tools/blog/sanity_import.py check` gives 2,121 words,
7 FAQs, images B01-1 to B01-3. No PROBLEM lines (image files are missing, as
expected).

**SERP (UK intent).** "website design for tradesmen UK" is mostly agency sales
pages (dotgo.uk, bwebsites.co.uk, cloudswitched, steony, webgel) plus the
Designing Buildings wiki "Websites for trades people" (about 1,350 words; types
of presence and costs). "do plumbers need a website" brings up Which? Trusted
Traders "Digital marketing for plumbers", BigChange (17 tactics), Checkatrade
and Angi. "what should a tradesman website include" brings up IONOS UK and Simply
Business. None of the pages I opened mention Trading Standards trust-mark
rules, the CMA review rules, doorway pages, competent person schemes or Google's
service-area rules, and none cite Ofcom. The draft beats them on depth, UK
regulation and direct answers. Gaps against them: accessibility (IONOS and the
brief both cover it), and nothing on MCS or TrustMark for heating engineers who
fit heat pumps or solar. Freshness is good (Ofcom 2025, CMA 2025, DMCC Act 2024).

**Sources (all opened).**
- Ofcom Online Nation: the landing page returns 403 to automated requests. I
  checked the figures in a full copy of the report PDF ("Online Nation Report
  2025, Published 10 December 2025", 115 pages): "Smartphones ... accounting for
  77% of all time spent online on the average day"; "Google Search was used by
  82% of online adults in the month" (May 2025); "Around 30% of keyword search
  queries deliver AI-supported overviews". Mediaworks' write-up of the report
  (10 Dec 2025) gives the same 77% and 30% figures and links Ofcom's own PDF;
  Reuters coverage (via The Star) gives the 82%. **Verified; the citation is
  acceptable.**
- Business Companion (Trading Standards): DMCCA trust-mark ban, "applies even
  if a business has an approval ... but is not complying", Gas Safe as the only
  HSE-approved scheme, GB domestic gas work. Verified.
- GOV.UK competent person schemes: self-certify instead of building
  regulations approval; NICEIC (Certsure), NAPIT; electrical competent person
  register for householders. Verified. The page does not say "England" in
  words (see suggestion 3).
- CMA short guide: reasonable and proportionate steps; published policy that
  prohibits fake reviews and states the approach to incentivised reviews.
  Verified, but the FAQ adds "how you check them" (see change 4).
- CMA208 full guidance PDF, para 4.3: suppressing genuine negative reviews or
  selectively promoting positive ones may infringe the law. Verified; not linked
  in the body (change 1).
- Google Business Profile 7091: "mainly based on relevance, distance and
  popularity"; "More reviews and positive ratings can help your business's local
  ranking". Verified.
- Google spam policies: doorway abuse, "pages targeted at specific regions or
  cities that funnel users to one page". Verified (page updated 2026-11-23).
- Google Business Profile 9157481: plumbers as a service-area business example;
  remove the address if customers are not served there; up to 20 areas.
  Verified (used in the FAQ only).
- ICO cookies page: tell people and get consent; strictly-necessary exemption.
  Verified, but the page now says it "is based on the previous version of the
  detailed cookies guidance" and the ICO is consulting on revised guidance
  after the Data (Use and Access) Act 2025 (change 2).

**Internal links:** `/services/websites/`, `/services/seo/`, `/tools/seo-audit/`
(twice: once mid-article, once in the closing section, as the brief allows),
`/get-a-quote/` (twice), `/nirman-crm/` (twice). All five routes exist in
`nirman-site/src/app/`. Five distinct pages: within 4 to 7.

**External links in the body:** 6 (Ofcom, Google spam policies, Business
Companion, GOV.UK competent person schemes, Google 7091, CMA short guide).
CMA208 PDF and ICO are cited only in `sources` although the body relies on
them; adding both gives 8, the new maximum.

**Hard rules:** no prices or price ranges (the cost section lists factors
only); Nirman service mentions end in "Get a quote"; CRM ends in "Book a
demo"; no PPC or social media services offered ("advertising tags" appears
only in the cookie context, which is fine); no invented clients, stats or UK
claims; image prompts exclude text, logos, WhatsApp/Instagram/Facebook logos,
prices and watermarks. **No rule breaks.** One wording risk on implied trade
experience (change 5).

**AEO mechanics:** title 54 chars; seoTitle 47; seoDescription 156; excerpt
198; slug `website-design-for-tradesmen` (28). Primary keyword in title, slug,
first sentence, one H2, seoTitle and seoDescription. Five question H2s with
first-paragraph answers of 57, 57, 53, 58 and 55 words. The question H3 "What
decides the cost of a tradesman website?" opens with only 22 words that do not
answer (change 3). Numbered list of 7 steps; checklist of 11 one-line items;
cost-factor bullets. FAQ: 7 questions, 51 to 58 words, none repeat an H2.

**Voice:** no em or en dashes; no banned words; British spelling throughout
(optimise, enquiry, colour). Plain, concrete and trade-specific (burst pipe at
7 am, Bolton/Bury doorway example). Two unsupported claims (change 6).

## Required changes

1. **Link the CMA full guidance in the body.** In the note "Do not cherry-pick",
   change "The CMA's full guidance warns" to "The CMA's [full guidance](https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf) warns". If links are not rendered inside `:::note`, move the link to the paragraph above: "...and to publish a policy that prohibits fake reviews ([full CMA guidance](https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf))."

2. **Link the ICO and bring the cookie rule up to date.** In "Privacy and cookies", replace "If you add analytics or advertising tags, the Information Commissioner's Office expects you to explain the cookies and get consent before setting any that are not strictly necessary." with: "If you add analytics or advertising tags, the [Information Commissioner's Office](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/) expects you to explain the cookies and get consent before setting any that are not strictly necessary. The Data (Use and Access) Act 2025 relaxes this for some analytics cookies, and the ICO is updating its guidance, so check the current position before you add tracking." (Keeps body external links at 8.) In the FAQ "Do I need a cookie banner...", keep "some analytics" and add after the ICO sentence: "The rules for analytics cookies changed in 2025, so check the ICO's current guidance." (keep the answer at 70 words or fewer).

3. **Give the cost H3 a real 40 to 60 word answer.** Under "What decides the cost of a tradesman website?", replace "We will not quote figures here, because the honest answer depends on what you need. These are the factors that move the cost:" with: "The cost of a tradesman website depends on how many service and area pages you need, who writes them, whether you supply photos, which features you want (quote forms with photo upload, online booking), and whether hosting, support and SEO are included. Settle those points first and quotes from different designers become easy to compare." (55 words), then "In more detail, these are the factors that move the cost:" before the bullets. ("How much does a tradesman website cost" is a People also ask query; the current opener cannot be lifted as a snippet.)

4. **Match the CMA wording in the FAQ.** In "Can I ask customers to leave reviews?", replace "the CMA expects a short published policy that says fake reviews are not allowed and how you check them." with "the CMA expects a short published policy that bans fake reviews and says how you treat rewarded reviews." In the body ("Reviews on your own website"), change "saying where the reviews come from and that you do not write, buy or edit them" to "saying where the reviews come from, that you do not write, buy or edit them, and that you do not offer rewards for reviews".

5. **Do not imply a trade track record.** Nirman has built no UK trade sites. In the closing section, replace "Nirman designs and builds trade websites around how customers search and call:" with "For a trade business, Nirman would build a site around how your customers search and call:".

6. **Remove two unsupported claims.**
   - "a site designed around those services and the way your customers search usually earns its cost back faster." becomes "a site designed around those services and the way your customers search gives you more control over how each page ranks and turns visits into calls."
   - "A **heating engineer website** with eight well-written service pages and real job photos will usually outperform a thirty-page site full of filler, so pay for substance before size." becomes "For a **heating engineer website**, eight well-written service pages with real job photos are worth more than thirty thin pages of filler, so pay for substance before size."

## Suggestions (optional)

1. **Accessibility** is in the brief's depth list and covered by IONOS. Add a 12th checklist item: "Readable text, strong colour contrast and labelled form fields, so everyone can use the site". A sentence in "The first screen of the homepage" on large tap targets would also help.
2. **Heating engineers who fit heat pumps or solar:** add one sentence under "Proof you are registered and insured" that MCS certification is what customers look for (it is needed for the Boiler Upgrade Scheme grant), linked to an official MCS or GOV.UK page you have opened. This gives a fourth UK-specific entity none of the competitors have. It would need to replace another external link to stay within 8, or go in place of the Google 7091 link if that point is kept as plain text.
3. The GOV.UK competent person page does not say "England". Either drop "in England" or keep it and note that the schemes cover building regulations in England (Wales has its own rules). It is accurate, but the cited page does not show it.
4. Precision on Ofcom: "77% of the time UK adults spent online" could read "77% of the time UK online adults spent online on an average day in May 2025", matching the report. Adding "(published December 2025)" after the report name signals freshness to readers and AI answers.
5. Proof: no `work.ts` figure fits trades, and that is fine. If you want one line of proof, "we have built sites for service businesses such as [Aarika Fabric Care](/work/websites/aarika-fabric-care/), a laundry in Lucknow" is true and on-topic. It is not required.
6. seoTitle is in Title Case while the title is in sentence case. Use one style site-wide (sentence case matches the voice).
7. Image B01-1: "The phone screen faces the camera ... while he looks at it" is physically awkward and generators often get it wrong. Try "he holds the phone low and turned slightly towards the viewer, glancing down at it" or show the screen over his shoulder. Also add "no gas meter readings or dials with numbers" since boilers often show digits.

## Round 2

Reviewed: 2026-11-30. Sanity check re-run; every round 1 change and every
new or changed source re-checked.

**Sanity check:** 2,251 words, 7 FAQs, images B01-1 to B01-3. **One PROBLEM:**
"links and bold are not supported inside a :::note (plain text only)". A note
on the site is plain text, so the CMA link in "Do not cherry-pick" would show
as raw brackets (see change R2-1).

### Round 1 changes

1. CMA full guidance linked: done, but inside the `:::note`, which renders as
   plain text. **Not acceptable** (R2-1).
2. ICO linked and cookie rule updated: done, and correct. I opened the new ICO
   page "Guidance on the use of storage and access technologies". It is
   finalised and was last updated on 29 April 2026, following the consultation
   on the Data (Use and Access) Act changes to PECR. Its "What are the
   exceptions?" chapter confirms the "statistical purposes" (analytics)
   exception. It requires "clear and comprehensive information" and "a simple
   means of objecting, free of charge", and says "There are no advertising
   purposes that meet the strictly necessary exception". The body ("some
   analytics cookies no longer need consent, as long as you tell visitors about
   them and give a simple, free way to object") and the FAQ (55 words) match
   it. The H2 answer under "What rules apply..." was also updated to match. The
   sources entry is updated.
3. Cost H3: done. The answer is 55 words, stands alone and gives no prices.
4. CMA wording: done in the FAQ (52 words) and in the body.
5. Closing section: done ("For a trade business, Nirman would build a site...").
6. Unsupported claims: both reworded as asked. **Side effect:** the first
   paragraph under "What is the best website for tradesmen?" is now 66 words,
   over the 40 to 60 limit (R2-2).

### Suggestions taken up

- Accessibility: done. A checklist item names WCAG 2.2 AA, and "Make the
  buttons big enough to tap with a cold thumb" was added.
- "in England" removed from the competent person sentence.
- Ofcom wording now reads "UK online adults ... on an average day in May
  2025" with "(published December 2025)". It matches the report text I
  checked in round 1.
- seoTitle now uses sentence case.
- Image B01-1: the phone is now "held low and turned slightly towards the
  viewer", and "dials with numbers" is excluded.
- Not taken up: MCS sentence and work.ts proof line (both optional).

### Re-checks

- **External links in the body:** 8, the new maximum. Every statistic and legal
  claim in the body now has a linked source, apart from the CMA note (R2-1).
  The service-area claim appears only in the FAQ, which is plain text.
- **Internal links:** unchanged; all routes exist.
- **Hard rules:** no prices; "Get a quote" and "Book a demo" are correct; no
  PPC or social media services; no invented claims; the image prompts still
  exclude text and logos. **No rule breaks.**
- **Mechanics:** title 54 characters, seoTitle 47, seoDescription 156,
  excerpt 198. Question headings answer in 57, 57, 53, **66**, 56, 55 and 56
  words. Checklist has 12 items. FAQ answers are 52 to 58 words.
- **Voice:** no em or en dashes, no banned words, British spelling.

### Round 2 scores

- Search intent and coverage against the UK top 3: 23 / 25. Accessibility
  is now covered. MCS is still missing.
- On-page SEO: 19 / 20
- AEO: 13 / 15. One answer is too long, and one sourced link would render
  broken.
- GEO: 14 / 15
- Writing quality and voice: 9 / 10
- Conversion: 10 / 10
- Image brief: 5 / 5

**Total: 93 / 100**

The score is above 85, but the sanity check reports a PROBLEM. The CMA legal
claim would show as broken raw-bracket text on the site, so its source is not
properly linked in the body. Both fixes below are mechanical.

Verdict: REVISE

### Required changes (round 2)

R2-1. **Move the CMA link out of the note.**
- In the note "Do not cherry-pick", change "The CMA's [full guidance](https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf) warns" to plain text: "The CMA's full guidance warns".
- In the paragraph above ("Reviews on your own website"), change "...and to publish a policy that prohibits fake reviews." to "...and to publish a policy that prohibits fake reviews. Its [full guidance](https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf) adds that cherry-picking reviews can itself break the law."
- The body still has 8 external links. Re-run the sanity check: it must show no PROBLEM line.

R2-2. **Trim the "What is the best website for tradesmen?" answer to 60 words or fewer.** Replace the first paragraph with this (57 words): "The best website for tradesmen is the one that wins enquiries in your area and that you can keep up to date. For some sole traders that is a well-built template. For a growing firm with several services and towns, a designed site gives you more control over how each page ranks and turns visits into calls."

Once R2-1 and R2-2 are done, and the sanity check shows no PROBLEM line, the
article passes. A full round 3 is not needed; a check of those two edits and
the sanity output is enough.

## Round 3

2026-11-30. R2-1 done: the note is plain text and the CMA full guidance is
linked in the paragraph above, so there are still 8 external links in the
body. R2-2 done: the answer under "What is the best website for tradesmen?"
is 57 words. The sanity check shows no PROBLEM line (2,255 words, 7 FAQs;
only the expected missing image files). There are no rule breaks and no
unverified facts. Score: 95 / 100 (AEO 15 / 15).

Verdict: PASS
