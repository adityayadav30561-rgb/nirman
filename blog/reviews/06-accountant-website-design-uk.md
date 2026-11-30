# Review: 06 Accountant website design (UK)

Draft: `blog/drafts/06-accountant-website-design-uk.md`
Image brief: `blog/images/06-accountant-website-design-uk.md`
Reviewed: 2026-11-30 (round 1). BRIEF as amended 2026-11-30 (external links 3 to 8; every statistic or legal claim linked in the body).

## Checks run

- `tools/blog/sanity_import.py check`: 2,255 words, 7 FAQs, images B06-1 to B06-3. No PROBLEM lines (only the expected missing image files). My own count of the body: about 2,260 words, under the 2,400 ceiling with roughly 140 words of room.
- Lengths: title 64 (limit 70, ideal 60), seoTitle 47, seoDescription 151, excerpt 203, slug 28 (`accountant-website-design-uk`). All within limits.
- Answers under question H2s: 59, 59, 55, 55, 55, 50, 56 words. All within 40 to 60. FAQ answers: 58, 60, 57, 56, 58, 51, 56 words. All within 40 to 70.
- No em or en dashes. No American spellings found. No banned words. Clichés: "effortless" (opening) and "slip through the cracks" (closing).
- Internal links: `/services/websites/`, `/nirman-crm/`, `/get-a-quote/`, `/services/seo/`, `/work/`, `/tools/seo-audit/` (6, all routes exist in `nirman-site/src/app/`).
- External links in the body: 6 now. After the required changes: 8 (the maximum).
- UK SERP read (2026-11-30): whitehat-seo.co.uk (accountant website design and SEO, updated March 2026), Xero UK (effective websites, June 2026), inkbotdesign.com, Sage UK (win new clients). Question searches: "what should an accountant's website include", "how do accountants get more clients online UK".

## Source check (every external source opened)

1. GOV.UK HMRC press release, 5 Feb 2026: confirms "more than 860,000" sole traders and landlords over £50,000 from 6 April 2026, quarterly updates, and the table of £30,000+ from 6 April 2027 and £20,000+ from 6 April 2028. **Overstated in the draft:** HMRC's advice was "read the guidance, choose software and sign up"; only "those who use a tax agent should speak to them". The draft says "HMRC's own advice to them was to speak to their tax agent".
2. GOV.UK MTD eligibility guidance: confirms the thresholds. The URL now redirects to `https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax`.
3. GOV.UK limited company signs and websites: confirms registered number, registered office, where registered, limited company status. Accurate.
4. ICAEW Provision of Services helpsheet (reviewed 30 Oct 2025): confirms the list, the PII insurer and territorial coverage, the website as one accepted place, and the audit register reference. Accurate.
5. ICAEW "chartered accountants" article: confirms the 50:50 spouse example. Accurate.
6. Google Business Profile help 7091: the page now opens with "Local results are mainly based on relevance, distance, and popularity", then defines "Prominence" (links, reviews). The draft's "relevance, distance and prominence" no longer matches the summary line. Needs a small fix.
7. ACCA logo page: confirms a current practising certificate, Rulebook section B4 paragraph 20, and control by holders of recognised accountancy qualifications. Accurate. **It is linked only in the front matter.**
8. ICO "Cookies and similar technologies" (guide to PECR): **out of date for this claim.** The page itself says "This page is based on the previous version of the detailed cookies guidance". The ICO's current guidance on storage and access technologies ("What are the exceptions?") lists five exceptions to consent, including a "statistical purposes" (analytics) exception, introduced by the Data (Use and Access) Act 2025. The user must be given "a simple means of objecting, free of charge". So the draft's "If the site uses analytics or other non-essential cookies, you need visitors' consent before they are set" and the FAQ's "such as analytics ... yes" are no longer correct as written.
9. ICAEW member logos: confirms "Only practising member firms can use the member firm logo". Used only in the FAQ (front matter).
10. AAT `https://www.aat.org.uk/licensed-accountants`: **404 (broken).** A working page that supports the claim is `https://www.aat.org.uk/businesses-employers/find-accountant-bookkeeper` ("AAT licensed members offer a broad range of accountancy and bookkeeping services", with the directory).
11. Unlinked claim: schema.org `AccountingService` exists (checked). Accurate.
12. Advice checked against policy: "Ask every happy client for a Google review" conflicts with Google's prohibited content policy, which bans businesses that "selectively solicit positive reviews from customers" (support.google.com/contributionpolicy/answer/7400114).

## Scores

- Search intent and coverage against the UK top 3: 21/25. Ahead of the top results on UK legal disclosures (Provision of Services, company details, "chartered accountants" ownership rule), MTD and bookkeepers; none of the top three covers these as well. Missing what whitehat-seo and Xero both cover: accessibility (readable contrast, labelled forms, keyboard use) and the professional bodies' rules on publicity (no unprovable claims such as "leading accountants in Manchester", client consent before naming clients). Cost is rightly answered with factors only.
- On-page SEO: 16/20. Primary keyword in the title, slug, first sentence, seoTitle, seoDescription and an H2. Good question headings. Points lost: a broken external source, three legal claims linked only in the front matter, a Google quote that no longer matches its page, title over the ideal 60, two secondary keywords ("accounting firm website design UK", "chartered accountant website design") never used as phrases.
- AEO: 14/15. Every question H2 has a 50 to 59 word standalone answer; numbered list, bullet lists, a 12-item checklist and 7 FAQs. One FAQ (MTD numbers) repeats the MTD H2.
- GEO: 10/15. Strong entities (ICAEW, ACCA, AAT, HMRC, Provision of Services Regulations 2009, Google Business Profile, Core Web Vitals, schema.org). Points lost for an out-of-date cookie claim, an overstated HMRC line, a broken source and unlinked legal claims.
- Writing quality and voice: 9/10. Clear, concrete, British. Two clichés.
- Conversion: 7/10. CTAs are right ("Get a quote", "Book a demo"), audit tool placed well. But two lines imply a track record Nirman does not have: "we design [accountant websites]" and "Nirman designs and builds websites for professional services firms". `work.ts` has no accountancy or professional services clients. The BRIEF forbids stretching proof.
- Image brief: 5/5. Complete, usable, UK details, brand colours, all the required negatives (no text, logos, WhatsApp/Instagram/Facebook logos, prices, watermarks, hands).

**Total: 82/100**

Hard rules: no prices (cost section gives factors only; the £ figures are MTD thresholds); CTAs right; no PPC or social media services; no invented clients or stats. Rule risk: the two track-record lines above (treat as a required fix). No UK client or office claimed.

Verdict: REVISE

## Required changes

1. **Cookies, body (out of date).** In "### Privacy notice and cookies", replace
   "If the site uses analytics or other non-essential cookies, you need visitors' consent before they are set, with a real choice to refuse."
   with
   "Advertising cookies and most third-party tracking still need visitors' consent before they are set. Since the Data (Use and Access) Act 2025, the [ICO's guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/) allows analytics used only to measure how your own site is used without consent, as long as you tell visitors and give them a simple, free way to object."
2. **Cookies, FAQ.** Replace the answer to "Do I need a cookie banner on my accounting firm's website?" with:
   "Usually, yes. Advertising cookies and most third-party tracking need visitors' consent before they are set. Since the Data (Use and Access) Act 2025, the ICO allows analytics used only to measure how your own site is used without consent, if you tell visitors and give them a simple, free way to object. Strictly necessary cookies are exempt. You still need a privacy notice."
3. **Cookies, checklist.** Replace "A privacy notice and a cookie banner that allows refusal." with "A privacy notice, and consent or a simple opt-out for every non-essential cookie."
4. **Cookies, sources.** Replace the ICO source URL with `https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/` and set `supports` to: "ICO: five exceptions to consent for storage and access, including strictly necessary and statistical purposes (analytics); a simple, free means of objecting is required for the statistical exception."
5. **HMRC line (overstated).** Replace "HMRC's own advice to them was to speak to their tax agent." with "HMRC told those who use a tax agent to speak to them about preparing."
6. **MTD link count.** In the same paragraph, remove the link from "[threshold then falls](https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax)" so it reads "The threshold then falls to £30,000 from 6 April 2027 and £20,000 from 6 April 2028." The linked HMRC press release in the same paragraph has these dates in its table. Keep the guidance page in `sources` but update its URL to `https://www.gov.uk/guidance/find-out-if-and-when-you-need-to-use-making-tax-digital-for-income-tax`. This keeps the body at 8 external links after changes 1, 7 and 8.
7. **ACCA claim not linked in the body.** Replace "ACCA's rulebook allows its logo only where..." with "[ACCA's rulebook](https://www.accaglobal.com/uk/en/member/sectors/smp/marketing/logo.html) allows its logo only where..."
8. **AAT source broken (404) and not linked in the body.** Replace "AAT runs a public directory of licensed members who offer accounting and bookkeeping services, and prospects can check it." with "AAT runs a [public directory of licensed members](https://www.aat.org.uk/businesses-employers/find-accountant-bookkeeper) who offer accounting and bookkeeping services, and prospects can check it." In `sources`, replace `https://www.aat.org.uk/licensed-accountants` with the same new URL.
9. **ICAEW logo claim appears only in the FAQ (front matter, unlinked).** In the FAQ "Can I put the ICAEW or ACCA logo on my website?", replace "ICAEW restricts its member firm logo to practising member firms and has separate rules on the description 'chartered accountants'." with "ICAEW has separate rules on its logos and on who may use the description 'chartered accountants', which depend on your practising status and ownership." (The ownership point is linked in the body. Adding a ninth body link for the logo page would break the 8-link limit.)
10. **Google local ranking wording.** Replace "Google says local results are based mainly on [relevance, distance and prominence](https://support.google.com/business/answer/7091), and that prominence draws on things such as how many sites link to you and how many reviews you have." with "Google says local results are based mainly on [relevance, distance and how well known a business is](https://support.google.com/business/answer/7091), which it calls prominence and which draws on things such as how many sites link to you and how many reviews you have."
11. **Review solicitation (against Google policy).** In the numbered list, replace "3. **Ask every happy client for a Google review.** Make it easy with a direct link in your sign-off email after the accounts are filed." with "3. **Ask every client for a Google review.** Make it easy with a direct link in your sign-off email after the accounts are filed. Google does not allow asking only the happy ones."
12. **Implied track record (rule: do not stretch proof).** In the body Nirman paragraph, replace "we design [accountant websites](/services/websites/) around specialism pages and short forms" with "we design [websites](/services/websites/) around specialism pages and short forms". In the closing section, replace "Nirman designs and builds websites for professional services firms, with the pages this guide describes:" with "For an accountancy practice, Nirman would design and build a website with the pages this guide describes:".
13. **Coverage gap: accessibility.** Under "### Technical basics", add after the first paragraph (about 40 words, no new link needed):
    "Make the site easy for everyone to use, including older clients and people with poor sight: aim for WCAG 2.2 level AA, with readable text contrast, labelled form fields, keyboard access and alt text on images."
    In the checklist (keep it at 12 items), change "Fast mobile pages with structured data for your practice." to "Fast, accessible mobile pages with structured data for your practice."
14. **Coverage gap: publicity rules.** In "### \"Chartered accountants\" and professional logos", add one sentence at the end (no statistic, no new link): "The same care applies to your copy: avoid claims you cannot prove, such as \"the leading accountants in Leeds\", and get a client's permission before naming them or quoting their review."
15. **Clichés.** Replace "make getting in touch effortless" with "make getting in touch easy". Replace "If enquiries slip through the cracks in January," with "If enquiries go unanswered in January,".

After these changes the body is still under 2,400 words (about +110 words).

## Suggestions (optional)

- Title is 64 characters. A shorter option that keeps the keyword first: "Accountant Website Design UK: What Your Practice Needs" (54).
- Use the secondary keywords as phrases once each: e.g. H2 "What must a UK accounting firm's website show by law?" could carry "accounting firm website design" in its answer; the "chartered accountants" H3 answer could say "chartered accountant website design".
- The MTD FAQ repeats the MTD H2. Swap it for a real "People also ask" question, e.g. "Should my accountancy website have a client portal?" or "Should an accountant have a blog?".
- In the body Nirman paragraph, the CRM is mentioned but the CTA is "Get a quote" only. Consider "[Get a quote](/get-a-quote/) for the website, or [book a demo](/nirman-crm/) of the CRM." (The closing already has "Book a demo", so this is optional.)
- "A single page listing twelve services ranks for none of them" is absolute. "rarely ranks for any of them" is safer.
- B06-2 alt text omits the legal page that the prompt draws; add "and a legal information page".
- Remove the ICAEW member-logos entry from `sources` if change 9 removes the claim it supports, or keep it as background; either is fine.
