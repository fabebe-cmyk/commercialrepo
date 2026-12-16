# i3 integrator landing page: 2027 growth redesign (Nov 28 2026), brand-kit rebuild (Nov 30 2026)

> **Dec 14 2026: this folder is now the commercial page only** (63 files since the Dec 15 hero, under GitHub's 100-file upload limit).
> The retail page (`index.html`), its clips, customer logos and unused files were removed from here. A full copy of the
> folder as it was before, retail page included, is in `../i3-integrator-landing-retail-archive/`. The retail sections
> below describe that archived page.
>
> **The commercial page is now `index.html`** (renamed from `commercial.html` on Dec 14), so it opens at the site's main
> address. `survey.html` and `brief.html` link back to it.
>
> **Dec 15 2026: new hero.** See "Hero" under the commercial page below. **Edit `index.html` by hand from now on. Do not run
> the old assembler:** it would put the old hero back. The page as it was before is in `../i3-integrator-landing-old-hero/`.

This is the landing page for security, POS, network and managed service integrators. It was rebuilt
from Andrew's brief, *Integrator landing page: 2027 growth strategy* (call with Andrew Ezechiels,
Nov 27 2026). The page now sells business growth, not products. Its first action is the AI
readiness assessment; talking to the partner team comes second.

Look and feel follow the i3 brand kit (rev. 20260214). On Nov 30 the page was rebuilt to look livelier
(reference: treeunfe.com.br) while staying inside the brand kit:

- **Ground:** white page with framed column rules, an i3 Dark Blue hero, navy bands for the integrator
  videos and Why i3, and a blue-to-pink gradient closing band (user's choice).
- **Primary button:** the brand blue-to-pink gradient pill, used only for "Discover Your AI Readiness Score"
  (user's choice). The closing band uses a white version so it still stands out. Secondary actions
  (form submit, video play) are navy or white so the gradient always means "take the assessment".
- **Type:** Helvetica Neue where installed, otherwise TeX Gyre Heros (a free Helvetica clone, GUST
  licence) for headings; GitLab Sans (the brand kit's secondary face, SIL OFL) for text; GitLab Mono
  for camera labels and numbers. All self-hosted in `assets/fonts/`, subset to Latin (about 155 KB).
- **Brand marks:** the three-part brand stripe (nav, footer, program line), orbit rings taken from the
  logo swoosh, the brand tone icons (Inventive, Driven, Trustworthy, Fearless), i3's own solution icons
  (Protection, Analytics, Operations, Safety & Security) on every product line, and the SOC, patent and
  Best Hosted badges from i3international.com. The logo is never shown below 140px wide.
- **Line icons:** drawn on Lucide geometry (ISC licence) and stroked with i3's icon gradient.

What moves, section by section:

| Section | Animation |
|---|---|
| Hero | Real i3 AI footage on a four-camera wall (checkout, front door, warehouse, parking lot). The cameras fire in turn; each alert lands in a feed card. Pause button, live clock, orbit satellite, word-by-word headline with a gradient rule drawing under "AI Ready for 2027?". |
| Revenue | The calculator draws one square per customer site (sites taking an AI service fill with the brand gradient), plus a counting total and three year bars. |
| Growth | Each card has a small working scene: a prospect radar, a practice sales call, a proof of concept checklist, and services stacking onto one site. Each plays once the first time it is on screen, then holds. They are labelled "Illustration" (the label is hidden on phones; the footnote discloses it). |
| Industries | Each tab swaps in real i3 footage or product imagery with a wipe; customer logos scroll in a strip with a pause button (retail) or sit still (one logo). |
| Videos | The two ISC West interviews play inline from poster frames. |
| Results | Dot grids light up the pilot, then the rollout (3 → 45 stores, 1 → 90 locations); the Goodwill accuracy band slides from a ghost marker at the 70s to the 90s, where it rests. |

Only the hero wall, the orbit satellite and the retail logo strip keep moving, and all three stop off screen (the wall and the strip have pause buttons). With reduced motion turned on, every scene shows its finished state and
nothing loops. If the GSAP CDN fails, the page is complete and static. anime.js is no longer used.

## Files

| File | What it is |
|---|---|
| `index.html` | (Dec 14) The commercial integrator page, formerly `commercial.html`. See "Commercial integrator page" below. Inline CSS and JS, plus GSAP 3.13 (with ScrollTrigger) from a CDN for motion. The retail landing page that used this name is in the archive folder. |
| `survey.html` | The AI readiness assessment and the two security self-assessments, chosen with `?s=` (see below). |
| `brief.html` | The gated lead magnet: i3's integrator trend brief (SIA and Bloomberg sources). |
| `assets/` | Logos, customer logos, the two assessment workbooks, plus (Nov 30) `fonts/`, `brand/` (brand tone icons from the brand kit, i3 solution icons and badges from i3international.com), `media/` (hero and industry clips and stills) and `video/` (the two ISC West interviews). |
| `assets/media/` | `i3-team.webp` is the team photo marketing supplied on Nov 30 (outside the i3 office). Clips cut from i3's own demo videos on i3international.com (`i3ai-smart-er-exception-reporting`, `People-counting`, `i3ai-slip-and-fall-detection`, `Loitering-compressed`, `i3ai-trajectory-anomaly-theft-detection`, `i3ai-obstruction-detection`): 2 to 6 seconds, 640×360, no audio, cropped to remove i3's marketing captions, 44 to 120 KB each. Stills come from i3's solution pages. `poster-lvc.jpg` and `poster-its.jpg` are frames from the interviews. `breakroom-messiah-30s.mp3` is the easter egg song (see Easter egg below). |

## Page sequence (brief section 04)

| # | Section | Anchor | Notes |
|---|---|---|---|
| 1 | Hero + AI readiness assessment | `#top` | "Is Your Business AI Ready for 2027?" plus the dominant "Discover Your AI Readiness Score" button. "Speak with our partner team" is secondary. A four-camera wall of real i3 footage, with four illustrative alerts (Retail, Commercial, Industrial, Banking). |
| 2 | Recurring revenue calculator | `#revenue` | Sites × adoption rate × monthly revenue × 12 = annual **gross** recurring revenue, in USD. Defaults: 50 × 100% × $40 → $24,000 a year, $72,000 over three years. The formula is shown under the result. |
| 3 | Business growth + Vision | `#growth` | A one-line "price decides" lead-in (the old problem section, shortened), then four benefit cards. Each card separates **Available now** from **In development** (Vision). |
| 4 | Industries | `#industries` | Five tabs, in this order: Retail (open by default), Education, Industrial, Banking, Commercial. Each tab has its own applications, i3 solutions, approved logos and a readiness button that pre-ticks that industry. |
| 5 | Integrator videos | `#integrators` | The LVC Companies and ITS interviews from ISC West (published Nov 30 at marketing's call), then two "coming soon" slots for the remaining brief topics. |
| 6 | End user videos + verified results | `#results` | A second four-card gallery, then the three published customer results and three quotes, merged here from the old Customers section. |
| 7 | Why partner with i3 | `#partner` | Technology, People and Support. |
| 8 | Secondary resources + FAQ | `#resources` | The security self-assessment (quick and full), both workbooks, the partner brochure, the trend brief, and a five-question FAQ accordion. |
| 9 | Final assessment + consultation | `#contact` | The readiness button again, plus a four-field "Speak with our partner team" form that needs no assessment. |

Other changes from the brief:
- **Navigation:** four links (Revenue, Industries, Partners, Resources), the phone number, and the readiness button.
- **Mobile:** on phones, a sticky readiness bar sits at the bottom of the screen. It hides while the hero or final button is visible, so it never covers either one.
- **Typography:** body text is 19px on desktop and 17px on mobile, with headings and white space increased. Copy is cut to two or three sentences per section. Only legal fine print is under 16px.
- **Motion:** see the table above (Nov 30). Scrolling logos are back, in one strip under the industry panel, with a pause button as the brief requires.
- **Removed (Nov 28):** the quote-card animation, the "three steps" list, and the SIA Megatrends callout. The SIA 77% stat stays in the growth lead-in, and the SSI ~40% stat stays next to the calculator.

### Logos by industry

| Tab | Logos |
|---|---|
| Retail, grocery and restaurants | Goodwill, Kroger, Whole Foods, ShopRite, Weis, Cosentino's, Vallarta, Five Below, Parkland, Minit Mart, Burger King, Popeyes, Wendy's, Tim Hortons, Bojangles |
| Schools and education | York Region District School Board |
| Industrial and logistics | Cascades |
| Commercial and corporate | none yet, so the row is hidden |
| Banking and financial services | none yet, so the row is hidden |

The YMCA logo is **left out** until its segment is confirmed. To add logos, put the file in
`assets/logos/customers/` and add it to `LOGOS` in the `index.html` script. The row appears by
itself once the list isn't empty.

### Videos

Both galleries are built from `VIDEOS` in the `index.html` script. Integrator cards with a `src` show as
large players; the rest show as "Interview coming soon". End-user interviews show as a single line
(`#vg-enduser`) until footage arrives; render them like the integrator cards when it does.

The two ISC West interviews (6:19 and 3:29) are longer than the brief's 60 to 120 second target and
have captions burned in. The ITS interview uses the words "facial recognition"; that is the
speaker's own wording.

Quote headshots: add `photo:'assets/media/<file>.jpg'` to an entry in `QUOTES`; until then the card
shows the person's initials. Format for a new video:

```js
{ title:'Why they partner with i3', desc:'…', src:'assets/video/integrator-1.mp4',
  poster:'assets/video/integrator-1.jpg', captions:'assets/video/integrator-1.vtt',
  who:'Name, Company', length:'1:45' }
```

Captions (`.vtt`) are expected for every video. Use only approved footage, and never publish a
placeholder testimonial as real customer evidence. **Before launch, swap or remove every "coming
soon" card.**

### Easter egg

Pressing **Up, Up, Down, Down, Left, Right, Left, Right** on the arrow keys, with all eight presses
inside 5 seconds, plays "Breakroom Messiah" at 20% volume for 30 seconds. A small pill at the bottom
left shows the song with a Stop button and a 30-second progress line; Esc also stops it, and the
song stops if someone plays an interview with sound. Held keys count once; any other key resets the
code. The audio is `assets/media/breakroom-messiah-30s.mp3`: the first 30 seconds of the song
marketing supplied on Nov 30, 128 kbps (470 KB), with short fades and no metadata. It downloads
only when someone starts typing the code, so it adds nothing to page load. Settings are at the
top of the easter egg block in the script (`EGG`, `EGG_WINDOW`, `EGG_PLAY`, `EGG_VOLUME`).

## Commercial integrator page (`index.html`, formerly `commercial.html`, Dec 11 2026)

This page sells the same partner program to integrators whose customers run offices, warehouses,
multi-tenant buildings and property portfolios. It shares the retail page's look, headline, readiness
assessment, partner form, fonts, interviews and easter egg. The messaging comes from marketing's three
Canva decks, *i3 Vision Commercial* (Basic, Midsize and Enterprise). Retail examples in the deck copy
were rewritten rather than copied, and the deck's retail customer stories and logos are left out.
Facts from the deck's "i3 at a glance" slide stand in for them.

**Commercial only (Dec 11, marketing's call):** the page has no retail footage, retail wording or links
to the retail page. Every camera view shows an office, warehouse, building entrance or parking lot.

| # | Section | Anchor | Notes |
|---|---|---|---|
| 1 | Hero | `#top` | Same headline, commercial lede and readiness button. Since Dec 15: i3 talk-down footage drawn in dots on the left, the partner team form on the right, then four proof numbers. See "Hero" below. |
| 2 | Property scale | `#reality` | Tabs for One property, Multiple properties and A portfolio, taken from the Basic, Midsize and Enterprise decks. Each tab has the deck's challenge line, four products to lead with, and a rollout grid (labelled as an illustration) that lights one pilot dot pink and then the rollout blue: 1 to 12 areas, 1 to 30 sites, 1 to 120 properties. |
| 3 | Signal routing | `#signals` | The deck's five data layers (video, access, alarm, IoT, operational data) run through the intelligence layer (See, Understand, Alert, Act) to Alert Center's four responses (Team, Operations center, Monitoring, Escalation). Five example events play once when the section is first on screen and end on the monitoring-center example. Visitors can pick an event themselves. Labelled as an illustration. |
| 4 | Seven ways to create value | `#solutions` | The deck's seven value areas as tabs, with products from the deck. Media comes from deck camera views and screenshots and from photos on i3international.com. On phones the tabs scroll sideways: the chosen tab slides to the middle, and an edge fades only on the side that has more tabs. |
| 5 | Integrator videos | `#integrators` | The same two ISC West interviews. The two "coming soon" slots are commercial topics. |
| 6 | Revenue calculator | `#revenue` | Properties × adoption × monthly revenue per property. Defaults: 40 × 100% × $75 = $36,000 a year. |
| 7 | Pilot | `#pilot` | The deck's Select, Connect, Measure, Scale steps, then two cards: flexible payment (from the deck) and how i3 backs a pilot. |
| 8 | Why i3 | `#partner` | Technology, People, Support, using the "i3 at a glance" facts. |
| 9 | Resources + FAQ | `#resources` | Same tools as retail. The FAQ covers existing cameras and access control, monitoring-center alerts and commercial pilots. |
| 10 | Final assessment + form | `#contact` | Same form and options as retail, so HubSpot needs no new option. |

- **Readiness links** open `survey.html?s=ai&ind=commercial&from=commercial`, which pre-ticks the commercial industry. The security check links add `&from=commercial` too.
- **`from=commercial` in `survey.html`:** the logo, "Back to the integrator page" and the revenue-calculator tip link to the commercial page (`index.html` since Dec 14; the survey in this folder now does this by default); question P07 reads "Inventory and asset control" (receiving, shipping, stored equipment) instead of "Retail loss and inventory"; survey events carry `program:'commercial'`. Without the parameter the survey behaves exactly as before, so the retail page is unaffected.
- **Tracking:** every `dataLayer` event on this page carries `program:'commercial'`, so one GTM setup serves both pages. New events: `scale_select`, `solution_select`, `signal_route` and `program_switch` (sent by `index.html` when a visitor clicks through to this page; this page has no link back).
### Hero (Dec 15 2026)

Built from the finished Platform Shoppers hero (`../platform-shoppers-landing/`), reusing its `HeroScene.js`, CSS and start-up code.
A real camera view is drawn in i3-blue dots, and the area i3 is watching is clear color video inside white corner marks.
Dots near the mouse warm from blue to violet and pink.

**Footage.** The Audio Talk-down video in the Enterprise commercial deck (Canva design DAHYGBuNulQ, page 18), 69.4 to 76.2 seconds
into that page. i3's own demo video, outside a commercial building, nothing retail in view. It plays 1.15 times faster than the
source and loops after 5.4 seconds, with a short blend while the person is out of frame. The parts that never move are held steady
to remove compression flicker.

**Blurred in the video file itself:** the car's plate and badge, and the person's head (cap logo and face). The camera's clock is cropped out.

**Every line on the white card can be seen in the footage:**

| Card line | Where it shows |
|---|---|
| Person in alarm zone | The person, boxed in blue by i3, inside the red zone outline |
| Zone: Area 1 | The red "Area 1" label at the bottom right of the picture |
| Status: Alarm | The red "Alarm" label on the driveway |
| Audio talk-down playing | The audio waveform at the top right; the deck page is titled Audio Talk-down |

**Files**

| File | What it is |
|---|---|
| `assets/media/hero-talkdown.mp4` | The loop: 1440 x 724, 20 frames a second, no sound, 198 KB |
| `assets/media/hero-talkdown.webp` | Its first frame, used as the still |
| `assets/js/HeroScene.js` | Draws the scene. `RATIO`, `LOOK` and `LOOK_PHONE` at the top say where the clear window sits. The dot colors and the brightness curve appear twice, in the shader and in `paint()`: change both |
| `assets/js/hero-embed.js` | The clip and still as text, used when the page is opened straight from a folder. If the clip or still changes, make this file again from the new ones |

**How it behaves**
- The scene starts after the page has loaded, so the headline stays the largest contentful paint (LCP).
- Reduced motion, data saver and computers without a graphics chip get a still, with no pause button and no video download.
- The header turns solid just before the headline would slide under it.
- A small `first` class holds the parts below the first screen until the page has been read, so the headline paints sooner on slow processors. It is added just above the style block and removed just above the scripts. Keep both lines or remove both.

**Form card.** The old hero had no form. The card is a second copy of the partner team form in `#contact`: same copy, fields and request
options, same `contact_submit` event plus `placement:'hero'` so the two can be told apart. One function (`bindForm`) runs both, and both
use the same HubSpot form ID once it is set. "Speak with our partner team" under the hero button now jumps to this card.

**Proof numbers** repeat figures already in the Why i3 section: 3,000+ sites, 140K IP cameras, 35+ years founder-owned, SOC 2 Type 2.

**Not used by the page any more:** `cm-side-entrance.mp4`, `cm-parking-lot.mp4` and `.jpg`, and `cm-warehouse.webp` with its note.
They can be deleted. Keep `cm-side-entrance.jpg`: it is the picture shown when the link is shared.

### Media and tracking

- **Media used by this page** (all in `assets/media/`; each `.json` sidecar or embedded image note records where the file came from):
  - Hero clip: see "Hero" above. The old hero's clips, cut from the same deck (Canva design DAHYGBuNulQ), 960×540, 30 fps, no audio:
    - `cm-side-entrance.mp4` + `.jpg` (10 s, 591 KB): the Audio Talk-down video. A person crosses the zone, the alarm shows and the talk-down plays.
    - `cm-parking-lot.mp4` + `.jpg` (4.9 s, 96 KB): the camera view only from the Alarms & Search recording, without the camera list, address bar or site name.
  - Deck crops: `deck-talkdown.webp` (One property), `deck-alarms-search.webp` (Multiple properties; cropped to the app view only, because the deck screenshot showed a browser address bar with a customer account key), `deck-trajectory.webp` (Operations), `deck-search-zoom.webp` (Asset protection), `deck-loitering.webp` (Response) and `cm-warehouse.webp` (old hero, the centre of the trajectory fisheye).
  - Photos and screens from i3international.com: `still-commercial-cms.webp` (A portfolio), `still-industrial-blocked-exit.webp` (Safety), `site-soc-operator.webp` (Security), `site-alert-phone.webp` (Alert + monitoring) and `site-evt.webp` (Data + privacy: the CMS encrypted video transfer screen with office and parking-lot cameras).
- **Retail media this page no longer uses** (the retail page still uses them, so keep the files): `clip-people-count`, `clip-fall`, `clip-loitering`, `ind-loitering`, `clip-blocked-exit`, `deck-alert-center.webp` and `deck-incident.webp`.
- **Retail page changes:** the Commercial industry tab and the footer link to this page. Nothing else on `index.html` changed. This page does not link back to the retail page.
- **Left out of the deck on purpose:**
  - the sensor slide, which shows a school stairwell;
  - the LPR screenshot, whose store labels name a retail store;
  - the i3Ai Sentry (facial matching) video, filmed in store aisles;
  - the thermal video, which looks like a restaurant griddle;
  - the 98% people-counting accuracy figure, which has no source we can cite.
- **Worth knowing:** the deck's camera list for the Alarms & Search recording names a store site, so the night parking-lot footage (`cm-parking-lot`, `deck-alarms-search`, `deck-search-zoom`) was probably filmed in a store's lot. Nothing retail is visible in the crops. The deck copy itself still has retail words on some slides ("store", "POS", "grab-and-run").

## The AI readiness assessment (`survey.html?s=ai`)

It follows brief section 10: eight questions, about 3 minutes, opening straight on question 1.

| # | Question | Scored? |
|---|---|---|
| 1 | Which industries do you serve? (multi: the five industries + Other) | no |
| 2 | Are you actively selling AI solutions? | **AI solution adoption** (20%) |
| 3 | What proportion of your revenue is recurring? | **Recurring revenue strategy** (20%) |
| 4 | How consistently do you generate qualified leads? | **Lead generation capability** (20%) |
| 5 | How prepared is your sales team to sell AI? | **Sales knowledge and training** (20%) |
| 6 | How prepared is your technical team to deploy and support AI? | **Technical and service readiness** (20%) |
| 7 | What is your biggest barrier to growth? | no |
| 8 | Which areas of i3 support would be most valuable? (multi) | no |

**Scoring:**
- Each scored question uses the same 0 to 4 maturity scale.
- Each category is normalized to 100 (answer ÷ 4 × 100), and the overall score is the average of the categories answered.
- Every question can be skipped. Skipped categories are left out of the average, not counted as zero, and the results say how many of the five categories were answered. If all five are skipped, the assessment asks for at least one answer.

Levels are 0–39 *Getting started*, 40–69 *Building momentum* and 70–100 *Ready to lead*.

**Results:** the score out of 100, the five category bars, and two or three recommendations. The recommendations target the weakest categories (under 75), plus the category matching the stated barrier. Each one points to i3 support that exists today; Vision items are tagged *In development*. Visitors can print their results, change their answers (the contact form isn't shown again, and the updated scores are resubmitted) or start over.

**Pre-ticked industry:** `survey.html?s=ai&ind=commercial|banking|retail|education|industrial`
pre-ticks question 1, and the industry tabs use these links. Old `?s=ai-retail`,
`?s=ai-commercial` and `&seg=` links still work.

**Campaign attribution:** any `utm_*`, `src` or `qr` parameters on the landing page URL are
copied onto every assessment link. They reach HubSpot through the form's `pageUri`, so a QR
code like `…/index.html?utm_source=qr&utm_campaign=isc-2027` is attributed.

### Decision for Andrew: contact details before results

Per the Nov 28 decision, the assessment **asks for contact details (name, work email, company,
optional phone) before showing the score**. This conflicts with two lines in Andrew's brief:
"provide basic results without requiring contact information" and the checklist item "basic
results require no contact details".

A middle option, if he wants it: show the overall score with no form, and unlock the category
scores and recommendations after the form. That's a small change in `advance()` and
`renderReadinessResults()`.

The contact step has an **optional** "personalized growth plan from Andrew" checkbox. Visitors
who don't tick it can still request the plan from the results screen.

## The security self-assessments

| URL | Survey | Data |
|---|---|---|
| `survey.html?s=security-quick` | Option A: 10 questions | Stays in the browser |
| `survey.html?s=security-full` | Option B: 20 questions in two modules | Stays in the browser |

These are unchanged except for larger text. As the `i3_Business_Security_Survey.docx` brief requires:
- answers never leave the browser
- no tag manager loads
- there's no percentage score
- answers are never mixed with the AI readiness assessment

Andrew's 2027 brief repeats this: "do not transfer private security assessment answers into HubSpot".

## HubSpot spec (sandbox first; nothing is connected yet)

Both forms run in **prototype mode** until a form GUID is set, so nothing is sent anywhere. Per
the brief, Ray and Hing should test everything in a HubSpot sandbox before any production portal
is connected.

1. **AI readiness form** (`survey.html`, `CONFIG.hubspot.formGuid`). Standard fields: `firstname`,
   `email`, `company`, `phone`. Custom contact properties:

   | Property | Type | Values |
   |---|---|---|
   | `i3_integrator_industries` | multiple checkboxes | Commercial and corporate; Banking and financial services; Retail, grocery and restaurants; Schools and education; Industrial and logistics; Other |
   | `i3_ai_readiness_score` | number | 0–100 (replaces the old 0–30 score) |
   | `i3_ai_readiness_level` | dropdown | Getting started; Building momentum; Ready to lead |
   | `i3_score_ai_adoption` | number | 0–100, blank if skipped |
   | `i3_score_recurring_revenue` | number | 0–100, blank if skipped |
   | `i3_score_lead_generation` | number | 0–100, blank if skipped |
   | `i3_score_sales_readiness` | number | 0–100, blank if skipped |
   | `i3_score_technical_readiness` | number | 0–100, blank if skipped |
   | `i3_growth_barrier` | dropdown | Finding qualified leads; Sales team knowledge of AI; Technical skills and staffing; Building recurring revenue; Customer budgets; Time and resources; Something else |
   | `i3_support_interests` | multiple checkboxes | Lead generation and campaigns; Sales training and coaching; Demonstrations and proofs of concept; Technical training; Recurring revenue packaging; Co-branded marketing |
   | `i3_growth_plan_request` | dropdown | Yes; No |
   | `i3_ai_readiness_answers` | multi-line text | every question and answer, for Andrew's call |

   The old `i3_integrator_segment`, `i3_customer_verticals`, `i3_customer_sites` and
   `i3_integrator_role` properties are no longer sent.
2. **Partner team form** (`index.html`, `CONFIG.hubspot.contactFormGuid`): `firstname`,
   `email`, `company` and `i3_channel_request`. The request values are now: Talk to the partner
   team; Request a demo; Become an i3 partner; Get the integrator trend brief.
3. **Workflow (Ray, sandbox):** dedupe on email. Capture the industries and campaign source.
   When `i3_growth_plan_request` = Yes or the request is a demo or partnership, assign the contact to
   Andrew and create a follow-up task. Results and thank-you screens promise no timing, so add one
   only once the workflow exists. Per the brief, send no automatic outreach without approved
   consent and suppression rules. If legal wants a marketing opt-in, add `legalConsentOptions`
   to the Forms API calls.
4. **Spam:** both forms have a hidden honeypot field. Add HubSpot's own spam protection or a
   server-side check before launch.
5. **Tag manager:** `CONFIG.gtmId` is empty on both pages, and nothing loads until it's set and
   approved. These events are pushed to `dataLayer`:
   - `readiness_click`, with the placement (hero, nav, sticky, industry tab and so on)
   - `contact_click`, `click_to_call`, `calculator_use`, `industry_select`, `video_play`, `contact_submit`
   - `readiness_start`, `readiness_submit`, `growth_plan_request`
   - `easter_egg_play`, `easter_egg_stop` (the arrow-key song)

## Before launch (open decisions from the brief)

- [ ] Andrew: contact gate before results, or the teaser middle option (see above).
- [ ] Elsa: two more integrator and four end-user interviews, with thumbnails, captions and permissions. Swap out every "coming soon" card. Consider 60 to 120 second cuts of the LVC and ITS interviews.
- [ ] Customer headshots for the three quotes (Fred Brewster, Rochelle Schamehorn, Corey Freeman), with permission.
- [ ] Confirm the i3 demo clips and stills taken from i3international.com are cleared for this page (they are i3's own marketing media).
- [ ] Approved logos for **commercial** and **banking**; confirm which segment the **YMCA** logo belongs to.
- [ ] Andrew, Ray and Hing: validate Vision before any wording changes from "In development".
- [ ] Andrew: approve the five assessment questions, the answer scales and the level thresholds. Pilot with a few integrators to confirm the 3-minute claim.
- [ ] Calculator currency (USD) and assumptions.
- [ ] Ray and Hing: HubSpot sandbox tests for deduplication, attribution and task assignment.
- [ ] Privacy notice, consent and spam review.
- [ ] Final production URL (`index.html` uses `https://www.i3international.com/integrators/` as a placeholder canonical).
- [ ] Workbooks: both `.docx` files are marked "Draft for publication review" and need content, security, privacy and legal sign-off.
- [ ] Accessibility pass with a screen reader, plus a Lighthouse run on the production host.
- [ ] **Commercial page:** final URL (`index.html` uses `https://www.i3international.com/integrators/commercial/` as a placeholder canonical).
- [ ] **Commercial page:** sales to confirm the deck facts used as proof: 35+ years founder-owned; profitable with no outside investment; 3,000+ sites and 140K IP cameras.
- [ ] **Commercial page:** confirm the payment and financing wording, and that Alert Center routes to third-party monitoring centers as described.
- [ ] **Commercial page:** commercial customer stories or logos, and a commercial integrator interview, once approved.

## Claims and sources

- **Partner program, support and differentiators:** checked on i3international.com on Nov 27 2026.
  - partners page and the Why_Partner_With_i3.pdf brochure
  - support.i3international.com contact page
  - Concierge Services page
  - About page
- **Customer results and quotes:** i3's published success stories (c-store 3 → 45, Goodwill with ERC, The Kent Companies), all within the 10-year window and printed without dates. Customer logos and names are fine on the page because i3 already publishes them, but marketing has no permission to use them in **paid ad creative**.
- **Market numbers:**
  - SIA Security Market Index, May to June 2026 (77% negative impact)
  - Security Sales & Integration's 2023 recurring revenue survey (~40% recurring)
- **Vision:** described only as "in development". No features are promised as available, and no Vision internals appear on the page.
- **Banking tab:** lists the brief's illustrative applications and existing i3 products (Loitering Detection, Alarms & Search, CMS and Alert Center). It doesn't claim banking customers or bank-specific products.
- **Hero alerts:** illustrative text over real i3 demo footage, labelled in a caption and in the footnotes.
- **Growth-card scenes:** illustrations, each tagged "Illustration". The prospect names in the radar are generic ("Regional grocer"), not real accounts.
- **Badges:** SOC, US patent 11,948,110 B2 and Best Hosted Solutions, as published on i3international.com.

## Run locally

```bash
python -m http.server 8095
```

Run that from this folder, then open http://localhost:8095/ (the commercial page; the retail page is in the archive folder).
