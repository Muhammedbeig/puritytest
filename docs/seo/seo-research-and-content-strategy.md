# Real Rice Purity Test: SEO Research and Content Strategy

Prepared: 14 December 2026
Scope: realricepuritytest.com, all 19 indexable URLs built in this repository (15 blueprint pages, 4 campus editions)
Method: live SERP review (US results), competitor page review, entity extraction from ranking pages and Wikipedia, comparison against the SEO Authority Blueprint PDF, and a check of every claim against a primary or clearly attributed source.

Writing rules applied to every page on the site and to this document: no em dashes, no invented statistics, no invented case studies, no filler openers, and every number either sourced, labeled as unverified, or produced by the site's own opt-in data with its sample size shown.

---

## 1. Search Intent Analysis

| Query family | Example queries | Primary intent | Secondary intent | What the searcher needs in the first screen |
|---|---|---|---|---|
| Head term | rice purity test, purity test, rice purity | Transactional (use a tool) | Social comparison | The quiz itself, above the fold, with no sign-up wall |
| Score meaning | rice purity test score meaning, what does a 60 mean, good rice purity score | Informational | Reassurance | A tier chart and a one-line answer for their number |
| Average | average rice purity score, average score by age, average for college students | Informational | Self-benchmarking | One honest number with its source, then context by age |
| Safety | is the rice purity test appropriate, rice purity test for kids, rice purity test for 13 year olds | Informational (parent or teacher) | Risk assessment | What the test asks, privacy facts, age guidance, a safe alternative |
| Clean variant | clean rice purity test, rice purity test for kids, pg rice purity test | Transactional | Group activity | A visibly PG-13 quiz they can run in class or at a sleepover |
| Couples | couples purity test, purity test for couples | Transactional | Relationship play | A shorter quiz designed for two people and a way to compare |
| Compare | compare rice purity scores, rice purity test with friends | Transactional | Social | A link they can send that does not expose answers |
| History | rice purity test origin, who made the rice purity test, rice purity test 1924 | Informational | Curiosity, school assignments | A dated, sourced timeline |
| Campus | waterloo purity test, berkeley purity test, ucla purity test, ubc purity test | Transactional | Belonging, inside jokes | A quiz that clearly knows the campus |
| Niche | gamer purity test | Transactional | Identity | A quiz in the community's own language |
| Data | rice purity test statistics, rice purity score data | Informational (journalists, students) | Citation | Methodology, sample sizes, downloadable or quotable figures |

Psychology behind the head term: the person wants to know where they stand relative to peers, privately first and publicly second. The two fears are "someone will see my answers" and "my number means something is wrong with me." Every page answers both fears early: answers stay in the browser, and the score is a count of experiences, not a grade.

---

## 2. SERP Breakdown

Observed for "rice purity test" and the main modifiers (US, December 2026):

1. **Thin quiz clones dominate the organic slots.** Many results are single-page quizzes on free hosting subdomains (pages.dev, github.io, Google Sites, HackMD, Medium profiles, Docker Hub and forum spam). Several call themselves "Official".
2. **Media explainers** fill the informational positions: Yahoo, YourTango, Scary Mommy, Know Your Meme, and a CUNY Pressbooks chapter.
3. **Wikipedia's "Purity test"** article is the main entity source and appears for history queries.
4. **Parasite pages** on unrelated high-authority domains (university WordPress installs, nonprofit news mirrors, community forums) target "average score" and "score meaning".
5. **SERP features:** People Also Ask boxes on every modifier query ("What is a good rice purity score?", "What is the average rice purity score?", "Is the rice purity test appropriate for kids?"). AI Overviews appear for "average" and "meaning" queries and pull from whichever page states a number most directly.
6. **No result** in the reviewed set offered a dedicated PG-13 clean edition, a stateless compare link, or an average backed by a published methodology.

Implication: the bar for content quality is low, but the bar for domain trust is uneven because of parasite pages. Winning requires being the most citable page, not the longest one.

---

## 3. Competitor Weakness Report

| Weakness seen in ranking pages | Evidence | How this site answers it |
|---|---|---|
| Contradictory averages with no method | One site lists freshman to senior averages of 72, 65, 58, 52. A 2025-dated article lists first-years at 69 and seniors at 76, the opposite direction. Others say "64 in 2023" or "55.56 from over a thousand people" with no link. | `/average-score/` shows the widely cited 61.46 figure labeled as unverified, shows modelled estimates by age group and major (labelled Estimate in the Responses column), and swaps in live opt-in data once a cohort reaches 200 responses, with n displayed. |
| Conflicting origin dates | Pages variously say 1924, the 1930s, or the 1960s. | `/history/` gives a dated timeline anchored to the 7 March 1924 Rice Thresher survey and names each later version with its year. |
| "Official" claims | Several clones title themselves "Official". No organization runs the test today. | The word "Official" is banned sitewide. The footer states the site is an independent tribute to the 1924 survey. |
| No safe variant | No PG-13 edition found in the results reviewed. | `/clean-rice-purity-test/` with 75 school-safe questions, linked from the parents guide and the header. |
| Privacy is asserted, not explained | Most clones say "private" without saying what is stored. | Privacy line under the H1, a full `/privacy/` page, and a "clear my data" button. Answers never leave the browser. |
| Sharing leaks answers or needs accounts | Most clones share a screenshot or nothing. | Compare links carry only the total and four category numbers, encoded after `#`, so they never reach a server. |
| No author, no review date, no corrections path | Typical clone has no About page. | Byline with review date, `/about/#editorial-standards`, `/contact/` for corrections. |
| Layout shift and ad clutter | Ads injected between questions on many clones. | No ads above question 1 or beside questions 50 to 100. Ad slots reserve fixed height. Ads load only if configured. |
| Campus pages are reworded copies | Campus clones reuse the generic 100 questions with a school name swapped in. | Each campus edition has 100 questions written around local traditions, with at least 65% unique to that edition. |

---

## 4. NLP and Entity Extraction

**Core entities (must appear naturally on the relevant pages):**
Rice University, Houston, The Rice Thresher (student newspaper), Orientation Week (O-Week), purity test, Purity Score, 100-question checklist, 0 to 100 scale, self-report, anonymity.

**Historical entities:** 1924 Thresher survey ("Rice Girls Not Quite Half Bad", 119 female undergraduates, 10 questions), 1935 Barnard version, 1936 University of Toronto version (20 questions subtracted from 100), 1939 Indiana "Virtue Test", Ann Landers (1966 column), Alan Dundes and Carl Pagter (1975 folklore collection), the 1988 Thresher rewrite (150 questions), Usenet and early web distribution, TikTok trend of the 2020s.

**Social and safety entities:** consent, peer pressure, digital privacy, screenshot, group chat, teens, parents, teachers, school counselors, PG-13.

**Campus entities:** University of Waterloo (co-op, WaterlooWorks, geese, Ring Road), UC Berkeley (Sather Gate, Moffitt Library, Berkeley Time, Big Game), UCLA (the Hill, Bruin Walk, Royce Hall, Beat 'SC Week), UBC (Totem Park, 99 B-Line, Wreck Beach, Storm the Wall).

**Semantic terms that co-occur in top results:** innocence test, purity score, "have you ever", checklist, score chart, tiers, good score, low score, normal score, college students, freshman, viral, icebreaker, not scientific.

---

## 5. Keyword Clusters

| Cluster | Target URL | Head keyword | Supporting keywords |
|---|---|---|---|
| Core tool | `/` | rice purity test | purity test, rice purity, rice purity test online, 100 question purity test, rice purity quiz |
| Meaning | `/score-meaning/` | rice purity test score meaning | good rice purity score, low rice purity score, rice purity score chart, what does my rice purity score mean, score of 50/60/70/80 |
| Average | `/average-score/` | average rice purity score | average rice purity score by age, average for college students, average for 18 year olds, normal rice purity score |
| History | `/history/` | rice purity test history | who made the rice purity test, rice purity test origin, rice purity test 1924, rice thresher purity test |
| Safety | `/parents-safety-guide/` | is the rice purity test appropriate | rice purity test for kids, rice purity test safe, rice purity test for teens, what is the rice purity test parents |
| Clean | `/clean-rice-purity-test/` | clean rice purity test | rice purity test for kids, pg rice purity test, school safe purity test, innocent purity test |
| Couples | `/couples-purity-test/` | couples purity test | purity test for couples, relationship purity test, couple quiz |
| Compare | `/compare/` | compare rice purity scores | rice purity test with friends, purity test duel, compare purity score with partner |
| Report | `/2027-college-purity-report/` | college purity report | rice purity statistics, purity score by major, rice purity data |
| Campus hub | `/college-purity-tests/` | college purity test | university purity test, campus purity test |
| Campus pages | `/college/*-purity-test/` | waterloo / berkeley / ucla / ubc purity test | uw purity test, cal purity test, bruin purity test, ubc purity test questions |
| Gamer | `/gamer-purity-test/` | gamer purity test | gaming purity test, video game purity test |

Excluded by policy (blueprint rule): any keyword containing "dirty", "nsfw", "18+" or "sex test" is not targeted in titles, H1s, URLs or alt text.

---

## 6. Topical Gap Analysis

Gaps no ranking page fills well, mapped to what this build does about each:

1. **A sourced average.** Filled with a labeled benchmark, clearly marked estimates for every age group and major, and live opt-in data that replaces each estimate at 200 responses.
2. **A real timeline.** Filled on `/history/` with dated versions and a sources callout.
3. **Parent-facing guidance.** Filled with a calm guide that explains what is asked, what is stored, and offers the clean edition.
4. **Category-level results.** Filled with a four-axis radar and an archetype, which gives people something to share besides the raw number.
5. **Change over time.** Filled with a local six-month timeline and a calendar reminder to retake.
6. **Comparison without exposure.** Filled with the hash-based compare tool and Reveal Mode for streamers.
7. **Campus identity.** Filled with four editions written around local traditions.

Remaining gaps for future content (see section 20): score-by-number pages, an international view, a methodology explainer for the report, and a teacher classroom kit.

---

## 7. Superior SEO Outline (homepage, the money page)

```
H1  Rice Purity Test
    Intro line: what to do, how scoring works
    Privacy line: answers never leave your browser, no sign-up
    [Quiz: 100 questions, sticky progress, Streamer mode, Calculate]
    [Result card: score, tier, archetype, radar, comparison, receipt, compare link, percentile, timeline]
H2  What the Rice Purity Test is
H2  How scoring works
H2  Is it safe and private?
    [Guide links: meaning, average, history, parents, clean, couples, compare]
H2  Frequently asked questions (6, visible, no FAQPage schema)
```

Supporting page outlines follow the same pattern: H1 that matches the query, a direct-answer box of about 40 words where the intent is a single fact (`/average-score/`, the report), the data or tool next, then explanatory H2s, then FAQs, then related links.

---

## 8. FAQs

Used on the homepage and supporting pages. Answers are short enough to be lifted into People Also Ask without losing meaning.

1. **What is a good Rice Purity score?** There is no good or bad score. The number counts how many listed experiences you have had. Higher means fewer checked items.
2. **What is the average Rice Purity score?** The most widely cited figure is 61.46, attributed to a Thresher tally of scores collected before 2018. We could not verify it against the original source, so we label it as unverified and show live data next to it.
3. **Is the Rice Purity Test private?** On this site, yes. Your answers stay in your browser. Only an optional, anonymous score with an age bracket is sent, and only if you choose to submit it.
4. **Is the Rice Purity Test appropriate for kids?** The classic test includes adult topics. For younger teens, use the Clean edition, which has 75 PG-13 questions.
5. **Where did the test come from?** It traces to a 10-question survey printed in Rice University's student newspaper, The Rice Thresher, in March 1924. Later versions grew to 100 and then 150 questions.
6. **Can I compare my score with a friend?** Yes. The compare tool creates a link that holds only totals and category numbers, never your answers.
7. **Does the score mean anything scientific?** No. It is self-reported and was never validated as a measure of anything.

---

## 9. Schema Recommendations

Implemented in `src/components/JsonLd.tsx`:

| Page type | Schema | Notes |
|---|---|---|
| Every page | `Organization` + `WebSite` in one `@graph` | Name, URL, logo |
| `/` and every quiz page | `WebApplication` | applicationCategory EntertainmentApplication, free offer, browser requirements |
| Guides and report | `Article` (report uses `Report`) | headline, dates, author as organization, image from `/og/` |
| Every subpage | `BreadcrumbList` | Matches the visible breadcrumb trail |

Deliberately not used: `FAQPage` (Google restricts its rich result to government and health sites, so the markup adds weight with no payoff) and `Quiz` (intended for education content and could misrepresent the product). FAQs stay visible as HTML so they can still feed People Also Ask and AI answers.

---

## 10. Internal Linking Strategy

Hub and spoke, as the blueprint specifies.

- **Header (5 links, every page):** Logo to `/`, Score Meaning, Average Score, Compare, Clean Test. These are the four highest-value spokes.
- **Footer:** History, Parents Guide, About, Privacy, Contact.
- **Homepage body:** a 7-card guide grid plus contextual links inside the guide text. Total internal links on `/` stay at about 20 or fewer so equity concentrates on the spokes.
- **Result card:** "Read the full 0 to 100 score guide" link to `/score-meaning/` appears at the moment of highest intent.
- **Spoke to spoke:** Meaning links to Average; Average links to the Report; Parents guide links to Clean; Compare links back to the quiz; every campus page links to the campus hub and the classic test.
- **Anchor text:** descriptive and varied ("what a 60 means", "average score by age"), never "click here".
- **Orphan check:** every URL in the three sitemaps has at least one contextual link from a page in the same cluster.

---

## 11. Featured Snippet Opportunities

| Query | Snippet type | Where it is answered |
|---|---|---|
| what is the average rice purity score | Paragraph | Direct-answer box under the H1 on `/average-score/` |
| rice purity score meaning chart | Table | Tier table on `/score-meaning/` (95 to 100, 75 to 94, 45 to 74, 15 to 44, 0 to 14) |
| who created the rice purity test | Paragraph | First paragraph of `/history/` |
| rice purity test history timeline | Table | Timeline table on `/history/` |
| is the rice purity test appropriate for kids | Paragraph | Opening answer on `/parents-safety-guide/` |
| how is the rice purity test scored | List | "How scoring works" section on `/` |

Formatting rules: answer in the first 40 to 50 words after the matching H2, then expand. Tables use real `<table>` markup with header rows.

---

## 12. AI Overview Optimization Strategy

1. **State facts as self-contained sentences.** "The Rice Purity Test began as a 10-question survey in The Rice Thresher on 7 March 1924." A model can lift this without context.
2. **Label uncertainty in the same sentence as the number.** AI systems repeat whatever number is most confidently stated. Pairing 61.46 with "unverified" in the same line makes this site the safest source to cite.
3. **Publish a methodology.** The report page explains collection, rate limiting, cohort thresholds and what is never stored. Pages with methods get cited as sources rather than summarized away.
4. **Entity consistency.** Use the same names everywhere: "The Rice Thresher", "Rice University", "Orientation Week".
5. **Freshness signals.** Visible "Last reviewed" dates and `dateModified` in schema, updated when data changes.
6. **Clean HTML.** All guide text is server-rendered and present in the initial HTML. No content hidden behind client-only tabs.

---

## 13. CTR Optimization Suggestions

- Put the number or the promise in the title: "100 Questions & Instant Score", "0 to 100 Chart", "by Age & College Year".
- Lead descriptions with the benefit, end with the trust signal: "No sign-up", "answers never leave your browser".
- Use the year only where the content is genuinely dated (the 2027 report). Avoid fake freshness on evergreen guides.
- Dynamic OG images (`/og/?title=`) give every page a readable card in group chats, which drives return search by brand name.
- The receipt PNG and compare links carry the domain, so shares turn into branded searches ("real rice purity test"), which lifts CTR on the head term over time.
- Test title variants in Search Console after 4 to 6 weeks of impressions; change one page at a time.

---

## 14 and 15. SEO Meta Titles and Meta Descriptions

All live in `src/data/site.ts` and `src/data/quizzes/campus.ts`.

| URL | Meta title | Meta description |
|---|---|---|
| `/` | Rice Purity Test - 100 Questions & Instant Score | Take the classic 100-question Rice Purity Test online. Fast, 100% private with no sign-up, instant score receipt, and a category breakdown. |
| `/score-meaning/` | Rice Purity Test Score Meaning - 0 to 100 Chart | What does your Rice Purity score actually mean? See the full 0-100 tier chart, good vs. low scores, and how to read your result without overthinking it. |
| `/average-score/` | Average Rice Purity Score by Age & College Year | Is your score normal? See the widely cited 61.46 benchmark, what it really measures, and live 2026-2027 averages by age bracket from anonymous opt-in data. |
| `/history/` | History of the Rice Purity Test - 1924 to Today | How a 10-question survey in a 1924 student newspaper became a 100-question rite of passage. The Rice Thresher, O-Week, the 1988 rewrite, and TikTok. |
| `/parents-safety-guide/` | Is the Rice Purity Test Safe for Kids? Parents Guide | A calm, practical guide for parents and teachers: what the Rice Purity Test asks, privacy facts, age suitability, and how to talk about it with teens. |
| `/compare/` | Compare Rice Purity Scores - Friend & Couple Tool | Compare Rice Purity scores side by side with friends or your partner. Zero login, private link sharing that never reveals answers, plus Streamer Reveal Mode. |
| `/clean-rice-purity-test/` | Clean Rice Purity Test - Safe PG-13 Teen Edition | Take a fun, school-safe Clean Rice Purity Test with 75 age-appropriate questions for teens and friends. 100% private with instant score cards. |
| `/couples-purity-test/` | Couples Purity Test - 50 Relationship Milestones | Take the Couples Purity Test together: 50 sweet, funny relationship milestone questions, a shared score, and a private compare link for your partner. |
| `/2027-college-purity-report/` | 2027 College Purity Report - Scores by Age & Major | Open, anonymous 2026-2027 Rice Purity score data: averages by age bracket and college major, full methodology, sample sizes, and free data for journalists. |
| `/college-purity-tests/` | College Purity Tests - Campus Editions Directory | Every campus purity test in one place: Waterloo, Berkeley, UCLA, and UBC editions with real local traditions, plus how they differ from the classic test. |
| `/college/waterloo-purity-test/` | Waterloo Purity Test - 100 UW Campus Questions | The Waterloo Purity Test: 100 questions about co-op, WaterlooWorks, geese, the Plaza, Ring Road, and UW traditions. Private, instant score and share card. |
| `/college/berkeley-purity-test/` | Berkeley Purity Test - 100 UC Berkeley Questions | The Berkeley Purity Test: 100 questions about Berkeley Time, Sather Gate, Moffitt all-nighters, CS 61A, Big Game, and Telegraph. Instant private score. |
| `/college/ucla-purity-test/` | UCLA Purity Test - 100 Bruin Campus Questions | The UCLA Purity Test: 100 questions about the Hill, Bruin Walk, B-Plate, Diddy Riese, Royce Hall, the 8-clap, and Beat 'SC Week. Instant private score. |
| `/college/ubc-purity-test/` | UBC Purity Test - 100 Thunderbird Campus Questions | The UBC Purity Test: 100 questions about Totem Park, the 99 B-Line, Wreck Beach stairs, Koerner ghosts, Storm the Wall, and Vancouver rain. Instant score. |
| `/gamer-purity-test/` | Gamer Purity Test - 100 Questions for Real Gamers | How much of a gamer are you really? 100 questions about rage quits, all-nighters, Discord, speedruns, and streaming. Instant score and shareable card. |
| `/about/` | About Real Rice Purity Test - Who Runs This Site | Who builds Real Rice Purity Test, how scores are calculated, how we handle privacy and data, and our editorial standards for every guide on the site. |
| `/privacy/` | Privacy Policy - Real Rice Purity Test | Your answers never leave your browser. Read exactly what Real Rice Purity Test stores, what the optional anonymous poll collects, and how to delete it. |
| `/terms/` | Terms of Use - Real Rice Purity Test | Plain-language terms for using Real Rice Purity Test: entertainment only, age guidance, acceptable use of share links, and disclaimers. |
| `/contact/` | Contact Real Rice Purity Test - Press & Feedback | Reach the Real Rice Purity Test team for press, data requests for the 2027 College Purity Report, corrections, creator collaborations, or feedback. |

---

## 16. Image Suggestions

| Page | Image | Purpose |
|---|---|---|
| `/` | 9:16 score receipt (generated per user on canvas) | Primary share asset for TikTok, Instagram and Snapchat stories |
| `/` | Four-axis radar chart (SVG, generated) | Makes the result screenshot-worthy beyond the number |
| `/score-meaning/` | Horizontal 0 to 100 band chart (HTML/CSS, already built) | Snippet-friendly visual of the tiers |
| `/average-score/` | Histogram of live scores once n is at least 200 | Visual proof that the data is real |
| `/history/` | Scan or photo of the 1924 Thresher page, if a licensed copy or Rice archive permission is obtained | Strongest possible EEAT asset for the history page |
| `/parents-safety-guide/` | Annotated screenshot of the privacy line and clean edition | Shows parents exactly what their teen sees |
| `/compare/` | Side-by-side duel card screenshot | Explains the tool before the user tries it |
| Every page | Dynamic OG card from `/og/?title=` | Consistent link previews |

---

## 17. Image Alt Text Suggestions

- Receipt: "Rice Purity Test score receipt showing a total score of 74 and the Mostly Wholesome tier"
- Radar: "Radar chart of Rice Purity categories: Romance, Digital, Party and Rules, Wild"
- Band chart: "Rice Purity score chart from 0 to 100 split into five tiers"
- Histogram: "Distribution of anonymous Rice Purity scores submitted in 2026 to 2027"
- 1924 page: "The Rice Thresher, 7 March 1924, front page article on the first student purity survey"
- Compare: "Two Rice Purity scores compared side by side with a verdict"
- OG card: "Real Rice Purity Test: [page title]"

Alt text rules: describe what is shown, include the entity name once, never include excluded terms, no keyword stuffing.

---

## 18. EEAT Improvement Notes

**Already in place**
- Named site, About page with editorial standards, Contact page for corrections and press.
- Byline with a "Last reviewed" date on each guide.
- Visible sourcing: the history page lists its sources, the average page labels its benchmark as unverified.
- Transparent data: the report publishes method, thresholds, and sample sizes, and marks every cohort under 200 responses as an estimate.
- Trust signals in the product itself: no sign-up, no answers transmitted, clear-data button, no "Official" claim.

**To do before or after launch**
1. Replace the placeholder contact email (`NEXT_PUBLIC_CONTACT_EMAIL`) with a monitored inbox.
2. Add a real person or editorial team name to the About page, with a short bio stating relevant experience (student media, youth safety, or data journalism).
3. Ask the Rice Thresher or Woodson Research Center for permission to show the 1924 page, and cite the archive by URL.
4. Have the parents guide reviewed by a school counselor or youth educator and name the reviewer.
5. Publish a changelog of report data updates so `dateModified` reflects real changes.
6. Earn citations: pitch the report's methodology and live data to student newspapers after the first cohorts reach 200.

---

## 19. Re-Ranking Strategy

1. **Weeks 0 to 2.** Submit the sitemap index in Search Console and Bing Webmaster Tools. Request indexing for `/`, `/score-meaning/`, `/average-score/`, `/clean-rice-purity-test/`.
2. **Weeks 2 to 8.** Watch queries with impressions but CTR under 2%. Rewrite the title or description for those pages only, one change per page.
3. **Positions 8 to 20.** For each query in this range, add a direct answer near the top of the matching page and one internal link from a stronger page with that anchor text.
4. **Data refresh.** When any age cohort first passes 200, update the average page and report, bump `dateModified`, and publish the changelog entry. This is the strongest freshness signal available because it is real.
5. **Seasonal pushes.** August and September (orientation season) for campus pages and the clean edition. December 10 to January 15 for the Year-End receipt skin.
6. **Links.** Pitch the report to student newspapers and campus subreddits' moderators (as a resource, never as spam). Offer the data free with attribution.
7. **Pruning.** Any page with zero impressions after 6 months gets merged into its hub rather than left thin.

---

## 20. Future Content Expansion Ideas

| Idea | URL proposal | Why |
|---|---|---|
| Score-number pages for the most searched values | `/score-meaning/60/` etc. | Long-tail queries like "what does a 60 rice purity score mean" have their own volume; only build where Search Console shows impressions |
| More campus editions | `/college/{school}-purity-test/` | Proven template; pick schools from Search Console queries and campus subreddit size |
| Teacher classroom kit | `/clean-rice-purity-test/classroom/` | Printable clean edition, discussion prompts, consent note template |
| Report methodology deep dive | `/2027-college-purity-report/methodology/` | Citable by journalists and AI answers |
| International view | `/average-score/by-country/` | Only once poll data includes enough non-US responses to clear the 200 threshold |
| Friend-group leaderboard | `/compare/group/` | Extends the compare tool to 3 to 8 people with the same stateless link model |
| Annual Year-End wrap | December landing page | Ties into the Year-End receipt skin each year |

---

## Sources

Primary and reference sources used for facts on the site:
- [Wikipedia: Purity test](https://en.wikipedia.org/wiki/Purity_test) (history, later versions, entity names)
- The Rice Thresher archive, 7 March 1924 and 1 April 1988 issues (cited on `/history/`; direct access to ricethresher.org returned an error during research, so the 61.46 average remains labeled unverified)
- [Know Your Meme: Rice Purity Test](https://knowyourmeme.com/memes/sites/rice-purity-test) and [its explainer](https://knowyourmeme.com/editorials/guides/what-is-the-rice-purity-test-the-quiz-that-inspired-trends-like-the-innocence-test-explained) (viral spread)

Pages reviewed for the SERP and competitor analysis (not used as sources of fact):
- [Yahoo: What is the Rice purity test](https://sports.yahoo.com/rice-purity-test-play-091208117.html)
- [YourTango](https://YourTango.com/self/rice-purity-test-how-pure-you-are)
- [Scary Mommy](https://www.scarymommy.com/rice-purity-test/)
- [CUNY Pressbooks chapter](https://pressbooks.cuny.edu/vision/part/the-idea-behind-the-rice-purity-test/)
- [inkl: Is the rice purity test good or bad](https://www.inkl.com/news/is-the-rice-purity-test-good-or-bad)
- Quiz clones and "average score" pages on pages.dev, github.io and similar hosts, including [puritytest.pages.dev](https://puritytest.pages.dev/average-score), [ricepuritytest-3tc.pages.dev](https://ricepuritytest-3tc.pages.dev/average-score), [rice-purity-test-blog.pages.dev](https://rice-purity-test-blog.pages.dev/average-rice-purity-test-score/), [ricepuritytestnow-com.pages.dev](https://ricepuritytestnow-com.pages.dev/blog/average-purity-score-by-age), [ricepuritytestsquiz.github.io](https://ricepuritytestsquiz.github.io/)
