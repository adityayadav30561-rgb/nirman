# Review: 08 Holiday let website (direct bookings)

Reviewed 2026-11-30. Draft: `blog/drafts/08-holiday-let-website-direct-bookings.md`.
Image brief: `blog/images/08-holiday-let-website-direct-bookings.md`.

## Checks run

- `python3 tools/blog/sanity_import.py check ...`: 2,126 body words, 6 FAQs,
  images B08-1 to B08-4. No PROBLEM lines (only the expected missing image files).
- SERP (primary keyword plus "how do I get direct bookings for my holiday let"
  and "do I need a website if I am on Airbnb"): the top results are vendor
  pages and blogs (Bookster, Holidu, Smoobu, Uplisting, Lodgify, Hostfully,
  PromoteMyPlace, Schofields). None covers the CMA drip-pricing rules, the
  Scottish licence display duty, the England registration date, Google
  Business Profile ineligibility or the ICO soft opt-in. Several advise
  "steering" Airbnb guests to your own site, which Airbnb's policy forbids.
  This draft is clearly the more useful UK page. Its gap against the head
  term: it does not explain the routes to building the site (a booking
  system's own website, a builder plus booking widget, or a custom site),
  which is what the vendor results answer.
- All 11 sources opened and read (see "Source check"). Every claim checks
  out, with three accuracy problems and two legal claims not linked in the body.
- Internal links: `/work/websites/ashville-homes/`, `/services/websites/`,
  `/services/seo/`, `/tools/seo-audit/`, `/nirman-crm/`, `/get-a-quote/`.
  All routes exist in `nirman-site/src/app/`. AshVille Homes matches
  `nirman-site/src/content/work.ts` (four three-bedroom pool villas, Arpora,
  North Goa; "Travel times to beaches and markets").
- Lengths: title 59, seoTitle 50, seoDescription 153, excerpt 197, slug 35.
  Primary keyword in title, slug, seoTitle, seoDescription, excerpt and the
  first sentence. The slug adds "direct-bookings", which matches the second
  intent in KEYWORDS.md row 8: a sensible pair.
- Answers under question H2s: 56, 59, 55, 52, 56, 57 words (all 40 to 60).
  FAQ answers: 65, 61, 58, 59, 61, 56 words (all 40 to 70).
- Voice: no em dashes, no banned words, British spelling throughout
  (neighbourhood, programme, optimise, enquiry).
- Hard rules: no Nirman prices; "Get a quote" after the services mention and
  in the close; "Book a demo" for Nirman CRM; no PPC or social media
  services; no UK clients claimed; AshVille used as built work only; the £
  figures are third-party examples, not Nirman prices; every image prompt
  excludes text, logos, WhatsApp/Instagram/Facebook logos and prices. No breaks.

## Source check

1. Airbnb help 1857: single fee "deducted from the host's payout. Most hosts
   pay 15.5%"; Airbnb is "transitioning all home hosts to a single service fee
   structure". Correct. 15.5% of £1,200 = £186: arithmetic correct.
2. Airbnb help 2799: bans links that take people off the platform and
   discounts to book off Airbnb. Correct. **But** the same policy says
   payments "for current, future, or repeat bookings" must stay on Airbnb
   and hosts "may not ask or encourage another user" to pay outside it. The
   draft's "when the same family books direct next year" and the thank-you
   card advice ignore this (required change 1).
3. CMA209 (18 Nov 2025): para 4.4 lists "routine cleaning fees" and "local
   taxes" as mandatory charges; the cottage example (£950 + £28 local tax
   shown as £978) is in the guidance. The guidance explains the DMCC Act.
   Correct.
4. GOV.UK England self-catering guide (updated 2 Oct 2026): registration
   "expected to begin in March 2027"; FHL regime abolished 6 April 2025.
   Correct, but the H2 answer says "is due", which overstates it (required change 4).
5. gov.scot licensing guidance part 1, section 5: paras 5.3 to 5.5 (listing
   or advert, "for example on your own website"; licence number, maximum
   guests, EPC rating). Correct.
6. Google Business Profile eligibility: "Rental or for-sale properties such
   as holiday homes"; "Sales or leasing offices, however, are eligible".
   Correct.
7. Google Hotel Center starter guide: "Individually owned rentals are not
   eligible"; registered property management business with a direct booking
   website or listed on an integrated booking site. Correct (not linked in body).
8. Google free booking links: "no cost for clicks"; ranking signals include
   "landing page experience and historical accuracy of the prices"; hotels
   using a reservation system "may already be connected". Correct (not linked).
9. VisitBritain/VisitEngland: free questionnaires for self-catering and
   serviced accommodation to promote features in the accessibility section
   of a website. Correct (not linked).
10. ICO electronic mail marketing: soft opt-in for own previous customers,
    opt-out offered at collection and in every message. Correct, but this
    legal claim is not linked in the body (required change 2).
11. ICO storage and access exceptions: five exceptions; statistical and
    appearance exceptions need a simple means of objecting. Correct, but not
    linked in the body (required change 2).

Not sourced but stated as fact: "structured data that describes the
property, address and reviews" (misleading, required change 3); "Google
can take several days to find and crawl a new page" (Google says days to
weeks; suggestion 3).

## Scores

- Search intent and coverage vs UK top 3: 21/25
- On-page SEO (keyword placement, title, description, slug, headings, links): 18/20
- AEO (question headings, 40 to 60 word answers, lists, checklist, FAQ): 14/15
- GEO (quotable sourced facts, entities, E-E-A-T, UK depth): 11/15
- Writing quality and voice: 9/10
- Conversion (Nirman mentions, CTAs): 9/10
- Image brief: 5/5

**Total: 87/100**

Verdict: REVISE

The score clears 85 and no client rule is broken. It cannot pass yet for
three reasons: advice that would put readers in breach of Airbnb's policy,
one misleading SEO claim, and two legal claims whose sources are only in
the front matter. All are quick fixes.

## Required changes

1. **Airbnb repeat bookings (accuracy and reader risk).** Airbnb's policy
   (help article 2799) keeps "current, future, or repeat bookings" on the
   platform and bars hosts from encouraging guests to pay outside it.
   - Line 57: replace "On a £1,200 week in August, that is £186 that stays
     with you when the same family books direct next year." with "For
     example, on a £1,200 week in August that fee is £186. On a direct
     booking most of it stays with you, less your own card and booking-system
     costs."
   - Line 59: after "So you cannot use Airbnb to move guests to your site."
     add: "The same policy covers future and repeat bookings, so do not ask a
     guest who booked through Airbnb to rebook with you directly."
   - Line 99, step 1: replace "On every listing, the welcome book, the key
     fob and the thank-you card." with "On every listing, the sign at the
     gate and the welcome book. Do not add a 'book direct next time' message
     for guests who came through Airbnb; let the name do the work."
   - Line 49: replace "the place where guests who found you on Airbnb,
     Booking.com or a cottage agency come back to book again, without a
     platform taking a cut." with "the place where guests who already know
     your property, or search for its name, can book with you without a
     platform taking a cut."
2. **Link the two ICO legal claims in the body** (this brings external links
   to 8, the maximum).
   - Line 103: link "soft opt-in" to
     `https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/`.
   - Line 161: change "(the ICO's guidance lists the narrow exceptions)" to
     "([the ICO's guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/) lists the narrow exceptions)".
3. **Structured data and reviews (line 140).** Google does not show review
   stars for reviews a business marks up about itself, so "and reviews"
   promises a result that will not come. Replace the bullet with:
   "**Structured data** that describes the property, its address, how many
   it sleeps and its facilities in a form search engines read."
4. **England registration date (line 147).** Replace "England's national
   registration scheme for short-term lets is due in March 2027" with
   "England's national registration scheme for short-term lets is expected
   to begin in March 2027" (GOV.UK's wording; the answer stays at 59 words).

## Suggestions (optional)

1. Close the head-term gap: add an H3 under "What should a holiday let
   website include?" or a short H2 "How do I build a holiday let website?"
   covering the three routes (the website your booking system provides, a
   builder plus a booking widget, a custom site) and when each fits, about
   120 words. This is the question the vendor results answer and the draft
   only touches in the FAQ. Keep body under 2,400 words.
2. UK depth on "local taxes": the CMA example uses a local tax, and the UK
   now has visitor levies (Edinburgh's scheme; Wales from 2027). If you can
   verify dates on gov.scot / gov.wales, one sentence would make the drip
   pricing section sharper. With external links at 8, only add one if you
   drop another.
3. FAQ "How long does it take...": Google's documentation says crawling
   can take from several days to several weeks; change "several days" to
   "several days to several weeks".
4. Line 104 "often books the first one that answers" and line 71 "Many
   guests browse on a mobile phone" are unsourced generalisations. Soften to
   "is likely to book the first one that answers" and "Guests often browse on
   a mobile phone".
5. Line 157: the FHL tax sentence is true but does not bear on the website.
   Cut it to save words for suggestion 1, or keep it as a freshness signal.
6. Northern Ireland: tourist accommodation there must be certified by
   Tourism NI. If you verify it, name it instead of "Wales and Northern
   Ireland have their own rules".

## Round 2

Re-reviewed 2026-11-30 against the revised draft.

### Checks run

- Sanity check: 2,344 body words (within 1,800 to 2,400), 6 FAQs, images
  B08-1 to B08-4, no PROBLEM lines (only the expected missing image files).
  There are no `:::note` blocks in the draft, so the plain-text rule for
  notes does not apply.
- Answers under question H2s: 56, 59, 55 (new), 55, 52, 56, 59 words. FAQ
  answers: 65, 61, 58, 59, 63, 60. All within range.
- External links in the body: exactly 8. Internal links unchanged (six distinct
  pages, all exist). No em dashes, no banned words, British spelling.
- Hard rules: still no breaks. The new H2 names no prices and offers no
  ads or social media services. CTAs unchanged and correct.
- Image brief: unchanged, and every placement it names still exists in the draft.

### Round 1 required changes

1. Airbnb repeat bookings: **done**, and correctly. Line 51 (intro), line 59
   (£186 is now "For example", net of card and booking-system costs), line 61
   (repeat-booking sentence) and line 109 (no "book direct next time"
   message for Airbnb guests) all match Airbnb help article 2799.
2. ICO links: **done**. The soft opt-in link (line 113) goes to the
   electronic mail marketing page. The cookies link (line 171) goes to the
   root page of the ICO's storage and access guidance, not the exceptions
   page. I re-opened it: it is the guidance hub, "last updated 29 April 2026",
   says the guidance was finalised after the consultation "on the changes
   to PECR following the Data (Use and Access) Act", and its contents list
   the statistical and appearance exceptions and "what does 'a simple means
   of objecting' mean?". The exceptions page does not mention the Act, so
   the root page fits the sentence better, since that sentence now cites the
   Act. **Accepted.**
3. Structured data: **done** ("and reviews" removed; line 150).
4. England registration: **done** ("is expected to begin in March 2027",
   line 157). The FHL tax sentence was also cut, as suggested.

Suggestions taken: the "How do I build" section, "several days to several
weeks" in the FAQ, softened generalisations at lines 73 and 114.

### New section: "How do I build a holiday let website?"

The answer is 55 words, followed by a three-item bullet list. It answers
the head-term intent the vendor results cover (booking-system site, builder
plus widget, custom site), makes no factual claims that need a source and
contains no prices. It closes the main coverage gap from round 1.

### Front-matter-only sources (Google programmes, VisitEngland)

**Acceptable.** These are product and programme facts, not statistics or
legal claims. Each names its primary source in the text ("Google says",
"Google's holiday rentals programme", "VisitEngland publishes"), and I
checked all three in round 1. The body is at the 8-link cap, and every
current link carries a statistic, a legal rule or a platform rule, so none
should be swapped out. No swap required.

### New issues found

- Line 73: "Guests often browse on a mobile phone, often from a link a
  friend sent": "often" twice, from the round 1 softening.
- Line 171: the data paragraph is now one 81-word sentence with a nested
  parenthesis and four "and"s. It breaks the voice rule (one idea per
  paragraph, short sentences), and "the analytics and display-preference
  cookies that no longer need consent" reads as if all analytics cookies
  are exempt. The FAQ says "some" correctly.

### Round 2 scores

- Search intent and coverage vs UK top 3: 23/25
- On-page SEO: 19/20
- AEO: 14/15 (the FAQ "Is a website builder good enough" now overlaps the
  new H2)
- GEO: 13/15
- Writing quality and voice: 8/10
- Conversion: 9/10
- Image brief: 5/5

**Total: 91/100**

Verdict: PASS

All round 1 facts are now accurate, sourced and verified, and no client
rule is broken. The two copy edits below are required before publishing.
They change no facts and need no further review.

### Required changes (copy edits before publishing)

1. Line 73: replace "Guests often browse on a mobile phone, often from a
   link a friend sent, so the button must be reachable with a thumb." with
   "Guests often browse on a mobile phone, sometimes from a link a friend
   sent, so the button must be reachable with a thumb."
2. Line 171: replace the paragraph with:
   "A booking form collects names, addresses and sometimes details of
   children or disabilities. You need a privacy notice that says what you
   keep and why, and a payment provider that handles card details so your
   site never stores them.

   Cookies for advertising and most tracking need consent first. Since the
   Data (Use and Access) Act 2025, some analytics cookies and cookies that
   remember display preferences can be set without consent, but only if you
   tell visitors and give them a simple, free way to object (see [the ICO's
   guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/))."

### Suggestions (optional)

1. Reword the FAQ "Is a website builder good enough for a holiday let?" so
   it does not repeat the new H2. For example: "Can I use the free website
   my booking system gives me?", with the answer focused on when to move on
   from it.
2. As in round 1: visitor levies (Edinburgh, Wales) and Tourism NI
   certification would add UK depth, if verified and if a link slot is freed.
